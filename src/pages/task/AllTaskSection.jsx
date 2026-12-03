import { Link } from "react-router";
import { useCollection } from "react-firebase-hooks/firestore";
import { collection } from "firebase/firestore";
import {  db } from "../../firebase/Config";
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
          <Link to={`/edit-task/${item.id}`}>
            <h2>{item.data().titleTask}</h2>
            <ul>
              {item.data().details.map((detail, index) => (
                <li key={index}>{detail}</li>
              ))}
            </ul>
            <p className="time">{item.data().time}</p>
          </Link>
        </article>
      );
    })}
  </section>

  )
  }
}