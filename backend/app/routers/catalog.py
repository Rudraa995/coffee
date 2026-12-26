from fastapi import APIRouter, HTTPException

from ..data import BLOG_POSTS, PRODUCTS
from ..schemas import BlogPostOut, ProductOut

router = APIRouter(prefix="/api", tags=["catalog"])


@router.get("/products", response_model=list[ProductOut])
def list_products():
    return PRODUCTS


@router.get("/products/{product_id}", response_model=ProductOut)
def get_product(product_id: int):
    for product in PRODUCTS:
        if product["id"] == product_id:
            return product
    raise HTTPException(status_code=404, detail="Product not found")


@router.get("/blog-posts", response_model=list[BlogPostOut])
def list_blog_posts():
    return BLOG_POSTS


@router.get("/blog-posts/{post_id}", response_model=BlogPostOut)
def get_blog_post(post_id: int):
    for post in BLOG_POSTS:
        if post["id"] == post_id:
            return post
    raise HTTPException(status_code=404, detail="Blog post not found")
