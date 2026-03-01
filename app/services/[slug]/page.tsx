// app/services/[slug]/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getServiceBySlug, getServices } from '@/lib/cosmic';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);

  if (!service) {
    return { title: 'Service Not Found — My Company' };
  }

  const name = service.metadata?.name || service.title;
  return {
    title: `${name} — My Company`,
    description: service.metadata?.summary || '',
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const name = service.metadata?.name || service.title;
  const summary = service.metadata?.summary || '';
  const description = service.metadata?.description || '';
  const icon = service.metadata?.icon || '🛠️';
  const image = service.metadata?.featured_image;

  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-br from-primary-900 via-primary-800 to-indigo-900 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center text-primary-200 hover:text-white text-sm font-medium mb-6 transition-colors"
          >
            <svg className="mr-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Services
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="text-4xl">{icon}</span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              {name}
            </h1>
          </div>
          {summary && (
            <p className="text-primary-100 text-lg max-w-2xl">{summary}</p>
          )}
        </div>
      </section>

      {/* Content */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto">
          {image && (
            <div className="rounded-2xl overflow-hidden mb-10 shadow-lg">
              <img
                src={`${image.imgix_url}?w=1600&h=800&fit=crop&auto=format,compress`}
                alt={name}
                width={800}
                height={400}
                className="w-full h-auto"
              />
            </div>
          )}

          {description && (
            <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
              {description.split('\n').map((paragraph, index) => {
                const trimmed = paragraph.trim();
                if (!trimmed) return null;
                return <p key={index}>{trimmed}</p>;
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}