import React, { useEffect, useState } from 'react'
import axios from '../utils/axiosInstance'
import toast, { Toaster } from 'react-hot-toast'

const UserManagement = () => {
    const [users, setUsers] = useState([])
    const [vendors, setVendors] = useState([])
    const [tab, setTab] = useState('users')

    const fetchUsers = async () => {
        try {
            const { data } = await axios.get('/user/admin/users')
            setUsers(data)
        } catch { toast.error('Failed to load users') }
    }

    const fetchVendors = async () => {
        try {
            const { data } = await axios.get('/user/admin/vendors')
            setVendors(data)
        } catch { toast.error('Failed to load vendors') }
    }

    useEffect(() => { fetchUsers(); fetchVendors() }, [])

    const toggleStatus = async (id) => {
        try {
            const { data } = await axios.patch(`/user/admin/status/${id}`)
            toast.success(data.message)
            setUsers(prev => prev.map(u => u._id === id ? { ...u, isActive: !u.isActive } : u))
        } catch { toast.error('Failed to update status') }
    }

    const toggleVerify = async (id) => {
        try {
            const { data } = await axios.patch(`/user/admin/verify/${id}`)
            toast.success(data.message)
            setVendors(prev => prev.map(v => v._id === id ? { ...v, isVerified: !v.isVerified } : v))
        } catch { toast.error('Failed to update vendor') }
    }

    return (
        <div className="container mt-4">
            <Toaster />
            <h2 className="fw-bold mb-4">User & Vendor Management</h2>

            <ul className="nav nav-tabs mb-4">
                <li className="nav-item">
                    <button className={`nav-link ${tab === 'users' ? 'active' : ''}`} onClick={() => setTab('users')}>
                        👥 Customers ({users.length})
                    </button>
                </li>
                <li className="nav-item">
                    <button className={`nav-link ${tab === 'vendors' ? 'active' : ''}`} onClick={() => setTab('vendors')}>
                        🏪 Vendors ({vendors.length})
                    </button>
                </li>
            </ul>

            {/* Users Tab */}
            {tab === 'users' && (
                <div className="card shadow-sm">
                    <div className="card-body p-0">
                        {users.length === 0 ? (
                            <p className="text-muted p-3">No customers registered yet.</p>
                        ) : (
                            <table className="table table-hover mb-0">
                                <thead className="table-light">
                                    <tr><th>Name</th><th>Email</th><th>Phone</th><th>Joined</th><th>Status</th></tr>
                                </thead>
                                <tbody>
                                    {users.map(u => (
                                        <tr key={u._id}>
                                            <td className="fw-semibold">{u.fullName}</td>
                                            <td>{u.email}</td>
                                            <td>{u.phone || '—'}</td>
                                            <td className="text-muted small">{new Date(u.createdAt).toLocaleDateString()}</td>
                                            <td>
                                                <button
                                                    className={`btn btn-sm ${u.isActive !== false ? 'btn-outline-danger' : 'btn-outline-success'}`}
                                                    onClick={() => toggleStatus(u._id)}
                                                >
                                                    {u.isActive !== false ? 'Suspend' : 'Activate'}
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>
            )}

            {/* Vendors Tab */}
            {tab === 'vendors' && (
                <div className="card shadow-sm">
                    <div className="card-body p-0">
                        {vendors.length === 0 ? (
                            <p className="text-muted p-3">No vendors registered yet.</p>
                        ) : (
                            <table className="table table-hover mb-0">
                                <thead className="table-light">
                                    <tr><th>Name</th><th>Email</th><th>Store</th><th>Joined</th><th>Verified</th></tr>
                                </thead>
                                <tbody>
                                    {vendors.map(v => (
                                        <tr key={v._id}>
                                            <td className="fw-semibold">{v.fullName}</td>
                                            <td>{v.email}</td>
                                            <td>{v.storeName || '—'}</td>
                                            <td className="text-muted small">{new Date(v.createdAt).toLocaleDateString()}</td>
                                            <td>
                                                <button
                                                    className={`btn btn-sm ${v.isVerified ? 'btn-success' : 'btn-outline-warning'}`}
                                                    onClick={() => toggleVerify(v._id)}
                                                >
                                                    {v.isVerified ? '✓ Verified' : 'Verify'}
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}

export default UserManagement
