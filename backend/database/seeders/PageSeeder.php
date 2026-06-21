<?php

namespace Database\Seeders;

use App\Models\Page;
use Illuminate\Database\Seeder;

/**
 * Seeds the system-level CMS pages (about, contact, faq, etc.) with default
 * banner images and content. Pages are matched by slug and updated on
 * re-seed, so the admin can change them in the UI and these defaults
 * remain the fallback.
 */
class PageSeeder extends Seeder
{
    /**
     * Map of slug => seed data.
     *
     * @return array<string, array<string, mixed>>
     */
    private function definitions(): array
    {
        return [
            'about' => [
                'title' => 'About Us',
                'banner_image' => [
                    'url' => 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1600',
                    'alt' => 'Mountain landscape at sunset',
                    'type' => 'image',
                ],
                'content' => [
                    [
                        'id' => 'section-text',
                        'type' => 'text',
                        'title' => 'Our Story',
                        'content' => '<p>Yakspirit Adventures has been connecting travelers with the Himalayas for over 15 years. Born in the mountains, we bring together expert guides, safe operations, and authentic local experiences to every journey we plan.</p>',
                    ],
                ],
                'seo' => [
                    'title' => 'About Us | Yakspirit Adventures',
                    'description' => 'Learn about Yakspirit Adventures, Nepal premier helicopter charter and travel service.',
                    'keywords' => ['Yakspirit Adventures', 'Nepal', 'about'],
                ],
            ],
            'contact' => [
                'title' => 'Contact Us',
                'banner_image' => [
                    'url' => 'https://images.unsplash.com/photo-1486591038477-49c6de9df861?w=1600',
                    'alt' => 'Modern office workspace',
                    'type' => 'image',
                ],
                'content' => [
                    [
                        'id' => 'section-text',
                        'type' => 'text',
                        'title' => 'Get in Touch',
                        'content' => '<p>Have a question or ready to book? Our team is here to help you plan your Himalayan adventure.</p>',
                    ],
                ],
                'seo' => [
                    'title' => 'Contact Yakspirit Adventures',
                    'description' => 'Get in touch with Yakspirit Adventures for bookings, inquiries, and custom travel solutions in Nepal.',
                    'keywords' => ['Yakspirit Adventures', 'Nepal', 'contact'],
                ],
            ],
            'faq' => [
                'title' => 'Frequently Asked Questions',
                'banner_image' => [
                    'url' => 'https://images.unsplash.com/photo-1521295121783-8a321d232ad2?w=1600',
                    'alt' => 'Himalayan mountain range',
                    'type' => 'image',
                ],
                'content' => [
                    [
                        'id' => 'section-text',
                        'type' => 'text',
                        'title' => 'FAQ',
                        'content' => '<p>Find answers to common questions about our services, booking process, and travel in Nepal.</p>',
                    ],
                ],
                'seo' => [
                    'title' => 'FAQ | Yakspirit Adventures',
                    'description' => 'Find answers to common questions about helicopter tours and travel with Yakspirit Adventures in Nepal.',
                    'keywords' => ['Yakspirit Adventures', 'Nepal', 'faq'],
                ],
            ],
            'blog' => [
                'title' => 'Travel Blog',
                'banner_image' => [
                    'url' => 'https://images.unsplash.com/photo-1486911278844-a81c5267e227?w=1600',
                    'alt' => 'Annapurna mountain range',
                    'type' => 'image',
                ],
                'content' => [
                    [
                        'id' => 'section-text',
                        'type' => 'text',
                        'title' => 'Blog',
                        'content' => '<p>Read our latest travel guides, tips, and stories from Nepal.</p>',
                    ],
                ],
                'seo' => [
                    'title' => 'Travel Blog | Yakspirit Adventures',
                    'description' => 'Travel guides, tips, and stories from Nepal.',
                    'keywords' => ['Yakspirit Adventures', 'Nepal', 'blog'],
                ],
            ],
            'our-team' => [
                'title' => 'Our Team',
                'banner_image' => [
                    'url' => 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600',
                    'alt' => 'Team of professionals collaborating',
                    'type' => 'image',
                ],
                'content' => [
                    [
                        'id' => 'section-text',
                        'type' => 'text',
                        'title' => 'Meet the Team',
                        'content' => '<p>Experienced guides, dedicated planners, and lifelong Himalayan enthusiasts.</p>',
                    ],
                ],
                'seo' => [
                    'title' => 'Our Team | Yakspirit Adventures',
                    'description' => 'Meet the Yakspirit Adventures team of guides and travel experts.',
                    'keywords' => ['Yakspirit Adventures', 'Nepal', 'team'],
                ],
            ],
            'privacy' => [
                'title' => 'Privacy Policy',
                'banner_image' => [
                    'url' => 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1600',
                    'alt' => 'Privacy and security concept',
                    'type' => 'image',
                ],
                'content' => [
                    [
                        'id' => 'section-text',
                        'type' => 'text',
                        'title' => 'Privacy Policy',
                        'content' => '<p>Yakspirit Adventures respects your privacy. This page describes the data we collect and how we use it.</p>',
                    ],
                ],
                'seo' => [
                    'title' => 'Privacy Policy | Yakspirit Adventures',
                    'description' => 'Privacy policy for Yakspirit Adventures website and services.',
                    'keywords' => ['Yakspirit Adventures', 'Nepal', 'privacy'],
                ],
            ],
            'terms' => [
                'title' => 'Terms of Service',
                'banner_image' => [
                    'url' => 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1600',
                    'alt' => 'Terms and conditions document',
                    'type' => 'image',
                ],
                'content' => [
                    [
                        'id' => 'section-text',
                        'type' => 'text',
                        'title' => 'Terms of Service',
                        'content' => '<p>These terms govern your use of the Yakspirit Adventures website and services. By using our site you agree to these terms.</p>',
                    ],
                ],
                'seo' => [
                    'title' => 'Terms of Service | Yakspirit Adventures',
                    'description' => 'Terms of service for the Yakspirit Adventures website and travel services.',
                    'keywords' => ['Yakspirit Adventures', 'Nepal', 'terms'],
                ],
            ],
        ];
    }

    /**
     * Run the seeder.
     */
    public function run(): void
    {
        foreach ($this->definitions() as $slug => $data) {
            Page::updateOrCreate(
                ['slug' => $slug],
                [
                    'title' => $data['title'],
                    'banner_image' => $data['banner_image'],
                    'content' => $data['content'],
                    'seo' => $data['seo'],
                    'status' => 'published',
                    'published_at' => now(),
                ]
            );
        }
    }
}
