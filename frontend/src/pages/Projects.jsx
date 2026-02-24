import React, { useState } from 'react';
import { portfolioData } from '../mock/portfolioData';
import { ExternalLink } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';

const Projects = () => {
  const { projects } = portfolioData;
  const [filter, setFilter] = useState('all');

  const categories = ['all', ...new Set(projects.map(p => p.category))];
  
  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <div className="min-h-screen pt-24 pb-20 bg-gray-50" data-testid="projects-page">
      {/* Hero Section */}
      <section className="px-6 py-20 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto">
          <Badge variant="outline" className="mb-6 border-slate-800 text-slate-800" data-testid="projects-badge">
            Portfolio
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight text-slate-900" data-testid="projects-title">
            My Work
          </h1>
          <p className="text-xl text-slate-600 font-light max-w-3xl" data-testid="projects-description">
            A collection of projects showcasing my approach to design, problem-solving, and user experience.
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="px-6 py-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap gap-3" data-testid="filter-buttons">
            {categories.map((category) => (
              <Button
                key={category}
                variant={filter === category ? 'default' : 'outline'}
                onClick={() => setFilter(category)}
                className={`${
                  filter === category
                    ? 'bg-slate-900 text-white hover:bg-slate-800'
                    : 'border-slate-300 text-slate-700 hover:bg-slate-100'
                }`}
                data-testid={`filter-${category}`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="px-6 py-12 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="projects-grid">
            {filteredProjects.map((project) => (
              <Card 
                key={project.id} 
                className="group overflow-hidden border-slate-200 hover:shadow-xl transition-all duration-300"
                data-testid={`project-card-${project.id}`}
              >
                <div className="aspect-video overflow-hidden bg-slate-100 relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {project.featured && (
                    <Badge className="absolute top-4 right-4 bg-slate-900 text-white border-0">
                      Featured
                    </Badge>
                  )}
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <Badge variant="outline" className="text-xs border-slate-300">
                      {project.category}
                    </Badge>
                    <span className="text-xs text-slate-500">{project.year}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-slate-900 group-hover:text-slate-700 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-600 text-sm mb-4 font-light leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, idx) => (
                      <span 
                        key={idx} 
                        className="text-xs px-2 py-1 bg-slate-100 text-slate-700 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a 
                    href={project.link} 
                    className="inline-flex items-center gap-2 text-sm font-medium text-slate-900 hover:text-slate-600 transition-colors"
                    data-testid={`project-link-${project.id}`}
                  >
                    View Project
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20" data-testid="no-projects-message">
              <p className="text-slate-600 text-lg">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Projects;