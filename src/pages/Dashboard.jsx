import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Container, Paper, Typography } from '@mui/material';
import SearchOffIcon from '@mui/icons-material/SearchOff';
import DashboardHeader from '../components/DashboardHeader';
import CategorySection from '../components/CategorySection';
import AddWidgetDrawer from '../components/AddWidgetDrawer';
import { addWidget, removeWidget } from '../store/slices/dashboardSlice';

function Dashboard() {
  const dispatch = useDispatch();
  const categories = useSelector((state) => state.dashboard.categories);

  const [searchQuery, setSearchQuery] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerCategoryId, setDrawerCategoryId] = useState(categories[0]?.id || 'cspm');

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const isSearching = normalizedQuery.length > 0;

  const handleOpenDrawer = (categoryId) => {
    setDrawerCategoryId(categoryId || categories[0]?.id || 'cspm');
    setDrawerOpen(true);
  };

  const handleRemoveWidget = (categoryId, widgetId) => {
    dispatch(removeWidget({ categoryId, widgetId }));
  };

  const handleCreateCustomWidget = (categoryId, widget) => {
    dispatch(addWidget({ categoryId, widget }));
  };

  const handleConfirmSelections = (selectedByCategory) => {
    categories.forEach((category) => {
      const nextIds = new Set(selectedByCategory[category.id] || []);
      const currentIds = new Set(category.widgets.map((w) => w.id));

      category.availableWidgets.forEach((widget) => {
        const shouldBePresent = nextIds.has(widget.id);
        const isCurrentlyPresent = currentIds.has(widget.id);

        if (shouldBePresent && !isCurrentlyPresent) {
          dispatch(addWidget({ categoryId: category.id, widget }));
        } else if (!shouldBePresent && isCurrentlyPresent) {
          dispatch(removeWidget({ categoryId: category.id, widgetId: widget.id }));
        }
      });
    });
  };

  const visibleSections = categories
    .map((category) => {
      const filteredWidgets = isSearching
        ? category.widgets.filter(
            (widget) =>
              widget.name.toLowerCase().includes(normalizedQuery) ||
              widget.text.toLowerCase().includes(normalizedQuery)
          )
        : category.widgets;

      return { category, widgets: filteredWidgets };
    })
    .filter(({ category, widgets }) => {
      if (isSearching) {
        return widgets.length > 0;
      }
      return category.showWhenEmpty || widgets.length > 0;
    });

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', bgcolor: 'background.default' }}>
      <DashboardHeader
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenDrawer={() => handleOpenDrawer(categories[0]?.id)}
      />

      <Container
        component="main"
        maxWidth={false}
        sx={{
          maxWidth: '1440px',
          px: { xs: 2, sm: 3 },
          py: 3,
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: 3,
        }}
      >
        {visibleSections.length > 0 ? (
          visibleSections.map(({ category, widgets }) => (
            <CategorySection
              key={category.id}
              category={category}
              widgets={widgets}
              showAddSlot={!isSearching}
              onRemoveWidget={handleRemoveWidget}
              onOpenAddWidget={handleOpenDrawer}
            />
          ))
        ) : (
          <Paper
            variant="outlined"
            sx={{
              p: 5,
              borderRadius: '16px',
              textAlign: 'center',
              bgcolor: 'background.paper',
              borderColor: 'divider',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 1,
            }}
          >
            <SearchOffIcon sx={{ fontSize: 40, color: 'text.secondary' }} />
            <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
              No matching widgets found
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Try a different keyword or clear your search to view all dashboard widgets.
            </Typography>
          </Paper>
        )}
      </Container>

      <AddWidgetDrawer
        open={drawerOpen}
        initialCategoryId={drawerCategoryId}
        categories={categories}
        onClose={() => setDrawerOpen(false)}
        onConfirmSelections={handleConfirmSelections}
        onCreateCustomWidget={handleCreateCustomWidget}
      />
    </Box>
  );
}

export default Dashboard;
