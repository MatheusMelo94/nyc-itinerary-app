import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { loginStart, loginSuccess, loginFailure, registerStart, registerSuccess, registerFailure, logout } from '../store/authSlice'
import api from '../api/axios'

export const useAuth = () => {
  const dispatch = useDispatch()
  const { user, token, isAuthenticated, loading, error } = useSelector(state => state.auth)

  // Load user data from token on app start
  const loadUser = async () => {
    const token = localStorage.getItem('token')
    if (token && !isAuthenticated) {
      try {
        // Set the token in axios headers
        api.defaults.headers.common['Authorization'] = `Bearer ${token}`
        
        // Fetch current user data
        const response = await api.get('/auth/me')
        
        // Update Redux state with user data
        dispatch(loginSuccess({
          user: response.data,
          token: token
        }))
      } catch (error) {
        // If token is invalid, remove it
        localStorage.removeItem('token')
        delete api.defaults.headers.common['Authorization']
      }
    }
  }

  const login = async (credentials) => {
    try {
      dispatch(loginStart())
      const response = await api.post('/auth/signin', credentials)
      
      // Set the token in axios headers
      api.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`
      
      dispatch(loginSuccess(response.data))
      return response.data
    } catch (error) {
      dispatch(loginFailure(error.response?.data?.message || 'Login failed'))
      throw error
    }
  }

  const register = async (credentials) => {
    try {
      dispatch(registerStart())
      const response = await api.post('/auth/signup', credentials)
      
      // Set the token in axios headers
      api.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`
      
      dispatch(registerSuccess(response.data))
      return response.data
    } catch (error) {
      dispatch(registerFailure(error.response?.data?.message || 'Registration failed'))
      throw error
    }
  }

  const logoutUser = () => {
    dispatch(logout())
    delete api.defaults.headers.common['Authorization']
  }

  return {
    user,
    token,
    isAuthenticated,
    loading,
    error,
    login,
    register,
    logout: logoutUser,
    loadUser
  }
}
