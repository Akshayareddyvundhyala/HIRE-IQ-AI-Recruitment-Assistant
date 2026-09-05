import { BrowserRouter as Router, useLocation } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';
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
            <AppRoutes />
          </Layout>
        </main>
      </div>
    </Router>
  );
}

export default App;
