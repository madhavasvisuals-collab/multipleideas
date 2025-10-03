import { Link } from 'react-router-dom';
import { BookOpen, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const footerSections = [
  {
    title: 'Sections',
    links: [
      { name: 'Professional Coaching', href: '/coaching' },
      { name: 'Books & Publishing', href: '/books' },
      { name: 'Upskill Workshops', href: '/upskill' },
      { name: 'Harsh Truth', href: '/harsh-truth' },
    ],
  },
  {
    title: 'Services',
    links: [
      { name: 'CA Coaching', href: '/coaching/ca' },
      { name: 'CFA Preparation', href: '/coaching/cfa' },
      { name: 'Book Proofreading', href: '/books/proofreading' },
      { name: 'Workshop Gallery', href: '/upskill/gallery' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { name: 'Teacher Profiles', href: '/teachers' },
      { name: 'Success Stories', href: '/success-stories' },
      { name: 'Course Demos', href: '/demos' },
      { name: 'Book Corrections', href: '/harsh-truth' },
    ],
  },
  {
    title: 'Company',
    links: [
      { name: 'About Us', href: '/about' },
      { name: 'Contact', href: '/contact' },
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'Terms of Service', href: '/terms' },
    ],
  },
];

const socialLinks = [
  { name: 'Facebook', icon: Facebook, href: '#' },
  { name: 'Twitter', icon: Twitter, href: '#' },
  { name: 'LinkedIn', icon: Linkedin, href: '#' },
  { name: 'Instagram', icon: Instagram, href: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-premium">
        {/* Main Footer Content */}
        <div className="py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-12">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <Link to="/" className="flex items-center space-x-2 mb-6">
                <div className="h-10 w-10 bg-secondary rounded-lg flex items-center justify-center">
                  <BookOpen className="h-6 w-6 text-primary" />
                </div>
                <span className="font-heading font-bold text-2xl text-secondary">
                  EduPlatform
                </span>
              </Link>
              
              <p className="text-primary-foreground/80 mb-6 max-w-md">
                Premium educational platform offering professional coaching, book publishing services, 
                upskilling workshops, and honest book reviews. Excellence in education, transparency in truth.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-sm">
                  <Mail className="h-4 w-4 text-secondary" />
                  <span>contact@eduplatform.com</span>
                </div>
                <div className="flex items-center space-x-3 text-sm">
                  <Phone className="h-4 w-4 text-secondary" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-3 text-sm">
                  <MapPin className="h-4 w-4 text-secondary" />
                  <span>New York, NY 10001</span>
                </div>
              </div>
            </div>

            {/* Footer Links */}
            {footerSections.map((section) => (
              <div key={section.title}>
                <h3 className="font-heading font-semibold text-lg mb-4 text-secondary">
                  {section.title}
                </h3>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        to={link.href}
                        className="text-primary-foreground/80 hover:text-secondary transition-colors text-sm"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-primary-foreground/20 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <p className="text-primary-foreground/60 text-sm">
              © 2024 EduPlatform. All rights reserved.
            </p>

            {/* Social Links */}
            <div className="flex items-center space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    className="text-primary-foreground/60 hover:text-secondary transition-colors"
                    aria-label={social.name}
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>

            {/* Additional Links */}
            <div className="flex items-center space-x-6 text-sm">
              <Link to="/privacy" className="text-primary-foreground/60 hover:text-secondary transition-colors">
                Privacy
              </Link>
              <Link to="/terms" className="text-primary-foreground/60 hover:text-secondary transition-colors">
                Terms
              </Link>
              <Link to="/cookies" className="text-primary-foreground/60 hover:text-secondary transition-colors">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}