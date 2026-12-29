import React, { useState } from 'react'
import { createTicket } from '../services/ticketService'

export default function AddTicket({ history }) {
  const [error, setError] = useState('')

  const onSubmit = e => {
    e.preventDefault()
    createTicket(new FormData(e.target))
      .then(() => history.push('/tickets'))
      .catch(err => setError(err.response?.data?.error || 'Could not add ticket'))
  }

  return (
    <form className="col-md-6 mt-5 mx-auto" onSubmit={onSubmit}>
      <h1 className="h3 mb-3">Add Ticket</h1>
      {error && <div className="alert alert-danger">{error}</div>}
      <input className="form-control mb-3" name="name" placeholder="Ticket name" required />
      <textarea className="form-control mb-3" name="content" placeholder="Content" required />
      <textarea className="form-control mb-3" name="messages" placeholder="Message" />
      <input className="mb-3 d-block" type="file" name="img" accept="image/*" />
      <button className="btn btn-primary btn-block" type="submit">Submit</button>
    </form>
  )
}
