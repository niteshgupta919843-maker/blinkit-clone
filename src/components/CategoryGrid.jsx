import "./CategoryGrid.css";

import dairy from "../assets/dairy.png";
import fruits from "../assets/fruits.png";
import cold from "../assets/cold-drinks.png";
import snacks from "../assets/snacks.png";
import breakfast from "../assets/breakfast.png";
import sweet from "../assets/sweet.png";
import bakery from "../assets/bakery.png";
import tea from "../assets/tea.png";
import atta from "../assets/atta.png";
import masala from "../assets/masala.png";
import sauces from "../assets/sauces.png";
import meat from "../assets/meat.png";
import organic from "../assets/organic.png";
import baby from "../assets/baby.png";
import pharma from "../assets/pharma.png";
import cleaning from "../assets/cleaning.png";
import home from "../assets/home.png";
import personal from "../assets/personal.png";
import pet from "../assets/pet.png";

const categories = [

  { img: dairy, title: "Dairy, Bread & Eggs " },
  { img: fruits, title: "Fruits & Vegetables" },
  { img: cold, title: "Cold Drinks & Juices" },
  { img: snacks, title: "Snacks & Munchies" },
  { img: breakfast, title: "Breakfast & Instant Food" },
  { img: sweet, title: "Sweet Tooth" },
  { img: bakery, title: "Bakery & Biscuits" },
  { img: tea, title: "Tea, Coffee & Milk Drinks" },
  { img: atta, title: "Atta, Rice & Dal" },
  { img: masala, title: "Masala, Oil & More" },
  { img: sauces, title: "Sauces & Spreads" },
  { img: meat, title: "Chicken, Meat & Fish" },
  { img: organic, title: "Organic & Healthy Living" },
  { img: baby, title: "Baby Care" },
  { img: pharma, title: "Pharma & Wellness" },
  { img: cleaning, title: "Cleaning Essentials" },
  { img: home, title: "Home & Office" },
  { img: personal, title: "Personal Care" },
  { img: pet, title: "Pet Care" },
];

export default function CategoryGrid() {
  return (
    <>
    <div className="category-wrapper">
      <div className="category-grid">
        {categories.map((item, index) => (
          <div className="category-card" key={index}>
            <div className="category-image">
              <img src={item.img} alt={item.title} />
            </div>
            <p className="category-title">{item.title}</p>
            
          </div>
        ))}
      </div>
    </div>

    </>
  );
};
