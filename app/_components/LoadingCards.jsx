export default function LoadingCards({ label, count = 2 }) {
  return (
    <div role="status" className="vh-loading">
      <p>{label}</p>
      <div className="vh-grid" aria-hidden="true">
        {Array.from({ length: count }, (_, index) => (
          <div className="vh-placeholder" key={index}><i /><i /><i /></div>
        ))}
      </div>
    </div>
  );
}
