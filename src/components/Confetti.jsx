function Confetti() {
  const fragments = Array.from({ length: 18 }, (_, index) => ({
    id: index,
    delay: `${Math.random() * 0.6}s`,
    left: `${Math.random() * 100}%`,
    duration: `${1.8 + Math.random() * 0.8}s`,
    size: `${6 + Math.random() * 6}px`,
    color: ['#22d3ee', '#a78bfa', '#38bdf8', '#f472b6'][index % 4]
  }));

  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {fragments.map((particle) => (
        <span
          key={particle.id}
          className="absolute animate-confetti rounded-full opacity-90"
          style={{
            backgroundColor: particle.color,
            left: particle.left,
            width: particle.size,
            height: particle.size,
            animationDelay: particle.delay,
            animationDuration: particle.duration
          }}
        />
      ))}
    </div>
  );
}

export default Confetti;
