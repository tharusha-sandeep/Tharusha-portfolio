export const projectFilters = ['All', 'Individual', 'Team'];

export const projects = [
  {
    id: 'librahub',
    title: 'LibraHub — Library Management System',
    subtitle: 'Individual End-to-End Project',
    year: '2026',
    category: 'Full-Stack',
    scopeType: 'Individual',
    scopeLabel: 'Individual',
    teamSize: 1,
    summary:
      'Full-stack library management web application for managing books, members, borrowing and returning workflows, and analytical reporting.',
    teamContext: 'Individual end-to-end project.',
    myContributions: [
      'Developed full-stack book and member management with CRUD operations.',
      'Implemented book borrowing, returns, and database transaction history handling.',
      'Applied object-oriented programming concepts including abstraction, inheritance, polymorphism, and encapsulation.',
      'Implemented admin and staff authentication with role-based access control, password hashing, and CSRF protection.',
      'Created an interactive dashboard with analytical reports.',
    ],
    techStack: ['Python', 'Flask', 'SQLite', 'HTML5', 'CSS3', 'JavaScript'],
    repoUrl: 'https://github.com/tharusha-sandeep/Library-Management-System',
    liveUrl: null,
    accentTheme: 'blue',
  },
  {
    id: 'smart-campus',
    title: 'Smart Campus Management System',
    subtitle: 'Full-Stack Campus Management Application',
    year: '2026',
    category: 'Full-Stack',
    scopeType: 'Team',
    scopeLabel: 'Team (2 Members)',
    teamSize: 2,
    summary:
      'Full-stack university campus management application for managing bookings, campus resources, users, and authentication.',
    teamContext:
      'Built collaboratively by a 2-member team as a full-stack campus management system.',
    myContributions: [
      'Developed the Booking Management System.',
      'Implemented User Management functionality.',
      'Developed Resource Management functionality.',
      'Implemented the Authentication module.',
      'Contributed to integrating these modules into the overall application.',
    ],
    techStack: ['React', 'Spring Boot', 'PostgreSQL'],
    repoUrl: 'https://github.com/tharusha-sandeep/it3030-paf-2026-smart-campus-group25',
    liveUrl: null,
    accentTheme: 'cyan',
  },
  {
    id: 'campus-lost-and-found',
    title: 'Campus Lost & Found System',
    subtitle: 'Full-Stack Lost & Found Web Platform',
    year: '2026',
    category: 'Full-Stack',
    scopeType: 'Team',
    scopeLabel: 'Team (2 Members)',
    teamSize: 2,
    summary:
      'Full-stack web platform for reporting and recovering lost campus items with image uploads, rule-based smart matching, and automated email notifications.',
    teamContext:
      'Built collaboratively by a 2-member team as a full-stack lost-and-found platform.',
    myContributions: [
      'Implemented image upload functionality.',
      'Developed a rule-based smart matching mechanism using item category, colour, location, date, and keywords.',
      'Implemented email notifications to notify users about potential matches.',
    ],
    techStack: ['React', 'JavaScript', 'REST APIs'],
    repoUrl: 'https://github.com/tharusha-sandeep/lostandfound',
    liveUrl: null,
    accentTheme: 'indigo',
  },
];
