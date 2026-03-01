import type { Metadata } from 'next';
import SectionHeading from '@/components/SectionHeading';
import ServiceCard from '@/components/ServiceCard';
import { getServices } from '@/lib/cosmic';

export const metadata: Metadata = {
  title: 'Our Services — My Company',
  description: 'Explore our comprehensive suite of professional services designed to help your business succeed.',
};

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <>
      {/* Page Header */}
      <section className="bg-gradient-to-br from-primary-900 via-primary-800 to-indigo-900 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-primary-200 font-semibold text-sm uppercase tracking-wider mb-2">
            What We Offer
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Our Services
          </h1>
          <p className="text-primary-100 text-lg max-w-2xl mx-auto">
            Comprehensive solutions tailored to your business needs.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="container-width">
          {services.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No services available yet. Check back soon!</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}