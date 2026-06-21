<?php

namespace Database\Seeders;

use App\Models\BlogPost;
use App\Models\Media;
use App\Models\Tour;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class MediaSeeder extends Seeder
{
    /**
     * Diverse Wikimedia Commons images for seeding.
     *
     * @var array<string, string>
     */
    private const IMAGES = [
        'template-01.jpg' => 'https://upload.wikimedia.org/wikipedia/commons/a/a5/A_Helicopter_Leaves_Everest_Base_Camp.jpg',
        'template-02.jpg' => 'https://upload.wikimedia.org/wikipedia/commons/0/0d/Helicopter_trekking_annapurna.jpg',
        'template-03.jpg' => 'https://upload.wikimedia.org/wikipedia/commons/8/84/TWIN_SQUIRREL_HELICOPTER_LANDING_AT_POKHARA_AIRPORT_NEPAL_FEB_2013_%288593945243%29.jpg',
        'template-04.jpg' => 'https://upload.wikimedia.org/wikipedia/commons/c/c6/Everest%2C_Nuptse%2C_Khumbu_Glacier%2C_Nepal%2C_Himalayas.jpg',
        'template-05.jpg' => 'https://upload.wikimedia.org/wikipedia/commons/9/9f/A_helicopter_flying_over_Langtang_region2.jpg',
        'template-06.jpg' => 'https://upload.wikimedia.org/wikipedia/commons/0/03/Lake_Gosaikunda.jpg',
        'template-07.jpg' => 'https://upload.wikimedia.org/wikipedia/commons/2/24/Mt_Manaslu.jpg',
        'template-08.jpg' => 'https://upload.wikimedia.org/wikipedia/commons/7/7e/Annapurna_I_mountain.jpg',
        'template-09.jpg' => 'https://upload.wikimedia.org/wikipedia/commons/3/3e/Machapuchare%2C_Fishtail_Mountain.jpg',
        'template-10.jpg' => 'https://upload.wikimedia.org/wikipedia/commons/4/4e/Langtang_valley_nepal.jpg',
        'template-11.jpg' => 'https://upload.wikimedia.org/wikipedia/commons/5/5e/Phewa_lake_pokhara.jpg',
        'template-12.jpg' => 'https://upload.wikimedia.org/wikipedia/commons/6/6e/Boudhanath_Stupa_Kathmandu.jpg',
        'template-13.jpg' => 'https://upload.wikimedia.org/wikipedia/commons/1/1e/Pashupatinath_Temple_Kathmandu.jpg',
        'template-14.jpg' => 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Swayambhunath_stupa.jpg',
        'template-15.jpg' => 'https://upload.wikimedia.org/wikipedia/commons/e/e3/Nepal_himalaya_trekking.jpg',
        'template-16.jpg' => 'https://upload.wikimedia.org/wikipedia/commons/d/d2/Kathmandu_durbar_square.jpg',
        'template-17.jpg' => 'https://upload.wikimedia.org/wikipedia/commons/b/b3/Nepal_mountain_village.jpg',
        'template-18.jpg' => 'https://upload.wikimedia.org/wikipedia/commons/f/f1/Everest_region_trek.jpg',
        'template-19.jpg' => 'https://upload.wikimedia.org/wikipedia/commons/9/93/Nepal_river_bridge.jpg',
        'template-20.jpg' => 'https://upload.wikimedia.org/wikipedia/commons/a/ab/Himalaya_sunrise_nepal.jpg',
    ];

    /**
     * Hero background images to download and store locally.
     *
     * @var array<string, string>
     */
    private const HERO_IMAGES = [
        'hero-home.jpg' => 'https://upload.wikimedia.org/wikipedia/commons/a/a5/A_Helicopter_Leaves_Everest_Base_Camp.jpg',
        'hero-heli-tours.jpg' => 'https://upload.wikimedia.org/wikipedia/commons/0/0d/Helicopter_trekking_annapurna.jpg',
        'hero-about.jpg' => 'https://upload.wikimedia.org/wikipedia/commons/7/7e/Annapurna_I_mountain.jpg',
        'hero-contact.jpg' => 'https://upload.wikimedia.org/wikipedia/commons/8/84/TWIN_SQUIRREL_HELICOPTER_LANDING_AT_POKHARA_AIRPORT_NEPAL_FEB_2013_%288593945243%29.jpg',
        'hero-blog.jpg' => 'https://upload.wikimedia.org/wikipedia/commons/c/c6/Everest%2C_Nuptse%2C_Khumbu_Glacier%2C_Nepal%2C_Himalayas.jpg',
        'hero-custom.jpg' => 'https://upload.wikimedia.org/wikipedia/commons/9/9f/A_helicopter_flying_over_Langtang_region2.jpg',
        'hero-seat-sharing.jpg' => 'https://upload.wikimedia.org/wikipedia/commons/4/4e/Langtang_valley_nepal.jpg',
        'hero-faq.jpg' => 'https://upload.wikimedia.org/wikipedia/commons/0/03/Lake_Gosaikunda.jpg',
        'hero-terms.jpg' => 'https://upload.wikimedia.org/wikipedia/commons/2/24/Mt_Manaslu.jpg',
        'hero-privacy.jpg' => 'https://upload.wikimedia.org/wikipedia/commons/3/3e/Machapuchare%2C_Fishtail_Mountain.jpg',
    ];

    /**
     * Seed media library records and replace external image URLs with local storage URLs.
     */
    public function run(): void
    {
        Storage::disk('public')->makeDirectory('media/images');

        // Remove only external media records; local ones will be re-confirmed.
        Media::query()->where('path', 'not like', '/storage/%')->delete();

        $this->ensureTemplates();
        $this->seedHeroImages();
        $this->seedTourImages();
        $this->seedBlogImages();
    }

    /**
     * Download template images to local storage for variety.
     */
    private function ensureTemplates(): void
    {
        foreach (self::IMAGES as $filename => $url) {
            $storagePath = "media/images/{$filename}";
            if (Storage::disk('public')->exists($storagePath)) {
                continue;
            }

            try {
                $response = Http::timeout(30)->get($url);
                if ($response->successful()) {
                    Storage::disk('public')->put($storagePath, $response->body());
                }
            } catch (\Exception $e) {
                $this->command?->warn("Failed to download template {$url}: {$e->getMessage()}");
            }
        }
    }

    /**
     * Download hero images and create media records.
     */
    private function seedHeroImages(): void
    {
        foreach (self::HERO_IMAGES as $filename => $url) {
            $this->ensureLocalImage($url, 'images', $filename);
        }
    }

    /**
     * Download tour gallery images, update tour records, and create media records.
     */
    private function seedTourImages(): void
    {
        /** @var Tour $tour */
        foreach (Tour::query()->cursor() as $tour) {
            $gallery = $tour->gallery ?? [];
            $updated = false;

            foreach ($gallery as $index => $item) {
                $url = $item['url'] ?? null;
                if (empty($url)) {
                    continue;
                }

                $filename = $this->makeFilename("tour-{$tour->external_id}-{$index}", $url);
                $path = $this->ensureLocalImage($url, 'images', $filename);

                if ($path !== null && $path !== $url) {
                    $gallery[$index]['url'] = $path;
                    $gallery[$index]['type'] = 'image';
                    $updated = true;
                }
            }

            if ($updated) {
                $tour->gallery = $gallery;
                $tour->save();
            }
        }
    }

    /**
     * Download blog featured images, update blog posts, and create media records.
     */
    private function seedBlogImages(): void
    {
        /** @var BlogPost $post */
        foreach (BlogPost::query()->cursor() as $post) {
            $image = $post->featured_image ?? null;
            $url = $image['url'] ?? null;
            if (empty($url)) {
                continue;
            }

            $filename = $this->makeFilename("blog-{$post->slug}", $url);
            $path = $this->ensureLocalImage($url, 'images', $filename);

            if ($path !== null && $path !== $url) {
                $image['url'] = $path;
                $image['type'] = 'image';
                $post->featured_image = $image;
                $post->save();
            }
        }
    }

    /**
     * Ensure an image is stored locally and has a media library record.
     *
     * @return string|null The public URL of the local image, or null on failure.
     */
    private function ensureLocalImage(string $url, string $folder, string $filename): ?string
    {
        if ($this->isLocalUrl($url)) {
            $this->createMediaRecord($url, $filename, $folder);
            return $url;
        }

        $path = $this->downloadImage($url, $folder, $filename);

        if ($path === null) {
            return null;
        }

        $this->createMediaRecord($path, $filename, $folder);
        return $path;
    }

    /**
     * Store an image locally. Already-local URLs are returned as-is.
     * External URLs are downloaded directly.
     *
     * @return string|null The public URL of the stored image, or null on failure.
     */
    private function downloadImage(string $url, string $folder, string $filename): ?string
    {
        $storagePath = "media/{$folder}/{$filename}";

        // If already downloaded, return existing public URL.
        if (Storage::disk('public')->exists($storagePath)) {
            return "/storage/{$storagePath}";
        }

        // Try to download from the URL
        try {
            $response = Http::timeout(30)->get($url);
            if ($response->successful()) {
                Storage::disk('public')->put($storagePath, $response->body());
                return "/storage/{$storagePath}";
            }
        } catch (\Exception $e) {
            $this->command?->warn("Failed to download {$url}: {$e->getMessage()}");
        }

        // Fallback: copy from a random cached template
        $templatePath = $this->pickTemplate($filename);
        if (Storage::disk('public')->exists($templatePath)) {
            Storage::disk('public')->copy($templatePath, $storagePath);
            return "/storage/{$storagePath}";
        }

        $this->command?->warn("Template image missing for {$url}");
        return null;
    }

    /**
     * Pick a cached template image to copy from.
     */
    private function pickTemplate(string $filename): string
    {
        $templates = array_keys(self::IMAGES);
        $index = array_sum(array_map('ord', str_split($filename))) % count($templates);
        return "media/images/{$templates[$index]}";
    }

    /**
     * Create a media library record for a stored file.
     */
    private function createMediaRecord(string $publicPath, string $filename, string $folder): void
    {
        $diskPath = ltrim(str_replace('/storage/', '', parse_url($publicPath, PHP_URL_PATH) ?? ''), '/');
        
        $size = 0;
        $fileHash = null;
        
        if (Storage::disk('public')->exists($diskPath)) {
            $fullPath = Storage::disk('public')->path($diskPath);
            $size = (int) Storage::disk('public')->size($diskPath);
            $fileHash = md5_file($fullPath);
        }

        // Skip if this exact file already exists (deduplication)
        if ($fileHash && Media::where('file_hash', $fileHash)->exists()) {
            return;
        }

        Media::updateOrCreate(
            ['path' => $publicPath],
            [
                'external_id' => Str::random(16),
                'filename' => $filename,
                'original_name' => $filename,
                'mime_type' => $this->guessMimeType($filename),
                'folder' => $folder,
                'size' => $size,
                'file_hash' => $fileHash,
            ]
        );
    }

    /**
     * Generate a safe local filename.
     */
    private function makeFilename(string $base, string $url): string
    {
        $extension = strtolower(pathinfo(parse_url($url, PHP_URL_PATH) ?? '', PATHINFO_EXTENSION));
        $extension = in_array($extension, ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'], true) ? $extension : 'jpg';

        return Str::slug($base) . '.' . $extension;
    }

    /**
     * Determine whether a URL is already a local storage URL.
     */
    private function isLocalUrl(string $url): bool
    {
        return str_starts_with($url, '/storage/') || str_starts_with($url, url('/storage/'));
    }

    /**
     * Guess the MIME type from a filename.
     */
    private function guessMimeType(string $filename): string
    {
        return match (strtolower(pathinfo($filename, PATHINFO_EXTENSION))) {
            'png' => 'image/png',
            'gif' => 'image/gif',
            'webp' => 'image/webp',
            'svg' => 'image/svg+xml',
            'mp4' => 'video/mp4',
            'webm' => 'video/webm',
            'mp3' => 'audio/mpeg',
            default => 'image/jpeg',
        };
    }
}
