import axios from "axios";
import { useEffect, useState } from "react";
import RepetitionNew from "../RepetitionNew/RepetitionNew.jsx";
import RepetitionRemove from "../RepetitionRemove/RepetitionRemove.jsx";

const url = import.meta.env.VITE_APP_SUPABASE_API_URL + '/repetition?exercise_id=eq.2';
const fetchRepetitions = async () => (await axios.get(url, {
  headers: {
    apiKey: import.meta.env.VITE_APP_SUPABASE_API_KEY,
    'Accept-Profile': 'iron'
  }
})).data ?? [];

function Repetitions() {
  const [repetitions, setRepetitions] = useState([]);
  const loadRepetitions = () => {
    fetchRepetitions().then(data => {
      return data;
    }).then(data => setRepetitions(data));
  };
  useEffect(() => {
    loadRepetitions();
  }, []);
  return (
    <>
      {repetitions.length > 0 && repetitions.map((repetition, i) => (
        <div key={i} className="col-span-3 grid grid-cols-3 gap-2">
          <div><RepetitionRemove timestamp={repetition.created_at} loadRepetitions={loadRepetitions}/></div>
          <div className="text-center">{repetition.sets}</div>
          <div className="text-center">{repetition.repetitions}</div>
        </div>
      ))}
      <RepetitionNew exerciseId={2} loadRepetitions={loadRepetitions}/>
    </>
  );
}

export default Repetitions;
