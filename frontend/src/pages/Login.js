import React from 'react'
import AuthForm from '../components/AuthForm'
import { login } from '../services/authService'

export default function Login({ history }) {
  return (
    <AuthForm title="Welcome back" action="Log in"
      fields={[['email', 'Email', 'email'], ['password', 'Password', 'password']]}
      onSubmit={data => login(data).then(() => history.push('/tickets'))} />
  )
}
