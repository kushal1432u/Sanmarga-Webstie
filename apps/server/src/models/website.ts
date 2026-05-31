import mongoose, { Schema, Document } from 'mongoose';

// ═══════════════════════════════════════════════════
// ABOUT SECTION
// ═══════════════════════════════════════════════════

export interface IAbout extends Document {
  imageUrl: string;
}

const AboutSchema = new Schema<IAbout>({
  imageUrl: { type: String, default: '' },
}, { timestamps: true });

export const About = mongoose.model<IAbout>('About', AboutSchema);

// ═══════════════════════════════════════════════════
// HERO SLIDE (HOMEPAGE)
// ═══════════════════════════════════════════════════

export interface IHeroSlide extends Document {
  title: string;
  subtitle?: string;
  mediaUrl: string;
  mediaType: 'image' | 'video';
  ctaText?: string;
  ctaLink?: string;
  order: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const HeroSlideSchema = new Schema<IHeroSlide>({
  title: { type: String, required: true },
  subtitle: String,
  mediaUrl: { type: String, required: true },
  mediaType: { type: String, enum: ['image', 'video'], default: 'image' },
  ctaText: String,
  ctaLink: String,
  order: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

export const HeroSlide = mongoose.model<IHeroSlide>('HeroSlide', HeroSlideSchema);


// ═══════════════════════════════════════════════════
// FACULTY
// ═══════════════════════════════════════════════════

export interface IFaculty extends Document {
  name: string;
  designation: string;
  staffType: 'teaching' | 'non-teaching' | 'supporting';
  department: string;
  qualification: string;
  experience: string;
  email: string;
  phone?: string;
  image?: string;
  specialization?: string;
  linkedIn?: string;
  order: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const FacultySchema = new Schema<IFaculty>({
  name: { type: String, required: true },
  designation: { type: String },
  staffType: { type: String, enum: ['teaching', 'non-teaching', 'supporting'], default: 'teaching' },
  department: { type: String, index: true },
  qualification: { type: String },
  experience: { type: String },
  email: { type: String },
  phone: String,
  image: String,
  specialization: String,
  linkedIn: String,
  order: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

export const Faculty = mongoose.model<IFaculty>('Faculty', FacultySchema);

// ═══════════════════════════════════════════════════
// RESULT
// ═══════════════════════════════════════════════════

export interface IResult extends Document {
  studentName: string;
  stream: string;
  year: string;
  percentage: number;
  rank?: string;
  photo?: string;
  achievement?: string;
  examType: 'I PUC' | 'II PUC' | 'Board' | 'Competitive';
  subject?: string;
  marks?: string;
  isTopper: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ResultSchema = new Schema<IResult>({
  studentName: { type: String, required: true },
  stream: { type: String, required: true },
  year: { type: String, required: true, index: true },
  percentage: { type: Number, required: true },
  rank: String,
  photo: String,
  achievement: String,
  examType: { type: String, enum: ['I PUC', 'II PUC', 'Board', 'Competitive'], default: 'II PUC' },
  subject: String,
  marks: String,
  isTopper: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

export const Result = mongoose.model<IResult>('Result', ResultSchema);

// ═══════════════════════════════════════════════════
// BATCH RESULT SUMMARY
// ═══════════════════════════════════════════════════

export interface IBatchResultSummary extends Document {
  year: string;
  examType: 'I PUC' | 'II PUC';
  totalStudents: number;
  distinctions: number;
  above95: number;
  above90: number;
  stateRanks: Array<{ rank: number; marks: number; noOfStudents: number }>;
  centums: Array<{ subject: string; count: number }>;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const BatchResultSummarySchema = new Schema<IBatchResultSummary>({
  year: { type: String, required: true },
  examType: { type: String, enum: ['I PUC', 'II PUC'], required: true },
  totalStudents: { type: Number, default: 0 },
  distinctions: { type: Number, default: 0 },
  above95: { type: Number, default: 0 },
  above90: { type: Number, default: 0 },
  stateRanks: [{
    rank: Number,
    marks: Number,
    noOfStudents: Number
  }],
  centums: [{
    subject: String,
    count: Number
  }],
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

export const BatchResultSummary = mongoose.model<IBatchResultSummary>('BatchResultSummary', BatchResultSummarySchema);

// ═══════════════════════════════════════════════════
// TESTIMONIAL
// ═══════════════════════════════════════════════════

export interface ITestimonial extends Document {
  name: string;
  role: string;
  batch?: string;
  company?: string;
  quote: string;
  rating: number;
  photo?: string;
  type: 'student' | 'parent' | 'alumni';
  order: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const TestimonialSchema = new Schema<ITestimonial>({
  name: { type: String, required: true },
  role: { type: String, required: true },
  batch: String,
  company: String,
  quote: { type: String, required: true },
  rating: { type: Number, default: 5, min: 1, max: 5 },
  photo: String,
  type: { type: String, enum: ['student', 'parent', 'alumni'], default: 'student' },
  order: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

export const Testimonial = mongoose.model<ITestimonial>('Testimonial', TestimonialSchema);

// ═══════════════════════════════════════════════════
// MANAGEMENT
// ═══════════════════════════════════════════════════

export interface IManagement extends Document {
  name: string;
  designation: string;
  message: string;
  bio?: string;
  photo?: string;
  email?: string;
  linkedIn?: string;
  order: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ManagementSchema = new Schema<IManagement>({
  name: { type: String, required: true },
  designation: { type: String, required: true },
  message: { type: String, required: true },
  bio: String,
  photo: String,
  email: String,
  linkedIn: String,
  order: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

export const Management = mongoose.model<IManagement>('Management', ManagementSchema);

// ═══════════════════════════════════════════════════
// EVENT
// ═══════════════════════════════════════════════════

export interface IEvent extends Document {
  title: string;
  description: string;
  date: Date;
  endDate?: Date;
  venue: string;
  category: 'cultural' | 'sports' | 'college';
  images?: string[];
  organizer?: string;
  registrationLink?: string;
  isPast: boolean;
  isFeatured: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const EventSchema = new Schema<IEvent>({
  title: { type: String, required: true },
  description: { type: String, required: true },
  date: { type: Date, required: true },
  endDate: Date,
  venue: { type: String, required: true },
  category: { type: String, enum: ['cultural', 'sports', 'college'], default: 'college' },
  images: [{ type: String }],
  organizer: String,
  registrationLink: String,
  isPast: { type: Boolean, default: false },
  isFeatured: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

export const Event = mongoose.model<IEvent>('Event', EventSchema);

// ═══════════════════════════════════════════════════
// COURSE
// ═══════════════════════════════════════════════════

export interface ICourse extends Document {
  name: string;
  code: string;
  subjects: string;
  description: string;
  image?: string;
  order: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const CourseSchema = new Schema<ICourse>({
  name: { type: String, required: true },
  code: { type: String, required: true },
  subjects: { type: String, required: true },
  description: { type: String, required: true },
  image: String,
  order: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

export const Course = mongoose.model<ICourse>('Course', CourseSchema);

// ═══════════════════════════════════════════════════
// FACILITY
// ═══════════════════════════════════════════════════

export interface IFacility extends Document {
  category: string;
  title: string;
  image: string;
  order: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const FacilitySchema = new Schema<IFacility>({
  category: { type: String, required: true },
  title: { type: String, required: true },
  image: { type: String, required: true },
  order: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

export const Facility = mongoose.model<IFacility>('Facility', FacilitySchema);
