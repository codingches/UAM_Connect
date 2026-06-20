from sqlalchemy import Column, Integer, String, Text, DateTime, Boolean, ForeignKey, Table, Enum
from sqlalchemy.orm import relationship
from database import Base
from datetime import datetime
import enum

# Association table for many-to-many relationships
likes = Table(
    'likes',
    Base.metadata,
    Column('user_id', Integer, ForeignKey('user.id'), primary_key=True),
    Column('liked_user_id', Integer, ForeignKey('user.id'), primary_key=True)
)

class User(Base):
    __tablename__ = "user"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    username = Column(String, unique=True, index=True)
    password_hash = Column(String)
    full_name = Column(String)
    bio = Column(Text, default="")
    university = Column(String, default="")
    major = Column(String, default="")
    profile_picture_url = Column(String, nullable=True)
    interests = Column(String, default="")  # JSON string or comma-separated
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    likes_given = relationship(
        "User",
        secondary=likes,
        primaryjoin=id == likes.c.user_id,
        secondaryjoin=id == likes.c.liked_user_id,
        backref="liked_by",
        lazy="select"
    )
    
    matches = relationship("Match", foreign_keys="Match.user_id_1", backref="user_one")
    matches_two = relationship("Match", foreign_keys="Match.user_id_2", backref="user_two")
    
    messages_sent = relationship("Message", foreign_keys="Message.sender_id", backref="sender")
    messages_received = relationship("Message", foreign_keys="Message.recipient_id", backref="recipient")

class Match(Base):
    __tablename__ = "match"

    id = Column(Integer, primary_key=True, index=True)
    user_id_1 = Column(Integer, ForeignKey('user.id'))
    user_id_2 = Column(Integer, ForeignKey('user.id'))
    created_at = Column(DateTime, default=datetime.utcnow)
    last_message_at = Column(DateTime, nullable=True)

class Message(Base):
    __tablename__ = "message"

    id = Column(Integer, primary_key=True, index=True)
    sender_id = Column(Integer, ForeignKey('user.id'))
    recipient_id = Column(Integer, ForeignKey('user.id'))
    content = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)
    is_read = Column(Boolean, default=False)