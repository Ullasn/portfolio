import { motion } from 'framer-motion';
import { Calendar, MapPin, Mail, Phone, Linkedin, Github } from 'lucide-react';

const About = () => {
  const experiences = [
    {
      year: 'January 2025 - May 2025',
      title: 'Data Science and Analytics Intern',
      company: 'Zidio Development',
      description: 'Gained hands-on experience in data pre-processing, cleaning, and exploratory data analysis using Python. Applied machine learning algorithms and evaluation metrics to build and assess predictive models. Created interactive dashboards and visual reports using Power BI to present analytical insights.'
    },
    {
      year: 'October 2023 - November 2023',
      title: 'Full Stack Development Intern',
      company: 'Technical Career Education',
      description: 'Led the collaborative development of web applications in a 4-member team, leveraging MongoDB, Express.js, React.js, and Node.js, resulting in a 30% reduction in load times and a 60% increase in user satisfaction. Contributed to the development of interactive and user-friendly interfaces.'
    }
  ];

  const education = [
    {
      year: '2022 - 2025',
      degree: 'B.E - Artificial Intelligence and Data Science',
      school: 'Sahyadri College of Engineering and Management, Mangalore',
      description: 'CGPA: 7.6'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About Me
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Passionate Data Science and Full Stack Developer with expertise in AI, machine learning, 
            and modern web technologies. I love turning complex problems into simple, beautiful solutions.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Left Column - Personal Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="bg-white rounded-2xl shadow-lg p-8 sticky top-24">
              <div className="text-center mb-8">
                <div className="w-32 h-32 mx-auto bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mb-4">
                  <span className="text-white text-4xl font-bold">👨‍💻</span>
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Ullas N</h2>
                <p className="text-gray-600">Data Science & Full Stack Developer</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <MapPin size={20} className="text-blue-600" />
                  <span className="text-gray-700">Bengaluru, Karnataka</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail size={20} className="text-blue-600" />
                  <span className="text-gray-700">ullasngowda76@gmail.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone size={20} className="text-blue-600" />
                  <span className="text-gray-700">+91 9901102314</span>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Connect</h3>
                <div className="flex space-x-4">
                  <a
                    href="#"
                    className="w-10 h-10 bg-blue-600 text-white rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors"
                  >
                    <Linkedin size={20} />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 bg-gray-900 text-white rounded-lg flex items-center justify-center hover:bg-gray-800 transition-colors"
                  >
                    <Github size={20} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-2 space-y-12"
          >
            {/* Bio */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Biography</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  I'm a passionate Data Science and Full Stack Developer with a strong foundation in Artificial Intelligence 
                  and Data Science. My journey in technology began with a curiosity about how data can be transformed 
                  into meaningful insights, which evolved into a career building intelligent applications and scalable web solutions.
                </p>
                <p>
                  I specialize in Python, JavaScript, machine learning algorithms, and modern web technologies including 
                  React, Node.js, and MongoDB. My approach combines technical expertise with creative problem-solving, 
                  ensuring that every project I work on delivers both functionality and exceptional user experience.
                </p>
                <p>
                  When I'm not coding, you can find me exploring new AI technologies, contributing to open-source 
                  projects, or staying up-to-date with the latest trends in data science and web development. 
                  I believe in continuous learning and applying innovative solutions to real-world problems.
                </p>
              </div>
            </div>

            {/* Experience */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Experience</h2>
              <div className="space-y-8">
                {experiences.map((exp, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index }}
                    className="flex space-x-4"
                  >
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                        <Calendar size={20} className="text-blue-600" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{exp.title}</h3>
                        <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                          {exp.year}
                        </span>
                      </div>
                      <p className="text-blue-600 font-medium mb-2">{exp.company}</p>
                      <p className="text-gray-700">{exp.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Education</h2>
              <div className="space-y-8">
                {education.map((edu, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index }}
                    className="flex space-x-4"
                  >
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                        <Calendar size={20} className="text-purple-600" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{edu.degree}</h3>
                        <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                          {edu.year}
                        </span>
                      </div>
                      <p className="text-purple-600 font-medium mb-2">{edu.school}</p>
                      <p className="text-gray-700">{edu.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default About;
