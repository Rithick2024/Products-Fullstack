# Product CRUD Application

Full Stack Product Management Application using:

- React + TypeScript + Tailwind CSS
- FastAPI
- MongoDB

---

# Project Structure

```bash
product-crud/
├── backend/
│   └── fastapi_product_crud
└── frontend/
    └── react_product_crud_frontend
```

---

# Backend Setup (FastAPI + MongoDB)

## 1. Go to Backend Folder

```bash
cd fastapi_product_crud
```

---

## 2. Create Virtual Environment

### Mac/Linux

```bash
python3 -m venv venv
```

Activate:

```bash
source venv/bin/activate
```

---

## 3. Install Dependencies

```bash
pip install -r requirements.txt
```

---

# MongoDB Setup

## Option 1: Local MongoDB

### Install MongoDB

```bash
brew tap mongodb/brew
brew install mongodb-community
```

### Start MongoDB

```bash
brew services start mongodb-community
```

Check status:

```bash
brew services list
```

Expected:

```bash
mongodb-community started
```

---

## Option 2: MongoDB Atlas (Cloud Recommended)

Create free account:

https://www.mongodb.com/cloud/atlas/register

Create cluster and get connection string.

Example:

```env
MONGO_URL=mongodb+srv://username:password@cluster.mongodb.net/?retryWrites=true&w=majority
```

---

# Configure Environment

Update `.env`

```env
MONGO_URL=mongodb://localhost:27017
```

OR Atlas connection string.

---

# Run Backend

```bash
uvicorn app.main:app --reload
```

Backend runs on:

```txt
http://127.0.0.1:8000
```

Swagger Docs:

```txt
http://127.0.0.1:8000/docs
```

---

# Frontend Setup (React + Tailwind)

## 1. Go to Frontend Folder

```bash
cd react_product_crud_frontend
```

---

## 2. Install Dependencies

```bash
npm install
```

---

## 3. Run Frontend

```bash
npm run dev
```

Frontend runs on:

```txt
http://localhost:5173
```

---

# CORS Configuration

Ensure backend `main.py` contains:

```python
from fastapi.middleware.cors import CORSMiddleware

origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

---

# Product Fields

| Field | Type |
|---|---|
| product_name | string |
| price | number |
| old_price | number |
| category_type | string |
| is_active | boolean |
| description | textarea |

---

# Category Options

- Vegetables
- Fruits & Nuts
- Dairy & creams
- Packages Food
- Staples

---

# API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/products/` | List Products |
| POST | `/products/` | Create Product |
| PUT | `/products/{id}` | Update Product |
| DELETE | `/products/{id}` | Delete Product |

---

# Features

## Frontend

- Product Table
- Search
- Pagination
- Add Product Modal
- Edit Product Modal
- Delete Confirmation
- Responsive UI
- Tailwind Styling

## Backend

- FastAPI CRUD APIs
- MongoDB Integration
- Async Operations
- Pydantic Validation
- Swagger Documentation

---

# MongoDB GUI (Optional)

Install MongoDB Compass:

https://www.mongodb.com/products/tools/compass

Connect using:

```txt
mongodb://localhost:27017
```

Database:

```txt
product_db
```

Collection:

```txt
products
```

---

# Tech Stack

## Frontend

- React
- TypeScript
- Tailwind CSS
- Axios
- Vite

## Backend

- FastAPI
- Motor
- Pydantic
- MongoDB

---

# Development Notes

- Backend runs on port `8000`
- Frontend runs on port `5173`
- MongoDB default port is `27017`

---

# Future Improvements

- JWT Authentication
- Image Upload
- Server-side Pagination
- Sorting & Filters
- Category CRUD
- Dark Mode
- Docker Setup
- Deployment
- Unit Testing
