function SideBar() {
  return (
    <div className="w-56 bg-black border-r border-neutral-800 p-4 text-sm text-gray-400">
      <div className="space-y-4">
        <p className="text-gray-500 uppercase text-xs">Library</p>
        <button className="block hover:text-white">🎵 All Songs</button>
        <button className="block hover:text-white">💿 Albums</button>
        <button className="block hover:text-white">🎤 Artists</button>
        <button className="block hover:text-white">❤️ Liked</button>
      </div>
    </div>
  );
}

export default SideBar;
