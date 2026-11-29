import {enviarContato} from '@/app/contato/actions';
import {WA} from '@/lib/config';
export default function ContatoForm({origem,volta,imovelId='',imovelNome='',enviado,erro,vender}){
  if(enviado)return(<div id="contato" className="ok"><b>Contato recebido.</b> Retorno o mais breve possível. Se preferir, <a href={`https://wa.me/${WA}`} target="_blank" rel="noopener noreferrer" data-ev="whatsapp">chame no WhatsApp</a>.</div>);
  return(<form id="contato" action={enviarContato} className="cform">
    <input type="hidden" name="origem" value={origem}/><input type="hidden" name="volta" value={volta}/>
    <input type="hidden" name="imovelId" value={imovelId}/><input type="hidden" name="imovelNome" value={imovelNome}/>
    <div style={{position:'absolute',left:'-9999px'}} aria-hidden="true"><label>Não preencha<input name="site" tabIndex={-1} autoComplete="off"/></label></div>
    {erro&&<p className="err">Confira o nome, o telefone com DDD e a caixa de consentimento.</p>}
    <div><label htmlFor="c-nome">Seu nome</label><input id="c-nome" name="nome" required minLength={2} autoComplete="name"/></div>
    <div><label htmlFor="c-tel">Telefone com DDD</label><input id="c-tel" name="telefone" type="tel" required autoComplete="tel" inputMode="tel"/></div>
    <div><label htmlFor="c-mail">E-mail (opcional)</label><input id="c-mail" name="email" type="email" autoComplete="email"/></div>
    {vender&&<><div><label htmlFor="c-tipo">Tipo do imóvel</label><select id="c-tipo" name="tipo"><option>Casa</option><option>Apartamento</option><option>Terreno</option><option>Sala comercial</option><option>Outro</option></select></div>
    <div><label htmlFor="c-local">Bairro e cidade</label><input id="c-local" name="local"/></div>
    <div><label htmlFor="c-valor">Valor que você pretende (opcional)</label><input id="c-valor" name="valor"/></div></>}
    <div><label htmlFor="c-msg">Mensagem (opcional)</label><textarea id="c-msg" name="mensagem" rows={3}/></div>
    <label className="chk"><input type="checkbox" name="consent" required/> Concordo com o uso dos meus dados para retorno do contato, conforme a <a href="/politica-de-privacidade">Política de privacidade</a>.</label>
    <button className="btn" type="submit">Enviar</button>
  </form>);
}
