import Link from 'next/link';

export default function MyBookings() {
    const bookings = [
        { id: 'BK-001', service: 'Baby Care', date: '2023-10-25', duration: '4 hrs', location: 'Dhaka', cost: '2000 BDT', status: 'Completed' },
        { id: 'BK-002', service: 'Elderly Care', date: '2023-11-02', duration: '6 hrs', location: 'Chittagong', cost: '3600 BDT', status: 'Confirmed' },
        { id: 'BK-003', service: 'Sick People Service', date: '2023-11-10', duration: '12 hrs', location: 'Dhaka', cost: '8400 BDT', status: 'Pending' },
    ];

    const getStatusColor = (status) => {
        switch (status) {
            case 'Completed': return 'bg-blue-100 text-blue-800';
            case 'Confirmed': return 'bg-green-100 text-green-800';
            case 'Pending': return 'bg-yellow-100 text-yellow-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">My Bookings</h1>

                <div className="bg-white shadow overflow-hidden rounded-lg">
                    <div className="hidden md:block">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Booking ID</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Service</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Details</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Cost</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                    <th scope="col" className="relative px-6 py-3">
                                        <span className="sr-only">Action</span>
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {bookings.map((booking) => (
                                    <tr key={booking.id}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{booking.id}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{booking.service}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{booking.date}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {booking.duration} • {booking.location}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">{booking.cost}</td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(booking.status)}`}>
                                                {booking.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <a href="#" className="text-teal-600 hover:text-teal-900">View</a>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Mobile View */}
                    <div className="md:hidden">
                        <ul className="divide-y divide-gray-200">
                            {bookings.map((booking) => (
                                <li key={booking.id} className="p-4">
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="text-sm font-bold text-gray-900">#{booking.id}</span>
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(booking.status)}`}>
                                            {booking.status}
                                        </span>
                                    </div>
                                    <h3 className="text-lg font-medium text-gray-900">{booking.service}</h3>
                                    <p className="text-sm text-gray-500 mb-1">{booking.date} • {booking.duration}</p>
                                    <p className="text-sm text-gray-500 mb-3">{booking.location}</p>
                                    <div className="flex justify-between items-center">
                                        <span className="text-base font-bold text-teal-600">{booking.cost}</span>
                                        <a href="#" className="text-sm text-teal-600 font-medium">View Details →</a>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>

                {bookings.length === 0 && (
                    <div className="text-center py-12">
                        <p className="text-gray-500">No bookings found.</p>
                        <Link href="/services" className="mt-4 inline-block text-teal-600 font-medium hover:underline">
                            Browse Services
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
