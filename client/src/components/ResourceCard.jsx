import { Link } from 'react-router-dom';

export default function ResourceCard({ resource }) {
  const short =
    resource.description.length > 130
      ? resource.description.slice(0, 130).trim() + '...'
      : resource.description;

  return (
    <div className="card resource-card">
      <span className="tag">{resource.category}</span>
      <h3>{resource.title}</h3>
      <p>{short}</p>
      {resource.contactNumber && <p className="phone">📞 {resource.contactNumber}</p>}
      <Link className="btn btn-small" to={`/resources/${resource._id}`}>View details</Link>
    </div>
  );
}
