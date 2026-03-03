import Card from './Card';

export default function RecentActivity() {
    return (
        <section>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h2>
            <Card className="overflow-hidden">
                <div className="divide-y divide-gray-100">
                    <div className="p-4 flex justify-between items-center hover:bg-gray-50 transition-colors duration-150">
                        <div>
                            <p className="font-semibold text-gray-900">Morning Workout</p>
                            <p className="text-sm text-gray-500">Gym</p>
                        </div>
                        <span className="text-sm font-medium text-gray-400">Today, 7:00 AM</span>
                    </div>
                    <div className="p-4 flex justify-between items-center hover:bg-gray-50 transition-colors duration-150">
                        <div>
                            <p className="font-semibold text-gray-900">React Component Refactor</p>
                            <p className="text-sm text-gray-500">Coding</p>
                        </div>
                        <span className="text-sm font-medium text-gray-400">Yesterday</span>
                    </div>
                    <div className="p-4 flex justify-between items-center hover:bg-gray-50 transition-colors duration-150">
                        <div>
                            <p className="font-semibold text-gray-900">Published Weekly Newsletter</p>
                            <p className="text-sm text-gray-500">Content</p>
                        </div>
                        <span className="text-sm font-medium text-gray-400">2 days ago</span>
                    </div>
                </div>
            </Card>
        </section>
    );
}
