import { Link } from "react-router";
import { useCollection } from "react-firebase-hooks/firestore";
import { collection, limit, orderBy, query, where } from "firebase/firestore";
import { db } from "../../firebase/Config";
import Moment from "react-moment";
import { useState } from "react";

export default function AllTaskSection({ user }) {
  const allTasksQuery = query(collection(db, user.uid), orderBy("id"));
  const completedTasksQuery = query(collection(db, user.uid), where("completed", "==", true));
  const uncompletedTasksQuery = query(collection(db, user.uid),where("completed", "==", false));
  const [data , setData] = useState(allTasksQuery);
  const [value, loading, error] = useCollection(data);
  const [fullOpacity , setFullOpacity] = useState(false);
  const [selectValue , setSelectValue] = useState("all");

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
    console.log(value.docs.length);
    // function setShowModal() {
    //   throw new Error("Function not implemented.");
    // }

    return (
      <div>
        <section className="btns flex">
          <select value={selectValue} onChange={(e) => {
            setSelectValue(e.target.value);
            if(e.target.value === "all"){
              setFullOpacity(false);
              setData(allTasksQuery);
            }else if(e.target.value === "completed"){
              setData(completedTasksQuery);
            }else if(e.target.value === "uncompleted"){
              setData(uncompletedTasksQuery);
            }
          }
          } id="options">
            <option value="all">All Tasks</option>
            <option value="completed">Completed</option>
            <option value="uncompleted">Not Completed</option>
          </select>
          {selectValue === "all" && (
            <div style={{display: "flex", gap: "0.7rem"}}>
              <button style={{opacity: fullOpacity? 1 : 0.5}}
              onClick={() => {
                setFullOpacity(true);
                setData(query(collection(db, user.uid), orderBy("id", "desc")));
              }
            }>Newest First</button>
            <button style={{opacity: fullOpacity? 0.5 : 1}}
            onClick={() => {
              setFullOpacity(false);
              setData(query(collection(db, user.uid), orderBy("id", "asc")));
            }
            }>Oldest First</button>
          </div>)}
        </section>
        <section className="flex all-tasks">
          {value.docs.length === 0 && (
            <p>Congratulations! you have completed all tasks.</p>
          )}
          {value.docs.map((item) => {
            return (
              <article className="one-task" key={item.id}>
                <Link className="task-link" to={`/edit-task/${item.data().id}`}>
                  <h2>{item.data().titleTask}</h2>
                  <ul>
                    {item.data().details.map((detail, index) => {
                      if (index < 2) {
                        return <li key={index}>{detail}</li>;
                      } else {
                        return false;
                      }
                    })}
                  </ul>
                  <p className="time">
                    <Moment className="date" fromNow date={item.data().id} />
                  </p>
                </Link>
              </article>
            );
          })}
        </section>
      </div>
    );
  }
}
