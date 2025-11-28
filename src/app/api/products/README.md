# Products API Documentation

This API provides comprehensive CRUD operations for the `store_product` table with advanced filtering, pagination, and relationship support.

## Base URL

```
/api/products
```

## Endpoints

### 1. Get All Products

**GET** `/api/products`

Retrieves a paginated list of products with optional filtering and sorting.

#### Query Parameters

| Parameter     | Type    | Description                              | Example             |
| ------------- | ------- | ---------------------------------------- | ------------------- |
| `page`        | number  | Page number (default: 1)                 | `?page=2`           |
| `limit`       | number  | Items per page (default: 10, max: 100)   | `?limit=20`         |
| `sort_by`     | string  | Sort field (default: created_at)         | `?sort_by=price`    |
| `sort_order`  | string  | Sort direction: asc/desc (default: desc) | `?sort_order=asc`   |
| `gender`      | string  | Filter by gender                         | `?gender=male`      |
| `brand_id`    | number  | Filter by brand ID                       | `?brand_id=1`       |
| `category_id` | number  | Filter by category ID                    | `?category_id=2`    |
| `is_active`   | boolean | Filter by active status                  | `?is_active=true`   |
| `min_price`   | number  | Minimum price filter                     | `?min_price=10.00`  |
| `max_price`   | number  | Maximum price filter                     | `?max_price=100.00` |
| `search`      | string  | Search in name and description           | `?search=shirt`     |

#### Example Request

```bash
GET /api/products?page=1&limit=10&gender=male&min_price=20&max_price=100&search=shirt&sort_by=price&sort_order=asc
```

#### Example Response

```json
{
  "success": true,
  "data": {
    "data": [
      {
        "id": 1,
        "unique_id": "PROD-001",
        "name": "Cotton T-Shirt",
        "price": 25.99,
        "discount": 5,
        "description": "Comfortable cotton t-shirt",
        "gender": "male",
        "size_and_fit": "Regular fit",
        "look_after_me": "Machine wash cold",
        "origin_url": "https://example.com/product/1",
        "is_active": true,
        "created_at": "2024-01-01T00:00:00Z",
        "updated_at": "2024-01-01T00:00:00Z",
        "brand_id": 1,
        "category_id": 1,
        "brand": {
          "id": 1,
          "name": "Nike"
        },
        "category": {
          "id": 1,
          "name": "T-Shirts"
        }
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 50,
      "total_pages": 5
    }
  }
}
```

### 2. Get Single Product

**GET** `/api/products/[id]`

Retrieves a single product by ID with related brand and category information.

#### Example Request

```bash
GET /api/products/1
```

#### Example Response

```json
{
  "success": true,
  "data": {
    "id": 1,
    "unique_id": "PROD-001",
    "name": "Cotton T-Shirt",
    "price": 25.99,
    "discount": 5,
    "description": "Comfortable cotton t-shirt",
    "gender": "male",
    "size_and_fit": "Regular fit",
    "look_after_me": "Machine wash cold",
    "origin_url": "https://example.com/product/1",
    "is_active": true,
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-01T00:00:00Z",
    "brand_id": 1,
    "category_id": 1,
    "brand": {
      "id": 1,
      "name": "Nike"
    },
    "category": {
      "id": 1,
      "name": "T-Shirts"
    }
  }
}
```

### 3. Create Product

**POST** `/api/products`

Creates a new product.

#### Request Body

```json
{
  "unique_id": "PROD-002",
  "name": "Denim Jeans",
  "price": 59.99,
  "discount": 10,
  "description": "Classic blue denim jeans",
  "gender": "male",
  "size_and_fit": "Slim fit",
  "look_after_me": "Machine wash cold, hang dry",
  "origin_url": "https://example.com/product/2",
  "is_active": true,
  "brand_id": 2,
  "category_id": 3
}
```

#### Example Response

```json
{
  "success": true,
  "data": {
    "id": 2,
    "unique_id": "PROD-002",
    "name": "Denim Jeans",
    "price": 59.99,
    "discount": 10,
    "description": "Classic blue denim jeans",
    "gender": "male",
    "size_and_fit": "Slim fit",
    "look_after_me": "Machine wash cold, hang dry",
    "origin_url": "https://example.com/product/2",
    "is_active": true,
    "created_at": "2024-01-01T12:00:00Z",
    "updated_at": "2024-01-01T12:00:00Z",
    "brand_id": 2,
    "category_id": 3,
    "brand": {
      "id": 2,
      "name": "Levi's"
    },
    "category": {
      "id": 3,
      "name": "Jeans"
    }
  },
  "message": "Product created successfully"
}
```

### 4. Update Product

**PUT** `/api/products/[id]`

Updates an existing product. All fields are optional.

#### Request Body

```json
{
  "name": "Updated Denim Jeans",
  "price": 49.99,
  "discount": 15,
  "is_active": false
}
```

#### Example Response

```json
{
  "success": true,
  "data": {
    "id": 2,
    "unique_id": "PROD-002",
    "name": "Updated Denim Jeans",
    "price": 49.99,
    "discount": 15,
    "description": "Classic blue denim jeans",
    "gender": "male",
    "size_and_fit": "Slim fit",
    "look_after_me": "Machine wash cold, hang dry",
    "origin_url": "https://example.com/product/2",
    "is_active": false,
    "created_at": "2024-01-01T12:00:00Z",
    "updated_at": "2024-01-01T15:30:00Z",
    "brand_id": 2,
    "category_id": 3,
    "brand": {
      "id": 2,
      "name": "Levi's"
    },
    "category": {
      "id": 3,
      "name": "Jeans"
    }
  },
  "message": "Product updated successfully"
}
```

### 5. Delete Product

**DELETE** `/api/products/[id]`

Deletes a product by ID.

#### Example Response

```json
{
  "success": true,
  "message": "Product \"Updated Denim Jeans\" deleted successfully"
}
```

## Error Responses

All endpoints return consistent error responses:

```json
{
  "success": false,
  "error": "Error message describing what went wrong"
}
```

### Common HTTP Status Codes

- `200` - Success
- `201` - Created (for POST requests)
- `400` - Bad Request (validation errors)
- `404` - Not Found
- `409` - Conflict (duplicate unique_id)
- `500` - Internal Server Error

## Data Validation

### Required Fields (for creation)

- `unique_id` - Must be unique across all products
- `name` - Product name
- `price` - Must be non-negative
- `discount` - Must be non-negative
- `description` - Product description
- `gender` - Must be "male", "female", or "unisex"
- `size_and_fit` - Size and fit information
- `look_after_me` - Care instructions
- `origin_url` - Original product URL
- `brand_id` - Must reference existing brand
- `category_id` - Must reference existing category

### Optional Fields

- `is_active` - Defaults to `true` if not provided

## Usage Examples

### JavaScript/TypeScript

```typescript
// Get all products with filtering
const response = await fetch(
  '/api/products?gender=male&min_price=20&max_price=100&page=1&limit=10',
);
const data = await response.json();

// Create a new product
const newProduct = await fetch('/api/products', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    unique_id: 'PROD-003',
    name: 'Summer Dress',
    price: 79.99,
    discount: 0,
    description: 'Light summer dress',
    gender: 'female',
    size_and_fit: 'Regular fit',
    look_after_me: 'Hand wash only',
    origin_url: 'https://example.com/product/3',
    is_active: true,
    brand_id: 3,
    category_id: 4,
  }),
});

// Update a product
const updatedProduct = await fetch('/api/products/1', {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    price: 29.99,
    discount: 10,
  }),
});

// Delete a product
const deletedProduct = await fetch('/api/products/1', {
  method: 'DELETE',
});
```

### cURL Examples

```bash
# Get all products
curl -X GET "http://localhost:3000/api/products?page=1&limit=10&gender=male"

# Get single product
curl -X GET "http://localhost:3000/api/products/1"

# Create product
curl -X POST "http://localhost:3000/api/products" \
  -H "Content-Type: application/json" \
  -d '{
    "unique_id": "PROD-004",
    "name": "Winter Jacket",
    "price": 129.99,
    "discount": 20,
    "description": "Warm winter jacket",
    "gender": "unisex",
    "size_and_fit": "Regular fit",
    "look_after_me": "Dry clean only",
    "origin_url": "https://example.com/product/4",
    "is_active": true,
    "brand_id": 4,
    "category_id": 5
  }'

# Update product
curl -X PUT "http://localhost:3000/api/products/1" \
  -H "Content-Type: application/json" \
  -d '{"price": 39.99, "discount": 15}'

# Delete product
curl -X DELETE "http://localhost:3000/api/products/1"
```

## Notes

- All timestamps are in ISO 8601 format
- The API automatically handles relationship loading for brands and categories
- Pagination is 1-indexed (page 1 is the first page)
- Search functionality uses case-insensitive partial matching
- All monetary values are handled as numbers (not strings)
- The API validates foreign key relationships before creating/updating products

