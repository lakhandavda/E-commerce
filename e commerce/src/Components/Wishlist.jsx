import React, { useEffect, useState } from 'react';
import axios from '../utils/axiosInstance';
import toast, { Toaster } from 'react-hot-toast';
import { Link } from 'react-router-dom';

const Wishlist = () => {
    const [wishlist, setWishlist] = useState({ products: [] });
    const userId = localStorage.getItem('userId');

    useEffect(() => {
        const fetchWishlist = async () => {
            try {
                const { data } = await axios.get(`/wishlist/${userId}`);
                setWishlist(data);
            } catch (error) {
                console.error('Error fetching wishlist', error);
            }
        };
        fetchWishlist();
    }, [userId]);

    const handleRemove = async (productId) => {
        try {
            await axios.post('/wishlist/remove', { userId, productId });
            setWishlist(prev => ({
                ...prev,
                products: prev.products.filter(p => p._id !== productId)
            }));
            toast.success('Removed from wishlist');
        } catch (error) {
            toast.error('Error removing product');
        }
    };

    return (
        <div className="container mt-5">
            <Toaster />
            <h2 className="mb-4">My Wishlist</h2>
            {wishlist.products.length === 0 ? (
                <p>Your wishlist is empty.</p>
            ) : (
                <div className="row">
                    {wishlist.products.map(product => (
                        <div key={product._id} className="col-md-3 mb-4">
                            <div className="card h-100 shadow-sm">
                                <img 
                                    src={`http://localhost:3000/upload/${product.productImage}`} 
                                    className="card-img-top" 
                                    alt={product.productName} 
                                    style={{ height: '200px', objectFit: 'cover' }}
                                />
                                <div className="card-body">
                                    <h5 className="card-title">{product.productName}</h5>
                                    <p className="card-text text-success fw-bold">₹{product.productPrice}</p>
                                    <div className="d-grid gap-2">
                                        <Link to={`/product-details/${product._id}`} className="btn btn-outline-primary btn-sm">View Details</Link>
                                        <button 
                                            className="btn btn-danger btn-sm" 
                                            onClick={() => handleRemove(product._id)}
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Wishlist;
