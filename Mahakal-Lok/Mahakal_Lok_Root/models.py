from django.db import models
from django.db.models import Model

# Create your models here.
class Registration(models.Model):
  F_Name = models.CharField(max_length = 122)
  L_Name = models.CharField(max_length = 122)
  Mobile = models.CharField(max_length = 12)
  Date = models.DateField()

  def __str__(self):
    return self.F_Name + self.L_Name


