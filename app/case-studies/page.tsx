import type { Metadata } from 'next';
import CaseStudyCard from '@/components/CaseStudyCard';
import { getCaseStudies } from '@/lib/cosmic';

export const metadata: Metadata = {
  title: 'Case Studies — My Company',
  description: 'Explore how we\'ve helped businesses achieve measurable results.',
};

export default async function CaseStudiesPage() {
  const caseStudies = await getCaseStudies();

  return (
    <>
      {/* Page Header */}
      <section className="bg-gradient-to-br from-primary-900 via-primary-800 to-indigo-900 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-primary-200 font-semibold text-sm uppercase tracking-wider mb-2">
            Our Work
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Case Studies
          </h1>
          <p className="text-primary-100 text-lg max-w-2xl mx-auto">
            Real results for real businesses. See how we deliver impact.
          </p>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="section-padding">
        <div className="container-width">
          {caseStudies.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {caseStudies.map((cs) => (
                <CaseStudyCard key={cs.id} caseStudy={cs} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No case studies available yet. Check back soon!</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}