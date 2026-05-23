from sqlalchemy import create_engine, Column, Integer, String, Float, JSON
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

SQLALCHEMY_DATABASE_URL = "sqlite:///./clipmaster.db"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False}
)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

class Video(Base):
    __tablename__ = "videos"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    filename = Column(String)
    path = Column(String)
    duration = Column(Float)
    status = Column(String, default="pending") # pending, processing, completed, failed
    transcription = Column(JSON, nullable=True)
    scenes = Column(JSON, nullable=True)

Base.metadata.create_all(bind=engine)
