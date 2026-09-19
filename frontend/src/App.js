import { BrowserRouter as Router, useLocation } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';
import Navbar from './components/Navbar/Navbar';

function ConditionalNavbar() {
  const location = useLocation();
  const isDashboardPage = location.pathname === '/dashboard';
  
  if (isDashboardPage) return null;
  return <Navbar />;
}

function Layout({ children }) {
  return (
    <>
      {children}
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
