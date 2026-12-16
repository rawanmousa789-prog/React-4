import './Footer.css';
import { useTranslation } from 'react-i18next';
export default function Footer() {
  const [ i18n] = useTranslation();
  return (
    <div>
      <footer>
        {i18n.language === 'en' && <p>React Course - Level 4 <span>🧡</span></p>}
        {i18n.language === 'ar' && <p dir="rtl">كورس الرياكت - المستوى 4 <span>🧡</span></p>}
        {i18n.language === 'fr' && <p>Cours React - Niveau 4 <span>🧡</span></p>}
        
      </footer>
    </div>
  )
}
