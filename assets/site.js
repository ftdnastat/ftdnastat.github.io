// Search folding for the header search, table filters and the culture picker: "Únětice" → "unetice".
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.Fold = factory();
})(this, function () {
  "use strict";
  // letters that NFD does not split into a base letter and a mark; і is the Cyrillic i that Discover puts into Latin names
  var SPECIAL = { "ß": "ss", "æ": "ae", "œ": "oe", "ø": "o", "ł": "l", "đ": "d", "ð": "d", "þ": "th", "ı": "i", "ħ": "h", "ŋ": "n", "ё": "е", "і": "i", "ї": "i" };
  var SPECIAL_RE = /[ßæœøłđðþıħŋёії]/g;
  function fold(s) {
    return String(s == null ? "" : s).toLowerCase()
      .replace(SPECIAL_RE, function (c) { return SPECIAL[c]; })
      .normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/[’'ʼ`´‘]/g, "")
      .replace(/[\s\-‐‑–—_/]+/g, " ")
      .trim();
  }
  return { fold: fold };
});
// @ts-check
// Requests belong to the document: consumers share both the parsed value and the in-flight work.
(() => {
  const files = new Map(), scripts = new Map();
  /** @template T @param {Map<string, Promise<T>>} cache @param {string} url @param {() => Promise<T>} load */
  function once(cache, url, load) {
    const existing = cache.get(url);
    if (existing) return existing;
    const request = load().catch(error => {
      cache.delete(url);
      throw error;
    });
    cache.set(url, request);
    return request;
  }
  window.ftdSmallSummary = (table, index, idOfRow) => {
    const title = idOfRow.slice(2);
    const [n, origins, age, parent] = table.rows[index];
    const lineage = [title];
    for (let id = parent; id >= 0; id = table.paths[id][0]) lineage.unshift(table.paths[id][1]);
    /** @type {SummaryOrigin[]} */
    const rows = origins.map(([id, count]) => [table.places[id][0], count, table.places[id][1]]);
    return { title, n, rows, age, lineage, date: table.date, source: table.source,
      kind: table.kind, slug: title.toLowerCase(), anchor: "#" + idOfRow };
  };
  const missing = new Set();
  window.ftdJson = (url, optional = false) => {
    if (optional && missing.has(url)) return Promise.resolve(null);
    return once(files, url, async () => {
      const response = await fetch(url);
      if (!response.ok) throw Object.assign(new Error(url + " " + response.status), { status: response.status });
      missing.delete(url);
      return response.json();
    }).catch(error => {
      if (!optional || error.status !== 404) throw error;
      missing.add(url);
      return null;
    });
  };
  window.ftdScript = (name, file) => {
    if (name && Reflect.get(window, name)) return Promise.resolve(Reflect.get(window, name));
    return once(scripts, file, () => new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "/assets/" + file;
      script.onload = () => resolve(name ? Reflect.get(window, name) : undefined);
      script.onerror = () => { script.remove(); reject(new Error(file)); };
      document.head.appendChild(script);
    }));
  };
})();
window.ftdShareLimits={"SHOWN_L1":16,"SHOWN_L2":20,"SMALL_K":5,"SMALL_N":100};

;(() => {
/* MIT License

Copyright (c) 2017 The Nimiq Foundation.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
 */
/*
 jquery-qrcode v0.14.0 - https://larsjung.de/jquery-qrcode/ */
'use strict';let G=null;class H{}H.render=function(w,B){G(w,B)};self.QrCreator=H;
(function(w){function B(t,c,a,e){var b={},h=w(a,c);h.u(t);h.J();e=e||0;var r=h.h(),d=h.h()+2*e;b.text=t;b.level=c;b.version=a;b.O=d;b.a=function(b,a){b-=e;a-=e;return 0>b||b>=r||0>a||a>=r?!1:h.a(b,a)};return b}function C(t,c,a,e,b,h,r,d,g,x){function u(b,a,f,c,d,r,g){b?(t.lineTo(a+r,f+g),t.arcTo(a,f,c,d,h)):t.lineTo(a,f)}r?t.moveTo(c+h,a):t.moveTo(c,a);u(d,e,a,e,b,-h,0);u(g,e,b,c,b,0,-h);u(x,c,b,c,a,h,0);u(r,c,a,e,a,0,h)}function z(t,c,a,e,b,h,r,d,g,x){function u(b,a,c,d){t.moveTo(b+c,a);t.lineTo(b,
a);t.lineTo(b,a+d);t.arcTo(b,a,b+c,a,h)}r&&u(c,a,h,h);d&&u(e,a,-h,h);g&&u(e,b,-h,-h);x&&u(c,b,h,-h)}function A(t,c){var a=c.fill;if("string"===typeof a)t.fillStyle=a;else{var e=a.type,b=a.colorStops;a=a.position.map((b)=>Math.round(b*c.size));if("linear-gradient"===e)var h=t.createLinearGradient.apply(t,a);else if("radial-gradient"===e)h=t.createRadialGradient.apply(t,a);else throw Error("Unsupported fill");b.forEach(([b,a])=>{h.addColorStop(b,a)});t.fillStyle=h}}function y(t,c){a:{var a=c.text,e=
c.v,b=c.N,h=c.K,r=c.P;b=Math.max(1,b||1);for(h=Math.min(40,h||40);b<=h;b+=1)try{var d=B(a,e,b,r);break a}catch(J){}d=void 0}if(!d)return null;a=t.getContext("2d");c.background&&(a.fillStyle=c.background,a.fillRect(c.left,c.top,c.size,c.size));e=d.O;h=c.size/e;a.beginPath();for(r=0;r<e;r+=1)for(b=0;b<e;b+=1){var g=a,x=c.left+b*h,u=c.top+r*h,p=r,q=b,f=d.a,k=x+h,m=u+h,D=p-1,E=p+1,n=q-1,l=q+1,y=Math.floor(Math.min(.5,Math.max(0,c.R))*h),v=f(p,q),I=f(D,n),w=f(D,q);D=f(D,l);var F=f(p,l);l=f(E,l);q=f(E,
q);E=f(E,n);p=f(p,n);x=Math.round(x);u=Math.round(u);k=Math.round(k);m=Math.round(m);v?C(g,x,u,k,m,y,!w&&!p,!w&&!F,!q&&!F,!q&&!p):z(g,x,u,k,m,y,w&&p&&I,w&&F&&D,q&&F&&l,q&&p&&E)}A(a,c);a.fill();return t}var v={minVersion:1,maxVersion:40,ecLevel:"L",left:0,top:0,size:200,fill:"#000",background:null,text:"no text",radius:.5,quiet:0};G=function(t,c){var a={};Object.assign(a,v,t);a.N=a.minVersion;a.K=a.maxVersion;a.v=a.ecLevel;a.left=a.left;a.top=a.top;a.size=a.size;a.fill=a.fill;a.background=a.background;
a.text=a.text;a.R=a.radius;a.P=a.quiet;if(c instanceof HTMLCanvasElement){if(c.width!==a.size||c.height!==a.size)c.width=a.size,c.height=a.size;c.getContext("2d").clearRect(0,0,c.width,c.height);y(c,a)}else t=document.createElement("canvas"),t.width=a.size,t.height=a.size,a=y(t,a),c.appendChild(a)}})(function(){function w(c){var a=C.s(c);return{S:function(){return 4},b:function(){return a.length},write:function(c){for(var b=0;b<a.length;b+=1)c.put(a[b],8)}}}function B(){var c=[],a=0,e={B:function(){return c},
c:function(b){return 1==(c[Math.floor(b/8)]>>>7-b%8&1)},put:function(b,h){for(var a=0;a<h;a+=1)e.m(1==(b>>>h-a-1&1))},f:function(){return a},m:function(b){var h=Math.floor(a/8);c.length<=h&&c.push(0);b&&(c[h]|=128>>>a%8);a+=1}};return e}function C(c,a){function e(b,h){for(var a=-1;7>=a;a+=1)if(!(-1>=b+a||d<=b+a))for(var c=-1;7>=c;c+=1)-1>=h+c||d<=h+c||(r[b+a][h+c]=0<=a&&6>=a&&(0==c||6==c)||0<=c&&6>=c&&(0==a||6==a)||2<=a&&4>=a&&2<=c&&4>=c?!0:!1)}function b(b,a){for(var f=d=4*c+17,k=Array(f),m=0;m<
f;m+=1){k[m]=Array(f);for(var p=0;p<f;p+=1)k[m][p]=null}r=k;e(0,0);e(d-7,0);e(0,d-7);f=y.G(c);for(k=0;k<f.length;k+=1)for(m=0;m<f.length;m+=1){p=f[k];var q=f[m];if(null==r[p][q])for(var n=-2;2>=n;n+=1)for(var l=-2;2>=l;l+=1)r[p+n][q+l]=-2==n||2==n||-2==l||2==l||0==n&&0==l}for(f=8;f<d-8;f+=1)null==r[f][6]&&(r[f][6]=0==f%2);for(f=8;f<d-8;f+=1)null==r[6][f]&&(r[6][f]=0==f%2);f=y.w(h<<3|a);for(k=0;15>k;k+=1)m=!b&&1==(f>>k&1),r[6>k?k:8>k?k+1:d-15+k][8]=m,r[8][8>k?d-k-1:9>k?15-k:14-k]=m;r[d-8][8]=!b;if(7<=
c){f=y.A(c);for(k=0;18>k;k+=1)m=!b&&1==(f>>k&1),r[Math.floor(k/3)][k%3+d-8-3]=m;for(k=0;18>k;k+=1)m=!b&&1==(f>>k&1),r[k%3+d-8-3][Math.floor(k/3)]=m}if(null==g){b=t.I(c,h);f=B();for(k=0;k<x.length;k+=1)m=x[k],f.put(4,4),f.put(m.b(),y.f(4,c)),m.write(f);for(k=m=0;k<b.length;k+=1)m+=b[k].j;if(f.f()>8*m)throw Error("code length overflow. ("+f.f()+">"+8*m+")");for(f.f()+4<=8*m&&f.put(0,4);0!=f.f()%8;)f.m(!1);for(;!(f.f()>=8*m);){f.put(236,8);if(f.f()>=8*m)break;f.put(17,8)}var u=0;m=k=0;p=Array(b.length);
q=Array(b.length);for(n=0;n<b.length;n+=1){var v=b[n].j,w=b[n].o-v;k=Math.max(k,v);m=Math.max(m,w);p[n]=Array(v);for(l=0;l<p[n].length;l+=1)p[n][l]=255&f.B()[l+u];u+=v;l=y.C(w);v=z(p[n],l.b()-1).l(l);q[n]=Array(l.b()-1);for(l=0;l<q[n].length;l+=1)w=l+v.b()-q[n].length,q[n][l]=0<=w?v.c(w):0}for(l=f=0;l<b.length;l+=1)f+=b[l].o;f=Array(f);for(l=u=0;l<k;l+=1)for(n=0;n<b.length;n+=1)l<p[n].length&&(f[u]=p[n][l],u+=1);for(l=0;l<m;l+=1)for(n=0;n<b.length;n+=1)l<q[n].length&&(f[u]=q[n][l],u+=1);g=f}b=g;f=
-1;k=d-1;m=7;p=0;a=y.F(a);for(q=d-1;0<q;q-=2)for(6==q&&--q;;){for(n=0;2>n;n+=1)null==r[k][q-n]&&(l=!1,p<b.length&&(l=1==(b[p]>>>m&1)),a(k,q-n)&&(l=!l),r[k][q-n]=l,--m,-1==m&&(p+=1,m=7));k+=f;if(0>k||d<=k){k-=f;f=-f;break}}}var h=A[a],r=null,d=0,g=null,x=[],u={u:function(b){b=w(b);x.push(b);g=null},a:function(b,a){if(0>b||d<=b||0>a||d<=a)throw Error(b+","+a);return r[b][a]},h:function(){return d},J:function(){for(var a=0,h=0,c=0;8>c;c+=1){b(!0,c);var d=y.D(u);if(0==c||a>d)a=d,h=c}b(!1,h)}};return u}
function z(c,a){if("undefined"==typeof c.length)throw Error(c.length+"/"+a);var e=function(){for(var b=0;b<c.length&&0==c[b];)b+=1;for(var r=Array(c.length-b+a),d=0;d<c.length-b;d+=1)r[d]=c[d+b];return r}(),b={c:function(b){return e[b]},b:function(){return e.length},multiply:function(a){for(var h=Array(b.b()+a.b()-1),c=0;c<b.b();c+=1)for(var g=0;g<a.b();g+=1)h[c+g]^=v.i(v.g(b.c(c))+v.g(a.c(g)));return z(h,0)},l:function(a){if(0>b.b()-a.b())return b;for(var c=v.g(b.c(0))-v.g(a.c(0)),h=Array(b.b()),
g=0;g<b.b();g+=1)h[g]=b.c(g);for(g=0;g<a.b();g+=1)h[g]^=v.i(v.g(a.c(g))+c);return z(h,0).l(a)}};return b}C.s=function(c){for(var a=[],e=0;e<c.length;e++){var b=c.charCodeAt(e);128>b?a.push(b):2048>b?a.push(192|b>>6,128|b&63):55296>b||57344<=b?a.push(224|b>>12,128|b>>6&63,128|b&63):(e++,b=65536+((b&1023)<<10|c.charCodeAt(e)&1023),a.push(240|b>>18,128|b>>12&63,128|b>>6&63,128|b&63))}return a};var A={L:1,M:0,Q:3,H:2},y=function(){function c(b){for(var a=0;0!=b;)a+=1,b>>>=1;return a}var a=[[],[6,18],
[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],
[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e={w:function(b){for(var a=b<<10;0<=c(a)-c(1335);)a^=1335<<c(a)-c(1335);return(b<<10|a)^21522},A:function(b){for(var a=b<<12;0<=c(a)-c(7973);)a^=7973<<c(a)-c(7973);return b<<12|a},G:function(b){return a[b-1]},F:function(b){switch(b){case 0:return function(b,a){return 0==(b+a)%2};case 1:return function(b){return 0==b%2};case 2:return function(b,a){return 0==a%3};case 3:return function(b,a){return 0==
(b+a)%3};case 4:return function(b,a){return 0==(Math.floor(b/2)+Math.floor(a/3))%2};case 5:return function(b,a){return 0==b*a%2+b*a%3};case 6:return function(b,a){return 0==(b*a%2+b*a%3)%2};case 7:return function(b,a){return 0==(b*a%3+(b+a)%2)%2};default:throw Error("bad maskPattern:"+b);}},C:function(b){for(var a=z([1],0),c=0;c<b;c+=1)a=a.multiply(z([1,v.i(c)],0));return a},f:function(b,a){if(4!=b||1>a||40<a)throw Error("mode: "+b+"; type: "+a);return 10>a?8:16},D:function(b){for(var a=b.h(),c=0,
d=0;d<a;d+=1)for(var g=0;g<a;g+=1){for(var e=0,t=b.a(d,g),p=-1;1>=p;p+=1)if(!(0>d+p||a<=d+p))for(var q=-1;1>=q;q+=1)0>g+q||a<=g+q||(0!=p||0!=q)&&t==b.a(d+p,g+q)&&(e+=1);5<e&&(c+=3+e-5)}for(d=0;d<a-1;d+=1)for(g=0;g<a-1;g+=1)if(e=0,b.a(d,g)&&(e+=1),b.a(d+1,g)&&(e+=1),b.a(d,g+1)&&(e+=1),b.a(d+1,g+1)&&(e+=1),0==e||4==e)c+=3;for(d=0;d<a;d+=1)for(g=0;g<a-6;g+=1)b.a(d,g)&&!b.a(d,g+1)&&b.a(d,g+2)&&b.a(d,g+3)&&b.a(d,g+4)&&!b.a(d,g+5)&&b.a(d,g+6)&&(c+=40);for(g=0;g<a;g+=1)for(d=0;d<a-6;d+=1)b.a(d,g)&&!b.a(d+
1,g)&&b.a(d+2,g)&&b.a(d+3,g)&&b.a(d+4,g)&&!b.a(d+5,g)&&b.a(d+6,g)&&(c+=40);for(g=e=0;g<a;g+=1)for(d=0;d<a;d+=1)b.a(d,g)&&(e+=1);return c+=Math.abs(100*e/a/a-50)/5*10}};return e}(),v=function(){for(var c=Array(256),a=Array(256),e=0;8>e;e+=1)c[e]=1<<e;for(e=8;256>e;e+=1)c[e]=c[e-4]^c[e-5]^c[e-6]^c[e-8];for(e=0;255>e;e+=1)a[c[e]]=e;return{g:function(b){if(1>b)throw Error("glog("+b+")");return a[b]},i:function(b){for(;0>b;)b+=255;for(;256<=b;)b-=255;return c[b]}}}(),t=function(){function c(b,c){switch(c){case A.L:return a[4*
(b-1)];case A.M:return a[4*(b-1)+1];case A.Q:return a[4*(b-1)+2];case A.H:return a[4*(b-1)+3]}}var a=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,
2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,
45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,
151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],
[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],
[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],e={I:function(b,a){var e=c(b,a);if("undefined"==
typeof e)throw Error("bad rs block @ typeNumber:"+b+"/errorCorrectLevel:"+a);b=e.length/3;a=[];for(var d=0;d<b;d+=1)for(var g=e[3*d],h=e[3*d+1],t=e[3*d+2],p=0;p<g;p+=1){var q=t,f={};f.o=h;f.j=q;a.push(f)}return a}};return e}();return C}());


})();
window.ftdMtSecondLetters={"L":"01234567","N":"+12356789","R":"-012356789","U":"123456789","K":"123","B":"24568","F":"1234","J":"12T","T":"123","H":"+-123456789V","V":"+-123456789","X":"1234578","A":"+-123456789","W":"+-123456789","I":"12345679","M":"+123456789","D":"-123456","G":"12345","E":"12","C":"1457Z","Z":"-12345678","P":"-123456789","S":"-1234567","O":"12","Y":"12","Q":"123"};
window.ftdSmallPrefixes=["ft","ct","m2","z1","z3","by","z4","mf","pf","pa","y1","fg","l1","ph","f1","y7","y6","f3","f8","f2","ac","y5","f4","v4","p7","m3","v1","y2","v2","z5","z2","sk","y8","v5","m1","v7","z6","y3","y9","z7","m4","s2","c1","y4","p1","m7","a6","s1","l6","yp","p5","m6","zs","ym","em","m9","z8","l7","a1","a9","b4","l8","dc","a2","hu","a3","mz","a4","s4","a5","v6","v3","s3","a7","s7","s9","zq","ty","l2","s8","l9","b2","m8","b3","p3","l5","f9","f6","f7","f5","ap","n7","am","n5","k5","k6","l3","my","k1","b1","vl","pr","p8","b5","yf","gg","b8","km","a8","e3","s6","jf","s5","z9","m5","bz","zp","df","l4","v8","zz","jd","mc","zw","p6","su","al","cl","gj","vk","jn","ng","sa","sd","et","e5","p2","p9","b6","pl","kh","ys","k3","mp","k7","b9","g1","p4"];
window.ftdSearchStrings={"ru":{"loading":"Ищем…","none":"Ничего не найдено","all":"Все страны →","clades":"Ветки Y","clades-mt":"Ветки мт","cultures":"Культуры","peoples":"Народы","samples":"образец|образца|образцов","kits":"образец|образца|образцов"},"en":{"loading":"Searching…","none":"Nothing found","all":"All countries →","clades":"Y branches","clades-mt":"mt branches","cultures":"Cultures","peoples":"Peoples","samples":"sample|samples","kits":"kit|kits"}};
// Both the SVG world map and Canvas maps place branch codes before geographic names.
                                                                             
                      
             
            
            
                
                 
               
               
                    
                                              
  
                                                                                         

function placeMapLabels(
  targets                 ,
  view            ,
  size        ,
  measure                                                     ,
  blocked               = [],
) {
                                                   
  const labels          = [];
  const codes = new Map               ();
  const ordered = targets
    .slice()
    .sort((a, b) => Number(b.selected) - Number(a.selected) || b.width * b.height - a.width * a.height);
  const offsets = [
    [0, 0],
    [0, 0.8],
    [0, -0.8],
    [0.8, 0],
    [-0.8, 0],
    [0, 1.5],
    [0, -1.5],
    [1.45, 0.65],
    [-1.45, -0.65],
  ];
  const overlaps = (a            , b            ) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
  const boxAt = (x        , y        , w        , h        )             => [x - w / 2, y - h / 2, x + w / 2, y + h / 2];
  const fits = (box            , skip        ) =>
    box[0] >= view[0] &&
    box[1] >= view[1] &&
    box[2] <= view[2] &&
    box[3] <= view[3] &&
    !blocked.some((b) => overlaps(b, box)) &&
    !labels.some((other) => other !== skip && overlaps(other.box, box));
  function put(t               , x        , y        , isName         , box            ) {
    const row = { id: t.id, x, y, text: isName ? t.name : t.code, isName, box };
    labels.push(row);
    if (!isName) codes.set(t.id, row);
  }
  for (const t of ordered) {
    if (!t.code) continue;
    const [w, h] = measure(t.code, false);
    const width = w + size * 0.4,
      height = Math.max(h, size * 1.25);
    if (!t.selected && (t.width < width / 2 || t.height < size * 0.58)) continue;
    for (const [dx, dy] of offsets) {
      const x = t.x + dx * size,
        y = t.y + dy * size;
      const box = boxAt(x, y, width, height);
      if (!fits(box) || !t.contains(x, y)) continue;
      put(t, x, y, false, box);
      break;
    }
  }
  for (const t of ordered) {
    if (!t.name) continue;
    const code = codes.get(t.id);
    if (t.code && !code) continue;
    const [w, h] = measure(t.name, true);
    const width = w + size * 0.44,
      height = Math.max(h, size * 1.18);
    if (!t.selected && (t.width < w * 0.55 || t.height < height * 0.8)) continue;
    if (!code) {
      for (const [dx, dy] of offsets) {
        const x = t.x + dx * size,
          y = t.y + dy * size,
          box = boxAt(x, y, width, height);
        if (!fits(box) || !t.contains(x, y)) continue;
        put(t, x, y, true, box);
        break;
      }
      continue;
    }
    const codeHeight = code.box[3] - code.box[1];
    const distance = (codeHeight + height) / 2 + size * 0.045;
    // Keep the pair centred inside a compact country if only one line fits below the anchor.
    outer: for (const direction of [1, -1]) {
      for (const move of [0.48, 0, 0.8]) {
        const cy = code.y - direction * distance * move,
          y = cy + direction * distance;
        const next = boxAt(code.x, cy, code.box[2] - code.box[0], codeHeight);
        if (move && (!fits(next, code) || !t.contains(code.x, cy))) continue;
        for (const shift of [0, 0.5, -0.5]) {
          const x = code.x + shift * size,
            box = boxAt(x, y, width, height);
          if (!fits(box, code) || !t.contains(x, y)) continue;
          code.box = next;
          code.y = cy;
          put(t, x, y, true, box);
          break outer;
        }
      }
    }
  }
  return labels;
}

// The SVG, canvas and SDK adapters share the toolbar and preserve their own projections.
                                                                    
                                 
                  
              
                
                     
                            
                        
  
                         
                     
               
                            
                
                      
                  
                               
                 
                              
                      
                     
                           
  
                    
                                             
                
                                          
                                                          
                
                     
                   
                 
                                    
                              
  

function mapText(ru        , en        ) {
  return document.documentElement.lang === 'ru' ? ru : en;
}

function readMapBox(value               )                {
  if (!value || value.length > 100) return null;
  const terms = value.split(',');
  if (terms.length !== 4 || terms.some((n) => !/^-?\d+(?:\.\d+)?$/.test(n))) return null;
  const box = terms.map(Number)          ;
  return box.every((n) => Number.isFinite(n) && Math.abs(n) < 1e6) && box[2] > 0 && box[3] > 0 ? box : null;
}

function mapBoxText(b        ) {
  return b.map((x) => +x.toFixed(5)).join(',');
}

// Both renderers use a uniform scale and centre the unused part of the view.
function mapPointer(box        , width        , height        , x        , y        ) {
  const scale = Math.min(width / box[2], height / box[3]);
  const anchor           = [box[0] + box[2] / 2 + (x - width / 2) / scale, box[1] + box[3] / 2 + (y - height / 2) / scale];
  return { scale, anchor };
}

function mapZoomBox(box        , factor        , anchor          , min          , max          )         {
  const [x, y, w, h] = box;
  const k = Math.max(Math.max(min[0] / w, min[1] / h), Math.min(factor, max[0] / w, max[1] / h));
  return [anchor[0] + (x - anchor[0]) * k, anchor[1] + (y - anchor[1]) * k, w * k, h * k];
}

function commitMapURL(url     , push         ) {
  if (url.href === location.href) return;
  history[push ? 'pushState' : 'replaceState'](history.state, '', url.href);
}

function bindMapGestures(options             ) {
  const el = options.surface;
  const positions = new Map                  ();
  let origin                                  = null;
  let dragging = false;
  let blockClick = false;
  const usable = () => !!el.clientWidth && !!el.clientHeight && (options.active?.() ?? true);
  const local = (event            )           => {
    const r = el.getBoundingClientRect();
    return [event.clientX - r.left, event.clientY - r.top];
  };
  const measure = () => {
    const [a, b] = [...positions.values()];
    return !b ? { at: a, span: 0 } : {
      at: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]            ,
      span: Math.hypot(a[0] - b[0], a[1] - b[1]),
    };
  };
  function start() {
    const { at, span } = measure();
    const box = options.box();
    return { at, span, box, ...mapPointer(box, el.clientWidth, el.clientHeight, at[0], at[1]) };
  }
  const zoom = (factor        , point           , push = true) => {
    if (!usable()) return;
    const b = options.box();
    const pos = point || [el.clientWidth / 2, el.clientHeight / 2];
    const { anchor } = mapPointer(b, el.clientWidth, el.clientHeight, pos[0], pos[1]);
    options.apply(options.move(b, factor, anchor), push);
  };
  function resetPointers() {
    positions.clear();
    origin = null;
    dragging = false;
    el.classList.remove('moving');
  }
  el.setAttribute('tabindex', '0');
  el.classList.add('map-surface');
  const target          = el;
  target.addEventListener('pointerdown', (ev) => {
    const e = ev                ;
    if (e.button !== 0 || !usable() || positions.size >= 2) return;
    options.start?.();
    if (e.pointerType === 'mouse') el.focus({ preventScroll: true });
    if (!positions.size) blockClick = false;
    positions.set(e.pointerId, local(e));
    if (positions.size > 1) blockClick = dragging = true;
    // Keep an ordinary click targeted at its SVG path. Capture only once a drag begins.
    origin = start();
  });
  target.addEventListener('pointermove', (ev) => {
    const e = ev                ;
    if (!positions.has(e.pointerId) || !origin) {
      if (!positions.size && e.pointerType === 'mouse' && usable()) options.hover?.(e);
      return;
    }
    positions.set(e.pointerId, local(e));
    const { at, span } = measure();
    const dx = at[0] - origin.at[0], dy = at[1] - origin.at[1];
    if (!dragging && Math.hypot(dx, dy) < 6) return;
    if (e.pointerType === 'touch' && !dragging && positions.size === 1 && !options.grab?.() && Math.abs(dy) > Math.abs(dx)) return;
    blockClick = dragging = true;
    if (!el.hasPointerCapture(e.pointerId)) {
      try { el.setPointerCapture(e.pointerId); } catch { /* a pointer may already have left */ }
    }
    el.classList.add('moving');
    const b = options.move(origin.box, span > 1 && origin.span > 1 ? origin.span / span : 1, origin.anchor);
    const unit = b[2] / origin.box[2] / origin.scale;
    options.apply([b[0] - dx * unit, b[1] - dy * unit, b[2], b[3]], false);
    e.stopImmediatePropagation();
  }, true);
  function end(ev       ) {
    const e = ev                ;
    if (e.type === 'lostpointercapture' && e.target !== el) return;
    if (!positions.delete(e.pointerId)) return;
    if (positions.size) {
      blockClick = dragging = true;
      origin = start();
      return;
    }
    const tap = !dragging && e.type === 'pointerup';
    resetPointers();
    if (tap && usable()) options.tap?.(local(e));
  }
  for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) target.addEventListener(event, end);
  target.addEventListener('pointerleave', (ev) => {
    const e = ev                ;
    if (!el.hasPointerCapture(e.pointerId)) end(e);
  });
  target.addEventListener('click', (e) => {
    if (blockClick && (e              ).detail) {
      e.stopImmediatePropagation();
      e.preventDefault();
      blockClick = false;
    }
  }, true);
  target.addEventListener('wheel', (ev) => {
    const e = ev              ;
    if (!usable() || !e.deltaY || (!e.ctrlKey && !e.metaKey && !el.matches(':focus') && !options.grab?.())) return;
    e.preventDefault();
    options.start?.();
    const dy = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 200 : 1);
    zoom(Math.exp(Math.min(0.65, Math.max(-0.65, dy * 0.002))), local(e), false);
  }, { passive: false });
  target.addEventListener('keydown', (ev) => {
    const e = ev                 ;
    if (!usable() || e.ctrlKey || e.metaKey || e.altKey || e.target !== el) return;
    const k = e.key;
    if (k === '+' || k === '=') zoom(2 / 3);
    else if (k === '-') zoom(1.5);
    else if (k === 'Home') options.reset();
    else if (k.startsWith('Arrow')) {
      const [x, y, w, h] = options.box();
      options.apply([
        x + (k === 'ArrowRight' ? 1 : k === 'ArrowLeft' ? -1 : 0) * w * 0.1,
        y + (k === 'ArrowDown' ? 1 : k === 'ArrowUp' ? -1 : 0) * h * 0.1, w, h,
      ], false);
    } else return;
    e.preventDefault();
  });
  return { zoom, resetPointers };
}


// Generated once per interactive map, not repeated in thousands of static pages.
function mountMapControls(options                  ) {
  const { frame, layers, name } = options;
  const root = frame.getRootNode()                         ;
  if (!root.querySelector('style[data-map-ui]')) {
    const css = document.createElement('style');
    css.setAttribute('data-map-ui', '');
    css.textContent = `
.map-ui{--mc-bg:light-dark(#fff,#1c252e);--mc-edge:light-dark(#d5dfe6,#3e4c59);--mc-text:light-dark(#213444,#e5eef5);--mc-accent:light-dark(#075e8b,#99d8fa);--mc-soft:light-dark(#e2f1fb,#153c52);min-width:0;color:var(--mc-text);font:500 14px/1.35 system-ui,sans-serif}
.map-ui>.map-buttons,.map-ui>.map-layers{display:flex;align-items:center;flex-wrap:wrap;gap:6px}
.map-ui [hidden]{display:none!important}
.map-ui .map-layers{padding:9px 11px;background:var(--mc-bg);border-radius:8px;border:1px solid var(--mc-edge);margin-top:8px;gap:5px 16px}
.map-ui button.map-action{cursor:pointer;display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;min-width:38px;height:38px;min-height:38px;gap:6px;padding:0 9px;border:1px solid var(--mc-edge);border-radius:9px;background:var(--mc-bg);color:var(--mc-text);font:inherit;line-height:1;box-shadow:none;touch-action:manipulation}
.map-ui button.map-action:focus-visible,.map-surface:focus-visible{outline:2px solid var(--mc-accent,#2784c6);outline-offset:2px}
.map-ui button.map-action[aria-expanded=true],.map-ui button.map-action[aria-pressed=true]{color:var(--mc-accent);background:var(--mc-soft);border-color:var(--mc-accent)}
@media(hover:hover){.map-ui button.map-action:hover{color:var(--mc-accent);border-color:var(--mc-accent)}}
.map-ui button.map-action:disabled{opacity:.5;cursor:default}
.map-ui .map-action svg{display:block;width:18px;height:18px;flex:none;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}
.map-ui .map-action[data-map-action=expand]{margin-left:auto}
.map-ui .map-layers label{display:inline-flex;align-items:center;gap:7px;min-height:34px;font:inherit;cursor:pointer}
.map-ui .map-layers input[type=checkbox]{width:17px;height:17px;accent-color:var(--mc-accent);margin:0;cursor:pointer;flex:none}
.map-surface{touch-action:pan-y;cursor:grab;user-select:none;-webkit-user-select:none}
.map-surface.map-grab{touch-action:none}
.map-surface.moving,.map-surface.moving *{cursor:grabbing!important}
.map-no-borders .brd,.map-no-borders .gm-borders,.map-no-halo .gm-center,.map-no-halo .gm-r68,.map-no-old .anc-off,.map-no-codes .wm-labels,.map-no-labels .map-country-names{display:none!important}
.map-no-borders path.u:not(.wm-pick),.map-no-borders path.gm-land{stroke:none!important}
.map-no-legend :is(.legend,.cmap-legend,.wm-legend,.bmap-legend,.pmap-legend,.gm-legend,.fmap-legend,.gmap-legend){display:none!important}
.map-country-names{font:500 12px system-ui,sans-serif;pointer-events:none;fill:var(--ink);stroke:var(--surface);stroke-linejoin:round;paint-order:stroke;text-anchor:middle;dominant-baseline:central}
html:has(.map-full):not(:has(#world-host[hidden] .map-full)){overflow:hidden}
main.wrap section:has(.map-full),.ccard:has(.map-full){content-visibility:visible!important;contain:none!important}
figure.map-full{margin:0;position:fixed;inset:0;z-index:2100;overflow:auto;overscroll-behavior:contain;display:flex;flex-direction:column;align-items:stretch;gap:8px;background:var(--bg);color:var(--ink);padding:max(10px,env(safe-area-inset-top)) max(12px,env(safe-area-inset-right)) max(10px,env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left))}
figure.map-full>*{flex-shrink:0}
figure.map-full :is(.cmap-frame,.ymap-frame){flex:1 0 auto;min-height:clamp(210px,54dvh,740px);width:100%;aspect-ratio:auto!important}
figure.map-full .map-ui{order:-2}
figure.map-full .map-layers{max-height:23dvh;overflow-y:auto}
figure.map-full :is(.bmap-note,.bmap-anc-note,.bmap-metrics){display:none}
figure.map-full .cmap-frame svg{height:100%;position:absolute;inset:0}
figure.map-full .cmap-frame{position:relative}
figure.map-full .map-ui{position:sticky;top:0;background:var(--bg);z-index:3}
@media(max-width:600px){.map-ui button.map-action{min-width:40px;height:40px;min-height:40px;padding:0 8px}.map-ui>.map-buttons{gap:5px}.map-ui .map-layers label{min-height:38px}}
@media(max-width:360px){.map-ui button.map-action{min-width:36px;padding:0 7px}.map-ui .map-buttons{gap:4px}}
@media print{.map-ui{display:none!important}figure.map-full{position:static;overflow:visible;display:grid}}
`;
    (root instanceof Document ? root.head : root).append(css);
  }
  const tools = document.createElement('div'), bar = document.createElement('div'), panel = document.createElement('div');
  tools.className = 'map-ui';
  bar.className = 'map-buttons';
  panel.className = 'map-layers';
  panel.id = 'layers-' + name;
  bar.setAttribute('role', 'group');
  bar.setAttribute('aria-label', mapText('Управление картой', 'Map controls'));
  tools.append(bar, panel);
  frame.before(tools);
  const icons = {
    plus: 'M5 12h14M12 5v14', minus: 'M5 12h14',
    reframe: 'M3 11a9 9 0 1 1 1.8 6M3 4v7h7',
    layers: 'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
    expand: 'M4 10V4h6M14 4h6v6M20 14v6h-6M10 20H4v-6',
    collapse: 'M10 4v6H4M20 10h-6V4M14 20v-6h6M4 14h6v6',
    clear: 'M6 6l12 12M18 6 6 18',
  };
  function button(id                    , title        , click            , text = '') {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'map-action';
    b.dataset.mapAction = id;
    if (options.legacyIds) b.id = id;
    b.setAttribute('aria-label', title);
    b.title = title;
    b.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' + icons[id] + '"/></svg>';
    if (text) b.append(document.createTextNode(text));
    b.addEventListener('click', click);
    bar.append(b);
    return b;
  }
  button('plus', mapText('Приблизить', 'Zoom in'), () => options.zoom(2 / 3));
  button('minus', mapText('Отдалить', 'Zoom out'), () => options.zoom(1.5));
  button('reframe', mapText('Вернуть исходный вид', 'Reset view'), options.reset);
  const title = mapText('Слои', 'Layers');
  const layerButton = button('layers', title, () => options.setOpen(!options.open()), title);
  layerButton.setAttribute('aria-controls', panel.id);
  panel.setAttribute('role', 'group');
  panel.setAttribute('aria-label', mapText('Что показать на карте', 'Show on map'));
  const toggles = layers.map((item) => {
    const label = document.createElement('label');
    const box = document.createElement('input');
    box.type = 'checkbox';
    box.autocomplete = 'off';
    box.dataset.mapLayer = item.key;
    if (options.legacyIds && item.key === 'labels') box.id = 'names';
    box.addEventListener('change', () => item.toggle(box.checked));
    label.append(box, document.createTextNode(item.title));
    panel.append(label);
    return { item, label, box };
  });
  const clear = options.clear ? button('clear', mapText('Снять выбор', 'Clear selection'), options.clear) : null;
  const expand = button('expand', '', () => {
    options.expand(!options.big());
    expand.focus({ preventScroll: true });
  });
  const figure = frame.closest('figure') ;
  const sync = () => {
    const full = options.big();
    const text = full ? mapText('Уменьшить карту', 'Exit full screen') : mapText('Развернуть карту', 'Expand map');
    expand.setAttribute('aria-label', text);
    expand.title = text;
    expand.querySelector('path') .setAttribute('d', full ? icons.collapse : icons.expand);
    let shown = 0;
    for (const { item, box, label } of toggles) {
      label.hidden = !(item.available?.() ?? true);
      box.checked = item.checked();
      if (!label.hidden) shown++;
    }
    layerButton.hidden = !shown;
    layerButton.setAttribute('aria-expanded', String(options.open() && shown > 0));
    panel.hidden = !shown || !options.open();
    if (clear) clear.disabled = !options.selected?.();
    if (full && !figure.contains(root.activeElement)) expand.focus({ preventScroll: true });
  };
  function keys(e               ) {
    if (e.key === 'Escape') {
      if (options.big()) expand.click();
      else if (options.open()) { options.setOpen(false); layerButton.focus({ preventScroll: true }); }
    } else if (options.big() && e.key === 'Tab') {
      const items = [...figure.querySelectorAll             ('button:not(:disabled),[tabindex="0"],a[href],input,select')]
        .filter((node) => !node.matches(':disabled,[tabindex="-1"]') && node.getClientRects().length);
      const idx = items.findIndex((node) => root.activeElement === node);
      if (items.length && (idx === -1 || (e.shiftKey ? idx === 0 : idx === items.length - 1))) {
        e.preventDefault();
        items[e.shiftKey ? items.length - 1 : 0].focus();
      }
    }
  }
  figure.addEventListener('keydown', keys);
  return { tools, sync, expand, dispose() { figure.removeEventListener('keydown', keys); tools.remove(); } };
}


// Separate camera keys let Y and mt maps coexist with section fragments and route trails.
                                                                                                 
                     
              
                    
                     
                     
                
                          
                                                                                                 
                                
                     
                           
                                 
                       
  

function mountSvgMap(options              ) {
  const { root, svg, frame, world, key } = options;
  const suffix = options.standalone ? '' : '-' + key;
  let home         = world, custom                = null;
  let panelOpen = false, expanded = false;
  const flipped = new Set        ();
  const layers               = [];
  if (svg.querySelector('.brd,path.u')) layers.push({ key: 'borders', title: mapText('Границы', 'Borders') });
  if (root.querySelector('.legend,.cmap-legend,.wm-legend,.bmap-legend,.pmap-legend,.gm-legend,.fmap-legend,.gmap-legend')) {
    layers.push({ key: 'legend', title: mapText('Легенда', 'Legend') });
  }
  const names = options.labels;
  const text = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  if (names?.base.at) {
    layers.push({ key: 'labels', title: mapText('Названия стран', 'Country names'), defaultOn: false });
    text.setAttribute('class', 'map-country-names');
    text.setAttribute('aria-hidden', 'true');
    svg.append(text);
  }
  layers.push(...(options.overlays || []));
  const box = () => custom || home;
  const grab = () => expanded || !!options.standalone || !!custom;
  const enabled = (l            ) => flipped.has(l.key) === (l.defaultOn === false);
  function paintNames() {
    if (!names?.base.at || !flipped.has('labels') || !svg.clientWidth || !svg.clientHeight) {
      if (text.childElementCount) text.replaceChildren();
      return;
    }
    const [left, top, width, height] = box();
    const px = Math.max(width / svg.clientWidth, height / svg.clientHeight);
    const size = (svg.clientWidth < 600 ? 11 : 12) * px;
    const locale = document.documentElement.lang === 'ru' ? 0 : 1;
    const targets                  = [];
    const selected = names.selected?.();
    for (const [id, path] of names.paths) {
      const pt = names.base.at[id], title = names.base.names[id]?.[locale];
      if (!pt || !title) continue;
      const [x, y] = pt;
      if (x < left || x > left + width || y < top || y > top + height) continue;
      const bounds = path.getBBox();
      targets.push({ id, x, y, width: bounds.width, height: bounds.height, code: '', name: title, selected: id === selected,
        contains: (a, b) => path.isPointInFill(new DOMPoint(a, b)) });
    }
    const labels = placeMapLabels(targets, [left, top, left + width, top + height], size,
      (s) => [s.length * size * 0.63, size * 1.25]);
    text.style.fontSize = size + 'px';
    text.setAttribute('stroke-width', String(size * 0.26));
    text.replaceChildren(...labels.map((v) => {
      const node = document.createElementNS(text.namespaceURI , 'text');
      node.setAttribute('x', String(v.x));
      node.setAttribute('y', String(v.y));
      node.textContent = v.text;
      return node;
    }));
  }
  // Restrict impossible URLs just as we restrict user gestures. Preserve aspect ratio at the limits.
  function clamp(b        )         {
    const [ax, ay, width, height] = world;
    const w = Math.max(width / 128, Math.min(width, b[2]));
    const h = Math.max(height / 128, Math.min(Math.max(height, width), b[3]));
    const x = Math.min(ax + width - w * 0.55, Math.max(ax - w * 0.45, b[0]));
    const y = Math.min(ay + height - h * 0.55, Math.max(ay - h * 0.45, b[1]));
    return [x, y, w, h];
  }
  function draw() {
    const b = box();
    svg.setAttribute('viewBox', b.join(' '));
    svg.classList.toggle('zoom', !!custom || b[2] < world[2] * 0.99);
    svg.classList.toggle('map-grab', grab());
    root.classList.toggle('map-full', expanded);
    for (const l of layers) root.classList.toggle('map-no-' + l.key, !enabled(l));
    options.apply?.(b);
    paintNames();
    controls.sync();
  }
  function write(params                 ) {
    const assign = (k        , value        ) => {
      if (value) params.set(k + suffix, value);
      else params.delete(k + suffix);
    };
    assign('cam', custom ? mapBoxText(custom) : '');
    assign('layers', panelOpen ? '1' : '');
    for (const [param, on] of [['show', false], ['hide', true]]         ) {
      assign(param, layers.filter((l) => flipped.has(l.key) && (l.defaultOn !== false) === on).map((l) => l.key).sort().join(','));
    }
    if (options.standalone) assign('big', expanded ? '1' : '');
    else if (expanded) params.set('map-full', key);
    else if (params.get('map-full') === key) params.delete('map-full');
  }
  function restore(params = new URLSearchParams(location.search)) {
    const camera = readMapBox(params.get('cam' + suffix));
    custom = camera ? clamp(camera) : null;
    panelOpen = params.get('layers' + suffix) === '1';
    expanded = options.standalone ? params.get('big') === '1' : params.get('map-full') === key;
    flipped.clear();
    for (const l of layers) {
      const field = (l.defaultOn === false ? 'show' : 'hide') + suffix;
      if ((params.get(field) || '').split(',').includes(l.key)) flipped.add(l.key);
    }
    gestures.resetPointers();
    draw();
  }
  function commit(push         ) {
    draw();
    if (options.save) options.save(push);
    else {
      const url = new URL(location.href);
      write(url.searchParams);
      commitMapURL(url, push);
    }
  }
  const reset = () => { custom = null; commit(true); };
  const gestures = bindMapGestures({
    surface: svg, box, reset, grab,
    move: (b, factor, at) => mapZoomBox(b, factor, at, [world[2] / 128, world[3] / 128], [world[2], Math.max(world[2], world[3])]),
    apply: (b, push) => {
      custom = clamp(b).map((v) => +v.toFixed(5))          ;
      commit(push);
    },
  });
  const controls = mountMapControls({
    frame, name: key, zoom: (k) => gestures.zoom(k), reset,
    layers: layers.map((l) => ({
      key: l.key, title: l.title, available: l.available, checked: () => enabled(l),
      toggle(on         ) {
        if (on === (l.defaultOn !== false)) flipped.delete(l.key);
        else flipped.add(l.key);
        commit(true);
      },
    })),
    selected: options.selected, clear: options.clear,
    open: () => panelOpen,
    setOpen: (on) => { panelOpen = on; commit(true); },
    big: () => expanded,
    expand: (on) => { expanded = on; commit(true); },
  });
  const setView = (b          , resetCamera = false) => {
    home = b.map((n) => +n.toFixed(5))          ;
    if (resetCamera) custom = null;
    draw();
  };
  if (!options.standalone) {
    window.addEventListener('popstate', () => restore());
    window.addEventListener('pageshow', () => restore());
    restore();
  }
  new ResizeObserver(() => {
    if (svg.clientWidth && svg.clientHeight) draw();
  }).observe(frame);
  return { setView, draw, box, custom: () => !!custom, write, restore, sync: controls.sync };
}

// @ts-check

// The full header stays in the HTML, including the no-JavaScript version of every link.
(function () {
  "use strict";
  const top = document.querySelector("header.top");
  const bar = top?.querySelector(".topin"),
    nav = top?.querySelector("#nav");
  const menu = /** @type {HTMLButtonElement|null} */ (top?.querySelector(".menu-btn"));
  if (!top || !bar || !nav || !menu) return;
  const ru = document.documentElement.lang === "ru";
  const mainLinks = document.createElement("nav");
  mainLinks.setAttribute("aria-label", ru ? "Основные разделы" : "Main sections");
  mainLinks.className = "nav-primary";
  const links = Array.from(nav.querySelectorAll("a"));
  const direct = links.find((a) => a.pathname.endsWith("/compare/"));
  for (const link of links) {
    if (!/^\/(en|ru)\/(y|mt|clade|countries|map|findings)\/$/.test(link.pathname)) continue;
    link.classList.add("nav-core");
    mainLinks.appendChild(link.cloneNode(true));
  }
  bar.insertBefore(mainLinks, menu);
  if (direct) {
    direct.classList.add("nav-compare");
    bar.insertBefore(direct, menu);
  }
  bar.classList.add("nav-ready");

  const restore = () => {
    const open = new URL(location.href).searchParams.get("menu") === "1";
    top.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", String(open));
  };
  const remember = () => {
    const url = new URL(location.href);
    if (top.classList.contains("open")) url.searchParams.set("menu", "1");
    else url.searchParams.delete("menu");
    if (url.href !== location.href) history.pushState(history.state, "", url);
  };
  // The head script handles the button before the deferred bundle arrives.
  window.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    if (menu.contains(event.target)) {
      remember();
      return;
    }
    if (top.classList.contains("open") && !nav.contains(event.target)) {
      top.classList.remove("open");
      menu.setAttribute("aria-expanded", "false");
      remember();
    }
  });
  window.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || (event.target instanceof Element && event.target.closest(".search"))) return;
    if (new URL(location.href).searchParams.has("menu")) {
      if (top.classList.contains("open")) {
        top.classList.remove("open");
        menu.setAttribute("aria-expanded", "false");
        menu.focus();
      }
      remember();
    }
  });
  window.addEventListener("popstate", restore);
  window.addEventListener("pageshow", restore);
  if (top.classList.contains("open") && !new URL(location.href).searchParams.has("menu")) remember();
  else restore();

  if (!/^\/(ru|en)\/(c|region|ethnic|clade|mt-clade)\/[^/]+\/$/.test(location.pathname)) return;
  const main = document.querySelector("main"),
    title = main?.querySelector("h1");
  if (!main || !title || main.querySelector(".toc")) return;
  /** @type {Map<string,{label:string,heading:HTMLElement}>} */
  const targets = new Map();
  for (const heading of main.querySelectorAll("h2")) {
    const link = heading.querySelector("a.anchor");
    const id = link?.getAttribute("href")?.slice(1) || heading.id || heading.closest(".panel[id]")?.id;
    const label = (heading.textContent || "").replace(/\s*#\s*$/, "").trim();
    if (!id || !label || targets.has(id) || !document.getElementById(id)) continue;
    targets.set(id, { label, heading });
  }
  if (targets.size < 2) return;
  const wrapper = document.createElement("nav");
  wrapper.className = "chapter-picker";
  wrapper.id = "chapters";
  const label = ru ? "Разделы страницы" : "Page sections";
  wrapper.setAttribute("aria-label", label);
  const select = document.createElement("select");
  select.id = "chapter-jump";
  select.setAttribute("aria-label", label);
  select.autocomplete = "off";
  select.appendChild(new Option(label + " · " + targets.size, ""));
  for (const [id, entry] of targets) {
    select.appendChild(new Option(entry.label, id));
    const back = document.createElement("a");
    back.className = "chapter-up";
    back.href = "#chapters";
    back.textContent = "↑";
    back.setAttribute("aria-label", ru ? "К списку разделов" : "Back to page sections");
    back.title = back.getAttribute("aria-label") || "";
    entry.heading.appendChild(back);
  }
  wrapper.appendChild(select);
  title.insertAdjacentElement("afterend", wrapper);
  const sync = () => {
    const id = location.hash.slice(1).split(/[=&]/, 1)[0];
    select.value = targets.has(id) ? id : "";
    if (id === "chapters") select.focus({ preventScroll: true });
  };
  select.onchange = () => {
    if (!select.value) {
      location.hash = "chapters";
      return;
    }
    const target = document.getElementById(select.value);
    if (!target) return;
    target.setAttribute("tabindex", "-1");
    location.hash = select.value;
    target.scrollIntoView({ block: "start" });
    target.focus({ preventScroll: true });
  };
  window.addEventListener("hashchange", sync);
  window.addEventListener("pageshow", sync);
  sync();
})();

(function () {
  "use strict";
  var lang = document.body.getAttribute("data-lang") || "en";

  // Metrika goals with visit params; the counter loads on the first user action, so early events wait in a queue
  var ymQueue = [], ymWaiting = false;
  var ymFlush = function (tries) {
    if (typeof window.ym === "function") {
      ymQueue.splice(0).forEach(function (e) { try { window.ym(window.ftdYmId, "reachGoal", e[0], e[1]); } catch (err) { /* counter blocked */ } });
      ymWaiting = false;
    } else if (tries < 60) setTimeout(function () { ymFlush(tries + 1); }, 500);
    else { ymQueue.length = 0; ymWaiting = false; }
  };
  window.ftdTrack = function (goal, params) {
    if (!window.ftdYmId) return;
    ymQueue.push([goal, params]);
    if (!ymWaiting) { ymWaiting = true; ymFlush(0); }
  };
  // a query is sent once typing pauses (or at once when a result is picked), once per field;
  // a query that found nothing and looks like a kit number or an e-mail stays here
  var searchTimers = {}, searchSent = {};
  window.ftdTrackSearch = function (where, query, found, now) {
    if (!window.ftdYmId) return;
    clearTimeout(searchTimers[where]);
    var send = function () {
      var v = String(query || "").trim().toLowerCase().slice(0, 40);
      if (v.length < 2 || searchSent[where] === v) return;
      if (!found && /@|\d{5,}/.test(v)) return;
      searchSent[where] = v;
      var p = {};
      p[where] = {};
      p[where][found ? "found" : "empty"] = v;
      window.ftdTrack("search", p);
    };
    if (now) send(); else searchTimers[where] = setTimeout(send, 1500);
  };

  // a page prerendered on hover is not a visit yet: remember its language only once it is shown
  var saveLang = function () { try { localStorage.setItem("ftdnastat_lang", lang); } catch (e) {} };
  if (document.prerendering) document.addEventListener("prerenderingchange", saveLang, { once: true });
  else saveLang();
  var sw = document.querySelector("[data-lang-switch]");
  if (sw) {
    const translatedPath = sw.getAttribute("href");
    const syncLanguageLink = () => { sw.href = translatedPath + location.search + location.hash; };
    syncLanguageLink();
    window.addEventListener("hashchange", syncLanguageLink);
    window.addEventListener("popstate", syncLanguageLink);
    // Filters can also call replaceState, which emits neither event.
    for (const event of ["focus", "pointerdown", "contextmenu", "click"]) sw.addEventListener(event, syncLanguageLink);
  }

  // a deferred card keeps its light content until the trees arrive; after a failed fetch the next card asks again
  var panelsSrc = document.querySelector("[data-panels-src]");
  if (panelsSrc && "IntersectionObserver" in window) {
    const base = panelsSrc.getAttribute("data-panels-src");
    var fill = function (card) {
      const url = card.dataset.batch === undefined ? base : base.replace(/\.json$/, "-" + card.dataset.batch + ".json");
      const slug = card.getAttribute("data-panels");
      window.ftdJson(url, url !== base).then(async function (m) {
        // An open catalog can retain the previous release's batch number.
        if (url !== base && !m?.[slug]) m = await window.ftdJson(base);
        var html = m[slug], head = card.querySelector(".ccard-n");
        if (!html || !head) return;
        while (head.nextSibling) card.removeChild(head.nextSibling);
        head.insertAdjacentHTML("afterend", html);
        io.unobserve(card);
      }).catch(function () { /* Keep the light card. Re-entering the viewport retries the batch. */ });
    };
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) fill(e.target); }); }, { rootMargin: "800px 0px" });
    document.querySelectorAll("[data-panels]").forEach(function (c) { io.observe(c); });
  }

  var box = document.querySelector("[data-filterable]");
  if (box) {
    var grp = "all", minn = 1, name = "", raw = "", sure = false;
    var sel = document.querySelector("[data-filter=minn]");
    var tabs = document.querySelector("[data-filter=grp]");
    var nameInput = document.querySelector("[data-filter=name]");
    var sureBox = document.querySelector("[data-filter=sure]");
    if (sel) minn = +sel.value;
    var defMinn = minn;
    // filter state lives in the hash so a copied link reopens the same view
    // ?q= comes from the header search form without JS
    var readHash = function () {
      var h = new URLSearchParams(location.hash.replace(/^#/, ""));
      var qs = new URLSearchParams(location.search);
      if (qs.get("q") && !h.get("q")) h.set("q", qs.get("q"));
      if (h.get("grp")) grp = h.get("grp");
      if (h.get("n") && !isNaN(+h.get("n"))) minn = +h.get("n");
      if (h.get("q")) { raw = h.get("q"); name = window.Fold.fold(raw); }
      sure = h.get("sure") === "1";
      if (sureBox) sureBox.checked = sure;
      if (tabs) tabs.querySelectorAll(".tab").forEach(function (x) { x.setAttribute("aria-pressed", x.getAttribute("data-v") === grp); });
      if (sel) { if (![].some.call(sel.options, function (o) { return +o.value === minn; })) { var o = document.createElement("option"); o.value = minn; o.textContent = "≥ " + minn; sel.appendChild(o); } sel.value = String(minn); }
      if (nameInput) nameInput.value = raw;
      return h.get("q");
    };
    var isFilterHash = function (hash) { return /(^|&)(grp|n|q|sure)=/.test(hash.replace(/^#/, "")); };
    var writeHash = function () {
      var h = new URLSearchParams();
      if (grp !== "all") h.set("grp", grp);
      if (minn !== defMinn) h.set("n", String(minn));
      if (name) h.set("q", raw);
      if (sure) h.set("sure", "1");
      var s = h.toString();
      // a section anchor (#турция) is not ours: leave it alone unless filters are set
      if (!s && location.hash && !isFilterHash(location.hash)) return;
      // ?q= is folded into the hash state; any other query param stays as it came
      var qs = new URLSearchParams(location.search);
      qs.delete("q");
      var search = qs.toString() ? "?" + qs.toString() : "";
      var url = location.pathname + search + (s ? "#" + s : "");
      if (url !== location.pathname + location.search + location.hash) history.replaceState(null, "", url);
    };
    var count = document.querySelector("[data-count]");
    // one filter drives every list on the page (the ancient page has a Y and an mt table)
    var rows = [];
    // data-search-text: the name filter also reads the visible cells (ancient samples keep only hidden fields in data-name)
    document.querySelectorAll("[data-filterable]").forEach(function (b) { var text = b.hasAttribute("data-search-text"); Array.prototype.forEach.call(b.tagName === "TABLE" ? b.tBodies[0].rows : b.querySelectorAll("[data-grp]"), function (tr) { tr.searchText = text; rows.push(tr); }); });
    var sections = document.querySelectorAll("[data-hide-empty]");
    var apply = function () {
      var shown = 0;
      rows.forEach(function (tr) {
        if (name && tr.folded == null) tr.folded = window.Fold.fold(tr.searchText ? (tr.getAttribute("data-name") || "") + " " + tr.textContent : tr.getAttribute("data-name") || tr.textContent);
        var ok = (grp === "all" || tr.getAttribute("data-grp") === grp) && +tr.getAttribute("data-n") >= minn && (!name || tr.folded.indexOf(name) >= 0) && !(sure && tr.hasAttribute("data-unsure"));
        tr.hidden = !ok;
        if (ok) shown++;
      });
      Array.prototype.forEach.call(sections, function (s) { s.hidden = !s.querySelector("tbody tr:not([hidden])"); });
      if (count) count.textContent = shown + " / " + rows.length;
      var empty = document.querySelector("[data-empty]");
      if (empty) empty.hidden = shown > 0;
      writeHash();
    };
    var reset = document.querySelector("[data-reset]");
    if (reset) reset.addEventListener("click", function (e) { e.preventDefault(); grp = "all"; minn = 1; name = ""; raw = ""; sure = false; if (sureBox) sureBox.checked = false; if (sel) sel.value = "1"; if (nameInput) nameInput.value = ""; if (tabs) tabs.querySelectorAll(".tab").forEach(function (x) { x.setAttribute("aria-pressed", x.getAttribute("data-v") === "all"); }); apply(); });
    if (nameInput) nameInput.addEventListener("input", function () { raw = nameInput.value.trim(); name = window.Fold.fold(raw); apply(); });
    var scrollToAncientResult = function (query) {
      if (!query || !query.trim() || !nameInput || !/\/c\/[^/]+\/ancient\/$/.test(location.pathname)) return;
      var firstResult = document.querySelector(".epoch:not([hidden]) tbody tr:not([hidden]), [data-empty]:not([hidden])");
      if (firstResult) firstResult.scrollIntoView({ block: "center" });
    };
    window.addEventListener("hashchange", function () {
      if (isFilterHash(location.hash) || !location.hash) {
        var query = readHash();
        apply();
        scrollToAncientResult(query);
      }
    });
    var initialQuery = readHash();
    if (tabs) tabs.addEventListener("click", function (e) {
      var b = e.target.closest(".tab");
      if (!b) return;
      grp = b.getAttribute("data-v");
      tabs.querySelectorAll(".tab").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
      apply();
    });
    if (sel) sel.addEventListener("change", function () { minn = +sel.value; apply(); });
    if (sureBox) sureBox.addEventListener("change", function () { sure = sureBox.checked; apply(); });
    apply();
    scrollToAncientResult(initialQuery);
  }

  // a link to a row inside a folded list (#b-<branch> among the Mitotree branches) opens the fold
  var openTarget = function () {
    var id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch (e) { return; }
    var el = id && document.getElementById(id);
    // links from forums still carry the old anchor made from the heading text
    var old = id && !el && [].find.call(document.querySelectorAll("h2[data-old], p[id][data-old]"), function (h) { return h.getAttribute("data-old") === id; });
    if (old) {
      var to = old.id ? "#" + old.id : old.querySelector("a.anchor").getAttribute("href");
      history.replaceState(null, "", to);
      el = document.getElementById(to.slice(1));
      if (el) el.scrollIntoView();
    }
    var d = el && el.closest("details");
    if (d && !d.open) { d.open = true; el.scrollIntoView(); }
  };
  openTarget();
  window.addEventListener("hashchange", openTarget);

  // sticky filter rows sit under the header, whatever height the menu wraps to
  var hdr = document.querySelector("header.top");
  if (hdr && window.ResizeObserver) new ResizeObserver(function () { document.documentElement.style.setProperty("--hdr", hdr.offsetHeight + "px"); }).observe(hdr);

  // lastFound: whether the shown list has real hits; without them it still holds the "all countries" link
  var q = document.getElementById("q"), out = document.getElementById("q-out"), lastFound = false, idx = null, labels = null, cultures = null, peoples = null, shards = {};
  var fold = window.Fold.fold;
  if (q && out) {
    var searchWords = window.ftdSearchStrings && window.ftdSearchStrings[lang];
    if (searchWords) Object.keys(searchWords).forEach(function (key) { q.setAttribute("data-" + key, searchWords[key]); });
    var searchOpen = false, searchRevision = 0, mtInitialTimer = null, mtInitialResolve = null, searchPending = false, renderingResults = false, submitRevision = 0, submitMovedToResult = false;
    var hideResults = function () {
      out.hidden = true;
      lastFound = false;
      q.setAttribute("aria-expanded", "false");
    };
    var dismiss = function () {
      searchOpen = false;
      searchRevision++;
      searchPending = false;
      submitRevision = 0;
      submitMovedToResult = false;
      cancelMtInitial();
      hideResults();
    };
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
    var cancelMtInitial = function () {
      clearTimeout(mtInitialTimer);
      mtInitialTimer = null;
      if (mtInitialResolve) { var resolve = mtInitialResolve; mtInitialResolve = null; resolve(); }
    };
    var loadingStatus = function () {
      var text = q.getAttribute("data-loading") || (lang === "ru" ? "Ищем…" : "Searching…");
      return '<div class="q-status" role="status"><span class="q-spinner" aria-hidden="true"></span><span>' + esc(text) + "</span></div>";
    };
    var writeResults = function (html) {
      var active = document.activeElement, href = out.contains(active) && active.getAttribute ? active.getAttribute("href") : null;
      renderingResults = true;
      try { out.innerHTML = html; } finally { renderingResults = false; }
      if (href) {
        var links = out.querySelectorAll("a"), target = null;
        for (var i = 0; i < links.length; i++) if (links[i].getAttribute("href") === href) { target = links[i]; break; }
        (target || q).focus();
      }
    };
    var showLoading = function () {
      writeResults(loadingStatus());
      out.hidden = false;
      q.setAttribute("aria-expanded", "true");
      fit();
    };
    // "Z1842", "J-Z1842", "J1-Z1842", "R-L23": the SNP part after the dash names the shard /search/clade-<letter>.json
    var SNP_RE = /^(?:[A-Z]{1,5}\d*[A-Z]?-)?([A-Z]{1,4}\d[A-Z0-9._-]*)$/;
    // a starred remainder label (G-CTS574*) copied from a page still finds its branch
    var snpOf = function (v) { var m = v.toUpperCase().replace(/\*$/, "").match(SNP_RE); return m ? m[1] : null; };
    // branches without a page: /search/small-top-<2 SNP characters>.json answers two or three typed characters, /search/small-<4>.json the rest;
    // their rows point into /search/small-pages.json, and a page slug follows from its name
    var fileKey = function (s) { return s.toLowerCase().replace(/[^a-z0-9]/g, "_"); };
    var slugOf = function (name) { return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""); };
    var smallPages = null;
    var pagesOnce = function () { return smallPages || (smallPages = fetch("/search/small-pages.json").then(function (r) { return r.ok ? r.json() : Promise.reject(r.status); }).catch(function (err) { smallPages = null; throw err; })); };
    // [name without the page's letter prefix, kits, page, anchor (1 itself)[, label]] → the row shape of the page shards
    var unpack = function (pages, r) { var page = pages[r[2]], name = r[0].indexOf("-") >= 0 ? r[0] : page.slice(0, page.indexOf("-") + 1) + r[0]; return [name, slugOf(page), r[1], r[4] || "", page, r[3] === 1 ? name : r[3] || ""]; };
    var smallRows = function (snp) {
      var full = snp.length >= 4 && shards["small:" + snp.slice(0, 4)];
      if (full) return full;
      var top = snp.length >= 2 && shards["smalltop:" + snp.slice(0, 2)];
      return top ? (top.t[snp.slice(0, 3)] || []).map(function (i) { return top.r[i]; }) : [];
    };
    // a row of a branch without a page names its page (e[4]) and the row to light up there (e[5])
    var cladeHref = function (dir, e) { return "/" + lang + "/" + dir + "/" + (e[1] ? esc(e[1]) + "/" : "") + (e[5] ? "#b-" + esc(encodeURIComponent(e[5])) : ""); };
    // mt names are letters and digits with ' . ! ^ + " - (H1a1, L3'4'6, H1-T16189C!, T2h2^ and A13"56 in Mitotree): the shard is the first letter
    var MT_RE = /^[A-Z][A-Z0-9'.!^+"-]*$/;
    var mtKey = function (v) {
      var u = v.toUpperCase(), prefixes = window.ftdMtSecondLetters;
      if (!MT_RE.test(u)) return null;
      if (prefixes && (!(u[0] in prefixes) || (u.length > 1 && !prefixes[u[0]].includes(u[1])))) return null;
      return "mt:" + u[0];
    };
    // a Mitotree branch counts Discover samples, not kits
    var mtCount = function (e) { return e[6] === "mito" ? (e[2] ? amount(+e[2], "data-samples") + " · Mitotree" : "Mitotree") : amount(+e[2], "data-kits"); };
    // an mt mutation by its position or in full: "16519", "T16519C", "16519C"
    var MTSNP_RE = /^[ACGT]?(\d{2,5})/;
    var mtSnpKey = function (v) { var m = v.toUpperCase().match(MTSNP_RE); return m ? "mtsnp:" + m[1].slice(0, 2) : null; };
    var mtSnpHits = function (v) {
      var key = mtSnpKey(v), shard = key && shards[key];
      if (!shard) return [];
      var up = v.toUpperCase(), pos = /^\d/.test(up) ? up.match(/^\d+/)[0] : null, posOf = function (r) { return (r[0].match(/\d+/) || [""])[0]; };
      // "(G263A)" is an unstable G263A: the brackets do not take part in matching
      var bare = function (r) { return r[0].replace(/^\(/, "").toUpperCase(); };
      var hits = shard.filter(function (r) { return pos ? posOf(r).indexOf(pos) === 0 : bare(r).indexOf(up) === 0; });
      var exact = function (r) { return bare(r).replace(/\)$/, "") === up || (pos && posOf(r) === pos); };
      var order = function (a, b) { return (a[6] ? 1 : 0) - (b[6] ? 1 : 0) || b[3] - a[3]; };
      return hits.filter(exact).sort(order).concat(hits.filter(function (r) { return !exact(r); }).sort(order))
        .map(function (r) { var mito = r[6] === "mito"; return [r[1], r[2], r[3], "", r[4], r[5], mito ? "mito" : "", r[0], mito ? "" : r[6] || ""]; });
    };
    var mtHits = function (v) {
      var key = mtKey(v), shard = key && shards[key], names = {};
      var up = v.toUpperCase();
      var hits = shard ? shard.filter(function (e) { return e[0].toUpperCase().indexOf(up) === 0; }) : [];
      return hits.filter(function (e) { return e[0].toUpperCase() === up; }).concat(hits.filter(function (e) { return e[0].toUpperCase() !== up; }), mtSnpHits(v))
        .filter(function (e) { var k = e[0] + "|" + (e[7] || ""); if (names[k]) return false; names[k] = true; return true; }).slice(0, 6);
    };
    var cladeHits = function (v) {
      var snp = snpOf(v), none = { exact: [], rest: [] };
      if (!snp) return none;
      var shard = (shards[snp[0]] || []).concat(smallRows(snp));
      if (!shard.length) return none;
      var up = v.toUpperCase().replace(/\*$/, "");
      var exact = function (e) { var name = e[0].toUpperCase(), dash = name.indexOf("-"); return name === up || name.slice(dash + 1) === snp || (e[3] && e[3].toUpperCase() === up); };
      var hits = shard.filter(function (e) {
        var name = e[0].toUpperCase(), dash = name.indexOf("-");
        return name.indexOf(up) === 0 || (dash >= 0 && name.slice(dash + 1).indexOf(snp) === 0) || (e[3] && e[3].toUpperCase().indexOf(up) === 0);
      });
      // the shard is sorted by kits; an exact SNP match still goes first (Z1842 before Z18426)
      return { exact: hits.filter(exact), rest: hits.filter(function (e) { return !exact(e); }) };
    };
    // any SNP of a branch: /search/snp-<3 chars>.json, or <4 chars> for the prefixes in /search/snp-split.json; e[6] is the SNP
    var snpSplit = null;
    var snpFile = function (snp) {
      if (!snpSplit || snp.length < 3) return null;
      var split = snpSplit[snp.slice(0, 3).replace(/[^A-Z0-9]/g, "_")];
      return split && snp.length < 4 ? null : "snp:" + snp.slice(0, split ? 4 : 3);
    };
    var snpHits = function (v) {
      var snp = snpOf(v), key = snp && snpFile(snp), shard = key && shards[key];
      if (!shard) return { exact: [], rest: [] };
      var hits = shard.filter(function (e) { return e[6].toUpperCase().indexOf(snp) === 0; });
      // a short prefix of some other SNP of a branch is noise ("M267" → L-M20 by M2673): only from five characters
      var rest = snp.length < 5 ? [] : hits.filter(function (e) { return e[6].toUpperCase() !== snp; }).sort(function (a, b) { return b[2] - a[2]; });
      return { exact: hits.filter(function (e) { return e[6].toUpperCase() === snp; }), rest: rest };
    };
    // "J1", "R1b", "G2a": a label prefix, exact label first, one row per page
    var labelHits = function (v) {
      if (!labels) return [];
      var up = v.toUpperCase().replace(/\*$/, ""), seen = {};
      var hits = labels.filter(function (e) { return e[3].toUpperCase().indexOf(up) === 0; });
      var exact = function (e) { return e[3].toUpperCase() === up; };
      return hits.filter(exact).concat(hits.filter(function (e) { return !exact(e) && !e[4]; }), hits.filter(function (e) { return !exact(e) && e[4]; }))
        .filter(function (e) { if (seen[e[1]]) return false; seen[e[1]] = true; return true; });
    };
    var yHits = function (v) {
      var byLabel = labelHits(v), names = {};
      var c = cladeHits(v), sn = snpHits(v);
      return byLabel.concat(c.exact, sn.exact, c.rest, sn.rest).filter(function (e) { if (names[e[0]]) return false; names[e[0]] = true; return true; }).slice(0, 8);
    };
    // data-kits / data-samples hold the word forms "one|few|many" (ru) or "one|other" (en), as plural() in render.js
    var amount = function (n, attr) {
      var f = q.getAttribute(attr).split("|"), m10 = n % 10, m100 = n % 100;
      var w = f.length < 3 ? f[n === 1 ? 0 : 1] : m10 === 1 && m100 !== 11 ? f[0] : m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20) ? f[1] : f[2];
      return n.toLocaleString(lang === "ru" ? "ru-RU" : "en-US") + " " + w;
    };
    var render = function () {
      if (!searchOpen) return;
      var v = q.value.trim().toLowerCase(), fv = fold(v), mk1 = v.length === 1 ? mtKey(v) : null;
      // one letter may be an mt haplogroup that goes first: countries alone would show and then jump down
      if (mk1 && (shards[mk1] === null || (mtInitialTimer && shards[mk1] === undefined))) { if (searchPending) showLoading(); else hideResults(); return; }
      var clades = v ? yHits(v) : [], mts = v ? mtHits(v) : [];
      var cults = fv && cultures ? cultures.filter(function (e) { return (e.k || (e.k = fold(e[1] + " | " + e[2] + " | " + e[3]))).indexOf(fv) >= 0; }).slice(0, 6) : [];
      var peops = fv && peoples ? peoples.filter(function (e) { return (e.k || (e.k = fold(e[1] + " | " + e[2] + " | " + e[0] + " | " + (e[6] || []).join(" | ")))).indexOf(fv) >= 0; }).slice(0, 6) : [];
      // the country index and the branch shards arrive independently: render whichever is ready
      if (!v || (!idx && !clades.length && !mts.length && !cults.length && !peops.length)) { if (searchPending) showLoading(); else hideResults(); return; }
      var hits = (fv ? idx || [] : []).filter(function (e) { return (e.k || (e.k = fold(e.en + " | " + e.ru + (e.f ? " | " + e.f : "")))).indexOf(fv) >= 0; }).slice(0, clades.length || mts.length || cults.length || peops.length ? 6 : 12);
      var rows = hits.map(function (e) { return '<a href="/' + lang + "/c/" + esc(e.s) + '/"><span>' + esc(lang === "ru" ? e.ru : e.en) + '</span><span class="mono dim">' + (+e.y) + " / " + (+e.mt) + "</span></a>"; });
      // one letter names an mt haplogroup ("H", "U"): it goes before the countries that merely contain the letter
      var mtRow = function (e) { return '<a href="' + cladeHref("mt-clade", e) + '"><span lang="en">' + esc(e[0]) + (e[7] ? ' <small>' + esc(e[7]) + (e[8] ? " · YFull " + esc(e[8]) : "") + "</small>" : "") + (e[4] ? ' <small>→ ' + esc(e[4]) + "</small>" : "") + '</span><span class="mono dim">' + esc(mtCount(e)) + "</span></a>"; };
      var mtRows = mts.length ? ['<span class="q-group dim">' + esc(q.getAttribute("data-clades-mt")) + "</span>"].concat(mts.map(mtRow)) : [];
      if (v.length === 1 && mts.length && mts[0][0].toUpperCase() === v.toUpperCase()) { rows = mtRows.concat(rows); mtRows = []; }
      if (peops.length) rows.push('<span class="q-group dim">' + esc(q.getAttribute("data-peoples")) + "</span>", peops.map(function (e) { return '<a href="/' + lang + "/ethnic/" + esc(e[0]) + '/"><span>' + esc(lang === "ru" ? e[1] : e[2]) + '</span><span class="mono dim">' + (e[5] === "FTDNA" ? "FTDNA · Y " + (+e[3]) : (+e[3]) + " / " + (+e[4])) + "</span></a>"; }).join(""));
      if (clades.length) rows.push('<span class="q-group dim">' + esc(q.getAttribute("data-clades")) + "</span>", clades.map(function (e) { return '<a href="' + cladeHref("clade", e) + '"><span lang="en">' + esc(e[0]) + (e[3] && e[3] !== e[0] ? ' <small>' + esc(e[3]) + "</small>" : "") + (e[6] ? ' <small>' + esc(e[6]) + (e[7] ? " · YFull " + esc(e[7]) : "") + "</small>" : "") + (e[4] ? ' <small>→ ' + esc(e[4]) + "</small>" : "") + '</span><span class="mono dim">' + esc(amount(+e[2], "data-kits")) + "</span></a>"; }).join(""));
      if (mtRows.length) rows.push.apply(rows, mtRows);
      if (cults.length) rows.push('<span class="q-group dim">' + esc(q.getAttribute("data-cultures")) + "</span>", cults.map(function (e) { return '<a href="/' + lang + "/culture/" + esc(e[0]) + '/"><span>' + esc(lang === "ru" ? e[1] : e[2]) + '</span><span class="mono dim">' + esc(amount(+e[4], "data-samples")) + "</span></a>"; }).join(""));
      lastFound = rows.length > 0;
      if (!searchPending) window.ftdTrackSearch("header", v, lastFound);
      writeResults((searchPending ? loadingStatus() : "") + (rows.length
        ? rows.join("")
        : searchPending ? "" : '<span class="q-none dim">' + esc(q.getAttribute("data-none")) + '</span><a href="/' + lang + "/countries/?q=" + encodeURIComponent(v) + '">' + esc(q.getAttribute("data-all")) + "</a>"));
      out.hidden = false;
      q.setAttribute("aria-expanded", "true");
      fit();
    };
    var loading = {};
    var loadShard = function (letter) {
      if (shards[letter] !== undefined) return loading[letter] || Promise.resolve();
      shards[letter] = null;
      var small = letter.indexOf("small:") === 0, top = letter.indexOf("smalltop:") === 0, bySnp = letter.indexOf("snp:") === 0;
      var file = letter.indexOf("mtsnp:") === 0 ? "mtsnp-" + letter.slice(6) : letter.indexOf("mt:") === 0 ? "mt-clade-" + letter.slice(3).toLowerCase() : small ? "small-" + fileKey(letter.slice(6)) : top ? "small-top-" + fileKey(letter.slice(9)) : bySnp ? "snp-" + fileKey(letter.slice(4)) : "clade-" + letter.toLowerCase();
      if (top && window.ftdSmallPrefixes && !window.ftdSmallPrefixes.includes(fileKey(letter.slice(9)))) {
        shards[letter] = { r: [], t: {} };
        return Promise.resolve();
      }
      // a missing file is an empty answer; a failed fetch is forgotten so the next keystroke retries it
      var got = window.ftdJson("/search/" + file + ".json", true);
      return (loading[letter] = (small || top || bySnp ? Promise.all([pagesOnce(), got]).then(function (x) {
        var pages = x[0], j = x[1], un = function (r) { return unpack(pages, r); };
        if (bySnp) return (j || []).map(function (r) { return un(r.slice(1)).concat([r[0], r[6] || ""]); });
        return small ? (j || []).map(un) : { r: j ? j.r.map(un) : [], t: j ? j.t : {} };
      }) : got.then(function (j) { return j || []; })).then(function (j) { shards[letter] = j; render(); }).catch(function () { delete shards[letter]; delete loading[letter]; render(); }));
    };
    var splitLoading = null;
    var loadSnps = function (snp, fromInput) {
      if (!splitLoading) splitLoading = fetch("/search/snp-split.json").then(function (r) { return r.ok ? r.json() : Promise.reject(r.status); }).then(function (keys) {
        snpSplit = {};
        keys.forEach(function (k) { snpSplit[k] = true; });
      }).catch(function () { splitLoading = null; });
      return splitLoading.then(function () {
        if (fromInput && snpOf(q.value.trim()) !== snp) return;
        var key = snpFile(snp);
        if (key) return loadShard(key);
      });
    };
    // Focus and input share in-flight requests; only a failed index needs another fetch.
    var indexes = new Map();
    var loadIndex = function (url, accept) {
      if (!indexes.has(url)) {
        indexes.set(url, window.ftdJson(url)
          .then(function (rows) { accept(rows); render(); })
          .catch(function () { indexes.delete(url); }));
      }
      return indexes.get(url);
    };
    var loadLabels = function () { return loadIndex("/search/clade-labels.json", function (rows) { labels = rows; }); };
    var loadIdx = function () {
      return Promise.all([
        loadIndex("/search.json", function (rows) { idx = rows; }),
        loadIndex("/search/cultures.json", function (rows) { cultures = rows; }),
        loadIndex("/search/peoples.json", function (rows) { peoples = rows; }),
        loadLabels(),
      ]);
    };
    var loadYNames = function (snp) {
      var jobs = [loadShard(snp[0])];
      if (snp.length >= 4) jobs.push(loadShard("small:" + snp.slice(0, 4)));
      else if (snp.length >= 2) jobs.push(loadShard("smalltop:" + snp.slice(0, 2)));
      return Promise.all(jobs);
    };
    var plain = function (s) { return String(s).replace(/&(amp|lt|gt|quot);/g, function (_, c) { return { amp: "&", lt: "<", gt: ">", quot: '"' }[c]; }); };
    var findY = async function (v) {
      var snp = snpOf(v), up = v.toUpperCase().replace(/\*$/, "");
      await Promise.all([loadLabels(), snp && loadYNames(snp)]);
      var e = labelHits(v).find(function (row) { return row[3].toUpperCase() === up; }) || cladeHits(v).exact[0];
      if (!e && snp && snp.length >= 3) {
        await loadSnps(snp);
        e = snpHits(v).exact[0];
      }
      return e && plain(cladeHref("clade", e));
    };
    var findMt = async function (v) {
      var key = mtKey(v), up = v.toUpperCase(), e;
      if (key) {
        await loadShard(key);
        e = mtHits(v).find(function (row) { return row[0].toUpperCase() === up && !row[7]; });
      }
      var mutation = mtSnpKey(v);
      if (!e && mutation) {
        await loadShard(mutation);
        e = mtHits(v).find(function (row) {
          var m = String(row[7] || "").toUpperCase();
          return m === up || m.replace(/^[ACGT]/, "") === up || (m.match(/\d+/) || [""])[0] === up;
        });
      }
      return e && plain(cladeHref("mt-clade", e));
    };
    // The 404 router knows the requested section. Try its tree before expanding the search.
    window.ftdFind = async function (v, kind) {
      v = String(v || "").trim();
      if (!v) return null;
      kind = String(kind || "").toLowerCase();
      if (kind === "clade") return await findY(v) || await findMt(v) || null;
      if (kind === "mt-clade") return await findMt(v) || await findY(v) || null;
      await loadIdx();
      var fv = fold(v);
      var country = function () { var e = (idx || []).filter(function (e) { return e.s === v.toLowerCase() || fold(e.en) === fv || fold(e.ru) === fv; })[0]; return e && "/" + lang + "/c/" + e.s + "/"; };
      var culture = function () { var e = (cultures || []).filter(function (e) { return e[0] === v.toLowerCase() || fold(e[1]) === fv || fold(e[2]) === fv; })[0]; return e && "/" + lang + "/culture/" + e[0] + "/"; };
      var people = function () { var e = (peoples || []).filter(function (e) { return e[0] === v.toLowerCase() || fold(e[1]) === fv || fold(e[2]) === fv || (e[6] || []).some(function (alias) { return fold(alias) === fv; }); })[0]; return e && "/" + lang + "/ethnic/" + e[0] + "/"; };
      if (kind === "c") return country() || people() || culture() || null;
      if (kind === "culture") return culture() || country() || null;
      if (kind === "ethnic") return people() || country() || null;
      return country() || people() || culture() || await findY(v) || await findMt(v) || null;
    };
    // nothing exact: the header search opens on the name, its list shows what is close
    window.ftdSuggest = function (v) { q.value = v; q.dispatchEvent(new Event("input")); q.focus(); };
    // a phone keyboard takes the lower half: the field goes to the top, the list below it fits what is left
    var narrow = window.matchMedia("(max-width:640px)"), vv = window.visualViewport;
    var lift = function () { if (narrow.matches && document.activeElement === q) q.scrollIntoView({ block: "start" }); };
    var fit = function () {
      if (!narrow.matches || out.hidden) { out.style.maxHeight = ""; return; }
      var bottom = vv ? vv.height + vv.offsetTop : window.innerHeight;
      out.style.maxHeight = Math.min(320, Math.max(120, bottom - out.getBoundingClientRect().top - 8)) + "px";
    };
    if (vv) { vv.addEventListener("resize", function () { lift(); fit(); }); vv.addEventListener("scroll", fit); }
    var loadSuggestions = function (v, deferInitial) {
      var snp = snpOf(v), mk = mtKey(v), ms = mtSnpKey(v), jobs = [loadIdx()];
      cancelMtInitial();
      if (snp) jobs.push(loadYNames(snp));
      if (snp && snp.length >= 3) jobs.push(loadSnps(snp, true));
      if (deferInitial && mk && v.length === 1 && shards[mk] === undefined) {
        jobs.push(new Promise(function (resolve) {
          mtInitialResolve = resolve;
          mtInitialTimer = setTimeout(function () {
            mtInitialTimer = null;
            mtInitialResolve = null;
            Promise.resolve(loadShard(mk)).then(resolve, resolve);
          }, 200);
        }));
      } else if (mk) jobs.push(loadShard(mk));
      if (ms) jobs.push(loadShard(ms));
      return Promise.all(jobs);
    };
    var updateSearch = function () {
      var revision = ++searchRevision, value = q.value.trim();
      submitRevision = 0;
      submitMovedToResult = false;
      searchOpen = true;
      searchPending = true;
      lastFound = false;
      var pending = loadSuggestions(value, true);
      render();
      Promise.resolve(pending).then(function () {
        if (revision !== searchRevision || !searchOpen || q.value.trim() !== value) return;
        searchPending = false;
        render();
      }, function () {
        if (revision !== searchRevision || !searchOpen || q.value.trim() !== value) return;
        searchPending = false;
        render();
      });
    };
    q.addEventListener("focus", function () { if (!searchOpen) updateSearch(); lift(); });
    q.addEventListener("input", updateSearch);
    var submitSearch = async function () {
      var revision = ++searchRevision, v = q.value.trim();
      submitRevision = revision;
      submitMovedToResult = false;
      searchOpen = true;
      searchPending = Boolean(v);
      if (v) { render(); await loadSuggestions(v, false); }
      if (revision !== searchRevision || q.value.trim() !== v) return;
      searchPending = false;
      render();
      var movedToResult = submitRevision === revision && submitMovedToResult;
      if (submitRevision === revision) { submitRevision = 0; submitMovedToResult = false; }
      if (document.activeElement !== q || movedToResult) return;
      var link = !out.hidden && out.querySelector("a");
      window.ftdTrackSearch("header", v, lastFound, true);
      location.href = link ? link.getAttribute("href") : "/" + lang + "/countries/?q=" + encodeURIComponent(v);
    };
    // arrows walk the result links; Escape closes and returns to the field
    var move = function (e, dir) {
      var links = Array.prototype.slice.call(out.querySelectorAll("a"));
      if (out.hidden || !links.length) return;
      e.preventDefault();
      var i = links.indexOf(document.activeElement);
      var next = i < 0 ? (dir > 0 ? 0 : links.length - 1) : i + dir;
      if (next < 0 || next >= links.length) { q.focus(); return; }
      links[next].focus();
    };
    q.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); submitSearch(); }
      if (e.key === "Escape") dismiss();
      if (e.key === "ArrowDown") move(e, 1);
    });
    // a picked result is the end of the query: send it before the page goes
    out.addEventListener("click", function (e) { if (e.target.closest("a")) window.ftdTrackSearch("header", q.value, lastFound, true); });
    out.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") move(e, 1);
      if (e.key === "ArrowUp") move(e, -1);
      if (e.key === "Escape") { q.focus(); dismiss(); }
    });
    document.addEventListener("click", function (e) { if (!out.contains(e.target) && e.target !== q) dismiss(); });
    q.form.addEventListener("focusout", function (e) {
      if (renderingResults) return;
      if (submitRevision === searchRevision && e.target === q && out.contains(e.relatedTarget)) submitMovedToResult = true;
      if (!q.form.contains(e.relatedTarget)) dismiss();
    });
  }

  function whenVisible(el, fn) {
    if (!("IntersectionObserver" in window)) return fn();
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        observer.disconnect();
        fn();
      }
    }, { rootMargin: "300px" });
    observer.observe(el);
  }

  const migrationMap = document.querySelector("figure.ymap");
  if (migrationMap) {
    const oldFold = migrationMap.closest("details.ymap-fold");
    if (oldFold) oldFold.open = true;
    const load = () => window.ftdScript("YmapCore", "ymap-core.js?v=3")
      .then(() => window.ftdScript(null, "ymap.js?v=8"))
      .catch(() => {
        const message = migrationMap.querySelector(".ymap-gate p");
        if (message) message.textContent = message.parentElement.dataset.error || JSON.parse(document.getElementById("ymap-data").textContent).s.ymapError;
      });
    const openHash = () => {
      const heading = document.getElementById("ymap");
      if (!heading || !/^#ymap(=|$)/.test(location.hash)) return false;
      heading.scrollIntoView();
      load();
      return true;
    };
    window.addEventListener("hashchange", openHash);
    if (new URLSearchParams(location.search).get("map-full") === "route") load();
    else if (!openHash()) {
      const compare = migrationMap.closest("#cc-map");
      if (compare && compare.hidden && !("IntersectionObserver" in window)) {
        document.addEventListener("ymap:branches", load, { once: true });
      } else whenVisible(migrationMap, load);
    }
  }

  // CSV export: csv.js is fetched on the first click, not with the page
  var csvBtns = document.querySelectorAll("[data-csv]");
  if (csvBtns.length) {
    var csvReady = null;
    var csvLoad = function () {
      if (window.FtdnaCsv) return Promise.resolve();
      return csvReady || (csvReady = new Promise(function (ok, fail) {
        var s = document.createElement("script");
        s.src = "/assets/csv.js";
        s.onload = ok;
        s.onerror = function () { csvReady = null; fail(); };
        document.head.appendChild(s);
      }));
    };
    csvBtns.forEach(function (b) {
      b.hidden = false;
      var label = b.textContent;
      b.addEventListener("click", function () {
        if (b.disabled) return;
        b.disabled = true;
        csvLoad().then(function () { return window.FtdnaCsv.downloadCountry(b); }).catch(function (err) {
          console.error("csv export failed", err);
          b.textContent = b.getAttribute("data-error");
          setTimeout(function () { b.textContent = label; }, 3000);
        }).then(function () { b.disabled = false; });
      });
    });
  }

  // tree-ring.js is fetched on the first circle, not with the page
  var ringBars = document.querySelectorAll(".ring-bar");
  if (ringBars.length) {
    var ringFailed = false;
    var ringLoad = () => window.ftdScript("TreeRing", "tree-ring.js");
    var pref = function (k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } };
    var press = function (bar, sel, val, attr) { bar.querySelectorAll(sel).forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute(attr) === val)); }); };
    // under the circle the bars stay in the page for screen readers, off screen and out of the tab order
    var foldTree = function (box, away) {
      box.classList.toggle("tree-sr", away);
      box.querySelectorAll("a").forEach(function (a) { if (away) a.setAttribute("tabindex", "-1"); else a.removeAttribute("tabindex"); });
    };
    var setView = function (bar, view, levels) {
      var box = bar.nextElementSibling;
      var shown = box.nextElementSibling && box.nextElementSibling.classList.contains("tr-view") ? box.nextElementSibling : null;
      press(bar, "[data-view]", view, "data-view");
      press(bar, "[data-lv]", String(levels), "data-lv");
      bar.querySelector(".ring-opt").hidden = true;
      if (view !== "ring") { foldTree(box, false); if (shown) shown.hidden = true; return Promise.resolve(); }
      return ringLoad().then(function () {
        var v = window.TreeRing.draw(box, levels);
        v.hidden = false;
        foldTree(box, true);
        bar.querySelector(".ring-opt").hidden = false;
      }).catch(function (err) { ringFailed = true; console.error("tree circle failed", err); setView(bar, "bars", levels); });
    };
    var ringLevels = pref("treeLevels") === "2" ? 2 : 3;
    var levelsOf = function () { return ringLevels; };
    ringBars.forEach(function (bar) {
      // a block that starts with bars (data-start) keeps its own view: the saved choice neither applies to it nor comes from it
      var fixed = bar.getAttribute("data-start") === "bars";
      bar.hidden = false;
      bar.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        // a choice made on one tree is the page's choice: every tree that follows the saved view switches with it
        var peers = fixed ? [bar] : [].filter.call(ringBars, function (o) { return o.getAttribute("data-start") !== "bars"; });
        if (b.hasAttribute("data-view")) { var view = b.getAttribute("data-view"); if (!fixed) pref("treeView", view); peers.forEach(function (o) { setView(o, view, levelsOf()); }); }
        else if (b.hasAttribute("data-lv")) { ringLevels = Number(b.getAttribute("data-lv")); if (!fixed) pref("treeLevels", String(ringLevels)); peers.forEach(function (o) { if (o === bar || !o.querySelector(".ring-opt").hidden) setView(o, "ring", levelsOf()); }); }
        else if (b.hasAttribute("data-exp") && window.TreeRing) {
          var h1 = document.querySelector("h1"), title = h1 ? h1.textContent.trim() : document.title;
          // a subgroup's trees (people under several language codes) are headed by its h3
          var sub = bar.closest(".subgrp"), h3 = sub && sub.querySelector("h3");
          if (h3) title += " · " + h3.textContent.trim();
          Promise.resolve().then(function () { return window.TreeRing.download(bar, levelsOf(), title, b.getAttribute("data-exp")); }).catch(function (err) { console.error("tree export failed", err); });
        }
      });
      // the circle is the default view, drawn as the tree scrolls into view; bars stay for a reader who chose them
      if (!fixed && pref("treeView") !== "bars") whenVisible(bar, function () { if (!ringFailed && pref("treeView") !== "bars") setView(bar, "ring", levelsOf()); });
    });
  }
  for (const button of document.querySelectorAll(".country-sort")) {
    button.addEventListener("click", function () {
      const header = button.closest("th"), table = button.closest("table");
      if (header.getAttribute("aria-sort") === "descending") return;
      const body = table.tBodies[0];
      // All branch shares have the same denominator, so their order matches the sample counts.
      const byCountry = button.dataset.column === "share";
      const value = row => {
        const count = Number(row.dataset.count);
        if (!byCountry) return count;
        return row.dataset.countryTotal ? count / Number(row.dataset.countryTotal) : -1;
      };
      const rows = Array.from(body.rows).sort((a, b) => value(b) - value(a));
      body.append(...rows);
      table.querySelector("th[aria-sort]").removeAttribute("aria-sort");
      header.setAttribute("aria-sort", "descending");
    });
  }

  // columns as wide as the longest item, so short items leave no wide gaps; refit when a list shows up, resizes or fonts swap
  var colLists = [].slice.call(document.querySelectorAll("ul.plain.cols"));
  var fitCols = function () {
    var narrow = window.matchMedia("(max-width: 640px)").matches;
    var shown = colLists.filter(function (ul) { return ul.offsetWidth > 0; });
    shown.forEach(function (ul) { ul.style.gridTemplateColumns = "max-content"; });
    var widths = shown.map(function (ul) {
      var cs = getComputedStyle(ul), w = Math.min(parseFloat(cs.gridTemplateColumns), 22 * parseFloat(cs.fontSize));
      // a phone keeps at most two columns: narrower ones are too small to tap
      if (narrow) w = Math.max(w, Math.floor((ul.getBoundingClientRect().width - parseFloat(cs.paddingLeft) - 24) / 2) - 1);
      return Math.ceil(w);
    });
    shown.forEach(function (ul, i) { ul.style.gridTemplateColumns = widths[i] > 0 ? "repeat(auto-fill,minmax(min(" + widths[i] + "px,100%)," + widths[i] + "px))" : ""; });
  };
  if (colLists.length) {
    var colTimer = 0, refit = function () { clearTimeout(colTimer); colTimer = setTimeout(fitCols, 100); };
    fitCols();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitCols);
    window.addEventListener("resize", refit);
    document.addEventListener("toggle", refit, true);
  }
})();

// Keep the repeated action compact in branch lists. Decode the section only on first export.
function labelSmallShare(link, title, retry = false) {
  const ru = document.documentElement.lang === "ru";
  const label = retry ? (ru ? "📤 Повторить" : "📤 Try again") : (ru ? "📤 Поделиться" : "📤 Share");
  link.textContent = label;
  link.setAttribute("aria-label", label + " · " + title);
}
const smallShareRows = new Map();
for (const script of document.querySelectorAll("script.small-summaries")) {
  let table;
  script.parentElement.querySelectorAll("li[id^='b-']").forEach((item, index) => {
    const title = item.id.slice(2);
    function summary() {
      table ||= JSON.parse(script.textContent);
      return window.ftdSmallSummary(table, index, item.id);
    }
    const link = document.createElement("a");
    link.className = "small-share";
    link.setAttribute("aria-haspopup", "dialog");
    link.href = "#share=" + encodeURIComponent(title);
    labelSmallShare(link, title);
    smallShareRows.set(title, { item, link, summary });
    item.append(" ", link);
  });
}

if (smallShareRows.size) {
  let active;
  function returnTo(row) {
    for (let parent = row.item.parentElement; parent; parent = parent.parentElement) {
      if (parent.tagName === "DETAILS") parent.open = true;
    }
    row.item.scrollIntoView({ block: "center" });
    row.link.focus({ preventScroll: true });
  }
  async function sync() {
    const params = new URLSearchParams(location.hash.slice(1));
    const name = params.get("share") || params.get("route");
    const row = smallShareRows.get(name);
    if (active) {
      const previous = active.row;
      active.controller.abort();
      active = null;
      if (!row) returnTo(previous);
    }
    if (!row) return;
    if (params.has("route")) history.replaceState(history.state, "", row.link.hash);
    const controller = new AbortController();
    active = { row, controller };
    labelSmallShare(row.link, name);
    const close = () => {
      if (history.state?.ftdShare === name) history.back();
      else {
        history.replaceState(history.state, "", "#b-" + encodeURIComponent(name));
        sync();
      }
    };
    try {
      const { openSummary } = await import("./share-summary.js?share=5");
      if (controller.signal.aborted) return;
      const data = row.summary();
      window.ftdTrack("share_summary", { type: "branch", kind: data.kind, entity: data.slug, lang: document.documentElement.lang });
      await openSummary(row.link, data, { signal: controller.signal, onClose: close, shareHash: row.link.hash });
    } catch (error) {
      if (controller.signal.aborted) return;
      console.error(error);
      close();
      labelSmallShare(row.link, name, true);
    }
  }
  document.addEventListener("click", event => {
    const link = event.target.closest("a.small-share");
    if (!link || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (location.hash === link.hash && active) return;
    history.pushState({ ftdShare: link.closest("li").id.slice(2) }, "", link.hash);
    sync();
  });
  window.addEventListener("hashchange", sync);
  if (/^#(share|route)=/.test(location.hash)) sync();
}

document.addEventListener("click", async function (event) {
  const button = event.target.closest("[data-summary]");
  if (!button || button.disabled) return;
  button.disabled = true;
  try {
    const data = JSON.parse(button.dataset.summary);
    window.ftdTrack("share_summary", {
      type: data.groups ? "country" : "branch", ...(data.kind && { kind: data.kind }),
      entity: data.slug, lang: document.documentElement.lang,
    });
    const { openSummary } = await import("./share-summary.js?share=5");
    await openSummary(button, data);
  } catch (error) {
    console.error(error);
    button.textContent = document.documentElement.lang === "ru" ? "Повторить создание сводки" : "Retry summary";
  } finally {
    button.disabled = false;
  }
});

(() => {
  let reopened = [];
  let mark;
  window.addEventListener("beforeprint", () => {
    for (const detail of document.querySelectorAll("main details.note:not([open]), main details.pmx-how:not([open]), main details.how-cards:not([open]), main details.about-colors:not([open])")) {
      detail.open = true;
      reopened.push(detail);
    }
    if (mark) return;
    const heading = document.querySelector("main h1");
    if (!heading) return;
    mark = document.createElement("a");
    mark.className = "print-source";
    mark.href = location.href;
    mark.setAttribute("aria-label", document.documentElement.lang === "ru" ? "Адрес страницы" : "Page address");
    try {
      window.QrCreator.render({ text: mark.href, size: 384, radius: 0, quiet: 4, ecLevel: "M", background: "#fff" }, mark);
    } catch {
      mark.textContent = mark.href;
    }
    heading.prepend(mark);
  });
  window.addEventListener("afterprint", () => {
    for (const detail of reopened) detail.open = false;
    reopened = [];
    if (mark) mark.remove();
    mark = null;
  });
})();
