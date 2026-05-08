from typing import Optional
from fastapi import APIRouter, HTTPException, Query
from bson import ObjectId

from app.database import product_collection
from app.schemas.product_schema import ProductCreate, ProductUpdate, CategoryEnum
from app.models.product_model import product_serializer

router = APIRouter(prefix="/products", tags=["Products"])


@router.post("/")
async def create_product(payload: ProductCreate):

    product_data = payload.model_dump()

    result = await product_collection.insert_one(product_data)

    created_product = await product_collection.find_one(
        {"_id": result.inserted_id}
    )

    return {
        "message": "Product created successfully",
        "data": product_serializer(created_product)
    }


@router.get("/categories")
async def list_categories():
    return [category.value for category in CategoryEnum]


@router.get("/")
async def list_products(
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=100),
    search: Optional[str] = None,
    category: Optional[str] = None,
    is_active: Optional[bool] = None,
    sort_by: Optional[str] = Query("product_name"),
    sort_order: Optional[str] = Query("asc")
):
    query = {}
    if search:
        query["product_name"] = {"$regex": search, "$options": "i"}
    if category:
        query["category_type"] = category
    if is_active is not None:
        query["is_active"] = is_active

    skip = (page - 1) * limit
    sort_direction = 1 if sort_order == "asc" else -1

    products = []
    cursor = product_collection.find(query).sort(sort_by, sort_direction).skip(skip).limit(limit)
    async for product in cursor:
        products.append(product_serializer(product))

    total_count = await product_collection.count_documents(query)

    return {
        "count": len(products),
        "total": total_count,
        "page": page,
        "limit": limit,
        "data": products
    }


@router.get("/{product_id}")
async def get_product(product_id: str):

    product = await product_collection.find_one(
        {"_id": ObjectId(product_id)}
    )

    if not product:
        raise HTTPException(status_code=404, detail="Product not found")

    return product_serializer(product)


@router.put("/{product_id}")
async def update_product(product_id: str, payload: ProductUpdate):

    updated = await product_collection.update_one(
        {"_id": ObjectId(product_id)},
        {"$set": payload.model_dump()}
    )

    if updated.matched_count == 0:
        raise HTTPException(status_code=404, detail="Product not found")

    product = await product_collection.find_one(
        {"_id": ObjectId(product_id)}
    )

    return {
        "message": "Product updated successfully",
        "data": product_serializer(product)
    }


@router.delete("/{product_id}")
async def delete_product(product_id: str):

    deleted = await product_collection.delete_one(
        {"_id": ObjectId(product_id)}
    )

    if deleted.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Product not found")

    return {
        "message": "Product deleted successfully"
    }
