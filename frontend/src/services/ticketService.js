import api from './api'

export const getTickets = status =>
  status === undefined
    ? api.get('/tickets/getTicketAll')
    : api.post('/tickets/filterStatus', { status })

export const createTicket = formData => api.post('/tickets/addTickets', formData)
export const addMessage = (id, messages) => api.post('/tickets/addMessages', { id, messages })
export const changeStatus = (id, status) => api.put('/tickets/changeStatus', { id, status })
