import React, { useCallback, useEffect, useState } from 'react'
import { Badge, Button, Dropdown, Form, Modal, Table } from 'react-bootstrap'
import { currentUser } from '../components/PrivateRoute'
import { API_URL } from '../services/api'
import { getTickets, addMessage, changeStatus } from '../services/ticketService'

const STATUSES = [
  { label: 'Opening', color: 'primary' },
  { label: 'Waiting', color: 'danger' },
  { label: 'Closed', color: 'success' }
]

export default function Tickets() {
  const isAdmin = currentUser()?.role === 1
  const [tickets, setTickets] = useState([])
  const [filter, setFilter] = useState()
  const [search, setSearch] = useState('')
  const [activeId, setActiveId] = useState(null)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const fail = err => setError(err.response?.data?.error || 'Request failed')
  const load = useCallback(() => getTickets(filter).then(res => setTickets(res.data)).catch(fail), [filter])

  useEffect(() => { load() }, [load])

  const submitMessage = e => {
    e.preventDefault()
    addMessage(activeId, message)
      .then(() => {
        setActiveId(null)
        setMessage('')
        load()
      })
      .catch(fail)
  }

  const visible = tickets.filter(t => (t.name || '').toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="mt-4">
      <h1 className="text-center">{isAdmin ? 'All Tickets' : 'My Tickets'}</h1>
      {error && <div className="alert alert-danger">{error}</div>}
      {STATUSES.map((s, i) => (
        <Button key={s.label} variant={s.color} className="mr-2" onClick={() => setFilter(i)}>{s.label}</Button>
      ))}
      <Button variant="dark" onClick={() => setFilter(undefined)}>All</Button>
      <Form.Control className="my-3" placeholder="Search ticket name" value={search} onChange={e => setSearch(e.target.value)} />

      <Table responsive size="sm">
        <thead>
          <tr><th>Name</th><th>Content</th><th>Image</th><th>Messages</th><th>Status</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {visible.map(t => (
            <tr key={t._id}>
              <td>{t.name}</td>
              <td>{t.content}</td>
              <td>{t.img && <a href={`${API_URL}/public/${t.img}`}><img width="100" alt={t.name} src={`${API_URL}/public/${t.img}`} /></a>}</td>
              <td>{t.messages.map(m => <div key={m._id}>{m.text}</div>)}</td>
              <td><Badge pill variant={STATUSES[t.status].color}>{STATUSES[t.status].label}</Badge></td>
              <td>
                <Button size="sm" className="mr-2" onClick={() => setActiveId(t._id)}>Add Message</Button>
                {isAdmin && (
                  <Dropdown className="d-inline">
                    <Dropdown.Toggle size="sm" variant="success" id={`status-${t._id}`}>Change Status</Dropdown.Toggle>
                    <Dropdown.Menu>
                      {STATUSES.map((s, i) => (
                        <Dropdown.Item key={s.label} onClick={() => changeStatus(t._id, i).then(load).catch(fail)}>{s.label}</Dropdown.Item>
                      ))}
                    </Dropdown.Menu>
                  </Dropdown>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Modal show={activeId !== null} onHide={() => setActiveId(null)}>
        <Form onSubmit={submitMessage}>
          <Modal.Header closeButton><Modal.Title>Add Message</Modal.Title></Modal.Header>
          <Modal.Body><Form.Control value={message} onChange={e => setMessage(e.target.value)} required /></Modal.Body>
          <Modal.Footer><Button type="submit">Send</Button></Modal.Footer>
        </Form>
      </Modal>
    </div>
  )
}
