import React from 'react';
import {Link} from 'react-router-dom';
import {useLanguage} from '../../i18n.jsx';
import LanguageSelect from '../../components/header/LanguageSelect.jsx';
import ThemeToggle from '../../components/header/ThemeToggle.jsx';
import SeoHeader from '../../components/seoHeader/SeoHeader.jsx';
import './CV.css';
export default function CV(){
 const {t,portfolio}=useLanguage();
 return <article className="public-cv"><SeoHeader/><nav className="cv-tools"><Link to="/home">← {t('Voltar ao portfólio')}</Link><LanguageSelect/><ThemeToggle/><button type="button" className="cv-print" onClick={()=>window.print()}>{t('Imprimir / guardar em PDF')}</button></nav>
 <h1>Gabriel Faria da Silva</h1><p>{t('Suporte Aplicacional e de Produção')} · {t('Sistemas, Cloud e Integrações')}</p>
 <div className="cv-profiles"><a href="https://www.linkedin.com/in/gabrielfaria0101/" target="_blank" rel="noopener noreferrer">LinkedIn</a><a href="https://github.com/GFaria0101" target="_blank" rel="noopener noreferrer">GitHub</a></div>
 <h2>{t('Perfil profissional')}</h2>{['Na TML, investigo falhas nas integrações do sistema de bilhética navegante. Cruzo dados de transações com logs e respostas de APIs para identificar o serviço afetado e orientar a investigação com as equipas de desenvolvimento e DevOps.','Tenho experiência em administração de sistemas Windows e Linux, bases de dados SQL e NoSQL, cloud (Azure e AWS) e aplicações em contentores com Docker, Kubernetes e OpenShift. Trabalho com scripts em PowerShell, Bash e Python, infraestrutura como código com Terraform e pipelines de integração e entrega contínuas (CI/CD) com Git e Jenkins.','Na SIC, administrei serviços Microsoft e dispositivos empresariais. A minha experiência inclui também monitorização com Grafana, Dynatrace e Zabbix, desenvolvimento web e coordenação de equipas técnicas de campo.'].map(text=><p key={text}>{t(text)}</p>)}
 <h2>{t('Competências')}</h2>{portfolio.skills.data.map(skill=><section key={skill.title}><h3>{skill.title}</h3><p className="cv-technologies">{skill.softwareSkills.map(tool=>tool.skillName).join(" · ")}</p><ul>{skill.skills.map(line=><li key={line}>{line.replace(/^⚡ /,'')}</li>)}</ul></section>)}
 <h2>{t('Experiência profissional')}</h2>{portfolio.resumeleft.left[0].data.map(job=><section key={job.title}><h3>{job.title}{job.subtitle?' · '+job.subtitle:''}</h3><p>{job.date}</p>{job.content.map(line=><p key={line}>{line}</p>)}</section>)}
 {portfolio.resumeright.right.map(group=><React.Fragment key={group.title.join(' ')}><h2>{group.title}</h2>{group.data.map(entry=><section key={entry.title}><h3>{entry.title}</h3>{entry.subtitle&&<p>{entry.subtitle}{entry.date?' · '+entry.date:''}</p>}{!entry.subtitle&&entry.date&&<p>{entry.date}</p>}{entry.content.map(line=><p key={line}>{line}</p>)}</section>)}</React.Fragment>)}
 <h2>{t('Idiomas')}</h2><p>{portfolio.idioms.map(item=>`${item.name}: ${item.level}`).join(' · ')}</p></article>;
}
