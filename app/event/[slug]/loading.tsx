export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading event and seating plan"
      className="eventSkeleton"
    >
      <div />
      <section className="wrap">
        <i />
        <div>
          <aside>
            {Array.from({ length: 6 }, (_, i) => (
              <i key={i} />
            ))}
          </aside>
          <i />
        </div>
      </section>
    </div>
  );
}
