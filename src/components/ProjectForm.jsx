import React, { useState } from 'react';

const ProjectForm = () => {
  const [formData, setFormData] = useState({
    title: '',
    firstname: '',
    lastname: '',
    email: '',
    completionDate: '',
    description: ''
  });

  const handleChange = e => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = e => {
    e.preventDefault();
    // Call your API to create a project here
    console.log('Project data:', formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Project</h2>
      <input
        type="text"
        name="title"
        placeholder="Title"
        value={formData.title}
        onChange={handleChange}
        required
      /><br />
      <input
        type="text"
        name="firstname"
        placeholder="First Name"
        value={formData.firstname}
        onChange={handleChange}
        required
      /><br />
      <input
        type="text"
        name="lastname"
        placeholder="Last Name"
        value={formData.lastname}
        onChange={handleChange}
        required
      /><br />
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        required
      /><br />
      <input
        type="date"
        name="completionDate"
        placeholder="Completion Date"
        value={formData.completionDate}
        onChange={handleChange}
        required
      /><br />
      <textarea
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={handleChange}
        required
      /><br />
      <button type="submit">Add Project</button>
    </form>
  );
};

export default ProjectForm;
