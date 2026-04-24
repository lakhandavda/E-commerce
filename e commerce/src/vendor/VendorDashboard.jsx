import React, { useEffect, useState } from 'react';
import axios from '../utils/axiosInstance';
import { Link } from 'react-router-dom';

const VendorDashboard = () => {
    const [stats, setStats] = useState({ products: 0, orders: 0 });
    const vendorId = localStorage.getItem('userId');

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const prodRes = await axios.get('/product/my-products');
                const orderRes = await axios.get('/order/vendor/list');
                setStats({
                    products: prodRes.data.products.length,
                    orders: orderRes.data.length
                });
            } catch (error) {
                console.error('Error fetching vendor stats', error);
            }
        };
        fetchStats();
    }, []);

    return (
        <div className="container mt-4">
            <h1 className="mb-4">Vendor Central</h1>
            <div className="row g-4 mb-4">
                <div className="col-md-6">
                    <div className="card shadow-sm border-0 border-start border-primary border-4">
                        <div className="card-body d-flex justify-content-between align-items-center">
                            <div>
                                <h6 className="text-muted mb-1">My Products</h6>
                                <h2 className="mb-0">{stats.products}</h2>
                            </div>
                            <Link to="/manage-product" className="btn btn-primary">Manage</Link>
                        </div>
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="card shadow-sm border-0 border-start border-success border-4">
                        <div className="card-body d-flex justify-content-between align-items-center">
                            <div>
                                <h6 className="text-muted mb-1">Total Orders</h6>
                                <h2 className="mb-0">{stats.orders}</h2>
                            </div>
                            <Link to="/order" className="btn btn-success">View Orders</Link>
                        </div>
                    </div>
                </div>
            </div>

            <div className="card shadow-sm p-4">
                <h4>Quick Actions</h4>
                <div className="d-flex gap-3 mt-3">
                    <Link to="/manage-product" className="btn btn-outline-dark">Add New Product</Link>
                    <Link to="/support" className="btn btn-outline-secondary">Contact Admin Support</Link>
                </div>
            </div>
        </div>
    );
};

export default VendorDashboard;
