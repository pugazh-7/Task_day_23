import React, { useState } from "react";

const MovieList = () => {
  const [movies,setMovies]=useState([
    {id:1,title:"Leo",watched:false},
    {id:2,title:"Jailer",watched:false},
    {id:3,title:"master",watched:false}
  ]);

  const toggleWatched = (id) => {
    setMovies(
      movies.map(m =>
        m.id === id?{ ...m,watched:!m.watched}:m
      )
    );
  };

  return (
    <div className='bg-amber-600 h-40 flex-justify-between text-center p-3 text-black'>
      {movies.map(m => (
        <div key={m.id}>
          {m.title} {m.watched && "(Watched)"}
          <button  className='bg-blue-500 p-1 rounded hover:bg-blue-600 text-white' onClick={() => toggleWatched(m.id)}>
            Mark
          </button>
        </div>
      ))}
    </div>
  );
};

export default MovieList;