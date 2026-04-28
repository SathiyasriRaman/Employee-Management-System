import Component from '@ember/component';
import { inject as service } from '@ember/service';

export default Component.extend({

  ajax: service(),

  isEditing: false,
  selectedEmployee: null,

  actions: {

    addEmployee() {
      this.set('selectedEmployee', {
        name: '',
        email: '',
        department: '',
        shift: '',
        salary: {
          basic_salary: '',
          cab_allowance: '',
          food_allowance: '',
          tax: ''
        }
      });
      this.set('isEditing', true);
    },

    editEmployee(emp) {
      let copy = JSON.parse(JSON.stringify(emp));

      if (!copy.salary) {
        copy.salary = {
          basic_salary: '',
          cab_allowance: '',
          food_allowance: '',
          tax: ''
        };
      }

      this.set('selectedEmployee', copy);
      this.set('isEditing', true);
    },

    saveEmployee(emp) {

      let request;

      if (!emp.id) {
        request = this.get('ajax').request(
          'http://127.0.0.1:8000/api/employees/',
          {
            method: 'POST',
            data: {
              name: emp.name,
              email: emp.email,
              department: Number(emp.department),
              shift: Number(emp.shift)
            }
          }
        );
      } else {
        request = this.get('ajax').request(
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
        );
      }

      request
        .then((res) => {
          let empId = res.id;

          if (emp.salary && emp.salary.id) {
            return this.get('ajax').request(
              `http://127.0.0.1:8000/api/salaries/${emp.salary.id}/`,
              {
                method: 'PUT',
                data: {
                  basic_salary: Number(emp.salary.basic_salary) || 0,
                  cab_allowance: Number(emp.salary.cab_allowance) || 0,
                  food_allowance: Number(emp.salary.food_allowance) || 0,
                  tax: Number(emp.salary.tax) || 0,
                  employee: empId
                }
              }
            );
          }

          return this.get('ajax').request(
            'http://127.0.0.1:8000/api/salaries/',
            {
              method: 'POST',
              data: {
                basic_salary: Number(emp.salary.basic_salary) || 0,
                cab_allowance: Number(emp.salary.cab_allowance) || 0,
                food_allowance: Number(emp.salary.food_allowance) || 0,
                tax: Number(emp.salary.tax) || 0,
                employee: empId
              }
            }
          );
        })

        .then(() => {
          return this.get('ajax').request(
            'http://127.0.0.1:8000/api/employees/'
          );
        })

        .then((data) => {
          this.set('employees', data);
          alert("Saved Successfully");
          this.set('isEditing', false);
          this.set('selectedEmployee', null);
        })

        .catch((err) => {
          console.error(err);
          alert("Something failed");
        });
    },

    cancelEdit() {
      this.set('isEditing', false);
      this.set('selectedEmployee', null);
    }

  }

});