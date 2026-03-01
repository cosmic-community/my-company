import Link from 'next/link';
import type { CaseStudy } from '@/types';

interface CaseStudyCardProps {
  caseStudy: CaseStudy;
}

export default function CaseStudyCard({ caseStudy }: CaseStudyCardProps) {
  const clientName = caseStudy.metadata?.client_name || caseStudy.title;
  const challenge = caseStudy.metadata?.challenge || '';
  const image = caseStudy.metadata?.featured_image;
  const relatedService = caseStudy.metadata?.related_service;

  return (
    <Link
      href={`/case-studies/${caseStudy.slug}`}
      className="group block bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl hover:border-primary-200 transition-all duration-300"
    >
      {image && (
        <div className="aspect-video overflow-hidden bg-gray-100">
          <img
            src={`${image.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
            alt={clientName}
            width={400}
            height={225}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      )}
      <div className="p-6">
        {relatedService && (
          <span className="inline-block px-3 py-1 bg-primary-50 text-primary-700 text-xs font-semibold rounded-full mb-3">
            {relatedService.metadata?.name || relatedService.title}
          </span>
        )}
        <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors mb-2">
          {clientName}
        </h3>
        {challenge && (
          <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">
            {challenge}
          </p>
        )}
        <div className="mt-4 inline-flex items-center text-primary-600 text-sm font-semibold">
          Read Case Study
          <svg className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </div>
    </Link>
  );
}