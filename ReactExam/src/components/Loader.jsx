import { AlertTriangle, Loader2 } from 'lucide-react';

function Loader({ error, status }) {
  if (status === 'error') {
    return (
      <div className="state-message state-message--error">
        <AlertTriangle size={30} />
        <span>{error}</span>
      </div>
    );
  }

  return (
    <div className="state-message">
      <Loader2 className="spin" size={30} />
      Завантаження прогнозу...
    </div>
  );
}

export default Loader;
