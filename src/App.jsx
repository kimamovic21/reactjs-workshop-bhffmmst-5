import { useState } from 'react';
import { Film, Home, Sparkles } from 'lucide-react';

const moviesByMood = {
  happy: [
    { id: 1, title: "The Grand Budapest Hotel", poster: "https://image.tmdb.org/t/p/w500/cvU3SX6J0gWwrY8dE5yvLjZ0WBb.jpg" },
    { id: 2, title: "Amelie", poster: "https://image.tmdb.org/t/p/w500/nSxDa3M9aMvGVLoItzWTepQ5h5d.jpg" },
    { id: 3, title: "Paddington 2", poster: "https://image.tmdb.org/t/p/w500/gM7bLsLhNa3wPkAIkAAW3c6z36E.jpg" },
    { id: 4, title: "Up", poster: "https://image.tmdb.org/t/p/w500/mFvoEwSfLqbcWwFsDjQebn9bzFe.jpg" },
    { id: 5, title: "La La Land", poster: "https://image.tmdb.org/t/p/w500/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg" },
    { id: 6, title: "Toy Story", poster: "https://image.tmdb.org/t/p/w500/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg" }
  ],
  sad: [
    { id: 7, title: "The Shawshank Redemption", poster: "https://image.tmdb.org/t/p/w500/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg" },
    { id: 8, title: "Schindler's List", poster: "https://image.tmdb.org/t/p/w500/sF1U4EUQS8YHUYjNl3pMGNIQyr0.jpg" },
    { id: 9, title: "Eternal Sunshine", poster: "https://image.tmdb.org/t/p/w500/5MwkWH9tYHv3mV9OdYTMR5qreIz.jpg" },
    { id: 10, title: "Manchester by the Sea", poster: "https://image.tmdb.org/t/p/w500/e8daDzP0vFOnGyKmve95Yv0D0io.jpg" },
    { id: 11, title: "The Green Mile", poster: "https://image.tmdb.org/t/p/w500/velWPhVMQeQKcxggNEU8YmIo52R.jpg" },
    { id: 12, title: "A Beautiful Mind", poster: "https://image.tmdb.org/t/p/w500/zwzWCmH72OSC9NA0ipoqw5Zjya8.jpg" }
  ],
  excited: [
    { id: 13, title: "Mad Max: Fury Road", poster: "https://image.tmdb.org/t/p/w500/hA2ple9q4qnwxp3hKVNhroipsir.jpg" },
    { id: 14, title: "Inception", poster: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg" },
    { id: 15, title: "The Dark Knight", poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg" },
    { id: 16, title: "Avengers: Endgame", poster: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg" },
    { id: 17, title: "Spider-Man: Into the Spider-Verse", poster: "https://image.tmdb.org/t/p/w500/iiZZdoQBEYBv6id8su7ImL0oCbD.jpg" },
    { id: 18, title: "John Wick", poster: "https://image.tmdb.org/t/p/w500/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg" }
  ],
  relaxed: [
    { id: 19, title: "My Neighbor Totoro", poster: "https://image.tmdb.org/t/p/w500/rtGDOeG9LzoerkDGZF9dnVeLppL.jpg" },
    { id: 20, title: "Lost in Translation", poster: "https://image.tmdb.org/t/p/w500/wv9PjksyhgQuPkyS7YGLdBtncEF.jpg" },
    { id: 21, title: "The Secret Life of Walter Mitty", poster: "https://image.tmdb.org/t/p/w500/475MRDoqIrftzmlbbwsjCHyz6rm.jpg" },
    { id: 22, title: "Chef", poster: "https://image.tmdb.org/t/p/w500/jR7PGhYbmT6xS0OUVmGvCFj9Dz4.jpg" },
    { id: 23, title: "Midnight in Paris", poster: "https://image.tmdb.org/t/p/w500/4wBG5kbfagTQclETblPRRGihk0I.jpg" },
    { id: 24, title: "The Before Trilogy", poster: "https://image.tmdb.org/t/p/w500/gyj4oikfMyOFyEC4jeLKFPZEbJM.jpg" }
  ],
  angry: [
    { id: 25, title: "Fight Club", poster: "https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg" },
    { id: 26, title: "Whiplash", poster: "https://image.tmdb.org/t/p/w500/7fn624j5lj3xTme2SgiLCeuedmO.jpg" },
    { id: 27, title: "Oldboy", poster: "https://image.tmdb.org/t/p/w500/pWDtjs568ZfOTMbURQBYuT4Qxka.jpg" },
    { id: 28, title: "Kill Bill", poster: "https://image.tmdb.org/t/p/w500/v7TaX8kXMXs5yFFGR41guUDNcnB.jpg" },
    { id: 29, title: "The Revenant", poster: "https://image.tmdb.org/t/p/w500/jP0J5UvL1AOBWLB1s9YLQyM5wIJ.jpg" },
    { id: 30, title: "Gladiator", poster: "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg" }
  ],
  thoughtful: [
    { id: 31, title: "Interstellar", poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg" },
    { id: 32, title: "Arrival", poster: "https://image.tmdb.org/t/p/w500/x2FJsf1ElAgr63Y3PNPtJrcmpoe.jpg" },
    { id: 33, title: "The Matrix", poster: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg" },
    { id: 34, title: "Blade Runner 2049", poster: "https://image.tmdb.org/t/p/w500/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg" },
    { id: 35, title: "The Tree of Life", poster: "https://image.tmdb.org/t/p/w500/w5xTlHbKIdGQT6R3THjWJm2fCcf.jpg" },
    { id: 36, title: "2001: A Space Odyssey", poster: "https://image.tmdb.org/t/p/w500/ve72VxNqjGM69Uky4WTo2bK6rfq.jpg" }
  ]
};

const moods = [
  { id: 'happy', label: 'Happy', emoji: '😊', color: 'from-yellow-400 to-orange-400' },
  { id: 'sad', label: 'Sad', emoji: '😢', color: 'from-blue-400 to-indigo-400' },
  { id: 'excited', label: 'Excited', emoji: '😎', color: 'from-red-400 to-pink-400' },
  { id: 'relaxed', label: 'Relaxed', emoji: '😌', color: 'from-green-400 to-teal-400' },
  { id: 'angry', label: 'Angry', emoji: '😠', color: 'from-red-500 to-orange-600' },
  { id: 'thoughtful', label: 'Thoughtful', emoji: '🤔', color: 'from-purple-400 to-indigo-500' }
];

const Navbar = ({ onChangeMood, showChangeMood }) => {
  return (
    <nav className="bg-linear-to-r from-purple-600 to-indigo-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <Film className="w-8 h-8 text-white" />
            <span className="text-2xl font-bold text-white">Moodflix</span>
          </div>
          {showChangeMood && (
            <button
              onClick={onChangeMood}
              className="flex items-center space-x-2 bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg transition-all duration-200"
            >
              <Home className="w-5 h-5" />
              <span>Change Mood</span>
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

const Hero = ({ onMoodSelect }) => {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-linear-to-br from-purple-50 to-indigo-100 flex items-center justify-center p-8">
      <div className="max-w-4xl w-full text-center">
        <div className="mb-8">
          <Sparkles className="w-16 h-16 mx-auto text-purple-600 mb-4" />
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            How are you feeling today?
          </h1>
          <p className="text-xl text-gray-600">
            Choose your mood and discover the perfect movie for you
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-12">
          {moods.map((mood) => (
            <button
              key={mood.id}
              onClick={() => onMoodSelect(mood.id)}
              className={`bg-linear-to-br ${mood.color} hover:scale-105 transform transition-all duration-200 p-8 rounded-2xl shadow-lg hover:shadow-xl text-white`}
            >
              <div className="text-5xl mb-3">{mood.emoji}</div>
              <div className="text-2xl font-semibold">{mood.label}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

const Movie = ({ movie }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transform transition-all duration-300 cursor-pointer">
      <div className="aspect-2/3 overflow-hidden bg-gray-200">
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/500x750/6366f1/ffffff?text=' + encodeURIComponent(movie.title);
          }}
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-800 text-center line-clamp-2">
          {movie.title}
        </h3>
      </div>
    </div>
  );
};

const MovieList = ({ mood }) => {
  const movies = moviesByMood[mood] || [];
  const moodData = moods.find(m => m.id === mood);

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-50 to-indigo-100 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="text-6xl mb-4">{moodData?.emoji}</div>
          <h2 className="text-4xl font-bold text-gray-800 mb-2">
            {moodData?.label} Movies
          </h2>
          <p className="text-xl text-gray-600">
            Perfect picks for your current mood
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
          {movies.map((movie) => (
            <Movie key={movie.id} movie={movie} />
          ))}
        </div>
      </div>
    </div>
  );
};

const Footer = () => {
  return (
    <footer className="bg-linear-to-r from-purple-600 to-indigo-600 text-white py-6 mt-auto">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-sm">
          © 2024 Moodflix. Made with ❤️ for movie lovers everywhere.
        </p>
      </div>
    </footer>
  );
};

export default function App() {
  const [currentMood, setCurrentMood] = useState(null);

  const handleMoodSelect = (mood) => {
    setCurrentMood(mood);
  };

  const handleChangeMood = () => {
    setCurrentMood(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        onChangeMood={handleChangeMood}
        showChangeMood={currentMood !== null}
      />

      {currentMood === null ? (
        <Hero onMoodSelect={handleMoodSelect} />
      ) : (
        <MovieList mood={currentMood} />
      )}

      <Footer />
    </div>
  );
}