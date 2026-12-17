import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { request } from '../api.js';

export default function AdminDashboard() {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        setResources(await request('/resources'));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete "${title}"?`)) return;
    try {
      await request(`/resources/${id}`, { method: 'DELETE' });
      setResources((list) => list.filter((r) => r._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="container">
      <div className="row">
        <h1>Admin Dashboard</h1>
        <Link className="btn" to="/admin/resources/new">+ Add Resource</Link>
      </div>
      <p className="muted">Total resources: {resources.length}</p>

      {error && <div className="alert">{error}</div>}
      {loading ? (
        <p className="center">Loading...</p>
      ) : (
        <div className="table-wrap card">
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Contact</th>
                <th>Date Added</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {resources.length === 0 && (
                <tr><td colSpan="5" className="center muted">No resources yet.</td></tr>
              )}
              {resources.map((r) => (
                <tr key={r._id}>
                  <td>{r.title}</td>
                  <td>{r.category}</td>
                  <td>{r.contactNumber || '-'}</td>
                  <td>{new Date(r.dateAdded).toLocaleDateString()}</td>
                  <td className="actions">
                    <Link className="btn btn-outline btn-small" to={`/admin/resources/${r._id}/edit`}>Edit</Link>
                    <button className="btn btn-danger btn-small" onClick={() => handleDelete(r._id, r.title)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
