import { useState } from "react";
import { Toaster } from "@/components/ui/sonner";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Courses from "@/components/Courses";
import Features from "@/components/Features";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import FormModal from "@/components/FormModal";

export default function App() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      <Navbar onOpenForm={() => setIsFormOpen(true)} />
      
      <main>
        <Hero onOpenForm={() => setIsFormOpen(true)} />
        <About />
        <Courses />
        <Features />
        <Contact />
      </main>

      <FormModal isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
      <Footer />
      <WhatsAppButton />
      <Toaster position="top-center" />
    </div>
  );
}
