import React from 'react'
import { currentUser } from '../components/PrivateRoute'

export default function Profile() {
  const user = currentUser()
  return (
    <div className="page">
      <div className="panel narrow">
        <h1 className="h3">{user.first_name} {user.last_name}</h1>
        <p className="mb-1">{user.email}</p>
        <span className="badge badge-secondary">{user.role === 1 ? 'Admin' : 'User'}</span>
      </div>
    </div>
  )
}
