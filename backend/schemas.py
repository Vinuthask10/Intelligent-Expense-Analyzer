from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import date, datetime
from models import TransactionType, PaymentMethod

class UserBase(BaseModel):
    name: str
    email: EmailStr
    currency_preference: str = "₹"

class UserCreate(UserBase):
    password: str

class UserResponse(UserBase):
    user_id: int
    created_at: datetime

    class Config:
        from_attributes = True

class TransactionBase(BaseModel):
    type: TransactionType
    amount: float
    category: str
    payment_method: PaymentMethod
    date: date
    notes: Optional[str] = None
    ai_auto_categorized: Optional[bool] = False

class TransactionCreate(TransactionBase):
    pass

class TransactionResponse(TransactionBase):
    transaction_id: int
    user_id: int
    created_at: datetime

    class Config:
        from_attributes = True

class BudgetBase(BaseModel):
    category: str
    monthly_limit: float
    month: str # Format: YYYY-MM

class BudgetCreate(BudgetBase):
    pass

class BudgetResponse(BudgetBase):
    budget_id: int
    user_id: int
    created_at: datetime

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None
