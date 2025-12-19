import TripCreationForm from '@/components/trips/TripCreationForm';

export default function NewTripPage() {
    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">Create New Trip</h1>
                <p className="text-gray-500">Add a new travel package to your catalog.</p>
            </div>
            <TripCreationForm />
        </div>
    )
}
