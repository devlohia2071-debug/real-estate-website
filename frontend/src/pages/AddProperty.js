import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import axiosInstance from '../api/axios';

function AddProperty() {
  const { user } = useSelector(state => state.auth);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'apartment',
    listingType: 'sell',
    address: '',
    city: '',
    state: '',
    price: '',
    bedrooms: '',
    bathrooms: '',
    area: '',
    owner: user?.id
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.post('/properties', formData);
      navigate('/properties');
    } catch (error) {
      console.error('Error adding property:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="bg-white rounded-lg shadow p-8">
          <h1 className="text-3xl font-bold mb-6">Add New Property</h1>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input type="text" placeholder="Title" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required className="w-full px-4 py-2 border rounded" />
            <textarea placeholder="Description" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="w-full px-4 py-2 border rounded h-24" />
            <div className="grid grid-cols-2 gap-4">
              <select value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })} className="px-4 py-2 border rounded">
                <option value="apartment">Apartment</option>
                <option value="house">House</option>
                <option value="villa">Villa</option>
              </select>
              <select value={formData.listingType} onChange={(e) => setFormData({ ...formData, listingType: e.target.value })} className="px-4 py-2 border rounded">
                <option value="sell">Sell</option>
                <option value="rent">Rent</option>
              </select>
            </div>
            <input type="text" placeholder="Address" value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} required className="w-full px-4 py-2 border rounded" />
            <div className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="City" value={formData.city} onChange={(e) => setFormData({ ...formData, city: e.target.value })} required className="px-4 py-2 border rounded" />
              <input type="text" placeholder="State" value={formData.state} onChange={(e) => setFormData({ ...formData, state: e.target.value })} className="px-4 py-2 border rounded" />
            </div>
            <input type="number" placeholder="Price" value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })} required className="w-full px-4 py-2 border rounded" />
            <div className="grid grid-cols-3 gap-4">
              <input type="number" placeholder="Bedrooms" value={formData.bedrooms} onChange={(e) => setFormData({ ...formData, bedrooms: e.target.value })} className="px-4 py-2 border rounded" />
              <input type="number" placeholder="Bathrooms" value={formData.bathrooms} onChange={(e) => setFormData({ ...formData, bathrooms: e.target.value })} className="px-4 py-2 border rounded" />
              <input type="number" placeholder="Area (sqft)" value={formData.area} onChange={(e) => setFormData({ ...formData, area: e.target.value })} className="px-4 py-2 border rounded" />
            </div>
            <button type="submit" className="btn-primary w-full py-2">Add Property</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddProperty;
