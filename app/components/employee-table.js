import Component from '@ember/component';
import { computed } from '@ember/object';
import { inject as service } from '@ember/service';

export default Component.extend({

  router: service(),   

  searchText: '',
  sortType: '',

  filteredEmployees: computed('employees.[]', 'searchText', 'sortType', function () {
    let text = (this.searchText || '').toLowerCase();
    let sort = this.sortType;

    let data = (this.employees || []).filter(emp => {

      let name = (emp.name || '').toLowerCase();
      let code = (emp.emp_code || '').toLowerCase();
      let id = (emp.id + '');

      let dept = (emp.department_details && emp.department_details.name || '').toLowerCase();
      let shift = (emp.shift_details && emp.shift_details.name || '').toLowerCase();

      return (
        name.includes(text) ||
        code.includes(text) ||
        id.includes(text) ||
        dept.includes(text) ||
        shift.includes(text)
      );

    });

    if (sort === 'salary') {
      data = data.sort((a, b) =>
        ((b.salary && b.salary.total_salary) || 0) -
        ((a.salary && a.salary.total_salary) || 0)
      );
    }

    if (sort === 'name') {
      data = data.sort((a, b) =>
        (a.name || '').localeCompare(b.name || '')
      );
    }

    return data;
  }),

  actions: {

    search(value) {
      this.set('searchText', value);
    },

    sortBy(value) {
      this.set('sortType', value);
    },

    reset() {
      this.set('searchText', '');
      this.set('sortType', '');
    },

    edit(emp) {
      //  FINAL FIX
      this.get('router').transitionTo('edit-employee', emp.id);
    },

    delete(emp) {
      if (confirm("Delete this employee?")) {
        fetch(`http://127.0.0.1:8000/api/employees/${emp.id}/`, {
          method: 'DELETE'
        }).then(() => {
          alert("Deleted!");
          location.reload();
        });
      }
    }

  }

});