import { useState } from 'react';
import { CATEGORY_NAMES } from '../constants.js';

const isValidUrl = (value) => {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
};

const validate = (v) => {
  const errors = {};
  if (!v.title.trim()) errors.title = 'Title is required';
  if (!v.category) errors.category = 'Please choose a category';
  if (v.description.trim().length < 20) errors.description = 'Description must be at least 20 characters';
  if (v.contactNumber.trim() && !/^[0-9+\-()\s]{3,20}$/.test(v.contactNumber.trim())) {
    errors.contactNumber = 'Use digits, spaces, + - ( ) only';
  }
  if (v.websiteLink.trim() && !isValidUrl(v.websiteLink.trim())) {
    errors.websiteLink = 'Enter a valid URL starting with http:// or https://';
  }
  return errors;
};

export default function ResourceForm({ initialValues, onSubmit, submitText, serverError }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    setSaving(true);
    await onSubmit(values);
    setSaving(false);
  };

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      {serverError && <div className="alert">{serverError}</div>}

      <div className="field">
        <label htmlFor="title">Title</label>
        <input id="title" name="title" value={values.title} onChange={handleChange} />
        {errors.title && <small className="error">{errors.title}</small>}
      </div>

      <div className="field">
        <label htmlFor="category">Category</label>
        <select id="category" name="category" value={values.category} onChange={handleChange}>
          <option value="">Select a category</option>
          {CATEGORY_NAMES.map((name) => (
            <option key={name} value={name}>{name}</option>
          ))}
        </select>
        {errors.category && <small className="error">{errors.category}</small>}
      </div>

      <div className="field">
        <label htmlFor="description">Description (min 20 characters)</label>
        <textarea id="description" name="description" rows="5" value={values.description} onChange={handleChange} />
        {errors.description && <small className="error">{errors.description}</small>}
      </div>

      <div className="field">
        <label htmlFor="contactNumber">Contact Number (optional)</label>
        <input id="contactNumber" name="contactNumber" value={values.contactNumber} onChange={handleChange} />
        {errors.contactNumber && <small className="error">{errors.contactNumber}</small>}
      </div>

      <div className="field">
        <label htmlFor="websiteLink">Website Link (optional)</label>
        <input id="websiteLink" name="websiteLink" placeholder="https://" value={values.websiteLink} onChange={handleChange} />
        {errors.websiteLink && <small className="error">{errors.websiteLink}</small>}
      </div>

      <button className="btn" disabled={saving}>{saving ? 'Saving...' : submitText}</button>
    </form>
  );
}
