import "./Modal.css";
import { Helmet } from 'react-helmet-async';

export default function Modal({closeModal , children}) {
  return (
    <div className="parent-modal">
      <Helmet>
        <title>Modal page</title>
        <meta
      name="description"
      content="Modal"
    />
      </Helmet>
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
