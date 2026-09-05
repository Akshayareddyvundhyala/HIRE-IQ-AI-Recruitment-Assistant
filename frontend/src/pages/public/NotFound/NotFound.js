import { useNavigate } from 'react-router-dom';
import Button from '../../../components/common/UI/Button';
import './NotFound.css';

function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="not-found-page">
      <div className="not-found-container">
        <div className="not-found-animation">
          <div className="circle circle-1"></div>
          <div className="circle circle-2"></div>
          <div className="circle circle-3"></div>
          <h1 className="not-found-404">404</h1>
        </div>
        <h2 className="not-found-title">Page Not Found</h2>
        <p className="not-found-message">
          Oops! The page you're looking for doesn't exist.
          <br />
          It might have been moved or deleted.
        </p>
        <div className="not-found-actions">
          <Button onClick={() => navigate('/')} icon="🏠">
            Go Home
          </Button>
          <Button variant="secondary" onClick={() => navigate(-1)} icon="←">
            Go Back
          </Button>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
