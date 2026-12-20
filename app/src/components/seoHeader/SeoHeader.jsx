import {useEffect} from "react";
import {useLanguage} from '../../i18n.jsx';

// The share tags live in index.html; only the title and description follow the selected language.
export default function SeoHeader() {
  const {portfolio} = useLanguage();
  const {seo} = portfolio;
  useEffect(() => {
    document.title = seo.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', seo.description);
  }, [seo.title, seo.description]);
  return null;
}
