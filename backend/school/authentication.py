from firebase_admin import auth
from rest_framework.authentication import BaseAuthentication
from rest_framework.exceptions import AuthenticationFailed, PermissionDenied
from backend.firebase import get_db



class FirebaseUser:
    is_authenticated = True

    def __init__(self, uid, email, role):
        self.uid = uid
        self.email = email
        self.role = role


class FirebaseAuthentication(BaseAuthentication):
    def authenticate_header(self, request):
        return "Bearer"  # lets DRF answer 401

    def authenticate(self, request):
        header = request.headers.get("Authorization", "")
        if not header.startswith("Bearer "):
            return None  # no credentials sent
        
        db=get_db()
        token = header.removeprefix("Bearer ")
        try:
            decoded = auth.verify_id_token(token)
        except (ValueError,auth.InvalidIdTokenError):
            raise AuthenticationFailed("Unauthorized access")
    
        snapshot= db.collection("users").document(decoded["uid"]).get()
    
        if not snapshot.exists:
            raise PermissionDenied("Access denied")
        
        profile= snapshot.to_dict()
        role=profile.get("role")

        if profile.get("active") is not True or role not in ("admin","teacher","staff"):
            raise PermissionDenied("Access denied")
        
        return (FirebaseUser(decoded["uid"],decoded.get("email"),role),None)
    
        
