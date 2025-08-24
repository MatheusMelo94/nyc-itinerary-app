import { Link, useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const Sidebar = () => {
  const location = useLocation()
  const navigate = useNavigate()

  const handleLogout = () => {
    // Show confirmation dialog
    if (window.confirm('Are you sure you want to logout?')) {
      // Remove token from localStorage
      localStorage.removeItem('token')
      
      // Show success message
      toast.success('Logged out successfully! 👋')
      
      // Navigate to login page
      navigate('/login')
    }
  }

  const menuItems = [
    {
      name: 'Dashboard',
      path: '/dashboard',
      icon: '🏠'
    },
    {
      name: 'Preferences',
      path: '/preferences',
      icon: '⚙️'
    },
    {
      name: 'Search',
      path: '/search',
      icon: '🔍'
    },
    {
      name: 'Recommendations',
      path: '/recommendations',
      icon: '💡'
    },
    {
      name: 'Itinerary',
      path: '/itinerary',
      icon: '🗺️'
    },

  ]

  const isActive = (path) => {
    return location.pathname === path
  }

  return (
    <div className="w-64 bg-black h-screen fixed left-0 top-0 shadow-lg">
      {/* Logo Section */}
      <div className="p-6 border-b border-gray-700">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-custom-yellow rounded-lg flex items-center justify-center">
            <span className="text-black text-xl font-bold">🗽</span>
          </div>
          <div>
            <h1 className="text-custom-yellow font-bold text-lg">NYC Planner</h1>
            <p className="text-gray-400 text-xs">Your NYC Adventure</p>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="mt-6">

        
        <ul className="space-y-1">
          {menuItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`flex items-center px-6 py-3 text-sm font-medium transition-colors duration-200 ${
                  isActive(item.path)
                    ? 'bg-custom-yellow text-black'
                    : 'text-gray-300 hover:bg-gray-800 hover:text-custom-yellow'
                }`}
              >
                <span className="mr-3 text-lg">{item.icon}</span>
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}

export default Sidebar
