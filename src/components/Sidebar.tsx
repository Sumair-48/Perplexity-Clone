import React, { useState } from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
  Box,
  Typography,
  Fab,
  Button,
} from '@mui/material';
import {
  Home as HomeIcon,
  Explore as DiscoverIcon,
  Groups as SpacesIcon,
  ExpandLess,
  ExpandMore,
  Add as AddIcon,
  AccountBalance as FinanceIcon,
  Flight as TravelIcon,
  School as AcademicIcon,
  TrendingUp as TopIcon,
  Science as TechIcon,
  Palette as ArtsIcon,
  Sports as SportsIcon,
  Movie as EntertainmentIcon,
  Person as PersonIcon,
  Dashboard as LogoIcon,
} from '@mui/icons-material';

interface SidebarProps {
  isExpanded: boolean;
  onExpandedChange: (expanded: boolean) => void;
}

export default function Sidebar({ isExpanded, onExpandedChange }: SidebarProps) {
  const [homeOpen, setHomeOpen] = useState(false);
  const [discoverOpen, setDiscoverOpen] = useState(false);

  const handleHomeClick = () => {
    if (isExpanded) {
      setHomeOpen(!homeOpen);
    }
  };

  const handleDiscoverClick = () => {
    if (isExpanded) {
      setDiscoverOpen(!discoverOpen);
    }
  };

  return (
    <Drawer
      variant="permanent"
      onMouseEnter={() => onExpandedChange(true)}
      onMouseLeave={() => onExpandedChange(false)}
      sx={{
        width: isExpanded ? 280 : 72,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: isExpanded ? 280 : 72,
          transition: 'width 0.3s ease',
          overflowX: 'hidden',
          backgroundColor: '#1a1a1a',
          borderRight: '1px solid #333',
        },
      }}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        {/* Logo */}
        <Box sx={{ p: 2, display: 'flex', alignItems: 'center', minHeight: 64 }}>
          <LogoIcon sx={{ color: '#1976d2', fontSize: 28 }} />
          {isExpanded && (
            <Typography
              variant="h6"
              sx={{
                ml: 2,
                fontWeight: 600,
                color: '#ffffff',
              }}
            >
              Perplexity
            </Typography>
          )}
        </Box>

        {/* Add Button */}
        <Box sx={{ px: 2, mb: 2 }}>
          <Fab
            size="small"
            sx={{
              backgroundColor: '#1976d2',
              color: 'white',
              width: isExpanded ? '100%' : 40,
              height: 40,
              borderRadius: isExpanded ? '20px' : '50%',
              '&:hover': {
                backgroundColor: '#1565c0',
              },
            }}
          >
            <AddIcon />
            {isExpanded && (
              <Typography sx={{ ml: 1, fontSize: 14, fontWeight: 500 }}>
                New Thread
              </Typography>
            )}
          </Fab>
        </Box>

        {/* Navigation */}
        <List sx={{ flexGrow: 1 }}>
          {/* Home */}
          <ListItem disablePadding>
            <ListItemButton onClick={handleHomeClick}>
              <ListItemIcon>
                <HomeIcon sx={{ color: '#b3b3b3' }} />
              </ListItemIcon>
              {isExpanded && (
                <>
                  <ListItemText
                    primary="Home"
                    sx={{ color: '#ffffff' }}
                  />
                  {homeOpen ? <ExpandLess /> : <ExpandMore />}
                </>
              )}
            </ListItemButton>
          </ListItem>
          
          {isExpanded && (
            <Collapse in={homeOpen} timeout="auto" unmountOnExit>
              <List component="div" disablePadding>
                <ListItemButton sx={{ pl: 4 }}>
                  <ListItemIcon>
                    <FinanceIcon sx={{ color: '#b3b3b3', fontSize: 20 }} />
                  </ListItemIcon>
                  <ListItemText primary="Finance" sx={{ color: '#b3b3b3' }} />
                </ListItemButton>
                <ListItemButton sx={{ pl: 4 }}>
                  <ListItemIcon>
                    <TravelIcon sx={{ color: '#b3b3b3', fontSize: 20 }} />
                  </ListItemIcon>
                  <ListItemText primary="Travel" sx={{ color: '#b3b3b3' }} />
                </ListItemButton>
                <ListItemButton sx={{ pl: 4 }}>
                  <ListItemIcon>
                    <AcademicIcon sx={{ color: '#b3b3b3', fontSize: 20 }} />
                  </ListItemIcon>
                  <ListItemText primary="Academic" sx={{ color: '#b3b3b3' }} />
                </ListItemButton>
              </List>
            </Collapse>
          )}

          {/* Discover */}
          <ListItem disablePadding>
            <ListItemButton onClick={handleDiscoverClick}>
              <ListItemIcon>
                <DiscoverIcon sx={{ color: '#b3b3b3' }} />
              </ListItemIcon>
              {isExpanded && (
                <>
                  <ListItemText
                    primary="Discover"
                    sx={{ color: '#ffffff' }}
                  />
                  {discoverOpen ? <ExpandLess /> : <ExpandMore />}
                </>
              )}
            </ListItemButton>
          </ListItem>

          {isExpanded && (
            <Collapse in={discoverOpen} timeout="auto" unmountOnExit>
              <List component="div" disablePadding>
                <ListItemButton sx={{ pl: 4 }}>
                  <ListItemIcon>
                    <TopIcon sx={{ color: '#b3b3b3', fontSize: 20 }} />
                  </ListItemIcon>
                  <ListItemText primary="Top" sx={{ color: '#b3b3b3' }} />
                </ListItemButton>
                <ListItemButton sx={{ pl: 4 }}>
                  <ListItemIcon>
                    <TechIcon sx={{ color: '#b3b3b3', fontSize: 20 }} />
                  </ListItemIcon>
                  <ListItemText primary="Tech & Science" sx={{ color: '#b3b3b3' }} />
                </ListItemButton>
                <ListItemButton sx={{ pl: 4 }}>
                  <ListItemIcon>
                    <FinanceIcon sx={{ color: '#b3b3b3', fontSize: 20 }} />
                  </ListItemIcon>
                  <ListItemText primary="Finance" sx={{ color: '#b3b3b3' }} />
                </ListItemButton>
                <ListItemButton sx={{ pl: 4 }}>
                  <ListItemIcon>
                    <ArtsIcon sx={{ color: '#b3b3b3', fontSize: 20 }} />
                  </ListItemIcon>
                  <ListItemText primary="Arts & Culture" sx={{ color: '#b3b3b3' }} />
                </ListItemButton>
                <ListItemButton sx={{ pl: 4 }}>
                  <ListItemIcon>
                    <SportsIcon sx={{ color: '#b3b3b3', fontSize: 20 }} />
                  </ListItemIcon>
                  <ListItemText primary="Sports" sx={{ color: '#b3b3b3' }} />
                </ListItemButton>
                <ListItemButton sx={{ pl: 4 }}>
                  <ListItemIcon>
                    <EntertainmentIcon sx={{ color: '#b3b3b3', fontSize: 20 }} />
                  </ListItemIcon>
                  <ListItemText primary="Entertainment" sx={{ color: '#b3b3b3' }} />
                </ListItemButton>
              </List>
            </Collapse>
          )}

          {/* Spaces */}
          <ListItem disablePadding>
            <ListItemButton>
              <ListItemIcon>
                <SpacesIcon sx={{ color: '#b3b3b3' }} />
              </ListItemIcon>
              {isExpanded && (
                <ListItemText
                  primary="Spaces"
                  sx={{ color: '#ffffff' }}
                />
              )}
            </ListItemButton>
          </ListItem>
        </List>

        {/* Sign In Button */}
        <Box sx={{ p: 2, borderTop: '1px solid #333' }}>
          <Button
            fullWidth={isExpanded}
            startIcon={<PersonIcon />}
            sx={{
              justifyContent: isExpanded ? 'flex-start' : 'center',
              color: '#b3b3b3',
              textTransform: 'none',
              fontWeight: 500,
              minWidth: isExpanded ? 'auto' : 40,
              '&:hover': {
                backgroundColor: '#2a2a2a',
              },
            }}
          >
            {isExpanded && 'Sign In'}
          </Button>
        </Box>
      </Box>
    </Drawer>
  );
}