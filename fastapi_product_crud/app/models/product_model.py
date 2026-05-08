def product_serializer(product) -> dict:
    return {
        "id": str(product["_id"]),
        "product_name": product["product_name"],
        "price": product["price"],
        "old_price": product.get("old_price", 0),
        "category_type": product["category_type"],
        "is_active": product["is_active"],
        "description": product.get("description"),
    }
