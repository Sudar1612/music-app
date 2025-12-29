import { useEffect, useRef, useState } from "react";
import TopNav from "../components/TopNav";
import SideBar from "../components/SideBar";
import SongList from "../components/SongList";
import PlayerBar from "../components/PlayerBar";

function Home() {
  const [songs, setSongs] = useState([]);
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    fetch("http://localhost:8000/songs")
      .then(res => res.json())
      .then(setSongs);
  }, []);

  const playSong = (song) => {
    if (!audioRef.current) {
      audioRef.current = new Audio(song.stream_url);
    } else {
      audioRef.current.pause();
      audioRef.current.src = song.stream_url;
    }
    audioRef.current.play();
    setCurrentSong(song);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="h-screen flex flex-col bg-black">
      <TopNav />

      <div className="flex flex-1 overflow-hidden">
        <SideBar />
        <SongList songs={songs} onPlay={playSong} />
      </div>

      <PlayerBar
        currentSong={currentSong}
        isPlaying={isPlaying}
        onToggle={togglePlay}
      />
    </div>
  );
}

export default Home;
