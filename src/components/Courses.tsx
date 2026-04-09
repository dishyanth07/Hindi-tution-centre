import { motion } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { GraduationCap, MessageSquare, Award, UserCheck } from "lucide-react";

export default function Courses() {
  const courses = [
    {
      title: "Academics Hindi",
      description: "Comprehensive support for school curriculum (CBSE, ICSE, State Board) from Grade 1 to 12.",
      icon: <GraduationCap className="text-blue-600" size={32} />,
      color: "bg-blue-50",
      features: ["Syllabus oriented", "Exam preparation", "Grammar focus"]
    },
    {
      title: "Spoken Hindi",
      description: "Master the art of conversation with our practical spoken Hindi modules for all age groups.",
      icon: <MessageSquare className="text-purple-600" size={32} />,
      color: "bg-purple-50",
      features: ["Daily conversation", "Vocabulary building", "Confidence coaching"]
    },
    {
      title: "Sabha Hindi",
      description: "Specialized training for Dakshina Bharat Hindi Prachar Sabha exams (Prathmic to Praveen).",
      icon: <Award className="text-orange-600" size={32} />,
      color: "bg-orange-50",
      features: ["Official curriculum", "Mock tests", "Certification focus"]
    },
    {
      title: "1-1 Personalized",
      description: "Individual attention with customized lesson plans tailored to your specific learning pace.",
      icon: <UserCheck className="text-green-600" size={32} />,
      color: "bg-green-50",
      features: ["Flexible timing", "Personalized feedback", "Targeted learning"]
    }
  ];

  return (
    <section id="courses" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-blue-600 font-bold tracking-wider uppercase text-sm">Our Programs</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4 mb-6">
              Choose the Right Course for You
            </h2>
            <p className="text-slate-600 text-lg">
              We offer a variety of programs designed to meet the diverse needs of our students, 
              from academic support to professional language skills.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 rounded-2xl overflow-hidden group">
                <CardHeader className={`${course.color} transition-colors duration-300`}>
                  <div className="mb-4 bg-white w-16 h-16 rounded-2xl shadow-sm flex items-center justify-center">
                    {course.icon}
                  </div>
                  <CardTitle className="text-xl font-bold text-slate-900">{course.title}</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <CardDescription className="text-slate-600 text-sm mb-6 leading-relaxed">
                    {course.description}
                  </CardDescription>
                  <ul className="space-y-2">
                    {course.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-center gap-2 text-sm font-medium text-slate-700">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
