from django.shortcuts import render
from django.http import HttpResponse
from rest_framework.decorators import api_view
from rest_framework.response import Response
from backend.firebase import get_db
from firebase_admin import auth
from rest_framework.decorators import authentication_classes,permission_classes
from rest_framework.permissions import IsAuthenticated
from .authentication import FirebaseAuthentication
from .Permissions import IsAdmin
@api_view(['GET'])
def health(request):
    return Response({"status": "ok"})

def index(request):
    return HttpResponse("Hello,worlds")

@api_view(['GET'])
@authentication_classes([FirebaseAuthentication])
@permission_classes([IsAuthenticated])
def me(request):
    user=request.user
    return Response({"uid":user.uid,"email": user.email ,"role": user.role})

@api_view(['GET'])
@authentication_classes([FirebaseAuthentication])
@permission_classes([IsAdmin])
def admin_check(request):
    return Response({"message": "Welcome, admin"})