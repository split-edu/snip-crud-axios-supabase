import { useState } from "react";
import axios from "axios";

const url = import.meta.env.VITE_APP_SUPABASE_API_URL + '/repetition';
const saveRepetition = async (exercise_id, sets, repetitions) => (await axios.post(url,
  {
    exercise_id,
    sets,
    repetitions,
    created_at: Date.now()
  },
  {
    headers: {
      apiKey: import.meta.env.VITE_APP_SUPABASE_API_KEY,
      'Content-Profile': 'iron'
    }
  })).data ?? [];

function RepetitionNew({exerciseId, loadRepetitions}) {
  const [drafts, setDrafts] = useState([]);
  const addDraft = () => setDrafts(previous => [...previous, {
    sets: 0,
    repetitions: 0
  }]);
  const save = (i) => {
    const {sets, repetitions} = drafts[i];
    saveRepetition(exerciseId, sets, repetitions).then(() => {
      setDrafts(drafts => drafts.filter((draft, j) => j !== i));
    }).then(() => loadRepetitions());
  };
  const updateReps = i => (event) => {
    setDrafts(drafts => drafts.map((draft, j) => (j !== i) ? draft : ({
      ...draft,
      repetitions: event.target.value
    })))
  };
  const updateSets = i => (event) => {
    setDrafts(drafts => drafts.map((draft, j) => (j !== i) ? draft : ({
      ...draft,
      sets: event.target.value
    })))
  };
  return (
    <>
      {drafts && drafts.map((draft, i) =>
        <div className="col-span-3 grid grid-cols-3 gap-2" key={i}>
          <button className="cursor-pointer" onClick={() => save(i)}>Save</button>
          <input onChange={updateSets(i)} className="border border-orange-600" name="sets" id="sets"
                 step={1}
                 type="number" value={draft.sets}/>
          <input onChange={updateReps(i)} className="border border-orange-600"
                 value={draft.repetitions} name="sets" id="reps" step={1} type="number"/>
        </div>
      )}
      <div className="col-span-3 flex justify-center">
        <button className="cursor-pointer" onClick={addDraft}>Add</button>
      </div>
    </>
  );
}

export default RepetitionNew;
