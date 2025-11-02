import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./composants/Header";
import Hero from "./composants/Hero";
import Features from "./composants/Features";
import Pricing from "./composants/Pricing";
import Footer from "./composants/Footer";
import Cta from "./composants/Cta";
import Content from "./composants/Content";
import Faq from "./composants/Faq";
function App() {
  return (
    <div className="bg-black text-white min-h-screen">
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Features />
              <Content />
              <Pricing />
              <Cta/>
              <Faq />
              <Footer />
            </>
          }
        />
        <Route path="/fonctionnalites" element={<Features />} />
        <Route path="/abonnement" element={<Pricing />} />
      </Routes>
    </div>
  );
}

export default App;
