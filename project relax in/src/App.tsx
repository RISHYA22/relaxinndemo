import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Rooms from './components/Rooms';
import Amenities from './components/Amenities';
import WhyChooseUs from './components/WhyChooseUs';
import LocalArea from './components/LocalArea';
import Reviews from './components/Reviews';
import Booking from './components/Booking';
import AIAssistant from './components/AIAssistant';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 antialiased">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Rooms />
        <Amenities />
        <WhyChooseUs />
        <LocalArea />
        <Reviews />
        <Booking />
        <AIAssistant />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
