import Navbar from "./Navbar";

function Sidebar() {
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
          <div className="profile">👤</div>

          <div className="accname">
            <h5>
              <b>Mark</b>
            </h5>

            <p>Dad</p>
          </div>
        </div>
      </div>
      <div className="menu">
        <Navbar />
      </div>
    </div>
  );
}

export default Sidebar;
