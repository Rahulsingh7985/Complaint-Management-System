import React from 'react'
import AuthForm from '../components/AuthForm'
import { register } from '../services/authService'

export default function Register({ history }) {
  return (
    <AuthForm title="Create your account" action="Create account"
      fields={[['first_name', 'First name'], ['last_name', 'Last name'], ['email', 'Email', 'email'], ['password', 'Password (8 or more characters)', 'password']]}
      onSubmit={data => register(data).then(() => history.push('/login'))} />
  )
}
