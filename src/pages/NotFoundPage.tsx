import { Link } from 'react-router-dom';
import { Compass, ArrowRight } from 'lucide-react';
import { PageWrapper } from '../components/MotionPrimitives';
import './NotFoundPage.css';

export function NotFoundPage() {
  return (
    <PageWrapper>
      <section className="not-found-section">
        <div className="container not-found-inner">
          <span className="eyebrow">404 — Page Not Found</span>
          <h1 className="not-found-title">Lost in the dunes?</h1>
          <p className="not-found-text">
            The page you’re looking for doesn’t exist or may have moved. Let’s
            guide you back to our UAE tours and travel services.
          </p>
          <div className="not-found-actions">
            <Link to="/" className="btn btn-primary">
              <span>Back to Home</span>
              <ArrowRight size={15} />
            </Link>
            <Link to="/experiences" className="btn btn-secondary">
              <Compass size={15} />
              <span>Explore Experiences</span>
            </Link>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
