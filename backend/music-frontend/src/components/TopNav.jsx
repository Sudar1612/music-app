function TopNav() {
  return (
    <div className="h-14 flex items-center px-6 bg-black border-b border-neutral-800">
      <div className="flex gap-6 text-sm text-gray-300">
        <button className="hover:text-white">Home</button>
        <button className="hover:text-white">Songs</button>
        <button className="hover:text-white">Artists</button>
        <button className="hover:text-white">Login</button>
      </div>
    </div>
  );
}

export default TopNav;
