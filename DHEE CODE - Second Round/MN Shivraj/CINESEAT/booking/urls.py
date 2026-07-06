from django.urls import path
from . import views

urlpatterns = [
    path('home/', views.dashboard_view, name='home'),
    path('tickets/', views.booking_view, name='tickets'),
    path('booking/', views.my_booking, name='booking'),
]
