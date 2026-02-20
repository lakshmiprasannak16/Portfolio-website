import { useState } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Download, 
  ExternalLink, 
  Code2, 
  Database, 
  Cloud, 
  Award,
  GraduationCap,
  Briefcase,
  CheckCircle2
} from 'lucide-react';
import { Button } from './components/ui/button';
import { Card } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { Progress } from './components/ui/progress';
import { Input } from './components/ui/input';
import { Textarea } from './components/ui/textarea';

export default function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const skills = {
    programming: [
      { name: 'Python', level: 85, category: 'Intermediate' }
    ],
    web: [
      { name: 'HTML', level: 90, category: 'Intermediate' },
      { name: 'CSS', level: 85, category: 'Intermediate' },
      { name: 'JavaScript', level: 75, category: 'Intermediate' },
      { name: 'Flask', level: 70, category: 'Basic' }
    ],
    data: [
      { name: 'SQL', level: 65, category: 'Basic' },
      { name: 'Excel', level: 80, category: 'Intermediate' },
      { name: 'Tableau', level: 70, category: 'Basic' },
      { name: 'Data Cleaning', level: 75, category: 'Intermediate' }
    ],
    devops: [
      { name: 'Git', level: 80, category: 'Intermediate' },
      { name: 'GitHub', level: 85, category: 'Intermediate' },
      { name: 'Jenkins', level: 65, category: 'Basic' },
      { name: 'Docker', level: 70, category: 'Basic' },
      { name: 'AWS', level: 60, category: 'Basic' },
      { name: 'Nexus', level: 55, category: 'Basic' },
      { name: 'Tomcat', level: 60, category: 'Basic' },
      { name: 'Linux', level: 70, category: 'Intermediate' }
    ]
  };

  const projects = [
    {
      title: 'Netflix Movie Recommendation System',
      problem: 'Built a content-based recommendation engine to suggest movies based on user preferences and viewing history.',
      tech: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Flask'],
      outcome: 'Achieved 78% accuracy in recommendations. Learned data preprocessing, feature engineering, and collaborative filtering algorithms.',
      image: 'https://images.unsplash.com/photo-1598931587008-88cc8a5e3a40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXRmbGl4JTIwc3RyZWFtaW5nJTIwbW92aWV8ZW58MXx8fHwxNzcxNTk0NTcwfDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Image & Video Cartoonization Application',
      problem: 'Created a web application that transforms regular images and videos into cartoon-style artwork using computer vision techniques.',
      tech: ['Python', 'OpenCV', 'Flask', 'HTML/CSS', 'JavaScript'],
      outcome: 'Successfully deployed web app with real-time processing. Gained experience in CV algorithms, edge detection, and bilateral filtering.',
      image: 'https://images.unsplash.com/photo-1767557125491-b3483567d843?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXJ0b29uJTIwYW5pbWF0aW9uJTIwYXJ0d29ya3xlbnwxfHx8fDE3NzE1OTQ1NzF8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'DevOps CI/CD Mini Project',
      problem: 'Designed and implemented an automated CI/CD pipeline for a web application using industry-standard DevOps tools.',
      tech: ['Jenkins', 'Docker', 'Git', 'Tomcat', 'Nexus', 'Linux'],
      outcome: 'Reduced deployment time by 60%. Hands-on experience with containerization, automation, and release management.',
      image: 'https://images.unsplash.com/photo-1746988043334-b8677f2ec74c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXZvcHMlMjBwaXBlbGluZSUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzcxNTk0NTcxfDA&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ];

  const certifications = [
    { name: 'Python for Data Science', provider: 'Coursera', year: '2024' },
    { name: 'Cloud Computing Fundamentals', provider: 'NPTEL', year: '2024' },
    { name: 'Technology Virtual Experience', provider: 'Deloitte Forage', year: '2023' },
    { name: 'ServiceNow Fundamentals', provider: 'ServiceNow', year: '2023' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white" style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-5xl w-full mx-auto text-center">
          <div className="mb-8">
            <div className="inline-block mb-4 px-4 py-1.5 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full">
              <span className="text-sm text-blue-700">Available for Opportunities</span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl mb-6 bg-gradient-to-r from-slate-900 via-blue-900 to-purple-900 bg-clip-text text-transparent">Kanichetti Lakshmi Prasanna</h1>
            <div className="text-xl sm:text-2xl text-slate-600 mb-4">
              Computer Science Graduate | Aspiring Software & Data Professional
            </div>
            <p className="text-lg sm:text-xl text-slate-500 max-w-3xl mx-auto mb-12">
              I build practical solutions using Python, Web Technologies, Data Analytics, and Cloud tools.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <Button 
              onClick={() => scrollToSection('projects')} 
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-6 text-lg"
            >
              View Projects
            </Button>
            <Button 
              variant="outline" 
              className="border-2 border-slate-300 hover:border-blue-500 hover:bg-blue-50 px-8 py-6 text-lg"
            >
              <Download className="mr-2 h-5 w-5" />
              Download Resume
            </Button>
          </div>

          <div className="flex items-center justify-center gap-6">
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-slate-600 hover:text-blue-600 transition-colors"
            >
              <Linkedin className="h-7 w-7" />
            </a>
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-slate-600 hover:text-slate-900 transition-colors"
            >
              <Github className="h-7 w-7" />
            </a>
            <a 
              href="mailto:priya.sharma@email.com"
              className="text-slate-600 hover:text-purple-600 transition-colors"
            >
              <Mail className="h-7 w-7" />
            </a>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl mb-8 text-center text-slate-900">About Me</h2>
          <Card className="p-8 border-2 border-slate-200 shadow-lg">
            <p className="text-lg text-slate-700 leading-relaxed">
              I'm a recent Computer Science graduate with a passion for solving real-world problems through code and data. 
              During my academic journey, I've worked on hands-on projects ranging from machine learning recommendation systems 
              to building automated DevOps pipelines. I believe in learning by doing—whether it's experimenting with new frameworks, 
              debugging complex issues, or collaborating on team projects. I'm eager to contribute to a team where I can grow, 
              learn from experienced engineers, and make a meaningful impact. My goal is to build products that are not just 
              functional but also user-friendly and scalable.
            </p>
          </Card>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl mb-12 text-center text-slate-900">Skills Overview</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Programming */}
            <Card className="p-6 border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-white shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-blue-600 rounded-lg">
                  <Code2 className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl text-slate-900">Programming</h3>
              </div>
              <div className="space-y-4">
                {skills.programming.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="text-slate-700">{skill.name}</span>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-700 border-blue-200">
                        {skill.category}
                      </Badge>
                    </div>
                    <Progress value={skill.level} className="h-2" />
                  </div>
                ))}
              </div>
            </Card>

            {/* Web Technologies */}
            <Card className="p-6 border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-white shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-purple-600 rounded-lg">
                  <Code2 className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl text-slate-900">Web Technologies</h3>
              </div>
              <div className="space-y-4">
                {skills.web.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="text-slate-700">{skill.name}</span>
                      <Badge variant="secondary" className="bg-purple-100 text-purple-700 border-purple-200">
                        {skill.category}
                      </Badge>
                    </div>
                    <Progress value={skill.level} className="h-2" />
                  </div>
                ))}
              </div>
            </Card>

            {/* Data & Analytics */}
            <Card className="p-6 border-2 border-teal-200 bg-gradient-to-br from-teal-50 to-white shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-teal-600 rounded-lg">
                  <Database className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl text-slate-900">Data & Analytics</h3>
              </div>
              <div className="space-y-4">
                {skills.data.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="text-slate-700">{skill.name}</span>
                      <Badge variant="secondary" className="bg-teal-100 text-teal-700 border-teal-200">
                        {skill.category}
                      </Badge>
                    </div>
                    <Progress value={skill.level} className="h-2" />
                  </div>
                ))}
              </div>
            </Card>

            {/* DevOps & Cloud */}
            <Card className="p-6 border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-white shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-blue-600 rounded-lg">
                  <Cloud className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl text-slate-900">DevOps & Cloud</h3>
              </div>
              <div className="space-y-4">
                {skills.devops.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="text-slate-700">{skill.name}</span>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-700 border-blue-200">
                        {skill.category}
                      </Badge>
                    </div>
                    <Progress value={skill.level} className="h-2" />
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl mb-4 text-center text-slate-900">Featured Projects</h2>
          <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
            Hands-on projects that demonstrate my technical skills and problem-solving approach
          </p>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="overflow-hidden border-2 border-slate-200 hover:border-blue-400 transition-all hover:shadow-xl group">
                <div className="h-48 overflow-hidden bg-slate-100">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl mb-3 text-slate-900">{project.title}</h3>
                  <p className="text-slate-600 mb-4 text-sm leading-relaxed">{project.problem}</p>
                  
                  <div className="mb-4">
                    <div className="text-xs text-slate-500 mb-2">Tech Stack:</div>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, i) => (
                        <Badge key={i} variant="outline" className="text-xs border-blue-300 text-blue-700">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="border-t border-slate-200 pt-4">
                    <div className="text-xs text-slate-500 mb-2">Outcome & Learning:</div>
                    <p className="text-sm text-slate-700 leading-relaxed">{project.outcome}</p>
                  </div>
                  
                  <Button variant="ghost" className="w-full mt-4 text-blue-600 hover:text-blue-700 hover:bg-blue-50">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    View Details
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Award className="h-8 w-8 text-purple-600" />
            <h2 className="text-3xl sm:text-4xl text-center text-slate-900">Certifications & Learning</h2>
          </div>
          <p className="text-center text-slate-600 mb-12">
            Committed to continuous learning and professional development
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <Card key={index} className="p-6 border-2 border-purple-200 bg-white hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-purple-100 rounded-lg flex-shrink-0">
                    <CheckCircle2 className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="text-slate-900 mb-1">{cert.name}</h4>
                    <div className="text-sm text-slate-600">{cert.provider}</div>
                    <div className="text-xs text-slate-500 mt-1">{cert.year}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-12">
            <GraduationCap className="h-8 w-8 text-blue-600" />
            <h2 className="text-3xl sm:text-4xl text-center text-slate-900">Education</h2>
          </div>
          
          <Card className="p-8 border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-white shadow-lg">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div>
                <h3 className="text-2xl text-slate-900 mb-2">Bachelor of Technology in Computer Science Engineering</h3>
                <div className="text-lg text-blue-600 mb-2">Gokaraju Lailavathi Engineering College</div>
                <div className="text-slate-600">2021 - 2025</div>
              </div>
              <div className="flex-shrink-0">
                <div className="inline-block px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg">
                  <div className="text-sm mb-1">CGPA</div>
                  <div className="text-3xl">7.10</div>
                </div>
              </div>
            </div>
            
            <div className="mt-6 pt-6 border-t border-slate-200">
              <h4 className="text-slate-900 mb-3">Relevant Coursework:</h4>
              <div className="flex flex-wrap gap-2">
                {['Data Structures', 'Algorithms', 'Database Management', 'Web Technologies', 'Machine Learning', 'Cloud Computing', 'Software Engineering'].map((course) => (
                  <Badge key={course} variant="secondary" className="bg-blue-100 text-blue-700 border-blue-200">
                    {course}
                  </Badge>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-slate-100">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Briefcase className="h-8 w-8 text-teal-600" />
            <h2 className="text-3xl sm:text-4xl text-center text-slate-900">Let's Connect</h2>
          </div>
          <p className="text-center text-slate-600 mb-12">
            Open to Software Engineer, Data Analyst, and Business Analyst opportunities
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <Card className="p-6 border-2 border-teal-200 bg-white text-center hover:shadow-lg transition-shadow">
              <Mail className="h-10 w-10 text-teal-600 mx-auto mb-3" />
              <h4 className="text-slate-900 mb-2">Email</h4>
              <a href="mailto:lakshmiprasannak1611@gmail.com" className="text-blue-600 hover:underline">lakshmiprasannak1611@gmail.com</a>
            </Card>
            
            <Card className="p-6 border-2 border-blue-200 bg-white text-center hover:shadow-lg transition-shadow">
              <Linkedin className="h-10 w-10 text-blue-600 mx-auto mb-3" />
              <h4 className="text-slate-900 mb-2">LinkedIn</h4>
              <a href="https://www.linkedin.com/in/lakshmi-prasanna-6098a8232" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">www.linkedin.com/in/lakshmi-prasanna-6098a8232</a>
            </Card>
            
            <Card className="p-6 border-2 border-slate-300 bg-white text-center hover:shadow-lg transition-shadow">
              <Github className="h-10 w-10 text-slate-900 mx-auto mb-3" />
              <h4 className="text-slate-900 mb-2">GitHub</h4>
              <a href="https://github.com/lakshmiprasannak16" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://github.com/lakshmiprasannak16</a>
            </Card>
            
            <Card className="p-6 border-2 border-purple-200 bg-white text-center hover:shadow-lg transition-shadow">
              <Download className="h-10 w-10 text-purple-600 mx-auto mb-3" />
              <h4 className="text-slate-900 mb-2">Resume</h4>
              <button className="text-blue-600 hover:underline">
                Download PDF
              </button>
            </Card>
          </div>

          <Card className="p-8 border-2 border-slate-200 bg-white shadow-lg">
            <h3 className="text-2xl text-slate-900 mb-6 text-center">Send a Message</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-slate-700 mb-2">Name</label>
                <Input 
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Your name"
                  className="border-slate-300"
                />
              </div>
              
              <div>
                <label className="block text-slate-700 mb-2">Email</label>
                <Input 
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="your.email@example.com"
                  className="border-slate-300"
                />
              </div>
              
              <div>
                <label className="block text-slate-700 mb-2">Message</label>
                <Textarea 
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  placeholder="Tell me about the opportunity..."
                  rows={5}
                  className="border-slate-300"
                />
              </div>
              
              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-6 text-lg"
              >
                Send Message
              </Button>
            </form>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-slate-900 text-white text-center">
        <p className="text-slate-400">
          © 2026 Kanichetti Lakshmi Prasanna. Built with React & Tailwind CSS
        </p>
      </footer>
    </div>
  );
}