import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { useNavigate } from 'react-router-dom';
import './CreatePost.css';

export default function CreatePost({ addPost }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    excerpt: '',
    content: '',
    date: new Date().toISOString().split('T')[0], // Default to today
    author: 'Current User' // Hardcoded for now, or could come from auth
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Create the new post object
    const newPost = {
      ...formData,
      image: imagePreview || 'https://via.placeholder.com/300', // Fallback image
      id: Date.now()
    };
    
    addPost(newPost);
    navigate('/home');
  };

  return (
    <>
      <Navbar isLoggedIn={true} />
      <div className="create-post-wrapper">
        <div className="create-post-container">
          <h1 className="page-title">Create New Post</h1>
          <p className="page-subtitle">Share your story with the world</p>
          
          <form onSubmit={handleSubmit} className="post-form">
            <div className="form-group">
              <label>Post Title</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter a catchy title"
                required
              />
            </div>

            <div className="form-group">
              <label>Category</label>
              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                placeholder="e.g., Technology, Travel, Life"
                required
              />
            </div>

            <div className="form-group">
              <label>Cover Image</label>
              <div className="image-upload-box">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  id="file-input"
                  required
                />
                {imagePreview ? (
                  <div className="preview-container">
                    <img src={imagePreview} alt="Preview" className="image-preview" />
                    <button type="button" className="remove-img" onClick={() => {setImagePreview(null); setImageFile(null);}}>×</button>
                  </div>
                ) : (
                  <label htmlFor="file-input" className="upload-label">
                    <span>Click to upload cover image</span>
                  </label>
                )}
              </div>
            </div>

            <div className="form-group">
              <label>Excerpt (Short Description)</label>
              <textarea
                name="excerpt"
                value={formData.excerpt}
                onChange={handleChange}
                placeholder="A brief summary that appears on the home page card..."
                maxLength={150}
                required
              />
              <small>{formData.excerpt.length}/150 characters</small>
            </div>

            <div className="form-group">
              <label>Full Content</label>
              <textarea
                name="content"
                value={formData.content}
                onChange={handleChange}
                placeholder="Write your full article here..."
                className="content-area"
                required
              />
            </div>

            <div className="form-group">
              <label>Date</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="submit-btn">
              Upload Post
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
