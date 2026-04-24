import React, { useEffect, useState } from 'react';
import axios from '../utils/axiosInstance';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const AdminDashboard = () => {
    const [stats, setStats] = useState({ revenue: 0, users: 0, vendors: 0, products: 0, chartData: [] });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const { data } = await axios.get('/analytics/stats');
                setStats(data);
            } catch (error) {
                console.error('Error fetching stats', error);
            }
        };
        fetchStats();
    }, []);

    return (
        <div className="container mt-4">
            <h1 className="mb-4">Admin Analytics Dashboard</h1>
            
            <div className="row g-4 mb-5">
                <div className="col-md-3">
                    <div className="card bg-primary text-white shadow-sm border-0">
                        <div className="card-body">
                            <h6>Total Revenue</h6>
                            <h3>₹{stats.revenue}</h3>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card bg-success text-white shadow-sm border-0">
                        <div className="card-body">
                            <h6>Registered Customers</h6>
                            <h3>{stats.users}</h3>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card bg-info text-white shadow-sm border-0">
                        <div className="card-body">
                            <h6>Active Vendors</h6>
                            <h3>{stats.vendors}</h3>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card bg-warning text-white shadow-sm border-0">
                        <div className="card-body">
                            <h6>Products Listed</h6>
                            <h3>{stats.products}</h3>
                        </div>
                    </div>
                </div>
            </div>

            <div className="card shadow-sm p-4 mb-4">
                <h4 className="mb-4 text-secondary">Monthly Revenue Performance</h4>
                <div style={{ width: '100%', height: 400 }}>
                    <ResponsiveContainer>
                        <BarChart data={stats.chartData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="revenue" fill="#0d6efd" name="Revenue (₹)" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
