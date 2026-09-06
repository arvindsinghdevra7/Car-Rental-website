'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaBlog, 
  FaPlus, 
  FaSearch, 
  FaEdit, 
  FaTrash, 
  FaGlobe, 
  FaUser, 
  FaCalendarAlt, 
  FaCheck, 
  FaEye 
} from 'react-icons/fa';
import dynamic from 'next/dynamic';

// Dynamically import Lexical Editor with SSR disabled (editor interacts with DOMParser)
const LexicalEditor = dynamic(
  () => import('@/components/LexicalEditor/LexicalEditor'),
  { ssr: false }
);

export default function AdminBlogsPage() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusMsg, setStatusMsg] = useState({ text: '', type: '' });
  const [currentUser, setCurrentUser] = useState(null);

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null); // null = Add Mode
  const [uploadingImage, setUploadingImage] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    blogTitle: '',
    slug: '',
    subtitle: '',
    featureImage: '',
    blogContent: '',
    author: 'Parth Rental',
    authorDescription: '',
    position: 'Rajasthan Tour Expert',
    status: 'publish',
    scheduledAt: '',
    featured: false,
    category: 'Travel',
    metaTitle: '',
    metaDescription: '',
    keywordsInput: '',
    indexNoindex: true,
    followNofollow: true,
    faqs: []
  });

  const fetchBlogs = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/blogs`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!res.ok) throw new Error('API communication error');
      const data = await res.json();
      setBlogs(data);
    } catch (err) {
      console.error('Error fetching blogs:', err);
      setError('Could not load blogs. Make sure your backend server is online.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
    const storedUser = localStorage.getItem('admin');
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }
  }, []);

  const showNotification = (text, type = 'success') => {
    setStatusMsg({ text, type });
    setTimeout(() => setStatusMsg({ text: '', type: '' }), 4000);
  };

  // Helper to slugify text
  const slugify = (text) => {
    return text
      .toString()
      .toLowerCase()
      .trim()
      .replace(/\s+/g, '-') // Replace spaces with -
      .replace(/[^\w\-]+/g, '') // Remove all non-word chars
      .replace(/\-\-+/g, '-') // Replace multiple - with single -
      .replace(/^-+/, '') // Trim - from start
      .replace(/-+$/, ''); // Trim - from end
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    const val = type === 'checkbox' ? checked : value;
    
    setFormData((prev) => {
      const updated = { ...prev, [name]: val };
      // Auto-generate slug from title in Add mode
      if (name === 'blogTitle' && !editingBlog) {
        updated.slug = slugify(value);
      }
      return updated;
    });
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const token = localStorage.getItem('token');
    const uploadData = new FormData();
    uploadData.append('image', file);

    setUploadingImage(true);
    setError('');

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/upload`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}` 
        },
        body: uploadData
      });

      if (!res.ok) throw new Error('Failed to upload image');
      const data = await res.json();
      
      setFormData(prev => ({ ...prev, featureImage: data.url }));
    } catch (err) {
      console.error(err);
      setError('Failed to upload image. Please try again.');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleEditorChange = (htmlContent) => {
    setFormData((prev) => ({ ...prev, blogContent: htmlContent }));
  };

  const handleAddFaq = () => {
    setFormData((prev) => ({
      ...prev,
      faqs: [...(prev.faqs || []), { question: '', answer: '' }]
    }));
  };

  const handleRemoveFaq = (index) => {
    setFormData((prev) => {
      const newFaqs = [...prev.faqs];
      newFaqs.splice(index, 1);
      return { ...prev, faqs: newFaqs };
    });
  };

  const handleFaqChange = (index, field, value) => {
    setFormData((prev) => {
      const newFaqs = [...prev.faqs];
      newFaqs[index] = { ...newFaqs[index], [field]: value };
      return { ...prev, faqs: newFaqs };
    });
  };

  const handleOpenAddModal = () => {
    setEditingBlog(null);
    setFormData({
      blogTitle: '',
      slug: '',
      subtitle: '',
      featureImage: '',
      blogContent: '',
      author: 'Parth Rental',
      authorDescription: '',
      position: 'Rajasthan Tour Expert',
      status: 'publish',
      scheduledAt: '',
      featured: false,
      category: 'Travel',
      metaTitle: '',
      metaDescription: '',
      keywordsInput: '',
      indexNoindex: true,
      followNofollow: true
    });
    setError('');
    setShowModal(true);
  };

  const handleOpenEditModal = (blog) => {
    setEditingBlog(blog);
    setFormData({
      blogTitle: blog.blogTitle,
      slug: blog.slug,
      subtitle: blog.subtitle || '',
      featureImage: blog.featureImage,
      blogContent: blog.blogContent,
      author: blog.author || 'Parth Rental',
      authorDescription: blog.authorDescription || '',
      position: blog.position || '',
      status: blog.status || 'publish',
      scheduledAt: blog.scheduledAt ? new Date(blog.scheduledAt).toISOString().slice(0,16) : '',
      featured: blog.featured || false,
      category: blog.category || 'Travel',
      metaTitle: blog.metaTitle || '',
      metaDescription: blog.metaDescription || '',
      keywordsInput: Array.isArray(blog.keywords) ? blog.keywords.join(', ') : '',
      indexNoindex: blog.indexNoindex !== false,
      followNofollow: blog.followNofollow !== false,
      faqs: blog.faqs || []
    });
    setError('');
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this blog post?')) return;
    const token = localStorage.getItem('token');
    if (!token) return;

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/blogs/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!res.ok) throw new Error('Failed to delete blog post');
      showNotification('Blog post deleted successfully.', 'success');
      await fetchBlogs();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.blogContent || formData.blogContent === '<p><br></p>') {
      setError('Blog content cannot be empty.');
      return;
    }

    const token = localStorage.getItem('token');
    if (!token) {
      alert('Session expired. Please log in.');
      return;
    }

    const keywordsArray = formData.keywordsInput
      ? formData.keywordsInput.split(',').map((k) => k.trim()).filter(Boolean)
      : [];

    const payload = {
      blogTitle: formData.blogTitle.trim(),
      slug: formData.slug.trim(),
      subtitle: formData.subtitle.trim(),
      featureImage: formData.featureImage.trim(),
      blogContent: formData.blogContent,
      author: formData.author.trim(),
      authorDescription: formData.authorDescription.trim(),
      position: formData.position.trim(),
      status: formData.status,
      scheduledAt: formData.status === 'scheduled' && formData.scheduledAt 
        ? new Date(formData.scheduledAt).toISOString()  // Converts local IST time → UTC ISO string correctly
        : null,
      featured: formData.featured,
      category: formData.category.trim(),
      metaTitle: formData.metaTitle.trim(),
      metaDescription: formData.metaDescription.trim(),
      keywords: keywordsArray,
      indexNoindex: formData.indexNoindex,
      followNofollow: formData.followNofollow,
      faqs: (formData.faqs || []).filter(f => f.question.trim() !== '' && f.answer.trim() !== '').map(f => ({
        question: f.question.trim(),
        answer: f.answer.trim()
      }))
    };

    try {
      let res;
      if (editingBlog) {
        res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/blogs/${editingBlog._id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(payload)
        });
      } else {
        res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/blogs`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(payload)
        });
      }

      let data = null;
      const contentType = res.headers.get("content-type");
      if (contentType && contentType.indexOf("application/json") !== -1) {
        data = await res.json();
      } else {
        const errText = await res.text();
        throw new Error(errText || `Server returned error status ${res.status}`);
      }

      if (!res.ok) throw new Error(data?.message || 'Failed to save blog post');

      showNotification(
        editingBlog ? 'Blog post updated successfully!' : 'New blog post created successfully!',
        'success'
      );
      await fetchBlogs();
      setShowModal(false);
    } catch (err) {
      setError(err.message);
    }
  };

  const filteredBlogs = blogs.filter(
    (b) =>
      b.blogTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.slug.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center gap-3">
        <div className="w-8 h-8 border-3 border-red-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-zinc-500 text-xs font-semibold uppercase tracking-wider">Loading blogs list...</p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h1 className="text-lg sm:text-xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <FaBlog className="text-red-500" />
            Blog Article Manager
          </h1>
          <p className="text-zinc-500 text-xs font-medium mt-0.5">
            Write travel guides, edit ride maps, configure custom structured JSON-LD blog schemas.
          </p>
        </div>

        {currentUser?.adminType !== 'sub' ? (
          <button
            onClick={handleOpenAddModal}
            className="bg-red-600 hover:bg-red-700 text-white font-extrabold px-4 py-2 rounded-lg text-xs transition-all shadow-lg hover:shadow-red-600/10 cursor-pointer flex items-center gap-2"
          >
            <FaPlus size={10} /> Write Article
          </button>
        ) : (
          <span className="px-3 py-1 rounded bg-zinc-800 text-[10px] text-zinc-400 font-bold uppercase tracking-wider">
            View-Only Access
          </span>
        )}
      </div>

      {/* Notifications */}
      {statusMsg.text && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`p-3 rounded-lg text-xs font-bold ${
            statusMsg.type === 'success' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'
          }`}
        >
          {statusMsg.type === 'success' ? '✅' : '⚠️'} {statusMsg.text}
        </motion.div>
      )}

      {/* Filter and Search Bar */}
      <div className="flex bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 items-center gap-2.5 max-w-sm">
        <FaSearch className="text-zinc-500 text-xs" />
        <input
          type="text"
          placeholder="Search by title, slug, or category..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-transparent border-none text-xs text-white focus:outline-none placeholder-zinc-500"
        />
      </div>

      {/* Main Table view */}
      <div className="bg-zinc-900 border border-zinc-850 rounded-xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-zinc-800 text-zinc-500 font-bold uppercase tracking-wider text-[9px] bg-zinc-950/40">
                <th className="py-3 px-4">Article Title & Summary</th>
                <th className="py-3 px-4">URL Slug Path</th>
                <th className="py-3 px-4">Author</th>
                <th className="py-3 px-4">Status / Category</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60 font-semibold text-zinc-300">
              {filteredBlogs.length === 0 ? (
                <tr>
                  <td colSpan="5" className="py-8 text-center text-zinc-500">
                    No articles written yet. Click "Write Article" to publish your first post.
                  </td>
                </tr>
              ) : (
                filteredBlogs.map((blog) => (
                  <tr key={blog._id} className="hover:bg-zinc-800/20 transition-colors">
                    <td className="py-3.5 px-4 max-w-xs sm:max-w-sm">
                      <div className="flex items-center gap-3">
                        <img 
                          src={blog.featureImage} 
                          alt={blog.blogTitle}
                          className="w-8 h-8 rounded-lg object-cover bg-zinc-950 border border-zinc-800 shrink-0" 
                        />
                        <div className="min-w-0">
                          <span className="text-white font-bold block truncate">{blog.blogTitle}</span>
                          <span className="text-[10px] text-zinc-500 block truncate mt-0.5">{blog.subtitle || 'No subtitle provided'}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <code className="text-red-500 font-bold tracking-wide">/blog/{blog.slug}</code>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="text-white font-bold block">{blog.author}</span>
                      <span className="text-[9px] text-zinc-500 block uppercase mt-0.5">{blog.position || 'Author'}</span>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex flex-col gap-1 items-start">
                        <span className={`px-1.5 py-0.5 rounded text-[8px] font-extrabold uppercase border ${
                          blog.status === 'publish' 
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                            : blog.status === 'scheduled'
                            ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                            : 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20'
                        }`}>
                          {blog.status === 'publish' ? 'Published' : blog.status === 'scheduled' ? '🕐 Scheduled' : 'Draft'}
                        </span>
                        {blog.status === 'scheduled' && blog.scheduledAt && (
                          <span className="text-[9px] text-amber-400/70 font-bold">
                            {new Date(blog.scheduledAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })} IST
                          </span>
                        )}
                        <span className="text-[9px] text-zinc-400 font-bold uppercase mt-0.5 px-1 bg-zinc-950/60 rounded">
                          {blog.category}
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex gap-2 justify-end">
                      {currentUser?.adminType !== 'sub' ? (
                        <div className="flex gap-2 justify-end">
                          <button
                            onClick={() => handleOpenEditModal(blog)}
                            className="bg-zinc-800 hover:bg-zinc-700 text-white font-extrabold py-1 px-2.5 rounded-lg text-[10px] transition-colors flex items-center gap-1 cursor-pointer"
                          >
                            <FaEdit size={8} /> Edit
                          </button>
                          <button
                            onClick={() => handleDelete(blog._id)}
                            className="bg-zinc-955 border border-zinc-800 hover:border-red-600/40 text-zinc-400 hover:text-red-500 py-1 px-2 rounded-lg text-[10px] transition-colors cursor-pointer"
                          >
                            <FaTrash size={8} />
                          </button>
                        </div>
                      ) : (
                        <span className="text-[10px] text-zinc-500 italic font-bold">No Actions</span>
                      )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* CREATE / EDIT ARTICLE MODAL */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-zinc-900 border border-zinc-800 w-full max-w-4xl h-[90vh] rounded-2xl shadow-2xl relative z-10 flex flex-col overflow-hidden"
            >
              {/* Modal Header */}
              <div className="flex justify-between items-center px-5 py-4 border-b border-zinc-800 shrink-0">
                <div>
                  <h3 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2">
                    <FaBlog className="text-red-500" />
                    {editingBlog ? 'Edit Blog Post' : 'Compose Blog Post'}
                  </h3>
                  <p className="text-[10px] text-zinc-500 mt-0.5">
                    {editingBlog ? 'Updating registered blog configuration' : 'Save draft or publish to live travel guidelines'}
                  </p>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-zinc-400 hover:text-white text-sm cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {/* Form Content Scrollbox */}
              <div className="p-5 flex-grow overflow-y-auto space-y-5">
                {error && (
                  <div className="p-2.5 bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold rounded-lg">
                    ⚠️ {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Title & Slug Row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-zinc-400 text-[10px] font-extrabold uppercase tracking-wider mb-1.5">Article Title</label>
                      <input
                        type="text"
                        name="blogTitle"
                        value={formData.blogTitle}
                        onChange={handleInputChange}
                        placeholder="e.g. 5 Best Places to Visit in Udaipur"
                        required
                        className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 rounded-lg px-3 py-2 text-xs sm:text-sm text-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-zinc-400 text-[10px] font-extrabold uppercase tracking-wider mb-1.5">URL Slug</label>
                      <input
                        type="text"
                        name="slug"
                        value={formData.slug}
                        onChange={handleInputChange}
                        placeholder="e.g. 5-best-places-udaipur"
                        required
                        className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 rounded-lg px-3 py-2 text-xs sm:text-sm text-white focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Subtitle & Image Row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-zinc-400 text-[10px] font-extrabold uppercase tracking-wider mb-1.5">Subtitle / Short Summary</label>
                      <input
                        type="text"
                        name="subtitle"
                        value={formData.subtitle}
                        onChange={handleInputChange}
                        placeholder="A quick summary showing on hover listings cards..."
                        className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 rounded-lg px-3 py-2 text-xs sm:text-sm text-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-zinc-400 text-[10px] font-extrabold uppercase tracking-wider mb-1.5">Feature Image</label>
                      <div className="flex items-center gap-3">
                        {formData.featureImage && (
                          <img 
                            src={formData.featureImage} 
                            alt="Preview" 
                            className="w-12 h-12 rounded object-cover border border-zinc-700 bg-zinc-900"
                          />
                        )}
                        <div className="flex-grow">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            disabled={uploadingImage}
                            className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 rounded-lg px-3 py-1.5 text-xs sm:text-sm text-zinc-400 file:mr-4 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-[10px] file:font-bold file:bg-zinc-800 file:text-white hover:file:bg-zinc-700 focus:outline-none cursor-pointer"
                          />
                          {uploadingImage && <p className="text-[9px] text-red-500 font-bold mt-1 tracking-wide">Uploading to Cloudinary...</p>}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Author Details Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-zinc-950/40 p-3 rounded-xl border border-zinc-800/40">
                    <div>
                      <label className="block text-zinc-450 text-[9px] font-extrabold uppercase tracking-wider mb-1">Author Name</label>
                      <input
                        type="text"
                        name="author"
                        value={formData.author}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-zinc-455 text-[9px] font-extrabold uppercase tracking-wider mb-1">Author Position</label>
                      <input
                        type="text"
                        name="position"
                        value={formData.position}
                        onChange={handleInputChange}
                        className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-zinc-455 text-[9px] font-extrabold uppercase tracking-wider mb-1">Author Description</label>
                      <input
                        type="text"
                        name="authorDescription"
                        value={formData.authorDescription}
                        onChange={handleInputChange}
                        placeholder="Short bio description"
                        className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Category & Status Row */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-zinc-400 text-[10px] font-extrabold uppercase tracking-wider mb-1.5">Category</label>
                      <input
                        type="text"
                        name="category"
                        value={formData.category}
                        onChange={handleInputChange}
                        placeholder="e.g. Travel, Safety, Riding"
                        required
                        className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 rounded-lg px-3 py-2 text-xs sm:text-sm text-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-zinc-400 text-[10px] font-extrabold uppercase tracking-wider mb-1.5">Status</label>
                      <select
                        name="status"
                        value={formData.status}
                        onChange={handleInputChange}
                        className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 rounded-lg px-3 py-2 text-xs sm:text-sm text-white focus:outline-none"
                      >
                        <option value="publish">Publish (Live Now)</option>
                        <option value="unpublish">Draft (Hidden)</option>
                        <option value="scheduled">🕐 Scheduled (Auto-Publish)</option>
                      </select>
                    </div>
                    <div className="flex items-center gap-2.5 pt-6 pl-2">
                      <input
                        type="checkbox"
                        name="featured"
                        id="featured"
                        checked={formData.featured}
                        onChange={handleInputChange}
                        className="w-4 h-4 rounded text-red-650 bg-zinc-950 border-zinc-800 focus:ring-red-650"
                      />
                      <label htmlFor="featured" className="text-zinc-300 text-xs font-bold uppercase tracking-wide cursor-pointer select-none">Featured Article</label>
                    </div>
                  </div>

                  {/* Scheduled Date-Time Picker - only when status = scheduled */}
                  {formData.status === 'scheduled' && (
                    <div className="bg-amber-500/8 border border-amber-500/25 rounded-xl p-4">
                      <label className="block text-amber-400 text-[10px] font-extrabold uppercase tracking-wider mb-2">📅 Auto-Publish Date & Time</label>
                      <div 
                        className="relative cursor-pointer"
                        onClick={(e) => { const inp = e.currentTarget.querySelector('input'); if (inp?.showPicker) inp.showPicker(); }}
                      >
                        <input
                          type="datetime-local"
                          name="scheduledAt"
                          value={formData.scheduledAt}
                          onChange={handleInputChange}
                          required
                          className="w-full bg-zinc-950 border border-amber-500/40 focus:border-amber-400 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none cursor-pointer"
                        />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-amber-400 pointer-events-none text-base">📅</span>
                      </div>
                      <p className="text-amber-400/70 text-[9px] font-semibold mt-1.5">⚠️ Blog will automatically go live on this date & time. Until then it stays hidden from public.</p>
                    </div>
                  )}

                  {/* SEO Configuration Block */}
                  <div className="bg-zinc-950/60 p-4 rounded-xl border border-zinc-850 space-y-4">
                    <h4 className="text-zinc-200 text-xs font-black uppercase tracking-wider border-b border-zinc-800 pb-2 flex items-center gap-2">
                      🌐 SEO Optimization Settings
                    </h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Meta Title */}
                      <div>
                        <label className="block text-zinc-400 text-[10px] font-extrabold uppercase tracking-wider mb-1.5">
                          SEO Meta Title <span className="text-zinc-500 font-medium">({formData.metaTitle?.length || 0}/70 chars)</span>
                        </label>
                        <input
                          type="text"
                          name="metaTitle"
                          value={formData.metaTitle}
                          onChange={handleInputChange}
                          maxLength={70}
                          placeholder="e.g. Best Car Rentals in Udaipur | Parth Rental"
                          className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 rounded-lg px-3 py-2 text-xs sm:text-sm text-white focus:outline-none"
                        />
                      </div>

                      {/* Keywords */}
                      <div>
                        <label className="block text-zinc-400 text-[10px] font-extrabold uppercase tracking-wider mb-1.5">SEO Search Keywords (Comma-separated)</label>
                        <input
                          type="text"
                          name="keywordsInput"
                          value={formData.keywordsInput}
                          onChange={handleInputChange}
                          placeholder="e.g. car rental, thar self drive, udaipur"
                          className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 rounded-lg px-3 py-2 text-xs sm:text-sm text-white focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Meta Description */}
                    <div>
                      <label className="block text-zinc-400 text-[10px] font-extrabold uppercase tracking-wider mb-1.5">
                        SEO Meta Description <span className="text-zinc-500 font-medium">({formData.metaDescription?.length || 0}/160 chars)</span>
                      </label>
                      <textarea
                        rows={2}
                        name="metaDescription"
                        value={formData.metaDescription}
                        onChange={handleInputChange}
                        maxLength={160}
                        placeholder="e.g. Explore Udaipur at your own pace with our well-maintained self-drive SUVs..."
                        className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 rounded-lg px-3 py-2 text-xs sm:text-sm text-white focus:outline-none resize-none"
                      />
                    </div>

                    {/* Toggles */}
                    <div className="grid grid-cols-2 gap-4 bg-zinc-950/60 p-2.5 rounded-lg border border-zinc-850">
                      <label className="flex items-center gap-2 cursor-pointer text-[10px] font-extrabold uppercase text-zinc-400">
                        <input
                          type="checkbox"
                          name="indexNoindex"
                          checked={formData.indexNoindex}
                          onChange={handleInputChange}
                          className="accent-red-650 cursor-pointer w-4 h-4"
                        />
                        <span>Allow Google Indexing</span>
                      </label>

                      <label className="flex items-center gap-2 cursor-pointer text-[10px] font-extrabold uppercase text-zinc-400">
                        <input
                          type="checkbox"
                          name="followNofollow"
                          checked={formData.followNofollow}
                          onChange={handleInputChange}
                          className="accent-red-650 cursor-pointer w-4 h-4"
                        />
                        <span>Follow Links on Page</span>
                      </label>
                    </div>
                  </div>

                  {/* Dynamic Lexical Rich Text Editor */}
                  <div className="space-y-1.5 !overflow-visible">
                    <label className="block text-zinc-400 text-[10px] font-extrabold uppercase tracking-wider">Rich Text Content Editor</label>
                    <div className="border border-zinc-800 rounded-xl overflow-hidden bg-zinc-950 !overflow-visible">
                      <LexicalEditor
                        value={formData.blogContent}
                        onChange={handleEditorChange}
                        placeholder="Start writing the rich HTML layout of your blog post details..."
                      />
                    </div>
                  </div>

                  {/* Frequently Asked Questions */}
                  <div className="bg-zinc-950/60 p-4 rounded-xl border border-zinc-850 space-y-4">
                    <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                      <h4 className="text-zinc-200 text-xs font-black uppercase tracking-wider flex items-center gap-2">
                        ❓ Frequently Asked Questions
                      </h4>
                      <button
                        type="button"
                        onClick={handleAddFaq}
                        className="bg-zinc-800 hover:bg-zinc-700 text-white text-[10px] font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 transition"
                      >
                        <FaPlus size={10} /> Add FAQ
                      </button>
                    </div>
                    <div className="space-y-4">
                      {formData.faqs && formData.faqs.map((faq, index) => (
                        <div key={index} className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 space-y-3 relative">
                          <button
                            type="button"
                            onClick={() => handleRemoveFaq(index)}
                            className="absolute top-2 right-2 text-zinc-500 hover:text-red-500 p-1"
                            title="Remove FAQ"
                          >
                            <FaTrash size={12} />
                          </button>
                          <div>
                            <label className="block text-zinc-400 text-[10px] font-extrabold uppercase tracking-wider mb-1.5">Question</label>
                            <input
                              type="text"
                              value={faq.question}
                              onChange={(e) => handleFaqChange(index, 'question', e.target.value)}
                              placeholder="e.g. Is the car sanitized?"
                              className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 rounded-lg px-3 py-2 text-xs sm:text-sm text-white focus:outline-none pr-8"
                            />
                          </div>
                          <div>
                            <label className="block text-zinc-400 text-[10px] font-extrabold uppercase tracking-wider mb-1.5">Answer</label>
                            <textarea
                              rows={2}
                              value={faq.answer}
                              onChange={(e) => handleFaqChange(index, 'answer', e.target.value)}
                              placeholder="e.g. Yes, all our cars are properly sanitized before every trip."
                              className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 rounded-lg px-3 py-2 text-xs sm:text-sm text-white focus:outline-none resize-none"
                            />
                          </div>
                        </div>
                      ))}
                      {(!formData.faqs || formData.faqs.length === 0) && (
                        <p className="text-zinc-500 text-xs text-center py-4">No FAQs added yet.</p>
                      )}
                    </div>
                  </div>

                  <div className="flex gap-3 justify-end pt-4 border-t border-zinc-800/60 shrink-0">
                    <button
                      type="button"
                      onClick={() => setShowModal(false)}
                      className="bg-zinc-850 hover:bg-zinc-800 text-zinc-300 font-bold px-4 py-2 rounded-lg text-xs transition cursor-pointer"
                    >
                      Discard
                    </button>
                    <button
                      type="submit"
                      className="bg-red-600 hover:bg-red-700 text-white font-bold px-5 py-2 rounded-lg text-xs transition cursor-pointer"
                    >
                      {editingBlog ? 'Save Changes' : 'Publish Post'}
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
