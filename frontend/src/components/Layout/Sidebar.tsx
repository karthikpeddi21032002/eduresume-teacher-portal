import React from 'react';
import { Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Toolbar, Typography, Divider, Box } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PersonIcon from '@mui/icons-material/Person';
import SchoolIcon from '@mui/icons-material/School';
import WorkHistoryIcon from '@mui/icons-material/WorkHistory';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import SearchIcon from '@mui/icons-material/Search';
import AssignmentIcon from '@mui/icons-material/Assignment';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import { useNavigate, useLocation } from 'react-router-dom';

const NAV_ITEMS = [
  { label: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
  { label: 'My Profile', icon: <PersonIcon />, path: '/profile' },
  { label: 'Qualifications', icon: <SchoolIcon />, path: '/profile/qualifications' },
  { label: 'Experience', icon: <WorkHistoryIcon />, path: '/profile/experience' },
  { label: 'Subjects', icon: <MenuBookIcon />, path: '/profile/subjects' },
  { label: 'Search Jobs', icon: <SearchIcon />, path: '/jobs' },
  { label: 'My Applications', icon: <AssignmentIcon />, path: '/applications' },
  { label: 'Saved Jobs', icon: <BookmarkIcon />, path: '/saved-jobs' },
];

interface Props { drawerWidth: number; mobileOpen: boolean; onClose: () => void; }

function DrawerContent() {
  const navigate = useNavigate();
  const location = useLocation();
  return (
    <Box>
      <Toolbar>
        <Box>
          <Typography variant="subtitle1" fontWeight={700} color="primary">EduRecruit</Typography>
          <Typography variant="caption" color="text.secondary">Teacher Portal</Typography>
        </Box>
      </Toolbar>
      <Divider />
      <List>
        {NAV_ITEMS.map((item) => (
          <ListItem key={item.path} disablePadding>
            <ListItemButton selected={location.pathname === item.path} onClick={() => navigate(item.path)}>
              <ListItemIcon sx={{ color: location.pathname === item.path ? 'primary.main' : 'inherit', minWidth: 40 }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );
}

export default function Sidebar({ drawerWidth, mobileOpen, onClose }: Props) {
  return (
    <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}>
      <Drawer variant="temporary" open={mobileOpen} onClose={onClose} ModalProps={{ keepMounted: true }}
        sx={{ display: { xs: 'block', sm: 'none' }, '& .MuiDrawer-paper': { width: drawerWidth } }}>
        <DrawerContent />
      </Drawer>
      <Drawer variant="permanent"
        sx={{ display: { xs: 'none', sm: 'block' }, '& .MuiDrawer-paper': { width: drawerWidth, boxSizing: 'border-box' } }} open>
        <DrawerContent />
      </Drawer>
    </Box>
  );
}
