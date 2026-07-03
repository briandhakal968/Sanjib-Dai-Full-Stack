import { type JSX } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Calendar, Clock, ArrowRight, Tag } from 'lucide-react';
import type { BlogPost, BlogCategory } from '@/types/blog';
import type { PaginationMeta } from '@/types/common';
import { formatDate } from '@/lib/utils';
import { placeholderImages } from '@/config/demo-images';

export interface BlogListProps {
  posts: BlogPost[];
  categories?: BlogCategory[];
  pagination: PaginationMeta;
}

function formatPostDate(iso: string): string {
  if (!iso) return '';
  return formatDate(iso, 'short');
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
}: {
  title: string;
  slug: string;
  image: string;
  imageAlt: string;
  category: string;
  excerpt: string;
  date: string;
  readingTime: number;
}): JSX.Element {
  return (
    <Link
      href={`/blog/${slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-text/50 to-transparent" />
        <div className="absolute left-3 top-3">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold text-text uppercase tracking-wider shadow-sm backdrop-blur-sm">
            <Tag className="h-2.5 w-2.5" />
            {category}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 font-poppins">
        <h3 className="line-clamp-2 text-lg font-extrabold leading-tight text-navy transition-colors group-hover:text-yellow">
          {title}
        </h3>
        <p className="font-medium mt-2 line-clamp-3 text-sm leading-relaxed text-gray-700">
          {excerpt}
        </p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-4 text-sm font-semibold text-gray-700">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-yellow" />
              {date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-yellow" />
              {readingTime} min
            </span>
          </div>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-text transition-all group-hover:bg-yellow group-hover:text-white">
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export function BlogList({ posts }: BlogListProps): JSX.Element {
  return (
    <div className="space-y-10">
      {/* Section header */}
      <div className="flex items-center justify-center gap-4">
        <div className="h-0.5 flex-1 bg-gradient-to-r from-transparent via-yellow to-yellow" aria-hidden="true" />
        <h2 className="text-2xl font-extrabold text-navy capitalize sm:text-3xl lg:text-4xl">
          Our Latest Blog
        </h2>
        <div className="h-0.5 flex-1 bg-gradient-to-l from-transparent via-yellow to-yellow" aria-hidden="true" />
      </div>

      {/* Post grid */}
      {posts.length > 0 ? (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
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
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-gray-300 bg-gray-50 px-8 py-16 text-center">
          <p className="font-medium text-sm text-gray-500">No articles found.</p>
        </div>
      )}

      {/* View All link (if paginated) */}
      {posts.length > 0 && (
        <div className="text-center">
          <span className="text-sm text-gray-500">
            Showing {posts.length} article{posts.length !== 1 ? 's' : ''}
          </span>
        </div>
      )}
    </div>
  );
}

BlogList.displayName = 'BlogList';
