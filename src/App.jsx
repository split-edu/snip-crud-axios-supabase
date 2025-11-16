import './App.css'
import axios from "axios";
import { useEffect, useState } from "react";
import Repetitions from "./Repetitions/Repetitions.jsx";

const url = import.meta.env.VITE_APP_SUPABASE_API_URL + '/exercise?id=eq.2';
const fetchExercises = async () => (await axios.get(url, {
  headers: {
    apiKey: import.meta.env.VITE_APP_SUPABASE_API_KEY,
    'Accept-Profile': 'iron'
  }
})).data;

function App() {
  const [exercises, setExercises] = useState([]);
  useEffect(() => {
    fetchExercises().then(data => {
      return data;
    }).then(data => setExercises(data))
  }, []);
  return (
    <>
      {exercises.length > 0 && exercises.map((exercise, i) => (
        <div key={i}>
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-orange-600 text-white text-center">{exercise.name}</div>
            <div className="bg-orange-600 text-white text-center">target sets: {exercise.sets}</div>
            <div className="bg-orange-600 text-white text-center">target reps: {exercise.reps}</div>
            <Repetitions/>
          </div>
        </div>
      ))}
    </>
  )
}

export default App
