from pydantic import BaseModel, ConfigDict, Field


class AppointmentCreate(BaseModel):
    first_name: str = Field(default="", max_length=120)
    last_name: str = Field(default="", max_length=120)
    date: str = Field(default="", max_length=40)
    time: str = Field(default="", max_length=40)
    phone: str = Field(default="", max_length=60)
    message: str = Field(default="", max_length=2000)


class AppointmentOut(AppointmentCreate):
    model_config = ConfigDict(from_attributes=True)

    id: int
    created_at: str


class ContactMessageCreate(BaseModel):
    name: str = Field(default="", max_length=120)
    email: str = Field(default="", max_length=200)
    subject: str = Field(default="", max_length=200)
    message: str = Field(default="", max_length=4000)


class ContactMessageOut(ContactMessageCreate):
    model_config = ConfigDict(from_attributes=True)

    id: int
    created_at: str


class OrderCreate(BaseModel):
    first_name: str = Field(default="", max_length=120)
    last_name: str = Field(default="", max_length=120)
    country: str = Field(default="", max_length=120)
    address: str = Field(default="", max_length=300)
    apartment: str = Field(default="", max_length=300)
    city: str = Field(default="", max_length=120)
    postcode: str = Field(default="", max_length=40)
    phone: str = Field(default="", max_length=60)
    email: str = Field(default="", max_length=200)


class OrderOut(OrderCreate):
    model_config = ConfigDict(from_attributes=True)

    id: int
    created_at: str


class ProductOut(BaseModel):
    id: int
    name: str
    description: str
    price: float
    category: str
    image: str


class BlogPostOut(BaseModel):
    id: int
    title: str
    excerpt: str
    author: str
    date: str
    image: str


class MessageResponse(BaseModel):
    id: int
    message: str
