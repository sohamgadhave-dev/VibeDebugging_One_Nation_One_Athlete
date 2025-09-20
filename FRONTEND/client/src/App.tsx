import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { AccessibilityProvider } from "@/contexts/AccessibilityContext";
import Navigation from "@/components/Navigation";
import Home from "@/pages/Home";
import AthleteDashboard from "@/pages/AthleteDashboard";
import CoachDashboard from "@/pages/CoachDashboard";
import CareerHub from "@/pages/CareerHub";
import Community from "@/pages/Community";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <div id="main-content">
      <Navigation />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/athlete" component={AthleteDashboard} />
        <Route path="/coach" component={CoachDashboard} />
        <Route path="/career" component={CareerHub} />
        <Route path="/community" component={Community} />
        <Route component={NotFound} />
      </Switch>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AccessibilityProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </AccessibilityProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
