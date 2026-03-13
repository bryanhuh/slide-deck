export default function NavigationDots({ total, current, onNavigate }) {
  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-20 flex gap-2">
      {Array.from({ length: total }, (_, i) => (
        <button
          key={i}
          onClick={() => onNavigate(i)}
          className={`rounded-full transition-all duration-300 cursor-pointer ${
            i === current
              ? "bg-white w-6 h-2"
              : "bg-white/40 w-2 h-2"
          }`}
        />
      ))}
    </div>
  );
}
