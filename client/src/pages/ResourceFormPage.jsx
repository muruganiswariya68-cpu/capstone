import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { request } from '../api.js';
import ResourceForm from '../components/ResourceForm.jsx';

const emptyValues = { title: '', category: '', description: '', contactNumber: '', websiteLink: '' };

// one page for both Add (/admin/resources/new) and Edit (/admin/resources/:id/edit)
export default function ResourceFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [initialValues, setInitialValues] = useState(id ? null : emptyValues);
  const [serverError, setServerError] = useState('');

  useEffect(() => {
    if (!id) return;
    const load = async () => {
      try {
        const r = await request(`/resources/${id}`);
        setInitialValues({
          title: r.title,
          category: r.category,
          description: r.description,
          contactNumber: r.contactNumber || '',
          websiteLink: r.websiteLink || '',
        });
      } catch (err) {
        setServerError(err.message);
      }
    };
    load();
  }, [id]);

  const handleSubmit = async (values) => {
    setServerError('');
    try {
      await request(id ? `/resources/${id}` : '/resources', {
        method: id ? 'PUT' : 'POST',
        body: values,
      });
      navigate('/admin');
    } catch (err) {
      setServerError(err.message);
    }
  };

  return (
    <div className="container narrow">
      <Link to="/admin">← Back to dashboard</Link>
      <h2>{id ? 'Edit Resource' : 'Add Resource'}</h2>
      {!initialValues ? (
        serverError ? <div className="alert">{serverError}</div> : <p>Loading...</p>
      ) : (
        <ResourceForm
          initialValues={initialValues}
          onSubmit={handleSubmit}
          submitText={id ? 'Update Resource' : 'Add Resource'}
          serverError={serverError}
        />
      )}
    </div>
  );
}
