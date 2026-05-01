import ForecastCard from './ForecastCard';

function Forecast({ forecast = [], status }) {
  return (
    <div className="forecast-grid">
      {forecast?.map((day) => (
        <ForecastCard day={day} key={day.date.toISOString()} />
      ))}

      {status !== 'ready' && Array.from({ length: 5 }, (_, index) => (
        <article className="forecast-card forecast-card--placeholder" key={index}>
          <span />
          <div />
          <strong />
          <span />
        </article>
      ))}
    </div>
  );
}

export default Forecast;
