<?php

namespace Database\Seeders;

use App\Models\Page;
use Illuminate\Database\Seeder;

class CmsSeeder extends Seeder
{
    /**
     * Seed the CMS with sample pages.
     */
    public function run(): void
    {
        Page::firstOrCreate(
            ['slug' => 'about'],
            [
                'title' => 'About Us',
                'content' => [
                    [
                        'id' => 'section-1',
                        'type' => 'text',
                        'title' => 'Our Story',
                        'content' => '<p>Yakspirit Adventures has been connecting travelers with the Himalayas for over 15 years.</p>',
                    ],
                ],
                'seo' => [
                    'title' => 'About Us | Yakspirit Adventures',
                    'description' => 'Learn about Yakspirit Adventures, Nepal premier helicopter charter and travel service.',
                    'keywords' => ['Yakspirit Adventures', 'Nepal', 'helicopter tours'],
                ],
                'status' => 'published',
                'published_at' => now(),
            ]
        );
    }
}
