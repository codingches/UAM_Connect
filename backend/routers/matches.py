from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import or_, and_
from models import User, Match, Message
from schemas import MatchWithUserResponse, MessageCreate, MessageResponse
from database import get_db
from auth import get_current_user
from datetime import datetime

router = APIRouter(prefix="/matches", tags=["matches"])

@router.get("/", response_model=list[MatchWithUserResponse])
def get_matches(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get all matches for current user"""
    
    matches = db.query(Match).filter(
        or_(
            Match.user_id_1 == current_user.id,
            Match.user_id_2 == current_user.id
        )
    ).all()
    
    result = []
    for match in matches:
        if match.user_id_1 == current_user.id:
            matched_user = match.user_two
        else:
            matched_user = match.user_one
        
        result.append({
            "id": match.id,
            "user": matched_user,
            "last_message_at": match.last_message_at
        })
    
    return result

@router.get("/{match_id}/messages", response_model=list[MessageResponse])
def get_match_messages(
    match_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get all messages in a match"""
    
    # Verify match exists and user is part of it
    match = db.query(Match).filter(Match.id == match_id).first()
    if not match:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Match not found"
        )
    
    if not (match.user_id_1 == current_user.id or match.user_id_2 == current_user.id):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to view this match"
        )
    
    # Get messages between the two users
    messages = db.query(Message).filter(
        or_(
            and_(
                Message.sender_id == match.user_id_1,
                Message.recipient_id == match.user_id_2
            ),
            and_(
                Message.sender_id == match.user_id_2,
                Message.recipient_id == match.user_id_1
            )
        )
    ).order_by(Message.created_at).all()
    
    # Mark messages as read
    for msg in messages:
        if msg.recipient_id == current_user.id:
            msg.is_read = True
    db.commit()
    
    return messages

@router.post("/{match_id}/messages", response_model=MessageResponse)
def send_message(
    match_id: int,
    message_data: MessageCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Send a message in a match"""
    
    # Verify match exists and user is part of it
    match = db.query(Match).filter(Match.id == match_id).first()
    if not match:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Match not found"
        )
    
    if not (match.user_id_1 == current_user.id or match.user_id_2 == current_user.id):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to send message in this match"
        )
    
    # Verify recipient is the other user in the match
    if message_data.recipient_id == current_user.id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Cannot send message to yourself"
        )
    
    other_user_id = match.user_id_2 if match.user_id_1 == current_user.id else match.user_id_1
    if message_data.recipient_id != other_user_id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Recipient must be the matched user"
        )
    
    # Verify recipient exists
    recipient = db.query(User).filter(User.id == message_data.recipient_id).first()
    if not recipient:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Recipient not found"
        )
    
    # Create message
    message = Message(
        sender_id=current_user.id,
        recipient_id=message_data.recipient_id,
        content=message_data.content
    )
    
    # Update match's last message time
    match.last_message_at = datetime.utcnow()
    
    db.add(message)
    db.commit()
    db.refresh(message)
    
    return message

@router.delete("/{match_id}")
def delete_match(
    match_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Delete/unmatch a connection"""
    
    match = db.query(Match).filter(Match.id == match_id).first()
    if not match:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Match not found"
        )
    
    if not (match.user_id_1 == current_user.id or match.user_id_2 == current_user.id):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to delete this match"
        )
    
    db.delete(match)
    db.commit()
    
    return {"message": "Match deleted"}