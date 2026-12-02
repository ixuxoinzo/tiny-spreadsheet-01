import f from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,B=-25569*864e5,j='#VALUE!',u='#NUM!',w='#N/A',d='#DIV/0!';
function E(c){throw{e:c}}
function N(v){if(v==null)return 0;if(typeof v!='string')return+v;let t=v.trim(),x=t.replace(/%$/,'').trim(),n=+x,p=x.length<t.length;if(x===''||n!=n||/[^\d.e+-]/i.test(x))E(j);return p?n/100:n}
function T(v){return typeof v=='number'?''+(+v.toPrecision(15)):v==null?'':typeof v=='string'?v:v?'TRUE':'FALSE'}
function L(v){if(typeof v!='string')return v==null?false:typeof v=='boolean'?v:v!==0;return{true:true,false:false}[v.toLowerCase()]??E(j)}
function G(v){return Math.trunc(N(v))}
function Y(v){return typeof v=='number'?0:typeof v=='string'?1:2}
function C(a,b){let z=[0,'',false];if(a===null)a=z[Y(b)];if(b===null)b=z[Y(a)];let x=Y(a),y=Y(b);if(x!==y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}if(x==2)return a===b?0:a?1:-1;return a<b?-1:a>b?1:0}
function K(c,r){return String.fromCharCode(65+c)+r}
let F='',p=0;
function S(){while(F[p]==' ')p++}
function R(){let m=/^\$?([A-Z])\$?(\d+)/i.exec(F.slice(p));if(!m)return null;p+=m[0].length;return m[1].toUpperCase()+ +m[2]}
function P(){S();let s=F.slice(p),c=F[p];
if(c=='('){p++;let e=X(1);if(F[p]==')')p++;return e}
if(c=='"'){let m=/^"((?:[^"]|"")*)"/.exec(s);p+=m[0].length;return['s',m[1].replace(/""/g,'"')]}
if(c>'/'&&c<':'){let m=/^\d+(\.\d*)?/.exec(s);p+=m[0].length;return['n',+m[0]]}
let r=R();
if(r){S();if(F[p]==':'){p++;let r2=R();if(r2)return['g',r,r2]}return['r',r]}
let m,nm=(m=/[a-z]\w*/i.exec(s))?(p+=m[0].length,m[0].toUpperCase()):'';S();
if(F[p]=='('){p++;let a=[];S();if(F[p]!=')')for(;;){a.push(X(1));S();if(F[p]!=',')break;p++}if(F[p]==')')p++;return['c',nm,a]}
if(nm=='TRUE'||nm=='FALSE')return['b',nm=='TRUE'];
return['m']}
function U(){S();if('+-'.includes(F[p]))return['u',F[p++],U()];let l=P();for(S();F[p]=='%';S()){p++;l=['%',l]}return l}
function X(m){let l=U();for(;;){S();let o=F.slice(p,p+2);if(o!='<>'&&o!='<='&&o!='>='){o=F[p];if(!'+-*/^&=<>'.includes(o))break}let q=[2,3,3,4,4,5]['&+-*/^'.indexOf(o)]||1;if(q<m)break;p+=o.length;l=['o',o,l,X(q+1)]}return l}
let D=new Map(),M=new Map(),Z=new Set();
function V(k){if(Z.has(k))E('#CIRC!');if(M.has(k))return M.get(k);let c=D.get(k),v=c?c.f?ev(c.f):c.v:null;M.set(k,v);return v}
function H(a){if(a[0]!='r'&&a[0]!='g')return null;let s=k=>[k.charCodeAt()-65,+k.slice(1)],[x1,y1]=s(a[1]);if(a[0]=='r')return[x1,y1,x1,y1];let[x2,y2]=s(a[2]);return[x1<x2?x1:x2,y1<y2?y1:y2,x1>x2?x1:x2,y1>y2?y1:y2]}
function J(a){let d=H(a);if(!d)return null;let o=[];for(let r=d[1];r<=d[3];r++)for(let c=d[0];c<=d[2];c++)o.push(K(c,r));return o}
function vv(ks){return ks.map(k=>{try{return V(k)}catch(e){return e}})}
function W(dm){return vv(J(['g',K(dm[0],dm[1]),K(dm[2],dm[3])]))}
function Q(v,vs,t){let b=-1;for(let k of vs.keys()){let c=vs[k];if(typeof c=='object'||typeof c!==typeof v)continue;let d=C(c,v);if(t?(t>0?d<=0:d>=0):!d){if(!t)return k;b=k}else if(t)break}return b}
function A(o,x,y){if(o=='/'&&y==0)E(d);if(o=='^'){if(x==0){if(!y)E(u);if(y<0)E(d)}let r=Math.pow(x,y);if(isNaN(r)||!isFinite(r))E(u);return r==0?0:r}let r=o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:x/y;if(!isFinite(r))E(u);return r==0?0:r}
function ag(nm,A){let ns=[],cnt=0,tx='';
for(let a of A){let cs=J(a),vs;
if(cs)vs=vv(cs);
else{try{vs=[ev(a)]}catch(e){if(nm=='COUNT')vs=[];else throw e}}
for(let v of vs){if(v&&typeof v=='object'){if(nm=='COUNT')continue;E(v.e)}
if(nm=='COUNT'){if(typeof v=='number'||typeof v=='boolean'&&!cs)cnt++;else if(typeof v=='string'&&!cs)try{N(v);cnt++}catch(e){}}
else if(nm=='CONCAT')tx+=T(v);
else if(typeof v=='number')ns.push(v);
else if(!cs)ns.push(N(v))}}
if(nm=='COUNT')return cnt;if(nm=='CONCAT')return tx;
if(nm=='MIN'||nm=='MAX')return ns.length?Math[nm=='MIN'?'min':'max'](...ns):0;
let s=ns.reduce((a,b)=>a+b,0);if(!isFinite(s))E(u);
if(nm=='AVERAGE')return ns.length?s/ns.length:E(d);
return s==0?0:s}
function vr(A){let v=ev(A[0]);if(v===null)E(w);let dm=H(A[1]);if(!dm)E(j);return[v,dm]}
function n(A,a,b){if(A.length<a||A.length>b)E(j)}
function fn(nm,A){
if(nm=='IF'){n(A,2,3);if(L(ev(A[0])))return ev(A[1]);if(A.length==3)return ev(A[2]);return false}
if(/^(SUM|AVERAGE|MIN|MAX|COUNT|CONCAT)$/.test(nm))return ag(nm,A);
if(nm=='VLOOKUP'){n(A,3,4);let[v,dm]=vr(A),col=G(ev(A[2])),ap=A.length==4?L(ev(A[3])):true;if(col<1)E(j);if(col>dm[2]-dm[0]+1)E('#REF!');let ps=Q(v,W([dm[0],dm[1],dm[0],dm[3]]),ap?1:0);if(ps<0)E(w);return V(K(dm[0]+col-1,dm[1]+ps))}
if(nm=='INDEX'){n(A,2,3);let dm=H(A[0]),row,col=1;if(!dm)E(j);let w2=dm[2]-dm[0]+1,h=dm[3]-dm[1]+1;row=G(ev(A[1]));if(A.length==3)col=G(ev(A[2]));else if(h==1&&w2>1){col=row;row=1}if(row<1||col<1)E(j);if(row>h||col>w2)E('#REF!');return V(K(dm[0]+col-1,dm[1]+row-1))}
if(nm=='MATCH'){n(A,2,3);let[v,dm]=vr(A),t=1;if(A.length==3){let tv=G(ev(A[2]));t=tv>0?1:tv<0?-1:0}if(dm[3]>dm[1]&&dm[2]>dm[0])E(w);let ps=Q(v,W(dm),t);return ps<0?E(w):ps+1}
if(nm=='LEFT'||nm=='RIGHT'){n(A,1,2);let s=T(ev(A[0])),m=A.length==2?G(ev(A[1])):1;if(m<0)E(j);return nm=='LEFT'?s.slice(0,m):s.slice(Math.max(0,s.length-m))}
if(nm=='LEN'){n(A,1,1);return T(ev(A[0])).length}
if(nm=='DATE'){n(A,3,3);let[y,m,d]=A.map(a=>G(ev(a)));if(y<1900||y>9999)E(u);let s=Math.round((Date.UTC(y,m-1,d)-B)/864e5);return s<61||s>2958465?E(u):s}
if(/^(YEAR|MONTH|DAY)$/.test(nm)){n(A,1,1);let q=Math.floor(N(ev(A[0])));if(q<61||q>2958465)E(u);let dt=new Date(B+q*864e5);return nm=='YEAR'?dt.getUTCFullYear():nm=='MONTH'?dt.getUTCMonth()+1:dt.getUTCDate()}
E('#NAME?')}
function ev(n){let t=n[0];
if('nsb'.includes(t))return n[1];
if(t=='m')E('#NAME?');
if(t=='r')return V(n[1]);
if(t=='g')E(j);
if(t=='%')return N(ev(n[1]))/100;
if(t=='u'){let v=ev(n[2]);if(n[1]=='+')return v;return -N(v)||0}
if(t=='o'){let a=ev(n[2]),b=ev(n[3]),o=n[1];
if(o=='&')return T(a)+T(b);
if('<=>'.includes(o[0])){let d=C(a,b);return{'=':d==0,'<>':d!=0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[o]}
return A(o,N(a),N(b))}
if(t=='c')return fn(n[1],n[2]);
E(j)}
function cl(n,s){if(!Array.isArray(n))return;if(n[0]=='r'){if(D.get(n[1])?.f)s.add(n[1])}else if(n[0]=='g'){for(let k of J(n))if(D.get(k)?.f)s.add(k)}else for(let x of n)cl(x,s)}
function fm(v){return v==null?'0':typeof v=='object'?v.e||'#VALUE!':typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':''+(v||0)}
for(let id of f.readdirSync(I).sort()){
D=new Map();M=new Map();Z=new Set();let o=[];
for(let l of f.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){let[r,t]=l.split('\t'),c;if(t==null)continue;
c=t[0]=='='?(F=t.slice(1),p=0,o.push(r),{f:X(1)}):t[0]=="'"?{v:t.slice(1)}:t=='TRUE'||t=='FALSE'?{v:t=='TRUE'}:/^-?\d+(\.\d+)?$/.test(t)?{v:+t}:{v:t};
D.set(r,c)}
for(let r of o){let e=new Set([r]),w=[r];while(w.length){let k=w.pop(),s=new Set();cl(D.get(k).f,s);for(let q of s)if(q==r)Z.add(r);else if(!e.has(q)){e.add(q);w.push(q)}}}
let u=o.map(r=>{let v;try{v=V(r)}catch(e){v=e}return r+'\t'+fm(v)+'\n'}).join(''),d=O+'/'+id;f.mkdirSync(d,{recursive:true});
f.writeFileSync(d+'/values.txt',u)}
