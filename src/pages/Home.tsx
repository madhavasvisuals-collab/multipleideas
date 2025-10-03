import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, BookOpen, Wrench, AlertTriangle, ArrowRight, Star, Award, TrendingUp } from 'lucide-react';

const sections = [
  {
    title: 'Professional Coaching',
    description: 'Educational resources and insights for CA, CFA, CS, FRM, CPA and other professional certifications.',
    icon: Users,
    href: '/coaching',
    color: 'section-coaching',
    features: ['Expert Profiles', 'Course Information', 'Success Stories', 'Demo Content'],
    stats: { label: 'Resources Available', value: '95+' }
  },
  {
    title: 'Books & Publishing',
    description: 'Comprehensive book catalog, publishing insights, and educational content reviews.',
    icon: BookOpen,
    href: '/books',
    color: 'section-books',
    features: ['Book Catalog', 'Publishing Info', 'Content Reviews', 'Author Profiles'],
    stats: { label: 'Books Reviewed', value: '500+' }
  },
  {
    title: 'Upskill Workshops',
    description: 'Workshop information, photo galleries, and educational training insights.',
    icon: Wrench,
    href: '/upskill',
    color: 'section-upskill',
    features: ['Workshop Info', 'Photo Gallery', 'Instructor Profiles', 'Learning Resources'],
    stats: { label: 'Workshops Documented', value: '200+' }
  },
  {
    title: 'Harsh Truth',
    description: 'Documented corrections and honest reviews of published educational materials with evidence.',
    icon: AlertTriangle,
    href: '/harsh-truth',
    color: 'section-harsh-truth',
    features: ['Book Corrections', 'Evidence Based', 'Expert Reviews', 'Transparency'],
    stats: { label: 'Corrections Published', value: '150+' }
  },
];

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'CFA Level 3 Candidate',
    content: 'The coaching quality is exceptional. Passed Level 2 on first attempt!',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    role: 'Published Author',
    content: 'Their proofreading service transformed my manuscript completely.',
    rating: 5,
  },
  {
    name: 'Dr. Emily Davis',
    role: 'Workshop Attendee',
    content: 'Upskill workshops are incredibly practical and well-organized.',
    rating: 5,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-padding bg-gradient-hero text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-overlay" />
        <div className="container-premium relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6 bg-secondary/20 text-secondary border-secondary/30">
              Premium Educational Platform
            </Badge>
            
            <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in">
              Excellence in Education,
              <span className="text-secondary block">Transparency in Truth</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto animate-slide-up">
              Professional coaching, book publishing, upskilling workshops, and honest educational content reviews. 
              Your journey to excellence starts here.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-scale-in">
              <Button size="lg" className="btn-secondary-premium text-lg px-8 py-6" asChild>
                <Link to="/coaching">
                  Explore Coaching
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="btn-outline-premium text-lg px-8 py-6 border-white text-white hover:bg-white hover:text-primary" asChild>
                <Link to="/books">
                  Browse Resources
                </Link>
              </Button>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-16 border-t border-white/20">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-secondary mb-2">10K+</div>
                <div className="text-white/80">Students Trained</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-secondary mb-2">95%</div>
                <div className="text-white/80">Success Rate</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-secondary mb-2">500+</div>
                <div className="text-white/80">Books Published</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-secondary mb-2">50+</div>
                <div className="text-white/80">Expert Teachers</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sections Overview */}
      <section className="section-padding bg-gradient-subtle">
        <div className="container-premium">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-5xl font-bold mb-6 text-gradient-primary">
              Four Pillars of Excellence
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive educational services designed to elevate your learning experience and professional growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {sections.map((section, index) => {
              const Icon = section.icon;
              return (
                <Card key={section.title} className={`card-premium ${section.color} group cursor-pointer`}>
                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-between mb-4">
                      <div className="h-12 w-12 bg-gradient-primary rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-primary">{section.stats.value}</div>
                        <div className="text-sm text-muted-foreground">{section.stats.label}</div>
                      </div>
                    </div>
                    <CardTitle className="text-2xl font-heading group-hover:text-primary transition-colors">
                      {section.title}
                    </CardTitle>
                    <CardDescription className="text-base">
                      {section.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {section.features.map((feature) => (
                        <Badge key={feature} variant="secondary" className="bg-primary/10 text-primary">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                    <Link to={section.href}>
                      <Button className="w-full btn-premium group-hover:shadow-glow">
                        Explore {section.title}
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding">
        <div className="container-premium">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-5xl font-bold mb-6">
              What Our Students Say
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Real success stories from students who achieved their goals with our platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="card-premium text-center">
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-secondary text-secondary" />
                    ))}
                  </div>
                  <blockquote className="text-lg mb-6 italic">
                    "{testimonial.content}"
                  </blockquote>
                  <div>
                    <div className="font-semibold text-primary">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-primary text-white">
        <div className="container-premium text-center">
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-6">
            Explore Our Educational Resources
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Discover comprehensive educational content, expert insights, and transparent reviews to enhance your learning journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="btn-secondary-premium text-lg px-8 py-6" asChild>
              <Link to="/upskill">
                <Award className="mr-2 h-5 w-5" />
                View Workshops
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="btn-outline-premium text-lg px-8 py-6 border-white text-white hover:bg-white hover:text-primary" asChild>
              <Link to="/harsh-truth">
                <TrendingUp className="mr-2 h-5 w-5" />
                Read Reviews
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}