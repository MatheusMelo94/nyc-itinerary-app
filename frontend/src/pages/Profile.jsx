const Profile = () => {
  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <div className="flex items-center space-x-6">
          <div className="w-20 h-20 bg-custom-yellow rounded-full flex items-center justify-center">
            <span className="text-3xl font-bold text-black">U</span>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-black">User Profile</h2>
            <p className="text-gray-600">user@email.com</p>
            <p className="text-sm text-gray-500">Member since 2024</p>
          </div>
        </div>
      </div>

      {/* Profile Information */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-black">Personal Information</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-custom-yellow focus:border-custom-yellow"
                placeholder="Enter your full name"
                defaultValue="User Name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input
                type="email"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-custom-yellow focus:border-custom-yellow"
                placeholder="Enter your email"
                defaultValue="user@email.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
              <input
                type="tel"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-custom-yellow focus:border-custom-yellow"
                placeholder="Enter your phone number"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-custom-yellow focus:border-custom-yellow"
                placeholder="Enter your location"
              />
            </div>
          </div>
          
          <div className="mt-6">
            <button className="bg-custom-yellow text-black px-6 py-2 rounded-lg font-medium hover:bg-custom-yellow-dark transition-colors duration-200">
              Save Changes
            </button>
          </div>
        </div>
      </div>

      {/* Account Settings */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-black">Account Settings</h3>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm font-medium text-black">Change Password</h4>
                <p className="text-xs text-gray-500">Update your account password</p>
              </div>
              <button className="text-custom-yellow hover:text-custom-yellow-dark font-medium text-sm">
                Change
              </button>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm font-medium text-black">Email Notifications</h4>
                <p className="text-xs text-gray-500">Manage your email preferences</p>
              </div>
              <button className="text-custom-yellow hover:text-custom-yellow-dark font-medium text-sm">
                Configure
              </button>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm font-medium text-black">Delete Account</h4>
                <p className="text-xs text-gray-500">Permanently delete your account</p>
              </div>
              <button className="text-red-600 hover:text-red-700 font-medium text-sm">
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
