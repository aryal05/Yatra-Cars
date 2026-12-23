# Admin Panel - Portable Dashboard

A self-contained, reusable admin panel built with React, TypeScript, and Tailwind CSS.

## Features

- 📊 **Dashboard** - Overview stats, earnings chart, bookings, rent status
- 📅 **Bookings** - Booking management with filters and search
- 🚗 **Units** - Vehicle inventory with grid/list views
- 📆 **Calendar** - Weekly schedule with pickup/return events
- 👥 **Clients** - Client management with documents
- 🚕 **Drivers** - Driver management with schedules
- 💰 **Payments** - Invoice management and payment tracking
- 📈 **Expenses** - Cashflow charts and expense breakdown
- 📍 **Tracking** - Vehicle location tracking with map
- 💬 **Messages** - Message inbox with filters

## Installation

### 1. Copy the admin folder

Copy the entire `admin` folder to your project's pages directory:

```
your-project/
├── src/
│   ├── pages/
│   │   ├── admin/         <-- Copy this folder
│   │   └── ...
```

### 2. Install dependencies

```bash
npm install recharts lucide-react clsx tailwind-merge wouter
```

### 3. Add routes

In your main App.tsx or router configuration:

```tsx
import { Route, Switch } from "wouter";
import {
  AdminLayout,
  Dashboard,
  Bookings,
  Units,
  UnitDetail,
  Calendar,
  Clients,
  Drivers,
  Payments,
  Expenses,
  Tracking,
  Messages,
} from "./pages/admin";

function App() {
  return (
    <Switch>
      <Route path="/admin" component={Dashboard} />
      <Route path="/admin/bookings" component={Bookings} />
      <Route path="/admin/units" component={Units} />
      <Route path="/admin/units/:id" component={UnitDetail} />
      <Route path="/admin/calendar" component={Calendar} />
      <Route path="/admin/clients" component={Clients} />
      <Route path="/admin/drivers" component={Drivers} />
      <Route path="/admin/payments" component={Payments} />
      <Route path="/admin/expenses" component={Expenses} />
      <Route path="/admin/tracking" component={Tracking} />
      <Route path="/admin/messages" component={Messages} />
    </Switch>
  );
}
```

## Customization

### Theme Colors

Edit `config.ts` to change the color scheme:

```ts
export const adminConfig = {
  colors: {
    primary: "#E85C4C",      // Main accent color
    primaryHover: "#d54d3e",
    primaryLight: "#FEF2F0",
    secondary: "#2D3748",    // Secondary color
  },
  // ...
};
```

### Currency

Change currency settings in `config.ts`:

```ts
export const adminConfig = {
  currency: {
    symbol: "Rs.",
    code: "NPR",
    locale: "en-IN",  // For number formatting
  },
  // ...
};
```

### Brand Name

Update the brand name:

```ts
export const adminConfig = {
  brand: {
    name: "Your Brand",
    logo: "/path/to/logo.png",
  },
  // ...
};
```

### Navigation

Modify sidebar items in `config.ts`:

```ts
export const adminConfig = {
  navigation: [
    { icon: "LayoutDashboard", label: "Dashboard", path: "/admin" },
    { icon: "CalendarDays", label: "Bookings", path: "/admin/bookings" },
    // Add, remove, or reorder items...
  ],
};
```

## File Structure

```
admin/
├── AdminLayout.tsx      # Main layout with sidebar and header
├── admin.css            # All admin-specific styles
├── config.ts            # Theme colors, brand, navigation config
├── utils.ts             # Utility functions (cn, formatCurrency, etc.)
├── index.ts             # Export barrel file
├── README.md            # This file
│
├── components/          # Reusable UI components
│   ├── index.ts
│   ├── StatsCard.tsx
│   ├── StatusBadge.tsx
│   ├── DataTable.tsx
│   ├── ChartTooltip.tsx
│   ├── SearchInput.tsx
│   ├── FilterDropdown.tsx
│   ├── PageHeader.tsx
│   └── EmptyState.tsx
│
└── [Page files]         # Individual page components
    ├── Dashboard.tsx
    ├── Bookings.tsx
    ├── Units.tsx
    ├── UnitDetail.tsx
    ├── Calendar.tsx
    ├── Clients.tsx
    ├── Drivers.tsx
    ├── Payments.tsx
    ├── Expenses.tsx
    ├── Tracking.tsx
    └── Messages.tsx
```

## Utility Functions

The `utils.ts` file provides:

- `cn(...classes)` - Merge Tailwind classes
- `formatCurrency(amount)` - Format as "Rs. 1,00,000"
- `formatCurrencyShort(amount)` - Format as "Rs. 10L"
- `getStatusColors(status)` - Get badge colors for status
- `formatDate(date)` - Format dates
- `formatRelativeTime(date)` - "2h ago" format
- `filterBySearch(array, query, keys)` - Search filter
- `sortBy(array, key, direction)` - Sort arrays
- `downloadCSV(data, filename)` - Export to CSV

## Components

### StatsCard

```tsx
import { StatsCard } from "./components";

<StatsCard
  label="Total Revenue"
  value="Rs. 8,45,000"
  change="+2.86%"
  changeType="positive"
  icon={DollarSign}
  bgColor="bg-blue-50"
  iconColor="text-blue-500"
/>
```

### StatusBadge

```tsx
import { StatusBadge } from "./components";

<StatusBadge status="Completed" />
<StatusBadge status="Pending" size="sm" />
```

### SearchInput

```tsx
import { SearchInput } from "./components";

<SearchInput
  value={query}
  onChange={setQuery}
  placeholder="Search clients..."
/>
```

## Dependencies

- React 18+
- TypeScript
- Tailwind CSS 3+
- recharts (charts)
- lucide-react (icons)
- clsx + tailwind-merge (class utilities)
- wouter (routing)

## License

MIT - Use freely in any project.
