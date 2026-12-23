import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Fleet from "./pages/Fleet";
import VehicleDetail from "./pages/VehicleDetail";
import VehicleBooking from "./pages/VehicleBooking";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Booking from "./pages/Booking";

// Admin Pages
import {
  Dashboard as AdminDashboard,
  Bookings as AdminBookings,
  Units as AdminUnits,
  UnitDetail as AdminUnitDetail,
  Calendar as AdminCalendar,
  Clients as AdminClients,
  Drivers as AdminDrivers,
  Payments as AdminPayments,
  Expenses as AdminExpenses,
  Tracking as AdminTracking,
  Messages as AdminMessages,
} from "./pages/admin";


function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/fleet"} component={Fleet} />
      <Route path={"/vehicle/:id"} component={VehicleDetail} />
      <Route path={"/booking/:id"} component={VehicleBooking} />
      <Route path={"/about"} component={About} />
      <Route path={"/services"} component={Services} />
      <Route path={"/contact"} component={Contact} />
      <Route path={"/booking"} component={Booking} />
      
      {/* Admin Routes */}
      <Route path={"/admin"} component={AdminDashboard} />
      <Route path={"/admin/bookings"} component={AdminBookings} />
      <Route path={"/admin/units"} component={AdminUnits} />
      <Route path={"/admin/units/:id"} component={AdminUnitDetail} />
      <Route path={"/admin/calendar"} component={AdminCalendar} />
      <Route path={"/admin/clients"} component={AdminClients} />
      <Route path={"/admin/drivers"} component={AdminDrivers} />
      <Route path={"/admin/payments"} component={AdminPayments} />
      <Route path={"/admin/expenses"} component={AdminExpenses} />
      <Route path={"/admin/financials"} component={AdminPayments} />
      <Route path={"/admin/tracking"} component={AdminTracking} />
      <Route path={"/admin/messages"} component={AdminMessages} />
      
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
