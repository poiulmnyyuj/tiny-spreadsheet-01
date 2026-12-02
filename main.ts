import f from"node:fs";
const I=process.env.MAKEFUN_INPUT_DIR||"/input",U=process.env.MAKEFUN_OUTPUT_DIR||"/output";
const e=x=>({e:x}),er=v=>v?.e,fin=x=>Number.isFinite(x)?x:e("#NUM!");
const K=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|(\w[\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const z=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){let t=[],m;K.lastIndex=0;while(K.lastIndex<s.length&&(m=K.exec(s)))t.push(m);let i=0;const o=v=>t[i]&&t[i][5]==v,B=(n,a)=>()=>{let x=n();while(t[i]&&a.includes(t[i][5])){let p=t[i++][5];x=["b",p,x,n()]}return x},Q=()=>{let x=t[i++];if(x[1])return["l",+x[1]];if(x[2])return["l",x[2].slice(1,-1).replaceAll('""','"')];if(x[3]){let[p,q]=x[3].replaceAll("$","").split(":"),u=z(p),v=q?z(q):u;return["g",[Math.min(u[0],v[0]),Math.min(u[1],v[1]),Math.max(u[0],v[0]),Math.max(u[1],v[1])],!q]}if(x[4]){let w=x[4].toUpperCase();if(o("(")){i++;let g=[];if(!o(")")){g.push(M());while(o(",")){i++;g.push(M())}}i++;return["f",w,g]}return w=="TRUE"?["l",!0]:w=="FALSE"?["l",!1]:["x",w]}let y=M();i++;return y},U=()=>o("-")||o("+")?["n",t[i++][5],U()]:Q(),H=()=>{let a=U();while(o("%")){i++;a=["p",a]}return a},W=B(H,"^"),Y=B(W,"*/"),S=B(Y,"+-"),T=B(S,"&"),M=B(T,"=<> <=> >=");return M()}
const N=v=>typeof v=="number"?v:v===null?0:er(v)?v:typeof v=="boolean"?+v:(q=>q?q[2]?+q[1]/100:+q[1]:e("#VALUE!"))(/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v));
const T=v=>typeof v=="string"?v:v===null?"":er(v)?v:typeof v=="boolean"?v?"TRUE":"FALSE":Number(v.toPrecision(15))+"";
const Bo=v=>typeof v=="boolean"?v:er(v)?v:v===null?!1:typeof v=="number"?v!=0:(u=>u=="TRUE"?!0:u=="FALSE"?!1:e("#VALUE!"))(v.toUpperCase());
const BL=(v,t)=>v===null?(typeof t=="number"?0:typeof t=="string"?"":!1):v;
const R=(a,b)=>{a=BL(a,b);b=BL(b,a);if(typeof a!=typeof b)return typeof a=="number"||typeof b=="boolean"?-1:1;if(typeof a=="string"){let p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}return+a<+b?-1:+a>+b?1:0};
let M=new Map(),CI=new Set();
const G=(c,r)=>{let k=r*32+c,x=M.get(k);if(!x)return null;if(!x.f)return x.v;if(CI.has(k))return e("#CIRC!");if(x.v===undefined)x.v=V(x.a)??0;return x.v};
const RQ=a=>a[0]=="g"?a[1]:null;
const CO=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(G(c,r));return o};
const L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x===null||er(x)||typeof x!=typeof v)continue;let o=R(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const W2=v=>er(v)?v:Math.trunc(v);
const WN=x=>W2(N(V(x)));
const nums=a=>{let o=[];for(let n of a){let q=RQ(n);if(q){for(let v of CO(q)){if(er(v))return v;if(typeof v=="number")o.push(v)}}else{let v=N(V(n));if(er(v))return v;o.push(v)}}return o};
const SD=(a,l)=>{if(AR(a,1,2))return e("#VALUE!");let t=T(V(a[0]));if(er(t))return t;let n=a.length==2?WN(a[1]):1;if(er(n))return n;if(n<0)return e("#VALUE!");return l?t.slice(0,n):n==0?"":t.slice(-n)};
const PT=(a,k)=>{if(AR(a,1,1))return e("#VALUE!");let n=N(V(a[0]));if(er(n))return n;n=n|0;if(n<61||n>2958465)return e("#NUM!");let d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const EX=(a,h)=>{let x=nums(a);if(er(x))return x;let m=x.length?x[0]:0;for(let y of x)if(h?y>m:y<m)m=y;return m};
const AR=(a,l,h)=>a.length<l||a.length>h;
const SM=(a,d)=>{let x=nums(a);if(er(x))return x;return d?x.length?fin(x.reduce((s,y)=>s+y,0)/x.length):e("#DIV/0!"):fin(x.reduce((s,y)=>s+y,0))};
const F={
SUM:a=>SM(a,0),AVERAGE:a=>SM(a,1),
MIN:a=>EX(a,0),MAX:a=>EX(a,1),
COUNT:a=>{let n=0;for(let x of a){let q=RQ(x);if(q){for(let v of CO(q))if(typeof v=="number")n++}else{let v=V(x);if(typeof v=="number")n++;else if(typeof v=="boolean"||typeof v=="string"&&!er(N(v)))n++}}return n},
IF:a=>{if(AR(a,2,3))return e("#VALUE!");let c=Bo(V(a[0]));if(er(c))return c;return c?V(a[1]):a.length==3?V(a[2]):!1},
VLOOKUP:a=>{if(AR(a,3,4))return e("#VALUE!");let v=V(a[0]);if(er(v))return v;if(v===null)return e("#N/A");let q=RQ(a[1]);if(!q)return e("#VALUE!");let c=WN(a[2]);if(er(c))return c;let p=a.length==4?Bo(V(a[3])):!0;if(er(p))return p;if(c<1)return e("#VALUE!");if(c>q[2]-q[0]+1)return e("#REF!");let k=L(v,CO([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?e("#N/A"):G(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(AR(a,2,3))return e("#VALUE!");let q=RQ(a[0]);if(!q)return e("#VALUE!");let r=WN(a[1]);if(er(r))return r;let c=1;if(a.length==3){c=WN(a[2]);if(er(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return e("#VALUE!");if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return e("#REF!");return G(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(AR(a,2,3))return e("#VALUE!");let v=V(a[0]);if(er(v))return v;if(v===null)return e("#N/A");let q=RQ(a[1]);if(!q)return e("#VALUE!");let t=1;if(a.length==3){t=WN(a[2]);if(er(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return e("#N/A");let k=L(v,CO(q),t);return k<0?e("#N/A"):k+1},
CONCAT:a=>{let s="";for(let x of a){let q=RQ(x);for(let v of q?CO(q):[V(x)]){let t=T(v);if(er(t))return t;s+=t}}return s},
LEFT:a=>SD(a,1),RIGHT:a=>SD(a,0),
LEN:a=>{if(AR(a,1,1))return e("#VALUE!");let t=T(V(a[0]));return er(t)?t:t.length},
DATE:a=>{if(AR(a,3,3))return e("#VALUE!");let p=[];for(let x of a){let v=WN(x);if(er(v))return v;p.push(v)}let[y,m,d]=p;if(y<1900||y>9999)return e("#NUM!");let s=Date.UTC(y,m-1,d)/864e5+25569;return s<61||s>2958465?e("#NUM!"):s},
YEAR:a=>PT(a,0),MONTH:a=>PT(a,1),DAY:a=>PT(a,2)};
const BI=(o,a,b)=>{if(o=="&"){let s=T(a);if(er(s))return s;let t=T(b);return er(t)?t:s+t}if(!"+-*/^".includes(o)){if(er(a))return a;if(er(b))return b;let p=R(a,b);return o=="="?p==0:o=="<>"?p!=0:o=="<"?p<0:o==">"?p>0:o=="<="?p<=0:p>=0}let x=N(a);if(er(x))return x;let y=N(b);if(er(y))return y;if(o=="+")return fin(x+y);if(o=="-")return fin(x-y);if(o=="*")return fin(x*y);if(o=="/")return y==0?e("#DIV/0!"):fin(x/y);if(x==0&&y==0)return e("#NUM!");if(x==0&&y<0)return e("#DIV/0!");let p=x**y;return p!=p?e("#NUM!"):fin(p)};
const V=n=>{let k=n[0];if(k=="l")return n[1];if(k=="g")return n[2]?G(n[1][0],n[1][1]):e("#VALUE!");if(k=="x")return e("#NAME?");if(k=="n"){let v=V(n[2]);return n[1]=="+"?v:(x=>er(x)?x:-x||0)(N(v))}if(k=="p"){let x=N(V(n[1]));return er(x)?x:x/100}if(k=="f"){let f=F[n[1]];return f?f(n[2]):e("#NAME?")}return BI(n[1],V(n[2]),V(n[3]))};
const TR=(n,s)=>{if(n[0]=="g"){let q=n[1];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){let x=M.get(r*32+c);if(x&&x.f)s.add(r*32+c)}}else if(n[0]=="b"){TR(n[2],s);TR(n[3],s)}else if(n[0]=="n"||n[0]=="p")TR(n[0]=="n"?n[2]:n[1],s);else if(n[0]=="f")for(let a of n[2])TR(a,s)};
for(let id of f.readdirSync(I)){M=new Map();let ord=[];for(let l of f.readFileSync(I+"/"+id+"/workbook.txt","utf8").split("\n")){if(!l)continue;let[r,s]=l.split("\t"),c=r.charCodeAt(0)-64,rr=+r.slice(1),f=s[0]=="=",x={f,a:f?P(s.slice(1)):null,v:f?undefined:s[0]=="'"?s.slice(1):s=="TRUE"?!0:s=="FALSE"?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s};M.set(rr*32+c,x);if(f)ord.push([r,c,rr])}let dp=new Map();for(let[k,x]of M)if(x.f){let s=new Set();TR(x.a,s);dp.set(k,s)}CI=new Set();for(let[k]of dp){let seen=new Set(),st=[...dp.get(k)];while(st.length){let y=st.pop();if(y==k){CI.add(k);break}if(!seen.has(y)){seen.add(y);let d=dp.get(y);if(d)st.push(...d)}}}f.mkdirSync(U+"/"+id,{recursive:!0});f.writeFileSync(U+"/"+id+"/values.txt",ord.map(([r,c,rr])=>{let v=G(c,rr);return r+"\t"+(er(v)?v.e:typeof v=="boolean"?v?"TRUE":"FALSE":typeof v=="string"?JSON.stringify(v):v+"")+"\n"}).join(""))}
