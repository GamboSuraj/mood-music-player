import { useState, useEffect } from "react";
import { loginUrl } from "./auth";
import Header from "./components/Header";
import MoodButtons from "./components/MoodButtons";
import PlaylistCard from "./components/PlaylistCard";

function App() {
  const [token, setToken] = useState("");
  const [playlists, setPlaylists] = useState([]);

  useEffect(() => {
    const hash = window.location.hash;
    let _token = window.localStorage.getItem("token");

    if (!_token && hash) {
      _token = hash.substring(1).split("&")[0].split("=")[1];
      window.location.hash = "";
      window.localStorage.setItem("token", _token);
    }
    setToken(_token);
  }, []);

  const logout = () => {
    setToken("");
    window.localStorage.removeItem("token");
  };

  const fetchPlaylists = async (mood) => {
    const moodQuery = {
      Happy: "happy",
      Sad: "sad",
      Relax: "chill",
      Workout: "workout",
      Focus: "focus",
    }[mood];

    const response = await fetch(
      `https://api.spotify.com/v1/search?q=${moodQuery}&type=playlist&limit=6`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    const data = await response.json();
    setPlaylists(data.playlists.items);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {!token ? (
        <div className="flex flex-col items-center justify-center h-screen">
          <h1 className="text-3xl font-bold mb-6">Mood-Based Music Player 🎶</h1>
          <a
            href={loginUrl}
            className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-800"
          >
            Login with Spotify
          </a>
        </div>
      ) : (
        <>
          <Header logout={logout} />
          <MoodButtons onSelectMood={fetchPlaylists} />
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6">
            {playlists.map((pl) => (
              <PlaylistCard key={pl.id} playlist={pl} token={token} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default App;
