import { Link } from "react-router";
import { useCollection } from "react-firebase-hooks/firestore";
import { collection } from "firebase/firestore";
import {  db } from "../../firebase/Config";
import Moment from "react-moment";


export default function AllTaskSection({user}) {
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
    if (value) {
      console.log(value.docs.length)
  return (
  <section className="flex all-tasks">
    {value.docs.map((item) => {
      return (
        <article className="one-task" key={item.id}>
          <Link to={`/edit-task/${item.data().id}`}>
            <h2>{item.data().titleTask}</h2>
            <ul>
              {item.data().details.map((
// @ts-ignore
              detail, index) =>{
                if(index<2){
                  return(
                <li key={index}>{detail}</li>
              )}else{
                return false;
              }
                
              } )}
            </ul>
            <p className="time"><Moment
                  className="date"
                  fromNow
                  date={item.data().id}
                /></p>
          </Link>
        </article>
      );
    })}
  </section>

  )
  }
}