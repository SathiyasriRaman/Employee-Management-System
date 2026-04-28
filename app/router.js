import EmberRouter from '@ember/routing/router';
import config from './config/environment';

const Router = EmberRouter.extend({
  location: config.locationType,
  rootURL: config.rootURL
});

Router.map(function() {
  this.route('employees');
  this.route('add-employee');
  this.route('edit-employee', { path: '/edit-employee/:id' });
  this.route('departments');
});

export default Router;