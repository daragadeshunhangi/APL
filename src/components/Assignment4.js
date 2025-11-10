import React, { useState, Component } from 'react';

// Class Component
class ClassComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0,
      name: ''
    };
  }

  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  handleNameChange = (e) => {
    this.setState({ name: e.target.value });
  };

  render() {
    return (
      <div style={{ padding: '20px', border: '1px solid #ccc', margin: '10px', borderRadius: '5px' }}>
        <h3>Class Component</h3>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
        <div style={{ marginTop: '10px' }}>
          <input 
            type="text" 
            placeholder="Enter name" 
            value={this.state.name}
            onChange={this.handleNameChange}
          />
          <p>Hello, {this.state.name}!</p>
        </div>
      </div>
    );
  }
}

// Functional Component
const FunctionalComponent = () => {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');

  const increment = () => {
    setCount(count + 1);
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #007bff', margin: '10px', borderRadius: '5px' }}>
      <h3>Functional Component</h3>
      <p>Count: {count}</p>
      <button onClick={increment}>Increment</button>
      <div style={{ marginTop: '10px' }}>
        <input 
          type="text" 
          placeholder="Enter name" 
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <p>Hello, {name}!</p>
      </div>
    </div>
  );
};

// Main Assignment4 Component
const Assignment4 = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Assignment 4 - Class vs Functional Components</h1>
      <ClassComponent />
      <FunctionalComponent />
    </div>
  );
};

export default Assignment4;