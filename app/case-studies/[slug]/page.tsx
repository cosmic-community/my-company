// app/case-studies/[slug]/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCaseStudyBySlug } from '@/lib/cosmic';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const caseStudy = await getCaseStudyBySlug(slug);

  if (!caseStudy) {
    return { title: 'Case Study Not Found — My Company' };
  }

  const clientName = caseStudy.metadata?.client_name || caseStudy.title;
  return {
    title: `${clientName} — Case Study — My Company`,
    description: caseStudy.metadata?.challenge || '',
  };
}

export default async function CaseStudyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const caseStudy = await getCaseStudyBySlug(slug);

  if (!caseStudy) {
    notFound();
  }

  const clientName = caseStudy.metadata?.client_name || caseStudy.title;
  const challenge = caseStudy.metadata?.challenge || '';
  const solution = caseStudy.metadata?.solution || '';
  const results = caseStudy.metadata?.results || '';
  const image = caseStudy.metadata?.featured_image;
  const relatedService = caseStudy.metadata?.related_service;

  const sections = [
    { title: 'The Challenge', content: challenge, icon: '🎯' },
    { title: 'Our Solution', content: solution, icon: '💡' },
    { title: 'The Results', content: results, icon: '📈' },
  ];

  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-br from-primary-900 via-primary-800 to-indigo-900 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/case-studies"
            className="inline-flex items-center text-primary-200 hover:text-white text-sm font-medium mb-6 transition-colors"
          >
            <svg className="mr-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Case Studies
          </Link>

          {relatedService && (
            <span className="inline-block px-3 py-1 bg-white/10 text-primary-200 text-xs font-semibold rounded-full mb-4">
              {relatedService.metadata?.name || relatedService.title}
            </span>
          )}

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            {clientName}
          </h1>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto">
          {image && (
            <div className="rounded-2xl overflow-hidden mb-12 shadow-lg">
              <img
                src={`${image.imgix_url}?w=1600&h=800&fit=crop&auto=format,compress`}
                alt={clientName}
                width={800}
                height={400}
                className="w-full h-auto"
              />
            </div>
          )}

          <div className="space-y-12">
            {sections.map((section) => {
              if (!section.content) return null;
              return (
                <div key={section.title}>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl">{section.icon}</span>
                    <h2 className="text-2xl font-bold text-gray-900">{section.title}</h2>
                  </div>
                  <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed pl-11">
                    {section.content.split('\n').map((paragraph, index) => {
                      const trimmed = paragraph.trim();
                      if (!trimmed) return null;
                      return <p key={index}>{trimmed}</p>;
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}