import './EditTask.css';
import Footer from "../../component/Footer";
import Header from "../../component/Header";
import { Helmet } from 'react-helmet-async';
import { useAuthState } from "react-firebase-hooks/auth";
import TitleSection from './TitleSection';
import SubTaskSection from './SubTaskSection';
import ButtonSection from './ButtonSection';
import { auth, db } from "../../firebase/Config";
import { useParams } from "react-router";
import { doc, updateDoc ,arrayRemove} from "firebase/firestore";

export default function EditTask() {
    const [user, loading, error] = useAuthState(auth);
    let {stringId} = useParams();
    // title section methods
    const titleInput = async (eo) => {
      await updateDoc(doc(db, user.uid, stringId), {
titleTask: eo.target.value,
});
    }
    // sub task section methods
    const completedCheckbox = async(e) => {
      if(e.target.checked){
      await updateDoc(doc(db, user.uid, stringId), {
completed: true,
})}else{
  await updateDoc(doc(db, user.uid, stringId), {
completed: false,
})
    }
  }
    const trashIcon = async(item) => {
      await updateDoc(doc(db, user.uid, stringId), {
details: arrayRemove(item),
});

    }
    // button section methods
    const deleteBTN = (e) => {
      e.preventDefault();
    }
    const addMoreBTN = (e) => {
      e.preventDefault();
    }
    
  
  if (loading) {
      return (
        <div>
          <Header />
          <p>Initialising User...</p>
          <Footer />
        </div>
      );
    }
    if (error) {
      return (
        <div>
          <Header />
          <p>Error: {error.message}</p>
          <Footer />
        </div>
      );
    }
  return (
    <div>
      <Helmet>
        <title>Edit Task</title>
        <meta
          name="description"
          content="Edit Task"
        />
      </Helmet>
      <Header />
      <main>
      <div className='edit-task'>
        
        {/* title */}
        <TitleSection user={user} id={stringId} titleInput={titleInput} />
        {/* sub task */}
        <SubTaskSection user={user} id={stringId} completedCheckbox={completedCheckbox} trashIcon={trashIcon} />
        {/* buttons */}
        <ButtonSection user={user} id={stringId} />
      </div>
      </main>
      <Footer />
    </div>
  )
}

