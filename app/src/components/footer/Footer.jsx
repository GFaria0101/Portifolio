import {useLanguage} from '../../i18n.jsx';
import React from "react";
import "./Footer.css";
import { greeting } from "../../portfolio.jsx";

export default function Footer(props) {
  const {t}=useLanguage();
  return (
    <div className="footer-div">
        <p className="footer-text" style={{ color: props.theme.text }}>
          {greeting.sub} · {t('Portfólio profissional')}
        </p>
    </div>
  );
}
