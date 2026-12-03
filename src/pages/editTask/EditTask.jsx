// @ts-ignore
import './EditTask.css';
import Footer from "../../component/Footer";
import Header from "../../component/Header";
import { Helmet } from 'react-helmet-async';
import { useAuthState } from "react-firebase-hooks/auth";
import TitleSection from './TitleSection';
import SubTaskSection from './SubTaskSection';
import ButtonSection from './ButtonSection';
import { auth } from 'firebase/Config';


export default function EditTask({user}) {
    const [user, loading, error] = useAuthState(auth);
  
  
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
        <TitleSection user={user} />
        {/* sub task */}
        <SubTaskSection user={user} />
        {/* buttons */}
        <ButtonSection user={user} />
      </div>
      </main>
      <Footer />
    </div>
  )
}

