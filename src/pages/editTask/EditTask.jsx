
import './EditTask.css';
import Footer from "../../component/Footer";
import Header from "../../component/Header";
import { Helmet } from 'react-helmet-async';
import { useAuthState } from "react-firebase-hooks/auth";
import TitleSection from './TitleSection';
import SubTaskSection from './SubTaskSection';
import ButtonSection from './ButtonSection';
import { auth } from "../../firebase/Config";
import { useParams } from "react-router";
 

export default function EditTask() {
    const [user, loading, error] = useAuthState(auth);
    let {stringId} = useParams();
  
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
        <TitleSection user={user} id={stringId} />
        {/* sub task */}
        <SubTaskSection user={user} id={stringId} />
        {/* buttons */}
        <ButtonSection user={user} id={stringId} />
      </div>
      </main>
      <Footer />
    </div>
  )
}

