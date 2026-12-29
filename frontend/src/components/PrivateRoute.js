import React from 'react'
import { Route, Redirect } from 'react-router-dom'
import jwtDecode from 'jwt-decode'

export const currentUser = () => {
  try {
    const user = jwtDecode(localStorage.getItem('usertoken'))
    return user.exp * 1000 > Date.now() ? user : null
  } catch {
    return null
  }
}

export default function PrivateRoute({ component: Page, ...rest }) {
  return (
    <Route {...rest} render={props => (currentUser() ? <Page {...props} /> : <Redirect to="/login" />)} />
  )
}
