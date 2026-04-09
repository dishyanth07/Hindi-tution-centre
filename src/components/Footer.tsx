import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <a href="#home" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                H
              </div>
              <span className="font-bold text-xl tracking-tight">
                HINDI <span className="text-blue-500">TUITION</span>
              </span>
            </a>
            <p className="text-slate-400 leading-relaxed mb-8">
              Providing premium Hindi language education for students and professionals. 
              Master Hindi with our expert-led programs.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li><a href="#home" className="text-slate-400 hover:text-white transition-colors">Home</a></li>
              <li><a href="#about" className="text-slate-400 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#courses" className="text-slate-400 hover:text-white transition-colors">Our Courses</a></li>
              <li><a href="#features" className="text-slate-400 hover:text-white transition-colors">Features</a></li>
              <li><a href="#contact" className="text-slate-400 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6">Courses</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Academics Hindi</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Spoken Hindi</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Sabha Training</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors">1-1 Personalized</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Weekend Batches</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6">Contact Info</h3>
            <ul className="space-y-4 text-slate-400">
              <li className="flex items-start gap-3">
                <span className="font-bold text-white">Phone:</span>
                +91 90947 25434
              </li>
              <li className="flex items-start gap-3">
                <span className="font-bold text-white">Email:</span>
                info@hindituition.com
              </li>
              <li className="flex items-start gap-3">
                <span className="font-bold text-white">Address:</span>
                Chennai, Tamil Nadu, India
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-slate-500">
          <p>© {currentYear} Hindi Tuition Centre. All rights reserved.</p>
          <div className="flex items-center gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
