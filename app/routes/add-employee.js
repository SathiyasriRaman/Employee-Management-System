import Route from '@ember/routing/route';
import { inject as service } from '@ember/service';

export default Route.extend({

  ajax: service(),

  model() {
    return Promise.all([
      this.get('ajax').request('http://127.0.0.1:8000/api/departments/'),
      this.get('ajax').request('http://127.0.0.1:8000/api/shifts/')
    ]).then(([departments, shifts]) => {
      return { departments, shifts };
    });
  }

}); 