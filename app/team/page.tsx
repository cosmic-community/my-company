import type { Metadata } from 'next';
import TeamMemberCard from '@/components/TeamMemberCard';
import { getTeamMembers } from '@/lib/cosmic';

export const metadata: Metadata = {
  title: 'Our Team — My Company',
  description: 'Meet the talented professionals behind My Company.',
};

export default async function TeamPage() {
  const teamMembers = await getTeamMembers();

  return (
    <>
      {/* Page Header */}
      <section className="bg-gradient-to-br from-primary-900 via-primary-800 to-indigo-900 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-primary-200 font-semibold text-sm uppercase tracking-wider mb-2">
            Our People
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Meet the Team
          </h1>
          <p className="text-primary-100 text-lg max-w-2xl mx-auto">
            The talented individuals driving excellence in everything we do.
          </p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="section-padding">
        <div className="container-width">
          {teamMembers.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-10 sm:gap-12">
              {teamMembers.map((member) => (
                <TeamMemberCard key={member.id} member={member} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No team members available yet. Check back soon!</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}