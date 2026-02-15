import { Suspense } from 'react';
import BookingForm from '../../components/BookingForm';

export const metadata = {
    title: 'Book a Service - Care.xyz',
};

export default function BookingPage() {
    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <div className="bg-white py-8 px-6 shadow rounded-lg sm:px-10">
                    <div className="mb-8 text-center">
                        <h1 className="text-3xl font-extrabold text-gray-900">Book a Service</h1>
                        <p className="mt-2 text-sm text-gray-600">Fill in the details below to schedule a caretaker.</p>
                    </div>

                    <Suspense fallback={<div className="text-center py-4">Loading form...</div>}>
                        <BookingForm />
                    </Suspense>
                </div>
            </div>
        </div>
    );
}
