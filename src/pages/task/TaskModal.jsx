import ReactLoading from "react-loading";
import Modal from "shared/Modal";


export default function TaskModal({closeModal, addSubTask, titleInput, detailsInput, submitBTN,
  subTask, title, array, showLoading }) {
  return (
    <Modal closeModal={closeModal}>
                    <div className="task-modal">
                      <input
                        onChange={(e) => {
                          
                          titleInput(e);
                        }}
                        required
                        type="text"
                        placeholder="Task Name"
                        value={title}
                      />
                      <div className="sub-task">
                        <input
                          onChange={(e) => {
                            detailsInput(e);
                          }}
                          required
                          type="text"
                          placeholder="Sub Task"
                          value={subTask}
                        />
                        <button
                          onClick={(e) => {
                            
                            addSubTask(e);
                          }}
                        >
                          add
                        </button>
                      </div>
                      {array.map((item) => (
                        <li key={item}>{item}</li>
                      ))}

                      <button
                        onClick={(e) => {
                          submitBTN(e);
                        }}
                      >
                      {showLoading ? <ReactLoading type={"spin"} color={"white"} height={20} width={20}/> : "Submit"}
                        
                      </button>
                    </div>
                  </Modal>
  )
}
