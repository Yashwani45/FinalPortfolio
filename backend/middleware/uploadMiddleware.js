import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { cloudinary, isCloudinaryConfigured } from '../config/cloudinary.js';

// Ensure upload directory exists
const uploadDir = 'uploads';
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer Storage Configuration (disk storage)
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, `${file.fieldname}-${uniqueSuffix}${path.extname(file.originalname)}`);
  },
});

// File Filter (Images and PDFs only)
const fileFilter = (req, file, cb) => {
  const filetypes = /jpeg|jpg|png|webp|gif|pdf/;
  const mimetype = filetypes.test(file.mimetype);
  const extname = filetypes.test(path.extname(file.originalname).toLowerCase());

  if (mimetype && extname) {
    return cb(null, true);
  }
  cb(new Error('Only images (.jpg, .jpeg, .png, .webp, .gif) and PDFs (.pdf) are allowed!'));
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
});

// Middleware helper to handle Cloudinary upload and local cleanup
export const handleFileUpload = async (req, res, next) => {
  if (!req.file) {
    return next();
  }

  const localFilePath = req.file.path;

  try {
    if (isCloudinaryConfigured) {
      console.log('Uploading file to Cloudinary...');
      
      // Determine folder based on file type
      const folderName = req.file.mimetype === 'application/pdf' ? 'portfolio_resumes' : 'portfolio_images';
      const resourceType = req.file.mimetype === 'application/pdf' ? 'raw' : 'image';

      try {
        const uploadResult = await cloudinary.uploader.upload(localFilePath, {
          folder: folderName,
          resource_type: resourceType,
        });

        // Delete the file from local storage after successful Cloudinary upload
        fs.unlinkSync(localFilePath);

        // Replace req.file.path with the secure Cloudinary URL
        req.file.path = uploadResult.secure_url;
        console.log(`Cloudinary Upload Success: ${uploadResult.secure_url}`);
      } catch (cloudinaryError) {
        console.warn('Cloudinary upload failed, falling back to local server storage:', cloudinaryError.message);
        
        // Fallback: build a relative/absolute path for serving locally
        const serverUrl = `${req.protocol}://${req.get('host')}`;
        // Clean path to use forward slashes
        const cleanedPath = localFilePath.replace(/\\/g, '/');
        req.file.path = `${serverUrl}/${cleanedPath}`;
        console.log(`Local Fallback Upload Success: ${req.file.path}`);
      }
    } else {
      // Fallback: build a relative/absolute path for serving locally
      const serverUrl = `${req.protocol}://${req.get('host')}`;
      // Clean path to use forward slashes
      const cleanedPath = localFilePath.replace(/\\/g, '/');
      req.file.path = `${serverUrl}/${cleanedPath}`;
      console.log(`Local Upload Success: ${req.file.path}`);
    }
    next();
  } catch (error) {
    console.error('File processing failed:', error);
    // Cleanup local file in case of error
    if (fs.existsSync(localFilePath)) {
      fs.unlinkSync(localFilePath);
    }
    return res.status(500).json({ message: 'File upload processing failed', error: error.message });
  }
};

export const uploadSingle = upload.single('file');
