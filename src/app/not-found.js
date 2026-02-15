import Link from 'next/link';

export default function NotFound() {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center text-center px-4">
            <h1 className="text-9xl font-extrabold text-teal-600">404</h1>
            <h2 className="text-3xl font-bold text-gray-900 mt-4">Page Not Found</h2>
            <p className="text-gray-600 mt-2 mb-8">Oops! The page you are looking for does not exist or has been moved.</p>
            <Link
                href="/"
                className="bg-teal-600 text-white px-8 py-3 rounded-full font-bold hover:bg-teal-700 transition-colors shadow-lg"
            >
                Go Back Home
            </Link>
        </div>
    );
}
