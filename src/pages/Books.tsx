import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  BookOpen, 
  Star, 
  Download, 
  Eye, 
  Edit3, 
  FileText, 
  Search,
  Filter,
  Calendar,
  User,
  CheckCircle,
  AlertCircle,
  Clock,
  Award,
  Pen
} from 'lucide-react';

const books = [
  {
    id: 1,
    title: 'Advanced Financial Accounting',
    subtitle: 'Comprehensive Guide for CA Students',
    authors: ['Dr. Priya Sharma', 'Prof. Rajesh Kumar'],
    edition: '5th Edition',
    isbn: '978-0-123456-78-9',
    category: 'Academic',
    subject: 'Accounting',
    level: 'Advanced',
    pages: 850,
    publishYear: 2024,
    rating: 4.8,
    reviews: 156,
    price: 899,
    coverImage: '/src/assets/book-cover-1.jpg',
    description: 'Comprehensive guide covering advanced accounting principles, standards, and practical applications for CA students.',
    features: ['Updated Standards', 'Practice Questions', 'Case Studies', 'Online Resources'],
    samplePages: true,
    corrections: 3,
    status: 'Published'
  },
  {
    id: 2,
    title: 'Investment Banking Fundamentals',
    subtitle: 'From Theory to Practice',
    authors: ['Michael Johnson', 'Sarah Chen'],
    edition: '3rd Edition',
    isbn: '978-0-987654-32-1',
    category: 'Professional',
    subject: 'Finance',
    level: 'Intermediate',
    pages: 650,
    publishYear: 2023,
    rating: 4.7,
    reviews: 89,
    price: 1299,
    coverImage: '/src/assets/book-cover-2.jpg',
    description: 'Essential guide to investment banking covering valuation, M&A, and capital markets.',
    features: ['Real Case Studies', 'Excel Models', 'Industry Insights', 'Career Guidance'],
    samplePages: true,
    corrections: 1,
    status: 'Published'
  },
  {
    id: 3,
    title: 'Risk Management in Banking',
    subtitle: 'Modern Approaches and Techniques',
    authors: ['Dr. Emily Davis'],
    edition: '2nd Edition',
    isbn: '978-0-456789-12-3',
    category: 'Professional',
    subject: 'Risk Management',
    level: 'Advanced',
    pages: 720,
    publishYear: 2024,
    rating: 4.9,
    reviews: 67,
    price: 1199,
    coverImage: '/src/assets/book-cover-3.jpg',
    description: 'Comprehensive coverage of modern risk management techniques in banking and finance.',
    features: ['Regulatory Updates', 'Practical Tools', 'Case Studies', 'Assessment Framework'],
    samplePages: true,
    corrections: 0,
    status: 'In Review'
  }
];

const services = [
  {
    title: 'Book Design & Layout',
    description: 'Information about professional book design with modern typography and layout optimization.',
    icon: Edit3,
    features: ['Cover Design', 'Interior Layout', 'Typography', 'Print Ready'],
    duration: '2-3 weeks'
  },
  {
    title: 'Proofreading & Editing',
    description: 'Insights into comprehensive proofreading and editing processes by expert editors.',
    icon: FileText,
    features: ['Grammar Check', 'Style Editing', 'Fact Verification', 'Citations'],
    duration: '1-2 weeks'
  },
  {
    title: 'Author Services',
    description: 'Complete information about authoring support from concept to publication.',
    icon: Pen,
    features: ['Content Development', 'Research Support', 'Writing Assistance', 'Publishing'],
    duration: '4-8 weeks'
  }
];

const reviews = [
  {
    id: 1,
    bookTitle: 'Advanced Financial Accounting',
    reviewer: 'Prof. Anita Desai',
    reviewerImage: '/api/placeholder/60/60',
    rating: 5,
    date: '2024-01-15',
    title: 'Excellent Resource for CA Students',
    content: 'This book provides comprehensive coverage of advanced accounting topics. The examples are practical and the explanations are clear. Highly recommended for CA Final students.',
    helpful: 23,
    verified: true
  },
  {
    id: 2,
    bookTitle: 'Investment Banking Fundamentals',
    reviewer: 'Dr. Vikram Singh',
    reviewerImage: '/api/placeholder/60/60',
    rating: 4,
    date: '2024-01-10',
    title: 'Good Introduction to Investment Banking',
    content: 'Well-structured book with good case studies. Could use more recent examples, but overall a solid foundation for understanding investment banking.',
    helpful: 18,
    verified: true
  }
];

const proofreadingProjects = [
  {
    id: 1,
    title: 'Corporate Finance Handbook',
    author: 'Dr. Rajesh Mehta',
    status: 'In Progress',
    assignedTo: 'Sarah Johnson',
    deadline: '2024-02-15',
    progress: 65,
    pages: 450,
    completedPages: 292
  },
  {
    id: 2,
    title: 'Taxation Laws Simplified',
    author: 'CA Priya Sharma',
    status: 'Completed',
    assignedTo: 'Michael Chen',
    deadline: '2024-01-30',
    progress: 100,
    pages: 320,
    completedPages: 320
  }
];

export default function Books() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.authors.some(author => author.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || book.category === selectedCategory;
    const matchesSubject = selectedSubject === 'all' || book.subject === selectedSubject;
    const matchesLevel = selectedLevel === 'all' || book.level === selectedLevel;
    
    return matchesSearch && matchesCategory && matchesSubject && matchesLevel;
  });

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-padding section-books">
        <div className="container-premium">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6">
              Books & Publishing
            </Badge>
            
            <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6 text-gradient-primary">
              Professional Book Services
              <span className="block">& Educational Resources</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Comprehensive book catalog, publishing insights, and expert reviews. 
              Explore educational resources and content analysis.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="btn-premium">
                <BookOpen className="mr-2 h-5 w-5" />
                Browse Catalog
              </Button>
              <Button size="lg" variant="outline" className="btn-outline-premium">
                <Edit3 className="mr-2 h-5 w-5" />
                Publishing Info
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding">
        <div className="container-premium">
          <Tabs defaultValue="catalog" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-8">
              <TabsTrigger value="catalog">Book Catalog</TabsTrigger>
              <TabsTrigger value="services">Publishing Services</TabsTrigger>
              <TabsTrigger value="reviews">Reviews</TabsTrigger>
              <TabsTrigger value="proofreading">Proofreading</TabsTrigger>
            </TabsList>

            {/* Book Catalog */}
            <TabsContent value="catalog" className="space-y-8">
              {/* Filters */}
              <div className="flex flex-col lg:flex-row gap-4 items-center p-6 bg-gradient-subtle rounded-lg">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search books or authors..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                
                <div className="flex flex-wrap gap-4">
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="Academic">Academic</SelectItem>
                      <SelectItem value="Professional">Professional</SelectItem>
                      <SelectItem value="Reference">Reference</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Subject" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Subjects</SelectItem>
                      <SelectItem value="Accounting">Accounting</SelectItem>
                      <SelectItem value="Finance">Finance</SelectItem>
                      <SelectItem value="Risk Management">Risk Management</SelectItem>
                      <SelectItem value="Taxation">Taxation</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={selectedLevel} onValueChange={setSelectedLevel}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Levels</SelectItem>
                      <SelectItem value="Beginner">Beginner</SelectItem>
                      <SelectItem value="Intermediate">Intermediate</SelectItem>
                      <SelectItem value="Advanced">Advanced</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Books Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredBooks.map((book) => (
                  <Card key={book.id} className="card-premium group">
                    <div className="aspect-[3/4] relative overflow-hidden rounded-t-lg">
                      <img 
                        src={book.coverImage} 
                        alt={book.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-4 left-4">
                        <Badge variant="secondary" className="bg-primary/90 text-white">
                          {book.category}
                        </Badge>
                      </div>
                      <div className="absolute top-4 right-4">
                        {book.corrections > 0 && (
                          <Badge variant="destructive" className="bg-destructive/90">
                            {book.corrections} corrections
                          </Badge>
                        )}
                      </div>
                    </div>
                    
                    <CardHeader className="pb-4">
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant="outline">{book.subject}</Badge>
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 fill-secondary text-secondary" />
                          <span className="text-sm font-medium">{book.rating}</span>
                          <span className="text-xs text-muted-foreground">({book.reviews})</span>
                        </div>
                      </div>
                      
                      <CardTitle className="text-lg group-hover:text-primary transition-colors line-clamp-2">
                        {book.title}
                      </CardTitle>
                      <CardDescription className="line-clamp-1">{book.subtitle}</CardDescription>
                      
                      <div className="text-sm text-muted-foreground">
                        by {book.authors.join(', ')}
                      </div>
                    </CardHeader>
                    
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Edition:</span>
                          <div className="font-medium">{book.edition}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Pages:</span>
                          <div className="font-medium">{book.pages}</div>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1">
                        {book.features.slice(0, 3).map((feature) => (
                          <Badge key={feature} variant="outline" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>

                      <div className="pt-4 border-t">
                        <div className="flex items-center justify-between mb-4">
                          <div className="text-lg font-semibold text-primary">
                            {book.edition}
                          </div>
                          <div className="flex items-center space-x-2">
                            {book.samplePages && (
                              <Button variant="ghost" size="sm" className="text-secondary">
                                <Eye className="h-4 w-4 mr-1" />
                                Preview
                              </Button>
                            )}
                          </div>
                        </div>
                        
                        <div className="flex gap-2">
                          <Link to="/book/advanced-financial-accounting">
                            <Button className="flex-1 btn-premium">
                              View Details
                            </Button>
                          </Link>
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Publishing Services */}
            <TabsContent value="services" className="space-y-8">
              <div className="text-center mb-12">
                <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
                  Professional Publishing Services
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  From manuscript to published book, we provide comprehensive publishing services.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {services.map((service, index) => {
                  const Icon = service.icon;
                  return (
                    <Card key={index} className="card-premium text-center">
                      <CardHeader>
                        <div className="h-16 w-16 bg-gradient-primary rounded-xl flex items-center justify-center mx-auto mb-4">
                          <Icon className="h-8 w-8 text-white" />
                        </div>
                        <CardTitle className="text-xl">{service.title}</CardTitle>
                        <CardDescription>{service.description}</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <ul className="space-y-2 text-sm">
                          {service.features.map((feature) => (
                            <li key={feature} className="flex items-center justify-center space-x-2">
                              <CheckCircle className="h-4 w-4 text-success" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                        
                        <div className="pt-4 border-t">
                          <div className="text-lg font-bold text-primary mb-2">Information Available</div>
                          <div className="text-sm text-muted-foreground mb-4">Process: {service.duration}</div>
                          <Button className="w-full btn-premium">
                            Learn More
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </TabsContent>

            {/* Reviews */}
            <TabsContent value="reviews" className="space-y-8">
              <div className="text-center mb-12">
                <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
                  Expert Book Reviews
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Professional reviews from educators and industry experts.
                </p>
              </div>

              <div className="space-y-6">
                {reviews.map((review) => (
                  <Card key={review.id} className="card-premium">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={review.reviewerImage} />
                          <AvatarFallback>{review.reviewer.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <h3 className="font-bold">{review.reviewer}</h3>
                              {review.verified && (
                                <div className="flex items-center space-x-1 text-sm text-success">
                                  <CheckCircle className="h-4 w-4" />
                                  <span>Verified Reviewer</span>
                                </div>
                              )}
                            </div>
                            <div className="text-right">
                              <div className="flex items-center space-x-1 mb-1">
                                {[...Array(review.rating)].map((_, i) => (
                                  <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />
                                ))}
                              </div>
                              <div className="text-sm text-muted-foreground">
                                {new Date(review.date).toLocaleDateString()}
                              </div>
                            </div>
                          </div>
                          
                          <div className="mb-2">
                            <Badge variant="outline" className="text-xs mb-2">
                              {review.bookTitle}
                            </Badge>
                            <h4 className="font-semibold">{review.title}</h4>
                          </div>
                          
                          <p className="text-muted-foreground mb-4">{review.content}</p>
                          
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <button className="flex items-center space-x-1 hover:text-primary">
                              <span>👍</span>
                              <span>Helpful ({review.helpful})</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Proofreading Dashboard */}
            <TabsContent value="proofreading" className="space-y-8">
              <div className="text-center mb-12">
                <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
                  Proofreading Dashboard
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Track proofreading projects and manage editorial workflow.
                </p>
              </div>

              <div className="space-y-6">
                {proofreadingProjects.map((project) => (
                  <Card key={project.id} className="card-premium">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="font-bold text-lg">{project.title}</h3>
                          <p className="text-muted-foreground">by {project.author}</p>
                        </div>
                        <Badge 
                          variant={project.status === 'Completed' ? 'default' : 'secondary'}
                          className={project.status === 'Completed' ? 'bg-success' : ''}
                        >
                          {project.status}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                        <div>
                          <div className="text-sm text-muted-foreground">Assigned To</div>
                          <div className="font-medium">{project.assignedTo}</div>
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground">Deadline</div>
                          <div className="font-medium">{new Date(project.deadline).toLocaleDateString()}</div>
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground">Progress</div>
                          <div className="font-medium">{project.progress}%</div>
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground">Pages</div>
                          <div className="font-medium">{project.completedPages}/{project.pages}</div>
                        </div>
                      </div>
                      
                      <div className="w-full bg-muted rounded-full h-2 mb-4">
                        <div 
                          className="bg-gradient-primary h-2 rounded-full transition-all duration-300"
                          style={{ width: `${project.progress}%` }}
                        />
                      </div>
                      
                      <div className="flex justify-end space-x-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </Button>
                        {project.status !== 'Completed' && (
                          <Button size="sm" className="btn-premium">
                            <Edit3 className="h-4 w-4 mr-2" />
                            Continue Editing
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
}