import { getPaymentHistory } from '@/app/actions/settings'
import { Search } from 'lucide-react'
import SettingsGrid from '@/components/settings/SettingsGrid'

export default async function SettingsPage() {
    const payments = await getPaymentHistory()

    return (
        <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search anything..."
                        className="pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-primary/20 outline-none w-64"
                    />
                </div>
            </div>

            <SettingsGrid payments={payments} />
        </div>
    )
}
