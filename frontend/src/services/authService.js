import api from './api'

export const register = user => api.post('/users/register', user)

export const login = async credentials => {
  const { data } = await api.post('/users/login', credentials)
  localStorage.setItem('usertoken', data)
}
