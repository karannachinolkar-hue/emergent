import React from 'react';
import { Link } from 'react-router-dom';
import { portfolioData } from '../mock/portfolioData';
import { ArrowRight, Briefcase, Users, Award } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

const Home = () => {
  const { personalInfo, projects, skills } = portfolioData;
  const featuredProjects = projects.filter(p => p.featured).slice(0, 3);

  return (
    <div className="min-h-screen" data-testid="home-page">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 bg-gradient-to-br from-slate-50 to-white">
        <div className="max-w-5xl mx-auto text-center">
          <Badge variant="outline" className="mb-6 border-slate-800 text-slate-800" data-testid="hero-badge">
            {personalInfo.title}
          </Badge>
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight text-slate-900" data-testid="hero-title">
            {personalInfo.name.split(' ')[0]}<br />
            <span className="text-slate-600">{personalInfo.name.split(' ')[1]}</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-600 mb-12 max-w-3xl mx-auto font-light" data-testid="hero-tagline">
            {personalInfo.tagline}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/projects">
              <Button size="lg" className="bg-slate-900 hover:bg-slate-800 text-lg px-8" data-testid="view-work-button">
                View My Work
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white text-lg px-8" data-testid="get-in-touch-button">
                Get in Touch
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6 bg-slate-900 text-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div data-testid="stat-experience">
              <div className="flex justify-center mb-4">
                <Briefcase className="w-10 h-10" />
              </div>
              <div className="text-4xl font-bold mb-2">{personalInfo.stats.yearsExperience}+</div>
              <div className="text-slate-400 font-light">Years Experience</div>
            </div>
            <div data-testid="stat-projects">
              <div className="flex justify-center mb-4">
                <Award className="w-10 h-10" />
              </div>
              <div className="text-4xl font-bold mb-2">{personalInfo.stats.projectsCompleted}+</div>
              <div className="text-slate-400 font-light">Projects Completed</div>
            </div>
            <div data-testid="stat-clients">
              <div className="flex justify-center mb-4">
                <Users className="w-10 h-10" />
              </div>
              <div className="text-4xl font-bold mb-2">{personalInfo.stats.happyClients}+</div>
              <div className="text-slate-400 font-light">Happy Clients</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div>
              <Badge variant="outline" className="mb-4 border-slate-800 text-slate-800">
                Portfolio
              </Badge>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900" data-testid="featured-projects-title">
                Featured Work
              </h2>
            </div>
            <Link to="/projects">
              <Button variant="ghost" className="hidden md:flex items-center gap-2" data-testid="view-all-projects-button">
                View All
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredProjects.map((project) => (
              <Card key={project.id} className="group overflow-hidden border-slate-200 hover:shadow-lg transition-all duration-300" data-testid={`project-card-${project.id}`}>
                <div className="aspect-video overflow-hidden bg-slate-100">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <Badge variant="outline" className="mb-3 text-xs border-slate-300">
                    {project.category}
                  </Badge>
                  <h3 className="text-xl font-bold mb-2 text-slate-900">{project.title}</h3>
                  <p className="text-slate-600 text-sm mb-4 font-light line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, idx) => (
                      <span key={idx} className="text-xs px-2 py-1 bg-slate-100 text-slate-700 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link to="/projects">
              <Button className="bg-slate-900 hover:bg-slate-800" data-testid="mobile-view-all-projects-button">
                View All Projects
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Skills Preview */}
      <section className="py-20 px-6 bg-slate-50">
        <div className="max-w-5xl mx-auto text-center">
          <Badge variant="outline" className="mb-4 border-slate-800 text-slate-800">
            Expertise
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-slate-900" data-testid="skills-section-title">
            Skills & Tools
          </h2>
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {skills.slice(0, 9).map((skill, index) => (
              <Badge
                key={index}
                variant="outline"
                className="px-4 py-2 text-sm border-slate-300 bg-white hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all cursor-default"
                data-testid={`skill-badge-${index}`}
              >
                {skill}
              </Badge>
            ))}
          </div>
          <Link to="/about">
            <Button variant="ghost" className="text-slate-900" data-testid="learn-more-button">
              Learn More About Me
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="cta-title">
            Let's Create Something Amazing
          </h2>
          <p className="text-xl text-slate-300 mb-8 font-light" data-testid="cta-description">
            {personalInfo.availability}
          </p>
          <Link to="/contact">
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-slate-900 text-lg px-8" data-testid="cta-contact-button">
              Start a Project
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;