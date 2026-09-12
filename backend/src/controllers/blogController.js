const Blog = require('../models/Blog');

// Create new blog post (admin only)
const createBlogPost = async (req, res) => {
  try {
    const {
      blogTitle,
      slug,
      subtitle,
      featureImage,
      blogContent,
      author,
      authorDescription,
      position,
      publishedDate,
      scheduledAt,
      status,
      featured,
      category,
      metaTitle,
      metaDescription,
      keywords,
      tags,
      indexNoindex,
      followNofollow,
      faqs
    } = req.body;

    if (!blogTitle || !slug || !featureImage || !blogContent) {
      return res.status(400).json({ message: 'blogTitle, slug, featureImage, and blogContent are required fields.' });
    }

    // Check slug uniqueness
    const exists = await Blog.findOne({ slug });
    if (exists) {
      return res.status(400).json({ message: 'A blog post with this URL slug already exists.' });
    }

    const effectivePubDate = (status === 'scheduled' && scheduledAt)
      ? new Date(scheduledAt)
      : (publishedDate ? new Date(publishedDate) : new Date());

    const blog = new Blog({
      blogTitle,
      slug,
      subtitle,
      featureImage,
      blogContent,
      author: author || 'Parth Rental',
      authorDescription,
      position,
      publishedDate: effectivePubDate,
      scheduledAt: scheduledAt ? new Date(scheduledAt) : null,
      status: status || 'publish',
      featured: featured || false,
      category: category || 'Travel',
      metaTitle: metaTitle || blogTitle.slice(0, 70),
      metaDescription: metaDescription || (subtitle ? subtitle.slice(0, 160) : ''),
      keywords: keywords || [],
      tags: tags || [],
      indexNoindex: indexNoindex !== false,
      followNofollow: followNofollow !== false,
      faqs: faqs || []
    });

    const saved = await blog.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get all blog posts (admin grid view)
const getAllBlogPosts = async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update blog post details (admin only)
const updateBlogPost = async (req, res) => {
  try {
    const {
      blogTitle,
      slug,
      subtitle,
      featureImage,
      blogContent,
      author,
      authorDescription,
      position,
      publishedDate,
      scheduledAt,
      status,
      featured,
      category,
      metaTitle,
      metaDescription,
      keywords,
      tags,
      indexNoindex,
      followNofollow,
      faqs
    } = req.body;

    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ message: 'Blog post not found.' });
    }

    // Check slug uniqueness if changed
    if (slug && slug !== blog.slug) {
      const exists = await Blog.findOne({ slug });
      if (exists) {
        return res.status(400).json({ message: 'A blog post with this URL slug already exists.' });
      }
      blog.slug = slug;
    }

    if (blogTitle) blog.blogTitle = blogTitle;
    if (subtitle !== undefined) blog.subtitle = subtitle;
    if (featureImage) blog.featureImage = featureImage;
    if (blogContent) blog.blogContent = blogContent;
    if (author) blog.author = author;
    if (authorDescription !== undefined) blog.authorDescription = authorDescription;
    if (position !== undefined) blog.position = position;
    if (status) blog.status = status;
    if (status === 'scheduled' && scheduledAt) {
      blog.scheduledAt = new Date(scheduledAt);
      blog.publishedDate = new Date(scheduledAt);
    } else if (scheduledAt !== undefined) {
      blog.scheduledAt = scheduledAt ? new Date(scheduledAt) : null;
      if (publishedDate) blog.publishedDate = new Date(publishedDate);
    } else if (publishedDate) {
      blog.publishedDate = new Date(publishedDate);
    }
    if (featured !== undefined) blog.featured = featured;
    if (category) blog.category = category;
    if (metaTitle !== undefined) blog.metaTitle = metaTitle;
    if (metaDescription !== undefined) blog.metaDescription = metaDescription;
    if (keywords) blog.keywords = keywords;
    if (tags) blog.tags = tags;
    if (indexNoindex !== undefined) blog.indexNoindex = indexNoindex;
    if (followNofollow !== undefined) blog.followNofollow = followNofollow;
    if (faqs !== undefined) blog.faqs = faqs;

    const updated = await blog.save();
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete blog post (admin only)
const deleteBlogPost = async (req, res) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);
    if (!blog) {
      return res.status(404).json({ message: 'Blog post not found.' });
    }
    res.json({ message: 'Blog post deleted successfully.' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get published blog posts (public list view)
// Also shows scheduled blogs whose scheduledAt date has passed
const getPublicBlogPosts = async (req, res) => {
  try {
    const now = new Date();

    // Auto transition any scheduled blogs whose scheduledAt <= now to publish with matching publishedDate
    await Blog.updateMany(
      { status: 'scheduled', scheduledAt: { $lte: now } },
      [
        {
          $set: {
            status: 'publish',
            publishedDate: '$scheduledAt'
          }
        }
      ]
    );

    const blogs = await Blog.find({
      $or: [
        { status: 'publish' },
        { status: 'scheduled', scheduledAt: { $lte: now } }
      ]
    }).sort({ publishedDate: -1 });
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single published blog post details (public details view)
// Also serves scheduled blogs whose scheduledAt date has passed
const getPublicBlogDetails = async (req, res) => {
  try {
    const { slug } = req.params;
    const now = new Date();

    // Auto transition single post if scheduled time has passed
    await Blog.updateOne(
      { slug, status: 'scheduled', scheduledAt: { $lte: now } },
      [
        {
          $set: {
            status: 'publish',
            publishedDate: '$scheduledAt'
          }
        }
      ]
    );

    const blog = await Blog.findOne({
      slug,
      $or: [
        { status: 'publish' },
        { status: 'scheduled', scheduledAt: { $lte: now } }
      ]
    });
    if (!blog) {
      return res.status(404).json({ message: 'Blog post not found.' });
    }
    res.json(blog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createBlogPost,
  getAllBlogPosts,
  updateBlogPost,
  deleteBlogPost,
  getPublicBlogPosts,
  getPublicBlogDetails
};
