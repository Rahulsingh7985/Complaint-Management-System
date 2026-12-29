import React from 'react'
import { Link } from 'react-router-dom'
import { currentUser } from '../components/PrivateRoute'

export default function Home() {
  const user = currentUser()
  return (
    <div className="hero">
      <h1>Report a problem and follow it until it’s closed.</h1>
      <p className="lead my-4">Raise a ticket, add a photo, and reply in one place.</p>
      <Link className="btn btn-primary btn-lg mr-3" to={user ? '/addTicket' : '/register'}>
        {user ? 'New ticket' : 'Create account'}
      </Link>
      <Link className="btn btn-link btn-lg" to={user ? '/tickets' : '/login'}>{user ? 'View tickets' : 'Log in'}</Link>
    </div>
  )
}
