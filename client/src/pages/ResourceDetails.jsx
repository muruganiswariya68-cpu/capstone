import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { request } from '../api.js';

export default function ResourceDetails() {
  const { id } = useParams();
  const [resource, setResource] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        setResource(await request(`/resources/${id}`));
      } catch (err) {
        setError(err.message);
      }
    };
    load();
  }, [id]);

  return (
    <div className="container narrow">
      <Link to="/resources">← Back to resources</Link>
      {error && <div className="alert" style={{ marginTop: 16 }}>{error}</div>}
      {!resource && !error && <p className="center">Loading...</p>}

      {resource && (
        <div className="card details">
          <span className="tag">{resource.category}</span>
          <h1>{resource.title}</h1>
          <p className="desc">{resource.description}</p>

          {resource.contactNumber && (
            <p>📞 <strong>Contact:</strong> <a href={`tel:${resource.contactNumber.replace(/\s/g, '')}`}>{resource.contactNumber}</a></p>
          )}
          {resource.websiteLink && (
            <p>🌐 <strong>Website:</strong> <a href={resource.websiteLink} target="_blank" rel="noopener noreferrer">{resource.websiteLink}</a></p>
          )}
          <p className="muted">Added on {new Date(resource.dateAdded).toLocaleDateString()}</p>
        </div>
      )}
    </div>
  );
}
