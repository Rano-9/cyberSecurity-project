from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import (
    UserView,
    NoteView,
    SettingView,
    login_view,
    register,
    me,
    logout_user,
)

api_route = DefaultRouter()

api_route.register(r'notes', NoteView)
api_route.register(r'user', UserView)
api_route.register(r'settings', SettingView)

urlpatterns = [
    path('me/', me),
    path('logout/',logout_user),
    path('user/<int:pk>/settings/',
         SettingView.as_view({'get': 'user_settings', 'put': 'user_settings'})),
    path('login/',login_view),
    path('', include(api_route.urls)),
]

# Commented URL path uses serializers when registering

# urlpatterns.append(path('register/',UserView.as_view({'post':'create'})))

# Used URL path uses custom function that doesn't hash passwords

urlpatterns.append(path('register/',register))
