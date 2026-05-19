from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
import jwt
from typing import List

import models, schemas, crud
from database import engine, get_db

# Create DB tables
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Intelligent Expense Analyzer API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

SECRET_KEY = "supersecretkey_for_demo_purposes_only"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="api/auth/login")

def create_access_token(data: dict, expires_delta: timedelta | None = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=15)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

async def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        email: str = payload.get("sub")
        if email is None:
            raise credentials_exception
    except jwt.PyJWTError:
        raise credentials_exception
    user = crud.get_user_by_email(db, email=email)
    if user is None:
        raise credentials_exception
    return user

@app.post("/api/auth/register", response_model=schemas.UserResponse)
def register(user: schemas.UserCreate, db: Session = Depends(get_db)):
    db_user = crud.get_user_by_email(db, email=user.email)
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    return crud.create_user(db=db, user=user)

@app.post("/api/auth/login", response_model=schemas.Token)
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = crud.get_user_by_email(db, email=form_data.username)
    if not user or not crud.verify_password(form_data.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": user.email}, expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer"}

@app.get("/api/users/me", response_model=schemas.UserResponse)
def read_users_me(current_user: models.User = Depends(get_current_user)):
    return current_user

@app.get("/api/transactions", response_model=List[schemas.TransactionResponse])
def read_transactions(skip: int = 0, limit: int = 100, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    return crud.get_transactions(db, user_id=current_user.user_id, skip=skip, limit=limit)

@app.post("/api/transactions", response_model=schemas.TransactionResponse)
def create_transaction(transaction: schemas.TransactionCreate, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    # Mock AI Auto-categorization
    if not transaction.category and transaction.notes:
        notes_lower = transaction.notes.lower()
        if "uber" in notes_lower or "train" in notes_lower or "flight" in notes_lower:
            transaction.category = "Travel"
            transaction.ai_auto_categorized = True
        elif "mcdonalds" in notes_lower or "restaurant" in notes_lower or "food" in notes_lower:
            transaction.category = "Food"
            transaction.ai_auto_categorized = True
        else:
            transaction.category = "Other"
            
    return crud.create_transaction(db=db, transaction=transaction, user_id=current_user.user_id)

@app.delete("/api/transactions/{transaction_id}")
def delete_transaction(transaction_id: int, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    success = crud.delete_transaction(db, transaction_id=transaction_id, user_id=current_user.user_id)
    if not success:
        raise HTTPException(status_code=404, detail="Transaction not found")
    return {"ok": True}

@app.get("/api/budgets", response_model=List[schemas.BudgetResponse])
def read_budgets(db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    return crud.get_budgets(db, user_id=current_user.user_id)

@app.post("/api/budgets", response_model=schemas.BudgetResponse)
def create_budget(budget: schemas.BudgetCreate, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    return crud.create_budget(db=db, budget=budget, user_id=current_user.user_id)

@app.get("/api/insights")
def get_ai_insights(db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    # Mock AI insights based on transaction history
    transactions = crud.get_transactions(db, user_id=current_user.user_id)
    
    food_total = sum(t.amount for t in transactions if t.category == "Food" and t.type == models.TransactionType.Expense)
    
    insights = [
        {"type": "warning", "message": f"You spent ₹{food_total} on food this month. That's 30% higher than your usual average.", "action": "Try cooking at home more often."},
        {"type": "suggestion", "message": "You have unused budget in 'Entertainment'. Consider reallocating it to your Savings.", "action": "Reallocate Budget"},
        {"type": "prediction", "message": "Based on current patterns, your end-of-month balance will be around ₹15,000.", "action": "View Forecast"}
    ]
    return {"insights": insights}
