import React, { useEffect, useState } from 'react'
import axios from '../utils/axiosInstance'
import toast, { Toaster } from 'react-hot-toast'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'

const VendorAnalytics = () => {
    const [stats, setStats] = useState({ revenue: 0, totalOrders: 0, products: 0, chartData: [] })
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const { data } = await axios.get('/analytics/vendor-stats')
                setStats(data)
            } catch { toast.error('Failed to load analytics') }
            finally { setLoading(false) }
        }
        fetchStats()
    }, [])

    if (loading) return <div className="text-center py-5"><div className="spinner-border text-success" /></div>

    return (
        <div className="container mt-4">
            <Toaster />
            <h2 className="fw-bold mb-4">📊 My Sales Analytics</h2>

            {/* Stat Cards */}
            <div className="row g-4 mb-5">
                <div className="col-md-4">
                    <div className="card border-0 shadow-sm" style={{ borderLeft: '4px solid #198754' }}>
                        <div className="card-body">
                            <p className="text-muted mb-1 small fw-semibold">TOTAL REVENUE</p>
                            <h3 className="fw-bold text-success mb-0">₹{stats.revenue.toLocaleString()}</h3>
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card border-0 shadow-sm" style={{ borderLeft: '4px solid #0d6efd' }}>
                        <div className="card-body">
                            <p className="text-muted mb-1 small fw-semibold">TOTAL ORDERS</p>
                            <h3 className="fw-bold text-primary mb-0">{stats.totalOrders}</h3>
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card border-0 shadow-sm" style={{ borderLeft: '4px solid #ffc107' }}>
                        <div className="card-body">
                            <p className="text-muted mb-1 small fw-semibold">PRODUCTS LISTED</p>
                            <h3 className="fw-bold text-warning mb-0">{stats.products}</h3>
                        </div>
                    </div>
                </div>
            </div>

            {/* Revenue Chart */}
            <div className="card shadow-sm p-4 mb-4">
                <h5 className="fw-semibold mb-4 text-secondary">Monthly Revenue (₹)</h5>
                {stats.chartData.length === 0 ? (
                    <p className="text-muted text-center py-4">No revenue data yet. Start selling!</p>
                ) : (
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={stats.chartData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip formatter={(v) => `₹${v}`} />
                            <Legend />
                            <Bar dataKey="revenue" fill="#198754" name="Revenue (₹)" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                )}
            </div>

            {/* Orders Trend Chart */}
            <div className="card shadow-sm p-4">
                <h5 className="fw-semibold mb-4 text-secondary">Monthly Orders</h5>
                {stats.chartData.length === 0 ? (
                    <p className="text-muted text-center py-4">No order data yet.</p>
                ) : (
                    <ResponsiveContainer width="100%" height={260}>
                        <LineChart data={stats.chartData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis allowDecimals={false} />
                            <Tooltip />
                            <Legend />
                            <Line type="monotone" dataKey="orders" stroke="#0d6efd" strokeWidth={2} dot={{ r: 4 }} name="Orders" />
                        </LineChart>
                    </ResponsiveContainer>
                )}
            </div>
        </div>
    )
}

export default VendorAnalytics
