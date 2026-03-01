import type { Metadata } from 'next';
import TestimonialCard from '@/components/TestimonialCard';
import { getTestimonials } from '@/lib/cosmic';

export const metadata: Metadata = {
  title: 'Testimonials — My Company',
  description: 'See what our clients have to say about working with My Company.',
};

export default async function TestimonialsPage() {
  const testimonials = await getTestimonials();

  return (
    <>
      {/* Page Header */}
      <section className="bg-gradient-to-br from-primary-900 via-primary-800 to-indigo-900 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-primary-200 font-semibold text-sm uppercase tracking-wider mb-2">
            Client Feedback
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Testimonials
          </h1>
          <p className="text-primary-100 text-lg max-w-2xl mx-auto">
            Hear from the businesses we&apos;ve helped succeed.
          </p>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="section-padding">
        <div className="container-width">
          {testimonials.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((testimonial) => (
                <TestimonialCard key={testimonial.id} testimonial={testimonial} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No testimonials available yet. Check back soon!</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}