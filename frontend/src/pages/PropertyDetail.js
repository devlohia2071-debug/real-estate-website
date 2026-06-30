import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import axiosInstance from '../api/axios';

function PropertyDetail() {
  const { id } = useParams();
  const { user } = useSelector(state => state.auth);
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const response = await axiosInstance.get(`/properties/${id}`);
        setProperty(response.data.data);
      } catch (error) {
        console.error('Error fetching property:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProperty();
  }, [id]);

  if (loading) return <div className="text-center py-12">Loading...</div>;
  if (!property) return <div className="text-center py-12">Property not found</div>;

  return (
    <div className="bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <div className="bg-gray-300 h-96 rounded-lg flex items-center justify-center mb-4"><p className="text-gray-500">Property Image</p></div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h1 className="text-2xl font-bold mb-2">{property.title}</h1>
            <p className="text-gray-600 mb-4">{property.address}, {property.city}</p>
            <p className="text-3xl font-bold text-blue-600 mb-4">₹{property.price}</p>
            <div className="space-y-2">
              <p><strong>Bedrooms:</strong> {property.bedrooms}</p>
              <p><strong>Bathrooms:</strong> {property.bathrooms}</p>
              <p><strong>Area:</strong> {property.area?.value} {property.area?.unit}</p>
              <p><strong>Type:</strong> {property.type}</p>
            </div>
            <button className="btn-primary w-full mt-6">Send Inquiry</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PropertyDetail;
