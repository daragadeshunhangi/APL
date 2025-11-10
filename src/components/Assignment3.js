import React, { useState } from 'react';

const Assignment3 = () => {
  const [data, setData] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', data);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>Assignment 3</h1>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label htmlFor="input" style={{ display: 'block', marginBottom: '5px' }}>
            Enter Data:
          </label>
          <input
            type="text"
            id="input"
            value={data}
            onChange={(e) => setData(e.target.value)}
            style={{
              width: '100%',
              padding: '8px',
              border: '1px solid #ccc',
              borderRadius: '4px'
            }}
          />
        </div>
        <button
          type="submit"
          style={{
            backgroundColor: '#007bff',
            color: 'white',
            padding: '10px 20px',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Submit
        </button>
      </form>
      {data && (
        <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
          <strong>Current Input:</strong> {data}
        </div>
      )}
    </div>
  );
};

export default Assignment3;