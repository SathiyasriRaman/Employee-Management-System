from django.db import models
import uuid


class Department(models.Model):
    name = models.CharField(max_length=50)

    def __str__(self):
        return self.name


class Shift(models.Model):
    name = models.CharField(max_length=50)
    in_time = models.TimeField()
    out_time = models.TimeField()

    def __str__(self):
        return self.name


import random

class Employee(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField(null=True, blank=True)
    department = models.ForeignKey(Department, on_delete=models.CASCADE)
    shift = models.ForeignKey(Shift, on_delete=models.CASCADE)

    emp_code = models.CharField(max_length=10, unique=True, blank=True)

    def save(self, *args, **kwargs):
        if not self.emp_code:
            self.emp_code = f"EMP{random.randint(1000,99999)}"
        super().save(*args, **kwargs)
        
    def __str__(self):
        return self.name


class Salary(models.Model):
    employee = models.OneToOneField(Employee, on_delete=models.CASCADE, related_name='salary')

    basic_salary = models.IntegerField()
    cab_allowance = models.IntegerField(default=0)
    food_allowance = models.IntegerField(default=0)
    tax = models.IntegerField(default=0)

    def get_total_salary(self, obj):
        return (
            (obj.basic_salary or 0) +
            (obj.cab_allowance or 0) +
            (obj.food_allowance or 0) -
            (obj.tax or 0)
        )

    def __str__(self):
        return f"{self.employee.name} Salary"
