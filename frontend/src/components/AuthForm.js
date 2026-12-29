import React, { useState } from 'react'
import { Button, Form } from 'react-bootstrap'

export default function AuthForm({ title, action, fields, onSubmit }) {
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = e => {
    e.preventDefault()
    setBusy(true)
    onSubmit(Object.fromEntries(new FormData(e.target))).catch(err => {
      setError(err.response?.data?.error || 'Could not reach the server. Try again.')
      setBusy(false)
    })
  }

  return (
    <div className="page">
      <Form className="panel narrow" onSubmit={submit}>
        <h1 className="h3 mb-4">{title}</h1>
        {error && <div className="alert alert-danger" role="alert">{error}</div>}
        {fields.map(([name, label, type = 'text']) => (
          <Form.Group key={name} controlId={name}>
            <Form.Label>{label}</Form.Label>
            <Form.Control name={name} type={type} required minLength={name === 'password' && action !== 'Log in' ? 8 : undefined} />
          </Form.Group>
        ))}
        <Button type="submit" block disabled={busy}>{action}</Button>
      </Form>
    </div>
  )
}
