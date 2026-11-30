
export default function Modal({closeModal , children}) {
  return (
    <div className="parent-modal">
          <form className={`modal`}>
            <div className="close-btn" onClick={() => 
              closeModal()
              }
              >
              X
            </div>
            {children}
            
          </form>
        </div>
  )
}
