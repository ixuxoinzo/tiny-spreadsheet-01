import*as fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',B=Date.UTC(1899,11,30);
function E(c){throw{e:c}}
function toNum(v){if(v==null)return 0;if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;let t=v.trim();if(!/^[+-]?(\d*\.?\d+|\d+\.)([eE][+-]?\d+)?\s*%?$/.test(t))E('#VALUE!');if(t.endsWith('%'))return+t.slice(0,-1)/100;return+t}
function toTxt(v){if(typeof v!='number')return v==null?'':typeof v=='string'?v:v?'TRUE':'FALSE';return''+(+v.toPrecision(15))}
function toBol(v){if(typeof v!='string')return v==null?false:typeof v=='boolean'?v:v!==0;return{true:true,false:false}[v.toLowerCase()]??E('#VALUE!')}
function toInt(v){return Math.trunc(toNum(v))}
function typ(v){return typeof v=='number'?0:typeof v=='string'?1:2}
function cmp(a,b){if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;let x=typ(a),y=typ(b);if(x!==y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}if(x==2)return a===b?0:a?1:-1;return a<b?-1:a>b?1:0}
function key(c,r){return String.fromCharCode(65+c)+r}
let F='',p=0;
function sk(){while(F[p]==' ')p++}
function refTok(){let m=/^\$?([A-Za-z])\$?(\d+)/.exec(F.slice(p));if(!m)return null;p+=m[0].length;return m[1].toUpperCase()+ +m[2]}
function pr(){sk();let c=F[p];
 if(c=='('){p++;let e=ex(1);if(F[p]==')')p++;return e}
 if(c=='"'){let m=/^"((?:[^"]|"")*)"/.exec(F.slice(p));p+=m[0].length;return['s',m[1].replace(/""/g,'"')]}
 if(c>='0'&&c<='9'){let m=/^\d+(\.\d*)?/.exec(F.slice(p));p+=m[0].length;return['n',+m[0]]}
 let r=refTok();
 if(r){sk();if(F[p]==':'){p++;let r2=refTok();if(r2)return['g',r,r2]}return['r',r]}
 let m=/[A-Za-z]\w*/.exec(F.slice(p)),nm=m?m[0].toUpperCase():'';if(m)p+=m[0].length;sk();
 if(F[p]=='('){p++;let a=[];sk();if(F[p]!=')')for(;;){a.push(ex(1));sk();if(F[p]!=',')break;p++}if(F[p]==')')p++;return['c',nm,a]}
 if(nm=='TRUE')return['b',true];
 if(nm=='FALSE')return['b',false];
 return['m']}
function un(){sk();if('+-'.includes(F[p]))return['u',F[p++],un()];let l=pr();for(sk();F[p]=='%';sk()){p++;l=['%',l]}return l}
function ex(m){let l=un();for(;;){sk();let o='';for(let s of'<> <= >= = < > & + - * / ^'.split(' '))if(F.startsWith(s,p)){o=s;break}if(!o)break;let q=o=='&'?2:o=='+'||o=='-'?3:o=='*'||o=='/'?4:o=='^'?5:1;if(q<m)break;p+=o.length;l=['o',o,l,ex(q+1)]}return l}
let CELLS=new Map(),MEMO=new Map(),CYC=new Set();
function val(k){if(CYC.has(k))E('#CIRC!');let v=MEMO.get(k);if(v!==undefined)return v;let c=CELLS.get(k);v=c?c.f?ev(c.f):c.v:null;MEMO.set(k,v);return v}
function rg(a){if(a[0]!='r'&&a[0]!='g')return null;let s=k=>[k.charCodeAt(0)-65,+k.slice(1)],[x1,y1]=s(a[1]);if(a[0]=='r')return[x1,y1,x1,y1];let[x2,y2]=s(a[2]);return[Math.min(x1,x2),Math.min(y1,y2),Math.max(x1,x2),Math.max(y1,y2)]}
function cellsOf(a){let d=rg(a);if(!d)return null;let o=[];for(let r=d[1];r<=d[3];r++)for(let c=d[0];c<=d[2];c++)o.push(key(c,r));return o}
function vsOf(dm){return cellsOf(['g',key(dm[0],dm[1]),key(dm[2],dm[3])]).map(k=>{try{return val(k)}catch(e){return e}})}
function lookup(v,vs,t){let b=-1;for(let k=0;k<vs.length;k++){let c=vs[k];if(typeof c=='object'||typeof c!==typeof v)continue;let d=cmp(c,v);if(t?(t>0?d<=0:d>=0):!d){if(!t)return k;b=k}else if(t)break}return b}
function ari(o,x,y){if(o=='/'&&y==0)E('#DIV/0!');if(o=='^'){if(x==0){if(!y)E('#NUM!');if(y<0)E('#DIV/0!')}let r=Math.pow(x,y);if(isNaN(r)||!isFinite(r))E('#NUM!');return r==0?0:r}let r=o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:x/y;if(!isFinite(r))E('#NUM!');return r==0?0:r}
function agg(nm,A){let ns=[],cnt=0,tx='';
 for(let a of A){let cs=cellsOf(a),vs;
  if(cs)vs=cs.map(k=>{try{return val(k)}catch(e){return e}});
  else if(nm=='COUNT'){try{vs=[ev(a)]}catch(e){vs=[]}}else vs=[ev(a)];
  for(let v of vs){if(v&&typeof v=='object'){if(nm=='COUNT')continue;E(v.e)}
   if(nm=='COUNT'){if(typeof v=='number'||typeof v=='boolean'&&!cs)cnt++;else if(typeof v=='string'&&!cs)try{toNum(v);cnt++}catch(e){}}
   else if(nm=='CONCAT')tx+=toTxt(v);
   else if(typeof v=='number')ns.push(v);
   else if(!cs)ns.push(toNum(v))}}
 if(nm=='COUNT')return cnt;if(nm=='CONCAT')return tx;
 if(nm=='MIN'||nm=='MAX')return ns.length?Math[nm=='MIN'?'min':'max'](...ns):0;
 let s=0;for(let x of ns)s+=x;if(!isFinite(s))E('#NUM!');
 if(nm=='AVERAGE')return ns.length?s/ns.length:E('#DIV/0!');
 return s==0?0:s}
function vr(A){let v=ev(A[0]);if(v===null)E('#N/A');let dm=rg(A[1]);if(!dm)E('#VALUE!');return[v,dm]}
function fn(nm,A){
 if(nm=='IF'){if(A.length<2||A.length>3)E('#VALUE!');if(toBol(ev(A[0])))return ev(A[1]);if(A.length==3)return ev(A[2]);return false}
 if(/^(SUM|AVERAGE|MIN|MAX|COUNT|CONCAT)$/.test(nm))return agg(nm,A);
 if(nm=='VLOOKUP'){if(A.length<3||A.length>4)E('#VALUE!');let[v,dm]=vr(A);let col=toInt(ev(A[2]));let ap=true;if(A.length==4)ap=toBol(ev(A[3]));if(col<1)E('#VALUE!');if(col>dm[2]-dm[0]+1)E('#REF!');let ps=lookup(v,vsOf([dm[0],dm[1],dm[0],dm[3]]),ap?1:0);if(ps<0)E('#N/A');return val(key(dm[0]+col-1,dm[1]+ps))}
 if(nm=='INDEX'){if(A.length<2||A.length>3)E('#VALUE!');let dm=rg(A[0]);if(!dm)E('#VALUE!');let w=dm[2]-dm[0]+1,h=dm[3]-dm[1]+1;let row=toInt(ev(A[1]));let col=1;if(A.length==3)col=toInt(ev(A[2]));else if(h==1&&w>1){col=row;row=1}if(row<1||col<1)E('#VALUE!');if(row>h||col>w)E('#REF!');return val(key(dm[0]+col-1,dm[1]+row-1))}
 if(nm=='MATCH'){if(A.length<2||A.length>3)E('#VALUE!');let[v,dm]=vr(A);let t=1;if(A.length==3){let tv=toInt(ev(A[2]));t=tv>0?1:tv<0?-1:0}if(dm[3]>dm[1]&&dm[2]>dm[0])E('#N/A');let ps=lookup(v,vsOf(dm),t);return ps<0?E('#N/A'):ps+1}
 if(nm=='LEFT'||nm=='RIGHT'){if(A.length<1||A.length>2)E('#VALUE!');let s=toTxt(ev(A[0]));let n=1;if(A.length==2)n=toInt(ev(A[1]));if(n<0)E('#VALUE!');return nm=='LEFT'?s.slice(0,n):s.slice(Math.max(0,s.length-n))}
 if(nm=='LEN'){if(A.length!=1)E('#VALUE!');return toTxt(ev(A[0])).length}
 if(nm=='DATE'){if(A.length!=3)E('#VALUE!');let[y,m,d]=A.map(a=>toInt(ev(a)));if(y<1900||y>9999)E('#NUM!');let s=Math.round((Date.UTC(y,m-1,d)-B)/864e5);return s<61||s>2958465?E('#NUM!'):s}
 if(/^(YEAR|MONTH|DAY)$/.test(nm)){if(A.length!=1)E('#VALUE!');let n=Math.floor(toNum(ev(A[0])));if(n<61||n>2958465)E('#NUM!');let dt=new Date(B+n*864e5);return nm=='YEAR'?dt.getUTCFullYear():nm=='MONTH'?dt.getUTCMonth()+1:dt.getUTCDate()}
 E('#NAME?')}
function ev(n){let t=n[0];
 if(t=='n'||t=='s'||t=='b')return n[1];
 if(t=='m')E('#NAME?');
 if(t=='r')return val(n[1]);
 if(t=='g')E('#VALUE!');
 if(t=='%')return toNum(ev(n[1]))/100;
 if(t=='u'){let v=ev(n[2]);if(n[1]=='+')return v;return -toNum(v)||0}
 if(t=='o'){let a=ev(n[2]),b=ev(n[3]),o=n[1];
  if(o=='&')return toTxt(a)+toTxt(b);
  if('<=>'.includes(o[0])){let d=cmp(a,b);return{'=':d==0,'<>':d!=0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[o]}
  return ari(o,toNum(a),toNum(b))}
 if(t=='c')return fn(n[1],n[2]);
 E('#VALUE!')}
function collect(n,s){if(!Array.isArray(n))return;if(n[0]=='r'){if(CELLS.get(n[1])?.f)s.add(n[1])}else if(n[0]=='g'){for(let k of cellsOf(n))if(CELLS.get(k)?.f)s.add(k)}else for(let x of n)collect(x,s)}
function fmt(v){if(v==null)return'0';if(typeof v=='object')return v.e||'#VALUE!';return typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(v==0?0:v)}
for(let id of fs.readdirSync(I).sort()){
 let L=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n');
 CELLS=new Map();MEMO=new Map();CYC=new Set();let order=[];
 for(let ln of L){let[ref,ct]=ln.split('\t');if(ct==null)continue;let cell;
  if(ct[0]=='='){F=ct.slice(1);p=0;cell={f:ex(1)};order.push(ref)}
  else if(ct[0]=="'")cell={v:ct.slice(1)};
  else if(ct=='TRUE'||ct=='FALSE')cell={v:ct=='TRUE'};
  else if(/^-?\d+(\.\d+)?$/.test(ct))cell={v:+ct};
  else cell={v:ct};
  CELLS.set(ref,cell)}
 for(let ref of order){let seen=new Set([ref]),st=[ref];while(st.length){let k=st.pop(),s=new Set();collect(CELLS.get(k).f,s);for(let q of s){if(q==ref){CYC.add(ref);st=[];break}if(!seen.has(q)){seen.add(q);st.push(q)}}}}
 let out=order.map(ref=>{let v;try{v=val(ref)}catch(e){v=e}return ref+'\t'+fmt(v)+'\n'}).join('');
 let d=O+'/'+id;fs.mkdirSync(d,{recursive:true});
 fs.writeFileSync(d+'/values.txt',out)}
