import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { toast } from 'react-toastify';


const Login = () => {
    const navigate = useNavigate()
    const { login } = useAuth()
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        rememberMe: false
    })
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)

        try {            
            await login({
                email: formData.email,
                password: formData.password
            })
           
            toast.success('Login successful! 🗽✨');

            navigate('/dashboard') 
        } catch (err) {
            toast.error(err.response?.data?.message || 'Login failed. Please try again.')
        } finally {
            setLoading(false)
        }
    }


    return (
        <div className="min-h-screen bg-black flex font-courier">
            {/* Left Side - Patterned Background with Login Form */}
            <div className="flex-1 relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 bg-gradient-to-br from-custom-yellow to-custom-yellow-dark">
                    {/* Pattern overlay */}
                    <div className="absolute inset-0 opacity-20">
                        <div className="absolute top-20 left-20 w-32 h-32 bg-black rounded-full opacity-10"></div>
                        <div className="absolute top-40 right-32 w-24 h-24 bg-black rounded-full opacity-10"></div>
                        <div className="absolute bottom-32 left-32 w-28 h-28 bg-black rounded-full opacity-10"></div>
                        <div className="absolute bottom-20 right-20 w-20 h-20 bg-black rounded-full opacity-10"></div>
                    </div>
                </div>

                {/* Login Form Container */}
                <div className="relative z-10 flex items-center justify-center min-h-screen px-8">
                    <div className="w-full max-w-md">
                        {/* Logo */}
                        <div className="text-center mb-8">
                            <div className="inline-flex items-center justify-center w-12 h-12 bg-black rounded-xl mb-4">
                                <svg className="w-6 h-6 text-custom-yellow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <h1 className="text-2xl font-bold text-black">Welcome back</h1>
                            <p className="text-black mt-2">Sign in to your account</p>
                        </div>

                        {/* Login Form */}
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Email Field */}
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-black mb-2">
                                    Email address
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    required
                                    className="w-full px-4 py-3 border border-black rounded-lg focus:ring-2 focus:ring-custom-yellow focus:border-custom-yellow transition-colors bg-white text-black placeholder-black"
                                    placeholder="Enter your email"
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                            </div>

                            {/* Password Field */}
                            <div>
                                <label htmlFor="password" className="block text-sm font-medium text-black mb-2">
                                    Password
                                </label>
                                <input
                                    type="password"
                                    id="password"
                                    name="password"
                                    required
                                    className="w-full px-4 py-3 border border-black rounded-lg focus:ring-2 focus:ring-custom-yellow focus:border-custom-yellow transition-colors bg-white text-black placeholder-black"
                                    placeholder="Enter your password"
                                    value={formData.password}
                                    onChange={handleChange}
                                />
                            </div>

                            {/* Remember Me & Forgot Password */}
                            <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                    <input
                                        type="checkbox"
                                        id="rememberMe"
                                        name="rememberMe"
                                        checked={formData.rememberMe}
                                        onChange={handleChange}
                                        className="h-4 w-4 text-custom-yellow focus:ring-custom-yellow border-black rounded"
                                    />
                                    <label htmlFor="rememberMe" className="ml-2 block text-sm text-black">
                                        Remember me
                                    </label>
                                </div>
                                <Link to="/forgot-password" className="text-sm text-black hover:text-custom-yellow">
                                    Forgot password?
                                </Link>
                            </div>

                            {/* Sign In Button */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-black text-custom-yellow py-3 px-4 rounded-lg font-medium hover:bg-custom-yellow hover:text-black focus:outline-none focus:ring-2 focus:ring-custom-yellow focus:ring-offset-2 transition-colors"
                            >
                                {loading ? 'Signing in...' : 'Sign in'}
                            </button>


                            {/* Sign Up Link */}
                            <div className="text-center">
                                <p className="text-black text-sm">
                                    Don't have an account?{' '}
                                    <Link to="/register" className="text-black hover:text-custom-yellow font-medium">
                                        Sign up
                                    </Link>
                                </p>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Login
