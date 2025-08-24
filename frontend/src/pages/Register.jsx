import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { ToastContainer, toast } from 'react-toastify';

const Register = () => {
    const navigate = useNavigate()
    const { register, loading, error } = useAuth()
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        agreeToTerms: false
    })
    const [errors, setErrors] = useState({})

    const validateForm = () => {
        const newErrors = {}

        // Name validation
        if (!formData.name.trim()) {
            newErrors.name = 'Name is required'
        } else if (formData.name.trim().length < 2) {
            newErrors.name = 'Name must be at least 2 characters'
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!formData.email) {
            newErrors.email = 'Email is required'
        } else if (!emailRegex.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address'
        }

        // Password validation
        if (!formData.password) {
            newErrors.password = 'Password is required'
        } else if (formData.password.length < 8) {
            newErrors.password = 'Password must be at least 8 characters'
        } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
            newErrors.password = 'Password must contain at least one uppercase letter, one lowercase letter, and one number'
        }

        // Confirm password validation
        if (!formData.confirmPassword) {
            newErrors.confirmPassword = 'Please confirm your password'
        } else if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match'
        }

        // Terms agreement validation
        if (!formData.agreeToTerms) {
            newErrors.agreeToTerms = 'You must agree to the terms and conditions'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }))
        
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }))
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        
        if (!validateForm()) {
            return
        }

        try {
            await register({
                name: formData.name.trim(),
                email: formData.email.toLowerCase().trim(),
                password: formData.password
            })

            toast.success('Registration successful! Welcome to NYC Itinerary!')
            
            // Navigate to preferences page after successful registration
            navigate('/preferences')
        } catch (err) {
            const errorMessage = err.response?.data?.message || 'Registration failed. Please try again.'
            toast.error(errorMessage)
            
            // Handle specific backend errors
            if (err.response?.status === 409) {
                setErrors({ email: 'This email is already registered' })
            }
        }
    }

    return (
        <div className="min-h-screen bg-black flex font-courier">
            <ToastContainer />
            {/* Left Side - Patterned Background with Register Form */}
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

                {/* Register Form Container */}
                <div className="relative z-10 flex items-center justify-center min-h-screen px-8 py-8">
                    <div className="w-full max-w-md">
                        {/* Logo */}
                        <div className="text-center mb-8">
                            <div className="inline-flex items-center justify-center w-12 h-12 bg-black rounded-xl mb-4">
                                <svg className="w-6 h-6 text-custom-yellow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <h1 className="text-2xl font-bold text-black">Create your account</h1>
                            <p className="text-black mt-2">Join NYC Itinerary today</p>
                        </div>

                        {/* Register Form */}
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Name Field */}
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-black mb-2">
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    required
                                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-custom-yellow focus:border-custom-yellow transition-colors bg-white text-black placeholder-black ${
                                        errors.name ? 'border-red-500' : 'border-black'
                                    }`}
                                    placeholder="Enter your full name"
                                    value={formData.name}
                                    onChange={handleChange}
                                />
                                {errors.name && (
                                    <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                                )}
                            </div>

                            {/* Email Field */}
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-black mb-2">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    required
                                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-custom-yellow focus:border-custom-yellow transition-colors bg-white text-black placeholder-black ${
                                        errors.email ? 'border-red-500' : 'border-black'
                                    }`}
                                    placeholder="Enter your email"
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                                {errors.email && (
                                    <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                                )}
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
                                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-custom-yellow focus:border-custom-yellow transition-colors bg-white text-black placeholder-black ${
                                        errors.password ? 'border-red-500' : 'border-black'
                                    }`}
                                    placeholder="Create a strong password"
                                    value={formData.password}
                                    onChange={handleChange}
                                />
                                {errors.password && (
                                    <p className="mt-1 text-sm text-red-600">{errors.password}</p>
                                )}
                                <p className="mt-1 text-xs text-black opacity-70">
                                    Must be at least 8 characters with uppercase, lowercase, and number
                                </p>
                            </div>

                            {/* Confirm Password Field */}
                            <div>
                                <label htmlFor="confirmPassword" className="block text-sm font-medium text-black mb-2">
                                    Confirm Password
                                </label>
                                <input
                                    type="password"
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    required
                                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-custom-yellow focus:border-custom-yellow transition-colors bg-white text-black placeholder-black ${
                                        errors.confirmPassword ? 'border-red-500' : 'border-black'
                                    }`}
                                    placeholder="Confirm your password"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                />
                                {errors.confirmPassword && (
                                    <p className="mt-1 text-sm text-red-600">{errors.confirmPassword}</p>
                                )}
                            </div>

                            {/* Terms Agreement */}
                            <div className="flex items-start">
                                <input
                                    type="checkbox"
                                    id="agreeToTerms"
                                    name="agreeToTerms"
                                    checked={formData.agreeToTerms}
                                    onChange={handleChange}
                                    className="h-4 w-4 text-custom-yellow focus:ring-custom-yellow border-black rounded mt-1"
                                />
                                <label htmlFor="agreeToTerms" className="ml-2 block text-sm text-black">
                                    I agree to the{' '}
                                    <Link to="/terms" className="text-black hover:text-custom-yellow underline">
                                        Terms of Service
                                    </Link>{' '}
                                    and{' '}
                                    <Link to="/privacy" className="text-black hover:text-custom-yellow underline">
                                        Privacy Policy
                                    </Link>
                                </label>
                            </div>
                            {errors.agreeToTerms && (
                                <p className="text-sm text-red-600">{errors.agreeToTerms}</p>
                            )}

                            {/* Create Account Button */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-black text-custom-yellow py-3 px-4 rounded-lg font-medium hover:bg-custom-yellow hover:text-black focus:outline-none focus:ring-2 focus:ring-custom-yellow focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? 'Creating account...' : 'Create account'}
                            </button>

                            {/* Sign In Link */}
                            <div className="text-center">
                                <p className="text-black text-sm">
                                    Already have an account?{' '}
                                    <Link to="/login" className="text-black hover:text-custom-yellow font-medium">
                                        Sign in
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

export default Register
