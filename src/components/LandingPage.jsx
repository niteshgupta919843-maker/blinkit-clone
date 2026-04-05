import React  from "react";
import './LandingPage.css';

function LandingPage(){

     
    return(
        <>
        
      
      <section className="hero-wrapper">

        <div className="hero-banner">
          <div className="hero-text">
            <h1>Paan corner</h1>
            <p>Your favourite paan shop is now online</p>
            <button className="hero-btn">Shop Now</button>
          </div>

        </div>

     
        <div className="category-row">

          <div className="cat-card blue">
            <div className="cat-text">
              <h2>Get printouts in minutes</h2>
              <ul>
                <li>Safe & secure</li>
                <li>Convenient & Fast</li>
              </ul>
              <button className="cat-btn">Order Now</button>
            </div>
            <img
              src=""
              className="cat-img"
              alt="printouts"
            />
          </div>

          <div className="cat-card teal">
            <div className="cat-text">
              <h2>Pharmacy at your doorstep!</h2>
              <p>Cough syrups, pain relief sprays & more</p>
              <button className="cat-btn">Order Now</button>
            </div>
           
          </div>

          <div className="cat-card yellow">
            <div className="cat-text">
              <h2>Pet Care supplies in minutes</h2>
              <p>Food, treats, toys & more</p>
              <button className="cat-btn">Order Now</button>
            </div>
           
          </div>

          <div className="cat-card grey">
            <div className="cat-text">
              <h2>No time for a diaper run?</h2>
              <p>Get baby care essentials in minutes</p>
              <button className="cat-btn">Order Now</button>
            </div>
           
          </div>

        </div>

        
      </section>


       

        </>
    )
}

export  default LandingPage;