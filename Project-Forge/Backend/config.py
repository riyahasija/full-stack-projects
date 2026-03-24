from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    OPENAI_API_KEY: str 
    MONGODB_URL: str = ""
    DB_NAME: str = "promptforge"

    class Config:
        env_file = ".env"

settings = Settings()
