export function HistoryList({ analyses }) {
  return (
    <div>
      {analyses.length === 0 ? (
        <p>No history yet</p>
      ) : (
        analyses.map(item => <div key={item.id}>History item</div>)
      )}
    </div>
  );
}