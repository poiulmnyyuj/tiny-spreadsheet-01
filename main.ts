import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',E=c=>({e:c}),e=v=>v&&v.e;
const N=v=>v==null?0:typeof v=='number'?v:typeof v=='boolean'?v?1:0:e(v)?v:(t=>/^[+-]?(\d*\.?\d+)([eE][+-]?\d+)?%?$/.test(t)?parseFloat(t)*(t.endsWith('%')?.01:1):E('#VALUE!'))(String(v).trim());
const T=v=>v==null?'':typeof v=='string'?v:typeof v=='boolean'?v?'TRUE':'FALSE':e(v)?v:String(+v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:typeof v=='number'?v!==0:v==null?false:e(v)?v:(s=>s=='TRUE'?true:s=='FALSE'?false:E('#VALUE!'))(String(v).toUpperCase());
const J=v=>(n=>e(n)?n:Math.trunc(n))(N(v));
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const C=(a,b)=>{let d=v=>typeof v=='number'?0:typeof v=='string'?'':false;a=a??d(b);b=b??d(a);let x=R(a),y=R(b);if(x!=y)return x<y?-1:1;if(typeof a=='number')return a<b?-1:a>b?1:0;if(typeof a=='string')return a.toLowerCase()<b.toLowerCase()?-1:a.toLowerCase()>b.toLowerCase()?1:0;return a==b?0:a?1:-1};
const P=r=>[r.charCodeAt(0)-64,+r.slice(1)];
const Q=(c,r)=>String.fromCharCode(64+c)+r;
const G=n=>{if(n[0]=='r')return[n[1]];if(n[0]!='g')return null;let[a,b]=[P(n[1]),P(n[2])],x=Math.min(a[0],b[0]),X=Math.max(a[0],b[0]),y=Math.min(a[1],b[1]),Y=Math.max(a[1],b[1]),o=[];for(let j=y;j<=Y;j++)for(let i=x;i<=X;i++)o.push(Q(i,j));return o};
const L=(v,cs,t)=>{let f=-1;for(let i=0;i<cs.length;i++){let c=cs[i];if(c==null||e(c)||typeof c!=typeof v)continue;let d=C(c,v);if(t==0){if(d==0)return i}else{if(t==1?d>0:d<0)break;f=i}}return f};
const Z=cs=>{let[a,b]=[P(cs[0]),P(cs[cs.length-1])];return[Math.abs(b[0]-a[0])+1,Math.abs(b[1]-a[1])+1,Math.min(a[0],b[0]),Math.min(a[1],b[1])]};
function K(s){let t=[];for(let m of s.matchAll(/"((?:[^"]|"")*)"|\$?([A-Za-z])\$?(\d+)|([A-Za-z]+)|(\d+\.?\d*)|(<>|<=|>=|[^\s])/g)){if(m[1]!=null)t.push(['s',m[1].replace(/""/g,'"')]);else if(m[2])t.push(['r',m[2].toUpperCase()+m[3]]);else if(m[4])t.push(['i',m[4].toUpperCase()]);else if(m[5])t.push(['n',+m[5]]);else t.push(['o',m[6]])}return t}
function A(s){let t=K(s),p=0;const q=()=>t[p],x=()=>t[p++],O=v=>q()&&q()[0]=='o'&&q()[1]==v;
function r(){let n=q();if(!n)return['b',''];if(n[0]=='n'||n[0]=='s'){x();return n}if(n[0]=='r'){x();if(O(':')){x();return['g',n[1],x()[1]]}return n}if(n[0]=='i'){x();let w=n[1];if(O('(')){x();let a=[];while(q()&&!O(')')){a.push(c(0));if(O(','))x()}if(q())x();return['c',w,a]}return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['b',w]}if(O('(')){x();let v=c(0);if(q())x();return v}x();return['b','']}
function u(){if(O('-')){x();return['u','-',u()]}if(O('+')){x();return u()}let v=r();while(O('%')){x();v=['p',v]}return v}
const LV=[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^']];
function c(lv){if(lv==5)return u();let l=c(lv+1);while(q()&&q()[0]=='o'&&LV[lv].includes(q()[1])){let o=x()[1];l=['o',o,l,c(lv+1)]}return l}
return c(0)}
function V(n,g){let k=n[0];if(k=='n'||k=='s'||k=='l')return n[1];if(k=='r')return g(n[1]);if(k=='g'||k=='b')return E(k<'c'?'#NAME?':'#VALUE!');if(k=='p'||k=='u'){let v=N(V(n[k=='p'?1:2],g));return e(v)?v:k=='p'?v/100:-v}
if(k=='o'){let a=V(n[2],g);if(e(a))return a;let b=V(n[3],g);if(e(b))return b;let o=n[1];if(o=='&'){let x=T(a),y=T(b);return e(x)?x:e(y)?y:x+y}if(o=='='||o=='<>'||o=='<'||o=='>'||o=='<='||o=='>='){let d=C(a,b);return o=='='?d==0:o=='<>'?d!=0:o=='<'?d<0:o=='>'?d>0:o=='<='?d<=0:d>=0}let x=N(a),y=N(b);if(e(x))return x;if(e(y))return y;if(o=='/'&&y==0)return E('#DIV/0!');if(o=='^'&&x==0&&y<=0)return E(y==0?'#NUM!':'#DIV/0!');let r=o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:o=='/'?x/y:Math.pow(x,y);return typeof r=='number'&&(!isFinite(r)||isNaN(r))?E('#NUM!'):r}
return W(n[1],n[2],g)}
function W(f,a,g){let S='SUM1AVERAGE1MIN1MAX1COUNT1IF2VLOOKUP3INDEX2MATCH2CONCAT1LEFT1RIGHT1LEN1DATE3YEAR1MONTH1DAY1',i=S.indexOf(f);if(i<0)return E('#NAME?');let nd=+S[i+f.length],mx=['SUM','AVERAGE','MIN','MAX','COUNT','CONCAT'].includes(f)?99:{IF:3,VLOOKUP:4,INDEX:3,MATCH:3,LEFT:2,RIGHT:2}[f]??nd;if(a.length<nd||a.length>mx)return E('#VALUE!');
if(f=='IF'){let c=B(V(a[0],g));return e(c)?c:c?V(a[1],g):a.length>2?V(a[2],g):false}
if(f=='SUM'||f=='AVERAGE'||f=='MIN'||f=='MAX'){let s=0,c=0,mn=1/0,X=-1/0,u=v=>{s+=v;c++;mn=Math.min(mn,v);X=Math.max(X,v)};for(let x of a){let cs=G(x);if(cs)for(let r of cs){let v=g(r);if(e(v))return v;if(typeof v=='number')u(v)}else{let v=N(V(x,g));if(e(v))return v;u(v)}}if(!isFinite(s))return E('#NUM!');return f=='SUM'?s:f=='AVERAGE'?c?s/c:E('#DIV/0!'):c?f=='MIN'?mn:X:0}
if(f=='COUNT'){let c=0;for(let x of a){let cs=G(x);if(cs){for(let r of cs)if(typeof g(r)=='number')c++}else{let v=V(x,g);if(v!=null&&!e(v)&&(typeof v!='string'||!e(N(v))))c++}}return c}
if(f=='CONCAT'){let s='',bad=0,ap=v=>{if(bad)return;if(e(v)){bad=v;return}let t=T(v);if(e(t))bad=t;else s+=t};for(let x of a){let cs=G(x);if(cs)for(let r of cs)ap(g(r));else ap(V(x,g))}return bad||s}
if(f=='LEFT'||f=='RIGHT'){let t=T(V(a[0],g));if(e(t))return t;let n=a.length>1?J(V(a[1],g)):1;if(e(n))return n;if(n<0)return E('#VALUE!');return f=='LEFT'?t.slice(0,n):t.slice(t.length-n)}
if(f=='LEN'){let t=T(V(a[0],g));return e(t)?t:t.length}
if(f=='DATE'){let[y,m,d]=a.map(x=>J(V(x,g)));if(e(y)||e(m)||e(d))return e(y)?y:e(m)?m:d;if(y<1900||y>9999)return E('#NUM!');let s=Math.floor((Date.UTC(y,m-1,d)-Date.UTC(1899,11,30))/864e5);return s<61||s>2958465?E('#NUM!'):s}
if(f=='YEAR'||f=='MONTH'||f=='DAY'){let s=J(V(a[0],g));if(e(s))return s;if(s<61||s>2958465)return E('#NUM!');let d=new Date(Date.UTC(1899,11,30)+s*864e5);return f=='YEAR'?d.getUTCFullYear():f=='MONTH'?d.getUTCMonth()+1:d.getUTCDate()}
if(f=='VLOOKUP'){let v=V(a[0],g);if(e(v))return v;if(v==null)return E('#N/A');let cs=G(a[1]);if(!cs)return E('#VALUE!');let col=J(V(a[2],g));if(e(col))return col;let ap=a.length>3?B(V(a[3],g)):true;if(e(ap))return ap;let[w,h,x0,y0]=Z(cs);if(col<1)return E('#VALUE!');if(col>w)return E('#REF!');let i=L(v,cs.filter((_,k)=>k%w==0).map(r=>g(r)),ap?1:0);return i<0?E('#N/A'):g(Q(x0+col-1,y0+i))}
if(f=='INDEX'){let cs=G(a[0]);if(!cs)return E('#VALUE!');let[w,h,x0,y0]=Z(cs),r=J(V(a[1],g)),c2=a.length>2?J(V(a[2],g)):1;if(a.length==2&&h==1&&w>1){c2=r;r=1}if(e(r)||e(c2))return e(r)?r:c2;if(r<1||c2<1)return E('#VALUE!');if(r>h||c2>w)return E('#REF!');return g(Q(x0+c2-1,y0+r-1))}
if(f=='MATCH'){let v=V(a[0],g);if(e(v))return v;if(v==null)return E('#N/A');let cs=G(a[1]);if(!cs)return E('#VALUE!');let ty=a.length>2?J(V(a[2],g)):1;if(e(ty))return ty;ty=ty>0?1:ty<0?-1:0;let[w,h]=Z(cs);if(h>1&&w>1)return E('#N/A');let i=L(v,cs.map(r=>g(r)),ty);return i<0?E('#N/A'):i+1}
return E('#VALUE!')}
for(const id of readdirSync(I).sort()){let M=new Map(),Y=[],m=new Map(),s=new Set();
for(let l of readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){if(!l.includes('\t'))continue;let[rf,ct]=l.split('\t');Y.push(rf);M.set(rf,ct[0]=='='?{a:A(ct.slice(1))}:ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:/^-?\d*\.?\d+$/.test(ct)?+ct:ct)}
const get=r=>{if(!M.has(r))return null;let v=M.get(r);if(typeof v!='object')return v;if(m.has(r))return m.get(r);if(s.has(r))return E('#CIRC!');s.add(r);let z=V(v.a,get);s.delete(r);return m.set(r,z),z};
let o=[];for(let rf of Y){let v=M.get(rf);if(v&&typeof v=='object'){let z=get(rf);o.push(rf+'\t'+(z==null?'0':typeof z=='number'?String(z):typeof z=='string'?JSON.stringify(z):typeof z=='boolean'?z?'TRUE':'FALSE':z.e)+'\n')}}mkdirSync(O+'/'+id,{recursive:true});writeFileSync(O+'/'+id+'/values.txt',o.join(''))}
