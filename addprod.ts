interface Product {
    id: number;
    name: string;
    quantity: string;
    days_left: number;
    type: string;
    image: string;
}
const forms = document.getElementById("form") as HTMLFormElement;
forms.addEventListener("submit", (event) => {
    event.preventDefault();
    const fileInput =document.getElementById("prodimage") as HTMLInputElement;
    const file = fileInput.files?.[0];
    const name =(document.getElementById("prodname") as HTMLInputElement).value;
    const expiry =(document.getElementById("exdate") as HTMLInputElement).value;
    const quantity =(document.getElementById("quantity") as HTMLInputElement).value;
    const type =(document.getElementById("prodtype") as HTMLSelectElement).value;
    if (!file) {
        alert("Please select an image");
        return;
    }
    const today = new Date();
    const expiryDate = new Date(expiry);
    if (expiryDate <= today) {
        alert("Expiry date must be greater than today");
        return;
    }
    const difference =expiryDate.getTime() - today.getTime();
    const days_left =Math.ceil(difference / (1000 * 60 * 60 * 24));
    const reader = new FileReader();
    reader.onload = () => {
        const image = reader.result as string;
        const newProduct: Product = {
            id: Date.now(),
            name: name,
            image: image,
            quantity: quantity,
            type: type,
            days_left: days_left
        };
        let products: Product[] =
            JSON.parse(
                localStorage.getItem("products") || "[]"
            );
        const duplicate = products.some(existingProduct => {
            return (
                existingProduct.name.toLowerCase() ===newProduct.name.toLowerCase()&&existingProduct.type ===newProduct.type
            );
        });
        if (duplicate) {
            alert("This product already exists!");
            return;
        }
        products.push(newProduct);
        localStorage.setItem(
            "products",
            JSON.stringify(products)
        );
        alert("Product added successfully!");
        window.location.href = "index.html";
    };
    reader.readAsDataURL(file);
});