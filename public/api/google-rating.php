<?php
/**
 * Live Google rating for the home page badge.
 *
 * GET /api/google-rating.php -> {"rating": 4.8, "reviewCount": 21, "fetchedAt": "..."}
 *
 * Asks the Google Places API (New) at most once per CACHE_TTL and keeps the
 * answer in a small cache file, so visitors never wait for Google and the API
 * usage stays at ~30 requests/month. If Google is unreachable the last good
 * answer is served; if there has never been one, 503 (the page then simply
 * keeps the rating that was baked in at build time).
 *
 * The API key comes from google-rating.config.php, which the Astro build
 * writes next to this file from .env (see astro.config.mjs). That file and the
 * cache are blocked from direct download by api/.htaccess.
 *
 * Written for PHP 7.0+ (shared hosting).
 */

const CACHE_TTL = 86400;        // refresh once a day
const RETRY_AFTER_ERROR = 3600; // after a failed refresh, wait an hour

// Never let a PHP notice/warning end up inside the JSON response.
ini_set('display_errors', '0');

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function respond($status, $payload, $maxAge)
{
    http_response_code($status);
    header('Cache-Control: public, max-age=' . (int) $maxAge);
    echo json_encode($payload);
    exit;
}

$configFile = __DIR__ . '/google-rating.config.php';
$config = is_file($configFile) ? require $configFile : null;
if (!is_array($config) || empty($config['key']) || empty($config['placeId'])) {
    respond(503, array('error' => 'not configured'), 300);
}

/** Cache next to this script if writable, otherwise in the system temp dir. */
function cache_path()
{
    if (is_writable(__DIR__)) {
        return __DIR__ . '/.google-rating-cache.json';
    }
    return rtrim(sys_get_temp_dir(), '/\\') . '/nikar-google-rating-' . md5(__DIR__) . '.json';
}

function read_cache($path)
{
    if (!is_file($path)) {
        return null;
    }
    $data = json_decode((string) @file_get_contents($path), true);
    return is_array($data) ? $data : null;
}

function write_cache($path, $data)
{
    @file_put_contents($path, json_encode($data), LOCK_EX);
}

function fetch_rating($key, $placeId)
{
    $url = 'https://places.googleapis.com/v1/places/' . rawurlencode($placeId);
    $headers = array('X-Goog-Api-Key: ' . $key, 'X-Goog-FieldMask: rating,userRatingCount');

    if (function_exists('curl_init')) {
        $ch = curl_init($url);
        curl_setopt_array($ch, array(
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_HTTPHEADER => $headers,
            CURLOPT_CONNECTTIMEOUT => 5,
            CURLOPT_TIMEOUT => 8,
        ));
        $body = curl_exec($ch);
        $status = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
        if (PHP_VERSION_ID < 80000) {
            curl_close($ch); // no-op (and deprecated) since PHP 8.0
        }
    } else {
        $context = stream_context_create(array('http' => array(
            'method' => 'GET',
            'header' => implode("\r\n", $headers),
            'timeout' => 8,
            'ignore_errors' => true,
        )));
        $body = @file_get_contents($url, false, $context);
        $status = 0;
        // PHP 8.4+ deprecates $http_response_header in favour of a function.
        // (the old variable is looked up by name so newer PHP doesn't warn at compile time)
        $legacyHeadersVar = 'http_response_header';
        $responseHeaders = function_exists('http_get_last_response_headers')
            ? http_get_last_response_headers()
            : (isset($$legacyHeadersVar) ? $$legacyHeadersVar : null);
        if (isset($responseHeaders[0]) && preg_match('#\s(\d{3})\s#', $responseHeaders[0], $m)) {
            $status = (int) $m[1];
        }
    }

    if ($body === false || $status !== 200) {
        return null;
    }
    $place = json_decode($body, true);
    if (!is_array($place) || !isset($place['rating'], $place['userRatingCount'])) {
        return null;
    }
    return array(
        'rating' => round((float) $place['rating'], 1),
        'reviewCount' => (int) $place['userRatingCount'],
        'fetchedAt' => gmdate('c'),
    );
}

$path = cache_path();
$cache = read_cache($path);
$now = time();

$fresh = $cache && isset($cache['rating'], $cache['checkedAt']) && ($now - (int) $cache['checkedAt']) < CACHE_TTL;
$backingOff = $cache && isset($cache['failedAt']) && ($now - (int) $cache['failedAt']) < RETRY_AFTER_ERROR;

if (!$fresh && !$backingOff) {
    $result = fetch_rating($config['key'], $config['placeId']);
    if ($result) {
        $cache = $result + array('checkedAt' => $now);
    } else {
        $cache = $cache ?: array();
        $cache['failedAt'] = $now;
    }
    write_cache($path, $cache);
}

if (!$cache || !isset($cache['rating'], $cache['reviewCount'])) {
    respond(503, array('error' => 'unavailable'), 300);
}

respond(200, array(
    'rating' => $cache['rating'],
    'reviewCount' => $cache['reviewCount'],
    'fetchedAt' => isset($cache['fetchedAt']) ? $cache['fetchedAt'] : null,
), 3600);
