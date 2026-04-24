import React, { useEffect, useState } from 'react'
import axios from '../utils/axiosInstance'
import toast, { Toaster } from 'react-hot-toast'

const CategoryManagement = () => {
    const [categories, setCategories] = useState([])
    const [name, setName] = useState('')
    const [description, setDescription] = useState('')
    const [editId, setEditId] = useState(null)

    const fetchCategories = async () => {
        try {
            const { data } = await axios.get('/category/list')
            setCategories(data)
        } catch { toast.error('Failed to load categories') }
    }

    useEffect(() => { fetchCategories() }, [])

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            if (editId) {
                await axios.put(`/category/edit/${editId}`, { name, description })
                toast.success('Category updated')
            } else {
                await axios.post('/category/add', { name, description })
                toast.success('Category added')
            }
            setName(''); setDescription(''); setEditId(null)
            fetchCategories()
        } catch (error) {
            toast.error(error?.response?.data?.message || 'Error saving category')
        }
    }

    const handleEdit = (cat) => { setEditId(cat._id); setName(cat.name); setDescription(cat.description || '') }
    const handleCancel = () => { setEditId(null); setName(''); setDescription('') }

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this category?')) return
        try {
            await axios.delete(`/category/delete/${id}`)
            toast.success('Category deleted')
            fetchCategories()
        } catch { toast.error('Failed to delete') }
    }

    return (
        <div className="container mt-4">
            <Toaster />
            <h2 className="fw-bold mb-4">Category Management</h2>
            <div className="row g-4">
                {/* Form */}
                <div className="col-md-4">
                    <div className="card shadow-sm">
                        <div className="card-header bg-success text-white fw-semibold">
                            {editId ? 'Edit Category' : 'Add New Category'}
                        </div>
                        <div className="card-body">
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label">Category Name</label>
                                    <input className="form-control" value={name} onChange={e => setName(e.target.value)} required placeholder="e.g. Vegetables" />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Description (optional)</label>
                                    <input className="form-control" value={description} onChange={e => setDescription(e.target.value)} placeholder="Short description" />
                                </div>
                                <div className="d-flex gap-2">
                                    <button type="submit" className="btn btn-success flex-grow-1">{editId ? 'Update' : 'Add Category'}</button>
                                    {editId && <button type="button" className="btn btn-outline-secondary" onClick={handleCancel}>Cancel</button>}
                                </div>
                            </form>
                        </div>
                    </div>
                </div>

                {/* List */}
                <div className="col-md-8">
                    <div className="card shadow-sm">
                        <div className="card-header fw-semibold bg-light">All Categories ({categories.length})</div>
                        <div className="card-body p-0">
                            {categories.length === 0 ? (
                                <p className="text-muted p-3 mb-0">No categories yet. Add one!</p>
                            ) : (
                                <table className="table table-hover mb-0">
                                    <thead className="table-light">
                                        <tr><th>#</th><th>Name</th><th>Description</th><th>Actions</th></tr>
                                    </thead>
                                    <tbody>
                                        {categories.map((cat, i) => (
                                            <tr key={cat._id}>
                                                <td>{i + 1}</td>
                                                <td className="fw-semibold">{cat.name}</td>
                                                <td className="text-muted small">{cat.description || '—'}</td>
                                                <td>
                                                    <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleEdit(cat)}>Edit</button>
                                                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(cat._id)}>Delete</button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CategoryManagement
