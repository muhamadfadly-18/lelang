export default function StatsCard({
  icon,
  number,
  text,
}: {
  icon: string;
  number: string;
  text: string;
}) {
  return (
    <div className="stat-item">
      <div className="stat-icon">
        <i className={`fas ${icon}`}></i>
      </div>
      <div>
        <div className="stat-number">{number}</div>
        <div className="stat-text">{text}</div>
      </div>
    </div>
  );
}
