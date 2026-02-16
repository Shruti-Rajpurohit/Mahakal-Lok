from django.shortcuts import render, HttpResponse 
from Mahakal_Lok_Root.models import Registration
from datetime import datetime


# Create your views here.
def index(request):
  return render(request, 'index.html')
  #return HttpResponse('this is homepage')

def home(request):
  return render(request, 'index.html')

def registration(request):
  if request.method == "POST":
    F_Name = request.POST.get('F_Name')
    L_Name = request.POST.get('L_Name')
    Mobile = request.POST.get('Mobile')
    
    registration = Registration(F_Name = F_Name, L_Name = L_Name, Mobile = Mobile, Date = datetime.today())
    registration.save()
  
  return render(request, 'registration.html')

def gallery(request):
  return render(request, 'gallery.html')

def about(request):
  return render(request, 'about.html')


