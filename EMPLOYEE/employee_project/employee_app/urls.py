from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import *
 


    

router = DefaultRouter()
router.register('employees', EmployeeViewSet)
router.register('departments', DepartmentViewSet)
router.register('shifts', ShiftViewSet)
router.register('salaries', SalaryViewSet)

urlpatterns = [
    path('', include(router.urls)),
    
]
