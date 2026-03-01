// app/team/[slug]/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getTeamMemberBySlug } from '@/lib/cosmic';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const member = await getTeamMemberBySlug(slug);

  if (!member) {
    return { title: 'Team Member Not Found — My Company' };
  }

  const name = member.metadata?.full_name || member.title;
  return {
    title: `${name} — My Company`,
    description: member.metadata?.bio || '',
  };
}

export default async function TeamMemberDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const member = await getTeamMemberBySlug(slug);

  if (!member) {
    notFound();
  }

  const fullName = member.metadata?.full_name || member.title;
  const jobTitle = member.metadata?.job_title || '';
  const bio = member.metadata?.bio || '';
  const photo = member.metadata?.photo;
  const email = member.metadata?.email;

  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-br from-primary-900 via-primary-800 to-indigo-900 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/team"
            className="inline-flex items-center text-primary-200 hover:text-white text-sm font-medium mb-8 transition-colors"
          >
            <svg className="mr-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Team
          </Link>

          <div className="flex flex-col sm:flex-row items-center sm:items-end gap-6">
            <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden bg-primary-700 border-4 border-white/20 shadow-xl flex-shrink-0">
              {photo ? (
                <img
                  src={`${photo.imgix_url}?w=400&h=400&fit=crop&auto=format,compress&facepad=3&face=true`}
                  alt={fullName}
                  width={200}
                  height={200}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-5xl">👤</span>
                </div>
              )}
            </div>
            <div className="text-center sm:text-left">
              <h1 className="text-3xl sm:text-4xl font-bold text-white">{fullName}</h1>
              {jobTitle && (
                <p className="text-primary-200 text-lg mt-1">{jobTitle}</p>
              )}
              {email && (
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-1.5 text-primary-300 hover:text-white text-sm mt-2 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  {email}
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Bio */}
      <section className="section-padding">
        <div className="max-w-3xl mx-auto">
          {bio ? (
            <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
              {bio.split('\n').map((paragraph, index) => {
                const trimmed = paragraph.trim();
                if (!trimmed) return null;
                return <p key={index}>{trimmed}</p>;
              })}
            </div>
          ) : (
            <p className="text-gray-500">No bio available for this team member.</p>
          )}
        </div>
      </section>
    </>
  );
}