function Spinner({ className }: { className?: string }) {
  return (
    <span className={`dots-loader${className ? ` ${className}` : ""}`} role="status" aria-label="Loading">
      <span className="dot dot-1"></span>
      <span className="dot dot-2"></span>
      <span className="dot dot-3"></span>
      <span className="dot dot-4"></span>
    </span>
  );
}

export { Spinner }
