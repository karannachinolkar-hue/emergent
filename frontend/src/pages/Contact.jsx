import React, { useState } from 'react';
import { portfolioData } from '../mock/portfolioData';
import { Mail, Phone, MapPin, Linkedin, Instagram, Send } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { useToast } from '../hooks/use-toast';

const Contact = () => {
  const { personalInfo, social } = portfolioData;
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Message sent!",
        description: "Thank you for reaching out. I'll get back to you soon.",
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsSubmitting(false);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: personalInfo.email,
      link: `mailto:${personalInfo.email}`
    },
    {
      icon: Phone,
      label: 'Phone',
      value: personalInfo.phone,
      link: `tel:${personalInfo.phone}`
    },
    {
      icon: MapPin,
      label: 'Location',
      value: personalInfo.location,
      link: null
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-20 bg-gray-50" data-testid="contact-page">
      {/* Hero Section */}
      <section className="px-6 py-20 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto">
          <Badge variant="outline" className="mb-6 border-slate-800 text-slate-800" data-testid="contact-badge">
            Contact
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight text-slate-900" data-testid="contact-title">
            Let's Work Together
          </h1>
          <p className="text-xl text-slate-600 font-light max-w-3xl" data-testid="contact-description">
            Have a project in mind or just want to chat? I'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="px-6 py-16">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-2xl font-bold mb-6 text-slate-900" data-testid="get-in-touch-title">
                Get in Touch
              </h2>
              <p className="text-slate-600 mb-8 font-light leading-relaxed">
                Feel free to reach out through any of the channels below. I typically respond within 24-48 hours.
              </p>

              <div className="space-y-4 mb-8">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  return (
                    <Card key={index} className="border-slate-200" data-testid={`contact-info-${index}`}>
                      <CardContent className="p-4 flex items-center gap-4">
                        <div className="p-3 bg-slate-900 rounded-lg">
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <div className="text-sm text-slate-500 mb-1">{info.label}</div>
                          {info.link ? (
                            <a 
                              href={info.link} 
                              className="font-medium text-slate-900 hover:text-slate-600 transition-colors"
                              data-testid={`contact-link-${index}`}
                            >
                              {info.value}
                            </a>
                          ) : (
                            <div className="font-medium text-slate-900">{info.value}</div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              {/* Social Links */}
              <div>
                <h3 className="text-lg font-bold mb-4 text-slate-900">Connect on Social</h3>
                <div className="flex gap-3">
                  <a
                    href={social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-slate-900 hover:bg-slate-800 text-white rounded-lg transition-colors"
                    data-testid="social-linkedin"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a
                    href={social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-slate-900 hover:bg-slate-800 text-white rounded-lg transition-colors"
                    data-testid="social-instagram"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <Card className="border-slate-200 shadow-sm">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold mb-6 text-slate-900" data-testid="send-message-title">
                    Send a Message
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                        Name *
                      </label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className="border-slate-300"
                        data-testid="contact-form-name"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                        Email *
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className="border-slate-300"
                        data-testid="contact-form-email"
                      />
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-2">
                        Subject *
                      </label>
                      <Input
                        id="subject"
                        name="subject"
                        type="text"
                        required
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Project inquiry"
                        className="border-slate-300"
                        data-testid="contact-form-subject"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">
                        Message *
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        required
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell me about your project..."
                        rows={5}
                        className="border-slate-300 resize-none"
                        data-testid="contact-form-message"
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-slate-900 hover:bg-slate-800 text-white"
                      data-testid="contact-form-submit"
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                      <Send className="ml-2 w-4 h-4" />
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Availability Banner */}
      <section className="px-6 py-16 bg-slate-900 text-white">
        <div className="max-w-5xl mx-auto text-center">
          <Badge variant="outline" className="mb-4 border-white/30 text-white" data-testid="availability-badge">
            Current Status
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="availability-status">
            {personalInfo.availability}
          </h2>
          <p className="text-slate-300 font-light">
            Looking forward to collaborating on exciting projects
          </p>
        </div>
      </section>
    </div>
  );
};

export default Contact;