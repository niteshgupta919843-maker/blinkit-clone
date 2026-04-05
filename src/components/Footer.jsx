import React from "react";
import './Footer.css';
// import appStore from '../assets/appStore.png';
function Footer(){
    return(
        <>
        <section>
        <footer>
            <div className="footer-container">
                <div className="useful-links">
                    <h3>Usefull Links</h3>
                    <ul>
                         <li>Blog</li>
            <li>Privacy</li>
            <li>Terms</li>
            <li>FAQs</li>
            <li>Security</li>
            <li>Contact</li>
                    </ul>

                    <ul>
                         <li>Partner</li>
            <li>Franchise</li>
            <li>Seller</li>
            <li>Warehouse</li>
            <li>Deliver</li>
            <li>Resources</li>
                    </ul>


                    <ul>
            <li>Recipes</li>
            <li>Bistro</li>
            <li>District</li>
                    </ul>
                </div>
            </div>


            <div className="categories">

                <h3>Categories <span>see all</span></h3> 
               
                <ul>
                      <li>Vegetables & Fruits</li>
              <li>Cold Drinks & Juices</li>
              <li>Bakery & Biscuits</li>
              <li>Dry Fruits, Masala & Oil</li>
              <li>Paan Corner</li>
              <li>Pharma & Wellness</li>
              <li>Personal Care</li>
              <li>Kitchen & Dining</li>
              <li>Stationery Needs</li>
              <li>Print Store</li>
                </ul>

                <ul>
                     <li>Dairy & Breakfast</li>
              <li>Instant & Frozen Food</li>
              <li>Sweet Tooth</li>
              <li>Sauces & Spreads</li>
              <li>Organic & Premium</li>
              <li>Cleaning Essentials</li>
              <li>Pet Care</li>
              <li>Fashion & Accessories</li>
              <li>Books</li>
              <li>E-Gift Cards</li>
                </ul>



                 <ul>
              <li>Munchies</li>
              <li>Tea, Coffee & Milk Drinks</li>
              <li>Atta, Rice & Dal</li>
              <li>Chicken, Meat & Fish</li>
              <li>Baby Care</li>
              <li>Home Furnishing & Decor</li>
              <li>Beauty & Cosmetics</li>
              <li>Electronics & Electricals</li>
              <li>Toys & Games</li>
              <li>Rakhi Gifts</li>
            </ul>
            </div>

            
        </footer>
        
        <div className="footer-bottom-bar">
     <p>© Blink Commerce Private Limited, 2016-2025</p>
      <div className="apps">
        <h3>Download App </h3>  
      
         {/* <img  src="https://images.seeklogo.com/logo-png/26/2/download-on-the-app-store-flat-badge-logo-png_seeklogo-268334.png"  alt="App Store " height="120px" width="140px" />  */}
       
       
          
         
      </div>
</div>


        <p className="description">“Blinkit” is owned & managed by "Blink Commerce Private Limited" and is not related, linked or interconnected in whatsoever manner or nature, to “GROFFR.COM” which is a real estate services business operated by “Redstone Consultancy Services Private Limited”</p></section>
       
        </>
    )
}

export default Footer;