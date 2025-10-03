import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { 
  Wrench, 
  Calendar, 
  MapPin, 
  Users, 
  Clock, 
  Star, 
  Camera, 
  Video, 
  Award, 
  Search,
  Filter,
  Play,
  Download,
  Share2,
  Heart,
  Eye,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const workshops = [
  {
    id: 1,
    title: 'Advanced Excel for Finance Professionals',
    description: 'Master advanced Excel techniques for financial modeling and analysis.',
    instructor: 'Dr. Priya Sharma',
    instructorImage: '/src/assets/teacher-1.jpg',
    date: '2024-02-15',
    time: '10:00 AM - 4:00 PM',
    duration: '6 hours',
    location: 'Mumbai, India',
    type: 'In-Person',
    level: 'Advanced',
    category: 'Finance',
    maxParticipants: 30,
    currentParticipants: 24,
    rating: 4.9,
    reviews: 45,
    status: 'Upcoming',
    features: ['Hands-on Practice', 'Certificate', 'Course Materials', 'Lunch Included'],
    syllabus: [
      'Advanced Formulas and Functions',
      'Financial Modeling Techniques',
      'Data Analysis and Visualization',
      'Automation with Macros'
    ],
    images: ['/src/assets/workshop-excel.jpg', '/src/assets/workshop-excel.jpg', '/src/assets/workshop-excel.jpg']
  },
  {
    id: 2,
    title: 'Digital Marketing Masterclass',
    description: 'Comprehensive digital marketing strategies for modern businesses.',
    instructor: 'Prof. Michael Johnson',
    instructorImage: '/src/assets/teacher-2.jpg',
    date: '2024-02-20',
    time: '9:00 AM - 5:00 PM',
    duration: '8 hours',
    location: 'Delhi, India',
    type: 'Hybrid',
    level: 'Intermediate',
    category: 'Marketing',
    maxParticipants: 50,
    currentParticipants: 38,
    rating: 4.8,
    reviews: 67,
    status: 'Upcoming',
    features: ['Live Projects', 'Industry Tools', 'Networking', 'Digital Certificate'],
    syllabus: [
      'SEO and Content Marketing',
      'Social Media Strategy',
      'PPC and Analytics',
      'Email Marketing Automation'
    ],
    images: ['/src/assets/workshop-marketing.jpg', '/src/assets/workshop-marketing.jpg']
  },
  {
    id: 3,
    title: 'Leadership and Team Management',
    description: 'Develop essential leadership skills for effective team management.',
    instructor: 'Dr. Sarah Chen',
    instructorImage: '/api/placeholder/100/100',
    date: '2024-01-25',
    time: '10:00 AM - 3:00 PM',
    duration: '5 hours',
    location: 'Bangalore, India',
    type: 'In-Person',
    level: 'Beginner',
    category: 'Management',
    maxParticipants: 25,
    currentParticipants: 25,
    rating: 4.7,
    reviews: 32,
    status: 'Completed',
    features: ['Interactive Sessions', 'Case Studies', 'Group Activities', 'Refreshments'],
    syllabus: [
      'Leadership Fundamentals',
      'Communication Skills',
      'Conflict Resolution',
      'Performance Management'
    ],
    images: ['/src/assets/workshop-leadership.jpg', '/src/assets/workshop-leadership.jpg', '/src/assets/workshop-leadership.jpg', '/src/assets/workshop-leadership.jpg']
  }
];

const galleryItems = [
  {
    id: 1,
    type: 'image',
    src: '/src/assets/workshop-excel.jpg',
    thumbnail: '/src/assets/workshop-excel.jpg',
    title: 'Excel Workshop - Hands-on Session',
    workshop: 'Advanced Excel for Finance',
    date: '2024-01-15',
    likes: 24,
    views: 156
  },
  {
    id: 2,
    type: 'video',
    src: '/src/assets/workshop-marketing.jpg',
    thumbnail: '/src/assets/workshop-marketing.jpg',
    title: 'Digital Marketing Presentation',
    workshop: 'Digital Marketing Masterclass',
    date: '2024-01-10',
    likes: 18,
    views: 89,
    duration: '2:45'
  },
  {
    id: 3,
    type: 'image',
    src: '/src/assets/workshop-leadership.jpg',
    thumbnail: '/src/assets/workshop-leadership.jpg',
    title: 'Leadership Workshop Group Activity',
    workshop: 'Leadership and Team Management',
    date: '2024-01-25',
    likes: 31,
    views: 203
  },
  {
    id: 4,
    type: 'image',
    src: '/src/assets/workshop-excel.jpg',
    thumbnail: '/src/assets/workshop-excel.jpg',
    title: 'Certificate Distribution Ceremony',
    workshop: 'Advanced Excel for Finance',
    date: '2024-01-15',
    likes: 42,
    views: 278
  }
];

const testimonials = [
  {
    id: 1,
    name: 'Rahul Verma',
    image: '/api/placeholder/80/80',
    workshop: 'Advanced Excel for Finance',
    rating: 5,
    content: 'Excellent workshop! The hands-on approach really helped me understand complex Excel functions.',
    date: '2024-01-16'
  },
  {
    id: 2,
    name: 'Sneha Patel',
    image: '/api/placeholder/80/80',
    workshop: 'Digital Marketing Masterclass',
    rating: 5,
    content: 'Comprehensive coverage of digital marketing. The instructor was knowledgeable and engaging.',
    date: '2024-01-12'
  },
  {
    id: 3,
    name: 'Amit Kumar',
    image: '/api/placeholder/80/80',
    workshop: 'Leadership and Team Management',
    rating: 4,
    content: 'Great insights into leadership principles. The group activities were very interactive.',
    date: '2024-01-26'
  }
];

export default function Upskill() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedGalleryFilter, setSelectedGalleryFilter] = useState('all');

  const filteredWorkshops = workshops.filter(workshop => {
    const matchesSearch = workshop.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         workshop.instructor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || workshop.category === selectedCategory;
    const matchesLevel = selectedLevel === 'all' || workshop.level === selectedLevel;
    const matchesType = selectedType === 'all' || workshop.type === selectedType;
    
    return matchesSearch && matchesCategory && matchesLevel && matchesType;
  });

  const filteredGallery = galleryItems.filter(item => {
    if (selectedGalleryFilter === 'all') return true;
    if (selectedGalleryFilter === 'images') return item.type === 'image';
    if (selectedGalleryFilter === 'videos') return item.type === 'video';
    return true;
  });

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-padding section-upskill">
        <div className="container-premium">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6">
              Upskill Workshops
            </Badge>
            
            <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6 text-gradient-primary">
              Hands-on Learning
              <span className="block">Professional Workshops</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Comprehensive workshop information and educational training insights. 
              Explore workshop details, instructor profiles, and participant experiences.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="btn-premium">
                <Calendar className="mr-2 h-5 w-5" />
                View Schedule
              </Button>
              <Button size="lg" variant="outline" className="btn-outline-premium">
                <Camera className="mr-2 h-5 w-5" />
                Workshop Gallery
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding">
        <div className="container-premium">
          <Tabs defaultValue="workshops" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-8">
              <TabsTrigger value="workshops">Workshops</TabsTrigger>
              <TabsTrigger value="schedule">Schedule</TabsTrigger>
              <TabsTrigger value="gallery">Gallery</TabsTrigger>
              <TabsTrigger value="reviews">Reviews</TabsTrigger>
            </TabsList>

            {/* Workshops */}
            <TabsContent value="workshops" className="space-y-8">
              {/* Filters */}
              <div className="flex flex-col lg:flex-row gap-4 items-center p-6 bg-gradient-subtle rounded-lg">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search workshops..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                
                <div className="flex flex-wrap gap-4">
                  <select 
                    value={selectedCategory} 
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="px-3 py-2 border rounded-md bg-background"
                  >
                    <option value="all">All Categories</option>
                    <option value="Finance">Finance</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Management">Management</option>
                    <option value="Technology">Technology</option>
                  </select>

                  <select 
                    value={selectedLevel} 
                    onChange={(e) => setSelectedLevel(e.target.value)}
                    className="px-3 py-2 border rounded-md bg-background"
                  >
                    <option value="all">All Levels</option>
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>

                  <select 
                    value={selectedType} 
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="px-3 py-2 border rounded-md bg-background"
                  >
                    <option value="all">All Types</option>
                    <option value="In-Person">In-Person</option>
                    <option value="Online">Online</option>
                    <option value="Hybrid">Hybrid</option>
                  </select>
                </div>
              </div>

              {/* Workshops Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {filteredWorkshops.map((workshop) => (
                  <Card key={workshop.id} className="card-premium group">
                    <div className="aspect-video relative overflow-hidden rounded-t-lg">
                      <img 
                        src={workshop.images[0]} 
                        alt={workshop.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-4 left-4 flex gap-2">
                        <Badge variant="secondary" className="bg-primary/90 text-white">
                          {workshop.category}
                        </Badge>
                        <Badge 
                          variant={workshop.status === 'Upcoming' ? 'default' : workshop.status === 'Completed' ? 'secondary' : 'destructive'}
                          className={workshop.status === 'Upcoming' ? 'bg-success' : ''}
                        >
                          {workshop.status}
                        </Badge>
                      </div>
                      <div className="absolute top-4 right-4">
                        <Badge variant="outline" className="bg-background/90">
                          {workshop.type}
                        </Badge>
                      </div>
                    </div>
                    
                    <CardHeader className="pb-4">
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant="outline">{workshop.level}</Badge>
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 fill-secondary text-secondary" />
                          <span className="text-sm font-medium">{workshop.rating}</span>
                          <span className="text-xs text-muted-foreground">({workshop.reviews})</span>
                        </div>
                      </div>
                      
                      <CardTitle className="text-xl group-hover:text-primary transition-colors">
                        {workshop.title}
                      </CardTitle>
                      <CardDescription>{workshop.description}</CardDescription>
                    </CardHeader>
                    
                    <CardContent className="space-y-4">
                      {/* Instructor */}
                      <div className="flex items-center space-x-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={workshop.instructorImage} />
                          <AvatarFallback>{workshop.instructor.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium text-sm">{workshop.instructor}</div>
                          <div className="text-xs text-muted-foreground">Instructor</div>
                        </div>
                      </div>

                      {/* Workshop Details */}
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span>{new Date(workshop.date).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span>{workshop.duration}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span>{workshop.location}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Users className="h-4 w-4 text-muted-foreground" />
                          <span>{workshop.currentParticipants}/{workshop.maxParticipants}</span>
                        </div>
                      </div>

                      {/* Features */}
                      <div className="flex flex-wrap gap-1">
                        {workshop.features.slice(0, 3).map((feature) => (
                          <Badge key={feature} variant="outline" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                        {workshop.features.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{workshop.features.length - 3} more
                          </Badge>
                        )}
                      </div>

                      {/* Workshop Info & Actions */}
                      <div className="pt-4 border-t">
                        <div className="flex items-center justify-between mb-4">
                          <div className="text-lg font-semibold text-primary">
                            {workshop.category} Workshop
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {workshop.maxParticipants - workshop.currentParticipants} spots available
                          </div>
                        </div>
                        
                        <div className="flex gap-2">
                          <Link to="/workshop/excel-mastery">
                            <Button className="flex-1 btn-premium">
                              View Details
                            </Button>
                          </Link>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Schedule */}
            <TabsContent value="schedule" className="space-y-8">
              <div className="text-center mb-12">
                <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
                  Workshop Schedule
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Plan your learning journey with our upcoming workshop schedule.
                </p>
              </div>

              <div className="space-y-4">
                {workshops
                  .filter(w => w.status === 'Upcoming')
                  .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
                  .map((workshop) => (
                    <Card key={workshop.id} className="card-premium">
                      <CardContent className="p-6">
                        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-4 mb-2">
                              <Badge variant="secondary">{workshop.category}</Badge>
                              <Badge variant="outline">{workshop.level}</Badge>
                            </div>
                            <h3 className="font-bold text-lg mb-2">{workshop.title}</h3>
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-muted-foreground">
                              <div className="flex items-center space-x-2">
                                <Calendar className="h-4 w-4" />
                                <span>{new Date(workshop.date).toLocaleDateString()}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Clock className="h-4 w-4" />
                                <span>{workshop.time}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <MapPin className="h-4 w-4" />
                                <span>{workshop.location}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Users className="h-4 w-4" />
                                <span>{workshop.currentParticipants}/{workshop.maxParticipants} registered</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-right">
                              <div className="text-lg font-semibold text-primary">{workshop.level}</div>
                              <div className="text-sm text-muted-foreground">{workshop.duration}</div>
                            </div>
                            <Button className="btn-premium">
                              View Details
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </TabsContent>

            {/* Gallery */}
            <TabsContent value="gallery" className="space-y-8">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
                    Workshop Gallery
                  </h2>
                  <p className="text-lg text-muted-foreground">
                    Moments captured from our interactive workshops and training sessions.
                  </p>
                </div>
                
                <div className="flex gap-2">
                  <Button 
                    variant={selectedGalleryFilter === 'all' ? 'default' : 'outline'}
                    onClick={() => setSelectedGalleryFilter('all')}
                    size="sm"
                  >
                    All
                  </Button>
                  <Button 
                    variant={selectedGalleryFilter === 'images' ? 'default' : 'outline'}
                    onClick={() => setSelectedGalleryFilter('images')}
                    size="sm"
                  >
                    <Camera className="h-4 w-4 mr-2" />
                    Photos
                  </Button>
                  <Button 
                    variant={selectedGalleryFilter === 'videos' ? 'default' : 'outline'}
                    onClick={() => setSelectedGalleryFilter('videos')}
                    size="sm"
                  >
                    <Video className="h-4 w-4 mr-2" />
                    Videos
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredGallery.map((item) => (
                  <Dialog key={item.id}>
                    <DialogTrigger asChild>
                      <Card className="card-premium group cursor-pointer overflow-hidden">
                        <div className="aspect-video relative">
                          <img 
                            src={item.thumbnail} 
                            alt={item.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          {item.type === 'video' && (
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="bg-black/50 rounded-full p-3">
                                <Play className="h-8 w-8 text-white" />
                              </div>
                            </div>
                          )}
                          {item.duration && (
                            <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                              {item.duration}
                            </div>
                          )}
                        </div>
                        <CardContent className="p-4">
                          <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">
                            {item.title}
                          </h3>
                          <div className="flex items-center justify-between text-sm text-muted-foreground">
                            <Badge variant="outline" className="text-xs">
                              {item.workshop}
                            </Badge>
                            <span>{new Date(item.date).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center justify-between mt-3 text-sm">
                            <div className="flex items-center space-x-4">
                              <div className="flex items-center space-x-1">
                                <Heart className="h-4 w-4" />
                                <span>{item.likes}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Eye className="h-4 w-4" />
                                <span>{item.views}</span>
                              </div>
                            </div>
                            <Button variant="ghost" size="sm">
                              <Share2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl">
                      <div className="aspect-video">
                        <img 
                          src={item.src} 
                          alt={item.title}
                          className="w-full h-full object-cover rounded-lg"
                        />
                      </div>
                      <div className="mt-4">
                        <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                        <div className="flex items-center justify-between">
                          <Badge variant="outline">{item.workshop}</Badge>
                          <span className="text-sm text-muted-foreground">
                            {new Date(item.date).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                ))}
              </div>
            </TabsContent>

            {/* Reviews */}
            <TabsContent value="reviews" className="space-y-8">
              <div className="text-center mb-12">
                <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
                  Workshop Reviews
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Feedback from participants who attended our workshops.
                </p>
              </div>

              <div className="space-y-6">
                {testimonials.map((testimonial) => (
                  <Card key={testimonial.id} className="card-premium">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={testimonial.image} />
                          <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <h3 className="font-bold">{testimonial.name}</h3>
                              <Badge variant="outline" className="text-xs mt-1">
                                {testimonial.workshop}
                              </Badge>
                            </div>
                            <div className="text-right">
                              <div className="flex items-center space-x-1 mb-1">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                  <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />
                                ))}
                              </div>
                              <div className="text-sm text-muted-foreground">
                                {new Date(testimonial.date).toLocaleDateString()}
                              </div>
                            </div>
                          </div>
                          
                          <p className="text-muted-foreground">{testimonial.content}</p>
                        </div>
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