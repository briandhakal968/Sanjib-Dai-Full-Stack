<?php

/**
 * One-time import script: pulls all data from the production API
 * (https://demo.yakspiritadventures.com) and inserts it into the local DB.
 *
 * Run from inside the backend/ directory:
 *   php artisan tinker --execute="require 'import-from-prod.php';"
 *
 * Or, simpler, as a one-off route hit from the browser after `php artisan serve`:
 *   http://127.0.0.1:8000/import
 */

$apiBase = 'https://demo.yakspiritadventures.com/api';

function fetchAll(string $url): array
{
    $all = [];
    $page = 1;
    $perPage = 50;
    while (true) {
        $sep = str_contains($url, '?') ? '&' : '?';
        $full = $url . $sep . 'page=' . $page . '&limit=' . $perPage;
        $ch = curl_init($full);
        curl_setopt_array($ch, [
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_TIMEOUT => 30,
            CURLOPT_SSL_VERIFYPEER => false,
        ]);
        $body = curl_exec($ch);
        $code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);
        if ($code !== 200) {
            echo "  HTTP $code for $full\n";
            break;
        }
        $data = json_decode($body, true);
        if (! is_array($data) || ! ($data['success'] ?? false)) {
            break;
        }
        $rows = $data['data']['tours'] ?? $data['data'] ?? [];
        if (empty($rows)) {
            break;
        }
        foreach ($rows as $row) {
            $all[] = $row;
        }
        $meta = $data['data']['meta'] ?? null;
        if ($meta && isset($meta['totalPages']) && $page >= $meta['totalPages']) {
            break;
        }
        if (count($rows) < $perPage) {
            break;
        }
        $page++;
    }
    return $all;
}

echo "=== Importing from {$apiBase} ===\n";

// ---- Tours ----
echo "\n[1/4] Fetching tours...\n";
$tours = fetchAll($apiBase . '/tours?limit=50');
echo "  Fetched: " . count($tours) . " tours\n";

$imported = 0;
$skipped = 0;
foreach ($tours as $t) {
    $exists = \App\Models\Tour::where('slug', $t['slug'])->orWhere('id', $t['id'] ?? '')->first();
    if ($exists) {
        $skipped++;
        continue;
    }
    try {
        \App\Models\Tour::create([
            'id' => $t['id'] ?? null,
            'title' => $t['title'] ?? '',
            'slug' => $t['slug'] ?? '',
            'overview' => $t['overview'] ?? null,
            'highlights' => $t['highlights'] ?? null,
            'itinerary' => $t['itinerary'] ?? null,
            'inclusions' => $t['inclusions'] ?? null,
            'exclusions' => $t['exclusions'] ?? null,
            'gallery' => $t['gallery'] ?? null,
            'video' => $t['video'] ?? null,
            'faqs' => $t['faqs'] ?? null,
            'route_info' => $t['routeInfo'] ?? null,
            'duration_value' => $t['duration']['value'] ?? null,
            'duration_unit' => $t['duration']['unit'] ?? null,
            'departure_info' => $t['departureInfo'] ?? null,
            'price_amount' => $t['price']['amount'] ?? null,
            'price_currency' => $t['price']['currency'] ?? null,
            'price_label' => $t['price']['label'] ?? null,
            'discount_percent' => $t['discountPercent'] ?? 0,
            'max_altitude' => $t['maxAltitude'] ?? null,
            'best_season' => $t['bestSeason'] ?? null,
            'group_size' => $t['groupSize'] ?? null,
            'region' => $t['region'] ?? null,
            'category' => $t['category'] ?? 'trekking',
            'is_popular' => $t['isPopular'] ?? false,
            'status' => $t['status'] ?? 'active',
            'trip_grade' => $t['tripGrade'] ?? null,
            'country' => $t['country'] ?? null,
            'activities' => $t['activities'] ?? null,
        ]);
        $imported++;
    } catch (\Throwable $e) {
        echo "  Skip tour {$t['slug']}: " . $e->getMessage() . "\n";
        $skipped++;
    }
}
echo "  Imported: $imported, Skipped: $skipped\n";

// ---- Regions ----
echo "\n[2/4] Fetching regions...\n";
$regions = fetchAll($apiBase . '/regions?limit=50');
$regImported = 0;
foreach ($regions as $r) {
    $exists = \App\Models\Region::where('slug', $r['slug'])->first();
    if ($exists) {
        continue;
    }
    try {
        \App\Models\Region::create([
            'name' => $r['name'] ?? '',
            'slug' => $r['slug'] ?? '',
            'description' => $r['description'] ?? null,
            'image' => $r['image'] ?? null,
            'image_url' => $r['imageUrl'] ?? null,
        ]);
        $regImported++;
    } catch (\Throwable $e) {
        echo "  Skip region {$r['slug']}: " . $e->getMessage() . "\n";
    }
}
echo "  Imported: $regImported regions\n";

// ---- Blog posts ----
echo "\n[3/4] Fetching blog posts...\n";
$posts = fetchAll($apiBase . '/blog/posts?limit=50');
$postImported = 0;
foreach ($posts as $p) {
    $exists = \App\Models\BlogPost::where('slug', $p['slug'])->first();
    if ($exists) {
        continue;
    }
    try {
        \App\Models\BlogPost::create([
            'title' => $p['title'] ?? '',
            'slug' => $p['slug'] ?? '',
            'excerpt' => $p['excerpt'] ?? null,
            'content' => $p['content'] ?? null,
            'featured_image' => $p['featuredImage'] ?? null,
            'category_id' => $p['category']['id'] ?? null,
            'author_id' => $p['author']['id'] ?? null,
            'status' => $p['status'] ?? 'published',
            'published_at' => $p['publishedAt'] ?? null,
            'reading_time' => $p['readingTime'] ?? null,
        ]);
        $postImported++;
    } catch (\Throwable $e) {
        echo "  Skip post {$p['slug']}: " . $e->getMessage() . "\n";
    }
}
echo "  Imported: $postImported posts\n";

// ---- Media ----
echo "\n[4/4] Fetching media...\n";
$media = fetchAll($apiBase . '/media?limit=50');
$mediaImported = 0;
foreach ($media as $m) {
    $exists = \App\Models\Media::where('id', $m['id'] ?? '')->first();
    if ($exists) {
        continue;
    }
    try {
        \App\Models\Media::create([
            'id' => $m['id'] ?? null,
            'filename' => $m['filename'] ?? ($m['alt'] ?? 'file'),
            'alt' => $m['alt'] ?? null,
            'mime_type' => $m['mimeType'] ?? null,
            'size' => $m['size'] ?? null,
            'url' => $m['url'] ?? null,
            'type' => $m['type'] ?? 'image',
        ]);
        $mediaImported++;
    } catch (\Throwable $e) {
        // skip
    }
}
echo "  Imported: $mediaImported media items\n";

echo "\n=== DONE ===\n";
echo "Final counts:\n";
echo "  Tours:   " . \App\Models\Tour::count() . "\n";
echo "  Regions: " . \App\Models\Region::count() . "\n";
echo "  Posts:   " . \App\Models\BlogPost::count() . "\n";
echo "  Media:   " . \App\Models\Media::count() . "\n";
