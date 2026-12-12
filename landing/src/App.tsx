import Header from './components/Header';
import Hero from './components/Hero';
import FeatureSection from './components/FeatureSection';
import SocialProof from './components/SocialProof';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#0A0D0B] text-[#F4F7F4]">
      <Header />
      <Hero />
      
      {/* Feature 1: Entrena Inteligente - Text LEFT, Image RIGHT */}
      <FeatureSection
        layout="left"
        headline="Entrena Inteligente"
        subheadline="Rutinas personalizadas con IA, ejercicios 3D, seguimiento en tiempo real"
        cta="Explorar Entrenamientos"
        imageUrl="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80"
        imageAlt="Ejercicios 3D en acción"
      />
      
      {/* Feature 2: Escanea tu Comida - Image LEFT, Text RIGHT */}
      <FeatureSection
        layout="right"
        headline="Tu Nutricionista IA"
        subheadline="Fotografía tu comida, recibe análisis de macros al instante"
        cta="Ver Cómo Funciona"
        imageUrl="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80"
        imageAlt="Análisis de comida con IA"
      />
      
      {/* Feature 3: Mide tu Progreso - Text LEFT, Image RIGHT */}
      <FeatureSection
        layout="left"
        headline="Datos que Transforman"
        subheadline="Gráficos, fotos antes/después, medidas corporales, todo en un lugar"
        cta="Acceder a Estadísticas"
        imageUrl="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80"
        imageAlt="Gráficos y estadísticas de progreso"
      />
      
      {/* Feature 4: Una Comunidad que Te Inspira - Image LEFT, Text RIGHT */}
      <FeatureSection
        layout="right"
        headline="Entrenamientos en Comunidad"
        subheadline="Retos, logros compartidos, motivación de miles de usuarios activos"
        cta="Únete Ahora"
        imageUrl="https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=800&q=80"
        imageAlt="Comunidad entrenando"
      />
      
      <SocialProof />
      <FinalCTA />
      <Footer />
    </div>
  );
}

export default App;
