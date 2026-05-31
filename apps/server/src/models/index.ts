import mongoose, { Schema, Document } from 'mongoose';

// ═══════════════════════════════════════════════════
// CMS CONTENT
// ═══════════════════════════════════════════════════

export interface ICmsContent extends Document {
  key: string;
  value: string;
  label?: string;
  type: 'text' | 'html' | 'image' | 'stat' | 'json';
  page?: string;
  section?: string;
  version: number;
  status: 'draft' | 'published';
  history: Array<{ value: string; version: number; updatedAt: Date; updatedBy?: string }>;
  updatedBy?: string;
  createdAt: Date;
  updatedAt: Date;
}

const CmsContentSchema = new Schema<ICmsContent>({
  key: { type: String, required: true, unique: true, index: true },
  value: { type: String, required: true },
  label: String,
  type: { type: String, enum: ['text', 'html', 'image', 'stat', 'json'], default: 'text' },
  page: String,
  section: String,
  version: { type: Number, default: 1 },
  status: { type: String, enum: ['draft', 'published'], default: 'published' },
  history: [{
    value: String,
    version: Number,
    updatedAt: { type: Date, default: Date.now },
    updatedBy: String,
  }],
  updatedBy: String,
}, { timestamps: true });

export const CmsContent = mongoose.model<ICmsContent>('CmsContent', CmsContentSchema);

// ═══════════════════════════════════════════════════
// AI CHAT HISTORY
// ═══════════════════════════════════════════════════

export interface IChatHistory extends Document {
  userId: string;
  agentId: string;
  messages: Array<{
    role: 'user' | 'assistant' | 'system';
    content: string;
    timestamp: Date;
  }>;
  title?: string;
  metadata?: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

const ChatHistorySchema = new Schema<IChatHistory>({
  userId: { type: String, required: true, index: true },
  agentId: { type: String, default: 'edubot' },
  messages: [{
    role: { type: String, enum: ['user', 'assistant', 'system'], required: true },
    content: { type: String, required: true },
    timestamp: { type: Date, default: Date.now },
  }],
  title: String,
  metadata: Schema.Types.Mixed,
}, { timestamps: true });

ChatHistorySchema.index({ userId: 1, createdAt: -1 });

export const ChatHistory = mongoose.model<IChatHistory>('ChatHistory', ChatHistorySchema);

// ═══════════════════════════════════════════════════
// ANALYTICS EVENT
// ═══════════════════════════════════════════════════

export interface IAnalyticsEvent extends Document {
  event: string;
  category: string;
  userId?: string;
  role?: string;
  departmentId?: string;
  metadata?: Record<string, any>;
  sessionId?: string;
  ipAddress?: string;
  userAgent?: string;
  createdAt: Date;
}

const AnalyticsEventSchema = new Schema<IAnalyticsEvent>({
  event: { type: String, required: true, index: true },
  category: { type: String, required: true },
  userId: String,
  role: String,
  departmentId: String,
  metadata: Schema.Types.Mixed,
  sessionId: String,
  ipAddress: String,
  userAgent: String,
}, { timestamps: true });

AnalyticsEventSchema.index({ event: 1, createdAt: -1 });
AnalyticsEventSchema.index({ userId: 1, createdAt: -1 });

export const AnalyticsEvent = mongoose.model<IAnalyticsEvent>('AnalyticsEvent', AnalyticsEventSchema);

// ═══════════════════════════════════════════════════
// SOCIAL POST (Campus Social Network)
// ═══════════════════════════════════════════════════

export interface ISocialPost extends Document {
  authorId: string;
  authorName: string;
  authorRole: string;
  authorAvatar?: string;
  content: string;
  images?: string[];
  tags?: string[];
  clubId?: string;
  likes: string[];
  comments: Array<{
    userId: string;
    userName: string;
    content: string;
    createdAt: Date;
  }>;
  type: 'post' | 'event' | 'poll' | 'announcement';
  visibility: 'public' | 'department' | 'club' | 'private';
  isPinned: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const SocialPostSchema = new Schema<ISocialPost>({
  authorId: { type: String, required: true, index: true },
  authorName: { type: String, required: true },
  authorRole: { type: String, required: true },
  authorAvatar: String,
  content: { type: String, required: true },
  images: [String],
  tags: [String],
  clubId: String,
  likes: [String],
  comments: [{
    userId: { type: String, required: true },
    userName: { type: String, required: true },
    content: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
  }],
  type: { type: String, enum: ['post', 'event', 'poll', 'announcement'], default: 'post' },
  visibility: { type: String, enum: ['public', 'department', 'club', 'private'], default: 'public' },
  isPinned: { type: Boolean, default: false },
}, { timestamps: true });

export const SocialPost = mongoose.model<ISocialPost>('SocialPost', SocialPostSchema);

// ═══════════════════════════════════════════════════
// FILE UPLOAD METADATA
// ═══════════════════════════════════════════════════

export interface IFileUpload extends Document {
  originalName: string;
  fileName: string;
  mimeType: string;
  size: number;
  path: string;
  uploadedBy: string;
  module: string;
  entityId?: string;
  createdAt: Date;
}

const FileUploadSchema = new Schema<IFileUpload>({
  originalName: { type: String, required: true },
  fileName: { type: String, required: true },
  mimeType: { type: String, required: true },
  size: { type: Number, required: true },
  path: { type: String, required: true },
  uploadedBy: { type: String, required: true },
  module: { type: String, required: true },
  entityId: String,
}, { timestamps: true });

export const FileUpload = mongoose.model<IFileUpload>('FileUpload', FileUploadSchema);
