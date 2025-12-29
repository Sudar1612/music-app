import SongItem from "./SongItems";

function SongList({ songs, onPlay }) {
  return (
    <div className="flex-1 overflow-y-auto">
      {songs.map(song => (
        <SongItem key={song.id} song={song} onPlay={onPlay} />
      ))}
    </div>
  );
}

export default SongList;
