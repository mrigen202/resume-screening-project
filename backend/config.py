import os
from dotenv import load_dotenv

load_dotenv()  # loads .env file

MONGO_URI = os.getenv("MONGO_URI")
DB_NAME = os.getenv("DB_NAME")
UPLOAD_FOLDER = os.getenv("UPLOAD_FOLDER")