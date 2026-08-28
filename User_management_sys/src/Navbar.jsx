function Navbar(){
    return (
        <nav>
                <ul>
                    <li className="active">
                        <i className="fa-solid fa-cube"></i>
                        <a href="index.html">Fridge</a>
                    </li>
                    <li>
                        <i className="fa-solid fa-shop"></i>
                        <a href="shopping.html">Shopping</a>
                    </li>
                    <li>
                        <i className="fa-solid fa-utensils"></i>
                        <a href="cooking.html">Cooking</a>
                    </li>
                    <li>
                        <i className="fa-solid fa-bell"></i>
                        <a href="addproduct.html">Add Product</a>
                    </li>
                    <li>
                        <i className="fa-solid fa-house-user"></i>
                        <a href="#">Family</a>
                    </li>
                </ul>
            </nav>
    );
}

export default Navbar;