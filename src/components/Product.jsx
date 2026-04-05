import React from "react";
import  './Product.css';

const products = [
  {
    name: "Amul Gold Full Cream Milk",
    qty: "500 ml",
    price: 35,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuaC5tg-eZ6ciDVms7DNWv-acbDX6bMoFyyQ&s"
  },
  {
    name: "Mother Dairy Cow Milk",
    qty: "500 ml",
    price: 30,
    img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=1080/da/cms-assets/cms/product/60065a08-2486-4f67-b2ae-e03670b2c8f3.png"
  },
  {
    name: "Amul Salted Butter",
    qty: "100 g",
    price: 58,
    img: "https://assets.hyperpure.com/data/images/products/03669d1e950fd601fd7963fc6827201e.jpg"
  },
  {
    name: "Harvest Gold White Bread",
    qty: "350 g",
    price: 30,
    img: "https://www.bbassets.com/media/uploads/p/l/40026515_3-harvest-gold-bread-white.jpg"
  },
  {
    name: "Amul Taaza Toned Milk",
    qty: "1 l",
    price: 57,
    img: "https://prodondcdoc.easypay.co.in/ondc_seller_product/EP_SELLER_PLQWIODFWP/EP_SELLER_PLQWIODFWP_IMG_1734493233496.png"
  },
  {
    name  : "mother dairy classic pouch ",
    qty :  " 390g",
    price : 35 , 
    img : "https://www.mystore.in/s/62ea2c599d1398fa16dbae0a/67b38652a9a883a17ca4f0a3/8901648000150_1.jpg"
  }  
                    
];

const DairySection = () => {
  return (
    <div className="dairy-section">
      <div className="section-head">
        <h2>Dairy, Bread & Eggs</h2>
        <span>see all</span>
      </div>

      <div className="card-row">
        {products.map((item, index) => (
          <div className="card" key={index}>
            <img src={item.img} alt={item.name} />
            <p className="time">⏱ 13 MINS</p>
            <h4>{item.name}</h4>
            <p className="qty">{item.qty}</p>

            <div className="card-bottom">
              <strong>₹{item.price}</strong>
              <button>ADD</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DairySection;  
