from django.contrib.auth import authenticate, login
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_POST
from django.http import JsonResponse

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
@require_POST
@api_view(["POST"])
@authentication_classes([]) 
@permission_classes([AllowAny])
def login_view(request: Request):
    print(request.body)
    data = json.loads(request.body or "{}")

    username = data.get('username')
    password = data.get('password')

    # user = authenticate(username=username, password=password)
    # if user:
    #     login(request, user)
    #     return Response({
    #         'id': user.id,
    #         'username': user.username
    #     }, status=200)
    
    print("failed authentication step")
    
    user = User.objects.filter(username=username).first()
    if not user:
        return JsonResponse({"error": "User not found"}, status=401)

    if not user.password == password:
        return JsonResponse({"error": "Invalid credentials"}, status=401)

    login(request, user)
    return JsonResponse({
        "id": user.id,
        "username": user.username
    }, status=200)


class UserView(viewsets.ModelViewSet):
    queryset = User.objects.all()
    serializer_class = UserSerializer


class NoteView(viewsets.ModelViewSet):
    queryset = Note.objects.all()
    serializer_class = NoteSerializer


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
