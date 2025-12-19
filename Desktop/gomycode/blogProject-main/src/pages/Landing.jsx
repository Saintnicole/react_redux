
import './Landing.css'
import Navbar from '../components/Navbar.jsx'
import Button from '../components/Button.jsx'  
import img from '../assets/heroimg.png'
import img2 from '../assets/heroimg2.png'
import img3 from '../assets/heroimg3.png'
import BlogCard from '../components/Blogcard';
import Footer from '../components/Footer.jsx';
import ai from '../assets/robot.jpg';
import gym from '../assets/gym.jpg';
import car from '../assets/car.jpg';
import img4 from '../assets/hero4.png';

export default function Landing() {

  return (
    <>
      <Navbar isLoggedIn={false} />
      <div className="hero">
        <div className="hero-content">
        <h1 className='hero-heading'>Read and Publish with <span>SUNRISE</span></h1>
        <Button text="Get Started" />
        </div>
        <div className="imgdiv hero-media">
          <div className="imgdiv1">

          <img src={img3} alt="Hero" />
          <img src={img} alt="Hero" />

          </div>
          <div className="imgdiv2">
          <img src={img4} alt="Hero" />

          <img src={img2} alt="Hero" />
          </div>
        </div>
      </div>
      <div className="blog-section">
        <div className="section-header">
          <h2 className="section-title">View latest posts</h2>
          <p className="section-subtitle">
            Fresh ideas, stories, and insights—picked for you.
          </p>
        </div>
       
        <div className="blog-cards">
          <BlogCard
            id={1}
            image={ai}
            category="AI"
            title="The Rise of AI"
            author="John Doe"
            date="Jan 1, 2023"
            excerpt="Exploring the impact of AI on society."
            customLink="/signup"
          />
          <BlogCard
            id={2}
            image={gym}
            category="Fitness"
            title="Top 10 Gym Workouts"
            author="Jane Smith"
            date="Feb 15, 2023"
            excerpt="Get fit with these effective gym workouts."
            customLink="/signup"
          />
          <BlogCard
            id={3}
            image={car}
            category="Cars"
            title="The Future of Electric Cars"
            author="Mike Johnson"
            date="Mar 10, 2023"
            excerpt="How electric cars are changing the automotive industry."
            customLink="/signup"
          />
        </div>
      </div>
      <Footer />
    </>
  )
}
