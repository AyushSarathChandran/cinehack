from django.urls import path
from . import views

urlpatterns = [
    path('api/script-analysis/', views.script_analysis, name='script-analysis'),
]
