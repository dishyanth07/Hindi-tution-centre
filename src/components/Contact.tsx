import { motion } from "motion/react";
import { Phone, Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Contact() {
  const contactInfo = [
    {
      icon: <Phone className="text-blue-600" size={24} />,
      label: "Phone",
      value: "+91 90947 25434",
      href: "tel:+919094725434"
    },
    {
      icon: <Mail className="text-blue-600" size={24} />,
      label: "Email",
      value: "info@hindituition.com",
      href: "mailto:info@hindituition.com"
    },
    {
      icon: <MapPin className="text-blue-600" size={24} />,
      label: "Location",
      value: "Chennai, Tamil Nadu, India",
      href: "#"
    },
    {
      icon: <Clock className="text-blue-600" size={24} />,
      label: "Working Hours",
      value: "Mon - Sat: 9 AM - 8 PM",
      href: "#"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-blue-600 font-bold tracking-wider uppercase text-sm">Get in Touch</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4 mb-6">
              Have Questions? <br />
              <span className="text-blue-600">We're Here to Help</span>
            </h2>
            <p className="text-slate-600 text-lg mb-10">
              Whether you want to enroll in a course or just have a general query, 
              feel free to reach out to us. We'll get back to you as soon as possible.
            </p>

            <div className="grid sm:grid-cols-2 gap-8 mb-10">
              {contactInfo.map((info, index) => (
                <a 
                  key={index} 
                  href={info.href}
                  className="flex items-start gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                    {info.icon}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">{info.label}</p>
                    <p className="text-slate-900 font-semibold">{info.value}</p>
                  </div>
                </a>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                asChild
                className="bg-green-600 hover:bg-green-700 text-white rounded-full px-8 py-7 text-lg shadow-xl shadow-green-100 group"
              >
                <a href="https://wa.me/919094725434" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2" size={24} />
                  WhatsApp Us
                </a>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl border-8 border-white aspect-video md:aspect-square">
              {/* Placeholder for Map or Image */}
              <img 
                src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&q=80&w=1000" 
                alt="Contact us" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-blue-600/10" />
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-2xl border border-slate-100 max-w-[200px]">
              <p className="text-slate-900 font-bold mb-1">Quick Support</p>
              <p className="text-slate-500 text-sm">Response within 24 hours for all enquiries.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
