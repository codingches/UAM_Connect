from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from models import User
from schemas import UserProfileResponse, UserProfileUpdate
from database import get_db
from auth import get_current_user

router = APIRouter(prefix="/profile", tags=["profile"])

@router.get("/{user_id}", response_model=UserProfileResponse)
def get_user_profile(user_id: int, db: Session = Depends(get_db)):
    """Get a user's profile"""
    user = db.query(User).filter(User.id == user_id).first()
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    return user

@router.put("/me", response_model=UserProfileResponse)
def update_profile(
    profile_data: UserProfileUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Update current user's profile"""
    
    # Update fields that are provided
    if profile_data.full_name:
        current_user.full_name = profile_data.full_name
    if profile_data.bio:
        current_user.bio = profile_data.bio
    if profile_data.university:
        current_user.university = profile_data.university
    if profile_data.major:
        current_user.major = profile_data.major
    if profile_data.interests:
        current_user.interests = profile_data.interests
    if profile_data.profile_picture_url:
        current_user.profile_picture_url = profile_data.profile_picture_url
    
    db.commit()
    db.refresh(current_user)
    
    return current_user

@router.get("/me/profile", response_model=UserProfileResponse)
def get_my_profile(current_user: User = Depends(get_current_user)):
    """Get current user's profile"""
    return current_user