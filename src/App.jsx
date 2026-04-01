import React from "react";
import { HashRouter as Router, Routes, Route, Link } from "react-router-dom";

const Layout = ({ children }) => (
  <div style={{background:"white",color:"green",minHeight:"100vh",fontFamily:"sans-serif"}}>
    <header style={{padding:"16px",display:"flex",justifyContent:"space-between"}}>
      <h1>Removal Man Teesside</h1>
      <nav style={{display:"flex",gap:"10px"}}>
        <Link to="/">Home</Link>
        <Link to="/man-van">Man & Van</Link>
        <Link to="/removals">Removals</Link>
        <Link to="/waste">Waste</Link>
        <Link to="/handyman">Handyman</Link>
        <Link to="/gallery">Gallery</Link>
        <Link to="/faqs">FAQs</Link>
        <Link to="/contact">Contact</Link>
      </nav>
    </header>
    <main style={{padding:"20px"}}>{children}</main>
  </div>
);

const Home = () => (
  <Layout>
    <h2>Professional Removals in Teesside</h2>
    <p>Reliable and affordable services.</p>
  </Layout>
);

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </Router>
  );
}
