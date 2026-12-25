import os
import firebase_admin
from firebase_admin import credentials, firestore

def get_db():
    try:
        firebase_admin.get_app()
    except ValueError:  # not initialized yet
        cred = credentials.Certificate(os.environ["FIREBASE_CREDENTIALS_PATH"])  # read the path from the environment
        firebase_admin.initialize_app(cred)
    return firestore.client()