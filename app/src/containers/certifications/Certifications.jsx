import React from 'react';
import './Certifications.css';
import {useLanguage} from '../../i18n.jsx';
import CertificationCard from '../../components/certificationCard/CertificationCard.jsx';
import LocalIcon from '../../components/LocalIcon.jsx';

export default function Certifications({theme}) {
  const {t, portfolio} = useLanguage();
  const certificates = portfolio.certifications.certifications;
  const upcoming = portfolio.upcomingCertifications;
  return <section className="main" id="certs" aria-labelledby="certs-heading">
    <h1 id="certs-heading" className="certs-header" style={{color: theme.text}}>{t('Certificações e Badges')}</h1>
    {certificates.length > 0 && <div className="certs-body-div">
      {certificates.map(cert => <CertificationCard key={cert.title} certificate={cert} theme={theme}/>)}
    </div>}
    <div className="certs-upcoming">
      <h2 className="certs-upcoming-title">{upcoming.title}</h2>
      <p className="certs-upcoming-text">{upcoming.description}</p>
      <ul className="certs-upcoming-grid">
        {upcoming.list.map(cert => <li key={cert.name} className="certs-upcoming-card">
          <div className="certs-upcoming-top">
            <span className="certs-upcoming-icon"><LocalIcon name={cert.icon} label={cert.issuer}/></span>
            <span className="certs-upcoming-code">{cert.code}</span>
          </div>
          <h3 className="certs-upcoming-name">{cert.name}</h3>
          <p className="certs-upcoming-issuer">{cert.issuer}</p>
          <span className="certs-upcoming-status"><span className="certs-upcoming-dot" aria-hidden="true"/>{t('Em preparação')}</span>
        </li>)}
      </ul>
    </div>
  </section>;
}
