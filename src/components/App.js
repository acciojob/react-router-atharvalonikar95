
import React from "react";
import './../styles/App.css';
import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import Navigation from './Navigation';
import Home from './Home';
import About from './About';
const App = () => {
  return (
    <div>
        {/* Do not remove the main div */}
        <BrowserRouter >
          <Navigation/>
          <Routes>
            <Route path={`/`} element={<Home />}></Route>
            <Route path={`/about`} element={<About/>}></Route>
          </Routes>
        </BrowserRouter>
    </div>
  )
}

export default App
