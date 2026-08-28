const form = document.getElementById("form");
form.addEventListener("submit",event=>{
    event.preventDefault();
    const file = document.getElementById("prodimage").files[0];
    const name = document.getElementById("prodname").value.trim();
    const expiry = document.getElementById("exdate").value;
    const quantity = Number(document.getElementById("quantity").value);
    const type = document.getElementById("prodtype").value;
    if(!file){
        alert("please select an image");
        return;
    }
    if(!name){
        alert("please enter product name");
        return;
    }
    if(!expiry){
        alert("please select expiry date");
        return;
    }
    if(quantity<=0){
        alert("quantity must be greater than 1");
        return;
    }
    if(!type){
        alert("please select product type");
        return;
    }
    const reader = new FileReader();
    reader.onload = function(){
        const image = reader.result;
        let products = JSON.parse(localStorage.getItem("products")) || [];
        const existingProduct = products.find(product=>
            product.name && product.name.toLowerCase() === name.toLowerCase() && product.expiry === expiry
        );
        if(existingProduct){
            existingProduct.quantity = Number(existingProduct.quantity)+quantity;
        }
        else{
            products.push({
               id: Date.now(),
                name: name,
                image: image,
                quantity: quantity,
                type: type,
                expiry: expiry
            })
        }
        localStorage.setItem("products", JSON.stringify(products));
        alert("Product added successfully!");
        window.location.href = "index.html";
    reader.readAsDataURL(file);
    };
})


