import React, { useCallback, useEffect, useState } from 'react'
import { Badge, Button, Dropdown, Form, Modal } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { currentUser } from '../components/PrivateRoute'
import { API_URL } from '../services/api'
import { getTickets, addMessage, changeStatus } from '../services/ticketService'

const STATUSES = [
  { label: 'Open', color: 'primary' },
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
  const [expanded, setExpanded] = useState(null)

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
    <div className="page">
      <h1 className="mb-3">{isAdmin ? 'All tickets' : 'My tickets'}</h1>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="d-flex flex-wrap mb-3">
        {[undefined, 0, 1, 2].map(i => (
          <Button key={String(i)} className="mr-2 mb-2" variant={filter === i ? 'primary' : 'outline-secondary'} onClick={() => setFilter(i)}>
            {i === undefined ? 'All' : STATUSES[i].label}
          </Button>
        ))}
        <Form.Control className="ml-md-auto w-auto mb-2" placeholder="Search by title" aria-label="Search by title" value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      {visible.length === 0 && (
        <div className="panel text-center">No tickets to show. <Link to="/addTicket">Create a ticket</Link></div>
      )}
      {visible.map(t => (
        <article key={t._id} className={`panel ticket s${t.status}`}>
          {t.img && (
            <a className="ticket-thumb" href={`${API_URL}/public/${t.img}`}>
              <img alt={`Attachment for ${t.name}`} src={`${API_URL}/public/${t.img}`} />
            </a>
          )}
          <div className="ticket-body">
            <h2 className="h6 mb-1">{t.name}</h2>
            <p className="mb-1">{t.content}</p>
            {(expanded === t._id ? t.messages : t.messages.slice(-1)).map(m => <div className="msg" key={m._id}>{m.text}</div>)}
            {t.messages.length > 1 && (
              <Button variant="link" size="sm" className="p-0" aria-expanded={expanded === t._id} onClick={() => setExpanded(expanded === t._id ? null : t._id)}>
                {expanded === t._id ? 'Hide earlier messages' : `Show all ${t.messages.length} messages`}
              </Button>
            )}
          </div>
          <div className="ticket-side">
            <Badge pill variant={STATUSES[t.status].color}>{STATUSES[t.status].label}</Badge>
            <Button size="sm" onClick={() => setActiveId(t._id)}>Add message</Button>
            {isAdmin && (
              <Dropdown className="d-inline">
                <Dropdown.Toggle size="sm" variant="outline-secondary" id={`status-${t._id}`}>Change status</Dropdown.Toggle>
                <Dropdown.Menu>
                  {STATUSES.map((s, i) => (
                    <Dropdown.Item key={s.label} onClick={() => changeStatus(t._id, i).then(load).catch(fail)}>{s.label}</Dropdown.Item>
                  ))}
                </Dropdown.Menu>
              </Dropdown>
            )}
          </div>
        </article>
      ))}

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
