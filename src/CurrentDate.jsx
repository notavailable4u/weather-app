import { getIcon } from "./weatherIcons";

/**
 * Displays the current location, date, condition icon, and temperature.
 *
 * @param {object} props Component props.
 * @param {string} props.country Country name for the selected location.
 * @param {string} props.cityName City name for the selected location.
 * @param {string} props.date Formatted current date string.
 * @param {number} props.temperatureCurrent Rounded current temperature.
 * @param {number} props.weatherCode Current weather code.
 * @returns {JSX.Element} The current conditions summary.
 */
export default function CurrentDate({
  country,
  cityName,
  date,
  temperatureCurrent,
  weatherCode,
}) {
  const icon = getIcon(weatherCode);
  return (
    <div className="currentdate">
      <div>
        <p className="textPreset4">
          {cityName}, {country}
        </p>
        <p className="textPreset6">{date}</p>
      </div>
      {icon?.src ? (
        <img className="iconCurrent" src={icon.src} alt={icon.alt} />
      ) : (
        <span />
      )}
      <div>
        <p className="textPreset1">{temperatureCurrent} &#176; </p>
      </div>
    </div>
  );
}
