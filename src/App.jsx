import { useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';

export default function App() {
  const [searchResults, setSearchResults] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchResults = useCallback((results, query) => {
    setSearchResults(results);
    setSearchQuery(query);
  }, []);

  const handleClearSearch = useCallback(() => {
    setSearchResults(null);
    setSearchQuery('');
  }, []);

  return (
    <>
      <Navbar
        onSearchResults={handleSearchResults}
        onClearSearch={handleClearSearch}
      />
      <Home
        searchResults={searchResults}
        searchQuery={searchQuery}
      />
    </>
  );
}
