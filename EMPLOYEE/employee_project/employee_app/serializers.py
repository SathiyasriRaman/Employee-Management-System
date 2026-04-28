
from rest_framework import serializers
from .models import Department, Shift, Employee, Salary
        
class DepartmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Department
        fields = '__all__'

class ShiftSerializer(serializers.ModelSerializer):
    class Meta:
        model = Shift
        fields = '__all__'

class SalarySerializer(serializers.ModelSerializer):
    total_salary = serializers.SerializerMethodField()

    class Meta:
        model = Salary
        fields = '__all__'

    def get_total_salary(self, obj):
        return (
            (obj.basic_salary or 0) +
            (obj.cab_allowance or 0) +
            (obj.food_allowance or 0) -
            (obj.tax or 0)
        )

    

class EmployeeSerializer(serializers.ModelSerializer):

    department = serializers.PrimaryKeyRelatedField(
        queryset=Department.objects.all()
    )

    shift = serializers.PrimaryKeyRelatedField(
        queryset=Shift.objects.all()
    )

    
    salary = SalarySerializer(read_only=True)

    department_details = DepartmentSerializer(source='department', read_only=True)
    shift_details = ShiftSerializer(source='shift', read_only=True)

    
    class Meta:
        model = Employee
        fields = '__all__'
        read_only_fields = ['emp_code']
