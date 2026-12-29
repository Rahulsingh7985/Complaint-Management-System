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
    <div className="page">
    <form className="panel narrow" onSubmit={onSubmit}>
      <h1 className="h3 mb-3">New ticket</h1>
      {error && <div className="alert alert-danger">{error}</div>}
      <input className="form-control mb-3" name="name" placeholder="Short title" aria-label="Title" required />
      <textarea className="form-control mb-3" name="content" placeholder="What went wrong?" aria-label="Description" rows="4" required />
      <textarea className="form-control mb-3" name="messages" placeholder="Extra note (optional)" aria-label="Note" />
      <input className="mb-3 d-block" type="file" name="img" accept="image/*" />
      <button className="btn btn-primary btn-block" type="submit">Create ticket</button>
    </form>
    </div>
  )
}
