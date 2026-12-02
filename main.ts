import fs from'node:fs';
const[q0,q1,q2,q3,q4,q5,q6]='VALUE!|N/A|REF!|NUM!|DIV/0!|CIRC!|NAME?'.split('|').map(x=>'\x01#'+x);
const er=v=>v?.[0]=='\x01',nm=v=>v===+v,st=v=>v===v+'',bl=v=>v===!0||v===!1;
const Z=isFinite,U=Math.min,W=Math.max;
const tn=v=>{if(er(v))throw v;if(nm(v))return v;if(v==null)return 0;if(bl(v))return v?1:0;let t=v.trim(),p=/%$/.test(t);if(p)t=t.slice(0,-1).trim();if(/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(t))return +t/(p?100:1);throw q0};
const tx=v=>v==null?'':st(v)?v:bl(v)?v?'TRUE':'FALSE':''+v.toPrecision(15)*1;
const tb=v=>bl(v)?v:nm(v)?v!=0:v==null?!1:({true:!0,false:!1}[v.toLowerCase()]??(()=>{throw q0})());
const rk=v=>nm(v)?0:st(v)?1:2,zv=v=>[0,'',!1][rk(v)];
const cm=(a,c)=>{a=a??zv(c);c=c??zv(a);let x=rk(a),y=rk(c);if(x!=y)return x-y;if(x==1)a=a.toLowerCase(),c=c.toLowerCase();return(a>c)-(a<c)};
let T,P,bk,cy,mm;
const LV=[['<=','>=','<>','=','<','>'],['&'],['+','-'],['*','/'],['^']],RR=/^\$?([A-Z])\$?([1-9]\d{0,2})$/,TK=/^[A-Za-z$][A-Za-z0-9$_]*/;
const cc=t=>(t.charCodeAt(0)&31)-1;
function rf(){let m=TK.exec(T.slice(P)),q;if(!m||!(q=RR.exec(m[0].toUpperCase())))return 0;P+=m[0].length;return[cc(q[1]),+q[2]]}
function ws(){while(T[P]==' ')P++}
function pe(l){if(l==5){ws();let c=T[P];if(/[+-]/.test(c)){P++;return['u',c,pe(5)]}return pp()}let a=pe(l+1),o;for(;;){ws();o=LV[l].find(q=>T.startsWith(q,P));if(!o)return a;P+=o.length;a=[o,a,pe(l+1)]}}
function pp(){ws();let c=T[P],m,R=T.slice(P),a;if(/\d/.test(c)){m=/^\d*\.?\d+/.exec(R);P+=m[0].length;a=['d',+m[0]]}else if(c=='"'){m=/^"((?:[^"]|"")*)"/.exec(R);P+=m[0].length;a=['t',m[1].replace(/""/g,'"')]}else if(c&&/[A-Za-z$]/.test(c)){m=TK.exec(R);P+=m[0].length;let w=m[0].toUpperCase();ws();if(T[P]=='('){P++;let g=[];ws();if(T[P]!=')')do{g.push(pe(0));ws()}while(T[P]==','&&P++);P++;a=['k',w,g]}else if(w=='TRUE'||w=='FALSE')a=['o',w=='TRUE'];else if(m=RR.exec(w)){a=['f',cc(m[1]),+m[2]];ws();if(T[P]==':'){P++;ws();let z=rf();a=z?['g',...a.slice(1),...z]:['X']}}else a=['X']}else if(c=='('){P++;a=pe(0);ws();P++}else a=['X'];for(ws();T[P]=='%';P++,ws())a=['u','%',a];return a}
const box=([t,p,q,r,s])=>t=='f'?[p,q,p,q]:t=='g'?[U(p,r),U(q,s),W(p,r),W(q,s)]:null;
function wk(a,s){if(!Array.isArray(a))return;let g=box(a);if(g){for(let r=g[1];r<=g[3];r++)for(let c=g[0];c<=g[2];c++)s.push(c*1000+r)}else for(let x of a)wk(x,s)}
function cyc(s){let seen=new Set([s]),q=[s];while(q.length){let k=q.pop(),r=[];wk(bk[k].f,r);for(let m of r)if(bk[m]?.f){if(m==s)return!0;if(!seen.has(m))seen.add(m),q.push(m)}}return!1}
function cv(k){let c=bk[k];if(!c||!c.f)return c?c.v:null;if(cy[k])throw q5;if(k in mm){let m=mm[k];if(er(m))throw m;return m}try{let v=ev(c.f);if(er(v))return v;mm[k]=v;return v}catch(x){if(er(x))mm[k]=x;throw x}}
function rc(a){let g=box(a);if(!g)return null;let v=[];for(let r=g[1];r<=g[3];r++)for(let c=g[0];c<=g[2];c++)try{v.push(cv(c*1000+r))}catch(x){v.push(x)}return{w:g[2]-g[0]+1,h:g[3]-g[1]+1,a:v}}
function lk(v,l,t){let p=-1;for(let i=0;i<l.length;i++){let c=l[i];if(c==null||er(c)||rk(c)!=rk(v))continue;let k=cm(c,v);if(!t&&!k)return i;if(t&&k*t>0)break;if(t)p=i}return p}
function ev(a){let o=a[0];if('dto'.includes(o))return a[1];if(o=='X')throw q6;if(o=='f')return cv(a[1]*1000+a[2]);if(o=='g')throw q0;if(o=='u'){if(a[1]=='+')return ev(a[2]);let v=tn(ev(a[2]));return a[1]=='%'?v/100:-v||0}if(o=='k')return fn(a);return op(a)}
function op(a){let o=a[0],x=ev(a[1]),z;if('+-*/^'.includes(o))x=tn(x);let y=ev(a[2]);if(o=='&')return tx(x)+tx(y);if(!'+-*/^'.includes(o)){let k=cm(x,y);return o=='='?!k:o=='<>'?!!k:o=='<'?k<0:o=='>'?k>0:o=='<='?k<=0:k>=0}y=tn(y);if(o=='^'){if(!x&&!y)throw q3;if(!x&&y<0)throw q4;if((z=x**y)!=z||!Z(z))throw q3;return z}if(o=='/'&&!y)throw q4;if(!Z(z=o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:x/y))throw q3;return z}
function ag(g,m){let s=0,n=0,x=1/0,y=-x;for(let q of g){let c=rc(q),a=c?c.a:[tn(ev(q))];for(let v of a){if(er(v))throw v;if(c&&!nm(v))continue;s+=v;n++;x=U(x,v);y=W(y,v)}}if(!m){if(!Z(s))throw q3;return s}if(m==1){if(!n)throw q4;if(!Z(s/n))throw q3;return s/n}return n?(m==2?x:y):0}
function ct(g){let n=0;for(let q of g){let c=rc(q);if(c){for(let v of c.a)if(nm(v))n++}else{try{let v=ev(q);if(nm(v)||bl(v))n++;else if(st(v))tn(v),n++;}catch{}}}return n}
function kx(g){let o='';for(let q of g){let c=rc(q),a=c?c.a:[ev(q)];for(let v of a){if(er(v))throw v;o+=tx(v)}}return o}
const gi=x=>Math.trunc(tn(ev(x)));
function fn(a){let w=a[1],g=a[2],A=g.length;
let j=['SUM','AVERAGE','MIN','MAX'].indexOf(w);if(j>=0)return ag(g,j)
if(w=='COUNT')return ct(g);if(w=='CONCAT')return kx(g)
if(w=='IF'){if(A<2||A>3)throw q0;if(tb(ev(g[0])))return ev(g[1]);if(A>2)return ev(g[2]);return!1}
if(w=='VLOOKUP'){if(A<3||A>4)throw q0;let v=ev(g[0]);if(v==null)throw q1;let t=rc(g[1]);if(!t)throw q0;let c=gi(g[2]),ap=A>3?tb(ev(g[3])):!0;if(c<1)throw q0;if(c>t.w)throw q2;let p=lk(v,t.a.filter((_,i)=>!(i%t.w)),+ap);if(p<0)throw q1;let z=t.a[p*t.w+c-1];if(er(z))throw z;return z}
if(w=='INDEX'){if(A<2||A>3)throw q0;let t=rc(g[0]);if(!t)throw q0;let r=gi(g[1]),c=1;if(A==3)c=gi(g[2]);else if(t.h==1&&t.w>1){c=r;r=1}if(r<1||c<1)throw q0;if(r>t.h||c>t.w)throw q2;let z=t.a[(r-1)*t.w+c-1];if(er(z))throw z;return z}
if(w=='MATCH'){if(A<2||A>3)throw q0;let v=ev(g[0]);if(v==null)throw q1;let t=rc(g[1]);if(!t)throw q0;let y=Math.sign(A>2?gi(g[2]):1);if(t.h>1&&t.w>1)throw q1;let p=lk(v,t.a,y);if(p<0)throw q1;return p+1}
if(w=='LEFT'||w=='RIGHT'){if(!A||A>2)throw q0;let s=tx(ev(g[0])),m=A>1?gi(g[1]):1;if(m<0)throw q0;return w=='LEFT'?s.slice(0,m):m?s.slice(-m):''}
if(w=='LEN'){if(A!=1)throw q0;return tx(ev(g[0])).length}
if(w=='DATE'){if(A!=3)throw q0;let y=gi(g[0]),m=gi(g[1]),d=gi(g[2]);if(y<1900||y>9999)throw q3;let s=(Date.UTC(y,m-1,d)+22091616e5)/864e5;if(!(s>=61&&s<=2958465))throw q3;return s}
let y2=['YEAR','MONTH','DAY'].indexOf(w);if(y2>=0){if(A!=1)throw q0;let s=Math.floor(tn(ev(g[0])));if(!(s>=61&&s<=2958465))throw q3;let d=new Date(s*864e5-22091616e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][y2]}
throw q6}
const fm=v=>v==null?'0':nm(v)?''+v:er(v)?v.slice(1):st(v)?JSON.stringify(v):v?'TRUE':'FALSE';
const{MAKEFUN_INPUT_DIR:IN='/input',MAKEFUN_OUTPUT_DIR:OU='/output'}=process.env;
for(let i of fs.readdirSync(IN)){let w;try{w=fs.readFileSync(IN+'/'+i+'/workbook.txt','utf8')}catch{continue}
bk={};mm={};let od=[];for(let ln of w.split('\n'))if(ln){let[a,b]=ln.split('\t'),c=cc(a),r=+a.slice(1),k=c*1000+r;
if(b[0]=='='){T=b.slice(1);P=0;let f=pe(0);ws();if(P<T.length)f=['X'];bk[k]={f,r:a};od.push(k)}else bk[k]={v:b[0]=="'"?b.slice(1):b=='TRUE'?!0:b=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(b)?+b:b}}
cy={};for(let k of od)if(cyc(k))cy[k]=1;
let o='';for(let k of od){let v;try{v=cv(k)}catch(x){v=x}o+=bk[k].r+'\t'+fm(v)+'\n'}
fs.mkdirSync(OU+'/'+i,{recursive:!0});fs.writeFileSync(OU+'/'+i+'/values.txt',o)}
