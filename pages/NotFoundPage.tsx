import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <MapPin className="w-16 h-16 mx-auto mb-4 text-teal-600" />
        <h1 className="text-4xl mb-4 text-teal-900">404 - Page Not Found</h1>
        <p className="text-gray-600 mb-8">
          Looks like you've wandered off the trail! Let's get you back to exploring Belize's caves.
        </p>
        <Link
          to="/"
          className="inline-block px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
