import { useCollection } from "react-firebase-hooks/firestore";
import { collection } from "firebase/firestore";
import {  db } from "../../firebase/Config";

export default function ButtonSection({user , stringId}) {
  const [value, loading, error] = useCollection(collection(db, user.uid));
  return (
    <section className='center mtt'>
          <button className='add-sub-task'>Add Sub Task
            <i className='fas fa-plus'></i>
          </button>
          <div>
            <button className='delete'>Delete</button>
          </div>
        </section>
  )
}
