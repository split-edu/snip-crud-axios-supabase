import axios from "axios";

const url = import.meta.env.VITE_APP_SUPABASE_API_URL + '/repetition';
const deleteRepetition = async (created_at) => (await axios.delete(url + '?created_at=eq.' + created_at,
  {
    headers: {
      apiKey: import.meta.env.VITE_APP_SUPABASE_API_KEY,
      'Content-Profile': 'iron'
    }
  })).data ?? [];

function RepetitionRemove({timestamp, loadRepetitions}) {
  const performDelete = () => {
    deleteRepetition(timestamp).then(() => loadRepetitions());
  };
  return (
    <button className="cursor-pointer p-1 bg-red-400 w-full" onClick={performDelete}>Delete</button>
  );
}

export default RepetitionRemove;
