'use strict';
console.log('ciovane e glaciale')

const person = {
    nome : "Elisa",
    cognome : "Chiappini"
};

const person2 = person;

person2.cognome = "Fedez";

console.log(person, person2);
