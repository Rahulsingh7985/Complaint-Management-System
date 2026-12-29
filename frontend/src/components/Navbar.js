import React from 'react'
import { Link, NavLink, withRouter } from 'react-router-dom'
import { Container, Nav, Navbar as Bar } from 'react-bootstrap'
import { currentUser } from './PrivateRoute'

function Navbar({ history }) {
  const links = currentUser()
    ? [['/tickets', 'Tickets'], ['/addTicket', 'New ticket'], ['/userProfile', 'Profile']]
    : [['/login', 'Log in'], ['/register', 'Register']]

  const logOut = () => {
    localStorage.removeItem('usertoken')
    history.push('/')
  }

  return (
    <Bar expand="md" variant="dark" className="topbar" collapseOnSelect>
      <Container>
        <Bar.Brand as={Link} to="/">Complaint Desk</Bar.Brand>
        <Bar.Toggle aria-controls="menu" />
        <Bar.Collapse id="menu">
          <Nav className="ml-auto">
            {links.map(([to, label]) => (
              <Nav.Link as={NavLink} key={to} to={to} eventKey={to} active={false}>{label}</Nav.Link>
            ))}
            {currentUser() && <Nav.Link eventKey="out" onClick={logOut}>Log out</Nav.Link>}
          </Nav>
        </Bar.Collapse>
      </Container>
    </Bar>
  )
}

export default withRouter(Navbar)
