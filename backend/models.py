from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime, Enum, Boolean, Date
from sqlalchemy.orm import relationship
import enum
import datetime
from database import Base

class TransactionType(str, enum.Enum):
    Income = "Income"
    Expense = "Expense"

class PaymentMethod(str, enum.Enum):
    Cash = "Cash"
    UPI = "UPI"
    Card = "Card"

class User(Base):
    __tablename__ = "users"

    user_id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), index=True)
    email = Column(String(255), unique=True, index=True)
    password_hash = Column(String(255))
    currency_preference = Column(String(10), default="₹")
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    transactions = relationship("Transaction", back_populates="user")
    budgets = relationship("Budget", back_populates="user")

class Transaction(Base):
    __tablename__ = "transactions"

    transaction_id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.user_id"))
    type = Column(Enum(TransactionType))
    amount = Column(Float)
    category = Column(String(100), index=True)
    payment_method = Column(Enum(PaymentMethod))
    date = Column(Date)
    notes = Column(String(500), nullable=True)
    ai_auto_categorized = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    user = relationship("User", back_populates="transactions")

class Budget(Base):
    __tablename__ = "budgets"

    budget_id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.user_id"))
    category = Column(String(100), index=True)
    monthly_limit = Column(Float)
    month = Column(String(20)) # Format: YYYY-MM
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    user = relationship("User", back_populates="budgets")
