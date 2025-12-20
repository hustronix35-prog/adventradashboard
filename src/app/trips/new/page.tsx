import CreateTripForm from "@/components/trips/CreateTripForm";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import Button from "@/components/ui/Button";

export default function CreateTripPage() {
    return (
        <div className="space-y-6 pb-12">
            <div className="flex items-center gap-4">
                <Link href="/trips">
                    <Button variant="ghost" size="sm" className="pl-0 hover:pl-2 transition-all">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Trips
                    </Button>
                </Link>
            </div>

            <div className="space-y-2">
                <h1 className="text-3xl font-bold text-gray-900">Create New Trip</h1>
                <p className="text-gray-500">Add a new adventure to your catalog.</p>
            </div>

            <CreateTripForm />
        </div>
    );
}
