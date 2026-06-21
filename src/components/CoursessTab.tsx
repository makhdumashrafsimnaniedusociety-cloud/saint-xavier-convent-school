import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  BookOpen, Search, Filter, Star, Clock, Users, Award, X, ChevronRight,
  Code, Palette, Briefcase, Heart, ShoppingCart, GraduationCap, TrendingUp, Share2
} from 'lucide-react';

interface Course {
  id: number;
  name: string;
  category: string;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
  description: string;
  duration: string;
  students: number;
  rating: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
}

interface CoursesTabProps {
  theme?: 'original' | 'glassNavy' | 'sunriseOrange';
}

const COURSES_DATA: Course[] = [
  // Computer Courses
  { id: 1, name: 'Basic Computer Course', category: 'Computer', icon: <Code className="w-6 h-6" />, color: 'text-blue-500', bgColor: 'bg-blue-500/10', description: 'Fundamentals of computing and operating systems', duration: '4 weeks', students: 234, rating: 4.8, difficulty: 'Beginner' },
  { id: 2, name: 'Advanced Computer Application', category: 'Computer', icon: <Code className="w-6 h-6" />, color: 'text-blue-600', bgColor: 'bg-blue-500/10', description: 'Master advanced software applications', duration: '6 weeks', students: 189, rating: 4.7, difficulty: 'Advanced' },
  { id: 3, name: 'MS Office Professional', category: 'Computer', icon: <Code className="w-6 h-6" />, color: 'text-green-500', bgColor: 'bg-green-500/10', description: 'Word, Excel, PowerPoint and Outlook', duration: '5 weeks', students: 412, rating: 4.9, difficulty: 'Beginner' },
  { id: 4, name: 'Tally Prime with GST', category: 'Computer', icon: <Code className="w-6 h-6" />, color: 'text-purple-500', bgColor: 'bg-purple-500/10', description: 'Accounting with Tally ERP', duration: '6 weeks', students: 156, rating: 4.6, difficulty: 'Intermediate' },
  { id: 5, name: 'Computer Hardware & Networking', category: 'Computer', icon: <Code className="w-6 h-6" />, color: 'text-orange-500', bgColor: 'bg-orange-500/10', description: 'Hardware troubleshooting and network setup', duration: '8 weeks', students: 98, rating: 4.5, difficulty: 'Intermediate' },
  { id: 6, name: 'Data Entry Operator', category: 'Computer', icon: <Code className="w-6 h-6" />, color: 'text-pink-500', bgColor: 'bg-pink-500/10', description: 'Speed and accuracy in data entry', duration: '4 weeks', students: 267, rating: 4.7, difficulty: 'Beginner' },
  { id: 7, name: 'DTP (Desktop Publishing)', category: 'Computer', icon: <Code className="w-6 h-6" />, color: 'text-red-500', bgColor: 'bg-red-500/10', description: 'Professional publishing and design software', duration: '5 weeks', students: 145, rating: 4.6, difficulty: 'Beginner' },
  { id: 8, name: 'Graphic Designing', category: 'Computer', icon: <Palette className="w-6 h-6" />, color: 'text-indigo-500', bgColor: 'bg-indigo-500/10', description: 'Adobe Creative Suite mastery', duration: '10 weeks', students: 234, rating: 4.8, difficulty: 'Intermediate' },
  { id: 9, name: 'AutoCAD Designing', category: 'Computer', icon: <Code className="w-6 h-6" />, color: 'text-cyan-500', bgColor: 'bg-cyan-500/10', description: '2D and 3D design with AutoCAD', duration: '8 weeks', students: 112, rating: 4.7, difficulty: 'Intermediate' },
  { id: 10, name: 'Cyber Security Basics', category: 'Computer', icon: <Code className="w-6 h-6" />, color: 'text-red-600', bgColor: 'bg-red-500/10', description: 'Network security and ethical hacking basics', duration: '6 weeks', students: 178, rating: 4.9, difficulty: 'Intermediate' },

  // Digital Marketing Courses
  { id: 11, name: 'Digital Marketing', category: 'Digital Marketing', icon: <TrendingUp className="w-6 h-6" />, color: 'text-green-600', bgColor: 'bg-green-500/10', description: 'Complete digital marketing strategies', duration: '7 weeks', students: 456, rating: 4.8, difficulty: 'Beginner' },
  { id: 12, name: 'Social Media Marketing', category: 'Digital Marketing', icon: <Share2 className="w-6 h-6" />, color: 'text-pink-600', bgColor: 'bg-pink-500/10', description: 'Master Facebook, Instagram, Twitter', duration: '6 weeks', students: 523, rating: 4.9, difficulty: 'Beginner' },
  { id: 13, name: 'SEO (Search Engine Optimization)', category: 'Digital Marketing', icon: <TrendingUp className="w-6 h-6" />, color: 'text-blue-600', bgColor: 'bg-blue-500/10', description: 'Organic search engine optimization', duration: '8 weeks', students: 342, rating: 4.7, difficulty: 'Intermediate' },
  { id: 14, name: 'Google Ads Management', category: 'Digital Marketing', icon: <Code className="w-6 h-6" />, color: 'text-yellow-500', bgColor: 'bg-yellow-500/10', description: 'PPC and Google Ads campaigns', duration: '5 weeks', students: 267, rating: 4.8, difficulty: 'Beginner' },
  { id: 15, name: 'Content Marketing', category: 'Digital Marketing', icon: <BookOpen className="w-6 h-6" />, color: 'text-purple-600', bgColor: 'bg-purple-500/10', description: 'Create engaging content strategies', duration: '6 weeks', students: 298, rating: 4.6, difficulty: 'Intermediate' },
  { id: 16, name: 'Email Marketing', category: 'Digital Marketing', icon: <Code className="w-6 h-6" />, color: 'text-orange-600', bgColor: 'bg-orange-500/10', description: 'Email campaigns and automation', duration: '4 weeks', students: 189, rating: 4.7, difficulty: 'Beginner' },
  { id: 17, name: 'Affiliate Marketing', category: 'Digital Marketing', icon: <TrendingUp className="w-6 h-6" />, color: 'text-green-700', bgColor: 'bg-green-500/10', description: 'Build profitable affiliate programs', duration: '5 weeks', students: 134, rating: 4.5, difficulty: 'Advanced' },
  { id: 18, name: 'YouTube Marketing', category: 'Digital Marketing', icon: <Code className="w-6 h-6" />, color: 'text-red-600', bgColor: 'bg-red-500/10', description: 'Channel growth and monetization', duration: '6 weeks', students: 245, rating: 4.8, difficulty: 'Intermediate' },
  { id: 19, name: 'E-Commerce Management', category: 'Digital Marketing', icon: <ShoppingCart className="w-6 h-6" />, color: 'text-blue-700', bgColor: 'bg-blue-500/10', description: 'Online store setup and optimization', duration: '7 weeks', students: 178, rating: 4.7, difficulty: 'Intermediate' },
  { id: 20, name: 'Influencer Marketing', category: 'Digital Marketing', icon: <Award className="w-6 h-6" />, color: 'text-pink-700', bgColor: 'bg-pink-500/10', description: 'Collaborate with influencers', duration: '5 weeks', students: 156, rating: 4.6, difficulty: 'Intermediate' },

  // Web Development Courses
  { id: 21, name: 'Web Designing', category: 'Web Development', icon: <Palette className="w-6 h-6" />, color: 'text-purple-500', bgColor: 'bg-purple-500/10', description: 'Modern web design principles', duration: '6 weeks', students: 267, rating: 4.8, difficulty: 'Beginner' },
  { id: 22, name: 'HTML & CSS Development', category: 'Web Development', icon: <Code className="w-6 h-6" />, color: 'text-red-500', bgColor: 'bg-red-500/10', description: 'Frontend fundamentals', duration: '4 weeks', students: 512, rating: 4.9, difficulty: 'Beginner' },
  { id: 23, name: 'JavaScript Programming', category: 'Web Development', icon: <Code className="w-6 h-6" />, color: 'text-yellow-600', bgColor: 'bg-yellow-500/10', description: 'Interactive web development', duration: '8 weeks', students: 389, rating: 4.8, difficulty: 'Intermediate' },
  { id: 24, name: 'WordPress Development', category: 'Web Development', icon: <Code className="w-6 h-6" />, color: 'text-blue-600', bgColor: 'bg-blue-500/10', description: 'WordPress themes and plugins', duration: '5 weeks', students: 234, rating: 4.7, difficulty: 'Beginner' },
  { id: 25, name: 'Responsive Website Design', category: 'Web Development', icon: <Palette className="w-6 h-6" />, color: 'text-green-500', bgColor: 'bg-green-500/10', description: 'Mobile-first design approach', duration: '5 weeks', students: 198, rating: 4.8, difficulty: 'Intermediate' },
  { id: 26, name: 'Front-End Development', category: 'Web Development', icon: <Code className="w-6 h-6" />, color: 'text-indigo-600', bgColor: 'bg-indigo-500/10', description: 'React, Vue, Angular frameworks', duration: '10 weeks', students: 156, rating: 4.7, difficulty: 'Advanced' },
  { id: 27, name: 'UI/UX Design', category: 'Web Development', icon: <Palette className="w-6 h-6" />, color: 'text-pink-600', bgColor: 'bg-pink-500/10', description: 'User interface and experience design', duration: '8 weeks', students: 212, rating: 4.9, difficulty: 'Intermediate' },
  { id: 28, name: 'Shopify Website Design', category: 'Web Development', icon: <ShoppingCart className="w-6 h-6" />, color: 'text-green-600', bgColor: 'bg-green-500/10', description: 'E-commerce with Shopify', duration: '6 weeks', students: 145, rating: 4.6, difficulty: 'Beginner' },
  { id: 29, name: 'Web Application Development', category: 'Web Development', icon: <Code className="w-6 h-6" />, color: 'text-blue-700', bgColor: 'bg-blue-500/10', description: 'Full-stack web applications', duration: '12 weeks', students: 98, rating: 4.8, difficulty: 'Advanced' },
  { id: 30, name: 'Freelancing for Web Designers', category: 'Web Development', icon: <Briefcase className="w-6 h-6" />, color: 'text-orange-600', bgColor: 'bg-orange-500/10', description: 'Build freelance career', duration: '4 weeks', students: 189, rating: 4.7, difficulty: 'Beginner' },

  // Art & Craft Courses
  { id: 31, name: 'Drawing & Sketching', category: 'Art & Craft', icon: <Palette className="w-6 h-6" />, color: 'text-amber-600', bgColor: 'bg-amber-500/10', description: 'Basic to advanced drawing techniques', duration: '8 weeks', students: 145, rating: 4.7, difficulty: 'Beginner' },
  { id: 32, name: 'Painting & Color Theory', category: 'Art & Craft', icon: <Palette className="w-6 h-6" />, color: 'text-pink-500', bgColor: 'bg-pink-500/10', description: 'Oil, acrylic, watercolor painting', duration: '10 weeks', students: 123, rating: 4.8, difficulty: 'Beginner' },
  { id: 33, name: 'Fabric Painting', category: 'Art & Craft', icon: <Palette className="w-6 h-6" />, color: 'text-purple-600', bgColor: 'bg-purple-500/10', description: 'Paint on textiles and fabrics', duration: '4 weeks', students: 87, rating: 4.6, difficulty: 'Beginner' },
  { id: 34, name: 'Glass Painting', category: 'Art & Craft', icon: <Palette className="w-6 h-6" />, color: 'text-cyan-500', bgColor: 'bg-cyan-500/10', description: 'Decorative glass art', duration: '5 weeks', students: 67, rating: 4.5, difficulty: 'Beginner' },
  { id: 35, name: 'Pottery & Clay Modelling', category: 'Art & Craft', icon: <Palette className="w-6 h-6" />, color: 'text-orange-700', bgColor: 'bg-orange-500/10', description: 'Hands-on pottery techniques', duration: '8 weeks', students: 102, rating: 4.7, difficulty: 'Beginner' },
  { id: 36, name: 'Paper Craft Making', category: 'Art & Craft', icon: <Palette className="w-6 h-6" />, color: 'text-yellow-600', bgColor: 'bg-yellow-500/10', description: 'Creative paper projects', duration: '4 weeks', students: 156, rating: 4.6, difficulty: 'Beginner' },
  { id: 37, name: 'Waste Material Craft', category: 'Art & Craft', icon: <Palette className="w-6 h-6" />, color: 'text-green-700', bgColor: 'bg-green-500/10', description: 'Upcycling and eco-friendly crafts', duration: '5 weeks', students: 178, rating: 4.8, difficulty: 'Beginner' },
  { id: 38, name: 'Candle Making', category: 'Art & Craft', icon: <Palette className="w-6 h-6" />, color: 'text-red-500', bgColor: 'bg-red-500/10', description: 'Create decorative candles', duration: '3 weeks', students: 134, rating: 4.7, difficulty: 'Beginner' },
  { id: 39, name: 'Handmade Gift Making', category: 'Art & Craft', icon: <Palette className="w-6 h-6" />, color: 'text-pink-600', bgColor: 'bg-pink-500/10', description: 'DIY gift ideas and packaging', duration: '4 weeks', students: 201, rating: 4.7, difficulty: 'Beginner' },
  { id: 40, name: 'Decorative Item Making', category: 'Art & Craft', icon: <Palette className="w-6 h-6" />, color: 'text-purple-500', bgColor: 'bg-purple-500/10', description: 'Home decoration projects', duration: '5 weeks', students: 145, rating: 4.6, difficulty: 'Beginner' },

  // Cookery Courses
  { id: 41, name: 'Cookery & Baking', category: 'Cookery', icon: <Heart className="w-6 h-6" />, color: 'text-orange-600', bgColor: 'bg-orange-500/10', description: 'Cooking and baking fundamentals', duration: '6 weeks', students: 234, rating: 4.8, difficulty: 'Beginner' },
  { id: 42, name: 'Bakery Products Making', category: 'Cookery', icon: <Heart className="w-6 h-6" />, color: 'text-amber-600', bgColor: 'bg-amber-500/10', description: 'Professional bakery techniques', duration: '8 weeks', students: 145, rating: 4.7, difficulty: 'Intermediate' },
  { id: 43, name: 'Cake Decoration', category: 'Cookery', icon: <Heart className="w-6 h-6" />, color: 'text-pink-600', bgColor: 'bg-pink-500/10', description: 'Professional cake decorating', duration: '6 weeks', students: 189, rating: 4.9, difficulty: 'Intermediate' },
  { id: 44, name: 'Fast Food Preparation', category: 'Cookery', icon: <Heart className="w-6 h-6" />, color: 'text-red-600', bgColor: 'bg-red-500/10', description: 'Quick and easy meal prep', duration: '4 weeks', students: 267, rating: 4.6, difficulty: 'Beginner' },
  { id: 45, name: 'Indian Cuisine Cooking', category: 'Cookery', icon: <Heart className="w-6 h-6" />, color: 'text-yellow-600', bgColor: 'bg-yellow-500/10', description: 'Traditional Indian recipes', duration: '7 weeks', students: 312, rating: 4.8, difficulty: 'Beginner' },
  { id: 46, name: 'Continental Cooking', category: 'Cookery', icon: <Heart className="w-6 h-6" />, color: 'text-blue-600', bgColor: 'bg-blue-500/10', description: 'European and international cuisine', duration: '8 weeks', students: 134, rating: 4.7, difficulty: 'Intermediate' },
  { id: 47, name: 'Chocolate Making', category: 'Cookery', icon: <Heart className="w-6 h-6" />, color: 'text-amber-900', bgColor: 'bg-amber-500/10', description: 'Artisanal chocolate creation', duration: '5 weeks', students: 98, rating: 4.8, difficulty: 'Intermediate' },
  { id: 48, name: 'Pickle & Papad Making', category: 'Cookery', icon: <Heart className="w-6 h-6" />, color: 'text-green-700', bgColor: 'bg-green-500/10', description: 'Traditional preservation methods', duration: '4 weeks', students: 156, rating: 4.6, difficulty: 'Beginner' },
  { id: 49, name: 'Food Production Assistant', category: 'Cookery', icon: <Heart className="w-6 h-6" />, color: 'text-orange-700', bgColor: 'bg-orange-500/10', description: 'Commercial food production', duration: '6 weeks', students: 112, rating: 4.5, difficulty: 'Intermediate' },
  { id: 50, name: 'Catering Management Basics', category: 'Cookery', icon: <Heart className="w-6 h-6" />, color: 'text-red-700', bgColor: 'bg-red-500/10', description: 'Event catering management', duration: '5 weeks', students: 89, rating: 4.7, difficulty: 'Intermediate' },

  // Mehndi Courses
  { id: 51, name: 'Basic Mehndi Art', category: 'Mehndi', icon: <Palette className="w-6 h-6" />, color: 'text-red-600', bgColor: 'bg-red-500/10', description: 'Mehndi patterns and basics', duration: '4 weeks', students: 178, rating: 4.7, difficulty: 'Beginner' },
  { id: 52, name: 'Bridal Mehndi Design', category: 'Mehndi', icon: <Palette className="w-6 h-6" />, color: 'text-pink-600', bgColor: 'bg-pink-500/10', description: 'Bridal and ceremonial designs', duration: '6 weeks', students: 145, rating: 4.9, difficulty: 'Intermediate' },
  { id: 53, name: 'Arabic Mehndi Design', category: 'Mehndi', icon: <Palette className="w-6 h-6" />, color: 'text-amber-700', bgColor: 'bg-amber-500/10', description: 'Arabic style mehndi', duration: '5 weeks', students: 112, rating: 4.8, difficulty: 'Beginner' },
  { id: 54, name: 'Indo-Arabic Mehndi Design', category: 'Mehndi', icon: <Palette className="w-6 h-6" />, color: 'text-orange-600', bgColor: 'bg-orange-500/10', description: 'Fusion mehndi designs', duration: '5 weeks', students: 98, rating: 4.7, difficulty: 'Intermediate' },
  { id: 55, name: 'Traditional Indian Mehndi', category: 'Mehndi', icon: <Palette className="w-6 h-6" />, color: 'text-red-700', bgColor: 'bg-red-500/10', description: 'Traditional Indian styles', duration: '6 weeks', students: 134, rating: 4.6, difficulty: 'Beginner' },
  { id: 56, name: 'Professional Mehndi Artist Course', category: 'Mehndi', icon: <Palette className="w-6 h-6" />, color: 'text-pink-700', bgColor: 'bg-pink-500/10', description: 'Professional mehndi artistry', duration: '8 weeks', students: 87, rating: 4.8, difficulty: 'Advanced' },

  // Beauty & Fashion Courses
  { id: 57, name: 'Nail Art & Decoration', category: 'Beauty & Fashion', icon: <Palette className="w-6 h-6" />, color: 'text-pink-500', bgColor: 'bg-pink-500/10', description: 'Creative nail designs', duration: '4 weeks', students: 223, rating: 4.7, difficulty: 'Beginner' },
  { id: 58, name: 'Beauty Parlour Course', category: 'Beauty & Fashion', icon: <Heart className="w-6 h-6" />, color: 'text-rose-600', bgColor: 'bg-rose-500/10', description: 'Complete beauty services', duration: '10 weeks', students: 267, rating: 4.8, difficulty: 'Beginner' },
  { id: 59, name: 'Fashion Designing', category: 'Fashion', icon: <Palette className="w-6 h-6" />, color: 'text-purple-600', bgColor: 'bg-purple-500/10', description: 'Fashion design and tailoring', duration: '12 weeks', students: 189, rating: 4.9, difficulty: 'Intermediate' },
  { id: 60, name: 'Boutique Management', category: 'Fashion', icon: <Briefcase className="w-6 h-6" />, color: 'text-indigo-600', bgColor: 'bg-indigo-500/10', description: 'Boutique business management', duration: '6 weeks', students: 112, rating: 4.6, difficulty: 'Intermediate' },
  { id: 61, name: 'Tailoring & Dress Making', category: 'Fashion', icon: <Palette className="w-6 h-6" />, color: 'text-blue-600', bgColor: 'bg-blue-500/10', description: 'Professional tailoring skills', duration: '8 weeks', students: 156, rating: 4.7, difficulty: 'Beginner' },
  { id: 62, name: 'Jewellery Designing', category: 'Fashion', icon: <Palette className="w-6 h-6" />, color: 'text-yellow-600', bgColor: 'bg-yellow-500/10', description: 'Jewelry design and crafting', duration: '8 weeks', students: 98, rating: 4.8, difficulty: 'Intermediate' },

  // Media Courses
  { id: 63, name: 'Photography & Photo Editing', category: 'Media', icon: <Code className="w-6 h-6" />, color: 'text-purple-700', bgColor: 'bg-purple-500/10', description: 'Photography and image editing', duration: '8 weeks', students: 201, rating: 4.8, difficulty: 'Beginner' },
  { id: 64, name: 'Video Editing', category: 'Media', icon: <Code className="w-6 h-6" />, color: 'text-red-700', bgColor: 'bg-red-500/10', description: 'Professional video editing', duration: '10 weeks', students: 167, rating: 4.9, difficulty: 'Intermediate' },

  // Soft Skills
  { id: 65, name: 'Spoken English & Personality Development', category: 'Soft Skills', icon: <GraduationCap className="w-6 h-6" />, color: 'text-green-600', bgColor: 'bg-green-500/10', description: 'Communication and personality skills', duration: '6 weeks', students: 534, rating: 4.9, difficulty: 'Beginner' },
];

const CATEGORIES = ['All', 'Computer', 'Digital Marketing', 'Web Development', 'Art & Craft', 'Cookery', 'Mehndi', 'Beauty & Fashion', 'Fashion', 'Media', 'Soft Skills'];

export default function CoursesTab({ theme = 'glassNavy' }: CoursesTabProps) {
  const isGlass = theme === 'glassNavy';
  const { t } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const filteredCourses = COURSES_DATA.filter(course => {
    const matchCategory = selectedCategory === 'All' || course.category === selectedCategory;
    const matchSearch = course.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                       course.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch(difficulty) {
      case 'Beginner': return 'bg-green-500/20 text-green-600';
      case 'Intermediate': return 'bg-yellow-500/20 text-yellow-600';
      case 'Advanced': return 'bg-red-500/20 text-red-600';
      default: return 'bg-gray-500/20 text-gray-600';
    }
  };

  return (
    <div className={`rounded-3xl overflow-hidden ${isGlass ? 'text-[#431407]' : 'text-white'}`}>
      {/* Header Section */}
      <div className={`relative px-8 py-16 flex flex-col items-center justify-center text-center overflow-hidden ${isGlass ? 'bg-gradient-to-br from-blue-100 to-purple-100' : 'bg-gradient-to-br from-blue-950 to-purple-950'}`}>
        <div className="relative z-10 flex flex-col items-center max-w-3xl">
          <BookOpen className={`w-14 h-14 mb-4 ${isGlass ? 'text-blue-600' : 'text-blue-400'}`} />
          <h1 className="text-4xl md:text-5xl font-black mb-4">Skill Development Courses</h1>
          <p className="text-lg opacity-80 mb-8 font-medium">Explore 65+ professional courses across 11 categories. Learn, grow, and succeed with our comprehensive curriculum.</p>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className={`px-8 py-8 border-b ${isGlass ? 'bg-white/60 border-gray-200' : 'bg-[#1C1C1F] border-[#2C2C2E]'}`}>
        {/* Search Bar */}
        <div className="mb-6 relative">
          <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${isGlass ? 'text-gray-400' : 'text-gray-500'}`} />
          <input
            type="text"
            placeholder="Search courses..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full pl-10 pr-4 py-3 rounded-xl border transition-all ${
              isGlass 
                ? 'bg-white border-gray-200 text-[#431407] placeholder-gray-400' 
                : 'bg-[#0F0F12] border-[#2C2C2E] text-white placeholder-gray-500'
            } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
          />
        </div>

        {/* Category Filter */}
        <div className="flex items-center gap-2 mb-2">
          <Filter className="w-4 h-4" />
          <span className="text-sm font-bold">Filter by Category:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
                selectedCategory === cat
                  ? isGlass
                    ? 'bg-blue-600 text-white'
                    : 'bg-blue-600 text-white'
                  : isGlass
                    ? 'bg-gray-200 text-[#431407] hover:bg-gray-300'
                    : 'bg-[#2C2C2E] text-gray-300 hover:bg-[#3C3C3E]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Courses Grid */}
      <div className={`px-8 py-12 ${isGlass ? 'bg-white/60' : 'bg-[#0F0F12]'}`}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              onClick={() => setSelectedCourse(course)}
              className={`group p-6 rounded-2xl border transition-all cursor-pointer hover:shadow-2xl hover:-translate-y-1 ${
                isGlass
                  ? `${course.bgColor} border-gray-200 bg-white hover:bg-gradient-to-br hover:from-white hover:to-blue-50`
                  : `${course.bgColor} border-[#2C2C2E] bg-[#1C1C1F] hover:border-blue-500/50`
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-xl ${course.bgColor}`}>
                  <div className={course.color}>
                    {course.icon}
                  </div>
                </div>
                <Star className="w-5 h-5 text-amber-500 fill-amber-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              
              <h3 className="font-black text-lg mb-2 line-clamp-2">{course.name}</h3>
              <p className={`text-sm mb-4 leading-relaxed ${isGlass ? 'text-gray-600' : 'text-gray-400'}`}>
                {course.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                <span className={`text-xs font-bold px-2 py-1 rounded-full ${getDifficultyColor(course.difficulty)}`}>
                  {course.difficulty}
                </span>
                <span className={`text-xs font-bold px-2 py-1 rounded-full ${isGlass ? 'bg-orange-100 text-orange-700' : 'bg-orange-900/30 text-orange-400'}`}>
                  {course.category}
                </span>
              </div>

              <div className={`flex items-center justify-between text-xs font-bold mb-4 pt-4 border-t ${isGlass ? 'border-gray-200 text-gray-600' : 'border-[#2C2C2E] text-gray-500'}`}>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {course.duration}
                </div>
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  {course.students}
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                  {course.rating}
                </div>
              </div>

              <button className={`w-full py-2 rounded-lg font-bold flex items-center justify-center gap-2 transition-all ${
                isGlass
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'bg-blue-600/80 text-white hover:bg-blue-600'
              }`}>
                Enroll Now
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className={`w-16 h-16 mx-auto mb-4 opacity-30 ${isGlass ? 'text-[#431407]' : 'text-white'}`} />
            <p className="text-lg font-bold mb-2">No courses found</p>
            <p className={`text-sm ${isGlass ? 'text-gray-600' : 'text-gray-400'}`}>Try adjusting your search or category filters</p>
          </div>
        )}

        {/* Summary Stats */}
        <div className={`grid grid-cols-3 gap-4 mt-12 p-6 rounded-2xl border ${
          isGlass
            ? 'bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200'
            : 'bg-gradient-to-r from-blue-950/40 to-purple-950/40 border-[#2C2C2E]'
        }`}>
          <div className="text-center">
            <div className="text-3xl font-black text-blue-600">{filteredCourses.length}</div>
            <div className={`text-xs font-bold ${isGlass ? 'text-gray-600' : 'text-gray-400'}`}>Courses</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-black text-purple-600">{CATEGORIES.length - 1}</div>
            <div className={`text-xs font-bold ${isGlass ? 'text-gray-600' : 'text-gray-400'}`}>Categories</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-black text-green-600">{filteredCourses.reduce((sum, c) => sum + c.students, 0).toLocaleString()}</div>
            <div className={`text-xs font-bold ${isGlass ? 'text-gray-600' : 'text-gray-400'}`}>Enrolled</div>
          </div>
        </div>
      </div>

      {/* Course Detail Modal */}
      {selectedCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className={`max-w-2xl w-full rounded-3xl overflow-hidden border max-h-[90vh] overflow-y-auto ${
            isGlass
              ? 'bg-white border-gray-200'
              : 'bg-[#1C1C1F] border-[#2C2C2E]'
          }`}>
            <div className={`p-6 border-b flex items-center justify-between sticky top-0 ${
              isGlass ? 'bg-white border-gray-200' : 'bg-[#18181B] border-[#2C2C2E]'
            }`}>
              <h2 className="text-2xl font-black">{selectedCourse.name}</h2>
              <button
                onClick={() => setSelectedCourse(null)}
                className={`p-2 rounded-lg transition-all ${isGlass ? 'hover:bg-gray-100' : 'hover:bg-[#2C2C2E]'}`}
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="flex items-start gap-4">
                <div className={`p-4 rounded-xl ${selectedCourse.bgColor}`}>
                  <div className={`${selectedCourse.color} w-8 h-8`}>
                    {selectedCourse.icon}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-bold text-blue-600 mb-1">{selectedCourse.category}</p>
                  <p className={`${isGlass ? 'text-gray-600' : 'text-gray-400'}`}>{selectedCourse.description}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className={`p-4 rounded-xl ${isGlass ? 'bg-gray-50' : 'bg-[#0F0F12]'}`}>
                  <p className="text-xs font-bold uppercase opacity-60 mb-2">Duration</p>
                  <p className="text-lg font-black">{selectedCourse.duration}</p>
                </div>
                <div className={`p-4 rounded-xl ${isGlass ? 'bg-gray-50' : 'bg-[#0F0F12]'}`}>
                  <p className="text-xs font-bold uppercase opacity-60 mb-2">Difficulty</p>
                  <p className={`text-lg font-black px-2 py-1 rounded w-fit ${getDifficultyColor(selectedCourse.difficulty)}`}>
                    {selectedCourse.difficulty}
                  </p>
                </div>
                <div className={`p-4 rounded-xl ${isGlass ? 'bg-gray-50' : 'bg-[#0F0F12]'}`}>
                  <p className="text-xs font-bold uppercase opacity-60 mb-2">Enrolled</p>
                  <p className="text-lg font-black">{selectedCourse.students} Students</p>
                </div>
                <div className={`p-4 rounded-xl ${isGlass ? 'bg-gray-50' : 'bg-[#0F0F12]'}`}>
                  <p className="text-xs font-bold uppercase opacity-60 mb-2">Rating</p>
                  <p className="text-lg font-black flex items-center gap-1">
                    <Star className="w-5 h-5 fill-amber-500 text-amber-500" />
                    {selectedCourse.rating}
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t flex gap-3">
                <button className={`flex-1 py-3 rounded-xl font-bold transition-all ${
                  isGlass
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}>
                  Enroll in Course
                </button>
                <button className={`flex-1 py-3 rounded-xl font-bold border transition-all ${
                  isGlass
                    ? 'bg-white border-gray-200 text-[#431407] hover:bg-gray-50'
                    : 'bg-[#0F0F12] border-[#2C2C2E] text-white hover:bg-[#18181B]'
                }`}>
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
