import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import axiosInstance from '../api/axios';
import { setProperties, setLoading } from '../features/propertySlice';

function PropertyListing() {
  const dispatch = useDispatch();
  const { properties, isLoading } = useSelector(state => state.property);
  const [filters, setFilters] = useState({ city: '', type: '', minPrice: 0, maxPrice: 0 });

  const fetchProperties = async () => {
    try {
      dispatch(setLoading(true));
      const response = await axiosInstance.get('/properties', { params: filters });
      dispatch(setProperties(response.data.data || []));
    } catch (error) {
      console.error('Error fetching properties:', error);
    } finally {
      dispatch(setLoading(false));
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">Properties</h1>
        <div className="bg-white p-6 rounded-lg shadow mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <input type="text" placeholder="City" value={filters.city} onChange={(e) => setFilters({ ...filters, city: e.target.value })} className="px-4 py-2 border rounded" />
            <select value={filters.type} onChange={(e) => setFilters({ ...filters, type: e.target.value })} className="px-4 py-2 border rounded">
              <option value="">All Types</option>
              <option value="apartment">Apartment</option>
              <option value="house">House</option>
            </select>
            <input type="number" placeholder="Max Price" value={filters.maxPrice} onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })} className="px-4 py-2 border rounded" />
            <button onClick={fetchProperties} className="btn-primary">Filter</button>
          </div>
        </div>
        {isLoading ? (
          <div className="text-center py-12">Loading...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {properties && properties.length > 0 ? (
              properties.map((property) => (
                <div key={property._id} className="bg-white rounded-lg shadow overflow-hidden hover:shadow-lg transition">
                  <div className="bg-gray-300 h-48 flex items-center justify-center"><p className="text-gray-500">Property Image</p></div>
                  <div className="p-4">
                    <h3 className="font-bold text-lg mb-2">{property.title}</h3>
                    <p className="text-gray-600 mb-2">{property.city}</p>
                    <p className="text-blue-600 font-bold text-xl mb-4">₹{property.price}</p>
                    <Link to={`/property/${property._id}`} className="btn-primary w-full text-center block">View Details</Link>
                  </div>
                </div>
              ))
            ) : (
              <p className="col-span-3 text-center text-gray-600">No properties found</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default PropertyListing;
