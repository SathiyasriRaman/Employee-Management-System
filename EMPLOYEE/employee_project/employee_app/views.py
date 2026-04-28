from rest_framework import viewsets
from django.db.models import Q
from .models import Employee, Department, Shift, Salary
from .serializers import (
    EmployeeSerializer,
    DepartmentSerializer,
    ShiftSerializer,
    SalarySerializer
)

from django.shortcuts import render

def dashboard(request):
    return render(request, 'index.html')

class EmployeeViewSet(viewsets.ModelViewSet):
    queryset = Employee.objects.select_related('department', 'shift').prefetch_related('salary')
    serializer_class = EmployeeSerializer

    def get_queryset(self):
        queryset = super().get_queryset()

       
        dept = self.request.query_params.get('dept')

        if dept:
            queryset = queryset.filter(department__dept_name__icontains=dept)

        return queryset



class DepartmentViewSet(viewsets.ModelViewSet):
    queryset = Department.objects.all()
    serializer_class = DepartmentSerializer



class ShiftViewSet(viewsets.ModelViewSet):
    queryset = Shift.objects.all()
    serializer_class = ShiftSerializer



class SalaryViewSet(viewsets.ModelViewSet):
    queryset = Salary.objects.select_related('employee').all()
    serializer_class = SalarySerializer

