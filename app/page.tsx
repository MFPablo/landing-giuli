import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Timeline from "./components/Timeline";
import Specialties from "./components/Specialties";
import Foundation from "./components/Foundation";
import Awards from "./components/Awards";
import Congresos from "./components/Congresos";
import ProximoEvento from "./components/ProximoEvento";
import Tienda from "./components/Tienda";
import ProcesoDiagnostico from "./components/ProcesoDiagnostico";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { eventosProximos } from "../lib/eventos";

// Re-evalúa cada 10 min para sacar los eventos finalizados sin redeploy
export const revalidate = 600;

const MAX_EVENTOS = 4;

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Specialties />
      <ProcesoDiagnostico />
      <ProximoEvento proximos={eventosProximos().slice(0, MAX_EVENTOS)} />
      <Tienda />
      <Timeline />
      <Awards />
      <Congresos />
      <Foundation />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
