import React, { useState } from 'react';
import { Box, IconButton } from '@mui/material';
import { 
  Search, 
  Sparkles, 
  HelpCircle, 
  Grid3X3, 
  Globe, 
  Paperclip, 
  Mic, 
  Volume2 
} from 'lucide-react';

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
  className?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({ 
  onSearch, 
  placeholder = "Ask anything...",
  className 
}) => {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <Box sx={{ position: 'relative', width: '100%' }}>
      <form onSubmit={handleSubmit}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            width: '100%',
            padding: '20px 24px',
            backgroundColor: '#1a1a1a',
            borderRadius: '16px',
            border: '1px solid #333',
            transition: 'all 0.15s ease',
            '&:hover': {
              borderColor: '#444',
            },
          }}
          className={className}
        >
          {/* Left side icons */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mr: 2 }}>
            <Box sx={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              backgroundColor: '#667eea',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <Search size={16} style={{ color: 'white' }} />
            </Box>
            <Sparkles size={20} style={{ color: 'white' }} />
            <HelpCircle size={20} style={{ color: 'white' }} />
          </Box>

          {/* Search input */}
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={placeholder}
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: 'white',
              fontSize: '16px',
              fontWeight: 400,
              fontFamily: 'Inter, sans-serif',
              lineHeight: '1.5',
              minWidth: 0,
            }}
          />

          {/* Right side icons */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, ml: 2 }}>
            <IconButton sx={{ color: 'white', p: 0.5 }}>
              <Grid3X3 size={20} />
            </IconButton>
            <IconButton sx={{ color: 'white', p: 0.5 }}>
              <Globe size={20} />
            </IconButton>
            <IconButton sx={{ color: 'white', p: 0.5 }}>
              <Paperclip size={20} />
            </IconButton>
            <IconButton sx={{ color: 'white', p: 0.5 }}>
              <Mic size={20} />
            </IconButton>
            <Box sx={{
              width: 32,
              height: 24,
              borderRadius: '4px',
              backgroundColor: '#667eea',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <Volume2 size={16} style={{ color: 'white' }} />
            </Box>
          </Box>
        </Box>
      </form>
    </Box>
  );
};

export default SearchBar;
