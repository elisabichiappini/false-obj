'use strict';
console.log('ciovane e glaciale')
const person = {
    nome: 'Elisa',
    skills: ['web', 'grafica'],
}

const person2 = {
    nome: 'Giovanni',
    skills: person.skills,
    cat: {...person.cat},
}

console.log(person, person2);

const person3 = structuredClone(person2);
console.log(person3);