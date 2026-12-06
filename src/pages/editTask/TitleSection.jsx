import {  db } from "../../firebase/Config";
import { useDocument } from "react-firebase-hooks/firestore";
import { doc } from "firebase/firestore";

export default function TitleSection({user , id ,titleInput}) {
  const [value, loading, error] = useDocument(doc(db, user.uid, id));

  if(value){
    return (
    <section className='title center'>
          <h1>
            <input defaultValue={value.data().titleTask}
            className='title-input center' type="text" placeholder='Task Title' 
            onChange={ (eo) => {
              titleInput(eo);

            }
            }/>
            <i className='fas fa-edit'></i>
          </h1>
        </section>
  )
  }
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
  
}
