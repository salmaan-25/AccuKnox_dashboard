import { useState } from 'react';
import {
  AppBar,
  Avatar,
  Badge,
  Box,
  Button,
  Container,
  Divider,
  IconButton,
  InputAdornment,
  Menu,
  MenuItem,
  TextField,
  Toolbar,
  Typography,
} from '@mui/material';
import AccessTimeFilledIcon from '@mui/icons-material/AccessTimeFilled';
import AddIcon from '@mui/icons-material/Add';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ClearIcon from '@mui/icons-material/Clear';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import SearchIcon from '@mui/icons-material/Search';
import SyncIcon from '@mui/icons-material/Sync';

const TIME_RANGES = ['Last 2 days', 'Last 7 days', 'Last 30 days'];

function DashboardHeader({ searchQuery, onSearchChange, onOpenDrawer }) {
  const [timeRange, setTimeRange] = useState('Last 2 days');
  const [menuAnchorEl, setMenuAnchorEl] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 350);
  };

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: 'background.paper',
          color: 'text.primary',
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Container maxWidth={false} sx={{ maxWidth: '1440px', px: { xs: 2, sm: 3 } }}>
          <Toolbar
            disableGutters
            sx={{
              minHeight: { xs: 60 },
              py: 1,
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              gap: 2,
            }}
          >
            {/* Breadcrumbs */}
            <Box
              component="nav"
              aria-label="Breadcrumb"
              sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}
            >
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Home
              </Typography>
              <ChevronRightIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
              <Typography variant="subtitle1" sx={{ color: 'text.primary', fontWeight: 600 }}>
                Dashboard V2
              </Typography>
            </Box>

            {/* Search Input */}
            <Box sx={{ flex: 1, maxWidth: 440, minWidth: { xs: '100%', sm: 220 }, order: { xs: 3, sm: 2 } }}>
              <TextField
                fullWidth
                size="small"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search anything..."
                inputProps={{ 'aria-label': 'Search widgets' }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                    </InputAdornment>
                  ),
                  endAdornment: searchQuery ? (
                    <InputAdornment position="end">
                      <IconButton
                        size="small"
                        aria-label="Clear search"
                        onClick={() => onSearchChange('')}
                      >
                        <ClearIcon fontSize="small" />
                      </IconButton>
                    </InputAdornment>
                  ) : null,
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    bgcolor: '#F1F5F9',
                    borderRadius: '8px',
                    fontSize: '13px',
                    '& fieldset': { borderColor: '#E2E8F0' },
                    '&:hover fieldset': { borderColor: '#CBD5E1' },
                    '&.Mui-focused': { bgcolor: '#FFFFFF' },
                  },
                }}
              />
            </Box>

            {/* Workspace & Profile Controls */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.5,
                order: { xs: 2, sm: 3 },
              }}
            >
              <Box
                sx={{
                  display: { xs: 'none', md: 'flex' },
                  alignItems: 'center',
                  gap: 0.5,
                  px: 1,
                  py: 0.5,
                  borderRadius: '8px',
                  color: 'text.primary',
                }}
              >
                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                  Prod-Cloud-01
                </Typography>
                <KeyboardArrowDownIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
              </Box>

              <IconButton size="small" aria-label="Notifications" sx={{ color: 'text.secondary' }}>
                <Badge color="error" variant="dot" overlap="circular">
                  <NotificationsNoneIcon fontSize="small" />
                </Badge>
              </IconButton>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Avatar
                  sx={{
                    width: 32,
                    height: 32,
                    bgcolor: 'primary.light',
                    color: 'primary.main',
                    fontSize: '12px',
                    fontWeight: 600,
                  }}
                >
                  AR
                </Avatar>
                <Typography
                  variant="body2"
                  sx={{ display: { xs: 'none', sm: 'inline' }, fontWeight: 500, color: 'text.primary' }}
                >
                  Alex Rivera
                </Typography>
              </Box>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Dashboard Title & Action Toolbar */}
      <Container maxWidth={false} sx={{ maxWidth: '1440px', px: { xs: 2, sm: 3 }, pt: 3 }}>
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
          }}
        >
          <Typography variant="h5" component="h1" sx={{ color: 'text.primary' }}>
            CNAPP Dashboard
          </Typography>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1.5 }}>
            <Button
              variant="outlined"
              endIcon={<AddIcon fontSize="small" />}
              onClick={onOpenDrawer}
              sx={{
                bgcolor: 'background.paper',
                color: 'text.secondary',
                borderColor: 'divider',
                px: 1.75,
                py: 0.85,
                '&:hover': {
                  bgcolor: '#F8FAFC',
                  borderColor: '#CBD5E1',
                  color: 'text.primary',
                },
              }}
            >
              Add Widget
            </Button>

            <IconButton
              aria-label="Refresh dashboard"
              onClick={handleRefresh}
              sx={{
                width: 36,
                height: 36,
                bgcolor: 'background.paper',
                color: 'text.secondary',
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: '6px',
                '&:hover': { bgcolor: '#F8FAFC', color: 'text.primary' },
              }}
            >
              <SyncIcon
                fontSize="small"
                sx={{
                  transition: 'transform 350ms ease',
                  transform: isRefreshing ? 'rotate(360deg)' : 'rotate(0deg)',
                }}
              />
            </IconButton>

            <IconButton
              aria-label="More dashboard options"
              sx={{
                width: 36,
                height: 36,
                bgcolor: 'background.paper',
                color: 'text.secondary',
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: '6px',
                '&:hover': { bgcolor: '#F8FAFC', color: 'text.primary' },
              }}
            >
              <MoreVertIcon fontSize="small" />
            </IconButton>

            <Button
              variant="outlined"
              onClick={(e) => setMenuAnchorEl(e.currentTarget)}
              aria-haspopup="listbox"
              aria-expanded={Boolean(menuAnchorEl)}
              sx={{
                bgcolor: 'background.paper',
                color: 'primary.main',
                borderColor: 'primary.main',
                px: 1.5,
                py: 0.85,
                gap: 1,
                '&:hover': {
                  bgcolor: 'primary.light',
                  borderColor: 'primary.main',
                },
              }}
            >
              <AccessTimeFilledIcon sx={{ fontSize: 18, color: 'primary.main' }} />
              <Divider orientation="vertical" flexItem sx={{ borderColor: 'rgba(20, 20, 100, 0.25)' }} />
              <span>{timeRange}</span>
              <KeyboardArrowDownIcon sx={{ fontSize: 18 }} />
            </Button>

            <Menu
              anchorEl={menuAnchorEl}
              open={Boolean(menuAnchorEl)}
              onClose={() => setMenuAnchorEl(null)}
            >
              {TIME_RANGES.map((range) => (
                <MenuItem
                  key={range}
                  selected={range === timeRange}
                  onClick={() => {
                    setTimeRange(range);
                    setMenuAnchorEl(null);
                  }}
                  sx={{ fontSize: '13px' }}
                >
                  {range}
                </MenuItem>
              ))}
            </Menu>
          </Box>
        </Box>
      </Container>
    </>
  );
}

export default DashboardHeader;
