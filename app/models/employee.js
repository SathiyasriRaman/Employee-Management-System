import DS from 'ember-data';

export default DS.Model.extend({
  name: DS.attr('string'),
  email: DS.attr('string'),
  emp_code: DS.attr('string'),
  department: DS.attr('string'),
  shift: DS.attr('string')
});