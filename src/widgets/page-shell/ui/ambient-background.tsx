export function AmbientBackground() {
  return (
    <div className="ambient" aria-hidden="true">
      <div className="ambient__glow ambient__glow--mint" />
      <div className="ambient__glow ambient__glow--sky" />
      <div className="ambient__glow ambient__glow--violet" />
      <div className="ambient__stars ambient__stars--far" />
      <div className="ambient__stars ambient__stars--near" />
    </div>
  );
}
