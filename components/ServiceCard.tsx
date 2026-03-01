import Link from 'next/link';
import type { Service } from '@/types';

interface ServiceCardProps {
  service: Service;
  compact?: boolean;
}

export default function ServiceCard({ service, compact = false }: ServiceCardProps) {
  const name = service.metadata?.name || service.title;
  const summary = service.metadata?.summary || '';
  const icon = service.metadata?.icon || '🛠️';
  const image = service.metadata?.featured_image;

  if (compact) {
    return (
      <Link
        href={`/services/${service.slug}`}
        className="group block bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:border-primary-200 transition-all duration-300"
      >
        <div className="text-3xl mb-4">{icon}</div>
        <h3 className="text-lg font-bold text-gray-900 group-hover:text-primary-600 transition-colors mb-2">
          {name}
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">
          {summary}
        </p>
      </Link>
    );
  }

  return (
    <Link
      href={`/services/${service.slug}`}
      className="group block bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl hover:border-primary-200 transition-all duration-300"
    >
      {image && (
        <div className="aspect-video overflow-hidden bg-gray-100">
          <img
            src={`${image.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
            alt={name}
            width={400}
            height={225}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      )}
      <div className="p-6">
        <div className="text-2xl mb-3">{icon}</div>
        <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors mb-2">
          {name}
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">
          {summary}
        </p>
        <div className="mt-4 inline-flex items-center text-primary-600 text-sm font-semibold">
          Learn More
          <svg className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </div>
    </Link>
  );
}