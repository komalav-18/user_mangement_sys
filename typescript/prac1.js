"use strict";
var test = "This is string";
var number = 18;
var boolean = true;
// inferred typing
var string = "this is string";
// data type will not be provided but works as per typescript flow
// Duck typing in ts
var complextype = {
    name: "Komala",
    id: 18
};
complextype = {
    name: "sakthi",
    id: 19
};
console.log(complextype);
function Details(user) {
    return `${user.firstName} ${user.lastName}`;
}
function getAge(user) {
    return user.age;
}
let user1 = {
    firstName: "komala",
    lastName: "Doe",
    middleName: "v",
    age: 23
};
console.log(Details(user1));
console.log(getAge(user1));
