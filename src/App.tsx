import React from 'react';
import Hero from './components/Hero';
import Treatments from './components/Treatments';
import Doctors from './components/Doctors';
import Testimonials from './components/Testimonials';
import Blog from './components/Blog';
import Contact from './components/Contact';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <div className="App">
      <Hero />
      <Treatments />
      <Doctors />
      <Testimonials />
      <Blog />
      <Contact />
      <WhatsAppButton />
    </div>
  );
}

export default App;
