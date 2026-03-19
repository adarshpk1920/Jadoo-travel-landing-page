import Navbar from '../components/Navbar/Navbar';
import Hero from '../components/Hero/Hero';
import Services from '../components/Services/Services';
import Destinations from '../components/Destinations/Destinations';
import Steps from '../components/Steps/Steps';
import Testimonials from '../components/Testimonials/Testimonials';
import Logos from '../components/Logos/Logos';
import Newsletter from '../components/Newsletter/Newsletter';
import Footer from '../components/Footer/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Services />
      <Destinations />
      <Steps />
      <Testimonials />
      <Logos />
      <Newsletter />
      <Footer />
    </main>
  );
}
