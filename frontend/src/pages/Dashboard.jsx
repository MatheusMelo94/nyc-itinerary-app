const Dashboard = () => {

    return (
        <div className="space-y-6">
            {/* Welcome Section */}
            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                <h2 className="text-2xl font-bold text-black mb-2">Welcome to NYC Planner! 🗽</h2>
                <p className="text-gray-600">Plan your perfect New York City adventure with personalized recommendations and itineraries.</p>
            </div>

            {/* Quick Stats */}
            {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            </div> */}

            {/* Recent Activity */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="px-6 py-4 border-b border-gray-200">
                    <h3 className="text-lg font-semibold text-black">Activity of the day</h3>
                </div>
                <div className="p-6">
                    <div className="space-y-4">
                        <div className="flex items-center space-x-4">
                            <div className="w-8 h-8 bg-custom-yellow rounded-full flex items-center justify-center">
                                <span className="text-sm">🗺️</span>
                            </div>
                            <div className="flex-1">
                                <p className="text-sm font-medium text-black">Created new itinerary "Weekend in Manhattan"</p>
                                <p className="text-xs text-gray-500">2 hours ago</p>
                            </div>
                        </div>

                        <div className="flex items-center space-x-4">
                            <div className="w-8 h-8 bg-custom-yellow rounded-full flex items-center justify-center">
                                <span className="text-sm">⭐</span>
                            </div>
                            <div className="flex-1">
                                <p className="text-sm font-medium text-black">Added Central Park to favorites</p>
                                <p className="text-xs text-gray-500">1 day ago</p>
                            </div>
                        </div>

                        <div className="flex items-center space-x-4">
                            <div className="w-8 h-8 bg-custom-yellow rounded-full flex items-center justify-center">
                                <span className="text-sm">💡</span>
                            </div>
                            <div className="flex-1">
                                <p className="text-sm font-medium text-black">Received new recommendations based on preferences</p>
                                <p className="text-xs text-gray-500">2 days ago</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Actions
            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                <h3 className="text-lg font-semibold text-black mb-4">Quick Actions</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <button className="p-4 border-2 border-custom-yellow rounded-lg hover:bg-custom-yellow hover:text-black transition-colors duration-200 text-center">
                        <span className="text-2xl block mb-2">🔍</span>
                        <span className="font-medium">Search Places</span>
                    </button>

                    <button className="p-4 border-2 border-custom-yellow rounded-lg hover:bg-custom-yellow hover:text-black transition-colors duration-200 text-center">
                        <span className="text-2xl block mb-2">💡</span>
                        <span className="font-medium">Get Recommendations</span>
                    </button>

                    <button className="p-4 border-2 border-custom-yellow rounded-lg hover:bg-custom-yellow hover:text-black transition-colors duration-200 text-center">
                        <span className="text-2xl block mb-2">🗺️</span>
                        <span className="font-medium">Create Itinerary</span>
                    </button>

                    <button className="p-4 border-2 border-custom-yellow rounded-lg hover:bg-custom-yellow hover:text-black transition-colors duration-200 text-center">
                        <span className="text-2xl block mb-2">⚙️</span>
                        <span className="font-medium">Update Preferences</span>
                    </button>
                </div>
            </div> */}
        </div>
    )
}

export default Dashboard
