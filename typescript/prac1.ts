var test:string = "This is string";
var number:number = 18;
var boolean:boolean=true;


// inferred typing
var string = "this is string";

// data type will not be provided but works as per typescript flow

// Duck typing in ts
var complextype = {
    name:"Komala",
    id:18
};
complextype = {
    name:"sakthi",
    id:19
}
console.log(complextype);

// function addNumbers(a:number,b:number){
//     return a+b;
// }
// var result = addNumbers(1,2);
// optional parameters
// var concatstrings = function(a:string,b:string,c?:string){
//     return a+b+c;
// }
// console.log(concatstrings("a","b"));

// default parameters
// var concatstring = function(a:string,b:string,c:string="default"){
// console.log(concatstrings("a","b","c"));
// }

// function user(user:{
//     firstName:string,
//     lastName:string
// }){
//     return `Hii ${user.firstName} ${user.lastName}`;
// }

interface user{
    firstName:string;
    lastName:string;
    age:number;
    middleName?:string
}

// function Details(user:user){
//     return`${user.firstName} ${user.lastName}`;
// }

// function getAge(user:user){
//     return user.age
// }

// let user1:user = {
//     firstName:"komala" , 
//     lastName:"Doe",
//     middleName:"v",
//     age:23};
// console.log(Details(user1));
// console.log(getAge(user1));


