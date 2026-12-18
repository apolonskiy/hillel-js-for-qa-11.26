const people = [
    { name: 'John', age: 30 },
    { name: 'Jane', age: 25 },
    { name: 'Mike', age: 40 },
];

console.log(people[1].name);

for (const person of people) {
    console.log(`${person.name} is ${person.age} years old`);
}

people.forEach(function (person) {
    console.log(`${person.name} is ${person.age} years old`);
});

const peopleWithAddresses = people
    .filter((person) => person.age >= 30)
    .map((person, ind) => ({
        name: person.name,
        age: person.age,
        address: `House number ${ind + 1}`,
    }));
console.log(peopleWithAddresses);
