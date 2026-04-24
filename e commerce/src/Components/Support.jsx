import React, { useEffect, useState } from 'react';
import axios from '../utils/axiosInstance';
import toast, { Toaster } from 'react-hot-toast';

const Support = () => {
    const [tickets, setTickets] = useState([]);
    const [subject, setSubject] = useState('');
    const [message, setMessage] = useState('');
    const userId = localStorage.getItem('userId');

    const fetchTickets = async () => {
        try {
            const { data } = await axios.get('/support/my-tickets');
            setTickets(data);
        } catch (error) {
            console.error('Error fetching tickets', error);
        }
    };

    useEffect(() => {
        if (userId) fetchTickets();
    }, [userId]);

    const handleCreateTicket = async (e) => {
        e.preventDefault();
        try {
            await axios.post('/support/create', { subject, message });
            toast.success('Ticket created successfully');
            setSubject('');
            setMessage('');
            fetchTickets();
        } catch (error) {
            toast.error('Error creating ticket');
        }
    };

    return (
        <div className="container mt-5">
            <Toaster />
            <div className="row">
                <div className="col-md-5">
                    <div className="card shadow-sm p-4">
                        <h4>Raise a Support Ticket</h4>
                        <form onSubmit={handleCreateTicket}>
                            <div className="mb-3">
                                <label className="form-label">Subject</label>
                                <input 
                                    type="text" 
                                    className="form-control" 
                                    value={subject} 
                                    onChange={(e) => setSubject(e.target.value)} 
                                    required 
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Message</label>
                                <textarea 
                                    className="form-control" 
                                    rows="4" 
                                    value={message} 
                                    onChange={(e) => setMessage(e.target.value)} 
                                    required
                                ></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary w-100">Submit Ticket</button>
                        </form>
                    </div>
                </div>
                <div className="col-md-7">
                    <h4>My Support History</h4>
                    <div className="list-group">
                        {tickets.length === 0 ? (
                            <p className="text-muted">No tickets raised yet.</p>
                        ) : (
                            tickets.map(ticket => (
                                <div key={ticket._id} className="list-group-item list-group-item-action mb-2 border rounded">
                                    <div className="d-flex w-100 justify-content-between">
                                        <h5 className="mb-1">{ticket.subject}</h5>
                                        <small className={`badge ${ticket.status === 'Open' ? 'bg-info' : 'bg-success'}`}>{ticket.status}</small>
                                    </div>
                                    <p className="mb-1 text-secondary">{ticket.message}</p>
                                    <small className="text-muted">Raised on: {new Date(ticket.createdAt).toLocaleDateString()}</small>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Support;
