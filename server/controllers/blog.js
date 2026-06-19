import prisma from '../utils/db.js';

const generateSlug = (title) => {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

export const getBlogPosts = async (req, res) => {
  try {
    const { category, search, all } = req.query;

    // Filters
    const where = {};
    
    // Non-admins can only see published posts
    if (!all || req.user?.role !== 'admin') {
      where.status = 'published';
    }

    if (category && category !== 'All') {
      where.category = category;
    }

    if (search) {
      where.OR = [
        { title: { contains: search } },
        { content: { contains: search } },
      ];
    }

    const posts = await prisma.blogPost.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        author: {
          select: { name: true, profilePhoto: true },
        },
      },
    });

    return res.status(200).json({ posts });
  } catch (error) {
    console.error('Get Blog Posts error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};

export const getBlogPostBySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    const post = await prisma.blogPost.findUnique({
      where: { slug },
      include: {
        author: {
          select: { name: true, profilePhoto: true },
        },
      },
    });

    if (!post) {
      return res.status(404).json({ message: 'Blog post not found.' });
    }

    return res.status(200).json({ post });
  } catch (error) {
    console.error('Get Blog Post by Slug error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};

export const createBlogPost = async (req, res) => {
  try {
    const { title, category, content, thumbnailUrl, status, metaDescription } = req.body;
    const authorId = req.user.id; // Admin user

    if (!title || !category || !content) {
      return res.status(400).json({ message: 'Title, category, and content are required.' });
    }

    const baseSlug = generateSlug(title);
    let slug = baseSlug;
    let counter = 1;

    // Check slug uniqueness
    while (true) {
      const existing = await prisma.blogPost.findUnique({ where: { slug } });
      if (!existing) break;
      slug = `${baseSlug}-${counter}`;
      counter++;
    }

    const post = await prisma.blogPost.create({
      data: {
        title,
        slug,
        category,
        content,
        thumbnailUrl: thumbnailUrl || null,
        authorId,
        status: status || 'draft',
        metaDescription: metaDescription || null,
      },
    });

    return res.status(201).json({
      message: 'Blog post created successfully!',
      post,
    });
  } catch (error) {
    console.error('Create Blog Post error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};

export const updateBlogPost = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, category, content, thumbnailUrl, status, metaDescription } = req.body;

    const post = await prisma.blogPost.findUnique({ where: { id } });
    if (!post) {
      return res.status(404).json({ message: 'Blog post not found.' });
    }

    const updateData = {
      category,
      content,
      thumbnailUrl,
      status,
      metaDescription,
    };

    if (title && title !== post.title) {
      updateData.title = title;
      const baseSlug = generateSlug(title);
      let slug = baseSlug;
      let counter = 1;
      
      while (true) {
        const existing = await prisma.blogPost.findUnique({ where: { slug } });
        if (!existing || existing.id === id) break;
        slug = `${baseSlug}-${counter}`;
        counter++;
      }
      updateData.slug = slug;
    }

    const updated = await prisma.blogPost.update({
      where: { id },
      data: updateData,
    });

    return res.status(200).json({
      message: 'Blog post updated successfully!',
      post: updated,
    });
  } catch (error) {
    console.error('Update Blog Post error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};

export const deleteBlogPost = async (req, res) => {
  try {
    const { id } = req.params;

    const post = await prisma.blogPost.findUnique({ where: { id } });
    if (!post) {
      return res.status(404).json({ message: 'Blog post not found.' });
    }

    await prisma.blogPost.delete({ where: { id } });
    return res.status(200).json({ message: 'Blog post deleted successfully.' });
  } catch (error) {
    console.error('Delete Blog Post error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};
