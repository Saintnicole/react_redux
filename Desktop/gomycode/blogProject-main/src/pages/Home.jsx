import React from 'react';
import Navbar from '../components/Navbar';
import BlogCard from '../components/Blogcard';
import { Link } from 'react-router-dom';
import './Home.css';

// Import images
import ai from '../assets/robot.jpg';
import gym from '../assets/gym.jpg';
import car from '../assets/car.jpg';
import tech from '../assets/heroimg.png';
import nature from '../assets/pexels-abdghat-1631678.jpg';
import travel from '../assets/heroimg3.png';

export default function Home({ posts }) {
  // Fallback posts if not provided (though App should provide them)
  const displayPosts = posts || [];

  return (
    <>
      <Navbar isLoggedIn={true} />
      <div className="home-container">
        <aside className="home-sidebar">
          <div className="create-post-prompt">
            <h3>Share Your Story</h3>
            <p>Have something to say? Share your thoughts with the SUNRISE community.</p>
            <Link to="/create-post" className="create-btn">
              <span>+</span> Create New Post
            </Link>
          </div>
        </aside>

        <main className="home-content">
          <header className="home-header">
            <h1 className="home-title">Latest Stories</h1>
            <p className="home-subtitle">Discover new perspectives and ideas from our community.</p>
          </header>

          <div className="posts-grid">
            {displayPosts.map((post, index) => (
              <BlogCard
                key={post.id}
                id={post.id}
                image={post.image}
                category={post.category}
                title={post.title}
                author={post.author}
                date={post.date}
                excerpt={post.excerpt}
                revealDelay={index * 100}
              />
            ))}
          </div>
        </main>
      </div>
    </>
  );
}
