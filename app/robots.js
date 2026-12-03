import {SITE} from '@/lib/config';
export default function robots(){
  const base=SITE;
  return{rules:{userAgent:'*',allow:'/',disallow:'/painel'},sitemap:`${base}/sitemap.xml`};
}
