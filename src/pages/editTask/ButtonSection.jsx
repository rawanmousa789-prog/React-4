import { useCollection } from "react-firebase-hooks/firestore";
import { collection } from "firebase/firestore";
import {  db } from "../../firebase/Config";

export default function ButtonSection({user , id}) {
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
          <button className='add-sub-task'>Add Sub Task
            <i className='fas fa-plus'></i>
          </button>
          <div>
            <button className='delete'>Delete</button>
          </div>
        </section>
  )}
}
