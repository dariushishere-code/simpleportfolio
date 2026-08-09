// The layered ambient background: base gradient, noise, grid, floating blobs.
// Purely decorative — aria-hidden so screen readers skip it.
export default function Background() {
  return (
    <div className="bg-system" aria-hidden="true">
      <div className="bg-base" />
      <div className="noise-layer" />
      <div className="grid-layer" />
      <div className="blob blob-primary" />
      <div className="blob blob-secondary" />
      <div className="blob blob-tertiary" />
      <div className="blob blob-bottom" />
    </div>
  );
}
