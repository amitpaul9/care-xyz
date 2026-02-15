import Link from 'next/link';
import { notFound } from 'next/navigation';

const servicesData = {
    'baby-care': {
        title: 'Baby Care Service',
        description: 'Our experienced babysitters provide a safe, nurturing environment for your little ones. From feeding and diaper changes to playtime and bedtime routines, we handle it all with care.',
        features: ['Certified Babysitters', 'First Aid Trained', 'Engaging Activities', 'Flexible Hours'],
        imageEmoji: '👶',
        color: 'bg-pink-50 text-pink-600',
        rate: 500, // Per hour currency unit
    },
    'elderly-care': {
        title: 'Elderly Care Service',
        description: 'Compassionate care for seniors who need assistance with daily living. Our caregivers offer companionship, medication reminders, and minor household help to ensure comfort and dignity.',
        features: ['Companionship', 'Medication Management', 'Mobility Assistance', 'Meal Preparation'],
        imageEmoji: '👴',
        color: 'bg-teal-50 text-teal-600',
        rate: 600,
    },
    'sick-care': {
        title: 'Sick People Service',
        description: 'Professional support for individuals recovering from illness or surgery. Our caregivers assist with monitoring vitals, personal hygiene, and ensuring a restful recovery environment.',
        features: ['Post-Op Care', 'Vitals Monitoring', 'Personal Hygiene', 'Overnight Support'],
        imageEmoji: '🏥',
        color: 'bg-purple-50 text-purple-600',
        rate: 700,
    }
};

export async function generateMetadata({ params }) {
    // Await the params object
    const { id } = await params;
    const service = servicesData[id];
    return {
        title: service ? `${service.title} - Care.xyz` : 'Service Not Found',
    };
}

export default async function ServiceDetail({ params }) {
    // Await the params object to access its properties
    const { id } = await params;
    const service = servicesData[id];

    if (!service) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-white">
            {/* Header */}
            <div className={`py-20 ${service.color.split(' ')[0]} text-center`}>
                <div className="text-8xl mb-4">{service.imageEmoji}</div>
                <h1 className={`text-4xl md:text-5xl font-bold mb-4 ${service.color.split(' ')[1]}`}>{service.title}</h1>
                <p className="text-xl text-gray-700 max-w-2xl mx-auto px-4">{service.description}</p>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

                    {/* Features */}
                    <div>
                        <h2 className="text-2xl font-bold mb-6 text-gray-900">What We Offer</h2>
                        <ul className="space-y-4">
                            {service.features.map((feature, index) => (
                                <li key={index} className="flex items-center text-lg text-gray-700">
                                    <svg className="w-6 h-6 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                    {feature}
                                </li>
                            ))}
                        </ul>

                        <div className="mt-8 p-6 bg-gray-50 rounded-lg border border-gray-200">
                            <h3 className="text-lg font-semibold mb-2">Pricing</h3>
                            <p className="text-3xl font-bold text-gray-900">{service.rate} BDT <span className="text-base font-normal text-gray-500">/ hour</span></p>
                            <p className="text-sm text-gray-500 mt-1">* Minimum booking duration: 2 hours</p>
                        </div>
                    </div>

                    {/* Booking Call to Action */}
                    <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 sticky top-24">
                        <h3 className="text-2xl font-bold mb-4">Ready to Book?</h3>
                        <p className="text-gray-600 mb-6">
                            Get trusted care for your loved ones in just a few clicks. Select your dates and location on the next page.
                        </p>
                        <Link
                            href={`/booking?service=${id}`}
                            className="block w-full text-center bg-teal-600 text-white font-bold py-4 rounded-lg hover:bg-teal-700 transition-colors shadow-md text-lg"
                        >
                            Book {service.title} Now
                        </Link>
                        <p className="text-center text-sm text-gray-500 mt-4">No payment required until service completion.</p>
                    </div>

                </div>
            </div>
        </div>
    );
}
