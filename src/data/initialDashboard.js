const cspmWidgets = [
  {
    id: 'cloud-accounts',
    name: 'Cloud Accounts',
    text: 'Connected (2) • Not Connected (2) — 2 Total cloud accounts.',
    chart: {
      type: 'donut',
      total: 2,
      totalLabel: 'Total',
      segments: [
        { label: 'Connected (2)', value: 2, color: '#4F75FF' },
        { label: 'Not Connected (2)', value: 2, color: '#E4ECFF' },
      ],
    },
  },
  {
    id: 'cloud-risk',
    name: 'Cloud Account Risk Assessment',
    text: 'Failed (1689) • Warning (681) • Not available (36) • Passed (7253) — 9659 Total.',
    chart: {
      type: 'donut',
      total: 9659,
      totalLabel: 'Total',
      segments: [
        { label: 'Failed (1689)', value: 1689, color: '#B91C1C' },
        { label: 'Warning (681)', value: 681, color: '#947105' },
        { label: 'Not available (36)', value: 36, color: '#CBD5E1' },
        { label: 'Passed (7253)', value: 7253, color: '#12883E' },
      ],
    },
  },
];

const cwppWidgets = [
  {
    id: 'namespace-alerts',
    name: 'Top 5 Namespace Specific Alerts',
    text: 'No Graph data available!',
    chart: {
      type: 'empty-graph',
      message: 'No Graph data available!',
    },
  },
  {
    id: 'workload-alerts',
    name: 'Workload Alerts',
    text: 'No Graph data available!',
    chart: {
      type: 'empty-graph',
      message: 'No Graph data available!',
    },
  },
];

const imageWidgets = [
  {
    id: 'image-risk',
    name: 'Image Risk Assessment',
    text: '1470 Total Vulnerabilities — Critical (9), High (150), Medium (772), Low (539).',
    chart: {
      type: 'bar',
      total: 1470,
      totalLabel: 'Total Vulnerabilities',
      segments: [
        { label: 'Critical (9)', widthPct: 4, color: '#7F1D1D' },
        { label: 'High (150)', widthPct: 14, color: '#B91C1C' },
        { label: 'Medium (772)', widthPct: 48, color: '#EA8C3A' },
        { label: 'Low (539)', widthPct: 30, color: '#947105' },
      ],
      remainderPct: 4,
    },
  },
  {
    id: 'image-security',
    name: 'Image Security Issues',
    text: '2 Total Images — Critical (2), High (2), Medium (1), Low (1).',
    chart: {
      type: 'bar',
      total: 2,
      totalLabel: 'Total Images',
      segments: [
        { label: 'Critical (2)', widthPct: 24, color: '#7F1D1D' },
        { label: 'High (2)', widthPct: 26, color: '#B91C1C' },
        { label: 'Medium (1)', widthPct: 24, color: '#EA8C3A' },
        { label: 'Low (1)', widthPct: 12, color: '#947105' },
      ],
      remainderPct: 14,
    },
  },
];

const initialDashboard = [
  {
    id: 'cspm',
    name: 'CSPM Executive Dashboard',
    tabLabel: 'CSPM',
    showWhenEmpty: true,
    widgets: cspmWidgets,
    availableWidgets: cspmWidgets,
  },
  {
    id: 'cwpp',
    name: 'CWPP Dashboard',
    tabLabel: 'CWPP',
    showWhenEmpty: true,
    widgets: cwppWidgets,
    availableWidgets: cwppWidgets,
  },
  {
    id: 'image',
    name: 'Registry Scan',
    tabLabel: 'Image',
    showWhenEmpty: true,
    widgets: imageWidgets,
    availableWidgets: imageWidgets,
  },
  {
    id: 'ticket',
    name: 'Ticket Dashboard',
    tabLabel: 'Ticket',
    showWhenEmpty: false,
    widgets: [],
    availableWidgets: [],
  },
];

export default initialDashboard;
