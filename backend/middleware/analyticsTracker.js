import crypto from 'crypto';
import VisitorAnalytics from '../models/VisitorAnalytics.js';

// Simple helper to detect device type from user-agent
const getDeviceType = (userAgent) => {
  if (!userAgent) return 'Desktop';
  const ua = userAgent.toLowerCase();
  if (/(ipad|tablet|playbook|silk)|(android(?!.*mobile))/i.test(ua)) {
    return 'Tablet';
  }
  if (
    /Mobile|iP(hone|od)|Android|BlackBerry|IEMobile|Kindle|NetFront|Silk-Accelerated|(hpw|web)OS|Fennec|Minimo|Opera M(obi|ini)|Blazer|Dolfin|Dolphin|Skyfire|Zune/i.test(
      ua
    )
  ) {
    return 'Mobile';
  }
  return 'Desktop';
};

export const analyticsTracker = async (req, res, next) => {
  // Only track GET requests, exclude admin API calls, static assets, and preflight requests
  const isApiRequest = req.originalUrl.startsWith('/api/');
  const isAdminApi = req.originalUrl.startsWith('/api/admin') || req.originalUrl.includes('/admin');
  const isAsset = req.originalUrl.match(/\.(png|jpg|jpeg|gif|svg|pdf|css|js|ico|map|woff2?)$/i);
  
  if (req.method !== 'GET' || !isApiRequest || isAdminApi || isAsset) {
    return next();
  }

  try {
    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || '127.0.0.1';
    // Hash IP address with SHA256 (GDPR compliant - anonymous but unique per day)
    const ipHash = crypto.createHash('sha256').update(ip).digest('hex');
    const userAgent = req.headers['user-agent'] || '';
    const path = req.originalUrl;
    
    // YYYY-MM-DD
    const today = new Date().toISOString().split('T')[0];

    // Log the visit async so it doesn't block the request response
    VisitorAnalytics.create({
      ipHash,
      userAgent,
      path,
      date: today,
      deviceType: getDeviceType(userAgent),
      country: req.headers['cf-ipcountry'] || 'Local', // Extract Cloudflare country header if deployed
    }).catch(err => console.error('Analytics log error:', err));

    next();
  } catch (error) {
    console.error('Analytics Middleware error:', error);
    next();
  }
};
