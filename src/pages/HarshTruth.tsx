import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { 
  AlertTriangle, 
  BookOpen, 
  FileText, 
  Search, 
  Filter,
  Calendar,
  User,
  Eye,
  MessageSquare,
  ThumbsUp,
  ThumbsDown,
  Flag,
  CheckCircle,
  XCircle,
  Clock,
  AlertCircle,
  Download,
  Share2,
  ExternalLink
} from 'lucide-react';

const corrections = [
  {
    id: 1,
    title: 'Incorrect Formula in Chapter 12: NPV Calculation',
    bookTitle: 'Financial Management Fundamentals',
    bookEdition: '8th Edition',
    publisher: 'Academic Press',
    isbn: '978-0-123456-78-9',
    pageNumber: 245,
    chapterSection: 'Chapter 12: Capital Budgeting',
    severity: 'High',
    status: 'Verified',
    submittedBy: 'Dr. Priya Sharma',
    submitterImage: '/api/placeholder/60/60',
    submittedDate: '2024-01-15',
    verifiedBy: 'Prof. Michael Johnson',
    verifiedDate: '2024-01-18',
    category: 'Formula Error',
    description: 'The NPV formula on page 245 incorrectly shows the discount rate as (1+r)^n instead of (1+r)^-n in the denominator.',
    incorrectContent: 'NPV = Σ [CFt / (1+r)^n] - Initial Investment',
    correctContent: 'NPV = Σ [CFt / (1+r)^-n] - Initial Investment',
    evidence: [
      '/api/placeholder/600/400', // Page scan
      '/api/placeholder/600/400'  // Reference material
    ],
    references: [
      'Ross, S. A., Westerfield, R. W., & Jaffe, J. (2019). Corporate Finance. McGraw-Hill.',
      'Brealey, R. A., Myers, S. C., & Allen, F. (2020). Principles of Corporate Finance. McGraw-Hill.'
    ],
    impact: 'This error could lead students to calculate incorrect NPV values, affecting investment decisions.',
    comments: 12,
    upvotes: 45,
    downvotes: 2,
    views: 234
  },
  {
    id: 2,
    title: 'Outdated Tax Rates in Income Tax Chapter',
    bookTitle: 'Taxation Laws and Practice',
    bookEdition: '15th Edition',
    publisher: 'Law Publications',
    isbn: '978-0-987654-32-1',
    pageNumber: 156,
    chapterSection: 'Chapter 8: Individual Income Tax',
    severity: 'Medium',
    status: 'Under Review',
    submittedBy: 'CA Rajesh Kumar',
    submitterImage: '/api/placeholder/60/60',
    submittedDate: '2024-01-20',
    verifiedBy: null,
    verifiedDate: null,
    category: 'Outdated Information',
    description: 'The tax slabs mentioned are from FY 2021-22 and do not reflect the current tax structure for FY 2023-24.',
    incorrectContent: 'Tax slab: ₹2.5 lakh to ₹5 lakh - 5%',
    correctContent: 'Tax slab: ₹3 lakh to ₹6 lakh - 5% (as per new tax regime)',
    evidence: [
      '/api/placeholder/600/400'
    ],
    references: [
      'Income Tax Act, 1961 - Latest Amendments',
      'Finance Act 2023 - Tax Slab Changes'
    ],
    impact: 'Students may calculate incorrect tax liability using outdated rates.',
    comments: 8,
    upvotes: 23,
    downvotes: 1,
    views: 156
  },
  {
    id: 3,
    title: 'Incorrect Accounting Standard Reference',
    bookTitle: 'Advanced Accounting Principles',
    bookEdition: '12th Edition',
    publisher: 'Professional Books',
    isbn: '978-0-456789-12-3',
    pageNumber: 89,
    chapterSection: 'Chapter 4: Revenue Recognition',
    severity: 'Low',
    status: 'Published',
    submittedBy: 'Dr. Sarah Chen',
    submitterImage: '/api/placeholder/60/60',
    submittedDate: '2024-01-10',
    verifiedBy: 'Dr. Emily Davis',
    verifiedDate: '2024-01-12',
    category: 'Reference Error',
    description: 'The text references AS-9 for revenue recognition, but it should reference Ind AS 115.',
    incorrectContent: 'As per AS-9, revenue should be recognized when...',
    correctContent: 'As per Ind AS 115, revenue should be recognized when...',
    evidence: [
      '/api/placeholder/600/400'
    ],
    references: [
      'Ind AS 115: Revenue from Contracts with Customers',
      'ICAI Guidance Note on Ind AS 115'
    ],
    impact: 'Minor confusion about applicable accounting standards.',
    comments: 5,
    upvotes: 18,
    downvotes: 0,
    views: 89
  }
];

const categories = [
  'All Categories',
  'Formula Error',
  'Outdated Information',
  'Reference Error',
  'Factual Error',
  'Calculation Error',
  'Typo/Grammar'
];

const severityLevels = [
  'All Severity',
  'High',
  'Medium',
  'Low'
];

const statusOptions = [
  'All Status',
  'Under Review',
  'Verified',
  'Published',
  'Rejected'
];

export default function HarshTruth() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedSeverity, setSelectedSeverity] = useState('All Severity');
  const [selectedStatus, setSelectedStatus] = useState('All Status');
  const [showSubmissionForm, setShowSubmissionForm] = useState(false);

  const filteredCorrections = corrections.filter(correction => {
    const matchesSearch = correction.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         correction.bookTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         correction.submittedBy.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All Categories' || correction.category === selectedCategory;
    const matchesSeverity = selectedSeverity === 'All Severity' || correction.severity === selectedSeverity;
    const matchesStatus = selectedStatus === 'All Status' || correction.status === selectedStatus;
    
    return matchesSearch && matchesCategory && matchesSeverity && matchesStatus;
  });

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'High': return 'bg-destructive text-destructive-foreground';
      case 'Medium': return 'bg-warning text-warning-foreground';
      case 'Low': return 'bg-success text-success-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Published': return 'bg-success text-success-foreground';
      case 'Verified': return 'bg-primary text-primary-foreground';
      case 'Under Review': return 'bg-warning text-warning-foreground';
      case 'Rejected': return 'bg-destructive text-destructive-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-padding section-harsh-truth">
        <div className="container-premium">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6">
              Harsh Truth
            </Badge>
            
            <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6 text-gradient-primary">
              Educational Content
              <span className="block">Corrections & Truth</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Documenting errors and inaccuracies in published educational materials. 
              Promoting transparency and accuracy in academic content through evidence-based corrections.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="btn-premium">
                <AlertTriangle className="mr-2 h-5 w-5" />
                Browse Corrections
              </Button>
              <Dialog open={showSubmissionForm} onOpenChange={setShowSubmissionForm}>
                <DialogTrigger asChild>
                  <Button size="lg" variant="outline" className="btn-outline-premium">
                    <Flag className="mr-2 h-5 w-5" />
                    Submit Correction
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Submit a Correction</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 mt-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium">Book Title</label>
                        <Input placeholder="Enter book title" />
                      </div>
                      <div>
                        <label className="text-sm font-medium">Edition</label>
                        <Input placeholder="e.g., 5th Edition" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium">Publisher</label>
                        <Input placeholder="Publisher name" />
                      </div>
                      <div>
                        <label className="text-sm font-medium">Page Number</label>
                        <Input placeholder="Page number" type="number" />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Chapter/Section</label>
                      <Input placeholder="e.g., Chapter 5: Financial Analysis" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium">Category</label>
                        <select className="w-full px-3 py-2 border rounded-md bg-background">
                          {categories.slice(1).map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="text-sm font-medium">Severity</label>
                        <select className="w-full px-3 py-2 border rounded-md bg-background">
                          {severityLevels.slice(1).map(sev => (
                            <option key={sev} value={sev}>{sev}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Description</label>
                      <Textarea placeholder="Describe the error or inaccuracy..." rows={3} />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Incorrect Content</label>
                      <Textarea placeholder="Quote the incorrect text..." rows={2} />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Correct Content</label>
                      <Textarea placeholder="Provide the correct information..." rows={2} />
                    </div>
                    <div>
                      <label className="text-sm font-medium">References</label>
                      <Textarea placeholder="List authoritative sources that support your correction..." rows={2} />
                    </div>
                    <div className="flex justify-end space-x-2 pt-4">
                      <Button variant="outline" onClick={() => setShowSubmissionForm(false)}>
                        Cancel
                      </Button>
                      <Button className="btn-premium">
                        Submit for Review
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding">
        <div className="container-premium">
          <Tabs defaultValue="corrections" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="corrections">Published Corrections</TabsTrigger>
              <TabsTrigger value="statistics">Statistics</TabsTrigger>
              <TabsTrigger value="guidelines">Submission Guidelines</TabsTrigger>
            </TabsList>

            {/* Corrections */}
            <TabsContent value="corrections" className="space-y-8">
              {/* Filters */}
              <div className="flex flex-col lg:flex-row gap-4 items-center p-6 bg-gradient-subtle rounded-lg">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search corrections, books, or authors..."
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
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>

                  <select 
                    value={selectedSeverity} 
                    onChange={(e) => setSelectedSeverity(e.target.value)}
                    className="px-3 py-2 border rounded-md bg-background"
                  >
                    {severityLevels.map(sev => (
                      <option key={sev} value={sev}>{sev}</option>
                    ))}
                  </select>

                  <select 
                    value={selectedStatus} 
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="px-3 py-2 border rounded-md bg-background"
                  >
                    {statusOptions.map(status => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Corrections List */}
              <div className="space-y-6">
                {filteredCorrections.map((correction) => (
                  <Card key={correction.id} className="card-premium">
                    <CardHeader className="pb-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-3">
                            <Badge className={getSeverityColor(correction.severity)}>
                              {correction.severity}
                            </Badge>
                            <Badge className={getStatusColor(correction.status)}>
                              {correction.status}
                            </Badge>
                            <Badge variant="outline">
                              {correction.category}
                            </Badge>
                          </div>
                          
                          <CardTitle className="text-xl mb-2 hover:text-primary transition-colors cursor-pointer">
                            {correction.title}
                          </CardTitle>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-muted-foreground">
                            <div>
                              <span className="font-medium">Book:</span> {correction.bookTitle} ({correction.bookEdition})
                            </div>
                            <div>
                              <span className="font-medium">Publisher:</span> {correction.publisher}
                            </div>
                            <div>
                              <span className="font-medium">Page:</span> {correction.pageNumber}
                            </div>
                            <div>
                              <span className="font-medium">Section:</span> {correction.chapterSection}
                            </div>
                          </div>
                        </div>
                        
                        <div className="text-right">
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
                            <div className="flex items-center space-x-1">
                              <Eye className="h-4 w-4" />
                              <span>{correction.views}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <MessageSquare className="h-4 w-4" />
                              <span>{correction.comments}</span>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Button variant="ghost" size="sm" className="text-success hover:text-success">
                              <ThumbsUp className="h-4 w-4 mr-1" />
                              {correction.upvotes}
                            </Button>
                            <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                              <ThumbsDown className="h-4 w-4 mr-1" />
                              {correction.downvotes}
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="space-y-4">
                      <CardDescription className="text-base">
                        {correction.description}
                      </CardDescription>
                      
                      {/* Incorrect vs Correct Content */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                          <div className="flex items-center space-x-2 mb-2">
                            <XCircle className="h-4 w-4 text-destructive" />
                            <span className="font-medium text-destructive">Incorrect Content</span>
                          </div>
                          <p className="text-sm font-mono bg-background p-2 rounded">
                            {correction.incorrectContent}
                          </p>
                        </div>
                        
                        <div className="p-4 bg-success/10 border border-success/20 rounded-lg">
                          <div className="flex items-center space-x-2 mb-2">
                            <CheckCircle className="h-4 w-4 text-success" />
                            <span className="font-medium text-success">Correct Content</span>
                          </div>
                          <p className="text-sm font-mono bg-background p-2 rounded">
                            {correction.correctContent}
                          </p>
                        </div>
                      </div>
                      
                      {/* Submitter Info */}
                      <div className="flex items-center justify-between pt-4 border-t">
                        <div className="flex items-center space-x-3">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={correction.submitterImage} />
                            <AvatarFallback>{correction.submittedBy.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          <div className="text-sm">
                            <div className="font-medium">Submitted by {correction.submittedBy}</div>
                            <div className="text-muted-foreground">
                              {new Date(correction.submittedDate).toLocaleDateString()}
                              {correction.verifiedBy && (
                                <span> • Verified by {correction.verifiedBy}</span>
                              )}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="outline" size="sm">
                                <Eye className="h-4 w-4 mr-2" />
                                View Details
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                              <DialogHeader>
                                <DialogTitle>{correction.title}</DialogTitle>
                              </DialogHeader>
                              <div className="space-y-6 mt-4">
                                <div className="grid grid-cols-2 gap-4 text-sm">
                                  <div><strong>Book:</strong> {correction.bookTitle}</div>
                                  <div><strong>Edition:</strong> {correction.bookEdition}</div>
                                  <div><strong>Publisher:</strong> {correction.publisher}</div>
                                  <div><strong>ISBN:</strong> {correction.isbn}</div>
                                  <div><strong>Page:</strong> {correction.pageNumber}</div>
                                  <div><strong>Section:</strong> {correction.chapterSection}</div>
                                </div>
                                
                                <div>
                                  <h4 className="font-semibold mb-2">Description</h4>
                                  <p>{correction.description}</p>
                                </div>
                                
                                <div>
                                  <h4 className="font-semibold mb-2">Impact</h4>
                                  <p>{correction.impact}</p>
                                </div>
                                
                                <div>
                                  <h4 className="font-semibold mb-2">References</h4>
                                  <ul className="list-disc list-inside space-y-1">
                                    {correction.references.map((ref, index) => (
                                      <li key={index} className="text-sm">{ref}</li>
                                    ))}
                                  </ul>
                                </div>
                                
                                {correction.evidence.length > 0 && (
                                  <div>
                                    <h4 className="font-semibold mb-2">Evidence</h4>
                                    <div className="grid grid-cols-2 gap-4">
                                      {correction.evidence.map((evidence, index) => (
                                        <img 
                                          key={index}
                                          src={evidence} 
                                          alt={`Evidence ${index + 1}`}
                                          className="w-full h-48 object-cover rounded-lg border"
                                        />
                                      ))}
                                    </div>
                                  </div>
                                )}
                              </div>
                            </DialogContent>
                          </Dialog>
                          
                          <Button variant="ghost" size="sm">
                            <Share2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Statistics */}
            <TabsContent value="statistics" className="space-y-8">
              <div className="text-center mb-12">
                <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
                  Correction Statistics
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Overview of corrections submitted and verified across different categories.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="card-premium text-center">
                  <CardContent className="p-6">
                    <div className="text-3xl font-bold text-primary mb-2">156</div>
                    <div className="text-muted-foreground">Total Corrections</div>
                  </CardContent>
                </Card>
                
                <Card className="card-premium text-center">
                  <CardContent className="p-6">
                    <div className="text-3xl font-bold text-success mb-2">89</div>
                    <div className="text-muted-foreground">Verified</div>
                  </CardContent>
                </Card>
                
                <Card className="card-premium text-center">
                  <CardContent className="p-6">
                    <div className="text-3xl font-bold text-warning mb-2">45</div>
                    <div className="text-muted-foreground">Under Review</div>
                  </CardContent>
                </Card>
                
                <Card className="card-premium text-center">
                  <CardContent className="p-6">
                    <div className="text-3xl font-bold text-secondary mb-2">67</div>
                    <div className="text-muted-foreground">Published</div>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card className="card-premium">
                  <CardHeader>
                    <CardTitle>Corrections by Category</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { category: 'Formula Error', count: 45, percentage: 29 },
                        { category: 'Outdated Information', count: 38, percentage: 24 },
                        { category: 'Reference Error', count: 32, percentage: 21 },
                        { category: 'Factual Error', count: 25, percentage: 16 },
                        { category: 'Calculation Error', count: 16, percentage: 10 }
                      ].map((item) => (
                        <div key={item.category} className="flex items-center justify-between">
                          <span className="text-sm">{item.category}</span>
                          <div className="flex items-center space-x-2">
                            <div className="w-24 bg-muted rounded-full h-2">
                              <div 
                                className="bg-primary h-2 rounded-full"
                                style={{ width: `${item.percentage}%` }}
                              />
                            </div>
                            <span className="text-sm font-medium w-8">{item.count}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="card-premium">
                  <CardHeader>
                    <CardTitle>Corrections by Severity</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { severity: 'High', count: 52, percentage: 33, color: 'bg-destructive' },
                        { severity: 'Medium', count: 67, percentage: 43, color: 'bg-warning' },
                        { severity: 'Low', count: 37, percentage: 24, color: 'bg-success' }
                      ].map((item) => (
                        <div key={item.severity} className="flex items-center justify-between">
                          <span className="text-sm">{item.severity}</span>
                          <div className="flex items-center space-x-2">
                            <div className="w-24 bg-muted rounded-full h-2">
                              <div 
                                className={`${item.color} h-2 rounded-full`}
                                style={{ width: `${item.percentage}%` }}
                              />
                            </div>
                            <span className="text-sm font-medium w-8">{item.count}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Guidelines */}
            <TabsContent value="guidelines" className="space-y-8">
              <div className="text-center mb-12">
                <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
                  Submission Guidelines
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Guidelines for submitting accurate and well-documented corrections.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card className="card-premium">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <CheckCircle className="h-5 w-5 text-success" />
                      <span>What to Include</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 text-sm">
                      <li className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                        <span>Complete book information (title, edition, publisher, ISBN)</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                        <span>Exact page number and section reference</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                        <span>Clear description of the error or inaccuracy</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                        <span>Quote the exact incorrect content from the book</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                        <span>Provide the correct information with proper formatting</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                        <span>Include authoritative references and sources</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                        <span>Upload clear images of the relevant pages (if possible)</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                        <span>Explain the potential impact of the error</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="card-premium">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <XCircle className="h-5 w-5 text-destructive" />
                      <span>What to Avoid</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 text-sm">
                      <li className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-destructive rounded-full mt-2 flex-shrink-0" />
                        <span>Submitting corrections without proper evidence</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-destructive rounded-full mt-2 flex-shrink-0" />
                        <span>Personal opinions or subjective interpretations</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-destructive rounded-full mt-2 flex-shrink-0" />
                        <span>Incomplete book information or vague references</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-destructive rounded-full mt-2 flex-shrink-0" />
                        <span>Duplicate submissions for the same error</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-destructive rounded-full mt-2 flex-shrink-0" />
                        <span>Corrections based on outdated or unreliable sources</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-destructive rounded-full mt-2 flex-shrink-0" />
                        <span>Inflammatory language or personal attacks</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>

              <Card className="card-premium">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <AlertCircle className="h-5 w-5 text-warning" />
                    <span>Review Process</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="w-12 h-12 bg-warning/20 rounded-full flex items-center justify-center mx-auto mb-3">
                        <Clock className="h-6 w-6 text-warning" />
                      </div>
                      <h4 className="font-semibold mb-2">1. Initial Review</h4>
                      <p className="text-sm text-muted-foreground">
                        Submissions are reviewed for completeness and basic accuracy within 48 hours.
                      </p>
                    </div>
                    
                    <div className="text-center">
                      <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-3">
                        <User className="h-6 w-6 text-primary" />
                      </div>
                      <h4 className="font-semibold mb-2">2. Expert Verification</h4>
                      <p className="text-sm text-muted-foreground">
                        Subject matter experts verify the correction and supporting evidence.
                      </p>
                    </div>
                    
                    <div className="text-center">
                      <div className="w-12 h-12 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-3">
                        <CheckCircle className="h-6 w-6 text-success" />
                      </div>
                      <h4 className="font-semibold mb-2">3. Publication</h4>
                      <p className="text-sm text-muted-foreground">
                        Verified corrections are published and made available to the community.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="card-premium">
                <CardHeader>
                  <CardTitle>Contact & Support</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Have questions about the submission process or need help with a correction?
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button variant="outline">
                      <MessageSquare className="mr-2 h-4 w-4" />
                      Contact Support
                    </Button>
                    <Button variant="outline">
                      <Download className="mr-2 h-4 w-4" />
                      Download Guidelines PDF
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
}