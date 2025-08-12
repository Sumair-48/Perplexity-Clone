import React, { useState } from 'react';
import { ThemeProvider, CssBaseline, Box, IconButton, Typography, Button } from '@mui/material';
import { 
  Search, 
  Plus,
  Globe,
  Layers,
  User,
  Sparkles,
  HelpCircle,
  Grid3X3,
  Paperclip,
  Mic,
  Volume2,
  Baby,
  Scale,
  Heart,
  Lightbulb,
  CheckSquare
} from 'lucide-react';
import { darkTheme } from './theme';

function App() {
  const [sidebarExpanded, setSidebarExpanded] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = (query: string) => {
    if (query.trim()) {
      setIsSearching(true);
      setTimeout(() => setIsSearching(false), 2000);
      console.log('Searching for:', query);
    }
  };

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: '#0a0a0a' }}>
        {/* Sidebar */}
        <Box
          sx={{
            width: sidebarExpanded ? '280px' : '72px',
            backgroundColor: '#1a1a1a',
            borderRight: '1px solid #333',
            transition: 'width 0.3s ease',
            position: 'fixed',
            height: '100vh',
            zIndex: 1200,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
          onMouseEnter={() => setSidebarExpanded(true)}
          onMouseLeave={() => setSidebarExpanded(false)}
        >
          {/* Logo */}
          <Box sx={{ p: 3, borderBottom: '1px solid #333' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box sx={{ 
                width: 32, 
                height: 32, 
                borderRadius: '50%', 
                background: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#0a0a0a',
                fontSize: '16px',
                fontWeight: 'bold',
                fontFamily: 'Inter, sans-serif',
                flexShrink: 0
              }}>
                ✦
              </Box>
              <Typography 
                variant="h6" 
                sx={{ 
                  color: 'white', 
                  fontWeight: 700,
                  fontSize: '18px',
                  fontFamily: 'Inter, sans-serif',
                  opacity: sidebarExpanded ? 1 : 0,
                  transition: 'opacity 0.3s ease',
                  whiteSpace: 'nowrap'
                }}
              >
                Perplexity
              </Typography>
            </Box>
          </Box>

          {/* New Chat Button */}
          <Box sx={{ p: 3, borderBottom: '1px solid #333' }}>
            <Button
              variant="contained"
              startIcon={<Plus size={16} />}
              sx={{
                width: '100%',
                backgroundColor: '#333',
                color: 'white',
                borderRadius: '50%',
                minWidth: '40px',
                height: '40px',
                p: 0,
                '&:hover': {
                  backgroundColor: '#444',
                },
              }}
            >
              <Typography 
                sx={{ 
                  opacity: sidebarExpanded ? 1 : 0,
                  transition: 'opacity 0.3s ease',
                  whiteSpace: 'nowrap',
                  ml: 1
                }}
              >
                New Chat
              </Typography>
            </Button>
          </Box>

          {/* Navigation Items */}
          <Box sx={{ flex: 1, py: 2 }}>
            {[
              { icon: <Search size={20} />, label: 'Home', active: true },
              { icon: <Globe size={20} />, label: 'Discover' },
              { icon: <Layers size={20} />, label: 'Spaces' },
            ].map((item, index) => (
              <Box
                key={index}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 3,
                  px: 3,
                  py: 2,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  },
                }}
              >
                <Box sx={{
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  backgroundColor: item.active ? '#667eea' : '#333',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  {item.icon}
                </Box>
                <Typography 
                  sx={{ 
                    fontSize: '16px', 
                    fontWeight: 500,
                    fontFamily: 'Inter, sans-serif',
                    color: item.active ? 'white' : '#888',
                    opacity: sidebarExpanded ? 1 : 0,
                    transition: 'opacity 0.3s ease',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {item.label}
                </Typography>
              </Box>
            ))}
          </Box>

          {/* Sign In Button */}
          <Box sx={{ p: 3, borderTop: '1px solid #333' }}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 3,
                cursor: 'pointer',
                color: '#667eea',
              }}
            >
              <Box sx={{
                width: 40,
                height: 40,
                borderRadius: '50%',
                backgroundColor: '#667eea',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <User size={20} />
              </Box>
              <Typography 
                sx={{ 
                  fontSize: '16px', 
                  fontWeight: 500,
                  fontFamily: 'Inter, sans-serif',
                  color: '#667eea',
                  opacity: sidebarExpanded ? 1 : 0,
                  transition: 'opacity 0.3s ease',
                  whiteSpace: 'nowrap'
                }}
              >
                Sign In
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Main content */}
        <Box
          sx={{
            marginLeft: sidebarExpanded ? '280px' : '72px',
            flexGrow: 1,
            display: 'flex',
            flexDirection: 'column',
            transition: 'margin-left 0.3s ease',
            backgroundColor: '#0a0a0a',
            color: 'white',
          }}
        >
          {/* Search Section */}
          <Box sx={{ 
            flex: 1, 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center',
            px: 3,
            maxWidth: '800px',
            mx: 'auto',
            width: '100%'
          }}>
            {/* Title */}
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <Typography variant="h3" sx={{ 
                fontSize: '48px', 
                fontWeight: 700, 
                mb: 1,
                color: 'white',
                fontFamily: 'Inter, sans-serif',
                letterSpacing: '-0.02em',
                lineHeight: 1.2,
                textTransform: 'lowercase'
              }}>
                perplexity
              </Typography>
            </Box>

            {/* Search Form */}
            <Box sx={{ width: '100%', maxWidth: '600px' }}>
              {/* Search Bar */}
              <Box sx={{ position: 'relative', width: '100%' }}>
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
                    placeholder="Ask anything..."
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
              </Box>
            </Box>

            {/* Quick Actions */}
            <Box sx={{ mt: 3, display: 'flex', gap: 1, flexWrap: 'wrap', justifyContent: 'center' }}>
              {[
                { icon: <Baby size={16} />, label: 'Parenting' },
                { icon: <Scale size={16} />, label: 'Compare' },
                { icon: <Heart size={16} />, label: 'Health' },
                { icon: <Lightbulb size={16} />, label: 'Learn' },
                { icon: <CheckSquare size={16} />, label: 'Fact Check' },
              ].map((action, index) => (
                <Button
                  key={index}
                  variant="outlined"
                  size="small"
                  startIcon={action.icon}
                  onClick={() => handleSearch(action.label)}
                  sx={{
                    borderColor: '#444',
                    color: 'white',
                    borderRadius: '20px',
                    textTransform: 'none',
                    fontSize: '14px',
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 500,
                    backgroundColor: '#1a1a1a',
                    '&:hover': {
                      borderColor: '#667eea',
                      color: '#667eea',
                      backgroundColor: '#1f1f1f',
                    },
                  }}
                >
                  {action.label}
                </Button>
              ))}
            </Box>
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;