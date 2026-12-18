/* AMEVURI · luz, matéria e água. O parâmetro p é a posição da página (0..1). */
function cenasAmevuri(ctx, imagens, tela) {
  const {notas,frasco,lago,bruma,essencia='luz'} = imagens;
  const luz=essencia==='luz',raiz=essencia==='raiz',pausa=essencia==='pausa',flor=essencia==='flor';
  const escuro=({luz:'#041e1b',flor:'#371d29',raiz:'#20140c',pausa:'#10271d'})[essencia];
  const {PI, sin, cos, sqrt, pow, min, max} = Math, tau=2*PI;
  const unit = n => max(0,min(1,n));
  const mix = (a,b,t) => a+(b-a)*t;
  function ease(a,b,x){let u=unit((x-a)/(b-a));return u*u*(3-2*u)}
  function stops(g, cs){cs.forEach(([n,c])=>g.addColorStop(n,c));return g}
  function spot(c,x,y,rx,ry,color,rot=0) {
    c.save();c.translate(x,y);c.rotate(rot);c.scale(rx,ry);
    c.fillStyle=stops(c.createRadialGradient(0,0,0,0,0,1),[[0,color],[1,color.slice(0,7)+'00']]);
    c.fillRect(-1,-1,2,2);c.restore()
  }
  function circle(c,x,y,r) {c.beginPath();c.arc(x,y,r,0,tau)}
  function surface(w,h,paint){
    const panel=tela(w,h),c=panel.getContext('2d');paint(c,w,h);return panel
  }
  // Transparência ótica das gotas. Índice de refração da água, raio de entrada e saída.
  let seed=23;
  function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
  const specks=Array.from({length:58},()=>[rnd(),rnd(),rnd(),rnd()]);
  const drops=Array.from({length:13},(_,i)=>[i/13*tau+.15,(.52+.29*rnd()),.009+.042*rnd(),rnd()]);
  let glass,glass2,sky,studio,ocean,canW,canH;
  function bead(src){
    const n=150;
    let sample;
    try{sample=surface(n,n,c=>c.drawImage(src,0,0,n,n)).getContext('2d').getImageData(0,0,n,n).data}
    catch{return surface(n,n,c=>{
      circle(c,n/2,n/2,n/2);c.clip();c.translate(n,n);c.rotate(PI);c.drawImage(src,0,0,n,n);
      spot(c,n*.67,n*.76,n*.19,n*.13,'#ffffefdd')
    })}
    return surface(n,n,c=>{
      const pixels=c.createImageData(n,n),a=pixels.data;
      for(let y=0;y<n;y++)for(let x=0;x<n;x++){
        const nx=(x+.5)*2/n-1,ny=(y+.5)*2/n-1,r=sqrt(nx*nx+ny*ny);
        if(r>=1)continue;
        const z=sqrt(1-r*r),angle=2*(Math.asin(r)-Math.asin(r/1.333));
        const k=-.47*sin(angle)/r,ix=(n*(.5+nx*k))|0,iy=(n*(.5+ny*k))|0;
        const s=4*(iy*n+ix),i=4*(y*n+x),f=.025+.975*pow(1-z,5);
        const lamp=pow(max(0,-nx*.48-ny*.63+z*.61),55);
        const low=pow(max(0,nx*.4+ny*.788+z*.465),18);
        const rim=pow(r,16)*(.82-.53*ny);
        for(let j=0;j<3;j++){
          const ref=(53+.64*sample[s+j])*(1.04-.39*ny)*(1-f);
          a[i+j]=ref+f*230+lamp*350+low*155+rim*195
        }
        a[i+3]=255*unit((1-r)*n*.65)
      }
      c.putImageData(pixels,0,0)
    })
  }
  // Faixa do céu atrás das sete hastes, a partir da luminância lateral da mesma cena.
  function backdrop(){
    return surface(1672,941,c=>{
      c.drawImage(lago,0,0,1672,941);
      // A zona central é reconstruída por interpolação do céu junto às pontas.
      try{
        const raw=c.getImageData(530,45,612,332), data=raw.data;
        for(let j=0;j<332;j++){
          const hw=Math.round(237-.462*j);
          const a=306-hw,b=306+hw,offset=j*612;
          const avg=(x,k)=>{
            let sum=0;for(let n=-5;n<=5;n++)sum+=data[(offset+x+n)*4+k];
            return sum/11
          };
          for(let k=0;k<3;k++){
            const l=avg(a,k),r=avg(b,k);
            for(let i=a-24;i<b+24;i++){
              const id=(offset+i)*4+k;
              const weight=ease(a-24,a+9,i)*(1-ease(b-9,b+24,i))*ease(0,30,j);
              data[id]=mix(data[id],mix(l,r,ease(a,b,i)),weight)
            }
          }
        }
        c.putImageData(raw,530,45)
      }catch{
        c.drawImage(lago,505,60,90,317,630,60,409,317)
      }
      for(let i=0;i<39;i++){c.fillStyle='rgba(238,237,200,'+rnd()*.65+')';circle(c,680+rnd()*300,65+rnd()*218,.4+rnd()*.7);c.fill()}
    })
  }
  const stems=[[662,116,797],[710,101,809],[768,84,824],[835,95,837],[900,88,847],[958,107,861],[1009,116,874]];
  let folga=0;
  function sticks(c,p,t){
    stems.forEach(([ex,ey,bx],i)=>{
      const u=ease(.683+Math.abs(i-3)*.025,.881+Math.abs(i-3)*.026,p);
      if(!u)return;
      ey+=folga;
      const len=Math.hypot(ex-bx,377-ey)*Math.min(1,1.06*u);
      const rot=Math.atan2(ex-bx,377-ey)*(.24+.76*ease(.19,1,u));
      c.save();c.translate(bx,377);c.rotate(rot);
      c.fillStyle=stops(c.createLinearGradient(-7,0,7,0),[[0,'#74451c'],[.12,'#cf984d'],[.22,'#4a2e1a'],[.45,'#160e09'],[.8,'#0c0907'],[.96,'#825934'],[1,'#ccb27c']]);
      c.fillRect(-6.9,-len,13.8,len+1);
      c.beginPath();c.ellipse(0,-len,6.9,1.55,0,0,tau);c.fillStyle='#c69555';c.fill();
      c.restore()
    });
    if(!luz && p>.683){
      c.save();c.globalAlpha=ease(.683,.775,p);
      c.beginPath();c.ellipse(836,377,50,4,0,0,tau);
      c.fillStyle='#44210a';c.strokeStyle='#dab161';c.lineWidth=1.5;c.fill();c.stroke();c.restore()
    }
    if(p>.88){
      c.save(); c.globalCompositeOperation='screen';
      c.globalAlpha=.89*ease(.88,1,p);
      if(!luz){
        // Contraluz fina para que o perfume continue visível contra o céu da manhã.
        c.globalCompositeOperation='source-over';
        const q=ease(.872,1,p);
        c.globalAlpha=.55*q;spot(c,835,46,284,112,pausa?'#1f3123ab':flor?'#35113188':'#30120766');
        for(let i=0;i<7;i++){
          const [sx,topo]=stems[i],sy=topo+folga;
          for(let j=0;j<18;j++){
            const f=(j/18+t*.25+.07*i)%1;
            const vento=sin(t*.9-3*f)+.45*cos(i*3.14+t*.8-f*6);
            const dx=f*(24*vento+16*cos(i*2)),dy=f*(sy-1);
            c.globalAlpha=(raiz?.063:.094)*q*sin(PI*f);
            spot(c,sx+dx,sy-dy,4+f*19,12+f*14,'#ffffefd9',.42*vento);
          }
        }
        c.globalCompositeOperation='screen';
        c.globalAlpha=.99*q
      }
      c.drawImage(bruma,536,0,600,128+folga);
      // Um fio volátil, com turbulência maior à medida que se afasta de cada ponta.
      for(let i=0;i<7;i++){
        const [sx,topo]=stems[i],sy=topo+folga;
        for(let j=0;j<22;j++){
          const f=(j/22+.25*t+i*.43)%1, a=t*1.65+i*12+3.7*f;
          const breeze=(9*sin(t*.73-2*f)+9*sin(a)+16*cos(i))*f;
          c.globalAlpha=ease(.9,1,p)*.043*sin(PI*f);
          spot(c,sx+breeze,sy-100*f,6+17*f,13+6*f,'#ffdf9edc',.36*cos(a))
        }
      }
      c.restore()
    }
  }
  // A margem fica no mesmo plano ao trocar de coleção. As três locações dividem um atlas.
  function margem(){
    const [a,b]=({raiz:[1,554],flor:[557,1112],pausa:[1115,1671]})[essencia];
    return surface(1672,941,c=>{
      c.imageSmoothingQuality='high';
      c.drawImage(imagens.aguas,0,a,941,b-a,0,0,1672,941);
      const grade=stops(c.createLinearGradient(0,0,0,941),[[0,'#0a101137'],[.3,'#19080100'],[.7,'#170f0000'],[1,escuro+'a2']]);
      c.fillStyle=grade;c.fillRect(0,0,1672,941)
    })
  }
  let espelho;
  function pousar(c,t,p){
    // A reflexão do próprio frasco é interrompida pelo relevo da água.
    if(!espelho)espelho=surface(410,350,g=>bottle(g,205,176,341,0,-340));
    const onda=t*1.62;
    c.save();
    spot(c,836,702,306,32,'#0e0602ec');
    for(let v=0;v<238;v+=3){
      let k=v/238, d=sin(v*.117-onda)*.69+sin(v*.403+onda*.78)*.39+cos(v*.804-onda)*.24;
      const src=330-v*1.105-d*18*k,dx=15*d*k;
      c.globalAlpha=.53*pow(1-k,1.47)*(.82+.17*d);
      c.drawImage(espelho,0,src,410,3.6,631+dx,686+v,410,3.22);
    }
    c.globalAlpha=1;
    spot(c,836,690,215,15,'#311700bd');
    c.globalCompositeOperation='screen';
    for(let i=0;i<4;i++){
      let f=(t*.128+.21*i+.8*p)%1;
      let tam=193+f*419;
      c.globalAlpha=.63*sin(PI*f)*(1-f);
      c.beginPath();c.ellipse(836,680,tam,tam*.129,0,0,tau);
      c.lineWidth=1.9;c.strokeStyle='#ffeca8';c.stroke();
      spot(c,836+sin(t*.74+i)*134,680+.128*tam,145,3,'#ffebafa5')
    }
    c.globalAlpha=1;spot(c,836,601,341,189,'#ffe4a63a');c.restore();
    spot(c,836,688,205,13,'#281906ed');
    spot(c,836,695,172,7,'#f9af583e');
    bottle(c,836,534,341,0,592+840*sin(t*.37));
    c.save();c.globalCompositeOperation='multiply';
    spot(c,836,685,211,24,'#d484318a');c.restore();
    c.save();c.globalCompositeOperation='screen';
    spot(c,715,671,56,6,'#fffce1cb');spot(c,942,673,49,5,'#ffecadad');
    spot(c,842,693,139,5,'#ffcd807d');c.restore()
  }
  // Pétalas e folhas com volumes, nervuras e bordas translúcidas.
  let petalos;
  function fragmento(hoja,j){
    const size=192;
    return surface(size,size,c=>{
      c.translate(96,96);c.scale(.91,.91);
      const pal=hoja?[['#e8e791','#8fac35','#193d0b'],['#dfe98f','#466d26','#112a08'],['#f6efbf','#abc14d','#395329']]:
        [['#fffced','#ffbccb','#ae4b58'],['#fff6e1','#f799ac','#c54c67'],['#fffef4','#ffd2da','#d78997']];
      const [bl,base,rim]=pal[j];
      const grad=stops(c.createLinearGradient(-21,-74,48,83),[[0,bl],[.55,base],[1,rim]]);
      c.beginPath();
      if(hoja){
        c.moveTo(-87,38);c.bezierCurveTo(-60,-2,-47,-67,90,-44);c.bezierCurveTo(59,-34,43,61,-87,38)
      }else{
        c.moveTo(-61,54);c.bezierCurveTo(-77,3,-52,-87,22,-78);c.quadraticCurveTo(54,-73,46,-47);
        c.bezierCurveTo(57,-58,89,-46,72,-13);c.bezierCurveTo(50,34,-21,59,-61,54)
      }
      c.closePath();c.fillStyle=grad;c.fill();c.strokeStyle=bl;c.lineWidth=1.4;c.stroke();c.clip();
      c.beginPath();c.moveTo(-85,48);c.quadraticCurveTo(-1,18,86,-48);c.lineTo(91,86);c.lineTo(-83,95);c.fillStyle=hoja?'#0d290944':'#a1214717';c.fill();
      if(hoja){
        for(let a=-65;a<84;a+=13){
          let b=6-.5*a-.0012*a*a;
          for(let signo of [-1,1]){
            c.beginPath();c.moveTo(a,b);c.quadraticCurveTo(a+8,b+signo*25,a+25+signo*13,b+signo*47);
            c.strokeStyle='#fdfcd859';c.lineWidth=1.2;c.stroke()
          }
        }
        c.beginPath();c.moveTo(-92,40);c.quadraticCurveTo(8,16,90,-46);c.strokeStyle='#ffffd4c1';c.lineWidth=2.6;c.stroke()
      }else{
        for(let a=0;a<11;a++){
          c.beginPath();c.moveTo(-61,57);c.quadraticCurveTo(-22-a*6,-26+a*9,91-a*9,-22-a*7);
          c.strokeStyle='#fff9eb31';c.lineWidth=1.1;c.stroke()
        }
      }
      spot(c,12,-30,52,13,'#ffffed7a',-.67)
    })
  }
  const giro=Array.from({length:25},(_,i)=>[rnd(),rnd(),rnd(),i%3,rnd()]);
  function jardim(c,x,y,s,t,p,par,front,mobile){
    if(luz || p<.062)return;
    const op=ease(.062,.262,p);
    if(!raiz&&!petalos)petalos=[0,1,2].map(i=>fragmento(pausa,i));
    c.save();
    const count=raiz?25:pausa?11:19;
    for(let i=0;i<count;i++){
      let [u,v,z,num,ang]=giro[i];
      if((z>.57)!==front)continue;
      const tempo=pausa?.062:raiz?.075:.087;
      const f=(v+t*tempo*(.63+.6*z)+p*.58)%1;
      const osc=t*.91+ang*18+f*2;
      let pos=(u-.5)*1.52+.096*sin(osc*.88)+.25*(f-.5)+par*.071*z;
      const yy=y+((raiz?1-f:f)-.49)*c.canvas.height*1.12;
      if(front&&Math.abs(pos)<.32)pos=(pos<0?-1:1)*(.32+.33*Math.abs(pos))+.03*sin(osc);
      const xx=x+pos*s;
      if(!mobile && xx<c.canvas.width*.481)continue;
      const r=s*(.007+.029*z*z)*(pausa?1.68:1);
      c.globalAlpha=op*unit(sin(f*PI)*3)*(.43+.56*z);
      if(raiz){
        const shimmer=.6+.4*sin(osc*1.33);
        c.globalAlpha*=shimmer;
        if(p>.6)c.globalCompositeOperation='screen';
        spot(c,xx,yy,r*1.78,r*1.78,'#fca42d83');
        circle(c,xx,yy,r*(.1+.32*ang));c.fillStyle=p>.6?'#ffde8ab7':'#dc922a90';c.fill();
        spot(c,xx-r*.08,yy-r*.15,r*.26,r*.32,'#fffdebd6')
      }else{
        c.save();c.translate(xx,yy);c.rotate(ang*7+sin(osc)*.95+f*1.1);
        c.scale(1,.14+.86*Math.abs(cos(osc*.64+z*6)));
        c.drawImage(petalos[num],-r*1.5,-r*1.5,r*3,r*3);c.restore()
      }
    }
    c.restore()
  }

  function water(c,t,p){
    c.drawImage(sky,0,0);
    const clock=t*1.45+p*17;
    const passo=folga?5:3;
    for(let y=luz?498:545; y<942; y+=passo){
      const v=(y-498)/444;
      const a=(sin(y*.095+clock)+sin(y*.163-clock*.45)*1.2)*v*v;
      const dx=sin(y*.072+clock)*9*v,dy=a*3.1;
      const row=(x,w)=>c.drawImage(sky,x,y,w,passo,x+dx,y+dy,w,passo+.12);
      // É a água que se move. A base de vidro fica imóvel.
      c.save();c.globalAlpha=.78;
      if(luz&&y<701){row(0,646);row(1028,644)}else row(0,1672);
      c.restore()
    }
    if(!luz){pousar(c,t,p);return}
    c.save();c.globalCompositeOperation='screen';
    for(let i=0;i<4;i++){
      const cycle=(i/4+t*.145+p*1.25)%1, r=158+cycle*553;
      const brilliance=(1-cycle)*sin(cycle*PI);
      c.globalAlpha=.30*brilliance;
      c.beginPath();c.ellipse(836,649,r,r*.16,0,.34,PI-.34);c.strokeStyle='#ffd890';c.lineWidth=1.6;c.stroke();
      c.globalAlpha=.84*brilliance;
      spot(c,835+cos(i+clock)*84,649+r*.16,150,4.8,'#ffe390ee')
    }
    c.globalAlpha=.5+.21*sin(clock);spot(c,836,708,86,27,'#ffcf74df');
    c.restore()
  }
  // Contorno do difusor na fotografia de catálogo, em coordenadas da embalagem.
  function bottle(c,x,y,w,turn,lit){
    c.save();c.translate(x,y);c.rotate(turn);c.scale(w/1040,w/1040);c.translate(-626,-652);
    c.beginPath();c.moveTo(109,420);c.quadraticCurveTo(113,380,391,371);c.lineTo(391,193);
    c.bezierCurveTo(391,162,864,162,864,193);c.lineTo(864,371);c.quadraticCurveTo(1143,380,1143,422);
    c.lineTo(1144,1014);c.quadraticCurveTo(1144,1080,1080,1092);
    c.bezierCurveTo(909,1140,323,1140,167,1092);c.quadraticCurveTo(108,1075,108,1016);c.closePath();c.clip();
    c.drawImage(frasco,0,0,1254,1254);
    if(!luz){
      c.globalCompositeOperation='multiply';
      const cor=flor?'#ad5665':raiz?'#a46027':'#717f37';
      c.fillStyle=stops(c.createLinearGradient(106,0,1148,0),[[0,cor+'cc'],[.16,cor+'28'],[.43,cor+'08'],[.84,cor+'18'],[1,cor+'88']]);
      c.fillRect(0,0,1254,1254)
    }
    c.globalCompositeOperation='screen';spot(c,lit,309,85,740,'#ffffcde0',.31);
    c.restore()
  }
  function sunlight(w,h) {
    return surface(w,h,c=>{
      const bg=c.createLinearGradient(0,0,w,h*.84);
      const pal=flor?['#f9edea','#fff6f0','#f7ced1','#dfa8b3','#d697a3']:pausa?['#edf1dd','#fbfff5','#dae6c5','#a6bd84','#869e6c']:raiz?['#f1e4d7','#fff3e2','#edcfa6','#c98857','#b2764a']:null;
      c.fillStyle=stops(bg,pal?pal.map((v,i)=>[[0,.38,.67,.9,1][i],v]):[[0,'#f4eedb'],[.38,'#fffcee'],[.67,'#f6e4af'],[.9,'#d4daaa'],[1,'#aebb8d']]);c.fillRect(0,0,w,h);
      spot(c,.69*w,.37*h,.54*w,.74*h,'#ffffeefa');
      const s=min(w,h);
      for(const [x,y,a] of [[.3,-.08,-.76],[.98,.12,.91],[1,.82,1.2],[.55,1.06,-.4]]){
        for(let i=0;i<9;i++){
          const b=a+.75*i,dx=sin(b)*s,dy=cos(b)*s;
          spot(c,w*x+dx*.18,h*y+dy*.19,s*.32,s*.068,'#5358241a',PI/2-b)
        }
      }
      for(let i=0;i<7;i++)spot(c,w*(.49+i*.105),h*.51,w*.017,h*1.22,'#fffde648',.68);
      spot(c,w*.71,h*.94,w*.32,s*.135,'#ffffecb2')
    })
  }
  function drawLens(c,x,y,r,o,phase){
    if(r<1||o<.003)return;
    c.save();c.globalAlpha=o;c.translate(x,y);
    circle(c,0,0,r);c.clip();
    const z=2.06+.12*(1-ease(.18,.49,phase))+.16*ease(.50,.67,phase);
    const ratio=flor?1.5:1.777;
    if(flor){c.fillStyle='#fff1f3';c.fillRect(-r,-r,2*r,2*r)}
    c.drawImage(notas,-r*z*.50,-r*z*ratio*.5,r*z,r*z*ratio);
    const glassLight=c.createRadialGradient(0,0,.53*r,0,0,r);
    c.fillStyle=stops(glassLight,[[0,'#faffea00'],[.54,'#ebffdc00'],[.83,'#e5ffc039'],[.93,'#4f4a193e'],[.974,'#fffad9c9'],[1,'#fffefaff']]);
    c.fillRect(-r,-r,2*r,2*r);
    c.globalCompositeOperation='screen';
    c.strokeStyle='#ffffedab';c.lineWidth=max(1,r*.014);c.beginPath();c.arc(0,0,.941*r,3.45,4.42);c.stroke();
    spot(c,-.61*r,-.62*r,r*.34,r*.09,'#fffcebd1',-.83);
    spot(c,.59*r,.72*r,r*.34,r*.055,'#ffffe7ed',-.65);c.restore()
  }
  function scatter(c,cx,cy,size,t,p,opacity,front,par){
    if(opacity<.01||raiz||flor)return;
    c.save();
    for(const [ang,dist,r,f] of drops){
      if((f>.62)!==front||pausa&&r>.026)continue;
      const q=ang+.026*sin(t*.53+f*6)+.44*(p-.42);
      const z=1.7-.5*f-.52*(p-.42), scale=1.21/z;
      const track=dist*scale*(.75+.27*ease(.14,.46,p)+.45*ease(.50,.75,p));
      const x=cx+cos(q)*track*size+par*size*.075*f;
      const y=cy+sin(q)*track*size+size*(.022*sin(t*.72+6*f)-.19*(p-.41)*scale);
      if(c.canvas.width>1.22*c.canvas.height&&(x<c.canvas.width*.475||y>.82*c.canvas.height&&x<c.canvas.width*.596))continue;
      const R=r*size*scale;
      c.globalAlpha=opacity*unit(.46+f*.68);c.drawImage(p>.62?glass2:glass,x-R,y-R,R*2,R*2);
      spot(c,x-R*.44,y-R*.54,R*.65,R*.52,'#fffdf0df')
    }
    c.restore()
  }
  function atmosphere(c,w,h,t,p,x,y,s){
    c.save();c.globalCompositeOperation='screen';
    const power=1-ease(.13,.3,p)+ease(.59,.83,p)*(raiz?1.47:flor?.48:1);
    if(power>.01)for(const [a,b,d,f] of specks){
      const delta=(b+t*(.012+.017*d)+.28*p)%1;
      const xx=x+(a-.46)*s*1.24+.014*w*sin(t*.77+f*8)+w*.031*(p-.41);
      const yy=h*(.95-.98*delta);
      const size=(.9+d**5*6.6)*min(h/670,1.5);
      c.globalAlpha=power*sin(delta*PI)*(.27+.23*sin(f*50+t*.9));
      spot(c,xx,yy,size*2,size*2,'#ffd695a5');circle(c,xx,yy,size*.49);c.fillStyle='#ffeac1';c.fill()
    }
    c.restore()
  }
  function draw(w,h,p,t,par=0,mobile=false){
    folga=mobile?30:0;
    if(pausa)t*=.68;
    const c=ctx, x=mobile?.5*w:.726*w, y=h*.47;
    const s=min(h*.83,w*(mobile?.79:.398));
    const alpha=ease(.126,.24,p),night=ease(.49,.70,p),day=alpha*(1-night);
    const iris=ease(.035,.256,p),enter=ease(.21,.421,p),settle=ease(.492,.689,p);
    const size=s*(.26+.74*iris),diam=size*(1+.018*cos(.77*t)),lensX=x+.01*s*par;
    c.clearRect(0,0,w,h);
    if(p>.033){
      if(!glass){glass=bead(notas);glass2=bead(lago||notas)}
      if(w!==canW||h!==canH){canW=w;canH=h;studio=null;ocean=null}
      if(day>.001){
        if(!studio)studio=sunlight(w,h);
        c.save();c.globalAlpha=alpha;c.drawImage(studio,0,0,w,h);
        c.globalCompositeOperation='screen';
        const glimmer=sin(t*.42)*h*.024;
        spot(c,x-h*.27,y-h*.31+glimmer,h*.31,h*.26,'#fffcdbde');
        c.restore()
      }
      if(p<.71){
        const op=ease(.033,.135,p)*(1-ease(.515,.62,p));
        scatter(c,x,y,s,t,p,op,false,par);
        if(p<=.49)jardim(c,x,y,s,t,p,par,false,mobile);
        c.save();c.globalAlpha=op;
        spot(c,x,y+s*.57,s*.50,s*.052,'#7b530d5e');
        spot(c,x,y+s*.565,s*.34,s*.033,'#fffbdaad');
        c.restore();
        drawLens(c,lensX,y-s*.074*settle,diam*(.46+.107*settle),op,p)
      }
      const factor=h/941;
      const base=0;
      if(night>0){
        if(!sky)sky=luz?backdrop():margem();
        if(!ocean&&night!==1)ocean=tela(w,h);
        const layer=night===1?c:ocean.getContext('2d');
        layer.save();
        const off=x-836*factor;
        layer.translate(off,base);layer.scale(factor,factor);
        layer.fillStyle=escuro;layer.fillRect(-off/factor-1,-1,w/factor+2,h/factor+2);
        water(layer,t,p);
        sticks(layer,p,t);
        const left=-off/factor, right=left+w/factor;
        if(!mobile){
          layer.fillStyle=stops(layer.createLinearGradient(40,0,674,0),[[0,escuro],[.36,escuro+'f7'],[.73,escuro+(luz?'6b':'8d')],[1,escuro+'00']]);
          layer.fillRect(left,0,674-left,942);
          layer.fillStyle=stops(layer.createLinearGradient(1480,0,1671,0),[[0,escuro+'00'],[1,escuro]]);layer.fillRect(1480,0,max(0,right-1480),942)
        }
        layer.restore()
        if(night!==1){
          // A água surge ao redor do frasco e ocupa a cena até as bordas.
          const reach=Math.hypot(x,h*.54), fade=reach*.27;
          const radius=(reach+fade)*night;
          const veil=layer.createRadialGradient(x,y,Math.max(0,radius-fade),x,y,Math.max(.01,radius));
          veil.addColorStop(0,'rgba(0,0,0,'+Math.min(1,radius/fade)+')');
          veil.addColorStop(1,'rgba(0,0,0,0)');
          layer.save();layer.globalCompositeOperation='destination-in';layer.fillStyle=veil;layer.fillRect(0,0,w,h);layer.restore();
          c.drawImage(ocean,0,0)
        }
      }
      if(enter>0&&p<.683){
        const goal=base+534*factor;
        const by=mix(y+s*(.08+.23*(1-enter)+.009*sin(t*1.04)),goal,settle);
        const bw=mix(s*(.25+.36*enter),341*factor,settle);
        const turn=(1-settle)*(-.285*(1-enter)-.071-.016*sin(.72*t));
        c.save();c.globalAlpha=enter;
        spot(c,x+s*.02,by+.345*bw,bw*.73,bw*.286,'#41210061',turn);
        bottle(c,x-par*s*.017*(1-settle),by,bw,turn,1450*(p-.23)*3+sin(t)*139-125);
        c.restore()
      }
      if(p>.645&&p<.717){
        c.save(); c.globalCompositeOperation='screen';
        c.globalAlpha=.85*ease(.645,.683,p)*(1-ease(.683,.717,p));
        const gy=base+534*factor;
        spot(c,x,gy,314*factor,281*factor,'#ffec9ff0');
        spot(c,x,gy-136*factor,400*factor,13*factor,'#fff7c4fd');
        c.restore()
      }
      scatter(c,x,y,s,t,p,ease(.08,.24,p)*(1-ease(.561,.76,p)),true,par);
      if(night>0&&night<1){
        c.save();c.globalCompositeOperation='screen';c.globalAlpha=sin(night*PI)*.78;
        spot(c,x,base+493*factor,.51*w,h*.035,'#fffde1cf');
        spot(c,x,base+493*factor,.29*w,h*.145,'#ffd485b0');c.restore()
      }
    }
    if(p>.49){c.save();jardim(c,x,y,s,t,p,par,false,mobile);c.restore()}
    jardim(c,x,y,s,t,p,par,true,mobile);
    atmosphere(c,w,h,t,p,x,y,s)
  }
  draw.liberar=()=>{sky=studio=ocean=glass=glass2=espelho=petalos=null};
  return draw
}
