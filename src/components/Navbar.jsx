import React  from "react";
import './Navbar.css';

function Navbar (){
    return (
        <>
        <section>
        <nav className="navbar">

  
      <div className="nav-logo">
        <h2>
          blink<span>it</span>
        </h2>
      </div>

 
      <div className="location-block">
        <h3 className="delivery-title">Delivery in 9 minutes</h3>

        <div className="location-row">
          <p className="location-address">542, Block C, Mahavir Enclave P...</p>
          <span className="dropdown-icon">▼</span>
        </div>
      </div>

  
      <div className="search-bar">
        <span className="search-icon">🔍</span>
        <input
          type="text"   className="search-input"  placeholder='Search "chips"'
        />
      </div>


      <div className="login-btn">Login</div>

   
      <div className="cart">
        <span>🛒</span> My Cart
      </div>

    </nav>
</section>
        </>
    )
}

export default Navbar;