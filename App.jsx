import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Welcome from './pages/Welcome';
import Directory from './pages/Directory';
import BusinessDetail from './pages/BusinessDetail';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route path="/directory" element={<Directory />} />
      <Route path="/business/:id" element={<BusinessDetail />} />
    </Routes>
  );
}
