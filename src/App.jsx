import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./components/Home";
import Schools from "./components/Schools";
import Library from "./components/Library";
import Pricing from "./components/Pricing";
import About from "./components/About";
import Footer from "./components/Footer";
import Trial from "./components/Trial";
import Brief from "./components/Brief";



function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/schools" element={<Schools />} />
          <Route path="/library" element={<Library />} />
           
           <Route path="/pricing" element={<Pricing />} />
          <Route path="/about" element={<About />} />
         <Route path="/trial" element={<Trial />} />
         <Route path="/brief/:id" element={<Brief />} />

         
         

        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
