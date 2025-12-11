export default function FeatureBullet({ text }: { text: string }) {
  return (
    <div className="bullet">
      <i className="fas fa-circle-check"></i>
      <span>{text}</span>
    </div>
  );
}
