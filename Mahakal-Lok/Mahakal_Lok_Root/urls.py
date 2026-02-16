from django.contrib import admin
from django.urls import path
from Mahakal_Lok_Root import views

app_name = "Mahakal_Lok_Root"

urlpatterns = [
    path('', views.index, name= 'home'),

    path('home', views.home, name = 'home'),
  
    path('registration', views.registration, name= 'registration'),
  
    path('gallery', views.gallery, name= 'gallery'),
  
    path('about', views.about, name= 'about'),

  
]
