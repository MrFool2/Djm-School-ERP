
from django.contrib import admin
from django.urls import path,include
from . import views
urlpatterns = [
    path('',views.index,name='index'),
    path('health/',views.health,name='health'),
    path('me/',views.me,name='me'),
    path('admin-check/',views.admin_check,name='admin_check')
]
