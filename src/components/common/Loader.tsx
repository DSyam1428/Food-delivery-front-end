
import type { ILoaderProps } from '../../types/components-types';
import './Loader.scss';

const Loader = ({ isLoading, message }: ILoaderProps) => {
  if (!isLoading) return null;

  return (
    <div className="loader">
        <div className="loader-container">
        <svg className="spinner" viewBox="0 0 24 24" aria-hidden="true">
          <circle className="spinner-track" cx="12" cy="12" r="9" />
          <circle className="spinner-indicator" cx="12" cy="12" r="9" />
        </svg>
        <p>{message || 'Loading...'}</p>
        </div>
    </div>
  )
}

export default Loader