import Route from '@ember/routing/route';
import { inject as service } from '@ember/service';
import RSVP from 'rsvp';

export default Route.extend({

  ajax: service(),

  model() {
    return RSVP.hash({
      employees: this.get('ajax').request('http://127.0.0.1:8000/api/employees/'),
      departments: this.get('ajax').request('http://127.0.0.1:8000/api/departments/'),
      shifts: this.get('ajax').request('http://127.0.0.1:8000/api/shifts/')
    });
  }

});