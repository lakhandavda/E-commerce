import React, { useEffect, useState } from 'react'
import axios from '../utils/axiosInstance'
import toast, { Toaster } from 'react-hot-toast'

const SupportManagement = () => {
    const [tickets, setTickets] = useState([])
    const [filter, setFilter] = useState('all')

    const fetchTickets = async () => {
        try {
            const { data } = await axios.get('/support/all')
            setTickets(data)
        } catch { toast.error('Failed to load tickets') }
    }

    useEffect(() => { fetchTickets() }, [])

    const handleResolve = async (id) => {
        try {
            await axios.patch(`/support/resolve/${id}`)
            toast.success('Ticket marked as resolved')
            setTickets(prev => prev.map(t => t._id === id ? { ...t, status: 'resolved' } : t))
        } catch { toast.error('Failed to resolve ticket') }
    }

    const statusColor = (s) => {
        if (s === 'Open') return 'danger'
        if (s === 'resolved') return 'success'
        if (s === 'In Progress') return 'warning'
        return 'secondary'
    }

    const filtered = filter === 'all' ? tickets : tickets.filter(t => t.status.toLowerCase() === filter)

    return (
        <div className="container mt-4">
            <Toaster />
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="fw-bold mb-0">Support Tickets</h2>
                <select className="form-select w-auto" value={filter} onChange={e => setFilter(e.target.value)}>
                    <option value="all">All ({tickets.length})</option>
                    <option value="open">Open</option>
                    <option value="in progress">In Progress</option>
                    <option value="resolved">Resolved</option>
                </select>
            </div>

            {filtered.length === 0 ? (
                <div className="text-center py-5 text-muted">No tickets found.</div>
            ) : (
                <div className="row g-3">
                    {filtered.map(ticket => (
                        <div key={ticket._id} className="col-12">
                            <div className="card shadow-sm border-start border-4" style={{ borderColor: ticket.status === 'Open' ? '#dc3545' : '#198754' }}>
                                <div className="card-body">
                                    <div className="d-flex justify-content-between align-items-start">
                                        <div className="flex-grow-1">
                                            <div className="d-flex align-items-center gap-2 mb-1">
                                                <span className={`badge bg-${statusColor(ticket.status)}`}>{ticket.status}</span>
                                                <h6 className="mb-0 fw-semibold">{ticket.subject}</h6>
                                            </div>
                                            <p className="text-muted mb-1 small">{ticket.message}</p>
                                            <small className="text-muted">
                                                From: <strong>{ticket.userId?.fullName || 'Unknown'}</strong> ({ticket.userId?.email}) · {new Date(ticket.createdAt).toLocaleString()}
                                            </small>
                                        </div>
                                        {ticket.status !== 'resolved' && (
                                            <button
                                                className="btn btn-sm btn-outline-success ms-3"
                                                onClick={() => handleResolve(ticket._id)}
                                            >
                                                ✓ Resolve
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default SupportManagement
