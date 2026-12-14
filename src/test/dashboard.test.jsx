import { describe, expect, it, beforeEach } from 'vitest';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { ThemeProvider } from '@mui/material';
import { persistStore } from 'redux-persist';
import theme from '../theme';
import Dashboard from '../pages/Dashboard';
import dashboardReducer, { addWidget, removeWidget } from '../store/slices/dashboardSlice';
import { createAppStore } from '../store/store';

function renderDashboard() {
  const testStore = createAppStore();
  return {
    store: testStore,
    ...render(
      <Provider store={testStore}>
        <ThemeProvider theme={theme}>
          <Dashboard />
        </ThemeProvider>
      </Provider>
    ),
  };
}

describe('dashboardSlice', () => {
  it('adds a widget and prevents duplicate widget IDs', () => {
    let state = dashboardReducer(undefined, { type: '@@INIT' });
    const custom = { id: 'w-custom-1', name: 'Compliance Score', text: '98% compliant' };

    state = dashboardReducer(state, addWidget({ categoryId: 'cspm', widget: custom }));
    state = dashboardReducer(state, addWidget({ categoryId: 'cspm', widget: custom }));

    const cspm = state.categories.find((c) => c.id === 'cspm');
    const matches = cspm.widgets.filter((w) => w.id === 'w-custom-1');
    expect(matches).toHaveLength(1);
  });

  it('ignores widgets with empty whitespace name or text', () => {
    let state = dashboardReducer(undefined, { type: '@@INIT' });
    const beforeCount = state.categories.find((c) => c.id === 'cspm').widgets.length;

    state = dashboardReducer(
      state,
      addWidget({ categoryId: 'cspm', widget: { id: 'bad-1', name: '   ', text: 'Valid' } })
    );

    const afterCount = state.categories.find((c) => c.id === 'cspm').widgets.length;
    expect(afterCount).toBe(beforeCount);
  });

  it('removes a widget from active widgets while keeping it in availableWidgets', () => {
    let state = dashboardReducer(undefined, { type: '@@INIT' });
    state = dashboardReducer(state, removeWidget({ categoryId: 'cspm', widgetId: 'cloud-accounts' }));

    const cspm = state.categories.find((c) => c.id === 'cspm');
    expect(cspm.widgets.some((w) => w.id === 'cloud-accounts')).toBe(false);
    expect(cspm.availableWidgets.some((w) => w.id === 'cloud-accounts')).toBe(true);
  });
});

describe('Dashboard UI interactions', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders categories and initial widgets dynamically', () => {
    renderDashboard();

    expect(screen.getByRole('heading', { name: 'CNAPP Dashboard' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'CSPM Executive Dashboard' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'CWPP Dashboard' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Registry Scan' })).toBeInTheDocument();

    expect(screen.getByRole('heading', { name: 'Cloud Accounts' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Workload Alerts' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Image Risk Assessment' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: '2 Total' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: '9659 Total' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: '1470 Total Vulnerabilities' })).toBeInTheDocument();
  });

  it('removes a widget when clicking the card cross icon', async () => {
    const user = userEvent.setup();
    renderDashboard();

    const removeBtn = screen.getByRole('button', { name: 'Remove Cloud Accounts widget' });
    await user.click(removeBtn);

    expect(screen.queryByRole('heading', { name: 'Cloud Accounts' })).not.toBeInTheDocument();
  });

  it('supports drawer checkbox uncheck/re-check with Confirm and discards on Cancel', async () => {
    const user = userEvent.setup();
    renderDashboard();

    // Open drawer via top toolbar button
    const addButtons = screen.getAllByRole('button', { name: /add widget/i });
    await user.click(addButtons[0]);

    const dialog = screen.getByRole('presentation');
    const checkbox = within(dialog).getByRole('checkbox', { name: 'Cloud Accounts' });
    expect(checkbox).toBeChecked();

    // Uncheck and Cancel -> widget stays on dashboard
    await user.click(checkbox);
    expect(checkbox).not.toBeChecked();
    await user.click(within(dialog).getByRole('button', { name: 'Cancel' }));
    expect(screen.getByRole('heading', { name: 'Cloud Accounts' })).toBeInTheDocument();

    // Re-open, uncheck, and Confirm -> widget removed
    await user.click(addButtons[0]);
    const dialog2 = screen.getByRole('presentation');
    const checkbox2 = within(dialog2).getByRole('checkbox', { name: 'Cloud Accounts' });
    expect(checkbox2).toBeChecked();
    await user.click(checkbox2);
    await user.click(within(dialog2).getByRole('button', { name: 'Confirm' }));
    expect(screen.queryByRole('heading', { name: 'Cloud Accounts' })).not.toBeInTheDocument();

    // Re-open, check, and Confirm -> widget restored
    await user.click(addButtons[0]);
    const dialog3 = screen.getByRole('presentation');
    const checkbox3 = within(dialog3).getByRole('checkbox', { name: 'Cloud Accounts' });
    expect(checkbox3).not.toBeChecked();
    await user.click(checkbox3);
    await user.click(within(dialog3).getByRole('button', { name: 'Confirm' }));
    expect(screen.getByRole('heading', { name: 'Cloud Accounts' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: '2 Total' })).toBeInTheDocument();
  });

  it('validates custom widget creation and adds to selected category including Ticket', async () => {
    const user = userEvent.setup();
    renderDashboard();

    const addButtons = screen.getAllByRole('button', { name: /add widget/i });
    await user.click(addButtons[0]);

    const dialog = screen.getByRole('presentation');
    await user.click(within(dialog).getByRole('tab', { name: 'Ticket' }));

    // Submit empty form -> validation errors shown
    await user.click(within(dialog).getByRole('button', { name: 'Add Widget to Category' }));
    expect(within(dialog).getByText('Widget name is required.')).toBeInTheDocument();
    expect(within(dialog).getByText('Widget text is required.')).toBeInTheDocument();

    // Fill and submit valid custom widget
    await user.type(within(dialog).getByLabelText(/widget name/i), 'Open Security Tickets');
    await user.type(within(dialog).getByLabelText(/widget text/i), '14 open tickets assigned.');
    await user.click(within(dialog).getByRole('button', { name: 'Add Widget to Category' }));

    // Form cleared and new widget appears checked in the active Ticket tab
    expect(within(dialog).getByLabelText(/widget name/i)).toHaveValue('');
    expect(within(dialog).getByLabelText(/widget text/i)).toHaveValue('');
    expect(
      within(dialog).getByRole('checkbox', { name: 'Open Security Tickets' })
    ).toBeChecked();

    // Confirm and verify Ticket Dashboard section & custom text widget render on the dashboard
    await user.click(within(dialog).getByRole('button', { name: 'Confirm' }));
    expect(screen.getByRole('heading', { name: 'Ticket Dashboard' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Open Security Tickets' })).toBeInTheDocument();
    expect(screen.getByText('14 open tickets assigned.')).toBeInTheDocument();
  });

  it('filters widgets across all categories and hides empty categories during search', async () => {
    const user = userEvent.setup();
    renderDashboard();

    const searchInput = screen.getByRole('textbox', { name: 'Search widgets' });
    await user.type(searchInput, 'workload');

    expect(screen.getByRole('heading', { name: 'CWPP Dashboard' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Workload Alerts' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'CSPM Executive Dashboard' })).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Registry Scan' })).not.toBeInTheDocument();

    await user.clear(searchInput);
    expect(screen.getByRole('heading', { name: 'CSPM Executive Dashboard' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Registry Scan' })).toBeInTheDocument();
  });

  it('persists added and removed widgets to localStorage via redux-persist and restores on rehydration', async () => {
    const store1 = createAppStore();
    const persistor1 = persistStore(store1);

    await waitFor(() => {
      expect(persistor1.getState().bootstrapped).toBe(true);
    });

    store1.dispatch(removeWidget({ categoryId: 'cspm', widgetId: 'cloud-accounts' }));
    store1.dispatch(
      addWidget({
        categoryId: 'ticket',
        widget: { id: 'ticket-persist-1', name: 'Incident SLA', text: '99.2% SLA met.' },
      })
    );

    await persistor1.flush();

    const store2 = createAppStore();
    const persistor2 = persistStore(store2);

    await waitFor(() => {
      expect(persistor2.getState().bootstrapped).toBe(true);
    });

    const state2 = store2.getState().dashboard;
    const cspm = state2.categories.find((c) => c.id === 'cspm');
    const ticket = state2.categories.find((c) => c.id === 'ticket');

    expect(cspm.widgets.some((w) => w.id === 'cloud-accounts')).toBe(false);
    expect(ticket.widgets.some((w) => w.id === 'ticket-persist-1')).toBe(true);
  });
});
