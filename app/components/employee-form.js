import Component from '@ember/component';

export default Component.extend({

  actions: {

    updateBasic(value) {
      this.set('employee.salary.basic_salary', Number(value));
    },

    updateCab(value) {
      this.set('employee.salary.cab_allowance', Number(value));
    },

    updateFood(value) {
      this.set('employee.salary.food_allowance', Number(value));
    },

    updateTax(value) {
      this.set('employee.salary.tax', Number(value));
    }

  }

});