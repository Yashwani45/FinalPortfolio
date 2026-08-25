import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

import Admin from '../models/Admin.js';
import Project from '../models/Project.js';
import Skill from '../models/Skill.js';
import Experience from '../models/Experience.js';
import Certificate from '../models/Certificate.js';
import Settings from '../models/Settings.js';
import Resume from '../models/Resume.js';
import Achievement from '../models/Achievement.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/portfolio');
    console.log('Connected to database for seeding...');

    // Clear existing data
    await Admin.deleteMany({});
    await Project.deleteMany({});
    await Skill.deleteMany({});
    await Experience.deleteMany({});
    await Certificate.deleteMany({});
    await Settings.deleteMany({});
    await Resume.deleteMany({});
    await Achievement.deleteMany({});
    console.log('Cleared existing records.');

    // 1. Seed Admin User
    const adminEmail = process.env.ADMIN_EMAIL || 'yashwanikushwaha1@gmail.com';
    const adminUsername = process.env.ADMIN_USERNAME || 'admin';
    const adminPassword = process.env.ADMIN_PASSWORD || 'AdminSecurePassword2026!';

    await Admin.create({
      fullName: 'Yashwani Kushwaha',
      email: adminEmail,
      password: adminPassword,
      role: 'admin',
    });
    console.log('Seeded Administrator User:', adminEmail);

    // 2. Seed Skills
    const skills = [
      { name: 'HTML5', category: 'Frontend', proficiency: 95, icon: 'html5', displayOrder: 1 },
      { name: 'CSS3', category: 'Frontend', proficiency: 90, icon: 'css3', displayOrder: 2 },
      { name: 'JavaScript', category: 'Frontend', proficiency: 85, icon: 'javascript', displayOrder: 3 },
      { name: 'React.js', category: 'Frontend', proficiency: 80, icon: 'react', displayOrder: 4 },
      { name: 'Tailwind CSS', category: 'Frontend', proficiency: 85, icon: 'tailwindcss', displayOrder: 5 },
      
      { name: 'Node.js', category: 'Backend', proficiency: 80, icon: 'nodejs', displayOrder: 6 },
      { name: 'Express.js', category: 'Backend', proficiency: 80, icon: 'express', displayOrder: 7 },
      { name: 'Java', category: 'Programming Languages', proficiency: 85, icon: 'java', displayOrder: 8 },
      
      { name: 'MongoDB', category: 'Databases', proficiency: 80, icon: 'mongodb', displayOrder: 9 },
      { name: 'MySQL / SQL', category: 'Databases', proficiency: 85, icon: 'mysql', displayOrder: 10 },
      
      { name: 'AWS', category: 'Technologies', proficiency: 60, icon: 'aws', displayOrder: 11 },
      { name: 'System Design', category: 'Technologies', proficiency: 70, icon: 'systemdesign', displayOrder: 12 },
      { name: 'Netlify', category: 'Tools', proficiency: 85, icon: 'netlify', displayOrder: 13 },
      { name: 'Render', category: 'Tools', proficiency: 80, icon: 'render', displayOrder: 14 },
      { name: 'GitHub', category: 'Tools', proficiency: 90, icon: 'github', displayOrder: 15 },
      { name: 'Canva', category: 'Tools', proficiency: 85, icon: 'canva', displayOrder: 16 },
      { name: 'VS Code', category: 'Tools', proficiency: 90, icon: 'vscode', displayOrder: 17 },
      { name: 'IntelliJ IDEA', category: 'Tools', proficiency: 85, icon: 'intellij', displayOrder: 18 }
    ];

    await Skill.insertMany(skills);
    console.log('Seeded Skills catalog.');

    // 3. Seed Experiences
    const experiences = [
      {
        companyName: 'Codesoft',
        companyLogo: '/assets/mern.png',
        role: 'Web Development Intern',
        duration: 'Oct 2025 - Nov 2025',
        description: 'Basics of HTML5, CSS3, JavaScript, and Canva. Built static web structures, styled elements with CSS layouts, and added interactivity using vanilla JS.',
        technologies: ['HTML5', 'CSS3', 'JavaScript', 'Canva'],
        completionCertificateUrl: '/assets/certifications/codesoft.jpeg',
      }
    ];

    await Experience.insertMany(experiences);
    console.log('Seeded Internships.');

    // 4. Seed Projects
    const projects = [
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

    await Project.insertMany(projects);
    console.log('Seeded Projects.');

    // 5. Seed Certificates
    const certificates = [
      { title: 'GeeksforGeeks 160 Challenge', issuer: 'GeeksforGeeks', issueDate: new Date('2025-12-15'), imageUrl: '/assets/certifications/gfg160.png', category: 'Programming' },
      { title: 'Array Coding Certification', issuer: 'HackerRank', issueDate: new Date('2025-08-10'), imageUrl: '/assets/certifications/Arrays.png', category: 'Algorithms' },
      { title: 'Python Programming', issuer: 'Great Learning', issueDate: new Date('2025-06-20'), imageUrl: '/assets/certifications/python.jpeg', category: 'Programming' },
      { title: 'CodeChef Daily Streaks Certificate', issuer: 'CodeChef', issueDate: new Date('2025-11-05'), imageUrl: '/assets/certifications/codechef.png', category: 'Competitive Programming' },
      { title: 'SQL Problem Solving Badge', issuer: 'HackerRank', issueDate: new Date('2025-09-12'), imageUrl: '/assets/certifications/sqphackerrank.png', category: 'Databases' },
      { title: 'HTML and CSS Development', issuer: 'Udemy', issueDate: new Date('2025-05-18'), imageUrl: '/assets/certifications/htmlcss.jpeg', category: 'Frontend' },
      { title: 'Cisco Networking Essentials', issuer: 'Cisco Networking Academy', issueDate: new Date('2025-07-22'), imageUrl: '/assets/certifications/cisco.png', category: 'Technical' },
      { title: 'Edureka Web Technologies', issuer: 'Edureka', issueDate: new Date('2025-04-10'), imageUrl: '/assets/certifications/edureka.jpeg', category: 'Frontend' },
      { title: 'Accenture Developer Virtual Internship', issuer: 'Accenture / Forage', issueDate: new Date('2025-10-18'), imageUrl: '/assets/certifications/accenture.png', category: 'Internship' },
      { title: 'Advanced CSS Layouts', issuer: 'HackerRank', issueDate: new Date('2025-09-02'), imageUrl: '/assets/certifications/css.png', category: 'Frontend' },
      { title: 'Hackathon Contributor Certificate', issuer: 'Bansal College', issueDate: new Date('2025-10-30'), imageUrl: '/assets/certifications/hackathon.jpeg', category: 'Events' }
    ];

    await Certificate.insertMany(certificates);
    console.log('Seeded Certifications.');

    // 6. Seed Achievements
    const achievements = [
      {
        title: 'LeetCode 350+ Solved',
        description: 'Solved over 350 algorithmic problems on LeetCode with Java/SQL. Earned multiple daily streaks badges: 50 Days (2025), 50 Days (2026), 100 Days (2025).',
        date: new Date('2026-04-01'),
        category: 'Competitive Programming',
        link: 'https://leetcode.com/Yashwani-Kushwaha/'
      },
      {
        title: 'CodeChef 450+ Solved',
        description: 'Solved over 450 problems using Java and JS. Earned Golden Badge for problem-solving and Diamond Badge for Daily Streaks.',
        date: new Date('2026-03-15'),
        category: 'Competitive Programming',
        link: 'https://www.codechef.com/users/yashwani123'
      },
      {
        title: 'HackerRank Certified',
        description: 'Earned 3 badges and 3 certificates in Java, CSS, SQL, and general problem solving.',
        date: new Date('2025-09-20'),
        category: 'Competitive Programming',
        link: 'https://www.hackerrank.com/yashwanikushwah1'
      }
    ];
    await Achievement.insertMany(achievements);
    console.log('Seeded Achievements.');

    // 7. Seed Resume
    const seededResume = await Resume.create({
      title: 'Yashwani Kushwaha Resume',
      pdfUrl: '/assets/Ykush-PersonalResume .pdf',
      version: 'v1.0',
      isActive: true,
    });
    console.log('Seeded Resume document.');

    // 8. Seed global settings
    await Settings.create({
      homepage: {
        heroTitle: "Hi, I'm Yashwani Kushwaha",
        heroSubtitle: "Full Stack Developer",
        aboutMeText: "I'm a passionate and creative final-year Computer Science Engineering student with a background in web development. I focus on logical thinking, algorithmic problem solving, and building high-performance full-stack applications.",
        cgpa: 8.56,
        profileImage: "/assets/profile.jpeg",
      },
      socialLinks: {
        github: "https://github.com/Yashwani45",
        linkedin: "https://www.linkedin.com/in/yashwani-kushwaha-3942842a5",
        leetcode: "https://leetcode.com/Yashwani-Kushwaha/",
        geeksforgeeks: "https://www.geeksforgeeks.org/", // placeholder
        codechef: "https://www.codechef.com/users/yashwani123",
        email: "yashwanikushwaha1@gmail.com",
        instagram: "https://instagram.com/Algo.Yash",
        codeforces: "",
      },
      seo: {
        siteTitle: "Yashwani Kushwaha | B.Tech CSE Portfolio",
        metaDescription: "Professional Portfolio of Yashwani Kushwaha. Computer Science Student, MERN Stack Developer, and Competitive Programmer.",
        keywords: ["Yashwani Kushwaha", "Bansal College Bhopal", "B.Tech CSE", "MERN Stack Developer", "Java Developer", "LeetCode Java"],
        ogImage: "/assets/profile.jpeg",
        robotsText: "User-agent: *\nAllow: /",
      },
      theme: {
        primaryColor: "#4f46e5", // Indigo-600
        accentColor: "#db2777", // Pink-600
        announcementText: "Actively looking for SDE Internships and Placements!",
        darkModeByDefault: true,
      },
    });
    console.log('Seeded Global Config settings.');

    console.log('Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error during seeding:', error);
    process.exit(1);
  }
};

seedDatabase();
