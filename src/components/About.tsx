import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  const points = [
    "Academic Excellence for School Students",
    "Comprehensive Spoken Hindi Modules",
    "Official Dakshina Bharat Hindi Prachar Sabha Training",
    "Personalized 1-on-1 Learning Experience",
    "Experienced and Patient Tutors",
    "Flexible Scheduling for All Ages"
  ];

  return (
    <section id="about" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img 
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=600" 
                  alt="Learning" 
                  className="rounded-2xl shadow-lg w-full aspect-[4/5] object-cover"
                  referrerPolicy="no-referrer"
                />
                <img 
                  src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=600" 
                  alt="Online Class" 
                  className="rounded-2xl shadow-lg w-full aspect-square object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-4 pt-8">
                <img 
                  src="https://images.unsplash.com/photo-1524178232363-1fb28f74b0cd?auto=format&fit=crop&q=80&w=600" 
                  alt="Classroom" 
                  className="rounded-2xl shadow-lg w-full aspect-square object-cover"
                  referrerPolicy="no-referrer"
                />
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600" 
                  alt="Teacher" 
                  className="rounded-2xl shadow-lg w-full aspect-[4/5] object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>

          <div className="flex-1 order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-blue-600 font-bold tracking-wider uppercase text-sm">About Our Centre</span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4 mb-6">
                Empowering Students Through <br />
                <span className="text-blue-600">Expert Hindi Education</span>
              </h2>
              <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                Hindi Tuition Centre is dedicated to providing high-quality Hindi language education. 
                Whether you're a school student aiming for academic excellence, a professional looking 
                to master spoken Hindi, or a candidate for Sabha exams, we have the right program for you.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 mb-10">
                {points.map((point, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="text-blue-600 mt-1 shrink-0" size={20} />
                    <span className="text-slate-700 font-medium">{point}</span>
                  </div>
                ))}
              </div>

              <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
                <p className="text-slate-900 font-bold italic">
                  "Our mission is to make Hindi learning enjoyable, accessible, and effective for everyone, 
                  regardless of their starting point."
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
