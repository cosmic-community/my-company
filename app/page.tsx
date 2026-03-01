import Link from 'next/link';
import HeroSection from '@/components/HeroSection';
import SectionHeading from '@/components/SectionHeading';
import ServiceCard from '@/components/ServiceCard';
import TeamMemberCard from '@/components/TeamMemberCard';
import CaseStudyCard from '@/components/CaseStudyCard';
import TestimonialCard from '@/components/TestimonialCard';
import {
  getServices,
  getTeamMembers,
  getCaseStudies,
  getTestimonials,
} from '@/lib/cosmic';

export default async function HomePage() {
  const [services, teamMembers, caseStudies, testimonials] = await Promise.all([
    getServices(),
    getTeamMembers(),
    getCaseStudies(),
    getTestimonials(),
  ]);

  return (
    <>
      {/* Hero */}
      <HeroSection />

      {/* Services */}
      <section className="section-padding bg-gray-50">
        <div className="container-width">
          <SectionHeading
            eyebrow="What We Do"
            title="Our Services"
            description="We offer a comprehensive suite of professional services designed to help your business succeed."
          />
          {services.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.slice(0, 6).map((service) => (
                <ServiceCard key={service.id} service={service} compact />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500">No services available yet.</p>
          )}
          {services.length > 6 && (
            <div className="text-center mt-10">
              <Link
                href="/services"
                className="inline-flex items-center px-6 py-3 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition-colors"
              >
                View All Services
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Team */}
      <section className="section-padding">
        <div className="container-width">
          <SectionHeading
            eyebrow="Our People"
            title="Meet the Team"
            description="The talented individuals driving excellence in everything we do."
          />
          {teamMembers.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8 sm:gap-10">
              {teamMembers.slice(0, 4).map((member) => (
                <TeamMemberCard key={member.id} member={member} />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500">No team members available yet.</p>
          )}
          {teamMembers.length > 4 && (
            <div className="text-center mt-12">
              <Link
                href="/team"
                className="inline-flex items-center text-primary-600 font-semibold hover:text-primary-700 transition-colors"
              >
                View Full Team
                <svg className="ml-1 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Case Studies */}
      <section className="section-padding bg-gray-50">
        <div className="container-width">
          <SectionHeading
            eyebrow="Our Work"
            title="Case Studies"
            description="See how we've helped our clients achieve measurable results."
          />
          {caseStudies.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {caseStudies.slice(0, 3).map((cs) => (
                <CaseStudyCard key={cs.id} caseStudy={cs} />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500">No case studies available yet.</p>
          )}
          {caseStudies.length > 3 && (
            <div className="text-center mt-10">
              <Link
                href="/case-studies"
                className="inline-flex items-center px-6 py-3 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition-colors"
              >
                View All Case Studies
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding">
        <div className="container-width">
          <SectionHeading
            eyebrow="Client Feedback"
            title="What Our Clients Say"
            description="Trusted by businesses of all sizes to deliver exceptional results."
          />
          {testimonials.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.slice(0, 3).map((testimonial) => (
                <TestimonialCard key={testimonial.id} testimonial={testimonial} />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500">No testimonials available yet.</p>
          )}
          {testimonials.length > 3 && (
            <div className="text-center mt-10">
              <Link
                href="/testimonials"
                className="inline-flex items-center text-primary-600 font-semibold hover:text-primary-700 transition-colors"
              >
                Read More Testimonials
                <svg className="ml-1 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-primary-700 to-indigo-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-primary-100 text-lg max-w-xl mx-auto mb-8">
            Let&apos;s discuss how we can help your business grow with our professional services.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center px-8 py-3.5 bg-white text-primary-700 font-semibold rounded-xl hover:bg-primary-50 transition-colors shadow-lg"
          >
            Explore Our Services
          </Link>
        </div>
      </section>
    </>
  );
}