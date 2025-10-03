import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Clock, 
  Users, 
  Star, 
  BookOpen, 
  Video, 
  FileText, 
  Award,
  ArrowLeft,
  Play,
  Download
} from 'lucide-react';

// Mock course data - in a real app, this would come from an API
const courseData = {
  'ca-foundation': {
    id: 'ca-foundation',
    title: 'CA Foundation Complete Course',
    category: 'CA',
    level: 'Foundation Level',
    rating: 4.9,
    students: 1250,
    duration: '6 months',
    format: 'Live + Recorded',
    description: 'Comprehensive preparation for CA Foundation with live classes and recorded sessions. Master all four subjects with expert guidance and structured learning approach.',
    instructor: {
      name: 'Dr. Priya Sharma',
      title: 'CA, PhD in Commerce',
      avatar: '/src/assets/teacher-1.jpg',
      experience: '12+ years',
      students: 5000,
      rating: 4.9,
      bio: 'Dr. Priya Sharma is a renowned CA with over 12 years of teaching experience. She has guided thousands of students to success in CA examinations.'
    },
    features: [
      'Live Classes',
      'Recorded Sessions', 
      'Study Material',
      'Mock Tests',
      'Doubt Resolution',
      'Progress Tracking'
    ],
    curriculum: [
      {
        module: 'Principles and Practice of Accounting',
        topics: ['Introduction to Accounting', 'Journal Entries', 'Final Accounts', 'Partnership Accounts'],
        duration: '45 hours'
      },
      {
        module: 'Business Laws & Business Correspondence',
        topics: ['Indian Contract Act', 'Sale of Goods Act', 'Partnership Act', 'Companies Act'],
        duration: '40 hours'
      },
      {
        module: 'Business Mathematics and Statistics',
        topics: ['Ratio & Proportion', 'Algebra', 'Statistics', 'Probability'],
        duration: '35 hours'
      },
      {
        module: 'Business Economics',
        topics: ['Demand & Supply', 'Market Structure', 'National Income', 'Money & Banking'],
        duration: '40 hours'
      }
    ],
    testimonials: [
      {
        name: 'Rahul Gupta',
        result: 'Cleared CA Foundation - 89%',
        text: 'Excellent teaching methodology and comprehensive study material helped me clear the exam in first attempt.',
        rating: 5
      },
      {
        name: 'Sneha Patel',
        result: 'Cleared CA Foundation - 92%',
        text: 'Dr. Sharma\'s guidance was invaluable. The live doubt sessions were particularly helpful.',
        rating: 5
      }
    ]
  },
  'cfa-level1': {
    id: 'cfa-level1',
    title: 'CFA Level 1 Intensive',
    category: 'CFA',
    level: 'Level 1 Level',
    rating: 4.8,
    students: 890,
    duration: '4 months',
    format: 'Live',
    description: 'Fast-track CFA Level 1 preparation with expert guidance and practice tests. Comprehensive coverage of all topics with focus on exam strategy.',
    instructor: {
      name: 'Prof. Michael Johnson',
      title: 'CFA, FRM, MBA Finance',
      avatar: '/src/assets/teacher-2.jpg',
      experience: '15+ years',
      students: 3500,
      rating: 4.8,
      bio: 'Prof. Michael Johnson is a CFA charterholder with extensive experience in investment management and financial education.'
    },
    features: [
      'Expert Faculty',
      'Practice Tests',
      'Study Notes',
      'Mock Exams',
      'Performance Analytics',
      'Exam Strategy'
    ],
    curriculum: [
      {
        module: 'Ethical and Professional Standards',
        topics: ['Code of Ethics', 'Standards of Practice', 'GIPS Standards'],
        duration: '15 hours'
      },
      {
        module: 'Quantitative Methods',
        topics: ['Time Value of Money', 'Statistics', 'Probability', 'Hypothesis Testing'],
        duration: '25 hours'
      },
      {
        module: 'Economics',
        topics: ['Microeconomics', 'Macroeconomics', 'International Trade', 'Currency Exchange'],
        duration: '20 hours'
      },
      {
        module: 'Financial Statement Analysis',
        topics: ['Income Statement', 'Balance Sheet', 'Cash Flow', 'Financial Ratios'],
        duration: '30 hours'
      }
    ],
    testimonials: [
      {
        name: 'Amit Sharma',
        result: 'Cleared CFA Level 1',
        text: 'Prof. Johnson\'s teaching style is exceptional. The practice tests were very similar to actual exam.',
        rating: 5
      },
      {
        name: 'Priya Singh',
        result: 'Cleared CFA Level 1',
        text: 'Comprehensive coverage and excellent study material. Highly recommended for CFA preparation.',
        rating: 5
      }
    ]
  },
  'cs-executive': {
    id: 'cs-executive',
    title: 'CS Executive Program',
    category: 'CS',
    level: 'Executive Level',
    rating: 4.7,
    students: 650,
    duration: '8 months',
    format: 'Recorded',
    description: 'Complete CS Executive preparation with module-wise coverage and assessments. Structured approach to master all subjects with practical insights.',
    instructor: {
      name: 'CA Rajesh Kumar',
      title: 'CA, CS, LLB',
      avatar: '/src/assets/teacher-1.jpg',
      experience: '10+ years',
      students: 2800,
      rating: 4.7,
      bio: 'CA Rajesh Kumar is a qualified CA and CS with extensive experience in corporate law and secretarial practice.'
    },
    features: [
      'Module-wise Coverage',
      'Case Studies',
      'Regular Assessments',
      'Practical Insights',
      'Legal Updates',
      'Mock Tests'
    ],
    curriculum: [
      {
        module: 'Company Law',
        topics: ['Companies Act 2013', 'Corporate Governance', 'Board Meetings', 'Compliance'],
        duration: '50 hours'
      },
      {
        module: 'Cost and Management Accounting',
        topics: ['Cost Concepts', 'Budgeting', 'Standard Costing', 'Management Decisions'],
        duration: '45 hours'
      },
      {
        module: 'Economic and Commercial Laws',
        topics: ['FEMA', 'Competition Act', 'Consumer Protection', 'Intellectual Property'],
        duration: '40 hours'
      },
      {
        module: 'Tax Laws and Practice',
        topics: ['Income Tax', 'GST', 'Tax Planning', 'Assessment Procedures'],
        duration: '45 hours'
      }
    ],
    testimonials: [
      {
        name: 'Neha Agarwal',
        result: 'Cleared CS Executive',
        text: 'Excellent course structure and comprehensive coverage. The case studies were very helpful.',
        rating: 5
      },
      {
        name: 'Vikash Kumar',
        result: 'Cleared CS Executive',
        text: 'CA Rajesh sir\'s practical insights made complex topics easy to understand.',
        rating: 4
      }
    ]
  }
};

export default function CourseDetail() {
  const { courseId } = useParams();
  const course = courseData[courseId as keyof typeof courseData];

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Course Not Found</h1>
          <Link to="/coaching">
            <Button>Back to Courses</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <div className="container-premium section-padding">
        {/* Back Button */}
        <div className="mb-6">
          <Link to="/coaching">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Courses
            </Button>
          </Link>
        </div>

        {/* Course Header */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            <div className="mb-4">
              <Badge variant="secondary" className="mb-2">{course.category}</Badge>
              <h1 className="font-heading text-3xl md:text-4xl font-bold mb-4">
                {course.title}
              </h1>
              <p className="text-lg text-muted-foreground mb-6">
                {course.description}
              </p>
            </div>

            {/* Course Stats */}
            <div className="flex flex-wrap gap-6 mb-6">
              <div className="flex items-center space-x-2">
                <Star className="h-5 w-5 text-yellow-500 fill-current" />
                <span className="font-semibold">{course.rating}</span>
                <span className="text-muted-foreground">({course.students} students)</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5 text-primary" />
                <span>{course.duration}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Video className="h-5 w-5 text-primary" />
                <span>{course.format}</span>
              </div>
            </div>

            {/* Features */}
            <div className="flex flex-wrap gap-2 mb-6">
              {course.features.map((feature, index) => (
                <Badge key={index} variant="outline">{feature}</Badge>
              ))}
            </div>
          </div>

          {/* Instructor Card */}
          <div className="lg:col-span-1">
            <Card className="card-premium">
              <CardHeader>
                <CardTitle>Your Instructor</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-4 mb-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={course.instructor.avatar} />
                    <AvatarFallback>{course.instructor.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">{course.instructor.name}</h3>
                    <p className="text-sm text-muted-foreground">{course.instructor.title}</p>
                  </div>
                </div>
                <p className="text-sm mb-4">{course.instructor.bio}</p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="font-semibold">{course.instructor.experience}</div>
                    <div className="text-muted-foreground">Experience</div>
                  </div>
                  <div>
                    <div className="font-semibold">{course.instructor.students}+</div>
                    <div className="text-muted-foreground">Students</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Course Content Tabs */}
        <Tabs defaultValue="curriculum" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
            <TabsTrigger value="instructor">Instructor</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
          </TabsList>

          <TabsContent value="curriculum" className="mt-6">
            <Card className="card-premium">
              <CardHeader>
                <CardTitle>Course Curriculum</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {course.curriculum.map((module, index) => (
                    <div key={index} className="border-l-4 border-primary pl-6">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-lg">{module.module}</h3>
                        <Badge variant="outline">{module.duration}</Badge>
                      </div>
                      <ul className="space-y-1">
                        {module.topics.map((topic, topicIndex) => (
                          <li key={topicIndex} className="flex items-center space-x-2 text-muted-foreground">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="instructor" className="mt-6">
            <Card className="card-premium">
              <CardHeader>
                <CardTitle>About the Instructor</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-start space-x-6 mb-6">
                  <Avatar className="h-24 w-24">
                    <AvatarImage src={course.instructor.avatar} />
                    <AvatarFallback>{course.instructor.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-heading text-2xl font-bold mb-2">{course.instructor.name}</h3>
                    <p className="text-lg text-muted-foreground mb-4">{course.instructor.title}</p>
                    <div className="flex items-center space-x-4 text-sm">
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        <span>{course.instructor.rating}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="h-4 w-4 text-primary" />
                        <span>{course.instructor.students}+ students</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Award className="h-4 w-4 text-primary" />
                        <span>{course.instructor.experience}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {course.instructor.bio}
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reviews" className="mt-6">
            <Card className="card-premium">
              <CardHeader>
                <CardTitle>Student Reviews</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {course.testimonials.map((testimonial, index) => (
                    <div key={index} className="border-b border-border pb-6 last:border-b-0">
                      <div className="flex items-start space-x-4">
                        <Avatar>
                          <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <h4 className="font-semibold">{testimonial.name}</h4>
                              <p className="text-sm text-muted-foreground">{testimonial.result}</p>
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

        {/* CTA Section */}
        <div className="mt-8 text-center">
          <Card className="card-premium max-w-2xl mx-auto">
            <CardContent className="pt-6">
              <h3 className="font-heading text-2xl font-bold mb-4">
                Ready to Start Learning?
              </h3>
              <p className="text-muted-foreground mb-6">
                Get access to comprehensive study materials, expert guidance, and join thousands of successful students.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="btn-premium">
                  <Play className="mr-2 h-5 w-5" />
                  Watch Demo
                </Button>
                <Button size="lg" variant="outline" className="btn-outline-premium">
                  <Download className="mr-2 h-5 w-5" />
                  Download Syllabus
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}