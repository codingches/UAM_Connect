from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime

# ==================== Auth Schemas ====================
class UserLogin(BaseModel):
    email: str
    password: str

class UserRegister(BaseModel):
    email: EmailStr
    username: str
    password: str
    full_name: str
    university: str
    major: str

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

# ==================== User Schemas ====================
class UserProfileUpdate(BaseModel):
    full_name: Optional[str] = None
    bio: Optional[str] = None
    university: Optional[str] = None
    major: Optional[str] = None
    interests: Optional[str] = None
    profile_picture_url: Optional[str] = None

class UserResponse(BaseModel):
    id: int
    email: str
    username: str
    full_name: str
    bio: str
    university: str
    major: str
    profile_picture_url: Optional[str]
    interests: str
    created_at: datetime

    class Config:
        from_attributes = True

class UserProfileResponse(UserResponse):
    pass

# ==================== Discovery & Interaction Schemas ====================
class UserCardResponse(BaseModel):
    """Minimal user info for swiping/discovery"""
    id: int
    username: str
    full_name: str
    bio: str
    university: str
    major: str
    interests: str
    profile_picture_url: Optional[str]

    class Config:
        from_attributes = True

class LikeRequest(BaseModel):
    liked_user_id: int

class RejectRequest(BaseModel):
    rejected_user_id: int

# ==================== Match Schemas ====================
class MatchResponse(BaseModel):
    id: int
    user_id_1: int
    user_id_2: int
    created_at: datetime

    class Config:
        from_attributes = True

class MatchWithUserResponse(BaseModel):
    id: int
    user: UserResponse
    last_message_at: Optional[datetime]

    class Config:
        from_attributes = True

# ==================== Message Schemas ====================
class MessageCreate(BaseModel):
    recipient_id: int
    content: str

class MessageResponse(BaseModel):
    id: int
    sender_id: int
    recipient_id: int
    content: str
    created_at: datetime
    is_read: bool

    class Config:
        from_attributes = True