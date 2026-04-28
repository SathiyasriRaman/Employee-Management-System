import Mixin from '@ember/object/mixin';
import { inject as service } from '@ember/service';

export default Mixin.create({

  ajax: service(),

  createEmployee(data) {
    return this.get('ajax').request(
      'http://127.0.0.1:8000/api/employees/',
      {
        method: 'POST',
        data: data
      }
    );
  },

  updateEmployee(id, data) {
    return this.get('ajax').request(
      `http://127.0.0.1:8000/api/employees/${id}/`,
      {
        method: 'PUT',
        data: data
      }
    );
  },

  createSalary(data) {
    return this.get('ajax').request(
      'http://127.0.0.1:8000/api/salaries/',
      {
        method: 'POST',
        data: data
      }
    );
  },

  updateSalary(id, data) {
    return this.get('ajax').request(
      `http://127.0.0.1:8000/api/salaries/${id}/`,
      {
        method: 'PUT',
        data: data
      }
    );
  },

  fetchEmployees() {
    return this.get('ajax').request(
      'http://127.0.0.1:8000/api/employees/'
    );
  }

});