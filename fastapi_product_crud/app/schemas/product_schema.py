from pydantic import BaseModel, Field
from typing import Optional
from enum import Enum


class CategoryEnum(str, Enum):
    vegetables = "Vegetables"
    fruits_nuts = "Fruits & Nuts"
    dairy_creams = "Dairy & creams"
    packaged_food = "Packages Food"
    staples = "Staples"


class ProductBase(BaseModel):
    product_name: str = Field(..., min_length=2)
    price: float
    old_price: Optional[float] = 0
    category_type: CategoryEnum
    is_active: bool = True
    description: Optional[str] = None


class ProductCreate(ProductBase):
    pass


class ProductUpdate(ProductBase):
    pass
