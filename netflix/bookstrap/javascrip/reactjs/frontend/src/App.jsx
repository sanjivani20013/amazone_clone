import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Plans from './componets/pages/plans/Plans';
import Features from './componets/pages/features/Features';
import Helplearing from './componets/pages/helplearing/Helplearing';
import Aboutus from './componets/pages/aboutus/Aboutus';
import Navbar from './componets/navbar/Navbar';

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Plans />} />
        <Route path="/features" element={<Features />} />
        <Route path="/helplearning" element={<Helplearing />} />
        <Route path="/aboutus" element={<Aboutus />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;