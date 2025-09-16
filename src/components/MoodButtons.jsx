export default function MoodButtons({ onSelectMood }) {
  const moods = ["Happy", "Sad", "Relax", "Workout", "Focus"];

  return (
    <div className="flex flex-wrap justify-center gap-4 mt-6">
      {moods.map((mood) => (
        <button
          key={mood}
          onClick={() => onSelectMood(mood)}
          className="bg-purple-500 text-white px-6 py-2 rounded-lg hover:bg-purple-700"
        >
          {mood}
        </button>
      ))}
    </div>
  );
}
