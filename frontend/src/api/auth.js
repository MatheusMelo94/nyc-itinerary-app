import axios from './axios';

export const login = (credentials) =>
  axios.post('/auth/signin', credentials);

export const register = (credentials) =>
  axios.post('/auth/signup', credentials);
