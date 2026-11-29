import {headers} from 'next/headers';
export async function siteUrl(){
  const h=await headers();
  const host=h.get('x-forwarded-host')||h.get('host')||process.env.VERCEL_PROJECT_PRODUCTION_URL||'localhost:3000';
  return (host.startsWith('localhost')?'http://':'https://')+host;
}
