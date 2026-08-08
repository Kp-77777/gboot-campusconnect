import { Post, CampusEvent, Club, Course, StudyGroup, MarketplaceItem, UserProfile, NotificationItem } from '../types';

export const INITIAL_USER: UserProfile = {
  name: 'Alex Rivera',
  studentId: 'STU-2024-8891',
  major: 'Computer Science & AI',
  year: 'Junior (3rd Year)',
  email: 'a.rivera@campus.edu',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
  bio: 'Passionate about machine learning, late-night hackathons, and finding the best espresso on campus. President of CodeCraft Club.',
  interests: ['Machine Learning', 'Web Dev', 'Robotics', 'Photography', 'Ultimate Frisbee'],
  joinedClubsCount: 3,
  enrolledCoursesCount: 4,
  eventsRsvpdCount: 3,
};

export const INITIAL_POSTS: Post[] = [
  {
    id: 'post-1',
    author: 'Campus News & Dean Office',
    authorAvatar: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=150',
    authorMajor: 'University Administration',
    authorYear: 'Staff',
    title: '📢 Spring Campus Innovation & Hackathon Fair Announced!',
    content: 'Registration is officially open for CampusConnect Hackathon 2026! Over $10,000 in project awards, mentorship from alumni engineers, and free meals all weekend. Form teams of 2 to 4 students. Click the Events tab to RSVP!',
    tags: ['Events', 'STEM', 'Career'],
    timestamp: '2 hours ago',
    likes: 142,
    isLiked: false,
    isPinned: true,
    imageUrl: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800',
    isBookmarked: true,
    comments: [
      {
        id: 'c1',
        author: 'Marcus Vance',
        authorAvatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150',
        authorMajor: 'Data Science',
        content: 'Who needs a frontend developer with React experience for this team? DM me!',
        timestamp: '1 hour ago',
        likes: 12,
      },
      {
        id: 'c2',
        author: 'Sophia Chen',
        authorAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=150',
        authorMajor: 'Electrical Eng',
        content: 'Will hardware prototyping kits be provided on-site?',
        timestamp: '45 mins ago',
        likes: 5,
      }
    ]
  },
  {
    id: 'post-2',
    author: 'Elena Rostova',
    authorAvatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=150',
    authorMajor: 'Physics & Applied Math',
    authorYear: 'Senior',
    title: 'Quantum Computing Midterm Study Group at Student Center (Room 304)',
    content: 'Hey everyone! A few of us from PHYS 301 are meeting tonight at 6:30 PM to review spin states, perturbation theory, and problem set #4. We have coffee and snacks! All are welcome.',
    tags: ['StudyGroups', 'STEM'],
    timestamp: '4 hours ago',
    likes: 38,
    isLiked: true,
    comments: [
      {
        id: 'c3',
        author: 'David Kim',
        authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
        authorMajor: 'Physics',
        content: 'Count me in! I brought additional practice problems from last semester.',
        timestamp: '3 hours ago',
        likes: 4,
      }
    ]
  },
  {
    id: 'post-3',
    author: 'Jordan Taylor',
    authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    authorMajor: 'Business Administration',
    authorYear: 'Sophomore',
    title: '☕ Best quiet study spots with power outlets during Finals Week?',
    content: 'The Main Library 3rd floor gets packed after 2 PM. Where do you all recommend for focused deep work with fast Wi-Fi and good lighting? Share your hidden gems!',
    tags: ['DormLife', 'General'],
    timestamp: '6 hours ago',
    likes: 89,
    isLiked: false,
    comments: [
      {
        id: 'c4',
        author: 'Maya Lin',
        authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
        authorMajor: 'Architecture',
        content: 'The Architecture Library basement atrium! It has glass Skylights, silent booths, and power strips on every table.',
        timestamp: '5 hours ago',
        likes: 24,
      }
    ]
  },
  {
    id: 'post-4',
    author: 'Campus Athletics Hub',
    authorAvatar: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=150',
    authorMajor: 'Sports Association',
    authorYear: 'Staff',
    title: '🏆 Sunset Intramural Soccer Finals & BBQ Night',
    content: 'Come cheer for the Engineering Chargers vs Business Titans this Friday at 7:00 PM on the North Field. Free burgers, vegan dogs, and CampusConnect merch giveaways!',
    tags: ['Sports', 'Events'],
    timestamp: '1 day ago',
    likes: 115,
    isLiked: false,
    imageUrl: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=800',
    comments: []
  }
];

export const INITIAL_EVENTS: CampusEvent[] = [
  {
    id: 'evt-1',
    title: 'Campus Spring Hackathon 2026',
    organizer: 'CodeCraft & School of Engineering',
    date: 'March 14 - 15, 2026',
    time: '09:00 AM - 05:00 PM',
    location: 'Science & Tech Complex Auditorium',
    category: 'Career',
    description: '36 hours of coding, hardware hacking, workshops, and high-impact pitch opportunities. Meet top company recruiters and network with fellow student builders.',
    attendeeCount: 184,
    isAttending: true,
    imageUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=600',
    tags: ['Coding', 'Prizes', 'Free Food']
  },
  {
    id: 'evt-2',
    title: 'Sunset Quad Live Concert & Food Trucks',
    organizer: 'Campus Music Union',
    date: 'March 18, 2026',
    time: '06:00 PM - 10:00 PM',
    location: 'Central Campus Quad',
    category: 'Social',
    description: 'Featuring student indie bands, jazz ensembles, local food trucks, and laser lighting. Bring a blanket and your student ID for free ice cream vouchers!',
    attendeeCount: 310,
    isAttending: true,
    imageUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=600',
    tags: ['Live Music', 'Food Trucks', 'Social']
  },
  {
    id: 'evt-3',
    title: 'AI & Future of Work Keynote with Dr. Aris Thorne',
    organizer: 'Department of Computer Science',
    date: 'March 22, 2026',
    time: '02:00 PM - 03:30 PM',
    location: 'Turing Hall - Auditorium B',
    category: 'Academic',
    description: 'Dr. Thorne discusses multi-modal generative agents, robotics autonomy, and how undergraduate students can publish research papers early.',
    attendeeCount: 95,
    isAttending: false,
    imageUrl: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=600',
    tags: ['AI', 'Research', 'Keynote']
  },
  {
    id: 'evt-4',
    title: 'Intramural Ultimate Frisbee Championship',
    organizer: 'Campus Sports League',
    date: 'March 25, 2026',
    time: '04:00 PM - 07:00 PM',
    location: 'West Campus Athletic Field',
    category: 'Sports',
    description: 'The ultimate showdown of the semester. Spectators get free sports towels and energy drinks!',
    attendeeCount: 78,
    isAttending: false,
    imageUrl: 'https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&q=80&w=600',
    tags: ['Sports', 'Outdoors']
  }
];

export const INITIAL_CLUBS: Club[] = [
  {
    id: 'club-1',
    name: 'CodeCraft Software Developers',
    category: 'Tech & Engineering',
    description: 'Building open-source software, competitive coding teams, web development bootcamps, and hackathon project squads.',
    membersCount: 340,
    isJoined: true,
    meetingTime: 'Every Tuesday @ 6:00 PM',
    location: 'Engineering Building Room 204',
    logoUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=200',
    bannerUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800',
    president: 'Alex Rivera (CS Junior)',
    contactEmail: 'codecraft@campus.edu',
    tags: ['WebDev', 'Python', 'React', 'OpenSource']
  },
  {
    id: 'club-2',
    name: 'Aperture Campus Photography Society',
    category: 'Arts & Culture',
    description: 'Capturing campus life through photo walks, darkroom workshops, studio lighting sessions, and seasonal photo exhibitions.',
    membersCount: 185,
    isJoined: true,
    meetingTime: 'Thursdays @ 5:30 PM',
    location: 'Fine Arts Studio 102',
    logoUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=200',
    bannerUrl: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&q=80&w=800',
    president: 'Chloe Bennet',
    contactEmail: 'aperture@campus.edu',
    tags: ['Digital', 'Film', 'Exhibitions']
  },
  {
    id: 'club-3',
    name: 'EcoShield Sustainability Alliance',
    category: 'Social Cause',
    description: 'Promoting campus waste reduction, solar tech initiatives, urban garden upkeep, and local climate policy panels.',
    membersCount: 210,
    isJoined: false,
    meetingTime: 'Wednesdays @ 4:00 PM',
    location: 'Environmental Science Lab 12',
    logoUrl: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=200',
    bannerUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800',
    president: 'Liam O\'Connor',
    contactEmail: 'ecoshield@campus.edu',
    tags: ['Green', 'Recycling', 'Volunteering']
  },
  {
    id: 'club-4',
    name: 'Vanguard Debate & Forensics',
    category: 'Academic & Career',
    description: 'Public speaking, inter-university parliamentary debate tournaments, mock trial practice, and rhetoric mastery.',
    membersCount: 125,
    isJoined: false,
    meetingTime: 'Mondays @ 7:00 PM',
    location: 'Humanities Hall 301',
    logoUrl: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=200',
    bannerUrl: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=800',
    president: 'Samantha Vance',
    contactEmail: 'vanguard@campus.edu',
    tags: ['Debate', 'PublicSpeaking', 'Law']
  }
];

export const INITIAL_COURSES: Course[] = [
  {
    id: 'crs-1',
    code: 'CS 301',
    name: 'Data Structures & Algorithms',
    instructor: 'Prof. Jonathan Vance',
    schedule: 'Mon / Wed 10:00 AM - 11:30 AM',
    building: 'Turing Science Center - Lab 101',
    enrolledCount: 120,
    isEnrolled: true,
    activeStudyGroupsCount: 4,
  },
  {
    id: 'crs-2',
    code: 'MATH 220',
    name: 'Linear Algebra & Matrix Theory',
    instructor: 'Dr. Rebecca Sterling',
    schedule: 'Tue / Thu 01:00 PM - 02:30 PM',
    building: 'Euler Mathematical Building - Room 204',
    enrolledCount: 95,
    isEnrolled: true,
    activeStudyGroupsCount: 3,
  },
  {
    id: 'crs-3',
    code: 'PHYS 301',
    name: 'Quantum Physics Fundamentals',
    instructor: 'Dr. Emil Hoffmann',
    schedule: 'Mon / Wed 02:00 PM - 03:30 PM',
    building: 'Newton Physics Wing - Lab 304',
    enrolledCount: 60,
    isEnrolled: true,
    activeStudyGroupsCount: 2,
  },
  {
    id: 'crs-4',
    code: 'ENG 105',
    name: 'Technical Writing & Communication',
    instructor: 'Prof. Clara Hayes',
    schedule: 'Friday 09:00 AM - 12:00 PM',
    building: 'Humanities Hall - Room 112',
    enrolledCount: 110,
    isEnrolled: true,
    activeStudyGroupsCount: 1,
  }
];

export const INITIAL_STUDY_GROUPS: StudyGroup[] = [
  {
    id: 'sg-1',
    courseCode: 'CS 301',
    title: 'LeetCode & Dynamic Programming Sprint Squad',
    members: ['Alex Rivera', 'Marcus Vance', 'Sophia Chen', 'David Kim'],
    maxMembers: 6,
    meetingSchedule: 'Tuesdays & Thursdays @ 7:00 PM',
    location: 'Engineering Library Study Pod B',
    description: 'Focusing on big-O analysis, graph algorithms, dynamic programming tables, and preparing for tech internship coding interviews.',
    isJoined: true,
    contactContact: 'alex.rivera@campus.edu'
  },
  {
    id: 'sg-2',
    courseCode: 'MATH 220',
    title: 'Eigenvalues & Vector Spaces Review',
    members: ['Alex Rivera', 'Elena Rostova', 'Jordan Taylor'],
    maxMembers: 5,
    meetingSchedule: 'Wednesdays @ 5:00 PM',
    location: 'Math Building Coffee Atrium',
    description: 'Working through weekly problem sets together and preparing for the midterm exam.',
    isJoined: true,
    contactContact: 'elena.r@campus.edu'
  },
  {
    id: 'sg-3',
    courseCode: 'PHYS 301',
    title: 'Schrödinger Equation & Wavefunctions',
    members: ['Elena Rostova', 'David Kim'],
    maxMembers: 4,
    meetingSchedule: 'Mondays @ 6:30 PM',
    location: 'Student Union Quiet Lounge',
    description: 'Deep dive into quantum mechanical operators, harmonic oscillators, and angular momentum.',
    isJoined: false,
    contactContact: 'david.k@campus.edu'
  }
];

export const INITIAL_MARKETPLACE: MarketplaceItem[] = [
  {
    id: 'mkt-1',
    title: 'Introduction to Algorithms (CLRS 4th Edition)',
    price: 45,
    category: 'Textbooks',
    condition: 'Like New',
    description: 'Barely used, clean pages with no highlighting or notes. Essential for CS 301 course.',
    sellerName: 'Marcus Vance',
    sellerAvatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150',
    sellerContact: 'm.vance@campus.edu',
    postedDate: 'Yesterday',
    imageUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=600',
    isSaved: true
  },
  {
    id: 'mkt-2',
    title: 'TI-84 Plus CE Graphing Calculator (Mint Condition)',
    price: 65,
    category: 'Electronics',
    condition: 'Like New',
    description: 'Includes original charging cable and slide case. Battery holds charge for weeks.',
    sellerName: 'Jessica Wu',
    sellerAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=150',
    sellerContact: 'jess.wu@campus.edu',
    postedDate: '2 days ago',
    imageUrl: 'https://images.unsplash.com/photo-1611125832047-1d7ad1e8e48b?auto=format&fit=crop&q=80&w=600',
    isSaved: false
  },
  {
    id: 'mkt-3',
    title: 'Ergonomic Mesh Desk Chair (Black)',
    price: 35,
    category: 'Furniture',
    condition: 'Good',
    description: 'Great lumbar support for long study sessions in dorm rooms. Pickup at North Quad Dorms.',
    sellerName: 'Tyler Miller',
    sellerAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    sellerContact: 't.miller@campus.edu',
    postedDate: '3 days ago',
    imageUrl: 'https://images.unsplash.com/photo-1580481072645-022f9a6d1290?auto=format&fit=crop&q=80&w=600',
    isSaved: false
  },
  {
    id: 'mkt-4',
    title: '🔑 LOST ITEM: Silver Airpods Pro Case near Library Atrium',
    price: 0,
    category: 'Lost & Found',
    condition: 'Good',
    description: 'Found on 2nd floor library near the coffee kiosk around 3 PM today. Left at the library help desk.',
    sellerName: 'Library Staff',
    sellerAvatar: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=150',
    sellerContact: 'library.help@campus.edu',
    postedDate: '3 hours ago',
    imageUrl: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&q=80&w=600',
    isSaved: false
  }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Event Reminder',
    message: 'Campus Hackathon 2026 starts this Saturday! Check your team status.',
    timestamp: '10 mins ago',
    isRead: false,
    type: 'event',
    linkTab: 'events'
  },
  {
    id: 'notif-2',
    title: 'New Comment on Your Post',
    message: 'Marcus Vance replied to your Hackathon announcement post.',
    timestamp: '1 hour ago',
    isRead: false,
    type: 'comment',
    linkTab: 'feed'
  },
  {
    id: 'notif-3',
    title: 'Club Meeting Alert',
    message: 'CodeCraft Software Developers weekly meeting starts at 6:00 PM today.',
    timestamp: '2 hours ago',
    isRead: true,
    type: 'club',
    linkTab: 'clubs'
  }
];
