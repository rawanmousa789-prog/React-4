import { useCollection } from "react-firebase-hooks/firestore";
import { collection } from "firebase/firestore";
import {  db } from "../../firebase/Config";

export default function SubTaskSection({user , stringId}) {
  const [value, loading, error] = useCollection(collection(db, user.uid));
  return (
    <section className='sub-task mtt'>
              <div className='parent-time'>
                <p className='time'>Created : 10 days ago</p>
                <div>
                  <input id='checkbox' type='checkbox'/>
                  <label htmlFor='checkbox'>Completed</label>
                </div>
              </div>
              <ul>
                <li className='card-task flex'>
                  <p>Sub Task 1</p>
                  <i className='fas fa-trash'></i>
                </li>
                <li className='card-task flex'>
                  <p>Sub Task 2</p>
                  <i className='fas fa-trash'></i>
                </li>
    
              </ul>
            </section>
  )
}
