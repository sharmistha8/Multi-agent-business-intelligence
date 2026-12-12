export const monthly = [
  { month: 'Jan', actual: 124, forecast: null }, { month: 'Feb', actual: 132, forecast: null },
  { month: 'Mar', actual: 141, forecast: null }, { month: 'Apr', actual: 149, forecast: null },
  { month: 'May', actual: 158, forecast: null }, { month: 'Jun', actual: 166, forecast: null },
  { month: 'Jul', actual: null, forecast: 174 }, { month: 'Aug', actual: null, forecast: 181 },
  { month: 'Sep', actual: null, forecast: 189 }, { month: 'Oct', actual: null, forecast: 197 },
  { month: 'Nov', actual: null, forecast: 206 }, { month: 'Dec', actual: null, forecast: 216 },
];
export const regions = [{ name: 'North America', value: 42 }, { name: 'Europe', value: 28 }, { name: 'Asia Pacific', value: 19 }, { name: 'Other', value: 11 }];
export const performance = [{ name: 'Jan', revenue: 124, orders: 79 }, { name: 'Feb', revenue: 132, orders: 84 }, { name: 'Mar', revenue: 141, orders: 91 }, { name: 'Apr', revenue: 149, orders: 96 }, { name: 'May', revenue: 158, orders: 101 }, { name: 'Jun', revenue: 166, orders: 108 }];
export const products = [{ name: 'Atlas', revenue: 284 }, { name: 'Orbit', revenue: 231 }, { name: 'Flux', revenue: 186 }, { name: 'Nova', revenue: 142 }];
export const agents = [
  { name: 'Data Preparation', role: 'Cleans and validates incoming data', status: 'Complete', task: '12,480 rows validated', progress: 100, icon: 'database' },
  { name: 'Analysis', role: 'Finds patterns and business signals', status: 'Complete', task: '6 patterns identified', progress: 100, icon: 'scan' },
  { name: 'Forecasting', role: 'Models illustrative future scenarios', status: 'Running', task: 'Q3 outlook in progress', progress: 72, icon: 'chart' },
  { name: 'Visualization', role: 'Builds decision-ready visuals', status: 'Queued', task: 'Awaiting forecast output', progress: 0, icon: 'visual' },
  { name: 'Reporting', role: 'Packages findings into a report', status: 'Queued', task: 'Ready to prepare summary', progress: 0, icon: 'report' },
  { name: 'Orchestrator', role: 'Coordinates the specialist agents', status: 'Active', task: 'Managing workflow', progress: 48, icon: 'orbit' },
];
export const navItems = [
  { label: 'Overview', path: '/dashboard', icon: 'LayoutDashboard' }, { label: 'Ask NEXUS', path: '/assistant', icon: 'BrainCircuit' }, { label: 'Data Workspace', path: '/data', icon: 'Database' },
  { label: 'Agent Network', path: '/agents', icon: 'Network' }, { label: 'Forecasting', path: '/forecasting', icon: 'TrendingUp' },
  { label: 'Visualizations', path: '/visualizations', icon: 'ChartNoAxesCombined' }, { label: 'Reports', path: '/reports', icon: 'FileText' },
  { label: 'Decision Support', path: '/decisions', icon: 'Lightbulb' },
];
