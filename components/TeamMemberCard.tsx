import Link from 'next/link';
import type { TeamMember } from '@/types';

interface TeamMemberCardProps {
  member: TeamMember;
}

export default function TeamMemberCard({ member }: TeamMemberCardProps) {
  const fullName = member.metadata?.full_name || member.title;
  const jobTitle = member.metadata?.job_title || '';
  const photo = member.metadata?.photo;
  const email = member.metadata?.email;

  return (
    <Link
      href={`/team/${member.slug}`}
      className="group block text-center"
    >
      <div className="relative w-40 h-40 sm:w-48 sm:h-48 mx-auto mb-5 rounded-full overflow-hidden bg-gradient-to-br from-primary-100 to-primary-200 shadow-md group-hover:shadow-xl transition-shadow duration-300">
        {photo ? (
          <img
            src={`${photo.imgix_url}?w=400&h=400&fit=crop&auto=format,compress&facepad=3&face=true`}
            alt={fullName}
            width={200}
            height={200}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-4xl text-primary-400">👤</span>
          </div>
        )}
      </div>
      <h3 className="text-lg font-bold text-gray-900 group-hover:text-primary-600 transition-colors">
        {fullName}
      </h3>
      {jobTitle && (
        <p className="text-primary-600 text-sm font-medium mt-1">{jobTitle}</p>
      )}
      {email && (
        <p className="text-gray-400 text-xs mt-1">{email}</p>
      )}
    </Link>
  );
}