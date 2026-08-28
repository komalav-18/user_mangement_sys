function Sidebar(){
    return (
        <div className="sidebar">
        <div className="webpagename">
            <i className="fa-solid fa-house-signal"></i>
            <div className="webpagealign">
                <h4>FreshHome</h4>
                <p>Smart Fridge</p>
            </div>
        </div>
        <div className="activeaccount">
            <h4>Active Account</h4>
            <div className="accountinfo">
                <div className="profile">
                    <img src="https://static.vecteezy.com/system/resources/thumbnails/018/742/015/small_2x/minimal-profile-account-symbol-user-interface-theme-3d-icon-rendering-illustration-isolated-in-transparent-background-png.png"/>
                </div>
                <div class="accname">
                    <h5><b>Mark</b></h5>
                    <p>Dad</p>
                </div>
            </div>
        </div>
        <div className="menu">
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
        </div>
</div> 
    );
}
export default Sidebar;