import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Users, 
  Star, 
  Clock, 
  Calendar, 
  Video, 
  Download, 
  Filter,
  Search,
  Play,
  Award,
  BookOpen,
  TrendingUp
} from 'lucide-react';

const courses = [
  {
    id: 1,
    title: 'CA Foundation Complete Course',
    description: 'Comprehensive preparation for CA Foundation with live classes and recorded sessions.',
    instructor: 'Dr. Priya Sharma',
    instructorImage: '/src/assets/teacher-1.jpg',
    rating: 4.9,
    students: 1250,
    duration: '6 months',
    format: 'Live + Recorded',
    level: 'Foundation',
    domain: 'CA',
    features: ['Live Classes', 'Recorded Sessions', 'Study Material', 'Mock Tests', 'Doubt Clearing'],
    demoVideo: true,
  },
  {
    id: 2,
    title: 'CFA Level 1 Intensive',
    description: 'Fast-track CFA Level 1 preparation with expert guidance and practice tests.',
    instructor: 'Prof. Michael Johnson',
    instructorImage: '/src/assets/teacher-2.jpg',
    rating: 4.8,
    students: 890,
    duration: '4 months',
    format: 'Live',
    level: 'Level 1',
    domain: 'CFA',
    features: ['Expert Faculty', 'Practice Tests', 'Study Notes', 'Performance Analytics'],
    demoVideo: true,
  },
  {
    id: 3,
    title: 'CS Executive Program',
    description: 'Complete CS Executive preparation with module-wise coverage and assessments.',
    instructor: 'CA Rajesh Kumar',
    instructorImage: '/api/placeholder/100/100',
    rating: 4.7,
    students: 650,
    duration: '8 months',
    format: 'Recorded',
    level: 'Executive',
    domain: 'CS',
    features: ['Module-wise Coverage', 'Case Studies', 'Regular Assessments', 'Career Guidance'],
    demoVideo: true,
  },
  {
    id: 4,
    title: 'FRM Part 1 Masterclass',
    description: 'Risk management fundamentals with real-world applications and case studies.',
    instructor: 'Dr. Sarah Chen',
    instructorImage: '/api/placeholder/100/100',
    rating: 4.9,
    students: 420,
    duration: '5 months',
    format: 'Live + Recorded',
    level: 'Part 1',
    domain: 'FRM',
    features: ['Real-world Cases', 'Risk Analytics', 'Industry Insights', 'Certification Prep'],
    demoVideo: true,
  },
];

const teachers = [
  {
    id: 1,
    name: 'Dr. Priya Sharma',
    image: '/src/assets/teacher-1.jpg',
    specialization: 'CA, Taxation',
    experience: '15 years',
    rating: 4.9,
    students: 5000,
    qualifications: ['CA', 'PhD in Commerce', 'LLB'],
    bio: 'Expert in CA preparation with 15+ years of teaching experience. Specialized in taxation and audit.',
    courses: ['CA Foundation', 'CA Intermediate', 'CA Final'],
    achievements: ['Best Teacher Award 2023', '95% Success Rate', 'Author of 5 books'],
  },
  {
    id: 2,
    name: 'Prof. Michael Johnson',
    image: '/src/assets/teacher-2.jpg',
    specialization: 'CFA, Investment Banking',
    experience: '12 years',
    rating: 4.8,
    students: 3200,
    qualifications: ['CFA', 'MBA Finance', 'FRM'],
    bio: 'Investment banking professional turned educator. Expert in CFA preparation and financial modeling.',
    courses: ['CFA Level 1', 'CFA Level 2', 'Financial Modeling'],
    achievements: ['CFA Institute Recognition', 'Top 1% Instructor', 'Industry Expert'],
  },
];

const successStories = [
  {
    name: 'Ankit Verma',
    achievement: 'CA Final - All India Rank 5',
    image: '/api/placeholder/80/80',
    story: 'Cleared CA Final in first attempt with AIR 5. The structured approach and mock tests were game-changers.',
    course: 'CA Final',
  },
  {
    name: 'Sneha Patel',
    achievement: 'CFA Level 2 - 90th Percentile',
    image: '/api/placeholder/80/80',
    story: 'The comprehensive study material and expert guidance helped me score in 90th percentile.',
    course: 'CFA Level 2',
  },
];

export default function Coaching() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDomain, setSelectedDomain] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [selectedFormat, setSelectedFormat] = useState('all');

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.instructor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDomain = selectedDomain === 'all' || course.domain === selectedDomain;
    const matchesLevel = selectedLevel === 'all' || course.level === selectedLevel;
    const matchesFormat = selectedFormat === 'all' || course.format.includes(selectedFormat);
    
    return matchesSearch && matchesDomain && matchesLevel && matchesFormat;
  });

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-padding section-coaching">
        <div className="container-premium">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6">
              Professional Coaching
            </Badge>
            
            <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6 text-gradient-primary">
              Master Your Professional
              <span className="block">Certification Journey</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Comprehensive information about CA, CFA, CS, FRM, CPA and other professional certifications. 
              Explore course details, instructor profiles, and student success stories.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="btn-premium">
                <Play className="mr-2 h-5 w-5" />
                View Course Details
              </Button>
              <Button size="lg" variant="outline" className="btn-outline-premium">
                <Calendar className="mr-2 h-5 w-5" />
                Browse Success Stories
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 bg-background border-b">
        <div className="container-premium">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search courses or instructors..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <div className="flex flex-wrap gap-4">
              <Select value={selectedDomain} onValueChange={setSelectedDomain}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Domain" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Domains</SelectItem>
                  <SelectItem value="CA">CA</SelectItem>
                  <SelectItem value="CFA">CFA</SelectItem>
                  <SelectItem value="CS">CS</SelectItem>
                  <SelectItem value="FRM">FRM</SelectItem>
                  <SelectItem value="CPA">CPA</SelectItem>
                </SelectContent>
              </Select>

              <Select value={selectedLevel} onValueChange={setSelectedLevel}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Levels</SelectItem>
                  <SelectItem value="Foundation">Foundation</SelectItem>
                  <SelectItem value="Intermediate">Intermediate</SelectItem>
                  <SelectItem value="Final">Final</SelectItem>
                  <SelectItem value="Level 1">Level 1</SelectItem>
                  <SelectItem value="Level 2">Level 2</SelectItem>
                </SelectContent>
              </Select>

              <Select value={selectedFormat} onValueChange={setSelectedFormat}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Format" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Formats</SelectItem>
                  <SelectItem value="Live">Live</SelectItem>
                  <SelectItem value="Recorded">Recorded</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="section-padding">
        <div className="container-premium">
          <div className="mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
              Featured Courses
            </h2>
            <p className="text-lg text-muted-foreground">
              Choose from our comprehensive range of professional certification courses.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map((course) => (
              <Card key={course.id} className="card-premium group">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-4">
                    <Badge variant="secondary" className="bg-primary/10 text-primary">
                      {course.domain}
                    </Badge>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 fill-secondary text-secondary" />
                      <span className="text-sm font-medium">{course.rating}</span>
                    </div>
                  </div>
                  
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">
                    {course.title}
                  </CardTitle>
                  <CardDescription>{course.description}</CardDescription>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  {/* Instructor */}
                  <div className="flex items-center space-x-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={course.instructorImage} />
                      <AvatarFallback>{course.instructor.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium text-sm">{course.instructor}</div>
                      <div className="text-xs text-muted-foreground">{course.students} students</div>
                    </div>
                  </div>

                  {/* Course Details */}
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Video className="h-4 w-4 text-muted-foreground" />
                      <span>{course.format}</span>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="flex flex-wrap gap-1">
                    {course.features.slice(0, 3).map((feature) => (
                      <Badge key={feature} variant="outline" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                    {course.features.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{course.features.length - 3} more
                      </Badge>
                    )}
                  </div>

                  {/* Course Info & Actions */}
                  <div className="pt-4 border-t">
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-lg font-semibold text-primary">
                        {course.level} Level
                      </div>
                      {course.demoVideo && (
                        <Button variant="ghost" size="sm" className="text-secondary hover:text-secondary">
                          <Play className="h-4 w-4 mr-1" />
                          Demo
                        </Button>
                      )}
                    </div>
                    
                    <div className="flex gap-2">
                      <Link to="/course/ca-foundation">
                        <Button className="flex-1 btn-premium">
                          View Details
                        </Button>
                      </Link>
                      <Button variant="outline" size="sm">
                        <BookOpen className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Teachers Section */}
      <section className="section-padding bg-gradient-subtle">
        <div className="container-premium">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
              Meet Our Expert Teachers
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Learn from industry professionals with years of teaching experience and proven success rates.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {teachers.map((teacher) => (
              <Card key={teacher.id} className="card-premium">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex-shrink-0">
                      <Avatar className="h-24 w-24 mx-auto md:mx-0">
                        <AvatarImage src={teacher.image} />
                        <AvatarFallback className="text-lg">
                          {teacher.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                    </div>
                    
                    <div className="flex-1 text-center md:text-left">
                      <h3 className="font-heading text-xl font-bold mb-2">{teacher.name}</h3>
                      <p className="text-primary font-medium mb-2">{teacher.specialization}</p>
                      <p className="text-muted-foreground mb-4">{teacher.bio}</p>
                      
                      <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                        <div>
                          <div className="font-medium">Experience</div>
                          <div className="text-muted-foreground">{teacher.experience}</div>
                        </div>
                        <div>
                          <div className="font-medium">Students</div>
                          <div className="text-muted-foreground">{teacher.students}+</div>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-center md:justify-start space-x-4 mb-4">
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 fill-secondary text-secondary" />
                          <span className="font-medium">{teacher.rating}</span>
                        </div>
                        <Badge variant="secondary">{teacher.qualifications.join(', ')}</Badge>
                      </div>
                      
                      <Button className="w-full md:w-auto btn-premium">
                        View Profile
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="section-padding">
        <div className="container-premium">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
              Success Stories
            </h2>
            <p className="text-lg text-muted-foreground">
              Real achievements from our students who reached their goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {successStories.map((story, index) => (
              <Card key={index} className="card-premium">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <Avatar className="h-16 w-16">
                      <AvatarImage src={story.image} />
                      <AvatarFallback>{story.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="font-bold text-lg mb-1">{story.name}</h3>
                      <div className="flex items-center space-x-2 mb-3">
                        <Award className="h-4 w-4 text-secondary" />
                        <span className="text-secondary font-medium">{story.achievement}</span>
                      </div>
                      <p className="text-muted-foreground mb-3">"{story.story}"</p>
                      <Badge variant="outline">{story.course}</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}