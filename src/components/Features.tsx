import { motion } from "motion/react";
import { Globe, Clock, UserCheck, Zap } from "lucide-react";

export default function Features() {
  const features = [
    {
      title: "Online / Offline / Home",
      description: "Choose the mode of learning that suits you best. We offer virtual classes, center-based learning, and home visits.",
      icon: <Globe className="text-blue-600" size={28} />,
    },
    {
      title: "Weekend Classes",
      description: "Specially designed batches for working professionals and students with busy weekday schedules.",
      icon: <Clock className="text-blue-600" size={28} />,
    },
    {
      title: "Individual Attention",
      description: "Small batch sizes and 1-on-1 sessions ensure that every student gets the attention they deserve.",
      icon: <UserCheck className="text-blue-600" size={28} />,
    },
    {
      title: "Easy Learning",
      description: "Our simplified teaching methodology makes even complex grammar concepts easy to understand and remember.",
      icon: <Zap className="text-blue-600" size={28} />,
    }
  ];

  return (
    <section id="features" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-blue-600 font-bold tracking-wider uppercase text-sm">Why Choose Us</span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4 mb-6">
                The Best Learning Experience <br />
                <span className="text-blue-600">Tailored for You</span>
              </h2>
              <p className="text-slate-600 text-lg mb-12">
                We go beyond traditional teaching to ensure that our students not only learn Hindi 
                but also develop a genuine love for the language.
              </p>

              <div className="grid sm:grid-cols-2 gap-8">
                {features.map((feature, index) => (
                  <div key={index} className="group">
                    <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{feature.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{feature.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="flex-1 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-blue-600 rounded-[2rem] p-12 text-white overflow-hidden relative shadow-2xl">
                {/* Abstract shapes */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400/20 rounded-full -ml-32 -mb-32 blur-3xl" />
                
                <div className="relative z-10">
                  <h3 className="text-3xl font-bold mb-6">Ready to start your journey?</h3>
                  <p className="text-blue-100 text-lg mb-8">
                    Join hundreds of successful students who have mastered Hindi with our expert guidance.
                  </p>
                  
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center font-bold text-xl">
                        1
                      </div>
                      <div>
                        <p className="font-bold">Book a Demo</p>
                        <p className="text-sm text-blue-100">Experience our teaching style first-hand.</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center font-bold text-xl">
                        2
                      </div>
                      <div>
                        <p className="font-bold">Get Evaluated</p>
                        <p className="text-sm text-blue-100">We'll assess your current level and goals.</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center font-bold text-xl">
                        3
                      </div>
                      <div>
                        <p className="font-bold">Start Learning</p>
                        <p className="text-sm text-blue-100">Begin your personalized learning path.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
