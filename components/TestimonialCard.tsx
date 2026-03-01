import type { Testimonial } from '@/types';
import StarRating from '@/components/StarRating';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  const clientName = testimonial.metadata?.client_name || testimonial.title;
  const company = testimonial.metadata?.company || '';
  const quote = testimonial.metadata?.quote || '';
  const rating = testimonial.metadata?.rating || 5;

  return (
    <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow duration-300 flex flex-col">
      <StarRating rating={rating} />
      <blockquote className="mt-4 flex-1">
        <p className="text-gray-700 leading-relaxed italic">
          &ldquo;{quote}&rdquo;
        </p>
      </blockquote>
      <div className="mt-6 pt-4 border-t border-gray-100">
        <p className="font-bold text-gray-900 text-sm">{clientName}</p>
        {company && (
          <p className="text-gray-500 text-xs mt-0.5">{company}</p>
        )}
      </div>
    </div>
  );
}