# Real Estate API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
Include JWT token in headers:
```
Authorization: Bearer <token>
```

## Endpoints

### Authentication

#### Register
```
POST /auth/register
Body: {
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "9876543210",
  "userType": "buyer"
}
```

#### Login
```
POST /auth/login
Body: {
  "email": "john@example.com",
  "password": "password123"
}
```

### Properties

#### Get All Properties
```
GET /properties?city=NewYork&type=apartment&listingType=buy&minPrice=100000&maxPrice=500000&page=1&limit=12
```

#### Get Property by ID
```
GET /properties/:id
```

#### Create Property
```
POST /properties
Body: {
  "title": "Luxury Apartment",
  "description": "...",
  "type": "apartment",
  "listingType": "sell",
  "address": "123 Main St",
  "city": "New York",
  "state": "NY",
  "price": 500000,
  "bedrooms": 3,
  "bathrooms": 2,
  "area": { "value": 1200, "unit": "sqft" },
  "owner": "userId"
}
```

#### Search Nearby Properties
```
GET /properties/search/nearby?latitude=40.7128&longitude=-74.0060&distance=5000
```

### Users

#### Get User Profile
```
GET /users/:id
```

#### Update User Profile
```
PUT /users/:id
Body: { updated fields }
```

#### Add to Favorites
```
POST /users/:userId/favorites/:propertyId
```

#### Remove from Favorites
```
DELETE /users/:userId/favorites/:propertyId
```

### Inquiries

#### Create Inquiry
```
POST /inquiries
Body: {
  "property": "propertyId",
  "from": "userId",
  "to": "agentId",
  "message": "I'm interested in this property"
}
```

#### Get User Inquiries
```
GET /inquiries/user/:userId
```

#### Reply to Inquiry
```
POST /inquiries/:id/reply
Body: {
  "from": "userId",
  "message": "Thank you for your interest"
}
```

## Response Format

All responses are in JSON format:
```json
{
  "success": true,
  "data": {},
  "message": "Optional message"
}
```

## Error Handling

Errors include status code and message:
```json
{
  "success": false,
  "message": "Error description",
  "status": 400
}
```
