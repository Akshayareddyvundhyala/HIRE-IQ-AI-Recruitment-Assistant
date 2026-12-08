import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home/Home';
import Login from './pages/Login/Login';
import Register from './pages/Register/Register';
import Dashboard from './pages/Dashboard/Dashboard';
import UploadResume from './pages/UploadResume/UploadResume';
import ResumeAnalysis from './pages/ResumeAnalysis/ResumeAnalysis';
import JobDescription from './pages/JobDescription/JobDescription';
import CandidateRanking from './pages/CandidateRanking/CandidateRanking';
import CandidateProfile from './pages/CandidateProfile/CandidateProfile';
import ResumeComparison from './pages/ResumeComparison/ResumeComparison';
import Analytics from './pages/Analytics/Analytics';
import Settings from './pages/Settings/Settings';
import Notifications from './pages/Notifications/Notifications';
import UserProfile from './pages/UserProfile/UserProfile';
import Search from './pages/Search/Search';
import ComponentDemo from './pages/ComponentDemo/ComponentDemo';
import Contact from './pages/Contact/Contact';
import NotFound from './pages/NotFound/NotFound';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';

function ConditionalNavbar() {
  const location = useLocation();
  const isDashboardPage = location.pathname === '/dashboard';
  
  if (isDashboardPage) return null;
  return <Navbar />;
}

function Layout({ children }) {
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const isDashboardPage = location.pathname === '/dashboard';
  
  return (
    <>
      {children}
      {!isHomePage && !isDashboardPage && <Footer />}
    </>
  );
}

function App() {
  return (
    <Router>
      <div className="app-container">
        <ConditionalNavbar />
        <main className="main-content">
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/upload-resume" element={<UploadResume />} />
              <Route path="/resume-analysis" element={<ResumeAnalysis />} />
              <Route path="/job-description" element={<JobDescription />} />
              <Route path="/candidate-ranking" element={<CandidateRanking />} />
              <Route path="/candidate-profile" element={<CandidateProfile />} />
              <Route path="/resume-comparison" element={<ResumeComparison />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/profile" element={<UserProfile />} />
              <Route path="/search" element={<Search />} />
              <Route path="/demo" element={<ComponentDemo />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Layout>
        </main>
      </div>
    </Router>
  );
}

export default App;
