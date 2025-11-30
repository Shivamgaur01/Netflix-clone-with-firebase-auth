import React, { useEffect, useState } from 'react'
import back_arrow_icon from '../../assets/back_arrow_icon.png'
import './Player.css'
import { useNavigate, useParams } from 'react-router-dom'
const Player = () => {

  const {id} = useParams()
  console.log(id)
  const navigate = useNavigate()
  const [apiData, setApiData]= useState({
    name: "",
    key: "",
    published_at: "",
    type: ""
  })

  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjMzA3ZjlkMTVlMzBhMTJlOTUzZDk2MWVlMTY2NjJhZSIsIm5iZiI6MTc2MTI4NTcxNi4xMzIsInN1YiI6IjY4ZmIxNjU0ZGIxNGMyNGY5YTVmZDQ2ZiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.fV9wriwJfyBXFKncFsdZF-ydjb8ohKK0m0I38CWvX4U'
  }
};

useEffect(()=>{
  fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results[0]))
  .catch(err => console.error(err));
},[])  //1156594(try this in route)
  return (
    <div className='player'>
      <img src= {back_arrow_icon}alt="icon" onClick={()=>{navigate('/')}}  />
      <iframe width='90%'height='90%' src={`https://www.youtube.com/embed/${apiData.key}`}
      // key is the embed code of the video 
      title='Trailer' frameBorder='0' allowFullScreen></iframe>
      <div className="player-info">
        <p>{apiData.published_at.slice(0,10)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
      </div>
    </div>
  )
}

export default Player
