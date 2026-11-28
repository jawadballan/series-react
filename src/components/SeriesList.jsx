import SeriesCard from "./SeriesCard.jsx";

function SeriesList({ series, savedIds, onToggleSave }) {
  return (
    <section className="series-list">
      {series.map((item) => (
        <SeriesCard
          key={item.id}
          title={item.title}
          genre={item.genre}
          startYear={item.startYear}
          creator={item.creator.name}
          ended={item.ended}
          nextYear={item.nextSeason?.year}
          seasons={item.seasons}
          isSaved={savedIds ? savedIds.includes(item.id) : false}
          onToggleSave={onToggleSave ? () => onToggleSave(item.id) : undefined}
        />
      ))}
    </section>
  );
}

export default SeriesList;