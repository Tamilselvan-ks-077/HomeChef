from fastapi import FastAPI, HTTPException, Header
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="CookerBook API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Models
class RegisterModel(BaseModel):
    name: str
    phone: str
    email: str
    password: str


class LoginModel(BaseModel):
    email: str
    password: str


class BookingModel(BaseModel):
    cook_id: int
    date: str
    time: str


# Routes
@app.get("/")
def home():
    return {"message": "CookerBook Backend Running"}


@app.post("/register")
def register(data: RegisterModel):
    return {
        "message": "Register API Working",
        "data": data
    }


@app.post("/login")
def login(data: LoginModel):
    return {
        "message": "Login API Working",
        "data": data
    }


@app.post("/book")
def book(data: BookingModel):
    return {
        "message": "Booking Created",
        "data": data
    }