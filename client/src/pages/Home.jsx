import { Link } from 'react-router-dom';
import { CATEGORIES } from '../constants.js';

export default function Home() {
  return (
    <div className="container">
      <section className="hero">
        <h1>You are not alone.</h1>
        <p>
          Find reliable information about women's rights, government schemes, helplines and
          support organizations, all in one place. No login needed.
        </p>
        <Link className="btn" to="/resources">Browse all resources</Link>
      </section>

      <div className="emergency">
        In immediate danger? Call <strong>112</strong> (emergency) or <strong>181</strong> (Women Helpline).
      </div>

      <h2>Explore by category</h2>
      <div className="grid">
        {CATEGORIES.map((c) => (
          <Link key={c.name} to={`/resources?category=${encodeURIComponent(c.name)}`} className="card category">
            <span className="icon">{c.icon}</span>
            <h3>{c.name}</h3>
            <p>{c.text}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
