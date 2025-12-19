import './blogcard.css';
import { Link } from 'react-router-dom';

export default function BlogCard({
  id,
  image,
  category,
  title,
  author,
  date,
  excerpt,
  revealDelay = 0,
  customLink,
}) {
  return (
    <article
      className="blog-card reveal"
      data-reveal
      style={{ transitionDelay: `${revealDelay}ms` }}
      aria-label={title}
    >
      <div className="blog-image">
        <img src={image} alt={title} loading="lazy" />
        <span className="blog-category">{category}</span>
      </div>

      <div className="blog-content">
        <h3 className="blog-title">{title}</h3>
        <p className="blog-meta">
          By <span>{author}</span> • {date}
        </p>

        <p className="blog-excerpt">{excerpt}</p>

        <Link to={customLink || `/post/${id}`} className="read-more-btn">
          Read More →
        </Link>
      </div>
    </article>
  );
}
