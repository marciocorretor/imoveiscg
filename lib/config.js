export const NOME='Marcio Flores', CRECI='15639', FONE='(67) 99130-4464', WA='5567991304464';
export const REDES=[
 ['Instagram','https://www.instagram.com/marcioflores.corretor'],
 ['TikTok','https://www.tiktok.com/@marcioflores.corretor'],
 ['YouTube','https://youtube.com/@marcioflores.corretor'],
 ['Facebook','https://www.facebook.com/share/1BuaTDLbq3/']];
export const zap=(n,url)=>`https://wa.me/${WA}?text=${encodeURIComponent(`Olá, Marcio! Tenho interesse no ${n}${url?': '+url:''}`)}`;
export const SITE=process.env.SITE_URL||'https://marcioflorescorretor.com.br';
