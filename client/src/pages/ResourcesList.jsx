
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { request } from '../api.js';
import ResourceCard from '../components/ResourceCard.jsx';
import SearchFilter from '../components/SearchFilter.jsx';

export default function ResourcesList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category') || '';

  const [searchText, setSearchText] = useState('');
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const handleCategoryChange = (value) => {
    setSearchParams(value ? { category: value } : {});
  };

  useEffect(() => {
    const timer = setTimeout(async () => {
      setLoading(true);
      setError('');

      try {
        const params = new URLSearchParams();

        if (searchText.trim()) {
          params.set('search', searchText.trim());
        }

        if (category) {
          params.set('category', category);
        }

        const data = await request(
          `/resources?${params.toString()}`
        );

        // Handle different API response formats
        if (Array.isArray(data)) {
          setResources(data);
        } else if (Array.isArray(data.resources)) {
          setResources(data.resources);
        } else if (Array.isArray(data.data)) {
          setResources(data.data);
        } else {
          setResources([]);
        }

      } catch (err) {
        setError(err.message);
        setResources([]);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchText, category]);

  return (
    <div className="container">
      <h1>Resources</h1>

      <SearchFilter
        searchText={searchText}
        onSearchChange={setSearchText}
        category={category}
        onCategoryChange={handleCategoryChange}
      />

      {error && <div className="alert">{error}</div>}

      {loading ? (
        <p className="center">Loading...</p>
      ) : resources.length === 0 ? (
        <p className="muted center">
          No resources found. Try a different search or category.
        </p>
      ) : (
        <div className="grid">
          {resources.map((r) => (
            <ResourceCard
              key={r._id}
              resource={r}
            />
          ))}
        </div>
      )}
    </div>
  );
}
