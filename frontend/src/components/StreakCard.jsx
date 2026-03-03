import Card from './Card';

export default function StreakCard({ title, value, streak }) {
    return (
        <Card className="p-6 hover:shadow-md transition-shadow duration-200">
            <h3 className="text-gray-500 text-sm font-semibold uppercase tracking-wider mb-2">
                {title}
            </h3>
            <div className="text-3xl font-bold text-gray-900 mb-4">
                {value}
            </div>
            <div className="inline-flex items-center text-sm font-medium text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
                Current Streak: {streak} days
            </div>
        </Card>
    );
}
