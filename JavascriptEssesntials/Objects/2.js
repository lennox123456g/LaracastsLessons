//object literal 
let person = {};

person.firstName = 'John';
person['lastName'] = 'Doe';
person.getFullName = function(){
    return `${this.firstName} ${rhis.lastName}`;
};
alert(person.getFullName());
//