import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div>
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Find Your Dream Property</h1>
          <p className="text-xl mb-8">Search from thousands of properties for buy, rent, or sell</p>
          <Link to="/properties" className="btn-primary bg-blue-600">Browse Properties</Link>
        </div>
      </section>
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { title: 'Wide Selection', desc: 'Thousands of properties' },
              { title: 'Location Based', desc: 'Find nearby properties' },
              { title: 'Best Prices', desc: 'Competitive pricing' },
              { title: 'Easy Search', desc: 'Advanced filters' }
            ].map((feature, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg shadow text-center">
                <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
