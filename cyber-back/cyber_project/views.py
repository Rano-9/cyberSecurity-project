from django.contrib.auth import authenticate, login, logout
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_POST
from django.http import HttpResponse, JsonResponse

from rest_framework import viewsets
from rest_framework.decorators import action, api_view, permission_classes, authentication_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.request import Request

import json

from .models import (
    User,
    Note,
    Settings,
)
from .serializers import (
    UserSerializer,
    NoteSerializer,
    SettingsSerializer
)

@csrf_exempt
def me(request: Request):
    if not request.user or not request.user.is_authenticated:
        return JsonResponse({"status":"anonymous"},status=200)
    user_data = UserSerializer(request.user).data
    return JsonResponse({"status":"authenticated","user":user_data},status=200)
    
def logout_user(request: Request):
    if request.user.is_authenticated:
        logout(request)
    return HttpResponse(status=204)
        

@csrf_exempt
@require_POST
@api_view(["POST"])
@authentication_classes([])
@permission_classes([AllowAny])
def login_view(request: Request):
    print(request.body)
    data = json.loads(request.body or "{}")

    username = data.get('username')
    password = data.get('password')

    # Commented code uses django authentications methods
    # code doesn't work if passwords are stored in plain text
    #
    # user = authenticate(username=username, password=password)
    # if user:
    #     login(request, user)
    #     return Response(status=200)
    #

    # Following code works with passwords stored in plain text
    # and fails with hashed ones

    user = User.objects.filter(username=username).first()
    if not user:
        return JsonResponse({"error": "User not found"}, status=401)

    if not user.password == password:
        return JsonResponse({"error": "Invalid credentials"}, status=401)

    login(request, user)
    return JsonResponse({"message":"logged in"},status=200)




@csrf_exempt
@require_POST
def register(request: Request):

    # Unsafe way to handle registrations

    print(request.body)
    data = json.loads(request.body or "{}")
    if not User.objects.filter(username=data.get('username')).first():
        user = User.objects.create(**data)
        user.settings = Settings.objects.create(user=user)

        return JsonResponse({
            "id": user.id,
            "username": user.username
        }, status=200)
    return JsonResponse({
        "error": "Username taken"
    }, status=400)


class UserView(viewsets.ModelViewSet):
    queryset = User.objects.all()
    serializer_class = UserSerializer


class NoteView(viewsets.ModelViewSet):
    queryset = Note.objects.all()
    serializer_class = NoteSerializer

    def update(self, request, *args, **kwargs):
        # note = self.get_object()
        
        print("making update")
        print(request.user)

        # This code checks if user making changes is same as who made the note  
        #
        # if not note.user_id != request.user.id:
        #    return Response({"error": "Forbidden"}, status=403)
        
        return super().update(request, *args, **kwargs)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

class SettingView(viewsets.ModelViewSet):
    queryset = Settings.objects.all()
    serializer_class = SettingsSerializer

    @action(detail=True)
    def user_settings(self, request: Request, *args, **kwargs):
        settings = self.get_object()
        if request.method == 'PUT':
            serializer = self.get_serializer(
                settings, data=request.data, partial=True)
            serializer.is_valid(raise_exception=True)
            serializer.save()
        else:
            serializer = self.get_serializer(settings)
        return Response(serializer.data)
