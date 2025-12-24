import Link from 'next/link';
import { Service } from '@/types';

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
      <div className="mb-4">
        <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
          {service.category}
        </span>
      </div>
      
      <h3 className="text-xl font-semibold text-gray-900 mb-2">
        {service.name}
      </h3>
      
      <p className="text-gray-600 mb-4 line-clamp-3">
        {service.description}
      </p>
      
      <Link
        href={`/services/${service.id}`}
        className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
      >
        View Details
      </Link>
    </div>
  );
}
