function PlayerBar({ currentSong, isPlaying, onToggle }) {
  return (
    <div className="h-20 bg-black border-t border-neutral-800 px-6 flex items-center justify-between">
      <div>
        {currentSong ? (
          <>
            <p className="text-white text-sm">{currentSong.title}</p>
            <p className="text-xs text-gray-500">{currentSong.artist}</p>
          </>
        ) : (
          <p className="text-gray-500 text-sm">pick a song. drift.</p>
        )}
      </div>

      <button
        onClick={onToggle}
        className="text-white text-xl"
      >
        {isPlaying ? "⏸" : "▶"}
      </button>
    </div>
  );
}

export default PlayerBar;
