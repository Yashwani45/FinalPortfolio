import Project from '../models/Project.js';
import Skill from '../models/Skill.js';
import Certificate from '../models/Certificate.js';
import Experience from '../models/Experience.js';
import Achievement from '../models/Achievement.js';
import Blog from '../models/Blog.js';
import Resume from '../models/Resume.js';
import ContactMessage from '../models/ContactMessage.js';
import VisitorAnalytics from '../models/VisitorAnalytics.js';

// Helper to get date string N days ago
const getPastDateString = (daysAgo) => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString().split('T')[0];
};

// @desc    Get dashboard metrics and charts data
// @route   GET /api/analytics/dashboard
// @access  Private/Admin
export const getDashboardStats = async (req, res) => {
  try {
    // 1. Fetch Quick Count Stats
    const projectCount = await Project.countDocuments();
    const skillCount = await Skill.countDocuments();
    const certificateCount = await Certificate.countDocuments();
    const experienceCount = await Experience.countDocuments();
    const achievementCount = await Achievement.countDocuments();
    const blogCount = await Blog.countDocuments();
    const totalMessagesCount = await ContactMessage.countDocuments();
    const unreadMessagesCount = await ContactMessage.countDocuments({ isReplied: false });

    // 2. Fetch Resume Downloads
    const resumes = await Resume.find({});
    const totalResumeDownloads = resumes.reduce((acc, curr) => acc + (curr.downloadCount || 0), 0);

    // 3. Fetch Overall Visitor Metrics
    const totalPageViews = await VisitorAnalytics.countDocuments();
    
    // Unique visitors (all-time)
    const uniqueVisitorsResult = await VisitorAnalytics.aggregate([
      { $group: { _id: '$ipHash' } },
      { $count: 'count' }
    ]);
    const totalUniqueVisitors = uniqueVisitorsResult[0]?.count || 0;

    // 4. Device Type Distribution
    const deviceStats = await VisitorAnalytics.aggregate([
      { $group: { _id: '$deviceType', count: { $sum: 1 } } }
    ]);
    const devices = { Mobile: 0, Tablet: 0, Desktop: 0 };
    deviceStats.forEach(stat => {
      if (stat._id in devices) {
        devices[stat._id] = stat.count;
      }
    });

    // 5. Daily Visitor Data for the last 14 days (Timeline Chart)
    const dateLimit = getPastDateString(14);
    const dailyStats = await VisitorAnalytics.aggregate([
      { $match: { date: { $gte: dateLimit } } },
      {
        $group: {
          _id: '$date',
          views: { $sum: 1 },
          ips: { $addToSet: '$ipHash' }
        }
      },
      { $sort: { _id: 1 } } // Sort chronologically
    ]);

    // Format dailyStats for charts: { date: 'YYYY-MM-DD', views: X, visitors: Y }
    const timeline = dailyStats.map(stat => ({
      date: stat._id,
      views: stat.views,
      visitors: stat.ips.length
    }));

    // 6. Fetch Recent Projects & Messages for Dashboard View
    const recentProjects = await Project.find({}).sort({ createdAt: -1 }).limit(5);
    const recentMessages = await ContactMessage.find({}).sort({ createdAt: -1 }).limit(5);

    return res.status(200).json({
      counts: {
        projects: projectCount,
        skills: skillCount,
        certificates: certificateCount,
        experiences: experienceCount,
        achievements: achievementCount,
        blogs: blogCount,
        messages: totalMessagesCount,
        unreadMessages: unreadMessagesCount,
        resumeDownloads: totalResumeDownloads,
        totalPageViews,
        totalUniqueVisitors
      },
      devices,
      timeline,
      recentProjects,
      recentMessages
    });
  } catch (error) {
    console.error('Analytics aggregation error:', error);
    return res.status(500).json({ message: 'Error aggregating dashboard analytics', error: error.message });
  }
};
