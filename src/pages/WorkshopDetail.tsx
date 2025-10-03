import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Calendar,
  Clock,
  MapPin,
  Users,
  Star,
  ArrowLeft,
  UserPlus,
  Download,
  Play
} from 'lucide-react';

// Mock workshop data
const workshopData = {
  'excel-mastery': {
    id: 'excel-mastery',
    title: 'Excel Mastery Workshop',
    subtitle: 'Advanced Excel for Finance Professionals',
    category: 'Technical Skills',
    status: 'Upcoming',
    date: '2024-02-15',
    time: '10:00 AM - 5:00 PM',
    duration: '7 hours',
    location: 'Mumbai Training Center',
    capacity: 30,
    enrolled: 18,
    rating: 4.9,
    reviews: 45,
    image: '/src/assets/workshop-excel.jpg',
    description: 'Master advanced Excel techniques essential for finance professionals. Learn complex formulas, data analysis, financial modeling, and automation techniques that will boost your productivity.',
    instructor: {
      name: 'Rajesh Patel',
      title: 'Excel Expert & Financial Analyst',
      avatar: '/src/assets/teacher-1.jpg',
      experience: '10+ years',
      bio: 'Rajesh is a certified Excel expert with extensive experience in financial modeling and data analysis.'
    },
    agenda: [
      {
        time: '10:00 - 11:30 AM',
        topic: 'Advanced Formulas & Functions',
        description: 'VLOOKUP, INDEX-MATCH, Array formulas, and complex nested functions'
      },
      {
        time: '11:45 AM - 1:00 PM',
        topic: 'Data Analysis & Pivot Tables',
        description: 'Advanced pivot table techniques, data modeling, and business intelligence'
      },
      {
        time: '2:00 - 3:30 PM',
        topic: 'Financial Modeling',
        description: 'Building comprehensive financial models, scenario analysis, and sensitivity testing'
      },
      {
        time: '3:45 - 5:00 PM',
        topic: 'Automation & Macros',
        description: 'VBA basics, macro recording, and workflow automation'
      }
    ],
    features: [
      'Hands-on Practice',
      'Real-world Case Studies',
      'Take-home Templates',
      'Certificate of Completion',
      'Lifetime Support',
      'Recording Access'
    ],
    prerequisites: [
      'Basic Excel knowledge',
      'Understanding of financial concepts',
      'Laptop with Excel 2016 or later'
    ],
    testimonials: [
      {
        name: 'Priya Sharma',
        designation: 'Financial Analyst',
        rating: 5,
        text: 'Excellent workshop! The practical approach and real-world examples made complex concepts easy to understand.'
      },
      {
        name: 'Amit Kumar',
        designation: 'CA Student',
        rating: 5,
        text: 'Rajesh sir\'s teaching style is amazing. I learned more in one day than I did in months of self-study.'
      }
    ]
  },
  'digital-marketing': {
    id: 'digital-marketing',
    title: 'Digital Marketing Fundamentals',
    subtitle: 'Complete Guide to Online Marketing',
    category: 'Marketing',
    status: 'Completed',
    date: '2024-01-20',
    time: '9:00 AM - 6:00 PM',
    duration: '8 hours',
    location: 'Delhi Training Center',
    capacity: 25,
    enrolled: 25,
    rating: 4.7,
    reviews: 32,
    image: '/src/assets/workshop-marketing.jpg',
    description: 'Comprehensive workshop covering all aspects of digital marketing including SEO, social media marketing, content marketing, and paid advertising strategies.',
    instructor: {
      name: 'Sneha Gupta',
      title: 'Digital Marketing Strategist',
      avatar: '/src/assets/teacher-2.jpg',
      experience: '8+ years',
      bio: 'Sneha is a certified digital marketing professional with expertise in multi-channel marketing strategies.'
    },
    agenda: [
      {
        time: '9:00 - 10:30 AM',
        topic: 'Digital Marketing Overview',
        description: 'Introduction to digital marketing landscape and key channels'
      },
      {
        time: '10:45 AM - 12:15 PM',
        topic: 'Search Engine Optimization',
        description: 'On-page and off-page SEO techniques, keyword research, and analytics'
      },
      {
        time: '1:15 - 2:45 PM',
        topic: 'Social Media Marketing',
        description: 'Platform-specific strategies, content creation, and community management'
      },
      {
        time: '3:00 - 4:30 PM',
        topic: 'Content Marketing',
        description: 'Content strategy, creation, distribution, and performance measurement'
      },
      {
        time: '4:45 - 6:00 PM',
        topic: 'Paid Advertising',
        description: 'Google Ads, Facebook Ads, campaign optimization, and ROI measurement'
      }
    ],
    features: [
      'Live Campaigns',
      'Industry Case Studies',
      'Marketing Tools Access',
      'Certificate of Completion',
      'Resource Library',
      'Follow-up Sessions'
    ],
    prerequisites: [
      'Basic computer skills',
      'Understanding of business concepts',
      'Social media familiarity'
    ],
    testimonials: [
      {
        name: 'Rohit Singh',
        designation: 'Business Owner',
        rating: 5,
        text: 'Great workshop with practical insights. Helped me understand how to market my business online effectively.'
      },
      {
        name: 'Kavya Reddy',
        designation: 'Marketing Executive',
        rating: 4,
        text: 'Comprehensive coverage of digital marketing. The hands-on exercises were particularly valuable.'
      }
    ]
  }
};

export default function WorkshopDetail() {
  const { workshopId } = useParams();
  const workshop = workshopData[workshopId as keyof typeof workshopData];

  if (!workshop) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Workshop Not Found</h1>
          <Link to="/upskill">
            <Button>Back to Workshops</Button>
          </Link>
        </div>
      </div>
    );
  }

  const isUpcoming = workshop.status === 'Upcoming';
  const spotsLeft = workshop.capacity - workshop.enrolled;

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <div className="container-premium section-padding">
        {/* Back Button */}
        <div className="mb-6">
          <Link to="/upskill">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Workshops
            </Button>
          </Link>
        </div>

        {/* Workshop Header */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            <div className="mb-6">
              <img 
                src={workshop.image} 
                alt={workshop.title}
                className="w-full h-64 object-cover rounded-lg shadow-premium mb-6"
              />
              
              <div className="flex items-center gap-2 mb-4">
                <Badge variant={isUpcoming ? "default" : "secondary"}>
                  {workshop.status}
                </Badge>
                <Badge variant="outline">{workshop.category}</Badge>
              </div>
              
              <h1 className="font-heading text-3xl md:text-4xl font-bold mb-2">
                {workshop.title}
              </h1>
              <p className="text-xl text-muted-foreground mb-4">{workshop.subtitle}</p>
              <p className="text-lg leading-relaxed mb-6">
                {workshop.description}
              </p>
            </div>

            {/* Workshop Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="flex items-center space-x-3">
                <Calendar className="h-5 w-5 text-primary" />
                <div>
                  <div className="font-semibold">{workshop.date}</div>
                  <div className="text-sm text-muted-foreground">Date</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-primary" />
                <div>
                  <div className="font-semibold">{workshop.time}</div>
                  <div className="text-sm text-muted-foreground">Duration: {workshop.duration}</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-primary" />
                <div>
                  <div className="font-semibold">{workshop.location}</div>
                  <div className="text-sm text-muted-foreground">Venue</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Users className="h-5 w-5 text-primary" />
                <div>
                  <div className="font-semibold">{workshop.enrolled}/{workshop.capacity}</div>
                  <div className="text-sm text-muted-foreground">
                    {isUpcoming ? `${spotsLeft} spots left` : 'Fully booked'}
                  </div>
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="flex flex-wrap gap-2 mb-6">
              {workshop.features.map((feature, index) => (
                <Badge key={index} variant="outline">{feature}</Badge>
              ))}
            </div>
          </div>

          {/* Instructor & Registration Card */}
          <div className="lg:col-span-1">
            <Card className="card-premium mb-6">
              <CardHeader>
                <CardTitle>Instructor</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-4 mb-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={workshop.instructor.avatar} />
                    <AvatarFallback>{workshop.instructor.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">{workshop.instructor.name}</h3>
                    <p className="text-sm text-muted-foreground">{workshop.instructor.title}</p>
                    <p className="text-sm text-muted-foreground">{workshop.instructor.experience}</p>
                  </div>
                </div>
                <p className="text-sm">{workshop.instructor.bio}</p>
              </CardContent>
            </Card>

            {/* Registration Card */}
            <Card className="card-premium">
              <CardContent className="pt-6">
                <div className="flex items-center space-x-2 mb-4">
                  <Star className="h-5 w-5 text-yellow-500 fill-current" />
                  <span className="font-semibold">{workshop.rating}</span>
                  <span className="text-muted-foreground">({workshop.reviews} reviews)</span>
                </div>
                
                {isUpcoming ? (
                  <div className="space-y-4">
                    <Button size="lg" className="btn-premium w-full">
                      <UserPlus className="mr-2 h-5 w-5" />
                      Register Interest
                    </Button>
                    <Button size="lg" variant="outline" className="btn-outline-premium w-full">
                      <Download className="mr-2 h-5 w-5" />
                      Download Brochure
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <Button size="lg" className="btn-premium w-full">
                      <Play className="mr-2 h-5 w-5" />
                      View Recording
                    </Button>
                    <Button size="lg" variant="outline" className="btn-outline-premium w-full">
                      <Download className="mr-2 h-5 w-5" />
                      Download Materials
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Workshop Content Tabs */}
        <Tabs defaultValue="agenda" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="agenda">Agenda</TabsTrigger>
            <TabsTrigger value="prerequisites">Prerequisites</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
          </TabsList>

          <TabsContent value="agenda" className="mt-6">
            <Card className="card-premium">
              <CardHeader>
                <CardTitle>Workshop Agenda</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {workshop.agenda.map((session, index) => (
                    <div key={index} className="flex space-x-4">
                      <div className="flex-shrink-0">
                        <Badge variant="outline">{session.time}</Badge>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg mb-2">{session.topic}</h3>
                        <p className="text-muted-foreground">{session.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="prerequisites" className="mt-6">
            <Card className="card-premium">
              <CardHeader>
                <CardTitle>Prerequisites & Requirements</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {workshop.prerequisites.map((prerequisite, index) => (
                    <li key={index} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span>{prerequisite}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reviews" className="mt-6">
            <Card className="card-premium">
              <CardHeader>
                <CardTitle>Participant Reviews</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {workshop.testimonials.map((testimonial, index) => (
                    <div key={index} className="border-b border-border pb-6 last:border-b-0">
                      <div className="flex items-start space-x-4">
                        <Avatar>
                          <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <h4 className="font-semibold">{testimonial.name}</h4>
                              <p className="text-sm text-muted-foreground">{testimonial.designation}</p>
                            </div>
                            <div className="flex items-center space-x-1">
                              {[...Array(testimonial.rating)].map((_, i) => (
                                <Star key={i} className="h-4 w-4 text-yellow-500 fill-current" />
                              ))}
                            </div>
                          </div>
                          <p className="text-muted-foreground">{testimonial.text}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}