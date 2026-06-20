from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import and_, or_
from models import User, Match, likes
from schemas import UserCardResponse, LikeRequest, RejectRequest, MatchWithUserResponse
from database import get_db
from auth import get_current_user

router = APIRouter(prefix="/discover", tags=["discover"])

@router.get("/users", response_model=list[UserCardResponse])
def discover_users(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get list of users to discover (excluding current user and already liked/matched)"""
    
    # Get IDs of users already liked by current user
    liked_ids = [user.id for user in current_user.likes_given]
    
    # Get IDs of users current user is matched with
    matched_ids = []
    for match in current_user.matches + current_user.matches_two:
        if match.user_id_1 == current_user.id:
            matched_ids.append(match.user_id_2)
        else:
            matched_ids.append(match.user_id_1)
    
    excluded_ids = [current_user.id] + liked_ids + matched_ids
    
    # Get active users not in excluded list
    users = db.query(User).filter(
        and_(
            User.is_active == True,
            ~User.id.in_(excluded_ids)
        )
    ).limit(20).all()
    
    return users

@router.post("/like")
def like_user(
    like_data: LikeRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Like a user - may create a match if mutual"""
    
    # Verify target user exists
    target_user = db.query(User).filter(User.id == like_data.liked_user_id).first()
    if not target_user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    # Check if already liked
    if target_user in current_user.likes_given:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="User already liked"
        )
    
    # Add like
    current_user.likes_given.append(target_user)
    db.commit()
    
    # Check for mutual like (match)
    if current_user in target_user.likes_given:
        # Check if match already exists
        existing_match = db.query(Match).filter(
            or_(
                and_(
                    Match.user_id_1 == current_user.id,
                    Match.user_id_2 == target_user.id
                ),
                and_(
                    Match.user_id_1 == target_user.id,
                    Match.user_id_2 == current_user.id
                )
            )
        ).first()
        
        if not existing_match:
            # Create match
            match = Match(user_id_1=current_user.id, user_id_2=target_user.id)
            db.add(match)
            db.commit()
            
            return {"message": "It's a match!", "matched": True, "match_id": match.id}
    
    return {"message": "User liked", "matched": False}

@router.post("/reject")
def reject_user(
    reject_data: RejectRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Reject a user"""
    
    # Verify target user exists
    target_user = db.query(User).filter(User.id == reject_data.rejected_user_id).first()
    if not target_user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    return {"message": "User rejected"}