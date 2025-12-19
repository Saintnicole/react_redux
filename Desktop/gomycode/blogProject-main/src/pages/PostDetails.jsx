import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import './PostDetails.css';
const FALLBACK_IMAGE = 'https://via.placeholder.com/800x350?text=Sunrise+Blog';

export default function PostDetails({ posts }) {
  const { id } = useParams();
  const post = posts.find(p => p.id === parseInt(id));

  if (!post) {
    return (
      <>
        <Navbar isLoggedIn={true} />
        <div className="post-details-container error">
          <h2>Post not found</h2>
          <Link to="/home" className="back-btn">← Back to Home</Link>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar isLoggedIn={true} />
      <div className="post-details-container">
        <Link to="/home" className="back-btn">← Back to Home</Link>
        
        <article className="full-post">
          <header className="post-header">
            <div className="post-meta-top">
              <span className="post-category">{post.category}</span>
              <span className="post-date">{post.date}</span>
            </div>
            <h1 className="post-title">{post.title}</h1>
            <div className="post-author">
              <span>By <strong>{post.author}</strong></span>
            </div>
          </header>

          <div className="post-image-container">
            <img src={post.image || FALLBACK_IMAGE} alt={post.title} className="post-hero-image" />
          </div>

          <div className="post-content">
            {post.content.split('\n\n').map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </article>
      </div>
    </>
  );
}
