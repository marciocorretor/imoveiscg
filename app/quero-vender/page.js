import ContatoForm from '@/components/ContatoForm';
export const metadata={title:'Quero vender meu imóvel',description:'Venda seu imóvel em Campo Grande - MS com atendimento direto do corretor Marcio Flores, CRECI 15639.'};
export default async function Page({searchParams}){
  const q=await searchParams;
  return(<main className="in pad prose">
    <h1>Quero vender meu imóvel</h1>
    <p>Quer vender sua casa, apartamento ou terreno em Campo Grande? Deixe seus dados e eu entro em contato para conversar sobre o imóvel, a avaliação e a divulgação.</p>
    <ul><li>Atendimento direto do corretor, do anúncio à entrega das chaves.</li><li>Divulgação do imóvel neste site e nas redes sociais.</li><li>Acompanhamento das visitas e da negociação.</li></ul>
    <ContatoForm origem="vender" volta="/quero-vender" vender enviado={q.enviado} erro={q.erro}/>
  </main>);
}
