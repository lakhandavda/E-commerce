import React, { useEffect, useState } from 'react'
import axios from '../utils/axiosInstance'
import toast, { Toaster } from 'react-hot-toast'

const ProfilePage = () => {
    const [profile, setProfile] = useState({ fullName: '', email: '', phone: '', storeName: '', addresses: [] })
    const [editing, setEditing] = useState(false)
    const [fullName, setFullName] = useState('')
    const [phone, setPhone] = useState('')
    const [showAddressForm, setShowAddressForm] = useState(false)
    const [addr, setAddr] = useState({ label: 'Home', street: '', city: '', state: '', pincode: '' })

    const fetchProfile = async () => {
        try {
            const { data } = await axios.get('/user/profile')
            setProfile(data)
            setFullName(data.fullName)
            setPhone(data.phone)
        } catch { toast.error('Failed to load profile') }
    }

    useEffect(() => { fetchProfile() }, [])

    const handleUpdate = async (e) => {
        e.preventDefault()
        try {
            const { data } = await axios.put('/user/profile', { fullName, phone })
            toast.success(data.message)
            setProfile(prev => ({ ...prev, fullName, phone }))
            setEditing(false)
        } catch { toast.error('Failed to update profile') }
    }

    const handleAddAddress = async (e) => {
        e.preventDefault()
        try {
            const { data } = await axios.post('/user/address', addr)
            toast.success('Address added')
            setProfile(prev => ({ ...prev, addresses: data.addresses }))
            setAddr({ label: 'Home', street: '', city: '', state: '', pincode: '' })
            setShowAddressForm(false)
        } catch { toast.error('Failed to add address') }
    }

    const handleDeleteAddress = async (id) => {
        try {
            const { data } = await axios.delete(`/user/address/${id}`)
            setProfile(prev => ({ ...prev, addresses: data.addresses }))
            toast.success('Address removed')
        } catch { toast.error('Failed to remove address') }
    }

    return (
        <div className="container mt-4" style={{ maxWidth: 760 }}>
            <Toaster />
            <h2 className="mb-4 fw-bold">My Profile</h2>

            {/* Profile Card */}
            <div className="card shadow-sm mb-4">
                <div className="card-header bg-success text-white d-flex justify-content-between align-items-center">
                    <span className="fw-semibold">Personal Details</span>
                    <button className="btn btn-sm btn-light" onClick={() => setEditing(!editing)}>
                        {editing ? 'Cancel' : '✏️ Edit'}
                    </button>
                </div>
                <div className="card-body">
                    {editing ? (
                        <form onSubmit={handleUpdate}>
                            <div className="mb-3">
                                <label className="form-label">Full Name</label>
                                <input className="form-control" value={fullName} onChange={e => setFullName(e.target.value)} required />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Phone</label>
                                <input type="number" className="form-control" value={phone} onChange={e => setPhone(e.target.value)} />
                            </div>
                            <button type="submit" className="btn btn-success">Save Changes</button>
                        </form>
                    ) : (
                        <dl className="row mb-0">
                            <dt className="col-4">Name</dt><dd className="col-8">{profile.fullName}</dd>
                            <dt className="col-4">Email</dt><dd className="col-8">{profile.email}</dd>
                            <dt className="col-4">Phone</dt><dd className="col-8">{profile.phone || '—'}</dd>
                            {profile.storeName && <><dt className="col-4">Store</dt><dd className="col-8">{profile.storeName}</dd></>}
                        </dl>
                    )}
                </div>
            </div>

            {/* Saved Addresses */}
            <div className="card shadow-sm">
                <div className="card-header bg-white d-flex justify-content-between align-items-center">
                    <span className="fw-semibold">Saved Addresses</span>
                    <button className="btn btn-sm btn-outline-success" onClick={() => setShowAddressForm(!showAddressForm)}>
                        {showAddressForm ? 'Cancel' : '+ Add Address'}
                    </button>
                </div>
                <div className="card-body">
                    {showAddressForm && (
                        <form onSubmit={handleAddAddress} className="border rounded p-3 mb-3 bg-light">
                            <div className="row g-2">
                                <div className="col-md-4">
                                    <select className="form-select" value={addr.label} onChange={e => setAddr({ ...addr, label: e.target.value })}>
                                        <option>Home</option>
                                        <option>Work</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                                <div className="col-md-8">
                                    <input className="form-control" placeholder="Street" value={addr.street} onChange={e => setAddr({ ...addr, street: e.target.value })} required />
                                </div>
                                <div className="col-md-4">
                                    <input className="form-control" placeholder="City" value={addr.city} onChange={e => setAddr({ ...addr, city: e.target.value })} required />
                                </div>
                                <div className="col-md-4">
                                    <input className="form-control" placeholder="State" value={addr.state} onChange={e => setAddr({ ...addr, state: e.target.value })} required />
                                </div>
                                <div className="col-md-4">
                                    <input className="form-control" placeholder="Pincode" value={addr.pincode} onChange={e => setAddr({ ...addr, pincode: e.target.value })} required />
                                </div>
                            </div>
                            <button type="submit" className="btn btn-success btn-sm mt-2">Save Address</button>
                        </form>
                    )}

                    {profile.addresses?.length === 0 ? (
                        <p className="text-muted mb-0">No saved addresses yet.</p>
                    ) : (
                        <div className="row g-3">
                            {profile.addresses?.map(a => (
                                <div key={a._id} className="col-md-6">
                                    <div className="border rounded p-3 h-100 position-relative">
                                        <span className={`badge mb-2 ${a.label === 'Home' ? 'bg-success' : a.label === 'Work' ? 'bg-primary' : 'bg-secondary'}`}>{a.label}</span>
                                        <p className="mb-1 small">{a.street}</p>
                                        <p className="mb-0 small text-muted">{a.city}, {a.state} – {a.pincode}</p>
                                        <button
                                            className="btn btn-sm btn-outline-danger position-absolute top-0 end-0 m-2"
                                            onClick={() => handleDeleteAddress(a._id)}
                                        >✕</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default ProfilePage
