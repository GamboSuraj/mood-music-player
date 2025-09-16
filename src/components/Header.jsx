export default function Header({ logout }) {
  return (
    <header className="bg-purple-600 text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">Mood Music Player</h1>
      <button
        onClick={logout}
        className="bg-white text-purple-600 px-4 py-1 rounded hover:bg-gray-200"
      >
        Logout
      </button>
    </header>
  );
}
