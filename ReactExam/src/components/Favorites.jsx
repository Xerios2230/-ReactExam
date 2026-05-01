import { Star, X } from 'lucide-react';

function Favorites({ activeCity, favorites, removeFavorite, setActiveCity }) {
  return (
    <aside className="favorites">
      <div className="section-heading">
        <Star size={19} />
        <h2>Улюблені міста</h2>
      </div>

      <div className="favorite-list">
        {favorites.map((city) => (
          <button
            type="button"
            className={`favorite-city ${activeCity === city ? 'is-active' : ''}`}
            key={city}
            onClick={() => setActiveCity(city)}
          >
            <span>{city}</span>
            <X
              size={17}
              onClick={(event) => {
                event.stopPropagation();
                removeFavorite(city);
              }}
              aria-hidden="true"
            />
          </button>
        ))}
        {!favorites.length && <p className="empty">Додайте місто сердечком у прогнозі.</p>}
      </div>
    </aside>
  );
}

export default Favorites;
