import React  from "react";
import Navbar from "./components/Navbar";
import LandingPage from "./components/LandingPage";
import Footer from "./components/Footer";
import CategoryGrid from "./components/CategoryGrid";
import Products from './components/Product';




function App(){
  return(
    <>
    <Navbar/>
    <LandingPage/>  
     <CategoryGrid/>   <Products/>
     <Footer/>
 
    </>
  )
}

export  default App;   