let products = {
    name:"milk",
    type:"dairy",
    quantity:2
}
let newProducts = Object.create({name:"Chicken"})
console.log(products.name);
console.log(products['name']); 
console.log(products['pname']); 
products.name="green chillies";
products.type="produce";
delete products.quantity;
console.log(products);
console.log("name" in products);

const values=Object.values(products);
console.log(values);
const keys = Object.keys(products);
console.log(Object.entries(products));
//object.entries --> ascending order of keys

//object freeze
Object.freeze(products);
// freeze doesnt allow usto modify the values

Object.seal(products);

// seal allows us to modify values but no addition or deletion of values

// prototype