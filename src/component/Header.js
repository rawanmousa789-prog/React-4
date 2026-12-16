import { Link, NavLink } from "react-router";
import "./Header.css";
import { FaMoon } from "react-icons/fa6";
import { IoSunnyOutline } from "react-icons/io5";
import "../theme.css";
import { useContext } from "react";
import Data from "../context/Data";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase/Config";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router";
import { useTranslation } from 'react-i18next';

export default function Header() {
  const [t , i18n] = useTranslation();
  let navigate = useNavigate();
  const [user, loading, error] = useAuthState(auth);
  const { theme, changeTheme } = useContext(Data);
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
  return (
    <div>
      <header className="header">
        <h1>
          <Link to="/">Web Dev Roadmap</Link>
        </h1>
        <button
          className="theme"
          onClick={() => changeTheme(theme === "light" ? "dark" : "light")}
        >
        
          {theme === "light" ? <FaMoon /> : <IoSunnyOutline />}
        </button>

        <ul className="flex">
          {!user && (
            <li className="main-list">
              <NavLink className="main-link" to="/SginIn">
                {t('signin')}
              </NavLink>
            </li>
          )}

          {!user && (
            <li className="main-list">
              <NavLink className="main-link" to="/SginUp">
                {t('signup')}
              </NavLink>
            </li>
          )}
          {user && (
            <li className="main-list">
              <NavLink className="main-link" to="/User">
                {t('profile')}
              </NavLink>
            </li>
          )}
          {user && (
            <li className="main-list">
              <NavLink className="main-link" to="/Framework">
                {t('framework')}
              </NavLink>
            </li>
          )}
          {user && (
            <li className="main-list">
              <NavLink className="main-link" to="/Tasks">
                {t('task')}
              </NavLink>
            </li>
          )}
          <li className="main-list lang">
            <p>{t('lang')}</p>
            <ul className="drop-menu">
            <li onClick={() => i18n.changeLanguage('en')}
            >English{i18n.language==="en" && <i className="fa-solid fa-check"></i>}</li>
              <li onClick={() => i18n.changeLanguage('ar')} dir="rtl">العربية 
                {i18n.language==="ar" && <i className="fa-solid fa-check"></i>}</li>
              <li onClick={() => i18n.changeLanguage('fr')}>French 
                {i18n.language==="fr" && <i className="fa-solid fa-check"></i>}</li>
            </ul>
          </li>

          {user && (
            <li
              onClick={() => {
                signOut(auth)
                  .then(() => {
                    console.log("success sgin out");
                    navigate("/SginIn");
                  })
                  .catch((error) => {
                    console.log("fuild sgin out");
                  });
              }}
              className="main-list"
            >
              <button className="main-link signOut" to="/SginIn">
                {t('signout')}
              </button>
            </li>
          )}
        </ul>
      </header>
    </div>
  );
}
