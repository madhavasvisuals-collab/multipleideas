import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Star, 
  BookOpen, 
  FileText, 
  Download,
  ArrowLeft,
  Eye,
  Calendar,
  User
} from 'lucide-react';

// Mock book data
const bookData = {
  'advanced-financial-accounting': {
    id: 'advanced-financial-accounting',
    title: 'Advanced Financial Accounting',
    subtitle: 'Comprehensive Guide for CA Students',
    category: 'Accounting',
    isbn: '978-0-123456-78-9',
    edition: '5th Edition',
    pages: 850,
    language: 'English',
    publishedDate: '2024',
    rating: 4.8,
    reviews: 156,
    cover: '/src/assets/book-cover-1.jpg',
    description: 'A comprehensive guide covering advanced topics in financial accounting, designed specifically for CA students and professionals. This book provides in-depth coverage of complex accounting standards and practical applications.',
    authors: [
      {
        name: 'Dr. Rajesh Mehta',
        title: 'CA, PhD in Accounting',
        avatar: '/src/assets/teacher-1.jpg',
        bio: 'Dr. Rajesh Mehta is a renowned accounting expert with over 20 years of experience in teaching and practice.'
      },
      {
        name: 'Prof. Sunita Sharma',
        title: 'CA, M.Com',
        avatar: '/src/assets/teacher-2.jpg',
        bio: 'Prof. Sunita Sharma has been teaching accounting for 15 years and has authored several textbooks.'
      }
    ],
    tableOfContents: [
      {
        chapter: 'Chapter 1: Partnership Accounts',
        topics: ['Admission of Partner', 'Retirement of Partner', 'Death of Partner', 'Dissolution of Partnership']
      },
      {
        chapter: 'Chapter 2: Company Accounts',
        topics: ['Share Capital', 'Debentures', 'Final Accounts of Companies', 'Amalgamation']
      },
      {
        chapter: 'Chapter 3: Consolidated Financial Statements',
        topics: ['Holding Company Accounts', 'Subsidiary Company', 'Minority Interest', 'Goodwill']
      },
      {
        chapter: 'Chapter 4: Banking Company Accounts',
        topics: ['Banking Regulations', 'Profit & Loss Account', 'Balance Sheet', 'Cash Flow Statement']
      }
    ],
    features: [
      'Updated with Latest Standards',
      'Practical Examples',
      'Case Studies',
      'Practice Questions',
      'Solutions Manual',
      'Online Resources'
    ],
    reviews: [
      {
        reviewer: 'Amit Kumar',
        designation: 'CA Student',
        rating: 5,
        date: '2024-01-15',
        text: 'Excellent book with clear explanations and practical examples. Helped me understand complex topics easily.'
      },
      {
        reviewer: 'Priya Singh',
        designation: 'CA Final Student',
        rating: 5,
        date: '2024-01-10',
        text: 'Comprehensive coverage of all topics. The case studies are particularly helpful for exam preparation.'
      },
      {
        reviewer: 'Dr. Mohan Lal',
        designation: 'Professor, Commerce',
        rating: 4,
        date: '2024-01-05',
        text: 'Well-structured content with good pedagogical approach. Recommended for both students and teachers.'
      }
    ]
  },
  'investment-banking-fundamentals': {
    id: 'investment-banking-fundamentals',
    title: 'Investment Banking Fundamentals',
    subtitle: 'A Complete Guide to Financial Markets',
    category: 'Finance',
    isbn: '978-0-987654-32-1',
    edition: '3rd Edition',
    pages: 720,
    language: 'English',
    publishedDate: '2024',
    rating: 4.7,
    reviews: 89,
    cover: '/src/assets/book-cover-2.jpg',
    description: 'Essential guide to investment banking covering financial markets, valuation techniques, and deal structuring. Perfect for CFA candidates and finance professionals.',
    authors: [
      {
        name: 'Prof. Michael Johnson',
        title: 'CFA, MBA Finance',
        avatar: '/src/assets/teacher-2.jpg',
        bio: 'Prof. Michael Johnson has extensive experience in investment banking and financial education.'
      }
    ],
    tableOfContents: [
      {
        chapter: 'Chapter 1: Introduction to Investment Banking',
        topics: ['Role of Investment Banks', 'Market Structure', 'Regulatory Framework', 'Key Players']
      },
      {
        chapter: 'Chapter 2: Financial Markets',
        topics: ['Primary Markets', 'Secondary Markets', 'Money Markets', 'Capital Markets']
      },
      {
        chapter: 'Chapter 3: Valuation Methods',
        topics: ['DCF Analysis', 'Comparable Company Analysis', 'Precedent Transactions', 'LBO Analysis']
      },
      {
        chapter: 'Chapter 4: Deal Structuring',
        topics: ['M&A Process', 'Due Diligence', 'Deal Documentation', 'Post-Merger Integration']
      }
    ],
    features: [
      'Real-world Case Studies',
      'Financial Models',
      'Excel Templates',
      'Industry Insights',
      'Practice Problems',
      'Online Resources'
    ],
    reviews: [
      {
        reviewer: 'Sarah Wilson',
        designation: 'CFA Candidate',
        rating: 5,
        date: '2024-01-20',
        text: 'Excellent resource for understanding investment banking concepts. The case studies are very practical.'
      },
      {
        reviewer: 'Rahul Gupta',
        designation: 'Finance Professional',
        rating: 4,
        date: '2024-01-18',
        text: 'Comprehensive coverage with good examples. Helpful for both beginners and experienced professionals.'
      }
    ]
  }
};

export default function BookDetail() {
  const { bookId } = useParams();
  const book = bookData[bookId as keyof typeof bookData];

  if (!book) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Book Not Found</h1>
          <Link to="/books">
            <Button>Back to Books</Button>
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
          <Link to="/books">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Books
            </Button>
          </Link>
        </div>

        {/* Book Header */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <img 
                src={book.cover} 
                alt={book.title}
                className="w-full max-w-md mx-auto rounded-lg shadow-premium"
              />
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="mb-4">
              <Badge variant="secondary" className="mb-2">{book.category}</Badge>
              <h1 className="font-heading text-3xl md:text-4xl font-bold mb-2">
                {book.title}
              </h1>
              <p className="text-xl text-muted-foreground mb-4">{book.subtitle}</p>
              <p className="text-lg leading-relaxed mb-6">
                {book.description}
              </p>
            </div>

            {/* Book Details */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div>
                <div className="font-semibold">{book.edition}</div>
                <div className="text-sm text-muted-foreground">Edition</div>
              </div>
              <div>
                <div className="font-semibold">{book.pages}</div>
                <div className="text-sm text-muted-foreground">Pages</div>
              </div>
              <div>
                <div className="font-semibold">{book.publishedDate}</div>
                <div className="text-sm text-muted-foreground">Published</div>
              </div>
              <div>
                <div className="font-semibold">{book.language}</div>
                <div className="text-sm text-muted-foreground">Language</div>
              </div>
            </div>

            {/* Rating */}
            <div className="flex items-center space-x-4 mb-6">
              <div className="flex items-center space-x-2">
                <Star className="h-5 w-5 text-yellow-500 fill-current" />
                <span className="font-semibold">{book.rating}</span>
                <span className="text-muted-foreground">({book.reviews} reviews)</span>
              </div>
            </div>

            {/* Features */}
            <div className="flex flex-wrap gap-2 mb-6">
              {book.features.map((feature, index) => (
                <Badge key={index} variant="outline">{feature}</Badge>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="btn-premium">
                <Eye className="mr-2 h-5 w-5" />
                Preview Sample
              </Button>
              <Button size="lg" variant="outline" className="btn-outline-premium">
                <Download className="mr-2 h-5 w-5" />
                Download TOC
              </Button>
            </div>
          </div>
        </div>

        {/* Book Content Tabs */}
        <Tabs defaultValue="contents" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="contents">Table of Contents</TabsTrigger>
            <TabsTrigger value="authors">Authors</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
          </TabsList>

          <TabsContent value="contents" className="mt-6">
            <Card className="card-premium">
              <CardHeader>
                <CardTitle>Table of Contents</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {book.tableOfContents.map((chapter, index) => (
                    <div key={index} className="border-l-4 border-primary pl-6">
                      <h3 className="font-semibold text-lg mb-3">{chapter.chapter}</h3>
                      <ul className="space-y-2">
                        {chapter.topics.map((topic, topicIndex) => (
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

          <TabsContent value="authors" className="mt-6">
            <Card className="card-premium">
              <CardHeader>
                <CardTitle>About the Authors</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-8">
                  {book.authors.map((author, index) => (
                    <div key={index} className="flex items-start space-x-6">
                      <Avatar className="h-20 w-20">
                        <AvatarImage src={author.avatar} />
                        <AvatarFallback>{author.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-heading text-xl font-bold mb-1">{author.name}</h3>
                        <p className="text-muted-foreground mb-3">{author.title}</p>
                        <p className="leading-relaxed">{author.bio}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reviews" className="mt-6">
            <Card className="card-premium">
              <CardHeader>
                <CardTitle>Reader Reviews</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {book.reviews.map((review, index) => (
                    <div key={index} className="border-b border-border pb-6 last:border-b-0">
                      <div className="flex items-start space-x-4">
                        <Avatar>
                          <AvatarFallback>{review.reviewer.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <h4 className="font-semibold">{review.reviewer}</h4>
                              <p className="text-sm text-muted-foreground">{review.designation}</p>
                            </div>
                            <div className="flex items-center space-x-2">
                              <div className="flex items-center space-x-1">
                                {[...Array(review.rating)].map((_, i) => (
                                  <Star key={i} className="h-4 w-4 text-yellow-500 fill-current" />
                                ))}
                              </div>
                              <span className="text-sm text-muted-foreground">{review.date}</span>
                            </div>
                          </div>
                          <p className="text-muted-foreground">{review.text}</p>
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