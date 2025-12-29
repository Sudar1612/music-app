function SongItem({ song, onPlay }) {
  return (
    <div
      onClick={() => onPlay(song)}
      className="flex justify-between items-center px-4 py-3 hover:bg-neutral-800 cursor-pointer"
    >
      <div>
        <p className="text-white text-sm">{song.title}</p>
        <p className="text-xs text-gray-500">{song.artist}</p>
      </div>
      <span className="text-xs text-gray-500">▶</span>
    </div>
  );
}

export default SongItem;
