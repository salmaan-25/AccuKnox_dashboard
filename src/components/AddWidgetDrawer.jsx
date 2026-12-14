import { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Checkbox,
  Chip,
  Divider,
  Drawer,
  FormControlLabel,
  IconButton,
  InputAdornment,
  Tab,
  Tabs,
  TextField,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';
import SearchIcon from '@mui/icons-material/Search';

function buildSelectionMap(categories) {
  const map = {};
  categories.forEach((cat) => {
    map[cat.id] = cat.widgets.map((w) => w.id);
  });
  return map;
}

function AddWidgetDrawer({
  open,
  initialCategoryId,
  categories,
  onClose,
  onConfirmSelections,
  onCreateCustomWidget,
}) {
  const [activeCategoryId, setActiveCategoryId] = useState(
    initialCategoryId || categories[0]?.id || ''
  );
  const [selectedByCategory, setSelectedByCategory] = useState(() =>
    buildSelectionMap(categories)
  );
  const [drawerSearch, setDrawerSearch] = useState('');
  const [widgetName, setWidgetName] = useState('');
  const [widgetText, setWidgetText] = useState('');
  const [formErrors, setFormErrors] = useState({ name: '', text: '' });

  // Reset draft selections and form only when the drawer opens
  useEffect(() => {
    if (open) {
      setActiveCategoryId(initialCategoryId || categories[0]?.id || '');
      setSelectedByCategory(buildSelectionMap(categories));
      setDrawerSearch('');
      setWidgetName('');
      setWidgetText('');
      setFormErrors({ name: '', text: '' });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initialCategoryId]);

  const activeCategory =
    categories.find((cat) => cat.id === activeCategoryId) || categories[0];

  const handleToggleCheckbox = (categoryId, widgetId) => {
    setSelectedByCategory((prev) => {
      const currentIds = prev[categoryId] || [];
      const exists = currentIds.includes(widgetId);
      return {
        ...prev,
        [categoryId]: exists
          ? currentIds.filter((id) => id !== widgetId)
          : [...currentIds, widgetId],
      };
    });
  };

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    if (!activeCategory) return;

    const trimmedName = widgetName.trim();
    const trimmedText = widgetText.trim();
    const nextErrors = {
      name: trimmedName ? '' : 'Widget name is required.',
      text: trimmedText ? '' : 'Widget text is required.',
    };

    if (nextErrors.name || nextErrors.text) {
      setFormErrors(nextErrors);
      return;
    }

    const newWidget = {
      id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: trimmedName,
      text: trimmedText,
    };

    onCreateCustomWidget(activeCategory.id, newWidget);

    setSelectedByCategory((prev) => ({
      ...prev,
      [activeCategory.id]: [...(prev[activeCategory.id] || []), newWidget.id],
    }));

    setWidgetName('');
    setWidgetText('');
    setFormErrors({ name: '', text: '' });
  };

  const handleConfirm = () => {
    onConfirmSelections(selectedByCategory);
    onClose();
  };

  const normalizedDrawerQuery = drawerSearch.trim().toLowerCase();
  const visibleWidgets = activeCategory
    ? activeCategory.availableWidgets.filter((w) =>
        w.name.toLowerCase().includes(normalizedDrawerQuery)
      )
    : [];

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: { xs: '100%', sm: 520 },
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '-8px 0 32px rgba(15, 23, 42, 0.18)',
        },
      }}
    >
      {/* Drawer Header */}
      <Box
        sx={{
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
          px: 3,
          py: 1.5,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexShrink: 0,
        }}
      >
        <Typography variant="h6" component="h2" sx={{ fontWeight: 600 }}>
          Add Widget
        </Typography>
        <IconButton
          aria-label="Close drawer"
          onClick={onClose}
          sx={{
            color: 'primary.contrastText',
            borderRadius: '6px',
            '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.15)' },
          }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </Box>

      {/* Drawer Body */}
      <Box
        sx={{
          flex: 1,
          overflowY: 'auto',
          px: 3,
          py: 2.5,
          display: 'flex',
          flexDirection: 'column',
          gap: 2.5,
        }}
      >
        <Typography variant="body1" sx={{ color: 'text.primary' }}>
          Personalise your dashboard by adding the following widget
        </Typography>

        <TextField
          size="small"
          fullWidth
          value={drawerSearch}
          onChange={(e) => setDrawerSearch(e.target.value)}
          placeholder="Search widgets in category..."
          inputProps={{ 'aria-label': 'Filter widgets in category' }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
              </InputAdornment>
            ),
          }}
          sx={{
            '& .MuiOutlinedInput-root': {
              bgcolor: '#F8FAFC',
              borderRadius: '8px',
              fontSize: '13px',
            },
          }}
        />

        {/* Category Tabs */}
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs
            value={activeCategory?.id || false}
            onChange={(_e, nextId) => {
              setActiveCategoryId(nextId);
              setDrawerSearch('');
            }}
            variant="scrollable"
            scrollButtons="auto"
            aria-label="Widget categories"
            sx={{
              minHeight: 40,
              '& .MuiTab-root': {
                textTransform: 'none',
                minHeight: 40,
                px: 2,
                fontSize: '13px',
                fontWeight: 500,
              },
            }}
          >
            {categories.map((cat) => (
              <Tab key={cat.id} value={cat.id} label={cat.tabLabel} />
            ))}
          </Tabs>
        </Box>

        {/* Checkbox List */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          {visibleWidgets.length > 0 ? (
            visibleWidgets.map((widget) => {
              const checked = (selectedByCategory[activeCategory.id] || []).includes(
                widget.id
              );
              return (
                <Box
                  key={widget.id}
                  sx={{
                    px: 1.5,
                    py: 0.75,
                    borderRadius: '8px',
                    border: '1px solid',
                    borderColor: 'divider',
                    '&:hover': { bgcolor: '#F8FAFC' },
                  }}
                >
                  <FormControlLabel
                    sx={{ width: '100%', m: 0 }}
                    control={
                      <Checkbox
                        size="small"
                        checked={checked}
                        onChange={() =>
                          handleToggleCheckbox(activeCategory.id, widget.id)
                        }
                      />
                    }
                    label={
                      <Typography variant="body1" sx={{ color: 'text.primary' }}>
                        {widget.name}
                      </Typography>
                    }
                  />
                </Box>
              );
            })
          ) : (
            <Box
              sx={{
                px: 2,
                py: 2.5,
                borderRadius: '8px',
                border: '1px solid',
                borderColor: 'divider',
                bgcolor: '#F8FAFC',
                textAlign: 'center',
              }}
            >
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                {normalizedDrawerQuery
                  ? 'No matching widgets in this category.'
                  : 'No widgets in this category yet. Use the form below to create one.'}
              </Typography>
            </Box>
          )}
        </Box>

        <Divider />

        {/* Custom Widget Form */}
        <Box
          component="form"
          onSubmit={handleCreateSubmit}
          noValidate
          sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 1,
            }}
          >
            <Typography variant="subtitle1" component="h3" sx={{ fontWeight: 600 }}>
              Create New Widget
            </Typography>
            {activeCategory && (
              <Chip
                size="small"
                label={`Category: ${activeCategory.tabLabel}`}
                sx={{
                  bgcolor: 'primary.light',
                  color: 'primary.main',
                  fontWeight: 500,
                  fontSize: '12px',
                  borderRadius: '6px',
                }}
              />
            )}
          </Box>

          <TextField
            label="Widget Name"
            size="small"
            fullWidth
            required
            value={widgetName}
            onChange={(e) => {
              setWidgetName(e.target.value);
              if (formErrors.name) setFormErrors((prev) => ({ ...prev, name: '' }));
            }}
            placeholder="e.g. IAM Policy Compliance"
            error={Boolean(formErrors.name)}
            helperText={formErrors.name}
          />

          <TextField
            label="Widget Text"
            size="small"
            fullWidth
            required
            multiline
            rows={3}
            value={widgetText}
            onChange={(e) => {
              setWidgetText(e.target.value);
              if (formErrors.text) setFormErrors((prev) => ({ ...prev, text: '' }));
            }}
            placeholder="Enter widget description or summary text..."
            error={Boolean(formErrors.text)}
            helperText={formErrors.text}
          />

          <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Button
              type="submit"
              startIcon={<AddIcon fontSize="small" />}
              sx={{
                bgcolor: 'primary.light',
                color: 'primary.main',
                px: 2,
                py: 0.9,
                '&:hover': { bgcolor: 'secondary.light' },
              }}
            >
              Add Widget to Category
            </Button>
          </Box>
        </Box>
      </Box>

      {/* Drawer Footer */}
      <Box
        sx={{
          px: 3,
          py: 2,
          borderTop: '1px solid',
          borderColor: 'divider',
          bgcolor: 'background.paper',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-start',
          gap: 1.5,
          flexShrink: 0,
        }}
      >
        <Button
          variant="outlined"
          onClick={onClose}
          sx={{
            px: 3,
            py: 0.85,
            borderColor: 'primary.main',
            color: 'primary.main',
            '&:hover': { bgcolor: 'primary.light', borderColor: 'primary.main' },
          }}
        >
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={handleConfirm}
          sx={{
            px: 3,
            py: 0.85,
            bgcolor: 'primary.main',
            color: 'primary.contrastText',
            '&:hover': { bgcolor: '#0E0E4A' },
          }}
        >
          Confirm
        </Button>
      </Box>
    </Drawer>
  );
}

export default AddWidgetDrawer;
