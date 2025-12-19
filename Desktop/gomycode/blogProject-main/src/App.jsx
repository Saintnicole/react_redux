
import React, { useState } from 'react';
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing.jsx'
import Login from './pages/Login';
import Signup from './pages/Signup';
import Home from './pages/Home';
import CreatePost from './pages/CreatePost';
import PostDetails from './pages/PostDetails';
import { initialPosts } from './data/posts';

function App() {
  const [posts, setPosts] = useState(initialPosts);

  const addPost = (newPost) => {
    setPosts([newPost, ...posts]);
  };

  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/home" element={<Home posts={posts} />} />
          <Route path="/create-post" element={<CreatePost addPost={addPost} />} />
          <Route path="/post/:id" element={<PostDetails posts={posts} />} />
        </Routes>
      </Router>
    </>

  )
}

export default App

