import Route from '@ember/routing/route';
import { inject as service } from '@ember/service';

export default Route.extend({

  ajax: service(),

  model(params) {
    return Promise.all([
      this.get('ajax').request(`http://127.0.0.1:8000/api/employees/${params.id}/`),
      this.get('ajax').request('http://127.0.0.1:8000/api/departments/'),
      this.get('ajax').request('http://127.0.0.1:8000/api/shifts/')
    ]).then(([employee, departments, shifts]) => {

      if (!employee.salary) {
  employee.salary = {};
}


employee.salary.basic_salary = employee.salary.basic_salary || '';
employee.salary.cab_allowance = employee.salary.cab_allowance || '';
employee.salary.food_allowance = employee.salary.food_allowance || '';
employee.salary.tax = employee.salary.tax || '';

      return { employee, departments, shifts };
    });
  },

  actions: {

    saveEmployee(emp) {

  // 🔵 UPDATE EMPLOYEE
  this.get('ajax').request(
    `http://127.0.0.1:8000/api/employees/${emp.id}/`,
    {
      method: 'PUT',
      data: {
        name: emp.name,
        email: emp.email,
        department: Number(emp.department),
        shift: Number(emp.shift)
      }
    }
  )

  .then(() => {

    // 🔴 UPDATE SALARY
    return this.get('ajax').request(
      `http://127.0.0.1:8000/api/salaries/${emp.salary.id}/`,
      {
        method: 'PUT',
        data: {
          basic_salary: Number(emp.salary.basic_salary) || 0,
          cab_allowance: Number(emp.salary.cab_allowance) || 0,
          food_allowance: Number(emp.salary.food_allowance) || 0,
          tax: Number(emp.salary.tax) || 0,
          employee: emp.id
        }
      }
    );

  })

  .then(() => {
    alert("Updated Successfully!");
    this.transitionTo('employees');
  })

  .catch(() => {
    alert("Update failed!");
  });

}

  }

});