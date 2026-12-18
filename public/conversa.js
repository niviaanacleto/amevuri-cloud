const boxAI=$('#aiChoice'), modeText=$('#modeText'), msgField=$('#words'),btnSend=$('#compose button')
let currentQuiz,turns=[],controller,runId=0,availableAI=false,choice=null,waiting='',mode='local'
const namesToIndex=['Raiz','Flor','Luz','Pausa']
const direct=new URLSearchParams(location.search)
const enterprise=direct.has('empresa')
const targetProduct=direct.has('produto')?items[Number(direct.get('produto'))]:undefined
const safePrivate=/\bsk-[\w-]{8,}|\S+@\S+\.\S+|(?:\d[ .()-]*){10,}/i
function statusAI(msg=''){
 modeText.textContent=msg||(mode==='api'?'OpenAI selecionada · envie uma mensagem':'Concierge virtual AMEVURI')
 $('#aiInfo').textContent=mode==='api'?'A mensagem e o contexto recente serão enviados à OpenAI ao conversar. Não informe dados pessoais.':'O atendimento usa seu perfil e o catálogo neste dispositivo.'
}
function setBusy(on){
 btnSend.disabled=on
 suggestions.querySelectorAll('button').forEach(b=>b.disabled=on)
 boxAI.disabled=on
 $('#guided').disabled=on
 $('#proposal').disabled=on
 logBox.setAttribute('aria-busy',String(on))
}
function contextualize(x){
 const p=Olfato.describe(x)
 const fav=namesToIndex.indexOf(p.sugestao)
 profile={...fresh(),b:0,room:[0,1,3,2,7][x.r],intensity:x.it,mood:[2,3,0,1][x.m],format:[3,2,1,5,4][x.rit],fire:x.rit<=1?1:0,avoid:x.no.map(i=>[2,1,3,0,4,6,7,5][i])}
 if(fav>=0)profile.fav=fav
 return p
}
function startTalk(clear=false){
 if(clear||!logBox.children.length){
  runId++;controller?.abort();setBusy(false);turns=[];waiting='';choice=null;profile=fresh();pending=undefined;selected=0;msgField.value=''
  currentQuiz=clear?null:Olfato.decode(direct.get('perfil'))
  logBox.replaceChildren();$('#brief').textContent='';$('#proposal').hidden=true
  $('#backquiz').href='/encontre-seu-aroma'+(currentQuiz?'?perfil='+Olfato.encode(currentQuiz):'')
  $('#backquiz').textContent=currentQuiz?'Rever meu resultado':'Encontre seu aroma'
  if(currentQuiz){
   const p=contextualize(currentQuiz)
   choice=profile.fav??null
   writeLine(choice==null?'O seu perfil exclui as quatro coleções. Podemos rever as notas a evitar sem mudar o restante das suas escolhas.':'Você escolheu '+p.sensacao.toLowerCase()+' e uma presença '+p.intensidade.toLowerCase()+'. Minha sugestão foi '+p.sugestao+' '+Olfato.room[currentQuiz.r][1]+'. Quer entender a escolha ou comparar formatos?')
   $('#brief').textContent=describe(profile)
   chips(choice==null?['Rever notas a evitar','Sem restrições']:['Por que essa coleção?','Outra opção','Quanto custa?'])
  }else if(!clear&&enterprise){
   profile.b=1
   if(targetProduct){profile.fav=targetProduct.s;profile.format=targetProduct.f+1}
   writeLine('Vamos pensar no presente da sua empresa'+(targetProduct?' com '+targetProduct.name+' da coleção '+targetProduct.aroma:'')+'. Os valores personalizados são a combinar. Quantas pessoas vão receber?')
   waiting='qty';chips(['25 pessoas','50 pessoas','100 pessoas'])
  }else{
   writeLine('Que sensação você quer encontrar ao abrir a porta? Posso ajudar a perfumar um ambiente ou escolher um presente.')
   chips(['Quarto tranquilo, sem chama','Comparar Luz e Pausa','Presentes para minha equipe'])
  }
  statusAI()
 }
 $('#studio').classList.remove('inProgress');panel.hidden=true;promptBox.hidden=false
 $('#sample').replaceChildren();logBox.scrollTop=logBox.scrollHeight
}
function linkInChat(label,href){
 const a=document.createElement('a');a.textContent=label;a.href=href;a.className='inChat';logBox.append(a);logBox.scrollTop=logBox.scrollHeight
}
function guidance(input){
 const t=norm(input),intent=classificar(t,1),m=classificar(t.replace(/(?:sem |evit\w* |nao gosto de |nada de )[^.,]{1,36}/g,' ')),d=profile
 let prevFav=d.fav,oldB=d.b
 const comp=/compar|entre .+ e |diferenc|qual dos dois|qual das duas/.test(t)
 const named=[/\braiz\b|cumaru/,/\bflor\b(?! de)|sakura/,/\bluz\b|limao siciliano/,/\bpausa\b|cha verde|green tea/].map((r,i)=>r.test(t)?i:-1).filter(i=>i>=0)
 const business=/empresa|corporativ|brinde|equipe|colaborador|funcionari|logotipo|logomarca|meus clientes/.test(t)
 const alt=/outr[ao] (opcao|aroma|colecao|alternativa)|mais uma|alternativa|outra sugestao/.test(t)
 let changes=understand(input,d,waiting||undefined)
 if(/sem (?:chama|velas?|fogo)/.test(t)&&!/flor|citrico|musk|menta|madeira|hortela|patchouli|baunilha|sandalo|doce/.test(t))d.fav=prevFav
 if(/uso pessoal|para mim/.test(t)&&!business)d.b=0
 if(/sem restric|nenhuma restric|liberar todas/.test(t))d.avoid=[]
 if(/(?:evit|sem |nao gosto|nada de|detesto).{0,28}sandalo/.test(t)&&!d.avoid.includes(7))d.avoid.push(7)
 if(business)d.b=1
 if(/sem (?:fogo|velas?|chama)|nao (?:quero|posso|pode).{0,18}(?:fogo|chama|vela)/.test(t))d.fire=1
 if(/na verdade.+para mim|agora .{0,6}para mim|uso pessoal|para minha casa/.test(t)&&oldB===1){d.b=0;delete d.who;delete d.event;delete d.qty;delete d.total;delete d.budget}
 if(/\b(vidro|luxe|square)\b/.test(t)&&(/home|spray|parfum/.test(t)||[2,7].includes(d.format)))d.format=7
 if(/\bpet\b/.test(t)&&!/animais|gato|cachorro/.test(t))d.format=2
 if(/150\s*ml/i.test(t))d.format=8
 if(/refil|refis/.test(t))d.format=/home|spray|parfum/.test(t)?10:9
 if(/(?:sem |nao (?:posso|quero|gosto de) )(usar )?(vela|chama|fogo)/.test(t)){d.fire=1;if(![2,3,7,8,9,10].includes(d.format))d.format=0}
 if(/continu[oa]|o dia todo|dia inteiro|durante o dia/.test(t)&&!d.format)d.format=3
 if(/borrif|pontual|quando quiser/.test(t)&&!d.format)d.format=2
 if(/sem (?:cheiro )?(?:muito )?(?:doce|adocicado)|nada (?:de )?(?:doce|adocicado)|nao gosto de doce/.test(t)&&!d.avoid.includes(0))d.avoid.push(0)
 const explicit=named.length===1&&!comp&&!/sem |evit|nao quero|nao gosto/.test(t.replace(/sem (chama|fogo|vela)/g,''))
 if(explicit)d.fav=named[0]
 else if(comp||named.length>1)d.fav=prevFav
 else if(!d.b&&!alt&&m.score>0.02&&m.gap>.25&&(!currentQuiz||m.score>.35||d.fav==null)&&!/(^| )sem (chama|velas?)$/.test(t.trim()))d.fav=namesToIndex.indexOf(m.name)
 if(/por que essa colecao|por que essa escolha|por que esse aroma/.test(t))d.fav=prevFav
 if(d.fav===undefined&&prevFav!==undefined&&!/sem preferencia/.test(t))d.fav=prevFav
 if(d.b&&!explicit)d.fav=prevFav
 const blocked=new Set(d.avoid.flatMap(i=>rejects[i]))
 if(blocked.has(d.fav))delete d.fav
 let {ids,f}=matchGift(giftData(d))
 if(alt&&choice!=null&&ids.length>1){d.fav=ids.find(k=>k!==choice);ids=matchGift(giftData(d)).ids}
 const i=ids[0], opts=['Outra opção','Quanto custa?','Comparar formatos']
 let give=(text,suggestions=opts,url='',label='',use=false)=>({text,suggestions,url,label,use})
 const url=(i,f)=>['cumaru-sandalo','sakura-musk','limao-siciliano-hortela','green-tea'][i]+''+([6,7].includes(f)?'?opcao=1':'')+'#'+(f>7?(f===8?'refil-difusor':'refil-home'):'ritual-'+[2,3,6,4,5,1,3,6][f])
 const price=k=>(formats[k][0]===3?formats[k][1]:formats[k][1]+' '+formats[k][2])+' por '+money(formats[k][3])
 const row=(k)=>k===undefined?'':scents[k][0]+' — '+notes[k][0]+'.'
 const priceQuery=/preco|qual (?:o )?total|quanto (?:custa|fica|sai|e |pago)|valor|custaria|mais em conta/.test(t)||intent.name==='valor'&&intent.score>.02
 const safety=/alerg|asma|bebe|gestante|gravida|animal|animais|cachorro|gato|crianca|intoxic|pele|ingerir|inalar/.test(t)
 if(safety)return {...give('As notas descrevem o cheiro. Para avaliar se um produto é adequado neste caso, confirme a composição e as orientações de uso com a equipe da AMEVURI e um profissional qualificado.',['Conhecer as coleções','Comparar formatos']),strict:true}
 if(/enviar pedido|comprar agora|fechar pedido|pagamento|estoque|entrega|desconto|prazo|frete|falar com atendente|rastreio/.test(t))return give('Nesta prévia, posso ajudar a escolher e preparar uma proposta. A equipe confirma estoque, prazos, frete e pagamento. Nenhum pedido foi enviado.',['Ver preços','Escolher um presente'])
 if(/^(oi|ola|bom dia|boa tarde|boa noite|oie|oi tudo bem)[ !?.]*$/.test(t))return give('Olá! Você quer escolher um perfume para a casa ou preparar um presente?',['Minha casa','Um presente','Para uma empresa'])
 if(/^(obrigad[oa]|valeu|agradeco)[ !.]*$/.test(t))return give('Foi um prazer ajudar. Quer experimentar outra combinação?',['Outra opção','Comparar formatos'])
 if(!ids.length||/rever notas a evitar/.test(t))return give(!ids.length?'As quatro coleções têm pelo menos uma das notas que você quer evitar. Vou manter a restrição. Quer rever alguma nota?':'Você pode alterar suas escolhas no questionário ou retirar as restrições aqui.',['Sem restrições'],$('#backquiz').getAttribute('href')||'/encontre-seu-aroma','Rever meu perfil')
 if(currentQuiz&&/por que|por qual motivo|motivo da escolha|por qual razao|porque essa/.test(t)&&!d.b&&i===namesToIndex.indexOf(Olfato.describe(currentQuiz).sugestao)){
  const details=Olfato.describe(currentQuiz)
  const rationale={
   Luz:'O contraste entre o limão siciliano e a hortelã traz frescor logo na entrada. O cedro dá um acabamento seco.',
   Pausa:'O chá verde traz frescor e a íris suaviza o lado cítrico. É uma combinação delicada para um momento de pausa.',
   Flor:'A maçã e a cerejeira se encontram sobre o musk, que lembra o toque de um tecido limpo.',
   Raiz:'O cedro e o sândalo dão profundidade ao perfume. O cumaru e a baunilha deixam um fundo quente.'
  }[scents[i][0]]
  const ritual=f===undefined||f>7?'':(' '+(f===1||f===6?'O spray permite dosar o perfume a cada uso.':f===2||f===7?'O difusor perfuma aos poucos, sem precisar de chama.':Olfato.rituals[[2,1,0,4,3,2][f]][5]))
  return give('Escolhi '+scents[i][0]+' pensando na sensação de '+details.sensacao.toLowerCase()+' '+Olfato.room[currentQuiz.r][1]+'. '+rationale+ritual,opts,f===undefined?'':url(i,f),'Ver '+scents[i][0]+' no catálogo')
 }
 if(/comparar formatos|diferenca.+(vela|difusor|home parfum)/.test(t))return give('O difusor libera perfume aos poucos. Com o Home Parfum você escolhe quando borrifar.'+(d.fire?' Os dois funcionam sem chama.':' A vela ilumina o entardecer. Nos Wax Melts, o perfume se revela enquanto a cera derrete no aquecedor.'),['Quero um difusor','Prefiro o spray','Ver preços'])
 if(comp||named.length>1||/colecoes|quais (?:os )?aromas|quais (?:as )?notas|qual (?:e )?o cheiro/.test(t)||intent.name==='comparar'&&intent.score>.55&&!priceQuery&&/cheiro de qual|quais|difer|notas|como e|qual o cheiro/.test(t)&&!/por que/.test(t)){
  const todas=!named.length&&/colecoes|comparar (?:os )?(?:aromas|perfumes)/.test(t)
  const which=todas?[1,2,3,0]:named.length?named:ids
  if(todas)return give(which.map(k=>row(k)+(blocked.has(k)?' Essa coleção contém uma nota que você quer evitar.':'')).join('\n\n'),which.filter(k=>!blocked.has(k)).map(k=>'Prefiro '+scents[k][0]),'/quatro-aromas','Comparar as quatro coleções')
  return give(which.map(k=>row(k)+(blocked.has(k)?' Essa coleção contém uma nota que você quer evitar.':'')).join('\n\n'),which.filter(k=>!blocked.has(k)).map(k=>'Prefiro '+scents[k][0]))
 }
 if(d.b===1){
  if(priceQuery)return give('Para '+(d.qty?d.qty+' presentes':'presentes')+' corporativos personalizados, o valor é a combinar. A equipe precisa confirmar o formato, o acabamento e a quantidade antes de informar o total.',['Rótulo com a marca','Cartão com mensagem','Outra opção'],'','',Boolean(d.qty))
  const intro='Para presentes corporativos personalizados, os valores são a combinar. '
  if(!d.qty){waiting='qty';return give(intro+'Quantas pessoas vão receber?',['20 pessoas','50 pessoas','100 pessoas'])}
  waiting=''
  return give('Anotei '+d.qty+' presentes. Vamos confirmar a ocasião, quem vai receber, o estilo, a data desejada e a personalização. O orçamento será combinado com a equipe.', ['Para clientes','Para a equipe','Para parceiros'],'','',true)
 }
 if(priceQuery){
  let indexes=/refil|refis/.test(t)?[8,9]:/difusor|vareta/.test(t)?[2,7]:/home|parfum|spray/.test(t)?[1,6]:/mini/.test(t)?[4]:/vela/.test(t)?[5,0]:/wax|melts/.test(t)?[3]:/ver precos|tabela|valores/.test(t)?[0,5,1,6,2,7,3,4,8,9]:[d.format?d.format-1:f]
  indexes=indexes.filter(k=>k!==undefined&&(!d.fire||[1,2,6,7,8,9].includes(k)))
  if(!indexes.length)return give('O Home Parfum PET de 250 ml custa R$ 70,00 e o difusor de 100 ml custa R$ 80,00. São as opções iniciais sem chama, além dos refis.',['Prefiro o spray','Quero um difusor'])
  return give(indexes.map(price).join('\n')+(d.qty>1&&indexes.length===1?'\nPara '+d.qty+' unidades, o total de varejo é '+money(Number(d.qty)*formats[indexes[0]][3])+', sem frete nem personalização.':''),['Comparar formatos','Outra opção'],'/colecao','Ver o catálogo')
 }
 if(intent.name==='uso'&&intent.score>.44&&!d.fire&&/como|funcion|onde|dur/.test(t)||/quanto tempo dura|duracao/.test(t))return give('A duração depende do formato e das condições do ambiente. Siga as instruções do rótulo. Posso ajudar a comparar o perfume contínuo das varetas com o uso pontual do spray.',['Comparar formatos','Quero um difusor'])
 if(!changes&&choice==null&&d.fav==null&&m.score<.05||(!d.format&&d.room==null&&d.mood==null&&d.fav==null&&!d.budget&&!d.fire&&d.avoid.length===0))return give('O que combina mais com você hoje, o frescor da manhã ou o aconchego de uma noite em casa?',['Quero frescor','Prefiro aconchego','Algo bem suave'])
 if(f===undefined)return give('Dentro desse orçamento não encontrei um produto completo'+(d.fire?' sem chama. O Home Parfum PET custa R$ 70,00.':'. A miniatura de vela custa R$ 10,00.')+' Quer rever o limite?',['Sem limite','Ver preços'])
 if(alt&&ids.length===1)return give('Só '+scents[i][0]+' atende às notas que você escolheu evitar. Podemos variar o formato.',['Comparar formatos'])
 choice=i;d.fav=i
 const where=rooms[d.room]?.[2],why=(d.format&&d.format!==f+1?'O formato solicitado não cabe nas preferências atuais. Uma alternativa é ':'Minha sugestão'+(where?' '+where:'')+' é ')+scents[i][0]+'. '
 const v=notes[i][0],whyScent=v[0].toUpperCase()+v.slice(1)+'.'
 const num=Number(d.qty||1)
 const desc=why+whyScent+'\n\n'+price(f)+'.'+(num>1?' Para '+num+' unidades, '+money(formats[f][3]*num)+' no varejo, sem personalização ou frete.':'')+(d.fire?' É uma opção sem chama.':'')
 return give(desc,opts,url(i,f),'Ver '+scents[i][0]+' no catálogo',num>1||d.event!==undefined)
}
function guided(){if(controller)return;if(profile.b===1||profile.qty||currentQuiz){toProposal();return}promptBox.hidden=true;panel.hidden=false;draw(0)}
function toProposal(){if(controller)return;a={...fresh(),...profile,b:profile.b??0,qty:profile.qty||'',avoid:[...profile.avoid],finish:[...profile.finish]};selected=0;promptBox.hidden=true;panel.hidden=false;draw(1)}
function resumeTalk(){startTalk();profile={...a,avoid:[...a.avoid],finish:[...a.finish]};$('#brief').textContent=describe(profile);$('#proposal').hidden=false;writeLine('Mantive a proposta. O que deseja ajustar?');chips(['Outra opção','Sem chama','Comparar coleções'])}
async function chat(input){
 if(controller)return
 input=input.trim().slice(0,650)
 if(!input)return
 if(safePrivate.test(input)){writeLine('Para sua privacidade, reformule sem telefone, e-mail, número de documento ou chave de acesso.');return}
 writeLine(input,true)
 let local=guidance(input)
 let result=local.text
 $('#brief').textContent=describe(profile)
 $('#proposal').hidden=!local.use
 if(mode==='api'&&!local.strict){
  const req=++runId,handle=controller=new AbortController()
  const limit=setTimeout(()=>handle.abort(),26000)
  const line=writeLine('Consultando o catálogo…');setBusy(true);statusAI('Aguardando a OpenAI…')
  try{
   const res=await fetch('/conversar',{method:'POST',signal:handle.signal,headers:{'Content-Type':'application/json','X-Amevuri':'privada'},body:JSON.stringify({text:input,turns:turns.slice(-6),profile:describe({...profile,signature:'',city:'',when:''}).slice(0,440),guidance:result.slice(0,1100)})})
   if(req!==runId)return
   if(!res.ok)throw Error('HTTP'+res.status)
   const body=await res.json()
   if(req!==runId)return
   if(!body.answer)throw Error('vazio')
   result=body.answer;statusAI('OpenAI · resposta recebida')
   turns.push({role:'user',content:input},{role:'assistant',content:result});turns=turns.slice(-6)
  }catch(err){
   if(req!==runId)return
   mode='local';boxAI.checked=false
   const reason=({HTTP401:'Confira a chave da API.',HTTP429:'Confira o limite ou saldo da API.',HTTP403:'Projeto sem acesso.',HTTP408:'A resposta demorou.'})[err.message]||'Conexão indisponível.'
   statusAI(reason+' Resposta da IA local.')
  }finally{clearTimeout(limit);if(req===runId){controller=null;line.remove();setBusy(false)}}
 }
 const node=writeLine(result)
 if(local.strict||mode==='local'){node.dataset.source='Atendimento local';if(local.strict&&mode==='api')statusAI('Resposta local · esta mensagem ficou no dispositivo')}
 else node.dataset.source='OpenAI'
 if(local.url&&result===local.text)linkInChat(local.label,local.url)
 chips(local.suggestions)
 if(matchMedia('(min-width:801px)').matches)msgField.focus({preventScroll:true})
 logBox.scrollTop=logBox.scrollHeight
}
$('#compose').onsubmit=e=>{e.preventDefault();if(controller)return;const v=msgField.value;msgField.value='';chat(v)}
msgField.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();$('#compose').requestSubmit()}})
startTalk()

if(direct.has("atelie"))guided()
