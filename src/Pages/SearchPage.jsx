import { useLocation } from 'react-router-dom';
import CardList from '../components/Card/CardList';
import { useFetchList } from '../hooks/useDataHook';

function SearchPage() {
  const { data: card } = useFetchList(`/cards/${id}`);
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const query = searchParams.get('q') || '';

  const results = card.filter((item) =>
    item.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <main className="main-content">
      <h1>Zoekresultaten voor "{query}"</h1>

      <div className="media-grid">
        {results.map((item) => (
          <CardList key={item.id} media={item} />
        ))}
      </div>

      {results.length === 0 && <p>Geen resultaten gevonden.</p>}
    </main>
  );
}

export default SearchPage;
