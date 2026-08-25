import Blog from '../models/Blog.js';

// @desc    Get all blogs (public blogs only show published; admin gets all)
// @route   GET /api/blogs
// @access  Public
export const getBlogs = async (req, res) => {
  const { category, search, status } = req.query;
  const query = {};

  // For public client requests, only return published blogs unless admin is viewing drafts
  if (status && status !== 'all') {
    query.status = status;
  } else if (!status) {
    // Default to published for guest views
    query.status = 'published';
  }

  if (category) {
    query.category = category;
  }

  if (search) {
    query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { content: { $regex: search, $options: 'i' } },
      { tags: { $in: [new RegExp(search, 'i')] } }
    ];
  }

  try {
    const blogs = await Blog.find(query).sort({ createdAt: -1 });
    return res.status(200).json({ blogs });
  } catch (error) {
    return res.status(500).json({ message: 'Error retrieving blogs', error: error.message });
  }
};

// @desc    Get a single blog by slug or ID
// @route   GET /api/blogs/:slugOrId
// @access  Public
export const getBlogBySlugOrId = async (req, res) => {
  const { slugOrId } = req.params;
  try {
    // Check if slugOrId is a valid mongoose object ID
    const isId = slugOrId.match(/^[0-9a-fA-F]{24}$/);
    const query = isId ? { _id: slugOrId } : { slug: slugOrId.toLowerCase() };

    const blog = await Blog.findOne(query);
    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }
    return res.status(200).json({ blog });
  } catch (error) {
    return res.status(500).json({ message: 'Error retrieving blog', error: error.message });
  }
};

// @desc    Create a blog
// @route   POST /api/blogs
// @access  Private/Admin
export const createBlog = async (req, res) => {
  try {
    const blogData = { ...req.body };
    if (typeof blogData.tags === 'string') {
      try {
        blogData.tags = JSON.parse(blogData.tags);
      } catch (e) {
        blogData.tags = blogData.tags.split(',').map(s => s.trim());
      }
    }
    if (typeof blogData.seoKeywords === 'string') {
      try {
        blogData.seoKeywords = JSON.parse(blogData.seoKeywords);
      } catch (e) {
        blogData.seoKeywords = blogData.seoKeywords.split(',').map(s => s.trim());
      }
    }

    // Verify slug uniqueness if user manually edits it
    if (blogData.slug) {
      const slugExists = await Blog.findOne({ slug: blogData.slug.toLowerCase() });
      if (slugExists) {
        return res.status(400).json({ message: 'A blog with this custom slug already exists' });
      }
    }

    const blog = await Blog.create(blogData);
    return res.status(201).json({ message: 'Blog post created successfully', blog });
  } catch (error) {
    return res.status(400).json({ message: 'Error creating blog', error: error.message });
  }
};

// @desc    Update a blog
// @route   PUT /api/blogs/:id
// @access  Private/Admin
export const updateBlog = async (req, res) => {
  try {
    const blogData = { ...req.body };
    if (typeof blogData.tags === 'string') {
      try {
        blogData.tags = JSON.parse(blogData.tags);
      } catch (e) {
        blogData.tags = blogData.tags.split(',').map(s => s.trim());
      }
    }
    if (typeof blogData.seoKeywords === 'string') {
      try {
        blogData.seoKeywords = JSON.parse(blogData.seoKeywords);
      } catch (e) {
        blogData.seoKeywords = blogData.seoKeywords.split(',').map(s => s.trim());
      }
    }

    if (blogData.slug) {
      const slugExists = await Blog.findOne({
        slug: blogData.slug.toLowerCase(),
        _id: { $ne: req.params.id }
      });
      if (slugExists) {
        return res.status(400).json({ message: 'A blog with this slug already exists' });
      }
    }

    const blog = await Blog.findByIdAndUpdate(req.params.id, blogData, {
      new: true,
      runValidators: true,
    });

    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    return res.status(200).json({ message: 'Blog post updated successfully', blog });
  } catch (error) {
    return res.status(400).json({ message: 'Error updating blog', error: error.message });
  }
};

// @desc    Delete a blog
// @route   DELETE /api/blogs/:id
// @access  Private/Admin
export const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);
    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }
    return res.status(200).json({ message: 'Blog post deleted successfully' });
  } catch (error) {
    return res.status(500).json({ message: 'Error deleting blog', error: error.message });
  }
};
