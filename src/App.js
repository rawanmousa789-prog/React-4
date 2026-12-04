import Home from './pages/Home';
import User from './pages/User';
import Framework from './pages/Framework';
import Tasks from './pages/task/Tasks';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import {useContext } from "react";
import Data from "./context/Data";
import SginIn from './pages/SginIn';
import SginUp from './pages/SginUp';
import Error404 from './pages/Error404';
import EditTask from './pages/editTask/EditTask.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    errorElement: <Error404 />,
  },
  {
    path: "/User",
    element: <User />,
  },
  {
    path: "/Framework",
    element: <Framework />,
  },
  {
    path: "/Tasks",
    element: <Tasks />,
  },
  {
    path: "/SginIn",
    element: <SginIn />,
  },
  {
    path: "/SginUp",
    element: <SginUp />,
  },
  {
    path: "/edit-task/:stringId",
    element: <EditTask/>,
  },
  {
    path: "*",
    element: <Error404 />,
  },
]);

function App() {
  const {theme} = useContext(Data);

  return (
    <div className={ `${theme}`}>
      <RouterProvider router={router} />
    </div>
    
    
  );
}

export default App;
