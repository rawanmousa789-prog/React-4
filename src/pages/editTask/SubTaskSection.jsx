import { useDocument } from "react-firebase-hooks/firestore";
import { db } from "../../firebase/Config";
import Moment from "react-moment";
import { useState } from "react";
import { arrayUnion, doc, updateDoc } from "firebase/firestore";

export default function SubTaskSection({
  user,
  id,
  completedCheckbox,
  trashIcon,
}) {
  const [value, loading, error] = useDocument(doc(db, user.uid, id));
  const [showAddTask, setShowAddTask] = useState(false);
  const [subTask, setSubTask] = useState("");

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
    return (
      <section className="sub-task mtt">
        <div className="parent-time">
          <p className="time">
            Created : <Moment className="date" fromNow date={value.data().id} />
          </p>
          <div>
            <input
              checked={value.data().completed}
              id="checkbox"
              type="checkbox"
              onChange={(e) => {
                completedCheckbox(e);
              }}
            />
            <label htmlFor="checkbox">Completed</label>
          </div>
        </div>
        <ul>
          {value.data().details.map((item,index) => {
            return (
              <li key={index} className="card-task flex">
                <p>{item}</p>
                <i
                  className="fas fa-trash"
                  onClick={() => {
                    trashIcon(item);
                  }}
                ></i>
              </li>
            );
          })}
        </ul>
        {showAddTask && (
          <form style={{ flexDirection: "row" }} className="add-new-task">
            <input
              className="add-task"
              type="text"
              value={subTask}
              placeholder="Add Sub Task"
              onChange={(e) => {
                setSubTask(e.target.value);
              }}
            />
            <button
              className="add"
              onClick={async (e) => {
                if(subTask.trim() === "")return;
                e.preventDefault();
                await updateDoc(doc(db, user.uid, id), {
                  details: arrayUnion(subTask),
                });
                setSubTask("");
                setShowAddTask(false);
              }}
            >
              Add
            </button>
            <button
              className="cancel"
              onClick={(e) => {
                e.preventDefault();
                setShowAddTask(false);
              }}
            >
              Cancel
            </button>
          </form>
        )}
        <div>
          <button
            className=" add-sub-task"
            onClick={() => {
              setShowAddTask(true);
            }}
          >
            Add Sub Task
            <i className="fas fa-plus"></i>
          </button>
        </div>
      </section>
    );
  }
}
