import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import mongoSanitize from 'express-mongo-sanitize';
import xss from 'xss-clean';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

import connectDB from './config/db.js';

import { analyticsTracker } from './middleware/analyticsTracker.js';
import { apiLimiter, authLimiter } from './middleware/rateLimiter.js';
// Route imports
import authRoutes from './routes/authRoutes.js';
import projectRoutes from './routes/projectRoutes.js';
import skillRoutes from './routes/skillRoutes.js';
import certificateRoutes from './routes/certificateRoutes.js';
import experienceRoutes from './routes/experienceRoutes.js';
import achievementRoutes from './routes/achievementRoutes.js';
import blogRoutes from './routes/blogRoutes.js';
import resumeRoutes from './routes/resumeRoutes.js';
import settingsRoutes from './routes/settingsRoutes.js';
import contactRoutes from './routes/contactRoutes.js';
import analyticsRoutes from './routes/analyticsRoutes.js';
import uploadRoutes from './routes/uploadRoutes.js';
import Admin from './models/Admin.js';

// Load config variables
dotenv.config();

connectDB().then(async () => {
  try {
    const Project = (await import('./models/Project.js')).default;
    const Experience = (await import('./models/Experience.js')).default;
    const Certificate = (await import('./models/Certificate.js')).default;
    const Resume = (await import('./models/Resume.js')).default;

    // Seed Certificates if empty
    const certCount = await Certificate.countDocuments();
    if (certCount === 0) {
      console.log('Database empty: Auto-seeding 11 certificates...');
      const seedCertificates = [
        { title: 'GFG 160 Algorithmic Challenge', issuer: 'GeeksforGeeks', issueDate: new Date('2025-12-15'), imageUrl: '/assets/certifications/gfg160.png', category: 'Programming' },
        { title: 'Array Coding Certification', issuer: 'HackerRank', issueDate: new Date('2025-08-10'), imageUrl: '/assets/certifications/Arrays.png', category: 'Algorithms' },
        { title: 'Python Programming', issuer: 'Great Learning', issueDate: new Date('2025-06-20'), imageUrl: '/assets/certifications/python.jpeg', category: 'Programming' },
        { title: 'CodeChef Daily Streaks Streak', issuer: 'CodeChef', issueDate: new Date('2025-11-05'), imageUrl: '/assets/certifications/codechef.png', category: 'Competitive Programming' },
        { title: 'SQL Problem Solving Badge', issuer: 'HackerRank', issueDate: new Date('2025-09-12'), imageUrl: '/assets/certifications/sqphackerrank.png', category: 'Databases' },
        { title: 'HTML and CSS Development', issuer: 'Udemy', issueDate: new Date('2025-05-18'), imageUrl: '/assets/certifications/htmlcss.jpeg', category: 'Frontend' },
        { title: 'Cisco Networking Essentials', issuer: 'Cisco Academy', issueDate: new Date('2025-07-22'), imageUrl: '/assets/certifications/cisco.png', category: 'Technical' },
        { title: 'Edureka Web Technologies', issuer: 'Edureka', issueDate: new Date('2025-04-10'), imageUrl: '/assets/certifications/edureka.jpeg', category: 'Frontend' },
        { title: 'Accenture Virtual Internship', issuer: 'Accenture', issueDate: new Date('2025-10-18'), imageUrl: '/assets/certifications/accenture.png', category: 'Internship' },
        { title: 'Advanced CSS Layouts', issuer: 'HackerRank', issueDate: new Date('2025-09-02'), imageUrl: '/assets/certifications/css.png', category: 'Frontend' },
        { title: 'Hackathon Contributor Certificate', issuer: 'Bansal College', issueDate: new Date('2025-10-30'), imageUrl: '/assets/certifications/hackathon.jpeg', category: 'Events' }
      ];
      await Certificate.insertMany(seedCertificates);
      console.log('Certificates seeded successfully!');
    }

    // Seed Projects if empty
    const projCount = await Project.countDocuments();
    if (projCount === 0) {
      console.log('Database empty: Auto-seeding projects...');
      const seedProjects = [
        {
          title: 'Fitness Tracker Website',
          category: 'Web Development',
          thumbnail: '/assets/output.png',
          description: 'An AI-powered web dashboard that logs, tracks, and charts fitness metrics, workout regimens, and nutritional intake.',
          techStack: ['HTML5', 'CSS3', 'JavaScript', 'Vanilla CSS'],
          githubLink: 'https://github.com/Yashwani45/FitnessTracker/',
          liveLink: '',
          featured: true,
          status: 'Completed',
          displayOrder: 1
        },
        {
          title: 'Brainwave-UI',
          category: 'UI/UX Design',
          thumbnail: '/assets/brainwave.jpeg',
          description: 'A beautiful, modern, luxury landing page layout highlighting next-gen AI tech features with responsive design.',
          techStack: ['React', 'Tailwind CSS', 'Framer Motion'],
          githubLink: 'https://github.com/Yashwani45/Brainwave-UI/',
          liveLink: '',
          featured: true,
          status: 'Completed',
          displayOrder: 2
        },
        {
          title: 'PayNova Digital Transaction Platform',
          category: 'Web Development',
          thumbnail: '/assets/paynova.jpeg',
          description: 'A digital payment layout with client dashboard panels to initiate mock transactions, view ledger reports, and transfer funds.',
          techStack: ['HTML5', 'CSS3', 'JavaScript', 'SQL'],
          githubLink: 'https://github.com/Yashwani45/PayNova/',
          liveLink: '',
          featured: false,
          status: 'Completed',
          displayOrder: 3
        },
        {
          title: 'Calculator Pro Website',
          category: 'Web Development',
          thumbnail: '/assets/calculator.jpeg',
          description: 'An advanced web calculator supporting math functions, neat button ripple hover states, and history logs.',
          techStack: ['HTML5', 'CSS3', 'JavaScript'],
          githubLink: 'https://github.com/Yashwani45/Calculaterpro/',
          liveLink: '',
          featured: false,
          status: 'Completed',
          displayOrder: 4
        },
        {
          title: 'AI Powered Smart Learning & Job Recommender',
          category: 'AI/ML',
          thumbnail: '/assets/path.png',
          description: 'PathPilotAI - A learning pathway builder and job recommendation engine leveraging ML algorithms to parse skill sets.',
          techStack: ['Python', 'HTML5', 'CSS3', 'JavaScript'],
          githubLink: 'https://github.com/Yashwani45/url-short/',
          liveLink: '',
          featured: true,
          status: 'Completed',
          displayOrder: 5
        },
        {
          title: 'Personal Portfolio Website',
          category: 'Web Development',
          thumbnail: '/assets/port.png',
          description: 'A static developer showcase highlighting skills, credentials, certifications, and academic performance.',
          techStack: ['HTML5', 'CSS3', 'JavaScript'],
          githubLink: 'https://github.com/Yashwani45/Personal-Portfolio-main',
          liveLink: 'https://portfolio-site-9840.onrender.com',
          featured: true,
          status: 'Completed',
          displayOrder: 6
        }
      ];
      await Project.insertMany(seedProjects);
      console.log('Projects seeded successfully!');
    }

    // Seed Experiences if empty
    const expCount = await Experience.countDocuments();
    if (expCount === 0) {
      console.log('Database empty: Auto-seeding 5 journey milestones...');
      const seedExperiences = [
        {
          companyName: 'Self-Learning',
          role: 'Curiosity Milestone',
          duration: '2023',
          description: 'Discovered web development by inspecting websites and wondering how they worked. Built my first HTML page and felt the thrill of creating something from nothing.',
          technologies: ['HTML', 'CSS', 'JavaScript'],
        },
        {
          companyName: 'Self-Learning',
          role: 'Learning Fundamentals',
          duration: 'Early 2024',
          description: 'Dove deep into JavaScript, CSS layouts, and responsive design. Spent months building small projects that broke often and taught everything.',
          technologies: ['JS', 'CSS Layouts', 'Java', 'SQL'],
        },
        {
          companyName: 'Codesoft',
          companyLogo: '/assets/mern.png',
          role: 'Web Development Intern',
          duration: 'Oct 2025 - Nov 2025',
          description: 'Basics of HTML5, CSS3, JavaScript, and Canva. Built static web structures, styled elements with CSS layouts, and added interactivity using vanilla JS.',
          technologies: ['HTML5', 'CSS3', 'JavaScript', 'Canva'],
          completionCertificateUrl: '/assets/certifications/codesoft.jpeg',
        },
        {
          companyName: 'Academic / Personal',
          role: 'Building Real Products',
          duration: 'Late 2025',
          description: 'Built full-stack MERN products (Fitness Tracker, PayNova, PathPilot AI), published IEEE research on emotion recognition, and earned competitive programming badges.',
          technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind'],
        },
        {
          companyName: 'Self-Improvement',
          role: 'Engineering Scalable Systems',
          duration: 'Present',
          description: 'Preparing for full-time engineering placement opportunities, system design interviews, and freelance web product projects.',
          technologies: ['System Design', 'AWS', 'REST APIs', 'Full Stack MERN'],
        }
      ];
      await Experience.insertMany(seedExperiences);
      console.log('Experiences seeded successfully!');
    }

    // Seed Resumes if empty
    const resCount = await Resume.countDocuments();
    if (resCount === 0) {
      console.log('Database empty: Auto-seeding active resume...');
      await Resume.create({
        title: 'Yashwani Kushwaha Resume',
        pdfUrl: '/assets/Ykush-PersonalResume .pdf',
        version: 'v1.0',
        isActive: true,
        downloadCount: 0
      });
      console.log('Resume seeded successfully!');
    }
  } catch (err) {
    console.error('Database auto-seed check failed:', err);
  }
});

const app = express();

// Security Middlewares
app.use(helmet({
  crossOriginResourcePolicy: false, // Essential to view local files in frontend when serving from local backend
}));

// CORS Configuration
const allowedOrigins = [process.env.FRONTEND_URL || 'http://localhost:5173'];
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps, postman or curl)
      if (!origin || allowedOrigins.indexOf(origin) !== -1) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
  })
);

// Body Parsers & Cookie Parser
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());

// Sanitize inputs against NoSQL query injection & XSS
app.use(mongoSanitize());
app.use(xss());

// Apply global rate limiter
app.use('/api/', apiLimiter);

// Custom visitor analytics logging middleware
app.use(analyticsTracker);

// Ensure local uploads folders exist and serve them statically
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadPath = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath, { recursive: true });
}
app.use('/uploads', express.static(uploadPath));

// API Routes
 app.use('/api/auth',  authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/skills', skillRoutes);
app.use('/api/certificates', certificateRoutes);
app.use('/api/experiences', experienceRoutes);
app.use('/api/achievements', achievementRoutes);
app.use('/api/blogs', blogRoutes);
app.use('/api/resumes', resumeRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/upload', uploadRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'healthy', date: new Date() });
});
app.get('/api/test', (req, res) => {
  res.json({ message: 'API Working' });
});
app.get('/api/temp-seed', async (req, res) => {
  try {
    const Project = (await import('./models/Project.js')).default;
    const Experience = (await import('./models/Experience.js')).default;
    const Certificate = (await import('./models/Certificate.js')).default;

    // Reset and seed Admin
    await Admin.deleteMany({});
    const admin = await Admin.create({
      fullName: 'Yashwani Kushwaha',
      email: process.env.ADMIN_EMAIL || 'yashwanikushwaha1@gmail.com',
      password: process.env.ADMIN_PASSWORD || 'AdminSecurePassword2026!',
      role: 'admin',
    });

    // Clear and seed Certificates
    await Certificate.deleteMany({});
    const seedCertificates = [
      { title: 'GFG 160 Algorithmic Challenge', issuer: 'GeeksforGeeks', issueDate: new Date('2025-12-15'), imageUrl: '/assets/certifications/gfg160.png', category: 'Programming' },
      { title: 'Array Coding Certification', issuer: 'HackerRank', issueDate: new Date('2025-08-10'), imageUrl: '/assets/certifications/Arrays.png', category: 'Algorithms' },
      { title: 'Python Programming', issuer: 'Great Learning', issueDate: new Date('2025-06-20'), imageUrl: '/assets/certifications/python.jpeg', category: 'Programming' },
      { title: 'CodeChef Daily Streaks Streak', issuer: 'CodeChef', issueDate: new Date('2025-11-05'), imageUrl: '/assets/certifications/codechef.png', category: 'Competitive Programming' },
      { title: 'SQL Problem Solving Badge', issuer: 'HackerRank', issueDate: new Date('2025-09-12'), imageUrl: '/assets/certifications/sqphackerrank.png', category: 'Databases' },
      { title: 'HTML and CSS Development', issuer: 'Udemy', issueDate: new Date('2025-05-18'), imageUrl: '/assets/certifications/htmlcss.jpeg', category: 'Frontend' },
      { title: 'Cisco Networking Essentials', issuer: 'Cisco Academy', issueDate: new Date('2025-07-22'), imageUrl: '/assets/certifications/cisco.png', category: 'Technical' },
      { title: 'Edureka Web Technologies', issuer: 'Edureka', issueDate: new Date('2025-04-10'), imageUrl: '/assets/certifications/edureka.jpeg', category: 'Frontend' },
      { title: 'Accenture Virtual Internship', issuer: 'Accenture', issueDate: new Date('2025-10-18'), imageUrl: '/assets/certifications/accenture.png', category: 'Internship' },
      { title: 'Advanced CSS Layouts', issuer: 'HackerRank', issueDate: new Date('2025-09-02'), imageUrl: '/assets/certifications/css.png', category: 'Frontend' },
      { title: 'Hackathon Contributor Certificate', issuer: 'Bansal College', issueDate: new Date('2025-10-30'), imageUrl: '/assets/certifications/hackathon.jpeg', category: 'Events' }
    ];
    await Certificate.insertMany(seedCertificates);

    // Clear and seed Projects
    await Project.deleteMany({});
    const seedProjects = [
      {
        title: 'Fitness Tracker Website',
        category: 'Web Development',
        thumbnail: '/assets/output.png',
        description: 'An AI-powered web dashboard that logs, tracks, and charts fitness metrics, workout regimens, and nutritional intake.',
        techStack: ['HTML5', 'CSS3', 'JavaScript', 'Vanilla CSS'],
        githubLink: 'https://github.com/Yashwani45/FitnessTracker/',
        liveLink: '',
        featured: true,
        status: 'Completed',
        displayOrder: 1
      },
      {
        title: 'Brainwave-UI',
        category: 'UI/UX Design',
        thumbnail: '/assets/brainwave.jpeg',
        description: 'A beautiful, modern, luxury landing page layout highlighting next-gen AI tech features with responsive design.',
        techStack: ['React', 'Tailwind CSS', 'Framer Motion'],
        githubLink: 'https://github.com/Yashwani45/Brainwave-UI/',
        liveLink: '',
        featured: true,
        status: 'Completed',
        displayOrder: 2
      },
      {
        title: 'PayNova Digital Transaction Platform',
        category: 'Web Development',
        thumbnail: '/assets/paynova.jpeg',
        description: 'A digital payment layout with client dashboard panels to initiate mock transactions, view ledger reports, and transfer funds.',
        techStack: ['HTML5', 'CSS3', 'JavaScript', 'SQL'],
        githubLink: 'https://github.com/Yashwani45/PayNova/',
        liveLink: '',
        featured: false,
        status: 'Completed',
        displayOrder: 3
      },
      {
        title: 'Calculator Pro Website',
        category: 'Web Development',
        thumbnail: '/assets/calculator.jpeg',
        description: 'An advanced web calculator supporting math functions, neat button ripple hover states, and history logs.',
        techStack: ['HTML5', 'CSS3', 'JavaScript'],
        githubLink: 'https://github.com/Yashwani45/Calculaterpro/',
        liveLink: '',
        featured: false,
        status: 'Completed',
        displayOrder: 4
      },
      {
        title: 'AI Powered Smart Learning & Job Recommender',
        category: 'AI/ML',
        thumbnail: '/assets/path.png',
        description: 'PathPilotAI - A learning pathway builder and job recommendation engine leveraging ML algorithms to parse skill sets.',
        techStack: ['Python', 'HTML5', 'CSS3', 'JavaScript'],
        githubLink: 'https://github.com/Yashwani45/url-short/',
        liveLink: '',
        featured: true,
        status: 'Completed',
        displayOrder: 5
      },
      {
        title: 'Personal Portfolio Website',
        category: 'Web Development',
        thumbnail: '/assets/port.png',
        description: 'A static developer showcase highlighting skills, credentials, certifications, and academic performance.',
        techStack: ['HTML5', 'CSS3', 'JavaScript'],
        githubLink: 'https://github.com/Yashwani45/Personal-Portfolio-main',
        liveLink: 'https://portfolio-site-9840.onrender.com',
        featured: true,
        status: 'Completed',
        displayOrder: 6
      }
    ];
    await Project.insertMany(seedProjects);

    // Clear and seed Experiences
    await Experience.deleteMany({});
    const seedExperiences = [
      {
        companyName: 'Self-Learning',
        role: 'Curiosity Milestone',
        duration: '2023',
        description: 'Discovered web development by inspecting websites and wondering how they worked. Built my first HTML page and felt the thrill of creating something from nothing.',
        technologies: ['HTML', 'CSS', 'JavaScript'],
      },
      {
        companyName: 'Self-Learning',
        role: 'Learning Fundamentals',
        duration: 'Early 2024',
        description: 'Dove deep into JavaScript, CSS layouts, and responsive design. Spent months building small projects that broke often and taught everything.',
        technologies: ['JS', 'CSS Layouts', 'Java', 'SQL'],
      },
      {
        companyName: 'Codesoft',
        companyLogo: '/assets/mern.png',
        role: 'Web Development Intern',
        duration: 'Oct 2025 - Nov 2025',
        description: 'Basics of HTML5, CSS3, JavaScript, and Canva. Built static web structures, styled elements with CSS layouts, and added interactivity using vanilla JS.',
        technologies: ['HTML5', 'CSS3', 'JavaScript', 'Canva'],
        completionCertificateUrl: '/assets/certifications/codesoft.jpeg',
      },
      {
        companyName: 'Academic / Personal',
        role: 'Building Real Products',
        duration: 'Late 2025',
        description: 'Built full-stack MERN products (Fitness Tracker, PayNova, PathPilot AI), published IEEE research on emotion recognition, and earned competitive programming badges.',
        technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind'],
      },
      {
        companyName: 'Self-Improvement',
        role: 'Engineering Scalable Systems',
        duration: 'Present',
        description: 'Preparing for full-time engineering placement opportunities, system design interviews, and freelance web product projects.',
        technologies: ['System Design', 'AWS', 'REST APIs', 'Full Stack MERN'],
      }
    ];
    await Experience.insertMany(seedExperiences);

    // Clear and seed Resumes
    const Resume = (await import('./models/Resume.js')).default;
    await Resume.deleteMany({});
    const seedResume = await Resume.create({
      title: 'Yashwani Kushwaha Resume',
      pdfUrl: '/assets/Ykush-PersonalResume .pdf',
      version: 'v1.0',
      isActive: true,
      downloadCount: 0
    });

    res.json({
      message: 'Database seeded successfully!',
      admin: { fullName: admin.fullName, email: admin.email },
      certificatesCount: seedCertificates.length,
      projectsCount: seedProjects.length,
      experiencesCount: seedExperiences.length,
      resumesCount: 1
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// 404 Route handler
app.use('*', (req, res) => {
  res.status(404).json({ message: 'Resource not found' });
});

// Global Error Handler Middleware
app.use((err, req, res, next) => {
  console.error('Unhandled Server Error:', err.stack);
  res.status(err.status || 500).json({
    message: err.message || 'Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? err.stack : {},
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
