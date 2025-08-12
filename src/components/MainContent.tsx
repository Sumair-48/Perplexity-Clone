import React from 'react';
import {
  Box,
  Typography,
  TextField,
  InputAdornment,
  IconButton,
  Chip,
  Stack,
} from '@mui/material';
import {
  Search as SearchIcon,
  Language as LanguageIcon,
  AttachFile as AttachIcon,
  Mic as MicIcon,
  Send as SendIcon,
} from '@mui/icons-material';

interface MainContentProps {
  sidebarWidth: number;
}

export default function MainContent({ sidebarWidth }: MainContentProps) {
  const suggestedQueries = [
    'Compare',
    'Perplexity 101',
    'Health',
    'Learn',
    'Summarize',
  ];

  return (
    <Box
      sx={{
        marginLeft: `${sidebarWidth}px`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        padding: 3,
        transition: 'margin-left 0.3s ease',
        backgroundColor: '#0a0a0a',
      }}
    >
      {/* Brand Typography */}
      <Typography
        variant="h1"
        sx={{
          fontSize: { xs: '2.5rem', sm: '3rem', md: '3.5rem' },
          fontWeight: 300,
          color: '#ffffff',
          textAlign: 'center',
          mb: 6,
          letterSpacing: '-0.02em',
        }}
      >
        perplexity
      </Typography>

      {/* Search Input */}
      <Box sx={{ width: '100%', maxWidth: 600, mb: 4 }}>
        <TextField
          fullWidth
          placeholder="Ask anything…"
          variant="outlined"
          sx={{
            '& .MuiOutlinedInput-root': {
              paddingRight: 1,
              fontSize: '1rem',
              backgroundColor: '#2a2a2a',
              borderRadius: '24px',
              '& input': {
                padding: '16px 14px',
                color: '#ffffff',
              },
              '&:hover .MuiOutlinedInput-notchedOutline': {
                borderColor: '#444',
              },
              '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                borderColor: '#1976d2',
              },
            },
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: '#b3b3b3', ml: 1 }} />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end">
                <Stack direction="row" spacing={0.5}>
                  <IconButton size="small" sx={{ color: '#b3b3b3' }}>
                    <LanguageIcon fontSize="small" />
                  </IconButton>
                  <IconButton size="small" sx={{ color: '#b3b3b3' }}>
                    <AttachIcon fontSize="small" />
                  </IconButton>
                  <IconButton size="small" sx={{ color: '#b3b3b3' }}>
                    <MicIcon fontSize="small" />
                  </IconButton>
                  <IconButton
                    size="small"
                    sx={{
                      backgroundColor: '#1976d2',
                      color: '#ffffff',
                      width: 32,
                      height: 32,
                      ml: 1,
                      '&:hover': {
                        backgroundColor: '#1565c0',
                      },
                    }}
                  >
                    <SendIcon fontSize="small" />
                  </IconButton>
                </Stack>
              </InputAdornment>
            ),
          }}
        />
      </Box>

      {/* Suggested Queries */}
      <Stack
        direction="row"
        spacing={2}
        sx={{
          flexWrap: 'wrap',
          gap: 1.5,
          justifyContent: 'center',
          maxWidth: 600,
        }}
      >
        {suggestedQueries.map((query) => (
          <Chip
            key={query}
            label={query}
            variant="outlined"
            clickable
            sx={{
              borderColor: '#444',
              fontSize: '0.875rem',
              fontWeight: 500,
              backgroundColor: '#2a2a2a',
              color: '#ffffff',
              borderRadius: '20px',
              '&:hover': {
                borderColor: '#666',
                backgroundColor: '#3a3a3a',
              },
            }}
          />
        ))}
      </Stack>
    </Box>
  );
}