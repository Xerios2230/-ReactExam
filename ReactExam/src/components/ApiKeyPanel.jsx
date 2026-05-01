import { useState } from 'react';
import { KeyRound } from 'lucide-react';
import { saveApiKey } from '../utils/storage';

function ApiKeyPanel({ apiKey, setApiKey }) {
  const [draft, setDraft] = useState(apiKey);

  const saveKey = () => {
    const nextKey = draft.trim();
    setApiKey(nextKey);
    saveApiKey(nextKey);
  };

  return (
    <section className="api-panel">
      <div>
        <div className="panel-title">
          <KeyRound size={18} />
          OpenWeather API
        </div>
        <p>Вставте ключ з openweathermap.org. Він збережеться тільки у вашому браузері.</p>
      </div>
      <div className="api-input-row">
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="OpenWeather API key"
          type="password"
        />
        <button type="button" onClick={saveKey}>Зберегти</button>
      </div>
    </section>
  );
}

export default ApiKeyPanel;
