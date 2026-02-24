import React from 'react';
import { portfolioData } from '../mock/portfolioData';
import { Award, Lightbulb, Users } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

const About = () => {
  const { personalInfo, skills } = portfolioData;

  const highlights = [
    {
      icon: Award,
      title: 'Product Design Education',
      description: 'Finished Master\'s in Product Design and completed Bachelor\'s in Design from Presidency University Bangalore'
    },
    {
      icon: Lightbulb,
      title: 'Sustainability & Innovation',
      description: 'Creating user-centric solutions that blend beauty, functionality, and sustainability'
    },
    {
      icon: Users,
      title: 'Industry Collaborations',
      description: 'Experience with top brands including FLOS, Dior, Chicco Italia, and Artsana Group'
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-20 bg-gray-50" data-testid="about-page">
      {/* Hero Section */}
      <section className="px-6 py-20 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto">
          <Badge variant="outline" className="mb-6 border-slate-800 text-slate-800" data-testid="about-badge">
            About
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold mb-8 leading-tight text-slate-900" data-testid="about-title">
            Designing with purpose,<br />building with passion
          </h1>
        </div>
      </section>

      {/* Bio Section */}
      <section className="px-6 py-16 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-2xl font-bold mb-6 text-slate-900 flex items-center gap-3" data-testid="journey-title">
                <div className="h-px w-12 bg-slate-900" />
                My Journey
              </h2>
              <div className="space-y-4 text-slate-700 font-light leading-relaxed" data-testid="bio-content">
                <p>{personalInfo.bio}</p>
                <p>
                  Based in {personalInfo.location}, I bring over {personalInfo.stats.yearsExperience} years of experience in product design, combining technical expertise with creative problem-solving.
                </p>
              </div>
            </div>
            
            <div className="space-y-6">
              {highlights.map((highlight, index) => {
                const Icon = highlight.icon;
                return (
                  <Card key={index} className="border-slate-200 shadow-sm hover:shadow-md transition-all duration-300" data-testid={`highlight-card-${index}`}>
                    <CardContent className="p-6 flex gap-4">
                      <div className="p-3 bg-slate-900 rounded-lg">
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold mb-1 text-slate-900">{highlight.title}</h3>
                        <p className="text-sm text-slate-600 font-light">{highlight.description}</p>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="px-6 py-16 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold mb-8 text-slate-900 flex items-center gap-3" data-testid="skills-title">
            <div className="h-px w-12 bg-slate-900" />
            Skills & Expertise
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4" data-testid="skills-grid">
            {skills.map((skill, index) => (
              <Badge
                key={index}
                variant="outline"
                className="px-4 py-3 text-sm font-medium border-slate-300 bg-white hover:bg-slate-100 hover:border-slate-900 transition-all cursor-default"
                data-testid={`skill-${index}`}
              >
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Availability Section */}
      <section className="px-6 py-20 bg-slate-900">
        <div className="max-w-5xl mx-auto text-center">
          <Badge variant="outline" className="mb-6 border-white/30 text-white" data-testid="availability-badge">
            Current Status
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white" data-testid="availability-title">Ready for New Challenges</h2>
          <p className="text-xl text-slate-300 mb-6 font-light" data-testid="availability-text">{personalInfo.availability}</p>
          <p className="text-slate-400 font-light">
            Open to new opportunities and collaborative projects
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;