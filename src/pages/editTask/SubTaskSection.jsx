import { useDocument } from "react-firebase-hooks/firestore";
import { doc } from "firebase/firestore";
import {  db } from "../../firebase/Config";
import Moment from "react-moment";

export default function SubTaskSection({user , id}) {
  const [value, loading, error] = useDocument(doc(db, user.uid, id));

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
    <section className='sub-task mtt'>
              <div className='parent-time'>
                <p className='time'>Created : <Moment className="date" fromNow date={value.data().id} /></p>
                <div>
                  <input id='checkbox' type='checkbox'/>
                  <label htmlFor='checkbox'>Completed</label>
                </div>
              </div>
              <ul>
                {value.data().details.map((item) => {
                  return(
                    <li className='card-task flex' key={item.id}>
                      <p>{item}</p>
                      <i className='fas fa-trash'></i>
                    </li>   
                  )
                }
                )}
              </ul>
            </section>
  )}
}
