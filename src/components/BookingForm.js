'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { useRouter } from 'next/navigation';

const serviceRates = {
    'baby-care': 500,
    'elderly-care': 600,
    'sick-care': 700,
};

const serviceNames = {
    'baby-care': 'Baby Care',
    'elderly-care': 'Elderly Care',
    'sick-care': 'Sick People Service',
};

export default function BookingForm() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const initialService = searchParams.get('service') || 'baby-care';

    const [formData, setFormData] = useState({
        service: initialService,
        date: '',
        duration: 1,
        division: '',
        district: '',
        area: '',
        address: '',
    });

    const [cost, setCost] = useState(0);

    useEffect(() => {
        const rate = serviceRates[formData.service] || 500;
        setCost(rate * formData.duration);
    }, [formData.service, formData.duration]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // In a real app, this would submit to backend
        alert('Booking Confirmed! Total Cost: ' + cost + ' BDT');
        router.push('/my-bookings');
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {/* Service Type */}
            <div>
                <label className="block text-sm font-medium text-gray-700">Service Type</label>
                <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm rounded-md border"
                >
                    <option value="baby-care">Baby Care</option>
                    <option value="elderly-care">Elderly Care</option>
                    <option value="sick-care">Sick People Service</option>
                </select>
            </div>

            {/* Date & Duration */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Date</label>
                    <input
                        type="date"
                        name="date"
                        required
                        onChange={handleChange}
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Duration (Hours)</label>
                    <input
                        type="number"
                        name="duration"
                        min="1"
                        max="24"
                        value={formData.duration}
                        onChange={handleChange}
                        required
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm"
                    />
                </div>
            </div>

            {/* Location */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Division</label>
                    <select
                        name="division"
                        onChange={handleChange}
                        className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm rounded-md border"
                    >
                        <option value="">Select Division</option>
                        <option value="Dhaka">Dhaka</option>
                        <option value="Chittagong">Chittagong</option>
                        <option value="Rajshahi">Rajshahi</option>
                        <option value="Khulna">Khulna</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">District</label>
                    <input type="text" name="district" placeholder="District" onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Area</label>
                    <input type="text" name="area" placeholder="Area" onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm" />
                </div>
            </div>

            {/* Address */}
            <div>
                <label className="block text-sm font-medium text-gray-700">Detailed Address</label>
                <textarea
                    name="address"
                    rows="3"
                    required
                    onChange={handleChange}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm"
                    placeholder="House No, Road No, Flat No..."
                ></textarea>
            </div>

            {/* Cost Summary */}
            <div className="bg-gray-50 p-4 rounded-md border border-gray-200 flex justify-between items-center">
                <div>
                    <p className="text-sm text-gray-500">Service Rate</p>
                    <p className="font-semibold">{serviceRates[formData.service]} BDT / hr</p>
                </div>
                <div className="text-right">
                    <p className="text-sm text-gray-500">Total Cost</p>
                    <p className="text-2xl font-bold text-teal-600">{cost} BDT</p>
                </div>
            </div>

            <button
                type="submit"
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition-colors"
            >
                Confirm Booking
            </button>
        </form>
    );
}
