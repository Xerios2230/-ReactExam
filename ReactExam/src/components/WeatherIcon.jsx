function WeatherIcon({ mood, size = 'large' }) {
  return (
    <div className={`weather-icon weather-icon--${mood} weather-icon--${size}`} aria-hidden="true">
      <span className="sun" />
      <span className="cloud cloud-one" />
      <span className="cloud cloud-two" />
      <span className="drop drop-one" />
      <span className="drop drop-two" />
      <span className="drop drop-three" />
      <span className="bolt" />
      <span className="flake flake-one">*</span>
      <span className="flake flake-two">*</span>
    </div>
  );
}

export default WeatherIcon;
