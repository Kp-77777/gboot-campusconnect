export type ActiveTab = 'feed' | 'events' | 'clubs' | 'courses' | 'marketplace' | 'profile';

export type PostTag = 'General' | 'STEM' | 'Career' | 'Clubs' | 'Events' | 'StudyGroups' | 'Sports' | 'DormLife';

export interface Comment {
  id: string;
  author: string;
  authorAvatar: string;
  authorMajor?: string;
  content: string;
  timestamp: string;
  likes: number;
  isLiked?: boolean;
}

export interface Post {
  id: string;
  author: string;
  authorAvatar: string;
  authorMajor: string;
  authorYear: string;
  title: string;
  content: string;
  tags: PostTag[];
  timestamp: string;
  likes: number;
  isLiked?: boolean;
  comments: Comment[];
  isPinned?: boolean;
  imageUrl?: string;
  isBookmarked?: boolean;
}

export interface CampusEvent {
  id: string;
  title: string;
  organizer: string;
  date: string;
  time: string;
  location: string;
  category: 'Academic' | 'Social' | 'Career' | 'Sports' | 'Arts';
  description: string;
  attendeeCount: number;
  isAttending: boolean;
  imageUrl: string;
  tags: string[];
}

export interface Club {
  id: string;
  name: string;
  category: 'Tech & Engineering' | 'Arts & Culture' | 'Academic & Career' | 'Sports & Wellness' | 'Social Cause';
  description: string;
  membersCount: number;
  isJoined: boolean;
  meetingTime: string;
  location: string;
  logoUrl: string;
  bannerUrl: string;
  president: string;
  contactEmail: string;
  tags: string[];
}

export interface Course {
  id: string;
  code: string;
  name: string;
  instructor: string;
  schedule: string;
  building: string;
  enrolledCount: number;
  isEnrolled: boolean;
  activeStudyGroupsCount: number;
}

export interface StudyGroup {
  id: string;
  courseCode: string;
  title: string;
  members: string[];
  maxMembers: number;
  meetingSchedule: string;
  location: string;
  description: string;
  isJoined: boolean;
  contactContact: string;
}

export interface MarketplaceItem {
  id: string;
  title: string;
  price: number;
  category: 'Textbooks' | 'Electronics' | 'Furniture' | 'Clothing' | 'Lost & Found';
  condition: 'Brand New' | 'Like New' | 'Good' | 'Fair';
  description: string;
  sellerName: string;
  sellerAvatar: string;
  sellerContact: string;
  postedDate: string;
  imageUrl: string;
  isSaved?: boolean;
  isSold?: boolean;
}

export interface UserProfile {
  name: string;
  studentId: string;
  major: string;
  year: string;
  email: string;
  avatarUrl: string;
  bio: string;
  interests: string[];
  joinedClubsCount: number;
  enrolledCoursesCount: number;
  eventsRsvpdCount: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  type: 'event' | 'club' | 'comment' | 'study' | 'system';
  linkTab?: ActiveTab;
}
