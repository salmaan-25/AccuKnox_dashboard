import { Box, Button, Paper, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import WidgetCard from './WidgetCard';

function CategorySection({ category, widgets, showAddSlot, onRemoveWidget, onOpenAddWidget }) {
  return (
    <Box component="section" aria-labelledby={`section-${category.id}`}>
      <Typography
        id={`section-${category.id}`}
        variant="h6"
        component="h2"
        sx={{ mb: 1.5, color: 'text.primary', fontWeight: 600 }}
      >
        {category.name}
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            md: 'repeat(2, 1fr)',
            lg: 'repeat(3, 1fr)',
          },
          gap: 2,
          alignItems: 'stretch',
        }}
      >
        {widgets.map((widget) => (
          <WidgetCard
            key={widget.id}
            widget={widget}
            onRemove={(widgetId) => onRemoveWidget(category.id, widgetId)}
          />
        ))}

        {showAddSlot && (
          <Paper
            variant="outlined"
            sx={{
              minHeight: 220,
              borderRadius: '16px',
              bgcolor: '#F8FAFC',
              borderColor: 'divider',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              p: 2.5,
            }}
          >
            <Button
              variant="outlined"
              startIcon={<AddIcon fontSize="small" />}
              onClick={() => onOpenAddWidget(category.id)}
              sx={{
                bgcolor: 'background.paper',
                color: 'text.secondary',
                borderColor: 'divider',
                px: 2,
                py: 0.9,
                '&:hover': {
                  bgcolor: '#F1F5F9',
                  borderColor: '#CBD5E1',
                  color: 'text.primary',
                },
              }}
            >
              Add Widget
            </Button>
          </Paper>
        )}
      </Box>
    </Box>
  );
}

export default CategorySection;
