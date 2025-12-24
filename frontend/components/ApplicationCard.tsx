import { Application } from '@/types';

interface ApplicationCardProps {
  application: Application;
}

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-800',
  in_review: 'bg-blue-100 text-blue-800',
  approved: 'bg-green-100 text-green-800',
  rejected: 'bg-red-100 text-red-800',
};

export default function ApplicationCard({ application }: ApplicationCardProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            {application.service_name || `Service #${application.service_id}`}
          </h3>
          <p className="text-sm text-gray-500">
            Application #{application.id}
          </p>
        </div>
        
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[application.status]}`}>
          {application.status.replace('_', ' ').toUpperCase()}
        </span>
      </div>
      
      <div className="space-y-2 text-sm text-gray-600">
        <p>
          <span className="font-medium">Category:</span>{' '}
          {application.service_category || 'N/A'}
        </p>
        <p>
          <span className="font-medium">Submitted:</span>{' '}
          {new Date(application.created_at).toLocaleDateString()}
        </p>
        {application.updated_at !== application.created_at && (
          <p>
            <span className="font-medium">Updated:</span>{' '}
            {new Date(application.updated_at).toLocaleDateString()}
          </p>
        )}
      </div>
    </div>
  );
}
