import Mixin from '@ember/object/mixin';

export default Mixin.create({

  validateEmployee(emp) {

    if (!emp.name || emp.name.trim() === '') {
      alert("Name is required");
      return false;
    }

    if (!emp.email || !emp.email.includes('@')) {
      alert("Valid email required");
      return false;
    }

    if (!emp.department) {
      alert("Select department");
      return false;
    }

    if (!emp.shift) {
      alert("Select shift");
      return false;
    }

    return true;
  }

});