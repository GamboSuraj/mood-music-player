import { useState } from "react";

export default function PlaylistCard({ playlist, token }) {
  const [tracks, setTracks] = useState([]);
  const [showTracks, setShowTracks] = useState(false);

  const fetchTracks = async () => {
    if (!token) return;
    const response = await fetch(
      `https://api.spotify.com/v1/playlists/${playlist.id}/tracks?limit=5`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    const data = await response.json();
    setTracks(data.items);
    setShowTracks(!showTracks);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 w-72">
      <img
        src={playlist.images[0]?.url}
        alt={playlist.name}
        className="rounded-md"
      />
      <h3 className="font-semibold mt-2">{playlist.name}</h3>
      <button
        onClick={fetchTracks}
        className="mt-2 bg-purple-600 text-white px-4 py-1 rounded hover:bg-purple-800"
      >
        {showTracks ? "Hide Tracks" : "Show Tracks"}
      </button>

      {showTracks && (
        <div className="mt-3">
          {tracks.map((t, i) => (
            <div key={i} className="mb-3 border-b pb-2">
              <p className="text-sm font-medium">{t.track.name}</p>
              <p className="text-xs text-gray-600">
                {t.track.artists.map((a) => a.name).join(", ")}
              </p>
              {t.track.preview_url ? (
                <audio
                  controls
                  src={t.track.preview_url}
                  className="mt-1 w-full"
                />
              ) : (
                <p className="text-xs text-red-500">No preview available</p>
              )}
            </div>
          ))}
        </div>
      )}

      <a
        href={playlist.external_urls.spotify}
        target="_blank"
        rel="noreferrer"
        className="text-purple-600 underline mt-2 block"
      >
        Open in Spotify
      </a>
    </div>
  );
}
