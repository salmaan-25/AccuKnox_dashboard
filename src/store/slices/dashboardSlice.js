import { createSlice } from '@reduxjs/toolkit';
import initialDashboard from '../../data/initialDashboard';

const initialState = {
  categories: initialDashboard,
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    addWidget: (state, action) => {
      const { categoryId, widget } = action.payload;
      if (!widget || !widget.id) return;

      const name = typeof widget.name === 'string' ? widget.name.trim() : '';
      const text = typeof widget.text === 'string' ? widget.text.trim() : '';
      if (!name || !text) return;

      const category = state.categories.find((cat) => cat.id === categoryId);
      if (!category) return;

      const normalizedWidget = {
        id: widget.id,
        name,
        text,
        ...(widget.chart ? { chart: widget.chart } : {}),
      };

      const alreadyOnDashboard = category.widgets.some((w) => w.id === normalizedWidget.id);
      if (!alreadyOnDashboard) {
        category.widgets.push(normalizedWidget);
      }

      const alreadyInCatalog = category.availableWidgets.some((w) => w.id === normalizedWidget.id);
      if (!alreadyInCatalog) {
        category.availableWidgets.push(normalizedWidget);
      }
    },
    removeWidget: (state, action) => {
      const { categoryId, widgetId } = action.payload;
      const category = state.categories.find((cat) => cat.id === categoryId);
      if (!category) return;

      category.widgets = category.widgets.filter((w) => w.id !== widgetId);
    },
  },
});

export const { addWidget, removeWidget } = dashboardSlice.actions;
export default dashboardSlice.reducer;
