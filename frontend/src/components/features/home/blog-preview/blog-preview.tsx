/**
 * Blog Preview — Latest blog posts fetched from the backend.
 * @module Features/Home/BlogPreview
 * @description Server component that fetches the 3 latest published blog
 * posts from the Laravel backend and renders them as 3 visually appealing
 * vertical cards in a 3-column grid. Falls back to an empty state when
 * the API is unavailable.
 */

import { type JSX } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Calendar, Clock, ArrowRight, BookOpen, Tag } from 'lucide-react'
import { blogService } from '@/services/endpoints/blog'
import { placeholderImages } from '@/config/demo-images'
import { formatDate } from '@/lib/utils'
import { Routes } from '@/constants/routes'

function formatPostDate(iso: string): string {
  if (!iso) return ''
  return formatDate(iso, 'short')
}

export async function BlogPreview(): Promise<JSX.Element> {
  let posts: Awaited<ReturnType<typeof blogService.getPosts>>['data']['posts'] = []
  try {
    const response = await blogService.getPosts({ limit: 3, sortBy: '-publishedAt' })
    if (response.success && response.data?.posts) {
      posts = response.data.posts
    }
  } catch {
    // Fall back to empty list when API is unavailable.
  }

  return (
    <section className="bg-white px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section header with horizontal dividers */}
        <div className="mb-12 flex items-center justify-center gap-4">
          <div className="h-px flex-1 bg-gray-300" aria-hidden="true" />
          <h2 className="text-3xl font-extrabold text-navy-900 capitalize sm:text-4xl">
            Latest from Our Blog
          </h2>
          <div className="h-px flex-1 bg-gray-300" aria-hidden="true" />
        </div>

        {posts.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.slice(0, 3).map((post) => (
              <BlogCard
                key={post.id}
                title={post.title}
                slug={post.slug}
                image={post.featuredImage?.url ?? placeholderImages.blog}
                imageAlt={post.featuredImage?.alt ?? post.title}
                category={post.category?.name ?? 'Travel'}
                excerpt={post.excerpt}
                date={formatPostDate(post.publishedAt)}
                readingTime={post.readingTime ?? 5}
                author={post.author?.name ?? 'Yakspirit Team'}
              />
            ))}
          </div>
        )}

        {/* View All link */}
        {posts.length > 0 && (
          <div className="mt-12 text-center">
            <Link
              href={Routes.BLOG}
              className="group inline-flex items-center gap-2 rounded-full border border-navy-900 bg-white px-6 py-3 text-sm font-semibold text-navy-900 shadow-sm transition-all hover:bg-navy-900 hover:text-white"
            >
              View All Posts
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}

function BlogCard({
  title,
  slug,
  image,
  imageAlt,
  category,
  excerpt,
  date,
  readingTime,
  author,
}: {
  title: string
  slug: string
  image: string
  imageAlt: string
  category: string
  excerpt: string
  date: string
  readingTime: number
  author: string
}): JSX.Element {
  return (
    <Link
      href={`/blog/${slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl"
    >
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900/50 to-transparent" />
        {/* Category badge */}
        <div className="absolute left-3 top-3">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold text-navy-900 uppercase tracking-wider shadow-sm backdrop-blur-sm">
            <Tag className="h-2.5 w-2.5" />
            {category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5 font-poppins">
        <h3 className="line-clamp-2 text-lg font-extrabold leading-tight text-navy-900 transition-colors group-hover:text-gold-600">
          {title}
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-gray-700">
          {excerpt}
        </p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-4 text-sm font-semibold text-gray-700">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-gold-500" />
              {date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-gold-500" />
              {readingTime} min
            </span>
          </div>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-navy-50 text-navy-700 transition-all group-hover:bg-gold-500 group-hover:text-white">
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  )
}

function EmptyState(): JSX.Element {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-gray-300 bg-gray-50 px-8 py-16 text-center">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-navy-50 text-navy-600">
        <BookOpen className="h-8 w-8" aria-hidden="true" />
      </div>
      <h3 className="text-lg font-bold text-navy-900">No blog posts yet</h3>
      <p className="mt-1 max-w-md text-sm text-gray-500">
        Our team is working on fresh articles. Check back soon for travel
        guides and destination stories.
      </p>
    </div>
  )
}
