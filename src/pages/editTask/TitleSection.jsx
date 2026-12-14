import {  db } from "../../firebase/Config";
import { useDocument } from "react-firebase-hooks/firestore";
import { doc } from "firebase/firestore";
import { useRef } from "react";

export default function TitleSection({user , id ,titleInput}) {
  const [value, loading, error] = useDocument(doc(db, user.uid, id));
  const inputElement = useRef(null);
  if(value){
    return (
    <section className='title center'>
          <h1>
            <input ref={inputElement}
            style={{textDecoration: value.data().completed ? 'line-through red' : null}}
            defaultValue={value.data().titleTask}
            className='title-input center' type="text" placeholder='Task Title' 
            onChange={ (eo) => {
              titleInput(eo);

            }
            }/>
            <i className='fas fa-edit' onClick={() => {
              inputElement.current.focus();
            }
            }></i>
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
