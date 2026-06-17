import { Switch, Route, Router as WouterRouter, useLocation, Redirect } from "wouter";
import { Suspense, lazy } from "react";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { ToastProvider } from "./contexts/ToastContext";

const Landing = lazy(() => import("./pages/Landing"));
const WhatsAppDash = lazy(() => import("./pages/dashboards/WhatsApp"));
const FacebookDash = lazy(() => import("./pages/dashboards/Facebook"));
const InstagramDash = lazy(() => import("./pages/dashboards/Instagram"));
const ChatbotDash = lazy(() => import("./pages/dashboards/Chatbot"));
const BannerDash = lazy(() => import("./pages/dashboards/Banner"));
const OrdersDash = lazy(() => import("./pages/dashboards/Orders"));
const AuditorDash = lazy(() => import("./pages/dashboards/Auditor"));
const TelegramDash = lazy(() => import("./pages/TelegramDashboard"));
const TikTokDash = lazy(() => import("./pages/TikTokDashboard"));
const YouTubeDash = lazy(() => import("./pages/YouTubeDashboard"));
const EmailDash = lazy(() => import("./pages/EmailMarketingDashboard"));
const ContentDash = lazy(() => import("./pages/AIContentWriterDashboard"));
const LeadDash = lazy(() => import("./pages/AILeadGeneratorDashboard"));
const InvoiceDash = lazy(() => import("./pages/InvoiceBillingDashboard"));
const VoiceDash = lazy(() => import("./pages/AIVoiceDashboard"));
const RecommendDash = lazy(() => import("./pages/AIProductRecommendationDashboard"));
const BusinessSuiteDash = lazy(() => import("./pages/BusinessSuite"));
const CODWorkflowDash = lazy(() => import("./pages/components/CODWorkflow"));
const ProductsDash = lazy(() => import("./pages/ProductInventoryDashboard"));
const PricingPage = lazy(() => import("./pages/PricingPage"));
const BlogPage = lazy(() => import("./pages/BlogPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const WorkflowDash = lazy(() => import("./pages/WorkflowAutomation_Ultra"));
const AutoReplyRulesPage = lazy(() => import("./pages/AutoReplyRules"));
const SettingsPage = lazy(() => import("./pages/Settings"));
const MessageLogsPage = lazy(() => import("./pages/MessageLogsPage"));
const LoginPage = lazy(() => import("./pages/auth/LoginPage"));
const RegisterPage = lazy(() => import("./pages/auth/RegisterPage"));
const OtpVerifyPage = lazy(() => import("./pages/auth/OtpVerifyPage"));
const ProfilePage = lazy(() => import("./pages/ProfilePage"));

function Loader() {
  return (
    <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"#0a0a0f"}}>
      <div style={{textAlign:"center"}}>
        <div className="dots-loader" style={{justifyContent:"center",marginBottom:16}}>
          <div className="dot dot-1"></div>
          <div className="dot dot-2"></div>
          <div className="dot dot-3"></div>
          <div className="dot dot-4"></div>
        </div>
      </div>
    </div>
  );
}

function TelegramRoute() {
  const [, navigate] = useLocation();
  return <TelegramDash onBack={() => navigate("/")} />;
}

function TikTokRoute() {
  const [, navigate] = useLocation();
  return <TikTokDash onBack={() => navigate("/")} />;
}

function YouTubeRoute() {
  const [, navigate] = useLocation();
  return <YouTubeDash onBack={() => navigate("/")} />;
}

function EmailRoute() {
  const [, navigate] = useLocation();
  return <EmailDash onBack={() => navigate("/")} />;
}

function ContentRoute() {
  const [, navigate] = useLocation();
  return <ContentDash onBack={() => navigate("/")} />;
}

function LeadRoute() {
  const [, navigate] = useLocation();
  return <LeadDash onBack={() => navigate("/")} />;
}

function InvoiceRoute() {
  const [, navigate] = useLocation();
  return <InvoiceDash onBack={() => navigate("/")} />;
}

function VoiceRoute() {
  const [, navigate] = useLocation();
  return <VoiceDash onBack={() => navigate("/")} />;
}

function RecommendRoute() {
  const [, navigate] = useLocation();
  return <RecommendDash onBack={() => navigate("/")} />;
}

function CODWorkflowRoute() {
  const [, navigate] = useLocation();
  return <CODWorkflowDash onBack={() => navigate("/")} />;
}

function BusinessSuiteRoute() {
  const [, navigate] = useLocation();
  return <BusinessSuiteDash onBack={() => navigate("/")} />;
}

function ProtectedRoute({ component: Component }: { component: React.ComponentType }) {
  const { user, loading } = useAuth();
  if (loading) return <Loader />;
  if (!user) return <Redirect to="/login" />;
  return <Component />;
}

function GuestRoute({ component: Component }: { component: React.ComponentType }) {
  const { user, loading } = useAuth();
  if (loading) return <Loader />;
  if (user) return <Redirect to="/whatsapp" />;
  return <Component />;
}

function Router() {
  return (
    <Suspense fallback={<Loader />}>
      <Switch>
        <Route path="/" component={Landing} />
        <Route path="/pricing" component={PricingPage} />
        <Route path="/blog" component={BlogPage} />
        <Route path="/contact" component={ContactPage} />
        <Route path="/workflow"><ProtectedRoute component={WorkflowDash} /></Route>
        <Route path="/login"><GuestRoute component={LoginPage} /></Route>
        <Route path="/register"><GuestRoute component={RegisterPage} /></Route>
        <Route path="/verify-otp" component={OtpVerifyPage} />
        <Route path="/whatsapp"><ProtectedRoute component={WhatsAppDash} /></Route>
        <Route path="/facebook"><ProtectedRoute component={FacebookDash} /></Route>
        <Route path="/instagram"><ProtectedRoute component={InstagramDash} /></Route>
        <Route path="/chatbot"><ProtectedRoute component={ChatbotDash} /></Route>
        <Route path="/banner"><ProtectedRoute component={BannerDash} /></Route>
        <Route path="/orders"><ProtectedRoute component={OrdersDash} /></Route>
        <Route path="/auditor"><ProtectedRoute component={AuditorDash} /></Route>
        <Route path="/telegram"><ProtectedRoute component={TelegramRoute} /></Route>
        <Route path="/tiktok"><ProtectedRoute component={TikTokRoute} /></Route>
        <Route path="/youtube"><ProtectedRoute component={YouTubeRoute} /></Route>
        <Route path="/email"><ProtectedRoute component={EmailRoute} /></Route>
        <Route path="/content"><ProtectedRoute component={ContentRoute} /></Route>
        <Route path="/lead"><ProtectedRoute component={LeadRoute} /></Route>
        <Route path="/invoice"><ProtectedRoute component={InvoiceRoute} /></Route>
        <Route path="/voice"><ProtectedRoute component={VoiceRoute} /></Route>
        <Route path="/product-recommendation"><ProtectedRoute component={RecommendRoute} /></Route>
        <Route path="/products"><ProtectedRoute component={ProductsDash} /></Route>
        <Route path="/cod-call-confirmation"><ProtectedRoute component={CODWorkflowRoute} /></Route>
        <Route path="/business-suite"><ProtectedRoute component={BusinessSuiteRoute} /></Route>
        <Route path="/rules"><ProtectedRoute component={AutoReplyRulesPage} /></Route>
        <Route path="/message-logs"><ProtectedRoute component={MessageLogsPage} /></Route>
        <Route path="/settings"><ProtectedRoute component={SettingsPage} /></Route>
        <Route path="/profile"><ProtectedRoute component={ProfilePage} /></Route>
        <Route component={Landing} />
      </Switch>
    </Suspense>
  );
}

export default function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <AuthProvider>
        <ToastProvider>
          <Router />
        </ToastProvider>
      </AuthProvider>
    </WouterRouter>
  );
}
