import React, { useState } from 'react';
import { Form, InputGroup, Button } from 'react-bootstrap';
import { FaSearch } from 'react-icons/fa';
import '../styles/searchbar.css';

const SearchBar = ({ onSearch, onFilter, categories = [] }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchTerm);
    }
  };

  const handleCategory = (category) => {
    setSelectedCategory(category);
    if (onFilter) {
      onFilter(category);
    }
  };

  return (
    <div className="search-section mb-4">
      <Form onSubmit={handleSearch}>
        <InputGroup className="mb-3">
          <Form.Control
            placeholder="Search books by title, author, or ISBN..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Button
            variant="primary"
            type="submit"
            id="button-addon2"
          >
            <FaSearch /> Search
          </Button>
        </InputGroup>
      </Form>

      {categories.length > 0 && (
        <div className="category-filters">
          <Button
            variant={selectedCategory === '' ? 'primary' : 'outline-primary'}
            size="sm"
            className="me-2"
            onClick={() => handleCategory('')}
          >
            All
          </Button>
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? 'primary' : 'outline-primary'}
              size="sm"
              className="me-2"
              onClick={() => handleCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
