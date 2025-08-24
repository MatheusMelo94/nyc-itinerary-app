import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Provider } from 'react-redux'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { store } from './store/store'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Preferences from './pages/Preferences'
import Search from './pages/Search'
import Recommendations from './pages/Recommendations'
import Itinerary from './pages/Itinerary'
import Profile from './pages/Profile'
import ProtectedRoute from './components/ProtectedRoute'
import Layout from './components/Layout'
import AuthInitializer from './components/AuthInitializer'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import './App.css'

// Create a client
const queryClient = new QueryClient()

function App() {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <Router>
          <AuthInitializer />
          <ToastContainer
            position="top-right"
            autoClose={5000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
            toastStyle={{
              fontFamily: 'Courier New, Courier, monospace',
              fontWeight: 'bold'
            }}
          />
          <Routes>
            {/* Standalone pages without header */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* Pages with header layout */}

            <Route path="/" element={
              <div className="min-h-screen bg-custom-yellow font-courier">
                <header className="bg-black shadow">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                      <div className="flex items-center">
                        <h1 className="text-xl font-semibold text-custom-yellow">
                          {import.meta.env.VITE_APP_NAME}
                        </h1>
                      </div>
                    </div>
                  </div>
                </header>
                
                <main>
                  <div className="text-center py-12">
                    <h2 className="text-3xl font-bold text-black mb-4">
                      Welcome to NYC Itinerary Planner
                    </h2>
                    <p className="text-black">
                      Your backend is running on port 3001 and this frontend is running on port 5173.
                    </p>
                  </div>
                </main>
              </div>
            } />
            
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Layout>
                  <Dashboard />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/preferences" element={
              <ProtectedRoute>
                <Layout>
                  <Preferences />
                </Layout>
              </ProtectedRoute>
            } />
            <Route path="/search" element={
              <ProtectedRoute>
                <Layout>
                  <Search />
                </Layout>
              </ProtectedRoute>
            } />
            <Route path="/recommendations" element={
              <ProtectedRoute>
                <Layout>
                  <Recommendations />
                </Layout>
              </ProtectedRoute>
            } />
            <Route path="/itinerary" element={
              <ProtectedRoute>
                <Layout>
                  <Itinerary />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/profile" element={
              <ProtectedRoute>
                <Layout>
                  <Profile />
                </Layout>
              </ProtectedRoute>
            } />
          </Routes>
        </Router>
      </QueryClientProvider>
    </Provider>
  )
}

export default App
