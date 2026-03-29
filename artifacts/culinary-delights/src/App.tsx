import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HomePage from "@/pages/HomePage";
import OrderMenuPage from "@/pages/OrderMenuPage";
import PaymentPage from "@/pages/PaymentPage";
import ReservationPage from "@/pages/ReservationPage";
import LoginPage from "@/pages/LoginPage";
import SignupPage from "@/pages/SignupPage";
import ContactPage from "@/pages/ContactPage";
import AboutPage from "@/pages/AboutPage";
import ProfilePage from "@/pages/ProfilePage";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

const BARE_ROUTES = ["/login", "/signup"];

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/order" component={OrderMenuPage} />
      <Route path="/menu" component={OrderMenuPage} />
      <Route path="/payment" component={PaymentPage} />
      <Route path="/reservation" component={ReservationPage} />
      <Route path="/about" component={AboutPage} />
      <Route path="/profile" component={ProfilePage} />
      <Route path="/login" component={LoginPage} />
      <Route path="/signup" component={SignupPage} />
      <Route path="/contact" component={ContactPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function Layout() {
  const [location] = useLocation();
  const isBare = BARE_ROUTES.some((r) => location === r);

  return (
    <div className="flex flex-col min-h-screen">
      {!isBare && <Navbar />}
      <main className="flex-1">
        <Router />
      </main>
      {!isBare && <Footer />}
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Layout />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
