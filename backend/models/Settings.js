import mongoose from 'mongoose';

const settingsSchema = new mongoose.Schema(
  {
    homepage: {
      heroTitle: { type: String, default: "Hi, I'm Yashwani Kushwaha" },
      heroSubtitle: { type: String, default: "Full Stack Developer" },
      aboutMeText: { type: String, default: "" },
      cgpa: { type: Number, default: 8.56 },
      profileImage: { type: String, default: "" },
    },
    socialLinks: {
      github: { type: String, default: "" },
      linkedin: { type: String, default: "" },
      leetcode: { type: String, default: "" },
      geeksforgeeks: { type: String, default: "" },
      codechef: { type: String, default: "" },
      email: { type: String, default: "" },
      instagram: { type: String, default: "" },
      codeforces: { type: String, default: "" },
    },
    seo: {
      siteTitle: { type: String, default: "Yashwani Kushwaha | Portfolio" },
      metaDescription: { type: String, default: "Professional portfolio of Yashwani Kushwaha, CSE Student & Full Stack Developer." },
      keywords: { type: [String], default: ["Yashwani Kushwaha", "B.Tech CSE", "Full Stack Developer", "Software Engineer"] },
      ogImage: { type: String, default: "" },
      robotsText: { type: String, default: "User-agent: *\nAllow: /" },
    },
    theme: {
      primaryColor: { type: String, default: "#6366f1" }, // Indigo default
      accentColor: { type: String, default: "#ec4899" }, // Pink default
      announcementText: { type: String, default: "" },
      darkModeByDefault: { type: Boolean, default: true },
    },
  },
  { timestamps: true }
);

const Settings = mongoose.model('Settings', settingsSchema);
export default Settings;
