import React from 'react'
import { BrowserRouter as Router, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import PrivateRoute from './components/PrivateRoute'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import AddTicket from './pages/AddTicket'
import Tickets from './pages/Tickets'
import Profile from './pages/Profile'

export default function App() {
  return (
    <Router>
      <Navbar />
      <div className="container">
        <Route exact path="/" component={Home} />
        <Route exact path="/register" component={Register} />
        <Route exact path="/login" component={Login} />
        <PrivateRoute exact path="/addTicket" component={AddTicket} />
        <PrivateRoute exact path="/tickets" component={Tickets} />
        <PrivateRoute exact path="/userProfile" component={Profile} />
      </div>
    </Router>
  )
}
