import { useCollection } from "react-firebase-hooks/firestore";
import { collection } from "firebase/firestore";
import {  db } from "../../firebase/Config";

export default function ButtonSection({user , id, deleteBTN}) {
  const [value, loading, error] = useCollection(collection(db, user.uid));

  if (loading) {
        return (
          <div>
            <p>Initialising User...</p>
          </div>
        );
      }
      if (error) {
        return (
          <div>
            <p>Error: {error.message}</p>
          </div>
        );
      }
    if(value){
  return (
    <section className='center mtt'>
          
          <div>
            <button className='delete' onClick={() => {
              deleteBTN();

            }
            }>Delete</button>
          </div>
        </section>
  )}
}
