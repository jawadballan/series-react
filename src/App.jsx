import { useState } from "react";
import { platform, series } from "./data/series.js";
import Header from "./components/Header.jsx";
import SeriesList from "./components/SeriesList.jsx";

function App() {
  const [onlyRunning, setOnlyRunning] = useState(false);
  const [sortByYear, setSortByYear] = useState(false);

  const filteredSeries = onlyRunning
    ? series.filter((item) => !item.ended)
    : series;

  const displayedSeries = sortByYear
    ? [...filteredSeries].sort((a, b) => a.startYear - b.startYear)
    : filteredSeries;

  return (
    <>
      <Header platform={platform} count={series.length} />

      <main className="page">
        <div className="toolbar">
          <button
            type="button"
            className={onlyRunning ? "btn btn--active" : "btn"}
            onClick={() => setOnlyRunning(!onlyRunning)}
          >
            רק סדרות משודרות
          </button>

          <button
            type="button"
            className={sortByYear ? "btn btn--active" : "btn"}
            onClick={() => setSortByYear(!sortByYear)}
          >
            מיון לפי שנה
          </button>
        </div>

        <h2 className="page__title">הסדרות ({displayedSeries.length})</h2>
        <SeriesList series={displayedSeries} />
      </main>
    </>
  );
}

export default App;