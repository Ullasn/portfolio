import { motion } from 'framer-motion';
import { Code, Database, Palette, Cloud, Smartphone, Globe } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      name: 'Programming Languages',
      icon: <Code size={24} />,
      color: 'blue',
      skills: [
        { name: 'Python', level: 90 },
        { name: 'JavaScript', level: 85 },
        { name: 'Java', level: 80 },
        { name: 'C', level: 75 },
        { name: 'SQL', level: 85 },
        { name: 'HTML/CSS', level: 90 }
      ]
    },
    {
      name: 'Data Science & ML',
      icon: <Database size={24} />,
      color: 'green',
      skills: [
        { name: 'TensorFlow', level: 85 },
        { name: 'Scikit-learn', level: 88 },
        { name: 'Pandas', level: 90 },
        { name: 'NumPy', level: 85 },
        { name: 'Data Analysis', level: 88 },
        { name: 'Machine Learning', level: 85 }
      ]
    },
    {
      name: 'Web Development',
      icon: <Palette size={24} />,
      color: 'purple',
      skills: [
        { name: 'React.js', level: 85 },
        { name: 'Node.js', level: 80 },
        { name: 'Express.js', level: 82 },
        { name: 'MongoDB', level: 80 },
        { name: 'MySQL', level: 75 },
        { name: 'RESTful APIs', level: 85 }
      ]
    },
    {
      name: 'Tools & IDEs',
      icon: <Cloud size={24} />,
      color: 'orange',
      skills: [
        { name: 'VS Code', level: 90 },
        { name: 'Jupyter', level: 85 },
        { name: 'Git', level: 80 },
        { name: 'Apache NetBeans', level: 75 },
        { name: 'Power BI', level: 80 },
        { name: 'AWS', level: 70 }
      ]
    },
    {
      name: 'Databases',
      icon: <Smartphone size={24} />,
      color: 'pink',
      skills: [
        { name: 'MySQL', level: 80 },
        { name: 'Oracle', level: 75 },
        { name: 'MongoDB', level: 80 },
        { name: 'Database Design', level: 75 },
        { name: 'Query Optimization', level: 80 }
      ]
    },
    {
      name: 'Other Technologies',
      icon: <Globe size={24} />,
      color: 'indigo',
      skills: [
        { name: 'NLP', level: 75 },
        { name: 'JDBC', level: 80 },
        { name: 'Data Preprocessing', level: 85 },
        { name: 'Exploratory Data Analysis', level: 88 },
        { name: 'Predictive Modeling', level: 85 },
        { name: 'Dashboard Creation', level: 80 }
      ]
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      blue: 'bg-blue-500 text-blue-600',
      green: 'bg-green-500 text-green-600',
      purple: 'bg-purple-500 text-purple-600',
      orange: 'bg-orange-500 text-orange-600',
      pink: 'bg-pink-500 text-pink-600',
      indigo: 'bg-indigo-500 text-indigo-600'
    };
    return colors[color] || colors.blue;
  };

  const getProgressColor = (color) => {
    const colors = {
      blue: 'bg-blue-500',
      green: 'bg-green-500',
      purple: 'bg-purple-500',
      orange: 'bg-orange-500',
      pink: 'bg-pink-500',
      indigo: 'bg-indigo-500'
    };
    return colors[color] || colors.blue;
  };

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
            Skills & Expertise
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            I've developed a diverse set of skills in data science, machine learning, and full-stack development. 
            Here's what I bring to the table.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: categoryIndex * 0.1 }}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
            >
              {/* Category Header */}
              <div className="flex items-center space-x-3 mb-6">
                <div className={`p-2 rounded-lg ${getColorClasses(category.color)}`}>
                  {category.icon}
                </div>
                <h2 className="text-xl font-bold text-gray-900">{category.name}</h2>
              </div>

              {/* Skills List */}
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: (categoryIndex * 0.1) + (skillIndex * 0.05) }}
                    className="space-y-2"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-700">{skill.name}</span>
                      <span className="text-sm text-gray-500">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ 
                          duration: 1, 
                          delay: (categoryIndex * 0.1) + (skillIndex * 0.05) + 0.5,
                          ease: "easeOut"
                        }}
                        className={`h-2 rounded-full ${getProgressColor(category.color)}`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-16 grid md:grid-cols-3 gap-8"
        >
          {/* Experience */}
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">3+</div>
            <div className="text-gray-600">Years of Experience</div>
          </div>

          {/* Projects */}
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <div className="text-4xl font-bold text-green-600 mb-2">10+</div>
            <div className="text-gray-600">Projects Completed</div>
          </div>

          {/* Technologies */}
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <div className="text-4xl font-bold text-purple-600 mb-2">15+</div>
            <div className="text-gray-600">Technologies Mastered</div>
          </div>
        </motion.div>

        {/* Learning Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white"
        >
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Always Learning</h2>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Technology evolves rapidly, and I'm committed to staying current with the latest 
              trends in AI, machine learning, and web development. I'm currently exploring:
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {['Deep Learning', 'Cloud Computing', 'DevOps', 'Big Data', 'AI Ethics'].map((tech, index) => (
                <span
                  key={tech}
                  className="px-4 py-2 bg-white/20 rounded-full text-sm font-medium backdrop-blur-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Skills;
