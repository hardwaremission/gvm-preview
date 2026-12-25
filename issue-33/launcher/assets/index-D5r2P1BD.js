const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/DevToolsDrawer-B6XMVdJA.js","assets/DevToolsDrawer-RY3FTFXw.css"])))=>i.map(i=>d[i]);
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=Array.isArray,t=Array.prototype.indexOf,n=Array.prototype.includes,r=Array.from,i=Object.defineProperty,a=Object.getOwnPropertyDescriptor,o=Object.getOwnPropertyDescriptors,s=Object.prototype,c=Array.prototype,l=Object.getPrototypeOf,u=Object.isExtensible;function d(e){return typeof e==`function`}var f=()=>{};function p(e){for(var t=0;t<e.length;t++)e[t]()}function m(){var e,t;return{promise:new Promise((n,r)=>{e=n,t=r}),resolve:e,reject:t}}function h(e,t){if(Array.isArray(e))return e;if(t===void 0)return Array.from(e);if(!(Symbol.iterator in Object(e))){let n=Math.min(t,e.length);return Array.from({length:n},(t,n)=>e[n])}let n=[];for(let r of e)if(n.push(r),n.length===t)break;return n}var g=1024,_=2048,v=4096,y=8192,b=16384,x=32768,S=1<<25,C=65536,w=1<<19,T=1<<20,E=1<<25,ee=1<<21,te=1<<22,D=1<<23,ne=1<<26,re=Symbol(`$state`),ie=Symbol(`component`),ae=Symbol(`legacy props`),oe=Symbol(`attributes`),se=Symbol(`class`),ce=Symbol(`style`),le=Symbol(`text`),ue=Symbol(`form reset`);new class extends Error{name=`StaleReactionError`;message="The reaction that called `getAbortSignal()` was re-run or destroyed"};var de=!!globalThis.document?.contentType&&globalThis.document.contentType.includes(`xml`),fe={},pe=Symbol(`uninitialized`);function me(){console.warn(`https://svelte.dev/e/derived_inert`)}function he(e){console.warn(`https://svelte.dev/e/hydration_mismatch`)}function ge(){console.warn(`https://svelte.dev/e/select_multiple_invalid_value`)}function _e(){console.warn(`https://svelte.dev/e/svelte_boundary_reset_noop`)}var O=!1;function ve(e){O=e}var k;function ye(e){if(e===null)throw he(),fe;return k=e}function be(){return ye(hn(k))}function A(e){if(O){if(hn(k)!==null)throw he(),fe;k=e}}function xe(e=1){if(O){for(var t=e,n=k;t--;)n=hn(n);k=n}}function Se(e=!0){for(var t=0,n=k;;){if(Tn(n)===8){var r=Fn(n)??``;if(r===`]`){if(t===0)return n;--t}else(r===`[`||r===`[!`||r.startsWith(`[?`)||r[0]===`[`&&!isNaN(Number(r.slice(1))))&&(t+=1)}var i=hn(n);e&&Mn(n),n=i}}function Ce(e){if(!e||Tn(e)!==8)throw he(),fe;return Fn(e)??``}function we(e){return e===this.v}function Te(e,t){return e==e?e!==t||typeof e==`object`&&!!e||typeof e==`function`:t==t}function Ee(e){return!Te(e,this.v)}function De(e,t,n){throw Error(`https://svelte.dev/e/each_key_duplicate`)}function Oe(e){throw Error(`https://svelte.dev/e/effect_in_teardown`)}function ke(){throw Error(`https://svelte.dev/e/effect_in_unowned_derived`)}function Ae(e){throw Error(`https://svelte.dev/e/effect_orphan`)}function je(){throw Error(`https://svelte.dev/e/effect_update_depth_exceeded`)}function Me(){throw Error(`https://svelte.dev/e/invalid_bundler_config`)}function Ne(e){throw Error(`https://svelte.dev/e/props_invalid_value`)}function Pe(){throw Error(`https://svelte.dev/e/state_descriptors_fixed`)}function Fe(){throw Error(`https://svelte.dev/e/state_prototype_fixed`)}function Ie(){throw Error(`https://svelte.dev/e/state_unsafe_mutation`)}function Le(){throw Error(`https://svelte.dev/e/svelte_boundary_reset_onerror`)}var Re=[];function ze(e,t=!1,n=!1){return Be(e,new Map,``,Re,null,n)}function Be(t,n,r,i,a=null,o=!1){if(typeof t==`object`&&t){var c=n.get(t);if(c!==void 0)return c;if(t instanceof Map)return new Map(t);if(t instanceof Set)return new Set(t);if(e(t)){var u=Array(t.length);n.set(t,u),a!==null&&n.set(a,u);for(var d=0;d<t.length;d+=1){var f=t[d];d in t&&(u[d]=Be(f,n,r,i,null,o))}return u}if(l(t)===s){u={},n.set(t,u),a!==null&&n.set(a,u);for(var p of Object.keys(t))u[p]=Be(t[p],n,r,i,null,o);return u}if(t instanceof Date)return t.getTime(),structuredClone(t);if(typeof t.toJSON==`function`&&!o)return Be(t.toJSON(),n,r,i,t)}if(t instanceof EventTarget)return t;try{return structuredClone(t)}catch{return t}}var Ve=[];function He(){var e=Ve;Ve=[],p(e)}function Ue(e){if(Ve.length===0&&!wt){var t=Ve;queueMicrotask(()=>{t===Ve&&He()})}Ve.push(e)}function We(){for(;Ve.length>0;)He()}var Ge=~(_|v|g);function Ke(e,t){e.f=e.f&Ge|t}function qe(e){e.f&512||e.edges===null?Ke(e,g):Ke(e,v)}var Je=null;function Ye(e){Je=e}function Xe(e,t=!1,n){Je={p:Je,i:!1,c:null,e:null,s:e,x:null,r:B,l:null}}function Ze(e){var t=Je,n=t.e;if(n!==null){t.e=null;for(var r of n)ir(r)}return e!==void 0&&(t.x=e),t.i=!0,Je=t.p,Qe(e)}function Qe(e={}){return i(e,ie,{value:!0}),e}function $e(){return!0}var et=null;function tt(e,t,n,r){r(t.map($e()?rt:at))}function nt(e){for(;e.merged!==null;)e=e.merged;return e}function rt(e){var t=2|_;return B!==null&&(B.f|=w),{ctx:Je,deps:null,dv:null,edges:null,effects:null,equals:we,f:t,fn:e,reactions:null,rv:0,v:pe,wv:0,parent:B,ac:null}}var it=Symbol(`obsolete`);function j(e){let t=rt(e);return Fr(t),t}function at(e){let t=rt(e);return t.equals=Ee,t}function ot(e){var t=e.effects;if(t!==null){e.effects=null;for(var n=0;n<t.length;n+=1)mr(t[n])}}function st(e){var t=B,n=e.parent;if(!Dr&&n!==null&&e.v!==pe&&n.f&24576)return me(),qe(e),e.v;Nr(n);try{return ot(e),li(e)}finally{Nr(t)}}function ct(e){var t=e;if(ri(t)){var n=xt?.records,r=n?.get(t);r!==void 0&&ei(r.deps,r.dv)?(n.delete(t),gi(t,r)):st(t)}}function lt(e){var t=bt,n=t.get(e);if(n!==void 0||Kr!==null&&!(e.f&512)&&(n=Xr(e),n!==void 0))return n;var r=qr,i=xt,a=M.get(e),o=a??e,s=a===void 0?(e.f&ne)!==0:a.assigned,c=i.get_record(e);return s&&!ti((c??e).deps,o.wv)?n=o:c!==void 0&&ei(c.deps,c.dv)?n=c:a===void 0&&!s&&e.dv!==null&&ei(e.deps,e.dv)?n=e:(st(e),n=i.records?.get(e)??e),e.f&512?t.set(e,n):Kr!==null&&Zr(e,n,r),n}function ut(e){if(e.effects!==null)for(let t of e.effects)(t.teardown||t.f&0x8000000)&&(t.teardown?.(),t.fn!==null&&(t.teardown=f),xi(t),fr(t))}function dt(e){if(e.effects!==null)for(let t of e.effects)t.teardown&&t.fn!==null&&Si(t)}var ft=null,pt=null,mt=null,ht=null,gt=null;function _t(e){gt=e}function vt(e){var t=gt={reverted_values:new Map(gt?.reverted_values),derived_cache:new Map,parent:gt};for(let[n,r]of e??[])t.reverted_values.set(n,r);return t}function yt(e){for(var t=gt;t!==null;t=t.parent)t.reverted_values.delete(e),t.derived_cache.clear()}var M=null,bt=null,xt=null,St=null,Ct=new Set,wt=!1,Tt=null,Et=null,Dt=0,Ot=null,kt=0,At=1,jt=null,Mt=class e{id=At++;started=!1;linked=!0;prev=null;next=null;async_deriveds=new Map;current=new Map;previous=new Map;records=null;folded=[];#e=new Map;#t=new Map;#n=new Map;#r=[];#i=null;#a=new Map;#o=[];#s=new Set;#c=new Set;is_fork=!1;merged=null;merge_requests=new Set;#l=!1;constructor(){pt===null?ft=pt=this:(pt.next=this,this.prev=pt),pt=this}#u(){return!1}#d(e){return this.#s.has(e)||!!(e.f&33554432)&&!this.#c.has(e)}is_skipped(e){for(var t=e;t!==null;t=t.parent)if(this.#d(t))return!0;return!1}is_blocked_by(e,t=null){return!1}is_boundary_ready(e){return!0}skip_effect(e){this.#s.add(e),this.#c.delete(e)}unskip_effect(e){(this.#s.delete(e)||!this.#c.has(e)&&(e.f&33554432||this.folded.some(t=>t.#s.has(e))))&&this.revalidate_branch(e),this.#c.add(e)}unskip_new_effect(e){this.#c.add(e)}revalidate_branch(e){for(var t=e.first;t!==null;t=t.next){var n=t.f;!(n&24576)&&!this.#d(t)&&(!(n&131168)&&t.fn!==null&&this.schedule(t,v),this.revalidate_branch(t))}}#f(){var e=[];for(let i of this.#o)if(!(i.f&16384||!(i.f&6144))){for(var t=i,n=!1;t.parent!==null;){t=t.parent;var r=t.f;if(r&96){if(!(r&1024)){n=!0;break}t.f^=g}}n||e.push(t)}return this.#o=[],e}#p(){for(var e=this;e!==null;)e=e.#m()}#m(){if(mt=ht=this,this.#r.length>0){for(let e of this.#r){var t=this.#n.get(e)??0;t<=1?this.#n.delete(e):this.#n.set(e,t-1)}this.#r.length=0}if(gt?.derived_cache.clear(),this.started=!0,jt=this.id,this.#a.size>0){for(let[e,t]of this.#a)this.#S(e,t);this.#a.clear()}this.activate();for(var n=Tt=[],r=[],i=Et=[];this.#o.length>0;){Dt++>1e3&&(this.#w(),Pt());for(let e of this.#f())try{this.#h(e,n,r)}catch(t){throw Wt(e,!0),this.#u()||this.discard(),t}if(this.#o.length>0){for(let e of r)this.#o.push(e);for(let e of n)this.#o.push(e);r.length=0,n.length=0}}if(mt=null,i.length>0){var a=e.ensure();for(let e of i)e.f&1024||a.schedule(e,v)}if(Tt=null,Et=null,this.merge_requests.size>0){let e=Array.from(this.merge_requests,nt).filter(e=>e!==this&&e.linked&&!e.is_fork).sort((e,t)=>e.id-t.id);if(this.merge_requests.clear(),e.length>0){this.#b(r),this.#b(n);for(var o=this,s=e.length;s--;){var c=e[s];c!==o&&(c.#v(o),o=c)}return o}}if(this.#u()){this.#b(r),this.#b(n);for(let e of this.#s)Wt(e);return i.length>0?mt:null}let l=this.#g();if(l)return this.#b(r),this.#b(n),l.#v(this),l;this.#C(!0),this.#x(this.#e);var u=Ft,d=It;try{Ft=!0,Bt(n,Bt(r))}finally{Ft=u,It=d}this.#i?.resolve();var f=mt;if(this.#n.size===0&&(this.#o.length===0||f!==null)&&this.#w(),f!==null&&gt!==null)for(let[e,t]of gt.reverted_values)f.previous.get(e)?.wv!==t.wv&&gt.reverted_values.delete(e);return f}#h(e,t,n){e.f^=g;for(var r=e.first;r!==null;){var i=r.f,a=!!(i&96);if(!(a&&i&1024||i&139264||this.#d(r))&&r.fn!==null){a?r.f^=g:i&4?t.push(r):ri(r)&&Si(r);var o=r.first;if(o!==null){r=o;continue}}for(;r!==null;){var s=r.next;if(s!==null){r=s;break}r=r.parent}}}#g(){for(var e=this.prev;e!==null;e=e.prev)if(!e.is_fork&&this.#_(e))return e;return null}#_(e){for(let t of this.current.keys())if(e.current.has(t))return!0;return!1}#v(e){for(let t of e.merge_requests)this.merge_requests.add(t);e.merge_requests.clear();for(let[t,n]of e.current){if(!this.previous.has(t)){let n=e.previous.get(t);n&&this.previous.set(t,n)}this.current.set(t,n)}for(let[t,n]of e.async_deriveds){let e=this.async_deriveds.get(t);e&&e!==n&&n.promise.then(e.resolve,e.reject),this.async_deriveds.set(t,n)}for(let[t,n]of e.records??[])t.f&16||(this.records?.get(t),(this.records??=new Map).set(t,n),e.records?.delete(t));if(e.async_deriveds.clear(),e.#n.size>0){for(let[t,n]of e.#n)this.#n.set(t,(this.#n.get(t)??0)+n);e.#n.clear()}if(e.#r.length>0){for(let t of e.#r)this.#r.push(t);e.#r.length=0}if(e.#a.size>0){for(let[t,n]of e.#a)this.#y(t,n);e.#a.clear()}let t=()=>e.discard();this.oncommit(t),this.ondiscard(t),e.merged=this,e.#w()}#y(e,t){(t===2048||this.#a.get(e)!==2048)&&this.#a.set(e,t)}#b(e){for(var t=0;t<e.length;t+=1){var n=e[t],r=n.f&(_|v);r!==0&&(this.#y(n,n.dv===null?v:r),Ke(n,g))}}capture(e,t,n,r=!1,i=null){var a=this.previous.get(e),o=Vt(this,e);a===void 0&&(a=o?.previous.get(e),a!==void 0||e.v===pe&&e.f&4194306||(a={v:e.v,wv:e.wv,e:(e.f&D)!==0,assigned:(e.f&ne)!==0}),a!==void 0&&this.previous.set(e,a)),Dr?yt(e):a!==void 0&&(gt?.reverted_values.set(e,a),gt?.derived_cache.clear());var s={v:t,wv:n?e.wv:Qr(),e:r,assigned:!!(e.f&2),async:(e.f&te)!==0};this.current.set(e,s),Ft&&(It??=new Set).add(e),M?.set(e,s),n&&Jr(),bt?.delete(e),!this.is_fork&&o!==null&&o.previous.set(e,s),!this.is_fork&&!n&&o===null&&Ht(e,s),n||(Ot=null,kt=0,this.mark(e,_,i),Ot=null,ar&&Gt.size>0&&Kt===0&&Qt())}deactivate(){mt=ht=M=bt=xt=null}flush(){var e=vt(this.previous);try{if(this.#p(),Ct.size>0)for(let e of Ct)Ct.delete(e),e.linked&&!e.#l&&e.#p()}finally{Dt=0,St=null,Tt=null,Et=null,gt=e.parent,this.deactivate()}}discard(){this.#x(this.#t);for(let e of this.async_deriveds.values())e.reject(it);this.#w(),this.#i?.resolve()}commit_writes(){}increment(e){}decrement(e){}oncommit(e){this.#e.set(e,Rt?.size?Rt:null)}ondiscard(e){this.#t.set(e,Rt?.size?Rt:null)}#x(e){Oi(()=>{for(let[n,r]of e)if(r===null)n(this);else{var t=vt();for(let[e,n]of r)t.reverted_values.has(e)&&t.reverted_values.set(e,n);try{n(this)}finally{gt=t.parent}}}),e.clear()}settled(){return(this.#i??=m()).promise}static ensure(){if(mt===null){let t=mt=new e;ht===null&&!wt&&Ue(()=>{t.started||t.flush()})}return mt}activate(){mt=this,xt=this,jt!==this.id&&(jt=null),M=bt=null}get_record(e){for(var t=this.records?.get(e),n=this.folded.length;t===void 0&&n--;)t=this.folded[n].records?.get(e);return t}mark(e,t,n=null){var r=e.reactions;if(r!==null){var i=$e(),a=r.length;if(kt+=a,kt>1e5&&Ot===null&&(Ot=new Set),Ot!==null){if(Ot.has(e))return;Ot.add(e)}for(var o=0;o<a;o++){var s=r[o],c=s.f;if(i||s!==B){var l=(c&_)===0;if(ar&&c&131072)this.is_fork||(l&&Ke(s,t),Gt.add(s));else if(c&2){l&&Ke(s,t);var u=s;bt?.delete(u),this.mark(u,v,n)}else if(l){var d=s;c&16&&Lt!==null&&(Ke(d,t),Lt.add(d)),n===null?this.schedule(d,t):(Ke(d,t),n.push(d))}}}}}schedule(e,t){if(St=e,xt!==null&&xt!==this&&e!==z)this.#y(e,e.f&2097152?t:v);else{if(ht!==this&&z===null){if(this.prev!==null||this.next!==null||this.is_fork){this.#y(e,v);return}t=v}this.#S(e,t)}}#S(e,t){e.f&2048||Ke(e,t),this.#o.push(e)}#C(e=!1){var t=this.records;if(t!==null){this.records=null;for(let[r,i]of t)if(!(r.f&16386)){var n=!!(r.f&4194304)&&oi(i)&&!oi(r);if(e&&!n&&(gi(r,i),r.f&4194304))for(let e=ft;e!==null;e=e.next)e!==this&&!e.records?.has(r)&&e.async_deriveds.get(r)?.reject(it);vi(r)}}}#w(){if(this.linked){var e=this.prev,t=this.next;e===null?ft=t:e.next=t,t===null?pt=e:t.prev=e,this.linked=!1,this.#C()}}};function Nt(e){var t=wt,n=xt===mt?null:xt;wt=!0;try{var r;for(e&&(Nt(),r=e());;){if(We(),mt===null)return r;mt.flush()}}finally{wt=t,xt=n}}function Pt(){try{je()}catch(e){Zn(e,St)}}var Ft=!1,It=null,Lt=null,Rt=null;function zt(e){if((e.f&32772)!=4)return!1;for(var t=e.b;t!==null;t=t.parent)if(t.is_pending)return t.defer_effect(e),!0;return!1}function Bt(e,t=null){var n=e.length;if(n===0)return t;for(var r=0;r<n;){var i=e[r++];if(!(i.f&24576)&&!mt?.is_skipped(i)&&!zt(i)&&ri(i)){Lt=new Set;var a=Vr;if(Si(i),i.edges===null&&i.first===null&&i.nodes===null&&i.teardown===null&&i.ac===null&&gr(i),Lt?.size>0){var o=gt;t!==null&&vt(t);var s=Rt;Rt=new Map(t);try{for(let e of Lt){if(e.f&24576||mt?.is_skipped(e))continue;let t=[e],n=e.parent;for(;n!==null;)Lt.has(n)&&(Lt.delete(n),t.push(n)),n=n.parent;for(let e=t.length-1;e>=0;e--){let n=t[e];n.f&24576||mt?.is_skipped(n)||Si(n)}}}finally{Rt=s,Lt?.clear(),gt=o}}if(Vr!==a&&mt!==null&&It!==null)for(let e of It){var c=mt.current.get(e);c!==void 0&&c.wv>a&&(t??=new Map).set(e,c)}}It?.clear()}return Lt=null,t}function Vt(e,t){for(var n=e.next;n!==null&&(n.is_fork||!n.current.has(t));)n=n.next;return n}function Ht(e,t){Jr(),e.v=t.v,e.wv=t.wv,e.f=t.e?e.f|D:e.f&~D,e.f&2&&(e.f|=ne,qe(e))}function Ut(e){var t=M,n=bt,r=xt;M=bt=xt=null;try{e()}finally{M=t,bt=n,xt=r}}function Wt(e,t=!1){if(!(!t&&e.f&32&&e.f&1024)){Ke(e,g);for(var n=e.first;n!==null;)Wt(n,t),n=n.next}}var Gt=new Set,Kt=0;function qt(e,t){return{f:0,v:e,reactions:null,equals:we,rv:0,wv:0}}function N(e,t){let n=qt(e,t);return Fr(n),n}function Jt(e,t=!1,n=!0){let r=qt(e);return t||(r.equals=Ee),r}function Yt(e){z!==null&&(!jr||z.f&131072)&&$e()&&z.f&4325394&&(Pr===null||!Pr.has(e))&&Ie()}function P(e,t,n=!1){return Yt(e),Xt(e,t,n)}function Xt(e,t,n=!1){return Zt(e,n?rn(t):t,Et)}function Zt(e,t,n=null){var r=e.equals(t)&&!(e.f&8388608),i=M?.get(e);if(!r||i!==void 0&&(i.e||!e.equals.call(i,t))){var a=Mt.ensure();(e.f&67110914)==2050&&st(e),a.capture(e,t,r,!1,n),$e()&&B!==null&&B.f&1024&&!(B.f&96)&&(zr===null?Br([e]):zr.push(e))}else Dr&&yt(e);return t}function Qt(){Ut($t)}function $t(){for(let e of Gt){e.f&1024&&Ke(e,v);let t;try{t=ri(e)}catch{t=!0}t&&Si(e)}Gt.clear()}function en(e){Xt(e,e.v+1)}function tn(e){return(M?.get(e)??e).v}function nn(e){return((Dr&&e.wv<=Or?gt?.reverted_values.get(e):void 0)??M?.get(e)??e).v}function rn(t){if(typeof t!=`object`||!t||re in t||ie in t)return t;let n=l(t);if(n!==s&&n!==c)return t;var r=new Map,i=e(t),o=N(0),u=null,d=Ur,f=e=>{if(Ur===d)return e();var t=z,n=Ur;Mr(null),Wr(d);var r=e();return Mr(t),Wr(n),r};i&&r.set(`length`,N(t.length,u));var p=(e,t)=>f(()=>{var e=t?.writable?t.value:pe,n=N(e,u);try{n.v=rn(e)}catch{}return n});return new Proxy(t,{defineProperty(e,t,n){`value`in n&&n.configurable!==!1&&n.enumerable!==!1&&n.writable!==!1||Pe(),Yt(o);var i=r.get(t);return i===void 0?f(()=>{var e=N(n.value,u);return r.set(t,e),e}):Xt(i,n.value,!0),!0},deleteProperty(e,t){Yt(o);var n=r.get(t);return n===void 0&&t in e&&(n=p(t,a(e,t)),r.set(t,n)),n!==void 0&&(Xt(n,pe),en(o)),!0},get(e,n,i){if(n===re)return t;var o=r.get(n),s=n in e;if(o===void 0&&(!s||a(e,n)?.writable)&&(o=f(()=>N(rn(s?e[n]:pe),u)),r.set(n,o)),o!==void 0){var c=V(o);return c===pe?void 0:c}return Reflect.get(e,n,i)},getOwnPropertyDescriptor(e,t){this.has?.(e,t);var n=Reflect.getOwnPropertyDescriptor(e,t),i=r.get(t);if(i!==void 0){var a=V(i);if(a===pe)return;if(n&&`value`in n)n.value=a;else return{enumerable:!0,configurable:!0,value:a,writable:!0}}return n},has(e,t){if(t===re)return!0;var n=r.get(t),i=n===void 0&&Reflect.has(e,t);return n!==void 0||(B!==null||z!==null)&&(!i||a(e,t)?.writable)?(n===void 0&&(n=f(()=>N(i?rn(e[t]):pe,u)),r.set(t,n)),V(n)!==pe):i},set(e,t,n,s){Yt(o);var c=r.get(t),l=t in e;if(i&&t===`length`)for(var u=n;u<tn(c);u+=1){var d=r.get(u+``);d===void 0&&u in e&&(d=p(u+``,a(e,u)),r.set(u+``,d)),d!==void 0&&Xt(d,pe)}var m=a(e,t);if(c===void 0)(!l||m?.writable)&&(c=p(t,m),Xt(c,rn(n)),r.set(t,c));else{l=tn(c)!==pe;var h=f(()=>rn(n));Xt(c,h)}if(m?.set&&m.set.call(s,n),!l){if(i&&typeof t==`string`){var g=r.get(`length`),_=Number(t);Number.isInteger(_)&&_>=tn(g)&&Xt(g,_+1)}en(o)}return!0},ownKeys(e){V(o);var t=Reflect.ownKeys(e).filter(e=>{var t=r.get(e);return t===void 0||nn(t)!==pe});for(var[n,i]of r)nn(i)!==pe&&!(n in e)&&t.push(n);return t},setPrototypeOf(){Fe()}})}function an(e){try{if(typeof e==`object`&&e&&re in e)return e[re]}catch{}return e}function on(e,t){return Object.is(an(e),an(t))}var sn,cn=Me,ln=Me;function un(){if(sn===void 0){sn=window;var e=Element.prototype,t=Node.prototype,n=Text.prototype;cn=a(t,`firstChild`).get,ln=a(t,`nextSibling`).get,u(e)&&(e[se]=void 0,e[oe]=null,e[ce]=void 0,e.__e=void 0),u(n)&&(n[le]=void 0)}}function dn(e){return document.createTextNode(e)}function fn(){return document.createTextNode(``)}function pn(){return document.createTextNode(``)}function mn(e){return cn.call(e)}function hn(e){return ln.call(e)}function F(e,t){if(!O)return mn(e);var n=mn(k);if(n===null)n=kn(k,fn());else if(t&&Tn(n)!==3){var r=fn();return An(n,r),ye(r),r}return t&&Cn(n),ye(n),n}function gn(e,t=!1){if(!O){var n=mn(e);return wn(n)&&Fn(n)===``?hn(n):n}if(t){if(Tn(k)!==3){var r=fn();return k&&An(k,r),ye(r),r}Cn(k)}return k}function I(e,t=!1){if(!O)return mn(e);var n=F(e,t);return A(e),n}function L(e,t=1,n=!1){let r=O?k:e;for(var i;t--;)i=r,r=hn(r);if(!O)return r;if(n){if(Tn(r)!==3){var a=fn();return r===null?i&&jn(i,a):An(r,a),ye(a),a}Cn(r)}return ye(r),r}function _n(e){e.textContent=``}function vn(){return Rt!==null&&(B.f&x)!==0}function yn(e,t,n){return t==null||t===`http://www.w3.org/1999/xhtml`?n?document.createElement(e,{is:n}):document.createElement(e):n?document.createElementNS(t,e,{is:n}):document.createElementNS(t,e)}function bn(){return document.createDocumentFragment()}function xn(e=``){return document.createComment(e)}function Sn(e,t,n=``){if(t.startsWith(`xlink:`))e.setAttributeNS(`http://www.w3.org/1999/xlink`,t,n);else return e.setAttribute(t,n)}function Cn(e){if(e.nodeValue.length<65536)return;let t=e.nextSibling;for(;t!==null&&Tn(t)===3;)t.remove(),e.nodeValue+=t.nodeValue,t=e.nextSibling}function wn(e){return e instanceof Comment}function Tn(e){if(e!=null)return e.nodeType}function En(e){return e.nodeName}function Dn(e){return e.lastChild}function On(e){return e.parentNode}function kn(e,t){return e.appendChild(t)}function An(e,t){e.before(t)}function jn(e,t){e.after(t)}function Mn(e){e.remove()}function Nn(e,t){return e.removeChild(t)}function Pn(e,t){e.nodeValue=t}function Fn(e){return e.nodeValue}function In(e,t){e.value=t??``}function Ln(e,t){e.checked=t}function Rn(e,t){return e.getAttribute(t)}function zn(e,t){e.removeAttribute(t)}function Bn(e,t){return e.hasAttribute(t)}function Vn(e,t){e.innerHTML=t}function Hn(e,t){return document.importNode(e,t)}function Un(e,t,n,r){e.addEventListener(t,n,r)}function Wn(e,t,n,r){e.removeEventListener(t,n,r)}function Gn(e,t){return e.dispatchEvent(t)}function Kn(e,t,n,r){e.style.setProperty(t,n,r)}function qn(e,t){e.style.removeProperty(t)}function Jn(e,t){e.style.cssText=t}function Yn(e,t,n){e.classList.toggle(t,n)}function Xn(e){var t=B;if(t===null)return e;if(!(t.f&32768)&&!(t.f&4))throw e;Zn(e,t)}function Zn(e,t){if(e===fe)throw e;if(!(t!==null&&t.f&16384)){for(;t!==null;){if(t.f&128&&!(t.f&33570816)){if(!(t.f&32768))throw e;try{t.b.error(e);return}catch(t){e=t}}t=t.parent}throw e}}function Qn(e){B===null&&(z===null&&Ae(e),ke()),Dr&&Oe(e)}function $n(e,t){var n=t.last;n===null?t.last=t.first=e:(n.next=e,e.prev=n,t.last=e)}function er(e,t){var n=B;n!==null&&n.f&8192&&(e|=y);var r={ctx:Je,deps:null,dv:null,edges:null,nodes:null,f:e|_|512,first:null,fn:t,last:null,next:null,parent:n,b:n&&n.b,prev:null,teardown:null,wv:0,ac:null,r:et},i=r;if(e&4)Tt===null?Mt.ensure().schedule(r,_):Tt.push(r);else if(t!==null){try{Si(r)}catch(e){throw mr(r),e}i.edges===null&&i.teardown===null&&i.nodes===null&&i.first===i.last&&!(i.f&524288)&&(i=i.first,e&16&&e&65536&&i!==null&&(i.f|=C))}if(i!==null&&(i.parent=n,n!==null&&$n(i,n),z!==null&&z.f&2&&!(e&64))){var a=z;(a.effects??=[]).push(i)}return r}function tr(){return z!==null&&!jr}function nr(e){let t=er(8,null);return Ke(t,g),t.teardown=e,t}function rr(e){Qn(`$effect`);var t=B.f;if(!z&&t&32&&Je!==null&&!Je.i){var n=Je;(n.e??=[]).push(e)}else return ir(e)}function ir(e){return er(4|T,e)}var ar=!1;function or(e){Mt.ensure();let t=er(64|w,e);return(e={})=>new Promise(n=>{e.outro?_r(t,()=>{mr(t),n(void 0)}):(mr(t),n(void 0))})}function sr(e){return er(4,e)}function cr(e,t=0){return er(8|t,e)}function R(e,t=[],n=[],r=[]){tt(r,t,n,t=>{er(8,()=>{e(...t.map(V))})})}function lr(e,t=0){return er(16|t,e)}function ur(e){return er(32|w,e)}function dr(e){var t=e.teardown;if(t!==null){let n=Dr,r=Or,i=gt,a=z;kr(!0),Mr(null);try{t.call(null)}catch(t){Zn(t,e.parent)}finally{kr(n,r),_t(i),Mr(a)}}}function fr(e,t=!1){var n=e.first;for(e.first=e.last=null;n!==null;){var r=n.next;n.f&64?n.parent=null:mr(n,t),n=r}}function pr(e){for(var t=e.first;t!==null;){var n=t.next;t.f&32||mr(t),t=n}}function mr(e,t=!0){var n=!1;try{(t||e.f&262144)&&e.nodes!==null&&e.nodes.end!==null&&(hr(e.nodes.start,e.nodes.end),n=!0),e.f|=S,fr(e,t&&!n),xi(e);var r=e.nodes&&e.nodes.t;if(r!==null)for(let e of r)e.stop();dr(e)}finally{}e.f^=S,e.f|=b;var i=e.parent;i!==null&&i.first!==null&&gr(e),e.next=e.prev=e.teardown=e.ctx=e.deps=e.dv=e.edges=e.fn=e.nodes=e.ac=e.b=e.r=null}function hr(e,t){for(;e!==null;){var n=e===t?null:hn(e);Mn(e),e=n}}function gr(e){var t=e.parent,n=e.prev,r=e.next;n!==null&&(n.next=r),r!==null&&(r.prev=n),t!==null&&(t.first===e&&(t.first=r),t.last===e&&(t.last=n))}function _r(e,t,n=!0){var r=[];e.f|=256,vr(e,r,!0);var i=()=>{n&&mr(e),t&&t()},a=r.length;if(a>0){var o=gt,s=()=>{if(!--a){var e=gt;try{o&&(o.derived_cache.clear(),_t(o)),i()}finally{o&&_t(e)}}};for(var c of r)c.out(s)}else i()}function vr(e,t,n){if(!(e.f&8192)){e.f^=y;var r=e.nodes&&e.nodes.t;if(r!==null)for(let e of r)(e.is_global||n)&&t.push(e);for(var i=e.first;i!==null;){var a=i.next;if(!(i.f&64)){var o=!!(i.f&65536)||!!(i.f&32)&&!!(e.f&16);vr(i,t,o?n:!1)}i=a}}}function yr(e){e.f&=-257,br(e,!0)}function br(e,t){if(!(e.f&256)&&e.f&8192){e.f^=y,e.f&1024||Mt.ensure().schedule(e,v);for(var n=e.first;n!==null;){var r=n.next,i=!!(n.f&65536)||!!(n.f&32);br(n,i?t:!1),n=r}var a=e.nodes&&e.nodes.t;if(a!==null)for(let e of a)(e.is_global||t)&&e.in()}}function xr(e,t){if(e.nodes)try{for(var n=e.nodes.start,r=e.nodes.end;n!==null;){var i=n===r?null:hn(n);kn(t,n),n=i}}finally{}}var Sr=null,Cr=!1;function wr(){Cr||(Cr=!0,Un(document,`reset`,e=>{Promise.resolve().then(()=>{if(!e.defaultPrevented)for(let t of e.target.elements)t[ue]?.()})},{capture:!0}))}function Tr(e){var t=z,n=B;Mr(null),Nr(null);try{return e()}finally{Mr(t),Nr(n)}}function Er(e,t,n,r=n){e.addEventListener(t,()=>Tr(n));let i=e[ue];e[ue]=i?()=>{i(),r(!0)}:()=>r(!0),wr()}var Dr=!1,Or=0;function kr(e,t=Vr){Dr=e,Or=t}var Ar={v:void 0,wv:0,e:!1,assigned:!1},z=null,jr=!1;function Mr(e){z=e}var B=null;function Nr(e){B=e}var Pr=null;function Fr(e){z!==null&&(z.f&2097152||z.f&2)&&(Pr??=new Set).add(e)}var Ir=null,Lr=0,Rr=null,zr=null;function Br(e){zr=e}var Vr=1,Hr=0,Ur=Hr;function Wr(e){Ur=e}var Gr=0,Kr=null,qr=0;function Jr(){Gr!==0&&(Kr?.clear(),qr++)}function Yr(){Gr=0,Kr=null}function Xr(e){if(Kr!==null){var t=Kr.get(e);if(t&&t.entry.wv===t.wv)return t.entry}}function Zr(e,t,n){Kr!==null&&n===qr&&Kr.set(e,{entry:t,wv:t.wv})}function Qr(e=!1){return e||Jr(),++Vr}function $r(e){return M===null?(ct(e),e.wv):e.f&2?lt(e).wv:(M.get(e)??e).wv}function ei(e,t){if(e!==null){Gr!==0&&M!==null&&(Gr+=t.length,Gr>1e5&&(Kr??=new Map));for(var n=0;n<t.length;n++)if($r(e[n])!==t[n])return!1}return!0}function ti(e,t,n=null){if(e!==null)for(var r=0;r<e.length;r++){var i=e[r];if(i.f&2){var a=i;if(M===null?ct(i):a=lt(i),a.wv>t){if(a===i?i.f&67108864:!(`dv`in a))return!0;if(n===null)n=new Set;else if(n.has(a))continue;if(ti(a.deps,t,n))return!0;n.add(a)}}else if($r(i)>t)return!0}return!1}function ni(e){return!!(e.f&4194320)&&xt?.get_record(e)||e}function ri(e){var t=e.f;if(!(t&6144))return!1;if(t&67108864){if(ti(e.deps,e.wv))return!0}else if(t&2048)return!0;else{var n=ni(e),r=n.deps,i=n.dv;if(i===null)return!0;if(M===null){var a=Gr!==0,o=qr;if(a&&(Gr+=i.length,Gr>1e5&&(Kr??=new Map,!(t&512)&&Kr.get(e)===null)))return!1;for(var s=0,c=i.length;s<c;s++){var l=r[s];if(ct(l),l.wv!==i[s])return!0}a&&(t&514)==2&&o===qr&&Kr?.set(e,null)}else if(!ei(r,i))return!0}return t&512&&Ke(e,g),!1}function ii(e,t,n){var r=e.reactions;if(r!==null&&!(Pr!==null&&Pr.has(e)))for(var i=0;i<r.length;i++){var a=r[i];if(a.f&2){var o=a;if(n??=new Set,n.has(o))continue;n.add(o),ii(o,t,n)}else t===a&&mt.schedule(t,n===void 0?_:v)}}var ai=null;function oi({deps:e,dv:t}){return t===null||t.some((t,n)=>e[n].wv!==t)}function si(e,t){return e!==null&&!e.is_fork&&!t.is_fork&&t.id<e.id&&(M===null||t.previous.size===0||e.folded.includes(t))}function ci(e){return!(e&4194304)&&(e&32784)!=32784?!1:xt!==null&&xt===mt}function li(e){var t=Ir,n=Lr,r=Rr,i=zr,a=z,o=Pr,s=Je,c=jr,l=Ur,u=e.f;Ir=null,Lr=0,Rr=null,zr=null,z=u&96?null:e,Pr=null,Ye(e.ctx),jr=!1,Ur=++Hr;var d=ai;ai=null;try{e.f|=ee;var f=(0,e.fn)();if(e.f|=x,ui(e,u,f,!1),$e()&&zr!==null&&!jr&&(Ir!==null||Lr>0)&&!(e.f&6146))for(var p=0;p<zr.length;p++)ii(zr[p],e);if(a!==null&&a!==e){if(Hr++,a.deps!==null)for(let e=0;e<n;e+=1)a.deps[e].rv=Hr;if(t!==null)for(let e of t)e.rv=Hr;zr!==null&&(i===null?i=zr:i.push(...zr))}return f}catch(t){var m=t;try{m=Xn(t)}finally{ui(e,u,m,m===t)}return m}finally{ai?.signal,e.f^=ee,Ir=t,Lr=n,Rr=r,zr=i,z=a,Pr=o,Ye(s),jr=c,Ur=l,ai=d}}function ui(e,t,n,r){var i=e.deps,a=Lr+(Ir===null?0:Ir.length),o=e.dv;if(!(e.f&16384)){if(t&2&&Dr){for(var s=0,c=0;c<a;c++){var l=c<Lr?i[c]:Ir[c-Lr];s=Math.max(s,Di(l))}Ar={v:n,wv:s,e:r,assigned:(t&ne)!==0}}else if(t&2&&M===null&&ft!==null&&ft.next!==null&&pi(e,t),Ir===null&&M===null&&o!==null&&a===i?.length&&e.edges===i&&!(t&4194320)){for(var u=0;u<a;u++)o[u]=i[u].wv;o.length!==a&&(o.length=a),t&2&&di(e,n,r)}else fi(e,t,a,n,r)}}function di(e,t,n){var r=e.f&~ne;(n||r&8388608||!e.equals(t))&&(e.v=t,e.wv=Qr(!0),r=n?r|D:r&~D),e.f=r,qe(e)}function fi(e,t,r,i,a){var o=ci(t);if(M!==null&&t&2){var s=M.get(e);s!==void 0&&s.wv!==e.wv&&(o=!0)}var c=e.deps,l=c;(Ir!==null||Lr!==c?.length)&&(l=Lr===0?Ir:c.slice(0,Lr).concat(Ir??[]));for(var u=!o&&M===null&&e.dv!==null?e.dv:[],d=0;d<r;d++){var f=l[d];u[d]=mi(f),M!==null&&t&2&&(u[d]!==f.wv||(f.f&1026)==2)&&(o=!0)}u.length!==r&&(u.length=r),!o&&M!==null&&t&2&&pi(e,t);var p=o||_i(e),m=tr()&&!!(e.f&512),h=e.edges;if(o&&h!==null){if(Ir!==null){e.edges=h=h.slice();for(f of Ir)n.call(h,f)||(h.push(f),m&&(f.reactions??=[]).push(e))}}else if(!p&&h===c){if(h!==null)for(d=Lr;d<h.length;d++)bi(e,h[d]);if(m&&Ir!==null)for(f of Ir)(f.reactions??=[]).push(e);e.edges=l}else{var g=new Set(l);if(p)for(var _=ft;_!==null;_=_.next)for(f of _.records?.get(e)?.deps??[])g.add(f);var v=p?Array.from(g):l;for(f of h??[])g.delete(f)||bi(e,f);if(m)for(f of g)(f.reactions??=[]).push(e);e.edges=v}if(o){var y=xt;(y.records??=new Map).set(e,t&2?{deps:l,dv:u,v:i,e:a,wv:hi(e,y,i,a),ac:ai}:{deps:l,dv:u,ac:ai})}else e.deps=l,e.dv=u,t&2&&(di(e,i,a),xt?.records?.delete(e))}function pi(e,t){var n=e.dv;if(!(n===null||n.length===0||t&67108864)){for(var r,i=null,a=i!==null&&mt!==null&&mt.is_fork&&!i.signal.aborted,o=ft;o!==null;o=o.next)o!==xt&&!o.records?.has(e)&&(i===null||a||si(mt,o))&&(r??={deps:e.deps,dv:n.slice(),v:e.v,wv:e.wv,e:(t&D)!==0},(o.records??=new Map).set(e,r));a&&r!==void 0&&(r.ac=i,e.ac=null)}}function mi(e){if(M===null)return e.wv;if(e.f&2){var t=bt.get(e);return t===void 0?Rr?.get(e)??-1:t.wv}return(M.get(e)??e).wv}function hi(e,t,n,r){if(!r){var i=t.get_record(e);if(i!==void 0&&!i.e&&e.equals.call(i,n))return i.wv;if(!(e.f&8388608)&&e.equals(n))return e.wv}return Qr(!0)}function gi(e,t){if(e.deps=t.deps,e.dv=e.f&2?t.dv.slice():t.dv,e.f&2){var n=e;n.v=t.v,n.wv=t.wv,n.f=(t.e?n.f|D:n.f&~D)&~ne,qe(n)}e.ac=t.ac??null,t.ac=null}function _i(e){for(var t=ft;t!==null;t=t.next)if(t.records?.has(e))return!0;return!1}function vi(e){var t=e.edges,r=e.deps;if(!(t===r||_i(e))){for(var i of t)r!==null&&n.call(r,i)||bi(e,i);e.edges=r}}function yi(e,t){var r=e.reactions??=[];n.call(r,t)||r.push(t)}function bi(e,r){let i=r.reactions;if(i!==null){var a=t.call(i,e);if(a!==-1){var o=i.length-1;o===0?i=r.reactions=null:(i[a]=i[o],i.pop())}}if(i===null&&r.f&2&&(Ir===null||!n.call(Ir,r))){var s=r;s.f&512&&(s.f^=512,bt?.delete(s)),s.v!==pe&&qe(s),ut(s),xi(s)}}function xi(e){var t=e.edges;if(t!==null)for(var n=0;n<t.length;n++)bi(e,t[n])}function Si(e){var t=e.f;if(!(t&16384)){Ke(e,g);var n=B;B=e;try{t&16777232?pr(e):fr(e),dr(e);var r=li(e);e.teardown=typeof r==`function`?r:null,e.wv=Vr}finally{B=n}}}async function Ci(){await Promise.resolve(),Nt()}function V(e){var t=e.f,r=!!(t&2),i=!1;Sr?.add(e);var a=null;if(z!==null&&!jr&&!(B!==null&&B.f&16384)&&(Pr===null||!Pr.has(e))){i=r&&!(e.f&512)&&!!(z.f&512);var o=z.deps;if(z.f&2097152)e.rv<Hr&&(e.rv=Hr,Ir===null&&o!==null&&o[Lr]===e?Lr++:Ir===null?Ir=[e]:Ir.push(e));else{a=z;var s=z.edges;s!==null&&n.call(s,e)||(z.edges=s===null?[e]:[...s,e]),yi(e,z)}}if(Dr){var c=Ei(e);if(c!==void 0){if(c.e)throw c.v;return c.v}}var l;if(r){var u=e,d=(u.f&x)===0;if(i&&(u.f|=512),!(t&512)&&!d&&Gr===0){Gr=1;try{M===null?ct(u):l=lt(u)}finally{Yr()}}else M===null?ct(u):l=lt(u);if(l!==void 0&&!(u.f&512)&&z!==null&&!jr&&z.f&2097152){var f=(Rr??=new Map).get(u);Rr.set(u,f===void 0||f===l.wv?l.wv:-1)}i&&!d&&(dt(u),Ti(u))}else M!==null&&(l=M.get(e));if(a!==null&&wi(a,e,l===void 0?e.wv:l.wv),l!==void 0&&l!==e){if(l.e)throw l.v;return l.v}if(e.f&8388608)throw e.v;return e.v}function wi(e,t,r){var i=ni(e),a=i.deps;i.dv===null||a!==null&&n.call(a,t)||(i.deps=a===null?[t]:[...a,t],i.dv.push(r))}function Ti(e){if(e.f|=512,e.edges!==null)for(let t of e.edges)yi(t,e),t.f&2&&!(t.f&512)&&(dt(t),Ti(t))}function Ei(e){var t=e.wv>Or?void 0:gt?.reverted_values.get(e);if(!(e.f&2))return t;var n=e,r=(gt??vt()).derived_cache,i=r.get(n);if(i!==void 0)return i;var a=t??M?.get(n),o=a===void 0?(n.f&ne)!==0:a.assigned,s=a===void 0&&!o?n.dv:null,c=n.deps??[],l=o||s!==null,u=s?.length??c.length;a??={v:n.v,wv:n.wv,e:(n.f&D)!==0,assigned:(n.f&ne)!==0};for(var d=0;l&&d<u;d++){var f=Di(c[d]);l=s===null?f<=a.wv:f===s[d]}return l?i=a:(st(n),i=Ar,a.wv<i.wv&&!a.e&&!i.e&&n.equals.call(a,i.v)&&(i.wv=a.wv)),r.set(n,i),i}function Di(e){return(Ei(e)??M?.get(e)??e).wv}function Oi(e){var t=jr;try{return jr=!0,e()}finally{jr=t}}[...`allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback`.split(`.`)];var ki=[`touchstart`,`touchmove`];function Ai(e){return ki.includes(e)}var ji=Symbol(`events`),Mi=Symbol(`propagation stopped at`),Ni=new Set,Pi=new Set;function Fi(e){if(!O)return;zn(e,`onload`),zn(e,`onerror`);let t=e.__e;t!==void 0&&(e.__e=void 0,queueMicrotask(()=>{e.isConnected&&Gn(e,t)}))}function Ii(e,t,n,r={}){var i=et!=null;function a(...e){if(i)return Tr(()=>n?.apply(this,e));var a=e[0];if(r.capture||Ui.call(t,a),r.capture||a[Mi]!==t)return Tr(()=>n?.call(this,a))}return Un(t,e,a,r),a}function Li(e,t,n,r,i){var a={capture:r,passive:i},o=Ii(e,t,n,a);et==null&&(t===document.body||t===window||t===document||t instanceof HTMLMediaElement)&&nr(()=>{Wn(t,e,o,a)})}function H(e,t,n){(t[ji]??={})[e]=n}function Ri(e){for(var t=0;t<e.length;t++)Ni.add(e[t]);for(var n of Pi)n(e)}var zi=new Map;function Bi(e){var t=new Set,n=n=>{for(var r=0;r<n.length;r++){var i=n[r];if(!t.has(i)){t.add(i);var a=Ai(i);for(let t of[e,document]){var o=zi.get(t);o===void 0&&(o=new Map,zi.set(t,o));var s=o.get(i);s===void 0?(t.addEventListener(i,Ui,{passive:a}),o.set(i,1)):o.set(i,s+1)}}}};return n(r(Ni)),Pi.add(n),()=>{for(var r of t)for(let t of[e,document]){var i=zi.get(t),a=i.get(r);--a==0?(t.removeEventListener(r,Ui),i.delete(r),i.size===0&&zi.delete(t)):i.set(r,a)}Pi.delete(n)}}var Vi=null,Hi=!1;function Ui(e){var t=this,n=e.cancelBubble;if(!(n&&e[Mi]===t)){n||delete e[Mi];var r=t.ownerDocument,a=e.type,o=e.composedPath?.()||[],s=o[0]||e.target;Vi=e,Hi||(Hi=!0,setTimeout(()=>{Hi=!1,Vi=null}));var c=0,l=Vi===e&&e[ji];if(l){var u=o.indexOf(l);if(u!==-1&&(t===document||t===window)){e[ji]=t;return}var d=o.indexOf(t);if(d===-1)return;u<=d&&(c=u)}if(s=o[c]||e.target,s!==t){i(e,`currentTarget`,{configurable:!0,get(){return s||r}});var f=z,p=B;Mr(null),Nr(null);try{for(var m,h=[];s!==null&&s!==t;){try{var g=s[ji]?.[a];g==null||s.disabled&&e.target!==s||g.call(s,e)}catch(e){m?h.push(e):m=e}if(e.cancelBubble){n||(e[Mi]=t);break}c++,s=c<o.length?o[c]:null}if(m){for(let e of h)queueMicrotask(()=>{throw e});throw m}}finally{s=null,e[ji]=t,delete e.currentTarget,Mr(f),Nr(p)}}}}var Wi=globalThis?.window?.trustedTypes&&globalThis.window.trustedTypes.createPolicy(`svelte-trusted-html`,{createHTML:e=>e});function Gi(e){return Wi?.createHTML(e)??e}function Ki(e){var t=yn(`template`);return Vn(t,Gi(e.replaceAll(`<!>`,`<!---->`))),t.content}function qi(e,t){var n=B;n.nodes===null&&(n.nodes={start:e,end:t,a:null,t:null})}function U(e,t){var n=!!(t&1),r,i=!e.startsWith(`<!>`);return()=>{if(O)return qi(k,null),k;r===void 0&&(r=Ki(i?e:`<!>`+e),n||(r=mn(r)));var t=Hn(r,!0);return n?qi(mn(t),Dn(t)):qi(t,t),t}}function Ji(e,t,n=`svg`){var r=!e.startsWith(`<!>`),i=!!(t&1),a=`<${n}>${r?e:`<!>`+e}</${n}>`,o;return()=>{if(O)return qi(k,null),k;if(!o){var e=mn(Ki(a));if(i)for(o=bn();mn(e);)kn(o,mn(e));else o=mn(e)}var t=Hn(o,!0);return i?qi(mn(t),Dn(t)):qi(t,t),t}}function Yi(e,t){return Ji(e,t,`svg`)}function Xi(e=``){if(!O){var t=dn(e+``);return qi(t,t),t}var n=k;return Tn(n)===3?Cn(n):(An(n,n=fn()),ye(n)),qi(n,n),n}function Zi(){if(O)return qi(k,null),k;var e=bn(),t=xn(``),n=pn();return kn(e,t),kn(e,n),qi(t,n),e}function W(e,t){if(O){var n=B;n.f&32768&&n.nodes.end!==null||(n.nodes.end=k),be()}else e!==null&&An(e,t)}function Qi(){let e;if(O&&k&&Tn(k)===8&&(e=Fn(k))?.startsWith(`$`)){let t=e.substring(1);return be(),t}return(globalThis.__svelte??={}).uid??=1,`c${globalThis.__svelte.uid++}`}var $i=C|w,ea=class{parent;is_pending=!1;transform_error;#e;#t=O?k:null;#n;#r;#i;#a=null;#o=null;#s=null;#c=null;local_pending_count=0;#l=[];effect_pending=null;effect_pending_subscriber=null;constructor(e,t,n,r){this.#e=e,this.#n=t,this.#r=e=>{var t=B;t.b=this,t.f|=128,n(e)},this.parent=B.b,this.transform_error=r??this.parent?.transform_error??(e=>e),this.#i=lr(()=>{if(O){let e=Ce(this.#t);if(be(),e.startsWith(`[?`)){let t=JSON.parse(e.slice(2));this.#d(t)}else this.#u()}else this.#m()},$i),O&&(this.#e=k)}#u(){var e=O;try{this.#a=ur(()=>this.#r(this.#e))}catch(t){e&&ve(!0),this.error(t)}}#d(e){let t=this.#n.failed,{reset:n,invoke_onerror:r}=this.#f(e);Ue(r),t&&(this.#s=ur(()=>{t(this.#e,()=>e,()=>n)}))}#f(e){var t=!1,n=!1;let r=()=>{this.#p()||(t?_e():(t=!0,n&&Le(),this.#s!==null&&_r(this.#s,()=>{this.#s=null}),this.#h(()=>{this.#m()})))};return{reset:r,invoke_onerror:()=>{if(!this.#p())try{n=!0,this.#n.onerror?.(e,r),n=!1}catch(e){Zn(e,this.#i&&this.#i.parent)}}}}#p(){return(this.#i.f&(b|S))!==0}#m(){try{this.local_pending_count=0,this.#a=ur(()=>{this.#r(this.#e)}),Mt.ensure()}catch(e){this.error(e)}}defer_effect(e){this.#l.push(e)}#h(e){var t=B,n=z,r=Je;Nr(this.#i),Mr(this.#i),Ye(this.#i.ctx);try{return Mt.ensure(),e()}finally{Nr(t),Mr(n),Ye(r)}}is_ready(e){return e.is_boundary_ready(this.#a)}reveal(){if(this.is_pending=!1,this.#o&&_r(this.#o,()=>{this.#o=null}),this.#c)try{An(this.#e,this.#c),this.#c=null}finally{}}queue_effects(e){for(let t of this.#l)Ke(t,_),e.push(t);this.#l.length=0}update_effect_pending(e){}error(e){throw e}},ta=!0;function G(e,t){var n=t==null?``:typeof t==`object`?`${t}`:t;n!==(e[le]??=Fn(e))&&(e[le]=n,Pn(e,`${n}`))}function na(e,t){return ra(e,t)}function ra(e,t){return ia(e,t)}function ia(e,{target:t,anchor:n,props:r={},events:i,context:a,intro:o=!0,transformError:s,renderer:c}){var l=void 0,u=or(()=>{var u=n??kn(t,pn());new ea(u,{pending:()=>{}},t=>{Xe({});var n=Je;if(a&&(n.c=a),i&&(r.$$events=i),O&&qi(t,null),ta=o,l=e(t,r)||Qe(),ta=!0,O&&(B.nodes.end=k,k===null||Tn(k)!==8||Fn(k)!==`]`))throw he(),fe;Ze()},s);var d=c?null:Bi(t);return()=>{if(d?.(),u!==n){var e=On(u);e&&Nn(e,u)}}});return aa.set(l,u),l}var aa=new WeakMap,oa=class{anchor;#e=new Map;#t=new Map;#n=new Map;#r=new Set;#i=!0;#a=null;constructor(e,t=!0){this.anchor=e,this.#i=t,this.#a=et}#o=e=>{if(this.#e.has(e))try{var t=this.#e.get(e),n=this.#t.get(t);if(n)yr(n),this.#r.delete(t);else{var r=this.#n.get(t);r&&(yr(r.effect),this.#t.set(t,r.effect),this.#n.delete(t),Mn(Dn(r.fragment)),An(this.anchor,r.fragment),n=r.effect,n.f&=~E)}this.#s(e);for(let[e,r]of this.#t){if(e===t||this.#r.has(e))continue;let i=()=>{if(Array.from(this.#e.values()).includes(e)){var t=bn();xr(r,t),kn(t,pn()),this.#n.set(e,{effect:r,fragment:t})}else mr(r);this.#r.delete(e),this.#t.delete(e)};this.#i||!n?(this.#r.add(e),_r(r,i,!1)):i()}}finally{}};#s=e=>{for(let t of this.#e.keys())t!==e&&t.linked||this.#e.delete(t);let t=Array.from(this.#e.values());for(let[e,n]of this.#n)t.includes(e)||(mr(n.effect),this.#n.delete(e))};ensure(e,t){var n=mt,r=vn();if(t&&!this.#t.has(e)&&!this.#n.has(e)){if(r){var i=bn(),a=pn();kn(i,a);var o=ur(()=>t(a));o.f|=E,n.unskip_new_effect(o),this.#n.set(e,{effect:o,fragment:i})}else this.#t.set(e,ur(()=>t(this.anchor)))}if(this.#e.set(n,e),r){for(let[t,r]of this.#t)t===e?n.unskip_effect(r):n.skip_effect(r);for(let[t,r]of this.#n)t===e?n.unskip_effect(r.effect):n.skip_effect(r.effect);n.oncommit(this.#o),n.ondiscard(this.#s)}else O&&(this.anchor=k),this.#o(n)}};function K(e,t,n=!1){var r;O&&(r=k,be());var i=new oa(e),a=n?C:0;function o(e,t){if(O){var n=Ce(r);if(e!==parseInt(n.substring(1))){var a=Se();ye(a),i.anchor=a,ve(!1),i.ensure(e,t),ve(!0);return}}i.ensure(e,t)}lr(()=>{var e=!1;t((t,n=0)=>{e=!0,o(n,t)}),e||o(-1,null)},a)}var sa=Symbol(`NaN`);function ca(e,t,n){O&&be();var r=new oa(e),i=!$e();lr(()=>{var e=t();e!==e&&(e=sa),i&&typeof e==`object`&&e&&(e={}),r.ensure(e,n)})}var la=[...` 	
\r\f\xA0\v﻿`];function ua(e,t,n){var r=e==null?``:``+e;if(t&&(r=r?r+` `+t:t),n){for(var i of Object.keys(n))if(n[i])r=r?r+` `+i:i;else if(r.length)for(var a=i.length,o=0;(o=r.indexOf(i,o))>=0;){var s=o+a;(o===0||la.includes(r[o-1]))&&(s===r.length||la.includes(r[s]))?r=(o===0?``:r.substring(0,o))+r.substring(s+1):o=s}}return r===``?null:r}function da(e,t=!1){var n=t?` !important;`:`;`,r=``;for(var i of Object.keys(e)){var a=e[i];a!=null&&a!==``&&(r+=` `+i+`: `+a+n)}return r}function fa(e){return e[0]!==`-`||e[1]!==`-`?e.toLowerCase():e}function pa(e,t){if(t){var n=``,r,i;if(Array.isArray(t)?(r=t[0],i=t[1]):r=t,e){e=String(e).replaceAll(/\/\*.*?\*\//g,``).trim();var a=!1,o=0,s=!1,c=[];r&&c.push(...Object.keys(r).map(fa)),i&&c.push(...Object.keys(i).map(fa));var l=0,u=-1;let t=e.length;for(var d=0;d<t;d++){var f=e[d];if(s?f===`/`&&e[d-1]===`*`&&(s=!1):a?a===f&&(a=!1):f===`/`&&e[d+1]===`*`?s=!0:f===`"`||f===`'`?a=f:f===`(`?o++:f===`)`&&o--,!s&&a===!1&&o===0){if(f===`:`&&u===-1)u=d;else if(f===`;`||d===t-1){if(u!==-1){var p=fa(e.substring(l,u).trim());if(!c.includes(p)){f!==`;`&&d++;var m=e.substring(l,d).trim();n+=` `+m+`;`}}l=d+1,u=-1}}}}return r&&(n+=da(r)),i&&(n+=da(i,!0)),n=n.trim(),n===``?null:n}return e==null?null:String(e)}function ma(e,t){return t}function ha(e,t,n){for(var i=[],a=t.length,o,s=0;s<a;s++){let n=t[s];_r(n,()=>{if(o){if(o.pending.delete(n),o.done.add(n),o.pending.size===0){var t=e.outrogroups;_a(e,r(o.done)),t.delete(o),t.size===0&&(e.outrogroups=null)}}else i.push(n)},!1)}if(i.length===a){var c=n!==null&&e.pending.size===0;if(c){var l=n,u=On(l);_n(u),kn(u,l),e.items.clear()}_a(e,t,!c)}else{o={pending:new Set(t),done:new Set(i)};for(let e of i)o.pending.delete(e);(e.outrogroups??=new Set).add(o)}}function ga(e){var t=new Set;for(let n of e.pending.values())for(let r of n)t.add(e.items.get(r).e);return t}function _a(e,t,n=!0){for(var r=e.pending.size>0?ga(e):void 0,i=0;i<t.length;i++){var a=t[i];r?.has(a)?(a.f|=E,xr(a,bn()),a!==e.effect.last&&(Ea(e,a.prev,a.next),Ea(e,e.effect.last,a),Ea(e,a,null))):mr(t[i],n)}}function va(e,t){if(e.outrogroups!==null){for(let n of e.outrogroups)if(n.pending.has(t)||n.done.has(t))return!0}return!1}var ya=new WeakMap,ba={};function xa(){var e=ya.get(et??ba);if(e)return e;var t=pn();return ya.set(et??ba,t),t}function q(t,n,i,a,o,s=null){var c=t,l=new Map;if(n&4){var u=t;c=O?ye(mn(u)):kn(u,pn())}O&&be();var d=null,f=at(()=>{var t=i();return e(t)?t:t==null?[]:r(t)}),p=new Map,m=!0;function h(e){if(!(v.effect.f&16384)){try{v.pending.delete(e);var t=V(f);v.fallback=d,Ca(v,t,c,n,a),d!==null&&(t.length===0?d.f&33554432?(d.f^=E,Ta(d,null,c)):yr(d):_r(d,()=>{d=null}))}finally{}_()}}function g(e){v.pending.delete(e),v.effect.f&16384||_()}function _(){for(var e,t=v.effect.last;t!==null;){var n=t.prev;if(t.f&32&&t!==d){if(!(t.f&33554432))break;e??=ga(v),!e.has(t)&&!va(v,t)&&mr(t)}t=n}}var v={effect:lr(()=>{var e=V(f),t=e.length;let r=!1;O&&Ce(c)===`[!`!=(t===0)&&(c=Se(),ye(c),ve(!1),r=!0);for(var u=new Set,_=mt,v=vn(),y=0;y<t;y+=1){O&&Tn(k)===8&&Fn(k)===`]`&&(c=k,r=!0,ve(!1));var b=e[y],x=a(b,y),S=m?null:l.get(x);S?(S.v&&Zt(S.v,b),S.i&&Zt(S.i,y),v&&_.unskip_effect(S.e)):(S=wa(l,m?c:xa(),b,x,y,o,n,i),m||(S.e.f|=E,v&&_.unskip_new_effect(S.e)),l.set(x,S)),u.add(x)}if(t===0&&s&&!d&&(m?d=ur(()=>s(c)):(d=ur(()=>s(xa())),d.f|=E,v&&_.unskip_new_effect(d))),v&&d!==null&&(t===0?_.unskip_effect(d):_.skip_effect(d)),t>u.size&&De(``,``,``),O&&t>0&&ye(Se()),!m){if(p.set(_,u),v){for(let[e,t]of l)u.has(e)||_.skip_effect(t.e);_.oncommit(h),_.ondiscard(g)}else h(_)}r&&ve(!0),V(f)}),flags:n,items:l,pending:p,outrogroups:null,fallback:d};m=!1,O&&(c=k)}function Sa(e){for(;e!==null&&!(e.f&32);)e=e.next;return e}function Ca(e,t,n,i,a){var o=!!(i&8),s=t.length,c=e.items,l=Sa(e.effect.first),u,d=null,f,p=[],m=[],h,g,_,v;if(o)for(v=0;v<s;v+=1)h=t[v],g=a(h,v),_=c.get(g).e,_.f&33554432||(_.nodes?.a?.measure(),(f??=new Set).add(_));for(v=0;v<s;v+=1){if(h=t[v],g=a(h,v),_=c.get(g).e,e.outrogroups!==null)for(let t of e.outrogroups)t.pending.delete(_),t.done.delete(_);if(_.f&8192&&(yr(_),o&&(_.nodes?.a?.unfix(),(f??=new Set).delete(_))),_.f&33554432){if(_.f^=E,_===l)Ta(_,null,n);else{var y=d?d.next:l;_===e.effect.last&&(e.effect.last=_.prev),_.prev&&(_.prev.next=_.next),_.next&&(_.next.prev=_.prev),Ea(e,d,_),Ea(e,_,y),Ta(_,y,n),d=_,p=[],m=[],l=Sa(d.next);continue}}if(_!==l){if(u!==void 0&&u.has(_)){if(p.length<m.length){var b=m[0],x;d=b.prev;var S=p[0],C=p[p.length-1];for(x=0;x<p.length;x+=1)Ta(p[x],b,n);for(x=0;x<m.length;x+=1)u.delete(m[x]);Ea(e,S.prev,C.next),Ea(e,d,S),Ea(e,C,b),l=b,d=C,--v,p=[],m=[]}else u.delete(_),Ta(_,l,n),Ea(e,_.prev,_.next),Ea(e,_,d===null?e.effect.first:d.next),Ea(e,d,_),d=_;continue}for(p=[],m=[];l!==null&&l!==_;)(u??=new Set).add(l),m.push(l),l=Sa(l.next);if(l===null)continue}_.f&33554432||p.push(_),d=_,l=Sa(_.next)}if(e.outrogroups!==null){for(let t of e.outrogroups)t.pending.size===0&&(_a(e,r(t.done)),e.outrogroups?.delete(t));e.outrogroups.size===0&&(e.outrogroups=null)}if(l!==null||u!==void 0){var w=[];if(u!==void 0)for(_ of u)_.f&8192||w.push(_);for(;l!==null;)!(l.f&8192)&&l!==e.fallback&&w.push(l),l=Sa(l.next);var T=w.length;if(T>0){var ee=i&4&&s===0?n:null;if(o){for(v=0;v<T;v+=1){var te=w[v].nodes?.a;te?.measure(),te?.capture_size()}for(v=0;v<T;v+=1)w[v].nodes?.a?.set_position();for(v=0;v<T;v+=1)w[v].nodes?.a?.set_transform()}ha(e,w,ee)}}o&&Ue(()=>{if(f!==void 0)for(_ of f)_.nodes?.a?.apply()})}function wa(e,t,n,r,i,a,o,s){var c=o&1?o&16?qt(n):Jt(n,!1,!1):null,l=o&2?qt(i):null;return{v:c,i:l,e:ur(()=>(a(t,c??n,l??i,s),()=>{e.delete(r)}))}}function Ta(e,t,n){if(e.nodes)for(var r=e.nodes.start,i=e.nodes.end,a=t&&!(t.f&33554432)?t.nodes.start:n;r!==null;){var o=hn(r);if(An(a,r),r===i)return;r=o}}function Ea(e,t,n){t===null?e.effect.first=n:t.next=n,n===null?e.effect.last=t:n.prev=t}function Da(e,t,n){var r;O&&(r=k,be());var i=new oa(e);lr(()=>{var e=t()??null;if(O&&Ce(r)===`[`!=(e!==null)){var a=Se();ye(a),i.anchor=a,ve(!1),i.ensure(e,e&&(t=>n(t,e))),ve(!0)}else i.ensure(e,e&&(t=>n(t,e)))},C)}var Oa=()=>performance.now(),ka={tick:e=>requestAnimationFrame(e),now:()=>Oa(),tasks:new Set};function Aa(){let e=ka.now();ka.tasks.forEach(t=>{t.c(e)||(ka.tasks.delete(t),t.f())}),ka.tasks.size!==0&&ka.tick(Aa)}function ja(e){let t;return ka.tasks.size===0&&ka.tick(Aa),{promise:new Promise(n=>{ka.tasks.add(t={c:e,f:n})}),abort(){ka.tasks.delete(t)}}}function Ma(e,t){Tr(()=>{e.dispatchEvent(new CustomEvent(t))})}function Na(e){if(e===`float`)return`cssFloat`;if(e===`offset`)return`cssOffset`;if(e.startsWith(`--`))return e;let t=e.split(`-`);return t.length===1?t[0]:t[0]+t.slice(1).map(e=>e[0].toUpperCase()+e.slice(1)).join(``)}function Pa(e){let t={},n=e.split(`;`);for(let e of n){let[n,r]=e.split(`:`);if(!n||r===void 0)break;let i=Na(n.trim());t[i]=r.trim()}return t}var Fa=e=>e;function Ia(e,t,n,r){var i=!!(e&1),a=!!(e&2),o=i&&a,s=!!(e&4),c=o?`both`:i?`in`:`out`,l,u=t.inert,d=t.style.overflow,f,p;function m(){return Tr(()=>l??=n()(t,r?.()??{},{direction:c}))}var h={is_global:s,in(){t.inert=u,i?(a||f?.abort(),f=La(t,m(),p,1,()=>{Ma(t,`introstart`)},()=>{Ma(t,`introend`),f?.abort(),f=l=void 0,t.style.overflow=d})):(p?.abort(),p?.reset?.())},out(e){a?(t.inert=!0,p=La(t,m(),f,0,()=>{Ma(t,`outrostart`)},()=>{Ma(t,`outroend`),e?.()})):(e?.(),l=void 0)},stop:()=>{f?.abort(),p?.abort()}},g=B;if((g.nodes.t??=[]).push(h),i&&ta){var _=s;if(!_){for(var v=g.parent;v&&v.f&65536;)for(;(v=v.parent)&&!(v.f&16););_=!v||!!(v.f&32768)}_&&sr(()=>{Oi(()=>h.in())})}}function La(e,t,n,r,i,a){var o=r===1,s=!1;if(d(t)){var c;return Ue(()=>{s||(c=La(e,t({direction:o?`in`:`out`}),n,r,i,a))}),{abort:()=>{s=!0,c?.abort()},deactivate:()=>c?.deactivate(),reset:()=>c?.reset(),t:()=>c?.t()??1-r}}n?.deactivate();let{delay:l=0,duration:u=0,css:p,tick:m,easing:h=Fa}=t??{};var g,_=()=>1-r;function v(){_=()=>r,m?.(r,1-r),a()}function y(){i();var t=n?.t()??1-r;n?.abort();var a=r-t,s=u*Math.abs(a);if(s){var c=[],l=!1;if(p)for(var d=Math.ceil(s/(1e3/60)),f=0;f<=d;f+=1){var y=t+a*h(f/d),b=Pa(p(y,1-y));c.push(b),l||=b.overflow===`hidden`}l&&(e.style.overflow=`hidden`),_=()=>{var e=g.currentTime;return t+a*h(e/s)},m&&ja(()=>{if(g.playState!==`running`)return!1;var e=_();return m(e,1-e),!0}),g=e.animate(c,{duration:s,fill:`forwards`}),g.onfinish=v}else{if(p&&!o){var x=Pa(p(r,1-r));g=e.animate([x],{duration:0,fill:`forwards`})}v()}}return!u&&!l?y():Ue(()=>{if(!s){var t=[];if(o&&n===void 0&&(m&&m(0,1),p)){var r=Pa(p(0,1));t.push(r,r)}g=e.animate(t,{duration:l,fill:`forwards`}),g.onfinish=()=>{g.cancel(),y()}}}),{abort:()=>{s=!0,g&&(g.cancel(),g.effect=null,g.onfinish=f)},deactivate:()=>{a=f},reset:()=>{r===0&&m?.(1,0)},t:()=>_()}}function J(e,t,n,r,i,a){var o=e[se];if(O||o!==n||o===void 0){var s=ua(n,r,a);O&&s===Rn(e,`class`)||(s==null?zn(e,`class`):t?e.className=s:Sn(e,`class`,s)),e[se]=n}else if(a&&i!==a)for(var c in a){var l=!!a[c];(i==null||l!==!!i[c])&&Yn(e,c,l)}return a}function Ra(e,t={},n,r){for(var i in n){var a=n[i];t[i]!==a&&(n[i]==null?qn(e,i):Kn(e,i,a,r))}}function za(e,t,n,r){var i=e[ce];if(O||i!==t){var a=pa(t,r);O&&a===Rn(e,`style`)||(a==null?zn(e,`style`):Jn(e,a)),e[ce]=t}else r&&(Array.isArray(r)?(Ra(e,n?.[0],r[0]),Ra(e,n?.[1],r[1],`important`)):Ra(e,n,r));return r}function Ba(e,t){t?Bn(e,`selected`)||Sn(e,`selected`,``):zn(e,`selected`)}function Va(t,n){var r=t.__defaultValue,i=t.multiple,a=i?r??[]:null;if(!i||e(a)){var o=t.selectedIndex,s=n&&i?new Set(t.selectedOptions):null;for(var c of t.options){var l=Ga(c);Ba(c,i?a.includes(l):on(l,r))}if(n){if(s!==null)for(c of t.options){var u=s.has(c);c.selected!==u&&(c.selected=u)}else t.selectedIndex!==o&&(t.selectedIndex=o)}}}function Ha(t,n,r=!1){if(t.multiple){if(n==null)return;if(!e(n))return ge();for(var i of t.options)i.selected=n.includes(Ga(i))}else{for(i of t.options)if(on(Ga(i),n)){i.selected=!0;return}r&&n===void 0||(t.selectedIndex=-1)}}function Ua(e){var t=new MutationObserver(t=>{t.every(Ka)||(`__defaultValue`in e&&Va(e,!1),`__value`in e&&Ha(e,e.__value))});t.observe(e,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[`value`]}),nr(()=>{t.disconnect()})}function Wa(e,t,n=t){var r=new WeakSet,i=!0;Er(e,`change`,t=>{var i=t?`[selected]`:`:checked`,a;if(e.multiple)a=[].map.call(e.querySelectorAll(i),Ga);else{var o=e.querySelector(i)??e.querySelector(`option:not([disabled])`);a=o&&Ga(o)}n(a),e.__value=a,mt!==null&&r.add(mt)}),sr(()=>{var a=t();if(!(e===document.activeElement&&r.has(xt))){if(Ha(e,a,i),i&&a===void 0){var o=e.querySelector(`:checked`);o!==null&&(a=Ga(o),n(a))}e.__value=a,i=!1}})}function Ga(e){return`__value`in e?e.__value:e.value}function Ka(e){if(e.target.closest(`selectedcontent`)!==null)return!0;if(e.type===`childList`){var t=[...e.addedNodes,...e.removedNodes];return t.length>0&&t.every(e=>e.nodeName===`SELECTEDCONTENT`)}return!1}var qa=Symbol(`is custom element`),Ja=Symbol(`is html`),Ya=de?`link`:`LINK`;function Xa(e){if(O){var t=!1,n=()=>{if(!t){if(t=!0,Bn(e,`value`)){var n=e.value;Y(e,`value`,null),e.value=n}if(Bn(e,`checked`)){var r=e.checked;Y(e,`checked`,null),e.checked=r}}};e[ue]=n,Ue(n),wr()}}function Za(e,t){var n=$a(e);n.value===(n.value=t??void 0)||et==null&&typeof t==`string`&&e.value===t||In(e,t)}function Qa(e,t){var n=$a(e);n.checked!==(n.checked=t??void 0)&&Ln(e,t)}function Y(e,t,n,r){var i=$a(e);if(!(O&&(i[t]=Rn(e,t),t===`src`||t===`srcset`||t===`href`&&En(e)===Ya))){var a=i[t];a!==(i[t]=n)&&(n==null?zn(e,t):typeof n!=`string`&&to(e).has(t)?e[t]=n:(!O||typeof n!=`number`&&typeof n!=`boolean`||a!==String(n))&&Sn(e,t,n))}}function $a(e){return e[oe]??={[qa]:En(e).includes(`-`),[Ja]:et==null&&e.namespaceURI===`http://www.w3.org/1999/xhtml`}}var eo=new Map;function to(e){var t=Rn(e,`is`),n=t||En(e),r=eo.get(n);if(r)return r;r=new Set,customElements&&(t||n.includes(`-`))&&!customElements.get(t||n.toLowerCase())||eo.set(n,r);for(var i,a=e,s=Element.prototype;s!==a;){for(var c in i=o(a))i[c].set&&c!==`innerHTML`&&c!==`textContent`&&c!==`innerText`&&r.add(c);a=l(a)}return r}function no(e,t,n=t){var r=new WeakSet;Er(e,`input`,async i=>{var a=i?e.defaultValue:e.value;if(a=io(e)?ao(a):a,n(a),mt!==null&&r.add(mt),await Ci(),a!==(a=t())){var o=e.selectionStart,s=e.selectionEnd,c=e.value.length;if(e.value=a??``,s!==null){var l=e.value.length;o===s&&s===c&&l>c?(e.selectionStart=l,e.selectionEnd=l):(e.selectionStart=o,e.selectionEnd=Math.min(s,l))}}}),(O&&e.defaultValue!==e.value||Oi(t)==null&&e.value)&&(n(io(e)?ao(e.value):e.value),mt!==null&&r.add(mt)),cr(()=>{var n=t();e===document.activeElement&&r.has(xt)||io(e)&&n===ao(e.value)||(e.type!==`date`||n||e.value)&&n!==e.value&&(e.value=n??``)})}function ro(e,t,n=t){Er(e,`change`,t=>{n(t?e.defaultChecked:e.checked)}),(O&&e.defaultChecked!==e.checked||Oi(t)==null)&&n(e.checked),cr(()=>{e.checked=!!t()})}function io(e){var t=e.type;return t===`number`||t===`range`}function ao(e){return e===``?null:+e}function oo(e,t){return e===t||e?.[re]===t}function so(e=Qe(),t,n,r){var i=Je.r,a=B;return sr(()=>{var o,s;return cr(()=>{o=s,s=r?.()||[],Oi(()=>{oo(n(...s),e)||(t(e,...s),o&&oo(n(...o),e)&&t(null,...o))})}),()=>{let r=a;for(;r!==i&&r.parent!==null&&r.parent.f&33554432;)r=r.parent;let o=()=>{s&&oo(n(...s),e)&&t(null,...s)},c=r.teardown;r.teardown=()=>{o(),c?.()}}}),e}var co=!1;function lo(e){var t=co;try{return co=!1,[e(),co]}finally{co=t}}function uo(e,t,n,r){var i=!0,o=!!(n&8),s=!!(n&16),c=r,l=!0,u=void 0,d=()=>s&&i?(u??=rt(r),V(u)):(l&&(l=!1,c=s?Oi(r):r),c);let f;if(o){var p=re in e||ae in e;f=a(e,t)?.set??(p&&t in e?n=>e[t]=n:void 0)}var m,h=!1;o?[m,h]=lo(()=>e[t]):m=e[t],m===void 0&&r!==void 0&&(m=d(),f&&(i&&Ne(t),f(m)));var g=i?()=>{var n=e[t];return n===void 0?d():(l=!0,n)}:()=>{var n=e[t];return n!==void 0&&(c=void 0),n===void 0?c:n};if(i&&!(n&4))return g;if(f){var _=e.$$legacy;return(function(e,t){return arguments.length>0?((!i||!t||_||h)&&f(t?g():e),e):g()})}var v=!1,y=(n&1?rt:at)(()=>(v=!1,g()));o&&V(y);var b=B;return(function(e,t){if(arguments.length>0){let n=t?V(y):i&&o?rn(e):e;return P(y,n),v=!0,c!==void 0&&(c=n),e}return Dr&&v||b.f&16384?y.v:V(y)})}un(),typeof window<`u`&&((globalThis.__svelte??={}).v??=new Set).add(`5`);var fo=e=>e;function po(e,{delay:t=0,duration:n=400,easing:r=fo}={}){let i=+getComputedStyle(e).opacity;return{delay:t,duration:n,easing:r,css:e=>`opacity: ${e*i}`}}var mo={app:{title:`Game Vault Mission`,shortName:`GVM`,mockBadge:`SANDBOX`},common:{yes:`Yes`,no:`No`,on:`On`,off:`Off`,none:`None`,unknown:`Unknown`,loading:`Loading`,close:`Close`,confirm:`Confirm`,cancel:`Cancel`,optional:`Optional`,recommended:`Recommended`},nav:{home:`Home`,library:`Library`,settings:`Settings`,eject:`Eject`,mountedCount:`{count} Mounted`,syncWarning:`Save Sync Needs Attention`,syncOffline:`Offline Mode`,syncReady:`SaveVault Synced`,devtools:`DevTools`,hints:{navigate:`Navigate`,select:`Select`,back:`Back`,gameSheet:`Game Sheet`,options:`Options`,tabs:`Switch Tab`,mute:`Mute / Unmute`,subtitles:`Subtitles`,devtools:`DevTools`},mediaBluray:`Blu-ray`,mediaDvd:`DVD`,mediaCd:`CD`,mediaStorage:`External Storage`},home:{libraryTileTitle:`Game Library`,libraryTileSubtitle:`{total} titles · {installed} installed · {archived} in archive`,recentLabel:`Recent & Installed`,pinnedBadge:`Pinned`,mountedBadge:`Mounted Volume`,compilationBadge:`Compilation · {count} Titles`,compilationSummary:`{volume} mounted with {count} preservation titles ready in Library.`,openInLibrary:`Open Volume in Library`,playNow:`Play`,installNow:`Install from Volume`,resumeInstall:`Resume Staged Install`,applyUpdate:`Update to v{version}`,launchDisc:`Boot Disc`,viewArchive:`View Archive Details`,resolveConflict:`Resolve Save Conflict`,playtimeLabel:`Playtime`,lastPlayedLabel:`Last Played`,neverPlayed:`Never played`,hoursShort:`{hours}h {minutes}m`,minutesShort:`{minutes}m`,exploreSheetHint:`Press Down for Game Sheet & Media`,allGamesLabel:`All Games`,moreShort:`more`,backToVideo:`Video`},library:{title:`Preservation Library`,searchPlaceholder:`Search titles, codes, or developers...`,allPlatforms:`All Platforms`,allStatuses:`All Statuses`,statusInstalled:`Installed`,statusMounted:`Mounted`,statusArchived:`In Archive`,favoritesOnly:`Pinned Only`,volumeFilter:`Volume: {label}`,clearVolumeFilter:`Clear Volume Filter`,sortRecent:`Recently Played`,sortTitle:`Title (A–Z)`,sortPlaytime:`Most Played`,sortPlatform:`Platform`,inArchiveBadge:`In Archive`,requiredDisc:`Disc: {label}`,resultsCount:`{count} titles`,emptyTitle:`No matching titles`,emptyDesc:`Adjust your active search or status filters to see archived and installed editions.`,viewAll:`All`,viewPinned:`Pinned`,infoBtn:`Info`,closeInspector:`Close`,sheetBtn:`Sheet`,ejectBtn:`Eject`,platformLabel:`Platform`,storageLabel:`Storage`,preservationLabel:`Preservation`,saveVaultLabel:`SaveVault`,saveSynced:`Synced`,saveConflict:`Conflict`,verifiedLabel:`Verified`},platforms:{"pc-windows":`PC (Windows)`,"pc-linux":`PC (Linux)`,"sony-ps1":`PlayStation`,"sony-ps2":`PlayStation 2`,"sony-ps3":`PlayStation 3`,"sony-psp":`PSP`,"ms-xbox":`Xbox`,"ms-xbox360":`Xbox 360`,"nintendo-gc":`GameCube`,"nintendo-wii":`Wii`},gameSheet:{tabs:{details:`Details`,capabilities:`Capabilities`,languages:`Languages`,accessibility:`Accessibility`,manage:`Manage Content`},common:{availableOn:`Available On`,installSize:`Estimated Size`,editionCode:`Edition ID`,discCount:`{count} Discs`,singleDisc:`Single Volume`,releaseDate:`Release Date`,developers:`Developers`,publishers:`Publishers`,series:`Series`,genres:`Genres`,tags:`Tags`,ageRating:`Age Rating`,descriptors:`Content Descriptors`,noDescription:`No editorial description was bundled in this disc's manifest.`,noAgeRating:`No regional age rating recorded.`,mediaGallery:`Media Gallery`,screenshots:`Screenshots`,trailers:`Trailers`,spoilerWarning:`Spoiler`,openViewer:`Inspect`,opticalLockNotice:`Trailer playback locked while optical staging uses this drive.`,playTrailer:`Play Trailer`,trailerFallback:`Poster Fallback`,addedByMod:`Added by Mod: {name}`,addedBySupplement:`Added by Supplement: {name}`,pinFavorite:`Pin to Home`,unpinFavorite:`Unpin Favorite`,launchProfile:`Launch Profile`,verifyIntegrity:`Verify Integrity`,ejectVolume:`Eject Volume`,openModPacks:`Configure Mod Pack`,close:`Close Sheet`},ratings:{pegi:`PEGI`,esrb:`ESRB`,cero:`CERO`,descriptors:{violence:`Violence`,bad_language:`Strong Language`,fear:`Fear / Horror`,gambling:`Gambling`,drugs:`Drugs`,discrimination:`Discrimination`,online:`Online Interaction`,in_game_purchases:`In-Game Purchases`}},capabilities:{empty:`No hardware or gameplay capability tags recorded for this edition.`,playersSingle:`{count} Player`,playersRange:`{min}–{max} Players`,groups:{players:`Players & Network`,video:`Video & Performance`,audio:`Audio Output`,input:`Input & Preservation`},items:{single_player:`Single Player`,local_coop:`Local Co-op`,online_coop:`Online Co-op`,lan_coop:`LAN Co-op`,local_multiplayer:`Local Multiplayer`,online_multiplayer:`Online Multiplayer`,lan_multiplayer:`LAN Multiplayer`,split_or_shared_screen:`Split / Shared Screen`,cross_platform_coop:`Cross-Platform Co-op`,cross_platform_multiplayer:`Cross-Platform Multiplayer`,offline_playable:`100% Offline Playable`,"4k_ultra_hd":`4K Ultra HD`,ultrawide:`21:9 Ultrawide`,hdr10:`HDR10`,dolby_vision:`Dolby Vision`,vrr:`Variable Refresh Rate (VRR)`,ray_tracing:`Ray Tracing`,"60_fps_plus":`60+ FPS`,"120_fps_plus":`120+ FPS`,unlocked_fps:`Unlocked Framerate`,surround_5_1:`5.1 Surround`,surround_7_1:`7.1 Surround`,spatial_sound:`Spatial Audio`,dolby_atmos:`Dolby Atmos`,dts_x:`DTS:X`,controller_full:`Full Controller Support`,controller_partial:`Partial Controller Support`,keyboard_mouse:`Keyboard & Mouse`,dualsense_adaptive_triggers:`DualSense Adaptive Triggers`,dualsense_haptics:`DualSense Haptic Feedback`,vibration:`Controller Vibration`,cloud_save_supported:`SaveVault Cloud Supported`,cross_save:`Cross-Save Compatible`,drm_free:`DRM-Free Verified`}},languages:{empty:`No language support matrix declared in this volume's manifest.`,language:`Language`,interface:`Interface`,audio:`Audio`,subtitles:`Subtitles`,notes:`Notes`,activeLocalePin:`Active Locale`,supported:`Supported`,notSupported:`Not available`},accessibility:{empty:`No accessibility features recorded for this title.`,moreInfoQr:`Accessibility Guide QR`,notesHeading:`Accessibility Notes`,groups:{gameplay:`Gameplay`,auditory:`Audio`,visual:`Visual`,input:`Input`},items:{difficulty_levels:`Multiple Difficulty Levels`,save_anytime:`Save Anytime`,accessibility_on_launch:`Accessibility Settings on Launch`,on_demand_tutorials:`On-Demand Tutorials`,pausable:`Pausable Gameplay & Cutscenes`,multiple_volume_controls:`Separate Volume Controls`,mono_sound:`Mono Audio Option`,stereo_sound:`Stereo Audio`,surround_sound:`Surround Sound`,narrated_menus:`Narrated Menus`,clear_text:`Clear Text Readability`,large_text:`Large Text Option`,large_and_clear_subtitles:`Large & Clear Subtitles`,color_alternatives:`Colorblind / Color Alternatives`,camera_comfort:`Camera Comfort / Reduced Shake`,basic_input_remapping:`Basic Input Remapping`,full_input_remapping:`Full Input Remapping`,stick_inversion:`Analog Stick Inversion`,playable_without_button_holds:`Playable Without Button Holds`,playable_without_rapid_button_presses:`Playable Without Rapid Presses`,playable_with_buttons_only:`Playable with Buttons Only`,playable_with_keyboard_only:`Playable with Keyboard Only`,playable_with_mouse_only:`Playable with Mouse Only`,playable_with_touch_only:`Playable with Touch Only`,playable_without_motion_controls:`Playable Without Motion Controls`,playable_without_touch_controls:`Playable Without Touch Controls`,chat_speech_to_text_and_text_to_speech:`Chat Speech-to-Text & TTS`,adjustable_input_sensitivity:`Adjustable Input Sensitivity`,single_stick_gameplay:`Single-Stick Gameplay`}},manage:{baseAndUpdates:`Base & Updates`,dlcs:`DLCs & Expansions`,mods:`Mod Packs`,extras:`Archival Extras`,saveHistory:`SaveVault History`,versionInstalled:`Installed Version: v{version}`,pendingSupplement:`Pending Update: v{target} via {label}`,bfsChain:`Update Chain: {chain}`,appliedSupplements:`Applied Supplements`,noSupplements:`No supplements applied yet.`,noDlcs:`No DLC packages detected for this edition.`,noExtras:`No archival extras (manuals, OSTs, artbooks) attached.`,modsStorePath:`Mod Store: {path}`,vanillaBackupReady:`_vanilla_backup SHA-256 verified`,modActive:`Active`,modDisabled:`Disabled`,enableMod:`Enable`,disableMod:`Disable`,uninstallMod:`Uninstall`,restoreVanilla:`Restore Vanilla Game`,noModsInstalled:`No mod layers deployed. Base game files are clean.`,createSnapshot:`Create Local Snapshot`,pinSnapshot:`Pin`,unpinSnapshot:`Unpin`,pinnedBadge:`Protected`,snapshotWarning:`Snapshot exceeds 500 MB ({size}). Consider excluding from automatic cloud upload.`,excludeAutoSync:`Exclude from Auto-Sync`,includeAutoSync:`Enable Auto-Sync`,noSnapshots:`No local SaveVault snapshots created yet.`}},mediaViewer:{close:`Close Viewer`,previous:`Previous`,next:`Next`,play:`Play`,pause:`Pause`,mute:`Mute`,unmute:`Unmute`,subtitlesOn:`Subtitles On`,subtitlesOff:`Subtitles Off`,opticalStagingLocked:`Direct trailer streaming from optical media is paused while staging is active on this drive.`,codecFallbackNotice:`Hardware decoder unavailable for this video codec — displaying archived poster frame.`,spoilerTitle:`Potential Story Spoiler`,spoilerDesc:`This screenshot is tagged with spoiler protection in the volume manifest.`,revealSpoiler:`Reveal Screenshot`,bgmDuckedBadge:`Ambient BGM Ducked`},ingest:{titleInstall:`Install from Preservation Volume`,titleSupplement:`Apply Supplementary Patch`,targetLibrary:`Target Library`,requiredSpace:`Required (Staging + Install + Margin)`,safetyMargin:`10 GiB Safety Margin`,freeSpace:`Available Free Space`,insufficientSpace:`Insufficient space on selected library. Choose another library or clear old staging.`,stagingRetainedNotice:`Verified files are retained in .gvm-staging/ on cancel or error so multi-disc installs can resume.`,overallProgress:`Overall Volume Progress`,currentFileProgress:`Current File & SHA-256 Stream`,par2Status:`PAR2 Integrity`,par2Healthy:`Healthy (5%+ redundancy verified)`,par2Repairing:`Recovering damaged sectors via par2cmdline-turbo...`,par2Repaired:`Sectors repaired cleanly via PAR2`,par2QueuedForSetRepair:`Queued for end-of-set PAR2 repair`,par2RepairingSet:`Repairing across pooled set PAR2 slices...`,par2ScopeSetBadge:`Set-Wide Cross-Disc PAR2`,par2PolicyCompactBadge:`Compact`,par2PolicyShieldedBadge:`Shielded`,sectorSkipNotice:`Skipped {sectors} unreadable optical sector(s) ({bytes}); PAR2 recovery will restore missing data.`,deferredSetRepairNotice:`{count} file(s) queued for unified cross-disc PAR2 repair once all discs in the set are staged.`,virtualChainingNotice:`All multi-disc virtual folders detected inside volumes/ — chaining automatically without prompts.`,discSwapTitle:`Insert Next Preservation Disc`,discSwapManualTray:`Slimline USB drives cannot auto-close. Insert the disc and close the tray manually.`,expectedDisc:`Expected: Disc {disc} of {total} (Set {setId})`,detectedDisc:`Detected: {label}`,mismatchError:`Volume mismatch! Detected set {actualSet} disc {actualDisc}, but expected set {expectedSet} disc {expectedDisc}.`,insertValidDisc:`Simulate Valid Disc {disc}`,insertWrongDisc:`Simulate Wrong Disc`,startInstall:`Begin Staging & Install`,applyUpdateNow:`Update Now (Pre-Update Snapshot + Mod Purge)`,preloadPatch:`Preload Patch to Library Cache`,cancelAndRetain:`Cancel & Retain Staging`,close:`Done`,phases:{preflight:`Pre-Flight Library Check`,staging:`Sequential Staging & SHA-256`,verifying:`Verifying Checksums`,repairing:`PAR2 Recovery`,awaiting_disc:`Awaiting Physical Disc Swap`,chaining_virtual:`Silent Virtual Chaining (volumes/)`,installing:`Running Silent Installer`,applying_supplement:`Applying Supplement Chain`,completed:`Completed Successfully`,canceled:`Paused — Verified Staging Retained`,failed:`Failed`}},modPack:{title:`Curated Mod Pack Installer`,installedVersion:`Installed: v{version}`,requiredVersion:`Constraint: {constraint}`,versionMismatchTitle:`Game Version Mismatch`,versionMismatchDesc:`This mod pack targets {constraint}, while the installed edition is v{installed}. Applying mismatched mods may cause instability.`,forceApplyLabel:`I understand — Force Apply at my own risk`,tiers:{required:`Required Core`,recommended:`Recommended`,optional:`Optional`},exclusiveGroup:`Exclusive Group: {group}`,requiresMod:`Requires: {mod}`,saveImpact:`Affects Save Compatibility`,author:`Author`,sourceUrl:`Source`,operations:`Declarative Operations`,metadataAdditions:`Catalog Additions`,applySelected:`Deploy Selected Mods`,cancel:`Cancel`},saveConflict:{title:`SaveVault Conflict Detected`,subtitle:`Local saves and {remote} diverged for {game}. Choose which state to launch; the other copy is archived safely into local history/.`,localCopy:`Local Vault Copy`,cloudCopy:`Cloud Snapshot ({remote})`,timestamp:`Timestamp`,deviceId:`Device`,size:`Total Size`,fileCount:`Files`,useLocal:`Keep Local & Launch`,useCloud:`Download Cloud & Launch`,cancel:`Cancel Launch`,archiveNotice:`Non-destructive policy: discarded snapshot is archived in local history/ before linking.`},settings:{title:`Launcher Settings`,sections:{libraries:`Libraries & Staging`,language:`Language & Region`,audioMedia:`Audio & Media`,updates:`Updates & Supplements`,accessibility:`Launcher Accessibility`,saves:`SaveVault & Remotes`,diagnostics:`System & Diagnostics`},libraries:{defaultBadge:`Default`,setDefault:`Set Default`,freeSpace:`{free} free of {total}`,stagingUsage:`Retained Staging: {size}`,clearStaging:`Clear Staging`,safetyMargin:`Minimum Free-Space Safety Margin: {size}`,modStore:`Mod Store: {path}`,volumeFoldersTitle:`GVM Volume Folders`,volumeFoldersHint:`Add local folders, USB drives, or optical mounts containing self-contained GVM game volumes (gvm_index.json).`,scanVolumesBtn:`Add & Scan Volume Folder`,removeScanPath:`Remove`},language:{selectorLabel:`Interface Language`,autoSystem:`Auto (System Locale)`,currentEffective:`Active Locale: {locale}`,rtlActive:`RTL Layout Active (dir="rtl")`},audioMedia:{bgmVolume:`Ambient Music (bgm.ogg)`,sfxVolume:`Console UI Sound Effects`,bgmSuppressed:`BGM Ducked ({reason})`,trailerAutoplay:`Details Trailer Autoplay`,autoplayOff:`Off`,autoplayMuted:`Muted (Recommended)`,autoplayAudio:`With Audio`,reducedMotionLock:`Trailer autoplay is forced Off while Reduced Motion is active.`,galleryLruCap:`Un-installed Gallery LRU Cache Budget`},updates:{unattended:`Unattended Supplement Auto-Apply`,unattendedDesc:`Automatically apply verified patch discs without confirmation prompts (still creates a pre-update SaveVault snapshot).`,appUpdates:`Application Updates`,appUpdatesDesc:`GitHub Releases (Minisign verified) — v0.1.0-phase0`,checkNow:`Check for Updates`},accessibility:{textScale:`Interface Text Scale`,scaleNormal:`Default (100%)`,scaleLarge:`Large (114%)`,scaleXlarge:`Extra Large (128%)`,highContrast:`High Contrast Borders & Surfaces`,reducedMotion:`Reduced Motion (Disables Transitions & Autoplay)`},saves:{vaultRoot:`Local SaveVault Root`,sizeWarning:`500 MB Snapshot Warning`,sizeWarningDesc:`Non-blocking warning triggers before uploading large snapshots; per-title exclusions managed in Save History.`,openRemotes:`Configure Cloud Remotes (OpenDAL)`},diagnostics:{portableMode:`Portable Mode (gvm.portable)`,portableInactive:`Standard OS Data Paths`,portableActive:`Portable (./data/)`,opticalDrives:`Detected Optical Drives`,sidecars:`Bundled & External Tools`,exportBtn:`Export Diagnostic Bundle (.zip)`,redactionNote:`Cloud credentials, keyring tokens, recovery keys, and personal home paths are automatically redacted.`,byoNotice:`Bring-Your-Own (BYO) Policy: GVM includes zero copyrighted games, BIOS images, firmware, or decryption keys.`}},remotes:{title:`SaveVault Cloud Remotes`,subtitle:`Direct Apache OpenDAL synchronization — no external desktop sync clients required.`,roles:{primary:`Primary`,mirror:`Mirror`,archive:`Archive`},encryption:`Per-Remote Client Encryption (E2EE)`,encryptionOffHint:`Disabled by default for plain cloud readability.`,encryptionOnHint:`Encrypted before upload. Export your recovery key QR.`,showRecoveryQr:`Show Recovery Key QR`,recoveryTitle:`Recovery Key QR ({name})`,lanOnboarding:`LAN Mobile Onboarding QR`,statusConnected:`Connected`,statusRetry:`Retry Queued`,statusDisabled:`Paused`,close:`Close Remotes`},toasts:{volumeMountedSingle:`Mounted {label} ({count} titles) — pinned at Home.`,volumeMountedMulti:`Mounted {label} ({count} titles) — collapsed to Library card.`,volumeEjected:`Ejected {label}.`,installCompleted:`Installed {title} cleanly.`,installCanceled:`Install paused — verified staging files kept for resume.`,supplementApplied:`Updated {title} to v{version} (pre-update snapshot saved).`,modsDeployed:`Deployed {count} mod layers for {title}.`,vanillaRestored:`Restored vanilla files for {title} from _vanilla_backup.`,conflictResolved:`SaveVault conflict resolved using {choice}; previous state archived.`,snapshotPinned:`Updated snapshot protection for {title}.`,autoSyncToggled:`Updated auto-sync exclusion for {title}.`,diagnosticsExported:`Sanitized diagnostic bundle exported (0 secrets included).`,integrityVerified:`SHA-256 and PAR2 check passed cleanly.`,errorInsufficientSpace:`Insufficient library free space (10 GiB safety margin required).`,errorOpticalLocked:`Optical drive locked during active staging.`},devtools:{title:`GVM Phase 0 Sandbox DevTools`,closeHint:`F9 or L1+R1+Select`,tabs:{scenarios:`Scenarios`,tokens:`Tokens & Aspect`,inspector:`Audio & Input`},scenarios:{hardwareTitle:`Simulated Hardware & Volumes`,mountFourPlus:`Mount 5-Title BD-R XL Compilation (4+ Collapse)`,mountVirtualSet:`Mount volumes/ 4-Disc Virtual Set`,mountRetailPs3:`Mount Retail PS3 Disc`,mountSupplement:`Mount Supplement Patch CD`,mountModPack:`Mount Curated Mod Pack DVD`,statesTitle:`UI & Edge Case Scenarios`,openConflict:`Open SaveVault Conflict Modal`,toggleOpticalLock:`Toggle Active Optical Staging Lock`,toggleRtlArabic:`Switch Live Locale to Arabic (RTL)`,resetSandbox:`Reset Mock Fixtures`,ingestSectorSkip:`Ingest: Optical Sector Skip (Set PAR2)`,ingestQueuedSetRepair:`Ingest: Queued Set Repair (Disc 1/2 Swap)`,ingestRepairingSet:`Ingest: Unified Set-Wide PAR2 Repair`,copyDeepLink:`Copy Direct Deep-Link URL`,showPreviewBadge:`Show Preview Build Badge`},tokens:{aspectFrame:`Viewport Aspect Simulation`,aspectAuto:`Native Window`,accentColor:`Accent Color`,bgBaseColor:`Canvas Base`,focusRingColor:`Focus Ring`,exportJson:`Export design/tokens.json`,exported:`Copied / Downloaded tokens.json`},inspector:{bgmActive:`Active BGM Track`,bgmVolume:`BGM / SFX Levels`,suppressed:`BGM Suppressed`,lastIntent:`Last Navigation Intent`,activeGlyph:`Active Glyph Family`}}},ho={app:{title:`Game Vault Mission`,shortName:`GVM`,mockBadge:`SANDBOX`},common:{yes:`Sí`,no:`No`,on:`Activado`,off:`Desactivado`,none:`Ninguno`,unknown:`Desconocido`,loading:`Cargando`,close:`Cerrar`,confirm:`Confirmar`,cancel:`Cancelar`,optional:`Opcional`,recommended:`Recomendado`},nav:{home:`Inicio`,library:`Biblioteca`,settings:`Ajustes`,eject:`Expulsar`,mountedCount:`{count} montados`,syncWarning:`Sincronización pendiente`,syncOffline:`Modo sin conexión`,syncReady:`SaveVault sincronizado`,devtools:`DevTools`,hints:{navigate:`Navegar`,select:`Seleccionar`,back:`Volver`,gameSheet:`Ficha del juego`,options:`Opciones`,tabs:`Cambiar pestaña`,mute:`Silenciar`,subtitles:`Subtítulos`,devtools:`DevTools`},mediaBluray:`Blu-ray`,mediaDvd:`DVD`,mediaCd:`CD`,mediaStorage:`Almacenamiento externo`},home:{libraryTileTitle:`Biblioteca de juegos`,libraryTileSubtitle:`{total} títulos · {installed} instalados · {archived} en archivo`,recentLabel:`Recientes e instalados`,pinnedBadge:`Fijado`,mountedBadge:`Volumen montado`,compilationBadge:`Recopilación · {count} títulos`,compilationSummary:`{volume} montado con {count} títulos preservados listos en la Biblioteca.`,openInLibrary:`Abrir volumen en Biblioteca`,playNow:`Jugar`,installNow:`Instalar desde volumen`,resumeInstall:`Reanudar instalación preparada`,applyUpdate:`Actualizar a v{version}`,launchDisc:`Arrancar disco`,viewArchive:`Ver ficha de archivo`,resolveConflict:`Resolver conflicto de partidas`,playtimeLabel:`Tiempo jugado`,lastPlayedLabel:`Última partida`,neverPlayed:`Nunca jugado`,hoursShort:`{hours} h {minutes} min`,minutesShort:`{minutes} min`,exploreSheetHint:`Pulsa Abajo para ver ficha y galería`,allGamesLabel:`Todos los juegos`,moreShort:`más`,backToVideo:`Vídeo`},library:{title:`Biblioteca de preservación`,searchPlaceholder:`Buscar títulos, códigos o estudios...`,allPlatforms:`Todas las plataformas`,allStatuses:`Todos los estados`,statusInstalled:`Instalado`,statusMounted:`Montado`,statusArchived:`En archivo`,favoritesOnly:`Solo fijados`,volumeFilter:`Volumen: {label}`,clearVolumeFilter:`Quitar filtro de volumen`,sortRecent:`Jugados recientemente`,sortTitle:`Título (A–Z)`,sortPlaytime:`Más jugados`,sortPlatform:`Plataforma`,inArchiveBadge:`En archivo`,requiredDisc:`Disco: {label}`,resultsCount:`{count} títulos`,emptyTitle:`Sin títulos coincidentes`,emptyDesc:`Ajusta los filtros de búsqueda o estado para ver ediciones archivadas e instaladas.`,viewAll:`Todos`,viewPinned:`Fijados`,infoBtn:`Info`,closeInspector:`Cerrar`,sheetBtn:`Ficha`,ejectBtn:`Expulsar`,platformLabel:`Plataforma`,storageLabel:`Almacenamiento`,preservationLabel:`Preservación`,saveVaultLabel:`SaveVault`,saveSynced:`Sincronizado`,saveConflict:`Conflicto`,verifiedLabel:`Verificado`},platforms:{"pc-windows":`PC (Windows)`,"pc-linux":`PC (Linux)`,"sony-ps1":`PlayStation`,"sony-ps2":`PlayStation 2`,"sony-ps3":`PlayStation 3`,"sony-psp":`PSP`,"ms-xbox":`Xbox`,"ms-xbox360":`Xbox 360`,"nintendo-gc":`GameCube`,"nintendo-wii":`Wii`},gameSheet:{tabs:{details:`Detalles`,capabilities:`Capacidades`,languages:`Idiomas`,accessibility:`Accesibilidad`,manage:`Gestionar contenido`},common:{availableOn:`Disponible en`,installSize:`Tamaño estimado`,editionCode:`ID de edición`,discCount:`{count} discos`,singleDisc:`Volumen único`,releaseDate:`Lanzamiento`,developers:`Desarrolladores`,publishers:`Editores`,series:`Serie`,genres:`Géneros`,tags:`Etiquetas`,ageRating:`Clasificación por edad`,descriptors:`Descriptores de contenido`,noDescription:`No se incluyó descripción editorial en el manifiesto de este disco.`,noAgeRating:`Sin clasificación regional registrada.`,mediaGallery:`Galería multimedia`,screenshots:`Capturas`,trailers:`Tráileres`,spoilerWarning:`Spoiler`,openViewer:`Inspeccionar`,opticalLockNotice:`La reproducción desde disco óptico está pausada mientras la unidad realiza copia temporal.`,playTrailer:`Reproducir tráiler`,trailerFallback:`Póster de respaldo`,addedByMod:`Añadido por mod: {name}`,addedBySupplement:`Añadido por suplemento: {name}`,pinFavorite:`Fijar en Inicio`,unpinFavorite:`Desfijar favorito`,launchProfile:`Perfil de ejecución`,verifyIntegrity:`Verificar integridad`,ejectVolume:`Expulsar volumen`,openModPacks:`Configurar pack de mods`,close:`Cerrar ficha`},ratings:{pegi:`PEGI`,esrb:`ESRB`,cero:`CERO`,descriptors:{violence:`Violencia`,bad_language:`Lenguaje soez`,fear:`Miedo / Terror`,gambling:`Apuestas`,drugs:`Drogas`,discrimination:`Discriminación`,online:`Interacción en línea`,in_game_purchases:`Compras dentro del juego`}},capabilities:{empty:`No hay etiquetas de capacidad registradas para esta edición.`,playersSingle:`{count} jugador`,playersRange:`{min}–{max} jugadores`,groups:{players:`Jugadores y red`,video:`Vídeo y rendimiento`,audio:`Salida de audio`,input:`Entrada y preservación`},items:{single_player:`Un jugador`,local_coop:`Cooperativo local`,online_coop:`Cooperativo en línea`,lan_coop:`Cooperativo LAN`,local_multiplayer:`Multijugador local`,online_multiplayer:`Multijugador en línea`,lan_multiplayer:`Multijugador LAN`,split_or_shared_screen:`Pantalla dividida / compartida`,cross_platform_coop:`Cooperativo multiplataforma`,cross_platform_multiplayer:`Multijugador multiplataforma`,offline_playable:`100 % jugable sin conexión`,"4k_ultra_hd":`4K Ultra HD`,ultrawide:`21:9 Ultrapanorámico`,hdr10:`HDR10`,dolby_vision:`Dolby Vision`,vrr:`Frecuencia de actualización variable (VRR)`,ray_tracing:`Trazado de rayos`,"60_fps_plus":`60+ FPS`,"120_fps_plus":`120+ FPS`,unlocked_fps:`Tasa de fotogramas desbloqueada`,surround_5_1:`Sonido envolvente 5.1`,surround_7_1:`Sonido envolvente 7.1`,spatial_sound:`Audio espacial`,dolby_atmos:`Dolby Atmos`,dts_x:`DTS:X`,controller_full:`Compatibilidad total con mando`,controller_partial:`Compatibilidad parcial con mando`,keyboard_mouse:`Teclado y ratón`,dualsense_adaptive_triggers:`Gatillos adaptativos DualSense`,dualsense_haptics:`Respuesta háptica DualSense`,vibration:`Vibración del mando`,cloud_save_supported:`Compatible con SaveVault Cloud`,cross_save:`Guardado cruzado`,drm_free:`Verificado sin DRM`}},languages:{empty:`No se ha declarado matriz de idiomas en el manifiesto de este volumen.`,language:`Idioma`,interface:`Interfaz`,audio:`Voces`,subtitles:`Subtítulos`,notes:`Notas`,activeLocalePin:`Idioma activo`,supported:`Disponible`,notSupported:`No disponible`},accessibility:{empty:`No hay funciones de accesibilidad registradas para este título.`,moreInfoQr:`QR de guía de accesibilidad`,notesHeading:`Notas de accesibilidad`,groups:{gameplay:`Jugabilidad`,auditory:`Audio`,visual:`Visual`,input:`Controles`},items:{difficulty_levels:`Varios niveles de dificultad`,save_anytime:`Guardar en cualquier momento`,accessibility_on_launch:`Ajustes de accesibilidad al iniciar`,on_demand_tutorials:`Tutoriales bajo demanda`,pausable:`Pausa en juego y escenas`,multiple_volume_controls:`Controles de volumen independientes`,mono_sound:`Opción de audio mono`,stereo_sound:`Audio estéreo`,surround_sound:`Sonido envolvente`,narrated_menus:`Menús narrados`,clear_text:`Texto de alta legibilidad`,large_text:`Opción de texto grande`,large_and_clear_subtitles:`Subtítulos grandes y claros`,color_alternatives:`Alternativas para daltonismo`,camera_comfort:`Comodidad de cámara / sin sacudidas`,basic_input_remapping:`Reasignación básica de controles`,full_input_remapping:`Reasignación completa de controles`,stick_inversion:`Inversión de joysticks`,playable_without_button_holds:`Jugable sin mantener botones pulsados`,playable_without_rapid_button_presses:`Jugable sin pulsaciones rápidas`,playable_with_buttons_only:`Jugable solo con botones`,playable_with_keyboard_only:`Jugable solo con teclado`,playable_with_mouse_only:`Jugable solo con ratón`,playable_with_touch_only:`Jugable solo de forma táctil`,playable_without_motion_controls:`Jugable sin control de movimiento`,playable_without_touch_controls:`Jugable sin controles táctiles`,chat_speech_to_text_and_text_to_speech:`Voz a texto y texto a voz en chat`,adjustable_input_sensitivity:`Sensibilidad de entrada ajustable`,single_stick_gameplay:`Jugable con un solo stick`}},manage:{baseAndUpdates:`Base y parches`,dlcs:`DLCs y expansiones`,mods:`Packs de mods`,extras:`Extras de archivo`,saveHistory:`Historial de SaveVault`,versionInstalled:`Versión instalada: v{version}`,pendingSupplement:`Parche disponible: v{target} en {label}`,bfsChain:`Cadena de parches: {chain}`,appliedSupplements:`Suplementos aplicados`,noSupplements:`Aún no se han aplicado suplementos.`,noDlcs:`No hay paquetes DLC detectados para esta edición.`,noExtras:`No hay extras adjuntos (manuales, BSO, libros de arte).`,modsStorePath:`Almacén de mods: {path}`,vanillaBackupReady:`_vanilla_backup verificado con SHA-256`,modActive:`Activo`,modDisabled:`Desactivado`,enableMod:`Activar`,disableMod:`Desactivar`,uninstallMod:`Desinstalar`,restoreVanilla:`Restaurar juego original`,noModsInstalled:`No hay capas de mods desplegadas. Los archivos base están intactos.`,createSnapshot:`Crear instantánea local`,pinSnapshot:`Fijar`,unpinSnapshot:`Desfijar`,pinnedBadge:`Protegida`,snapshotWarning:`La instantánea supera 500 MB ({size}). Considera excluirla de la subida automática.`,excludeAutoSync:`Excluir de sincronización`,includeAutoSync:`Activar sincronización`,noSnapshots:`Aún no existen instantáneas locales de SaveVault.`}},mediaViewer:{close:`Cerrar visor`,previous:`Anterior`,next:`Siguiente`,play:`Reproducir`,pause:`Pausar`,mute:`Silenciar`,unmute:`Activar sonido`,subtitlesOn:`Subtítulos activados`,subtitlesOff:`Subtítulos desactivados`,opticalStagingLocked:`La reproducción directa desde disco óptico está pausada mientras hay copia temporal activa.`,codecFallbackNotice:`Decodificador de vídeo no disponible — mostrando fotograma de póster archivado.`,spoilerTitle:`Posible spoiler de la historia`,spoilerDesc:`Esta captura está marcada con protección de spoilers en el manifiesto del volumen.`,revealSpoiler:`Mostrar captura`,bgmDuckedBadge:`Música ambiental atenuada`},ingest:{titleInstall:`Instalar desde volumen de preservación`,titleSupplement:`Aplicar parche suplementario`,targetLibrary:`Biblioteca de destino`,requiredSpace:`Requerido (copia + instalación + margen)`,safetyMargin:`Margen de seguridad de 10 GiB`,freeSpace:`Espacio libre disponible`,insufficientSpace:`Espacio insuficiente en la biblioteca seleccionada. Elige otra o limpia staging.`,stagingRetainedNotice:`Los archivos verificados se conservan en .gvm-staging/ al cancelar para reanudar instalaciones multidisco.`,overallProgress:`Progreso global del volumen`,currentFileProgress:`Archivo actual y flujo SHA-256`,par2Status:`Integridad PAR2`,par2Healthy:`Correcto (redundancia ≥ 5 % verificada)`,par2Repairing:`Recuperando sectores dañados con par2cmdline-turbo...`,par2Repaired:`Sectores reparados correctamente con PAR2`,par2QueuedForSetRepair:`En cola para reparación PAR2 al final del set`,par2RepairingSet:`Reparando con las porciones PAR2 reunidas del set...`,par2ScopeSetBadge:`PAR2 entre discos del set`,par2PolicyCompactBadge:`Compacto`,par2PolicyShieldedBadge:`Blindado`,sectorSkipNotice:`Se omitieron {sectors} sector(es) óptico(s) ilegibles ({bytes}); la recuperación PAR2 restaurará los datos.`,deferredSetRepairNotice:`{count} archivo(s) en cola para reparación PAR2 unificada entre discos al terminar todos los discos del set.`,virtualChainingNotice:`Carpetas virtuales detectadas en volumes/ — encadenamiento automático sin interrupciones.`,discSwapTitle:`Inserta el siguiente disco de preservación`,discSwapManualTray:`Las unidades USB delgadas no cierran solas. Inserta el disco y cierra la bandeja manualmente.`,expectedDisc:`Esperado: Disco {disc} de {total} (Conjunto {setId})`,detectedDisc:`Detectado: {label}`,mismatchError:`¡Volumen incorrecto! Se detectó el conjunto {actualSet} disco {actualDisc}, pero se esperaba {expectedSet} disco {expectedDisc}.`,insertValidDisc:`Simular disco válido {disc}`,insertWrongDisc:`Simular disco erróneo`,startInstall:`Iniciar copia e instalación`,applyUpdateNow:`Actualizar ahora (copia SaveVault + purga de mods)`,preloadPatch:`Precargar parche en caché de biblioteca`,cancelAndRetain:`Cancelar y conservar staging`,close:`Hecho`,phases:{preflight:`Comprobación previa de biblioteca`,staging:`Copia secuencial y SHA-256`,verifying:`Verificando sumas de control`,repairing:`Reparación PAR2`,awaiting_disc:`Esperando cambio físico de disco`,chaining_virtual:`Encadenamiento virtual silencioso (volumes/)`,installing:`Ejecutando instalador silencioso`,applying_supplement:`Aplicando cadena de parches`,completed:`Completado correctamente`,canceled:`Pausado — copia verificada conservada`,failed:`Error`}},modPack:{title:`Instalador de pack de mods`,installedVersion:`Instalada: v{version}`,requiredVersion:`Requisito: {constraint}`,versionMismatchTitle:`Versión del juego incompatible`,versionMismatchDesc:`Este pack exige {constraint}, pero la edición instalada es v{installed}. Forzar su aplicación puede causar fallos.`,forceApplyLabel:`Lo entiendo — Forzar aplicación bajo mi responsabilidad`,tiers:{required:`Núcleo obligatorio`,recommended:`Recomendados`,optional:`Opcionales`},exclusiveGroup:`Grupo exclusivo: {group}`,requiresMod:`Requiere: {mod}`,saveImpact:`Afecta a la compatibilidad de partidas`,author:`Autor`,sourceUrl:`Fuente`,operations:`Operaciones declarativas`,metadataAdditions:`Adiciones al catálogo`,applySelected:`Desplegar mods seleccionados`,cancel:`Cancelar`},saveConflict:{title:`Conflicto de SaveVault detectado`,subtitle:`Las partidas locales y {remote} han divergido para {game}. Elige qué estado usar; el descartado se archivará en history/.`,localCopy:`Copia local del almacén`,cloudCopy:`Instantánea en la nube ({remote})`,timestamp:`Fecha y hora`,deviceId:`Dispositivo`,size:`Tamaño total`,fileCount:`Archivos`,useLocal:`Mantener local y jugar`,useCloud:`Descargar nube y jugar`,cancel:`Cancelar lanzamiento`,archiveNotice:`Política no destructiva: la copia descartada se guarda en history/ antes de enlazar.`},settings:{title:`Ajustes del lanzador`,sections:{libraries:`Bibliotecas y staging`,language:`Idioma y región`,audioMedia:`Audio y multimedia`,updates:`Actualizaciones y suplementos`,accessibility:`Accesibilidad del lanzador`,saves:`SaveVault y remotos`,diagnostics:`Sistema y diagnóstico`},libraries:{defaultBadge:`Predeterminada`,setDefault:`Usar por defecto`,freeSpace:`{free} libres de {total}`,stagingUsage:`Staging retenido: {size}`,clearStaging:`Limpiar staging`,safetyMargin:`Margen mínimo de seguridad: {size}`,modStore:`Almacén de mods: {path}`,volumeFoldersTitle:`Carpetas de volúmenes GVM`,volumeFoldersHint:`Añade carpetas locales, unidades USB o discos con volúmenes autocontenidos de GVM (gvm_index.json).`,scanVolumesBtn:`Añadir y escanear carpeta`,removeScanPath:`Quitar`},language:{selectorLabel:`Idioma de la interfaz`,autoSystem:`Automático (Sistema)`,currentEffective:`Idioma activo: {locale}`,rtlActive:`Diseño RTL activo (dir="rtl")`},audioMedia:{bgmVolume:`Música ambiental (bgm.ogg)`,sfxVolume:`Efectos de sonido de interfaz`,bgmSuppressed:`BGM atenuado ({reason})`,trailerAutoplay:`Reproducción automática de tráileres`,autoplayOff:`Desactivada`,autoplayMuted:`Silenciada (Recomendado)`,autoplayAudio:`Con sonido`,reducedMotionLock:`La reproducción automática se fuerza a Desactivada con Movimiento reducido.`,galleryLruCap:`Presupuesto LRU de galería no instalada`},updates:{unattended:`Aplicación desatendida de suplementos`,unattendedDesc:`Aplica discos de parches verificados sin confirmar (siempre crea copia SaveVault previa).`,appUpdates:`Actualizaciones de la aplicación`,appUpdatesDesc:`GitHub Releases (firma Minisign) — v0.1.0-phase0`,checkNow:`Buscar actualizaciones`},accessibility:{textScale:`Escala de texto de interfaz`,scaleNormal:`Predeterminada (100 %)`,scaleLarge:`Grande (114 %)`,scaleXlarge:`Muy grande (128 %)`,highContrast:`Bordes y superficies de alto contraste`,reducedMotion:`Movimiento reducido (desactiva transiciones y autoplay)`},saves:{vaultRoot:`Carpeta local de SaveVault`,sizeWarning:`Aviso de instantánea de 500 MB`,sizeWarningDesc:`Aviso no bloqueante antes de subir instantáneas grandes; exclusiones por juego en Historial.`,openRemotes:`Configurar remotos en la nube (OpenDAL)`},diagnostics:{portableMode:`Modo portátil (gvm.portable)`,portableInactive:`Rutas estándar del sistema`,portableActive:`Portátil (./data/)`,opticalDrives:`Unidades ópticas detectadas`,sidecars:`Herramientas incluidas y externas`,exportBtn:`Exportar paquete de diagnóstico (.zip)`,redactionNote:`Credenciales, tokens del llavero, claves de recuperación y rutas personales se censuran automáticamente.`,byoNotice:`Política BYO: GVM no incluye juegos, BIOS, firmware ni claves de descifrado.`}},remotes:{title:`Remotos en la nube de SaveVault`,subtitle:`Sincronización directa con Apache OpenDAL — sin clientes de escritorio de terceros.`,roles:{primary:`Principal`,mirror:`Réplica`,archive:`Archivo`},encryption:`Cifrado por remoto (E2EE)`,encryptionOffHint:`Desactivado por defecto para lectura directa en la nube.`,encryptionOnHint:`Cifrado antes de subir. Exporta tu código QR de recuperación.`,showRecoveryQr:`Mostrar QR de recuperación`,recoveryTitle:`QR de clave de recuperación ({name})`,lanOnboarding:`QR de vinculación móvil LAN`,statusConnected:`Conectado`,statusRetry:`Reintento en cola`,statusDisabled:`Pausado`,close:`Cerrar remotos`},toasts:{volumeMountedSingle:`Montado {label} ({count} títulos) — fijado en Inicio.`,volumeMountedMulti:`Montado {label} ({count} títulos) — agrupado en Biblioteca.`,volumeEjected:`Expulsado {label}.`,installCompleted:`{title} instalado correctamente.`,installCanceled:`Instalación pausada — copia verificada conservada para reanudar.`,supplementApplied:`{title} actualizado a v{version} (copia previa guardada).`,modsDeployed:`Desplegadas {count} capas de mods para {title}.`,vanillaRestored:`Archivos originales restaurados para {title} desde _vanilla_backup.`,conflictResolved:`Conflicto resuelto usando {choice}; la copia anterior se archivó.`,snapshotPinned:`Protección de instantánea actualizada para {title}.`,autoSyncToggled:`Exclusión de sincronización actualizada para {title}.`,diagnosticsExported:`Paquete de diagnóstico exportado sin datos sensibles.`,integrityVerified:`Comprobación SHA-256 y PAR2 completada sin errores.`,errorInsufficientSpace:`Espacio insuficiente en biblioteca (margen de 10 GiB requerido).`,errorOpticalLocked:`Unidad óptica bloqueada durante copia temporal activa.`},devtools:{title:`DevTools Sandbox Fase 0`,closeHint:`F9 o L1+R1+Select`,tabs:{scenarios:`Escenarios`,tokens:`Tokens y aspecto`,inspector:`Audio y entrada`},scenarios:{hardwareTitle:`Hardware y volúmenes simulados`,mountFourPlus:`Montar recopilación BD-R XL (5 títulos / colapso 4+)`,mountVirtualSet:`Montar conjunto virtual volumes/ de 4 discos`,mountRetailPs3:`Montar disco PS3 original`,mountSupplement:`Montar CD de parche suplementario`,mountModPack:`Montar DVD de pack de mods`,statesTitle:`Casos límite y estados`,openConflict:`Abrir modal de conflicto SaveVault`,toggleOpticalLock:`Alternar bloqueo de unidad óptica`,toggleRtlArabic:`Cambiar idioma en vivo a árabe (RTL)`,resetSandbox:`Restablecer datos de prueba`,ingestSectorSkip:`Ingesta: Salto de sectores ópticos (PAR2 Set)`,ingestQueuedSetRepair:`Ingesta: Reparación de set en cola (Cambio Disco 1/2)`,ingestRepairingSet:`Ingesta: Reparación PAR2 unificada del set`,copyDeepLink:`Copiar enlace directo (Deep-Link)`,showPreviewBadge:`Mostrar badge de preview`},tokens:{aspectFrame:`Simulación de relación de aspecto`,aspectAuto:`Ventana nativa`,accentColor:`Color de acento`,bgBaseColor:`Fondo base`,focusRingColor:`Anillo de foco`,exportJson:`Exportar design/tokens.json`,exported:`tokens.json descargado / copiado`},inspector:{bgmActive:`Pista BGM activa`,bgmVolume:`Niveles BGM / SFX`,suppressed:`BGM atenuado`,lastIntent:`Última intención de navegación`,activeGlyph:`Familia de iconos activa`}}},go={app:{title:`Game Vault Mission`,shortName:`GVM`,mockBadge:`SANDBOX`},common:{yes:`Oui`,no:`Non`,on:`Activé`,off:`Désactivé`,none:`Aucun`,unknown:`Inconnu`,loading:`Chargement`,close:`Fermer`,confirm:`Confirmer`,cancel:`Annuler`,optional:`Optionnel`,recommended:`Recommandé`},nav:{home:`Accueil`,library:`Bibliothèque`,settings:`Paramètres`,eject:`Éjecter`,mountedCount:`{count} montés`,syncWarning:`Conflit de sauvegarde`,syncOffline:`Mode hors ligne`,syncReady:`SaveVault synchronisé`,devtools:`DevTools`,hints:{navigate:`Naviguer`,select:`Sélectionner`,back:`Retour`,gameSheet:`Fiche du jeu`,options:`Options`,tabs:`Changer d'onglet`,mute:`Muet`,subtitles:`Sous-titres`,devtools:`DevTools`},mediaBluray:`Blu-ray`,mediaDvd:`DVD`,mediaCd:`CD`,mediaStorage:`Stockage externe`},home:{libraryTileTitle:`Bibliothèque de jeux`,libraryTileSubtitle:`{total} titres · {installed} installés · {archived} archivés`,recentLabel:`Récents et installés`,pinnedBadge:`Épinglé`,mountedBadge:`Volume monté`,compilationBadge:`Compilation · {count} titres`,compilationSummary:`{volume} monté avec {count} titres préservés disponibles dans la Bibliothèque.`,openInLibrary:`Ouvrir le volume dans la Bibliothèque`,playNow:`Jouer`,installNow:`Installer depuis le volume`,resumeInstall:`Reprendre l'installation préparée`,applyUpdate:`Mettre à jour vers v{version}`,launchDisc:`Lancer le disque`,viewArchive:`Voir la fiche d'archive`,resolveConflict:`Résoudre le conflit de sauvegarde`,playtimeLabel:`Temps de jeu`,lastPlayedLabel:`Dernière session`,neverPlayed:`Jamais joué`,hoursShort:`{hours} h {minutes} min`,minutesShort:`{minutes} min`,exploreSheetHint:`Appuyez sur Bas pour la fiche et les médias`,allGamesLabel:`Tous les jeux`,moreShort:`autres`,backToVideo:`Vidéo`},library:{title:`Bibliothèque de préservation`,searchPlaceholder:`Rechercher titres, codes ou studios...`,allPlatforms:`Toutes les plateformes`,allStatuses:`Tous les statuts`,statusInstalled:`Installé`,statusMounted:`Monté`,statusArchived:`En archive`,favoritesOnly:`Épinglés uniquement`,volumeFilter:`Volume : {label}`,clearVolumeFilter:`Effacer le filtre de volume`,sortRecent:`Joués récemment`,sortTitle:`Titre (A–Z)`,sortPlaytime:`Plus joués`,sortPlatform:`Plateforme`,inArchiveBadge:`En archive`,requiredDisc:`Disque : {label}`,resultsCount:`{count} titres`,emptyTitle:`Aucun titre correspondant`,emptyDesc:`Modifiez votre recherche ou vos filtres pour afficher les éditions archivées et installées.`,viewAll:`Tous`,viewPinned:`Épinglés`,infoBtn:`Info`,closeInspector:`Fermer`,sheetBtn:`Fiche`,ejectBtn:`Éjecter`,platformLabel:`Plateforme`,storageLabel:`Stockage`,preservationLabel:`Préservation`,saveVaultLabel:`SaveVault`,saveSynced:`Synchronisé`,saveConflict:`Conflit`,verifiedLabel:`Vérifié`},platforms:{"pc-windows":`PC (Windows)`,"pc-linux":`PC (Linux)`,"sony-ps1":`PlayStation`,"sony-ps2":`PlayStation 2`,"sony-ps3":`PlayStation 3`,"sony-psp":`PSP`,"ms-xbox":`Xbox`,"ms-xbox360":`Xbox 360`,"nintendo-gc":`GameCube`,"nintendo-wii":`Wii`},gameSheet:{tabs:{details:`Détails`,capabilities:`Capacités`,languages:`Langues`,accessibility:`Accessibilité`,manage:`Gérer le contenu`},common:{availableOn:`Disponible sur`,installSize:`Taille estimée`,editionCode:`ID d'édition`,discCount:`{count} disques`,singleDisc:`Volume unique`,releaseDate:`Date de sortie`,developers:`Développeurs`,publishers:`Éditeurs`,series:`Série`,genres:`Genres`,tags:`Mots-clés`,ageRating:`Classification par âge`,descriptors:`Descripteurs de contenu`,noDescription:`Aucune description éditoriale incluse dans le manifeste de ce disque.`,noAgeRating:`Aucune classification régionale enregistrée.`,mediaGallery:`Galerie média`,screenshots:`Captures d'écran`,trailers:`Bandes-annonces`,spoilerWarning:`Spoiler`,openViewer:`Examiner`,opticalLockNotice:`Lecture directe sur disque optique suspendue pendant la copie temporaire.`,playTrailer:`Lire la bande-annonce`,trailerFallback:`Affiche de secours`,addedByMod:`Ajouté par mod : {name}`,addedBySupplement:`Ajouté par supplément : {name}`,pinFavorite:`Épingler à l'accueil`,unpinFavorite:`Désépingler`,launchProfile:`Profil de lancement`,verifyIntegrity:`Vérifier l'intégrité`,ejectVolume:`Éjecter le volume`,openModPacks:`Configurer le pack de mods`,close:`Fermer la fiche`},ratings:{pegi:`PEGI`,esrb:`ESRB`,cero:`CERO`,descriptors:{violence:`Violence`,bad_language:`Langage grossier`,fear:`Peur / Horreur`,gambling:`Jeux d'argent`,drugs:`Drogues`,discrimination:`Discrimination`,online:`Interactions en ligne`,in_game_purchases:`Achats intégrés`}},capabilities:{empty:`Aucune capacité matérielle ou de jeu enregistrée pour cette édition.`,playersSingle:`{count} joueur`,playersRange:`{min}–{max} joueurs`,groups:{players:`Joueurs et réseau`,video:`Vidéo et performance`,audio:`Sortie audio`,input:`Contrôles et préservation`},items:{single_player:`Solo`,local_coop:`Coopération locale`,online_coop:`Coopération en ligne`,lan_coop:`Coopération LAN`,local_multiplayer:`Multijoueur local`,online_multiplayer:`Multijoueur en ligne`,lan_multiplayer:`Multijoueur LAN`,split_or_shared_screen:`Écran scindé / partagé`,cross_platform_coop:`Coopération multiplateforme`,cross_platform_multiplayer:`Multijoueur multiplateforme`,offline_playable:`100 % jouable hors ligne`,"4k_ultra_hd":`4K Ultra HD`,ultrawide:`21:9 Ultra-large`,hdr10:`HDR10`,dolby_vision:`Dolby Vision`,vrr:`Taux de rafraîchissement variable (VRR)`,ray_tracing:`Ray Tracing`,"60_fps_plus":`60+ FPS`,"120_fps_plus":`120+ FPS`,unlocked_fps:`Fréquence d'images débloquée`,surround_5_1:`Surround 5.1`,surround_7_1:`Surround 7.1`,spatial_sound:`Audio spatial`,dolby_atmos:`Dolby Atmos`,dts_x:`DTS:X`,controller_full:`Prise en charge complète de la manette`,controller_partial:`Prise en charge partielle de la manette`,keyboard_mouse:`Clavier et souris`,dualsense_adaptive_triggers:`Gâchettes adaptatives DualSense`,dualsense_haptics:`Retour haptique DualSense`,vibration:`Vibrations de la manette`,cloud_save_supported:`Compatible SaveVault Cloud`,cross_save:`Sauvegarde croisée`,drm_free:`Vérifié sans DRM`}},languages:{empty:`Aucune matrice linguistique déclarée dans le manifeste de ce volume.`,language:`Langue`,interface:`Interface`,audio:`Audio`,subtitles:`Sous-titres`,notes:`Notes`,activeLocalePin:`Langue active`,supported:`Disponible`,notSupported:`Indisponible`},accessibility:{empty:`Aucune option d'accessibilité enregistrée pour ce titre.`,moreInfoQr:`QR du guide d'accessibilité`,notesHeading:`Notes d'accessibilité`,groups:{gameplay:`Jouabilité`,auditory:`Audio`,visual:`Visuel`,input:`Contrôles`},items:{difficulty_levels:`Niveaux de difficulté multiples`,save_anytime:`Sauvegarde à tout moment`,accessibility_on_launch:`Paramètres d'accessibilité au lancement`,on_demand_tutorials:`Tutoriels à la demande`,pausable:`Pause en jeu et cinématiques`,multiple_volume_controls:`Contrôles de volume séparés`,mono_sound:`Option audio mono`,stereo_sound:`Audio stéréo`,surround_sound:`Son surround`,narrated_menus:`Menus narrés`,clear_text:`Lisibilité de texte optimisée`,large_text:`Option texte agrandi`,large_and_clear_subtitles:`Sous-titres grands et lisibles`,color_alternatives:`Alternatives daltonisme`,camera_comfort:`Confort caméra / tremblements réduits`,basic_input_remapping:`Réattribution basique des touches`,full_input_remapping:`Réattribution complète des touches`,stick_inversion:`Inversion des sticks`,playable_without_button_holds:`Jouable sans maintien prolongé`,playable_without_rapid_button_presses:`Jouable sans appuis rapides`,playable_with_buttons_only:`Jouable uniquement aux boutons`,playable_with_keyboard_only:`Jouable uniquement au clavier`,playable_with_mouse_only:`Jouable uniquement à la souris`,playable_with_touch_only:`Jouable uniquement en tactile`,playable_without_motion_controls:`Jouable sans détection de mouvement`,playable_without_touch_controls:`Jouable sans contrôles tactiles`,chat_speech_to_text_and_text_to_speech:`Synthèse et reconnaissance vocale du chat`,adjustable_input_sensitivity:`Sensibilité des entrées réglable`,single_stick_gameplay:`Jouable à un seul stick`}},manage:{baseAndUpdates:`Base et correctifs`,dlcs:`DLC et extensions`,mods:`Packs de mods`,extras:`Extras d'archive`,saveHistory:`Historique SaveVault`,versionInstalled:`Version installée : v{version}`,pendingSupplement:`Mise à jour disponible : v{target} via {label}`,bfsChain:`Chaîne de mise à jour : {chain}`,appliedSupplements:`Suppléments appliqués`,noSupplements:`Aucun supplément appliqué.`,noDlcs:`Aucun DLC détecté pour cette édition.`,noExtras:`Aucun extra archivé (manuels, OST, artbooks).`,modsStorePath:`Dépôt de mods : {path}`,vanillaBackupReady:`_vanilla_backup vérifié par SHA-256`,modActive:`Actif`,modDisabled:`Désactivé`,enableMod:`Activer`,disableMod:`Désactiver`,uninstallMod:`Désinstaller`,restoreVanilla:`Restaurer le jeu d'origine`,noModsInstalled:`Aucune couche de mod déployée. Les fichiers de base sont intacts.`,createSnapshot:`Créer un instantané local`,pinSnapshot:`Épingler`,unpinSnapshot:`Désépingler`,pinnedBadge:`Protégé`,snapshotWarning:`L'instantané dépasse 500 Mo ({size}). Excluez-le de l'envoi automatique si besoin.`,excludeAutoSync:`Exclure de la synchro auto`,includeAutoSync:`Activer la synchro auto`,noSnapshots:`Aucun instantané local SaveVault créé.`}},mediaViewer:{close:`Fermer la visionneuse`,previous:`Précédent`,next:`Suivant`,play:`Lecture`,pause:`Pause`,mute:`Couper le son`,unmute:`Rétablir le son`,subtitlesOn:`Sous-titres activés`,subtitlesOff:`Sous-titres désactivés`,opticalStagingLocked:`Lecture directe sur lecteur optique bloquée pendant la copie temporaire.`,codecFallbackNotice:`Décodeur vidéo matériel indisponible — affichage de l'affiche archivée.`,spoilerTitle:`Divulgâcheur potentiel`,spoilerDesc:`Cette capture est marquée comme sensible dans le manifeste du volume.`,revealSpoiler:`Afficher la capture`,bgmDuckedBadge:`Musique ambiante atténuée`},ingest:{titleInstall:`Installer depuis un volume de préservation`,titleSupplement:`Appliquer un correctif supplémentaire`,targetLibrary:`Bibliothèque cible`,requiredSpace:`Requis (copie + installation + marge)`,safetyMargin:`Marge de sécurité de 10 Gio`,freeSpace:`Espace libre disponible`,insufficientSpace:`Espace insuffisant sur cette bibliothèque. Choisissez-en une autre ou videz le staging.`,stagingRetainedNotice:`Les fichiers vérifiés restent dans .gvm-staging/ en cas d'annulation pour reprendre sans relire les disques.`,overallProgress:`Progression globale du volume`,currentFileProgress:`Fichier en cours et flux SHA-256`,par2Status:`Intégrité PAR2`,par2Healthy:`Sain (redondance ≥ 5 % vérifiée)`,par2Repairing:`Réparation des secteurs via par2cmdline-turbo...`,par2Repaired:`Secteurs réparés avec succès via PAR2`,par2QueuedForSetRepair:`En attente de réparation PAR2 en fin de coffret`,par2RepairingSet:`Réparation via les tranches PAR2 regroupées du coffret...`,par2ScopeSetBadge:`PAR2 multi-disques (coffret)`,par2PolicyCompactBadge:`Compact`,par2PolicyShieldedBadge:`Blindé`,sectorSkipNotice:`{sectors} secteur(s) optique(s) illisible(s) ignoré(s) ({bytes}) ; la récupération PAR2 restaurera les données.`,deferredSetRepairNotice:`{count} fichier(s) en attente d'une réparation PAR2 unifiée une fois tous les disques du coffret copiés.`,virtualChainingNotice:`Dossiers virtuels détectés dans volumes/ — enchaînement automatique sans interruption.`,discSwapTitle:`Insérer le disque de préservation suivant`,discSwapManualTray:`Les lecteurs USB fins ne se referment pas seuls. Insérez le disque et fermez le tiroir.`,expectedDisc:`Attendu : Disque {disc} sur {total} (Lot {setId})`,detectedDisc:`Détecté : {label}`,mismatchError:`Volume incompatible ! Lot {actualSet} disque {actualDisc} détecté au lieu de {expectedSet} disque {expectedDisc}.`,insertValidDisc:`Simuler disque valide {disc}`,insertWrongDisc:`Simuler mauvais disque`,startInstall:`Démarrer la copie et l'installation`,applyUpdateNow:`Mettre à jour (Instantané SaveVault + purge des mods)`,preloadPatch:`Précacher le correctif dans la bibliothèque`,cancelAndRetain:`Annuler et garder le staging`,close:`Terminé`,phases:{preflight:`Vérification préalable`,staging:`Copie séquentielle et SHA-256`,verifying:`Vérification des sommes`,repairing:`Réparation PAR2`,awaiting_disc:`En attente du changement de disque`,chaining_virtual:`Enchaînement virtuel silencieux (volumes/)`,installing:`Installation silencieuse en cours`,applying_supplement:`Application de la chaîne de correctifs`,completed:`Terminé avec succès`,canceled:`En pause — fichiers vérifiés conservés`,failed:`Échec`}},modPack:{title:`Installateur de pack de mods`,installedVersion:`Installée : v{version}`,requiredVersion:`Contrainte : {constraint}`,versionMismatchTitle:`Version du jeu incompatible`,versionMismatchDesc:`Ce pack cible {constraint}, alors que l'édition installée est v{installed}. Forcer l'installation comporte un risque.`,forceApplyLabel:`Je comprends — Forcer l'application à mes risques`,tiers:{required:`Noyau requis`,recommended:`Recommandés`,optional:`Optionnels`},exclusiveGroup:`Groupe exclusif : {group}`,requiresMod:`Requiert : {mod}`,saveImpact:`Modifie la compatibilité des sauvegardes`,author:`Auteur`,sourceUrl:`Source`,operations:`Opérations déclaratives`,metadataAdditions:`Ajouts au catalogue`,applySelected:`Déployer les mods sélectionnés`,cancel:`Annuler`},saveConflict:{title:`Conflit SaveVault détecté`,subtitle:`Les sauvegardes locales et {remote} ont divergé pour {game}. Choisissez la copie à lancer ; l'autre sera archivée dans history/.`,localCopy:`Copie locale du coffre`,cloudCopy:`Instantané cloud ({remote})`,timestamp:`Horodatage`,deviceId:`Appareil`,size:`Taille totale`,fileCount:`Fichiers`,useLocal:`Garder locale et lancer`,useCloud:`Télécharger cloud et lancer`,cancel:`Annuler le lancement`,archiveNotice:`Politique non destructive : la version écartée est archivée dans history/.`},settings:{title:`Paramètres du lanceur`,sections:{libraries:`Bibliothèques et staging`,language:`Langue et région`,audioMedia:`Audio et médias`,updates:`Mises à jour et suppléments`,accessibility:`Accessibilité du lanceur`,saves:`SaveVault et distants`,diagnostics:`Système et diagnostics`},libraries:{defaultBadge:`Par défaut`,setDefault:`Définir par défaut`,freeSpace:`{free} libres sur {total}`,stagingUsage:`Staging conservé : {size}`,clearStaging:`Vider le staging`,safetyMargin:`Marge de sécurité minimale : {size}`,modStore:`Dépôt de mods : {path}`,volumeFoldersTitle:`Dossiers de volumes GVM`,volumeFoldersHint:`Ajoutez des dossiers locaux, clés USB ou disques contenant des volumes GVM autonomes (gvm_index.json).`,scanVolumesBtn:`Ajouter et analyser un dossier`,removeScanPath:`Retirer`},language:{selectorLabel:`Langue de l'interface`,autoSystem:`Auto (Langue du système)`,currentEffective:`Langue active : {locale}`,rtlActive:`Disposition RTL active (dir="rtl")`},audioMedia:{bgmVolume:`Musique ambiante (bgm.ogg)`,sfxVolume:`Effets sonores de l'interface`,bgmSuppressed:`BGM atténué ({reason})`,trailerAutoplay:`Lecture auto des bandes-annonces`,autoplayOff:`Désactivée`,autoplayMuted:`Muette (Recommandé)`,autoplayAudio:`Avec son`,reducedMotionLock:`La lecture auto reste désactivée sous Mouvement réduit.`,galleryLruCap:`Quota LRU de galerie non installée`},updates:{unattended:`Application silencieuse des suppléments`,unattendedDesc:`Applique les disques de correctifs vérifiés sans confirmation (crée toujours un instantané SaveVault).`,appUpdates:`Mises à jour de l'application`,appUpdatesDesc:`GitHub Releases (vérification Minisign) — v0.1.0-phase0`,checkNow:`Rechercher des mises à jour`},accessibility:{textScale:`Échelle du texte`,scaleNormal:`Par défaut (100 %)`,scaleLarge:`Grand (114 %)`,scaleXlarge:`Très grand (128 %)`,highContrast:`Bordures et surfaces à contraste élevé`,reducedMotion:`Mouvement réduit (désactive transitions et lecture auto)`},saves:{vaultRoot:`Dossier local SaveVault`,sizeWarning:`Alerte instantané 500 Mo`,sizeWarningDesc:`Avertissement non bloquant avant l'envoi de gros instantanés ; exclusions par jeu dans l'Historique.`,openRemotes:`Configurer les distants cloud (OpenDAL)`},diagnostics:{portableMode:`Mode portable (gvm.portable)`,portableInactive:`Chemins système standard`,portableActive:`Portable (./data/)`,opticalDrives:`Lecteurs optiques détectés`,sidecars:`Outils intégrés et externes`,exportBtn:`Exporter le diagnostic (.zip)`,redactionNote:`Identifiants cloud, jetons du trousseau, clés de récupération et chemins personnels sont masqués.`,byoNotice:`Politique BYO : GVM n'inclut aucun jeu, BIOS, firmware ou clé de déchiffrement.`}},remotes:{title:`Distants cloud SaveVault`,subtitle:`Synchronisation directe Apache OpenDAL — aucun client tiers requis.`,roles:{primary:`Principal`,mirror:`Miroir`,archive:`Archive`},encryption:`Chiffrement client par distant (E2EE)`,encryptionOffHint:`Désactivé par défaut pour la lisibilité cloud.`,encryptionOnHint:`Chiffré avant envoi. Exportez votre QR de récupération.`,showRecoveryQr:`Afficher QR de récupération`,recoveryTitle:`QR de clé de récupération ({name})`,lanOnboarding:`QR d'appairage mobile LAN`,statusConnected:`Connecté`,statusRetry:`Nouvel essai en file`,statusDisabled:`En pause`,close:`Fermer`},toasts:{volumeMountedSingle:`{label} monté ({count} titres) — épinglé à l'accueil.`,volumeMountedMulti:`{label} monté ({count} titres) — regroupé en carte Bibliothèque.`,volumeEjected:`{label} éjecté.`,installCompleted:`{title} installé proprement.`,installCanceled:`Installation en pause — fichiers vérifiés conservés.`,supplementApplied:`{title} mis à jour vers v{version} (instantané sauvegardé).`,modsDeployed:`{count} couches de mods déployées pour {title}.`,vanillaRestored:`Fichiers d'origine restaurés pour {title} via _vanilla_backup.`,conflictResolved:`Conflit résolu avec {choice} ; version précédente archivée.`,snapshotPinned:`Protection d'instantané mise à jour pour {title}.`,autoSyncToggled:`Exclusion de synchro mise à jour pour {title}.`,diagnosticsExported:`Diagnostic exporté sans données confidentielles.`,integrityVerified:`Vérification SHA-256 et PAR2 réussie.`,errorInsufficientSpace:`Espace insuffisant (marge de sécurité de 10 Gio requise).`,errorOpticalLocked:`Lecteur optique verrouillé pendant une copie active.`},devtools:{title:`DevTools Sandbox Phase 0`,closeHint:`F9 ou L1+R1+Select`,tabs:{scenarios:`Scénarios`,tokens:`Tokens et aspect`,inspector:`Audio et entrées`},scenarios:{hardwareTitle:`Matériel et volumes simulés`,mountFourPlus:`Monter compilation BD-R XL (5 titres / repli 4+)`,mountVirtualSet:`Monter lot virtuel volumes/ 4 disques`,mountRetailPs3:`Monter disque PS3 original`,mountSupplement:`Monter CD de correctif`,mountModPack:`Monter DVD pack de mods`,statesTitle:`Cas limites et états`,openConflict:`Ouvrir le conflit SaveVault`,toggleOpticalLock:`Basculer le verrouillage optique`,toggleRtlArabic:`Passer en arabe (RTL)`,resetSandbox:`Réinitialiser les données`,ingestSectorSkip:`Import : Saut de secteurs optiques (PAR2 coffret)`,ingestQueuedSetRepair:`Import : Réparation de coffret en attente (Disque 1/2)`,ingestRepairingSet:`Import : Réparation PAR2 unifiée du coffret`,copyDeepLink:`Copier le lien direct (Deep-Link)`,showPreviewBadge:`Afficher le badge d'aperçu`},tokens:{aspectFrame:`Simulation de ratio d'écran`,aspectAuto:`Fenêtre native`,accentColor:`Couleur d'accent`,bgBaseColor:`Fond principal`,focusRingColor:`Anneau de focus`,exportJson:`Exporter design/tokens.json`,exported:`tokens.json téléchargé / copié`},inspector:{bgmActive:`Piste BGM active`,bgmVolume:`Niveaux BGM / SFX`,suppressed:`BGM atténué`,lastIntent:`Dernière intention`,activeGlyph:`Famille de glyphes`}}},_o={app:{title:`Game Vault Mission`,shortName:`GVM`,mockBadge:`SANDBOX`},common:{yes:`Ja`,no:`Nein`,on:`Ein`,off:`Aus`,none:`Keine`,unknown:`Unbekannt`,loading:`Lädt`,close:`Schließen`,confirm:`Bestätigen`,cancel:`Abbrechen`,optional:`Optional`,recommended:`Empfohlen`},nav:{home:`Start`,library:`Bibliothek`,settings:`Einstellungen`,eject:`Auswerfen`,mountedCount:`{count} eingehängt`,syncWarning:`Speicherkonflikt prüfen`,syncOffline:`Offline-Modus`,syncReady:`SaveVault aktuell`,devtools:`DevTools`,hints:{navigate:`Navigieren`,select:`Auswählen`,back:`Zurück`,gameSheet:`Spieldatenblatt`,options:`Optionen`,tabs:`Tab wechseln`,mute:`Stummschalten`,subtitles:`Untertitel`,devtools:`DevTools`},mediaBluray:`Blu-ray`,mediaDvd:`DVD`,mediaCd:`CD`,mediaStorage:`Externer Speicher`},home:{libraryTileTitle:`Spielebibliothek`,libraryTileSubtitle:`{total} Titel · {installed} installiert · {archived} archiviert`,recentLabel:`Zuletzt gespielt & installiert`,pinnedBadge:`Angeheftet`,mountedBadge:`Eingehängtes Medium`,compilationBadge:`Sammlung · {count} Titel`,compilationSummary:`{volume} mit {count} archivierten Titeln in der Bibliothek bereit.`,openInLibrary:`Volume in Bibliothek öffnen`,playNow:`Spielen`,installNow:`Von Medium installieren`,resumeInstall:`Vorbereitete Installation fortsetzen`,applyUpdate:`Auf v{version} aktualisieren`,launchDisc:`Disc starten`,viewArchive:`Archivdetails ansehen`,resolveConflict:`Speicherkonflikt lösen`,playtimeLabel:`Spielzeit`,lastPlayedLabel:`Zuletzt gespielt`,neverPlayed:`Nie gespielt`,hoursShort:`{hours} Std. {minutes} Min.`,minutesShort:`{minutes} Min.`,exploreSheetHint:`Nach unten für Datenblatt & Galerie`,allGamesLabel:`Alle Spiele`,moreShort:`mehr`,backToVideo:`Video`},library:{title:`Archivbibliothek`,searchPlaceholder:`Titel, Codes oder Entwickler suchen...`,allPlatforms:`Alle Plattformen`,allStatuses:`Alle Status`,statusInstalled:`Installiert`,statusMounted:`Eingehängt`,statusArchived:`Im Archiv`,favoritesOnly:`Nur angeheftete`,volumeFilter:`Volume: {label}`,clearVolumeFilter:`Volume-Filter löschen`,sortRecent:`Zuletzt gespielt`,sortTitle:`Titel (A–Z)`,sortPlaytime:`Meistgespielt`,sortPlatform:`Plattform`,inArchiveBadge:`Im Archiv`,requiredDisc:`Disc: {label}`,resultsCount:`{count} Titel`,emptyTitle:`Keine passenden Titel`,emptyDesc:`Passe Suche oder Statusfilter an, um archivierte und installierte Editionen anzuzeigen.`,viewAll:`Alle`,viewPinned:`Angeheftet`,infoBtn:`Info`,closeInspector:`Schließen`,sheetBtn:`Details`,ejectBtn:`Auswerfen`,platformLabel:`Plattform`,storageLabel:`Speicher`,preservationLabel:`Archivierung`,saveVaultLabel:`SaveVault`,saveSynced:`Synchronisiert`,saveConflict:`Konflikt`,verifiedLabel:`Verifiziert`},platforms:{"pc-windows":`PC (Windows)`,"pc-linux":`PC (Linux)`,"sony-ps1":`PlayStation`,"sony-ps2":`PlayStation 2`,"sony-ps3":`PlayStation 3`,"sony-psp":`PSP`,"ms-xbox":`Xbox`,"ms-xbox360":`Xbox 360`,"nintendo-gc":`GameCube`,"nintendo-wii":`Wii`},gameSheet:{tabs:{details:`Details`,capabilities:`Funktionen`,languages:`Sprachen`,accessibility:`Barrierefreiheit`,manage:`Inhalte verwalten`},common:{availableOn:`Verfügbar auf`,installSize:`Geschätzte Größe`,editionCode:`Editions-ID`,discCount:`{count} Discs`,singleDisc:`Einzelmedium`,releaseDate:`Veröffentlichung`,developers:`Entwickler`,publishers:`Publisher`,series:`Reihe`,genres:`Genres`,tags:`Schlagwörter`,ageRating:`Altersfreigabe`,descriptors:`Inhaltsdeskriptoren`,noDescription:`Im Manifest dieses Mediums ist keine redaktionelle Beschreibung hinterlegt.`,noAgeRating:`Keine regionale Altersfreigabe erfasst.`,mediaGallery:`Mediengalerie`,screenshots:`Screenshots`,trailers:`Trailer`,spoilerWarning:`Spoiler`,openViewer:`Ansehen`,opticalLockNotice:`Direkte optische Trailer-Wiedergabe pausiert während laufendem Staging.`,playTrailer:`Trailer abspielen`,trailerFallback:`Poster-Fallback`,addedByMod:`Durch Mod ergänzt: {name}`,addedBySupplement:`Durch Supplement ergänzt: {name}`,pinFavorite:`An Start anheften`,unpinFavorite:`Lösen`,launchProfile:`Startprofil`,verifyIntegrity:`Integrität prüfen`,ejectVolume:`Volume auswerfen`,openModPacks:`Mod-Paket konfigurieren`,close:`Blatt schließen`},ratings:{pegi:`PEGI`,esrb:`ESRB`,cero:`CERO`,descriptors:{violence:`Gewalt`,bad_language:`Vulgäre Sprache`,fear:`Angst / Horror`,gambling:`Glücksspiel`,drugs:`Drogen`,discrimination:`Diskriminierung`,online:`Online-Interaktion`,in_game_purchases:`Käufe im Spiel`}},capabilities:{empty:`Für diese Edition sind keine Funktionsmerkmale hinterlegt.`,playersSingle:`{count} Spieler`,playersRange:`{min}–{max} Spieler`,groups:{players:`Spieler & Netzwerk`,video:`Video & Leistung`,audio:`Audioausgabe`,input:`Steuerung & Archivierung`},items:{single_player:`Einzelspieler`,local_coop:`Lokaler Koop`,online_coop:`Online-Koop`,lan_coop:`LAN-Koop`,local_multiplayer:`Lokaler Mehrspieler`,online_multiplayer:`Online-Mehrspieler`,lan_multiplayer:`LAN-Mehrspieler`,split_or_shared_screen:`Geteilter Bildschirm`,cross_platform_coop:`Plattformübergreifender Koop`,cross_platform_multiplayer:`Plattformübergreifender Mehrspieler`,offline_playable:`100 % offline spielbar`,"4k_ultra_hd":`4K Ultra HD`,ultrawide:`21:9 Ultrabreitbild`,hdr10:`HDR10`,dolby_vision:`Dolby Vision`,vrr:`Variable Bildwiederholrate (VRR)`,ray_tracing:`Raytracing`,"60_fps_plus":`60+ FPS`,"120_fps_plus":`120+ FPS`,unlocked_fps:`Unbegrenzte Bildrate`,surround_5_1:`5.1-Surround-Sound`,surround_7_1:`7.1-Surround-Sound`,spatial_sound:`Raumklang`,dolby_atmos:`Dolby Atmos`,dts_x:`DTS:X`,controller_full:`Volle Controller-Unterstützung`,controller_partial:`Teilweise Controller-Unterstützung`,keyboard_mouse:`Tastatur & Maus`,dualsense_adaptive_triggers:`DualSense Adaptive Trigger`,dualsense_haptics:`DualSense Haptisches Feedback`,vibration:`Controller-Vibration`,cloud_save_supported:`SaveVault Cloud unterstützt`,cross_save:`Cross-Save-kompatibel`,drm_free:`DRM-frei verifiziert`}},languages:{empty:`Keine Sprachmatrix im Manifest dieses Mediums angegeben.`,language:`Sprache`,interface:`Oberfläche`,audio:`Sprachausgabe`,subtitles:`Untertitel`,notes:`Hinweise`,activeLocalePin:`Aktive Sprache`,supported:`Verfügbar`,notSupported:`Nicht verfügbar`},accessibility:{empty:`Für diesen Titel sind keine Barrierefreiheitsmerkmale hinterlegt.`,moreInfoQr:`Barrierefreiheit-QR-Code`,notesHeading:`Hinweise zur Barrierefreiheit`,groups:{gameplay:`Gameplay`,auditory:`Audio`,visual:`Visuell`,input:`Eingabe`},items:{difficulty_levels:`Mehrere Schwierigkeitsgrade`,save_anytime:`Jederzeit speichern`,accessibility_on_launch:`Barrierefreiheit beim Start`,on_demand_tutorials:`Tutorials auf Abruf`,pausable:`Spiel & Zwischensequenzen pausierbar`,multiple_volume_controls:`Getrennte Lautstärkeregler`,mono_sound:`Mono-Audio-Option`,stereo_sound:`Stereo-Audio`,surround_sound:`Surround-Sound`,narrated_menus:`Vorgelesene Menüs`,clear_text:`Klar lesbarer Text`,large_text:`Große Schriftoption`,large_and_clear_subtitles:`Große & klare Untertitel`,color_alternatives:`Farbenblind-Alternativen`,camera_comfort:`Kamerakomfort / reduziertes Wackeln`,basic_input_remapping:`Basis-Tastenbelegung`,full_input_remapping:`Freie Tastenbelegung`,stick_inversion:`Stick-Invertierung`,playable_without_button_holds:`Ohne Halten von Tasten spielbar`,playable_without_rapid_button_presses:`Ohne schnelles Tippen spielbar`,playable_with_buttons_only:`Nur mit Tasten spielbar`,playable_with_keyboard_only:`Nur mit Tastatur spielbar`,playable_with_mouse_only:`Nur mit Maus spielbar`,playable_with_touch_only:`Nur per Touch spielbar`,playable_without_motion_controls:`Ohne Bewegungssteuerung spielbar`,playable_without_touch_controls:`Ohne Touch-Steuerung spielbar`,chat_speech_to_text_and_text_to_speech:`Sprache-zu-Text & Text-zu-Sprache im Chat`,adjustable_input_sensitivity:`Anpassbare Eingabeempfindlichkeit`,single_stick_gameplay:`Mit einem Stick spielbar`}},manage:{baseAndUpdates:`Basis & Patches`,dlcs:`DLCs & Erweiterungen`,mods:`Mod-Pakete`,extras:`Archiv-Extras`,saveHistory:`SaveVault-Verlauf`,versionInstalled:`Installierte Version: v{version}`,pendingSupplement:`Update verfügbar: v{target} über {label}`,bfsChain:`Update-Kette: {chain}`,appliedSupplements:`Angewendete Supplements`,noSupplements:`Noch keine Supplements angewendet.`,noDlcs:`Keine DLC-Pakete für diese Edition erkannt.`,noExtras:`Keine Archiv-Extras (Handbücher, Soundtracks, Artbooks).`,modsStorePath:`Mod-Speicher: {path}`,vanillaBackupReady:`_vanilla_backup per SHA-256 verifiziert`,modActive:`Aktiv`,modDisabled:`Deaktiviert`,enableMod:`Aktivieren`,disableMod:`Deaktivieren`,uninstallMod:`Deinstallieren`,restoreVanilla:`Originalzustand wiederherstellen`,noModsInstalled:`Keine Mod-Ebenen aktiv. Basisdateien sind unverändert.`,createSnapshot:`Lokalen Snapshot erstellen`,pinSnapshot:`Anheften`,unpinSnapshot:`Lösen`,pinnedBadge:`Geschützt`,snapshotWarning:`Snapshot überschreitet 500 MB ({size}). Automatischen Upload optional ausschließen.`,excludeAutoSync:`Von Auto-Sync ausschließen`,includeAutoSync:`Auto-Sync aktivieren`,noSnapshots:`Noch keine lokalen SaveVault-Snapshots vorhanden.`}},mediaViewer:{close:`Ansicht schließen`,previous:`Zurück`,next:`Weiter`,play:`Abspielen`,pause:`Pause`,mute:`Stummschalten`,unmute:`Ton einschalten`,subtitlesOn:`Untertitel ein`,subtitlesOff:`Untertitel aus`,opticalStagingLocked:`Optisches Trailer-Streaming ist während aktivem Laufwerk-Staging gesperrt.`,codecFallbackNotice:`Hardware-Decoder für diesen Codec nicht verfügbar — archiviertes Posterbild wird angezeigt.`,spoilerTitle:`Möglicher Story-Spoiler`,spoilerDesc:`Dieser Screenshot ist im Volumen-Manifest mit Spoiler-Schutz markiert.`,revealSpoiler:`Screenshot anzeigen`,bgmDuckedBadge:`Hintergrundmusik abgesenkt`},ingest:{titleInstall:`Von Archivierungsmedium installieren`,titleSupplement:`Supplement-Patch anwenden`,targetLibrary:`Zielbibliothek`,requiredSpace:`Benötigt (Staging + Installation + Reserve)`,safetyMargin:`10 GiB Sicherheitsreserve`,freeSpace:`Verfügbarer Speicherplatz`,insufficientSpace:`Nicht genügend Speicherplatz. Andere Bibliothek wählen oder Staging leeren.`,stagingRetainedNotice:`Verifizierte Dateien bleiben bei Abbruch in .gvm-staging/ erhalten.`,overallProgress:`Gesamtfortschritt des Mediums`,currentFileProgress:`Aktuelle Datei & SHA-256-Prüfung`,par2Status:`PAR2-Integrität`,par2Healthy:`Fehlerfrei (≥ 5 % Redundanz bestätigt)`,par2Repairing:`Defekte Blöcke werden über par2cmdline-turbo repariert...`,par2Repaired:`Sektoren erfolgreich via PAR2 wiederhergestellt`,par2QueuedForSetRepair:`Für PAR2-Set-Reparatur am Ende vorgemerkt`,par2RepairingSet:`Reparatur über gesammelte Set-PAR2-Blöcke läuft...`,par2ScopeSetBadge:`Disk-übergreifendes Set-PAR2`,par2PolicyCompactBadge:`Kompakt`,par2PolicyShieldedBadge:`Abgesichert`,sectorSkipNotice:`{sectors} unlesbare(r) optische(r) Sektor(en) ({bytes}) übersprungen; PAR2 stellt fehlende Daten wieder her.`,deferredSetRepairNotice:`{count} Datei(en) für die gemeinsame PAR2-Reparatur vorgemerkt, sobald alle Discs des Sets eingelesen sind.`,virtualChainingNotice:`Virtuelle Ordner in volumes/ erkannt — automatische Verkettung ohne Rückfrage.`,discSwapTitle:`Nächste Archiv-Disc einlegen`,discSwapManualTray:`Schmale USB-Laufwerke schließen nicht automatisch. Disc einlegen und Schublade schließen.`,expectedDisc:`Erwartet: Disc {disc} von {total} (Set {setId})`,detectedDisc:`Erkannt: {label}`,mismatchError:`Falsches Medium! Erkannt: Set {actualSet} Disc {actualDisc}, erwartet: {expectedSet} Disc {expectedDisc}.`,insertValidDisc:`Gültige Disc {disc} simulieren`,insertWrongDisc:`Falsche Disc simulieren`,startInstall:`Staging & Installation starten`,applyUpdateNow:`Jetzt aktualisieren (SaveVault-Snapshot + Mod-Bereinigung)`,preloadPatch:`Patch in Bibliothekscache vorladen`,cancelAndRetain:`Abbrechen & Staging behalten`,close:`Fertig`,phases:{preflight:`Bibliotheks-Vorabprüfung`,staging:`Sequentielles Staging & SHA-256`,verifying:`Prüfsummen verifizieren`,repairing:`PAR2-Wiederherstellung`,awaiting_disc:`Warten auf physischen Disc-Wechsel`,chaining_virtual:`Stille virtuelle Verkettung (volumes/)`,installing:`Unbeaufsichtigte Installation`,applying_supplement:`Patch-Kette wird angewendet`,completed:`Erfolgreich abgeschlossen`,canceled:`Pausiert — verifiziertes Staging behalten`,failed:`Fehlgeschlagen`}},modPack:{title:`Kuratierter Mod-Paket-Installer`,installedVersion:`Installiert: v{version}`,requiredVersion:`Anforderung: {constraint}`,versionMismatchTitle:`Spielversion stimmt nicht überein`,versionMismatchDesc:`Dieses Mod-Paket benötigt {constraint}, installiert ist jedoch v{installed}. Erzwingen auf eigene Gefahr.`,forceApplyLabel:`Verstanden — Auf eigene Gefahr erzwingen`,tiers:{required:`Erforderlicher Kern`,recommended:`Empfohlen`,optional:`Optional`},exclusiveGroup:`Exklusive Gruppe: {group}`,requiresMod:`Benötigt: {mod}`,saveImpact:`Beeinflusst Spielstand-Kompatibilität`,author:`Autor`,sourceUrl:`Quelle`,operations:`Deklarative Operationen`,metadataAdditions:`Katalog-Ergänzungen`,applySelected:`Ausgewählte Mods bereitstellen`,cancel:`Abbrechen`},saveConflict:{title:`SaveVault-Konflikt erkannt`,subtitle:`Lokaler Spielstand und {remote} weichen für {game} ab. Wähle den aktiven Stand; die verworfene Kopie wird in history/ gesichert.`,localCopy:`Lokale Tresorkopie`,cloudCopy:`Cloud-Snapshot ({remote})`,timestamp:`Zeitstempel`,deviceId:`Gerät`,size:`Gesamtgröße`,fileCount:`Dateien`,useLocal:`Lokal behalten & starten`,useCloud:`Cloud laden & starten`,cancel:`Start abbrechen`,archiveNotice:`Zerstörungsfreie Richtlinie: Verworfene Stände werden vor dem Verknüpfen in history/ archiviert.`},settings:{title:`Launcher-Einstellungen`,sections:{libraries:`Bibliotheken & Staging`,language:`Sprache & Region`,audioMedia:`Audio & Medien`,updates:`Updates & Supplements`,accessibility:`Launcher-Barrierefreiheit`,saves:`SaveVault & Remotes`,diagnostics:`System & Diagnose`},libraries:{defaultBadge:`Standard`,setDefault:`Als Standard`,freeSpace:`{free} frei von {total}`,stagingUsage:`Erhaltenes Staging: {size}`,clearStaging:`Staging leeren`,safetyMargin:`Minimale Sicherheitsreserve: {size}`,modStore:`Mod-Speicher: {path}`,volumeFoldersTitle:`GVM-Volume-Ordner`,volumeFoldersHint:`Füge lokale Ordner, USB-Laufwerke oder Discs mit eigenständigen GVM-Volumes (gvm_index.json) hinzu.`,scanVolumesBtn:`Ordner hinzufügen & scannen`,removeScanPath:`Entfernen`},language:{selectorLabel:`Oberflächensprache`,autoSystem:`Auto (Systemsprache)`,currentEffective:`Aktive Sprache: {locale}`,rtlActive:`RTL-Layout aktiv (dir="rtl")`},audioMedia:{bgmVolume:`Hintergrundmusik (bgm.ogg)`,sfxVolume:`UI-Soundeffekte`,bgmSuppressed:`BGM abgesenkt ({reason})`,trailerAutoplay:`Trailer-Autoplay in Details`,autoplayOff:`Aus`,autoplayMuted:`Stumm (Empfohlen)`,autoplayAudio:`Mit Ton`,reducedMotionLock:`Autoplay wird bei reduzierter Bewegung deaktiviert.`,galleryLruCap:`LRU-Cache-Budget für nicht installierte Galerien`},updates:{unattended:`Unbeaufsichtigte Supplement-Anwendung`,unattendedDesc:`Verifizierte Patch-Discs ohne Rückfrage anwenden (erstellt weiterhin einen SaveVault-Snapshot).`,appUpdates:`Anwendungs-Updates`,appUpdatesDesc:`GitHub Releases (Minisign-geprüft) — v0.1.0-phase0`,checkNow:`Nach Updates suchen`},accessibility:{textScale:`Textskalierung der Oberfläche`,scaleNormal:`Standard (100 %)`,scaleLarge:`Groß (114 %)`,scaleXlarge:`Sehr groß (128 %)`,highContrast:`Hoher Kontrast für Rahmen & Flächen`,reducedMotion:`Reduzierte Bewegung (deaktiviert Übergänge & Autoplay)`},saves:{vaultRoot:`Lokaler SaveVault-Ordner`,sizeWarning:`500-MB-Snapshot-Warnung`,sizeWarningDesc:`Nicht-blockierende Warnung vor großen Uploads; Ausschlüsse pro Titel im Verlauf.`,openRemotes:`Cloud-Remotes konfigurieren (OpenDAL)`},diagnostics:{portableMode:`Portabler Modus (gvm.portable)`,portableInactive:`Standard-Systempfade`,portableActive:`Portabel (./data/)`,opticalDrives:`Erkannte optische Laufwerke`,sidecars:`Integrierte & externe Werkzeuge`,exportBtn:`Diagnosepaket exportieren (.zip)`,redactionNote:`Cloud-Zugangsdaten, Keyring-Tokens, Wiederherstellungsschlüssel und Benutzerpfade werden automatisch entfernt.`,byoNotice:`BYO-Richtlinie: GVM enthält keine urheberrechtlich geschützten Spiele, BIOS-Dateien oder Schlüssel.`}},remotes:{title:`SaveVault Cloud-Remotes`,subtitle:`Direkte Apache OpenDAL-Synchronisation — keine Drittanbieter-Clients nötig.`,roles:{primary:`Primär`,mirror:`Spiegel`,archive:`Archiv`},encryption:`Clientseitige Verschlüsselung pro Remote (E2EE)`,encryptionOffHint:`Standardmäßig deaktiviert für direkte Lesbarkeit.`,encryptionOnHint:`Vor Upload verschlüsselt. Wiederherstellungs-QR exportieren.`,showRecoveryQr:`Wiederherstellungs-QR zeigen`,recoveryTitle:`Wiederherstellungsschlüssel-QR ({name})`,lanOnboarding:`LAN-Mobilkopplung QR`,statusConnected:`Verbunden`,statusRetry:`Wiederholung wartend`,statusDisabled:`Pausiert`,close:`Schließen`},toasts:{volumeMountedSingle:`{label} eingehängt ({count} Titel) — an Start angeheftet.`,volumeMountedMulti:`{label} eingehängt ({count} Titel) — als Bibliotheks-Kachel gebündelt.`,volumeEjected:`{label} ausgeworfen.`,installCompleted:`{title} sauber installiert.`,installCanceled:`Installation pausiert — verifiziertes Staging erhalten.`,supplementApplied:`{title} auf v{version} aktualisiert (Snapshot gesichert).`,modsDeployed:`{count} Mod-Ebenen für {title} bereitgestellt.`,vanillaRestored:`Originaldateien für {title} aus _vanilla_backup wiederhergestellt.`,conflictResolved:`Konflikt mit {choice} gelöst; vorheriger Stand archiviert.`,snapshotPinned:`Snapshot-Schutz für {title} aktualisiert.`,autoSyncToggled:`Auto-Sync-Ausschluss für {title} aktualisiert.`,diagnosticsExported:`Bereinigtes Diagnosepaket exportiert (0 Geheimnisse).`,integrityVerified:`SHA-256- und PAR2-Prüfung erfolgreich.`,errorInsufficientSpace:`Zu wenig Speicherplatz (10 GiB Sicherheitsreserve erforderlich).`,errorOpticalLocked:`Optisches Laufwerk während Staging gesperrt.`},devtools:{title:`Phase 0 Sandbox DevTools`,closeHint:`F9 oder L1+R1+Select`,tabs:{scenarios:`Szenarien`,tokens:`Tokens & Seitenverhältnis`,inspector:`Audio & Eingabe`},scenarios:{hardwareTitle:`Simulierte Hardware & Volumes`,mountFourPlus:`BD-R XL Sammlung einhängen (5 Titel / 4+ Einklappen)`,mountVirtualSet:`Virtuelles 4-Disc-Set in volumes/ einhängen`,mountRetailPs3:`Originale PS3-Disc einhängen`,mountSupplement:`Supplement-Patch-CD einhängen`,mountModPack:`Kuratiertes Mod-Paket auf DVD einhängen`,statesTitle:`Grenzwerte & Zustände`,openConflict:`SaveVault-Konfliktdialog öffnen`,toggleOpticalLock:`Optische Staging-Sperre umschalten`,toggleRtlArabic:`Live auf Arabisch (RTL) umschalten`,resetSandbox:`Mock-Daten zurücksetzen`,ingestSectorSkip:`Import: Optisches Sektor-Überspringen (Set-PAR2)`,ingestQueuedSetRepair:`Import: Set-Reparatur vorgemerkt (Disc 1/2 Wechsel)`,ingestRepairingSet:`Import: Einheitliche Set-PAR2-Reparatur`,copyDeepLink:`Direktlink (Deep-Link) kopieren`,showPreviewBadge:`Vorschau-Badge anzeigen`},tokens:{aspectFrame:`Seitenverhältnis-Simulation`,aspectAuto:`Natives Fenster`,accentColor:`Akzentfarbe`,bgBaseColor:`Basishintergrund`,focusRingColor:`Fokusring`,exportJson:`design/tokens.json exportieren`,exported:`tokens.json gespeichert / kopiert`},inspector:{bgmActive:`Aktiver BGM-Titel`,bgmVolume:`BGM / SFX Pegel`,suppressed:`BGM abgesenkt`,lastIntent:`Letzte Eingabeabsicht`,activeGlyph:`Aktive Symbolfamilie`}}},vo={app:{title:`Game Vault Mission`,shortName:`GVM`,mockBadge:`SANDBOX`},common:{yes:`Sì`,no:`No`,on:`Attivo`,off:`Disattivo`,none:`Nessuno`,unknown:`Sconosciuto`,loading:`Caricamento`,close:`Chiudi`,confirm:`Conferma`,cancel:`Annulla`,optional:`Opzionale`,recommended:`Consigliato`},nav:{home:`Home`,library:`Libreria`,settings:`Impostazioni`,eject:`Espelli`,mountedCount:`{count} montati`,syncWarning:`Conflitto salvataggi`,syncOffline:`Modalità offline`,syncReady:`SaveVault sincronizzato`,devtools:`DevTools`,hints:{navigate:`Sposta`,select:`Seleziona`,back:`Indietro`,gameSheet:`Scheda gioco`,options:`Opzioni`,tabs:`Cambia scheda`,mute:`Muto`,subtitles:`Sottotitoli`,devtools:`DevTools`},mediaBluray:`Blu-ray`,mediaDvd:`DVD`,mediaCd:`CD`,mediaStorage:`Archiviazione esterna`},home:{libraryTileTitle:`Libreria giochi`,libraryTileSubtitle:`{total} titoli · {installed} installati · {archived} in archivio`,recentLabel:`Recenti e installati`,pinnedBadge:`Fissato`,mountedBadge:`Volume montato`,compilationBadge:`Raccolta · {count} titoli`,compilationSummary:`{volume} montato con {count} titoli preservati pronti nella Libreria.`,openInLibrary:`Apri volume in Libreria`,playNow:`Gioca`,installNow:`Installa da volume`,resumeInstall:`Riprendi installazione preparata`,applyUpdate:`Aggiorna a v{version}`,launchDisc:`Avvia disco`,viewArchive:`Dettagli archivio`,resolveConflict:`Risolvi conflitto salvataggi`,playtimeLabel:`Tempo di gioco`,lastPlayedLabel:`Ultima sessione`,neverPlayed:`Mai giocato`,hoursShort:`{hours} h {minutes} m`,minutesShort:`{minutes} m`,exploreSheetHint:`Premi Giù per scheda gioco e media`,allGamesLabel:`Tutti i giochi`,moreShort:`altri`,backToVideo:`Video`},library:{title:`Libreria di preservazione`,searchPlaceholder:`Cerca titoli, codici o sviluppatori...`,allPlatforms:`Tutte le piattaforme`,allStatuses:`Tutti gli stati`,statusInstalled:`Installato`,statusMounted:`Montato`,statusArchived:`In archivio`,favoritesOnly:`Solo fissati`,volumeFilter:`Volume: {label}`,clearVolumeFilter:`Rimuovi filtro volume`,sortRecent:`Giocati di recente`,sortTitle:`Titolo (A–Z)`,sortPlaytime:`Più giocati`,sortPlatform:`Piattaforma`,inArchiveBadge:`In archivio`,requiredDisc:`Disco: {label}`,resultsCount:`{count} titoli`,emptyTitle:`Nessun titolo corrispondente`,emptyDesc:`Modifica i filtri di ricerca o stato per visualizzare le edizioni archiviate e installate.`,viewAll:`Tutti`,viewPinned:`Fissati`,infoBtn:`Info`,closeInspector:`Chiudi`,sheetBtn:`Scheda`,ejectBtn:`Espelli`,platformLabel:`Piattaforma`,storageLabel:`Archiviazione`,preservationLabel:`Preservazione`,saveVaultLabel:`SaveVault`,saveSynced:`Sincronizzato`,saveConflict:`Conflitto`,verifiedLabel:`Verificato`},platforms:{"pc-windows":`PC (Windows)`,"pc-linux":`PC (Linux)`,"sony-ps1":`PlayStation`,"sony-ps2":`PlayStation 2`,"sony-ps3":`PlayStation 3`,"sony-psp":`PSP`,"ms-xbox":`Xbox`,"ms-xbox360":`Xbox 360`,"nintendo-gc":`GameCube`,"nintendo-wii":`Wii`},gameSheet:{tabs:{details:`Dettagli`,capabilities:`Funzionalità`,languages:`Lingue`,accessibility:`Accessibilità`,manage:`Gestisci contenuti`},common:{availableOn:`Disponibile su`,installSize:`Dimensione stimata`,editionCode:`ID edizione`,discCount:`{count} dischi`,singleDisc:`Volume singolo`,releaseDate:`Data di uscita`,developers:`Sviluppatori`,publishers:`Editori`,series:`Serie`,genres:`Generi`,tags:`Tag`,ageRating:`Classificazione età`,descriptors:`Descrittori di contenuto`,noDescription:`Nessuna descrizione editoriale inclusa nel manifesto di questo disco.`,noAgeRating:`Nessuna classificazione regionale registrata.`,mediaGallery:`Galleria multimediale`,screenshots:`Schermate`,trailers:`Trailer`,spoilerWarning:`Spoiler`,openViewer:`Esamina`,opticalLockNotice:`Riproduzione diretta da unità ottica sospesa durante il trasferimento temporaneo.`,playTrailer:`Riproduci trailer`,trailerFallback:`Poster di riserva`,addedByMod:`Aggiunto da mod: {name}`,addedBySupplement:`Aggiunto da supplemento: {name}`,pinFavorite:`Fissa in Home`,unpinFavorite:`Rimuovi da Home`,launchProfile:`Profilo di avvio`,verifyIntegrity:`Verifica integrità`,ejectVolume:`Espelli volume`,openModPacks:`Configura pacchetto mod`,close:`Chiudi scheda`},ratings:{pegi:`PEGI`,esrb:`ESRB`,cero:`CERO`,descriptors:{violence:`Violenza`,bad_language:`Linguaggio volgare`,fear:`Paura / Orrore`,gambling:`Gioco d'azzardo`,drugs:`Droghe`,discrimination:`Discriminazione`,online:`Interazione online`,in_game_purchases:`Acquisti in-game`}},capabilities:{empty:`Nessuna capacità registrata per questa edizione.`,playersSingle:`{count} giocatore`,playersRange:`{min}–{max} giocatori`,groups:{players:`Giocatori e rete`,video:`Video e prestazioni`,audio:`Uscita audio`,input:`Controlli e preservazione`},items:{single_player:`Giocatore singolo`,local_coop:`Cooperativa locale`,online_coop:`Cooperativa online`,lan_coop:`Cooperativa LAN`,local_multiplayer:`Multigiocatore locale`,online_multiplayer:`Multigiocatore online`,lan_multiplayer:`Multigiocatore LAN`,split_or_shared_screen:`Schermo condiviso / diviso`,cross_platform_coop:`Cooperativa multipiattaforma`,cross_platform_multiplayer:`Multigiocatore multipiattaforma`,offline_playable:`100% giocabile offline`,"4k_ultra_hd":`4K Ultra HD`,ultrawide:`21:9 Ultrawide`,hdr10:`HDR10`,dolby_vision:`Dolby Vision`,vrr:`Frequenza di aggiornamento variabile (VRR)`,ray_tracing:`Ray Tracing`,"60_fps_plus":`60+ FPS`,"120_fps_plus":`120+ FPS`,unlocked_fps:`Framerate sbloccato`,surround_5_1:`Surround 5.1`,surround_7_1:`Surround 7.1`,spatial_sound:`Audio spaziale`,dolby_atmos:`Dolby Atmos`,dts_x:`DTS:X`,controller_full:`Supporto completo controller`,controller_partial:`Supporto parziale controller`,keyboard_mouse:`Tastiera e mouse`,dualsense_adaptive_triggers:`Grilletti adattivi DualSense`,dualsense_haptics:`Feedback aptico DualSense`,vibration:`Vibrazione controller`,cloud_save_supported:`SaveVault Cloud supportato`,cross_save:`Cross-Save compatibile`,drm_free:`Verificato senza DRM`}},languages:{empty:`Nessuna matrice linguistica dichiarata nel manifesto di questo volume.`,language:`Lingua`,interface:`Interfaccia`,audio:`Audio`,subtitles:`Sottotitoli`,notes:`Note`,activeLocalePin:`Lingua attiva`,supported:`Supportata`,notSupported:`Non disponibile`},accessibility:{empty:`Nessuna funzione di accessibilità registrata per questo titolo.`,moreInfoQr:`QR guida accessibilità`,notesHeading:`Note sull'accessibilità`,groups:{gameplay:`Gameplay`,auditory:`Audio`,visual:`Visivo`,input:`Controlli`},items:{difficulty_levels:`Livelli di difficoltà multipli`,save_anytime:`Salvataggio in qualsiasi momento`,accessibility_on_launch:`Accessibilità all'avvio`,on_demand_tutorials:`Tutorial su richiesta`,pausable:`Gioco e filmati mettibili in pausa`,multiple_volume_controls:`Controlli volume separati`,mono_sound:`Opzione audio mono`,stereo_sound:`Audio stereo`,surround_sound:`Audio surround`,narrated_menus:`Menu narrati`,clear_text:`Testo ad alta leggibilità`,large_text:`Opzione testo grande`,large_and_clear_subtitles:`Sottotitoli grandi e chiari`,color_alternatives:`Alternative per daltonici`,camera_comfort:`Comfort telecamera / tremolio ridotto`,basic_input_remapping:`Rimappatura base comandi`,full_input_remapping:`Rimappatura completa comandi`,stick_inversion:`Inversione levette`,playable_without_button_holds:`Giocabile senza tenere premuto`,playable_without_rapid_button_presses:`Giocabile senza pressioni rapide`,playable_with_buttons_only:`Giocabile solo con pulsanti`,playable_with_keyboard_only:`Giocabile solo con tastiera`,playable_with_mouse_only:`Giocabile solo con mouse`,playable_with_touch_only:`Giocabile solo con tocco`,playable_without_motion_controls:`Giocabile senza sensori di movimento`,playable_without_touch_controls:`Giocabile senza comandi touch`,chat_speech_to_text_and_text_to_speech:`Sintesi e dettatura vocale in chat`,adjustable_input_sensitivity:`Sensibilità comandi regolabile`,single_stick_gameplay:`Giocabile con una sola levetta`}},manage:{baseAndUpdates:`Base e patch`,dlcs:`DLC ed espansioni`,mods:`Pacchetti mod`,extras:`Extra d'archivio`,saveHistory:`Cronologia SaveVault`,versionInstalled:`Versione installata: v{version}`,pendingSupplement:`Aggiornamento disponibile: v{target} da {label}`,bfsChain:`Catena aggiornamenti: {chain}`,appliedSupplements:`Supplementi applicati`,noSupplements:`Nessun supplemento ancora applicato.`,noDlcs:`Nessun pacchetto DLC rilevato per questa edizione.`,noExtras:`Nessun extra allegato (manuali, OST, artbook).`,modsStorePath:`Archivio mod: {path}`,vanillaBackupReady:`_vanilla_backup verificato con SHA-256`,modActive:`Attiva`,modDisabled:`Disattivata`,enableMod:`Attiva`,disableMod:`Disattiva`,uninstallMod:`Disinstalla`,restoreVanilla:`Ripristina gioco originale`,noModsInstalled:`Nessun livello mod distribuito. I file base sono integri.`,createSnapshot:`Crea snapshot locale`,pinSnapshot:`Fissa`,unpinSnapshot:`Sblocca`,pinnedBadge:`Protetto`,snapshotWarning:`Lo snapshot supera 500 MB ({size}). Valuta l'esclusione dal caricamento automatico.`,excludeAutoSync:`Escludi da sincronizzazione`,includeAutoSync:`Attiva sincronizzazione`,noSnapshots:`Nessuno snapshot locale SaveVault creato.`}},mediaViewer:{close:`Chiudi visualizzatore`,previous:`Precedente`,next:`Successivo`,play:`Riproduci`,pause:`Pausa`,mute:`Muto`,unmute:`Riattiva audio`,subtitlesOn:`Sottotitoli attivi`,subtitlesOff:`Sottotitoli disattivati`,opticalStagingLocked:`Lo streaming diretto da unità ottica è bloccato durante il trasferimento attivo.`,codecFallbackNotice:`Decoder hardware non disponibile — visualizzazione del poster archiviato.`,spoilerTitle:`Possibile spoiler sulla trama`,spoilerDesc:`Questa schermata è contrassegnata con protezione spoiler nel manifesto.`,revealSpoiler:`Mostra schermata`,bgmDuckedBadge:`Musica ambientale attenuata`},ingest:{titleInstall:`Installa da volume di preservazione`,titleSupplement:`Applica patch supplementare`,targetLibrary:`Libreria di destinazione`,requiredSpace:`Richiesto (staging + installazione + margine)`,safetyMargin:`Margine di sicurezza 10 GiB`,freeSpace:`Spazio libero disponibile`,insufficientSpace:`Spazio insufficiente nella libreria scelta. Selezionane un'altra o svuota lo staging.`,stagingRetainedNotice:`I file verificati vengono conservati in .gvm-staging/ all'annullamento per riprendere installazioni multidisco.`,overallProgress:`Avanzamento complessivo del volume`,currentFileProgress:`File corrente e flusso SHA-256`,par2Status:`Integrità PAR2`,par2Healthy:`Integro (ridondanza ≥ 5% verificata)`,par2Repairing:`Ripristino settori danneggiati con par2cmdline-turbo...`,par2Repaired:`Settori riparati con successo tramite PAR2`,par2QueuedForSetRepair:`In coda per riparazione PAR2 a fine set`,par2RepairingSet:`Riparazione con le porzioni PAR2 riunite del set...`,par2ScopeSetBadge:`PAR2 cross-disc del set`,par2PolicyCompactBadge:`Compatto`,par2PolicyShieldedBadge:`Blindato`,sectorSkipNotice:`Saltati {sectors} settori ottici illeggibili ({bytes}); il ripristino PAR2 recupererà i dati mancanti.`,deferredSetRepairNotice:`{count} file in coda per la riparazione PAR2 unificata al termine della copia di tutti i dischi del set.`,virtualChainingNotice:`Cartelle virtuali rilevate in volumes/ — concatenamento automatico senza richieste.`,discSwapTitle:`Inserisci il disco di preservazione successivo`,discSwapManualTray:`Le unità USB sottili non si chiudono da sole. Inserisci il disco e chiudi il carrello.`,expectedDisc:`Atteso: Disco {disc} di {total} (Set {setId})`,detectedDisc:`Rilevato: {label}`,mismatchError:`Volume errato! Rilevato set {actualSet} disco {actualDisc}, atteso {expectedSet} disco {expectedDisc}.`,insertValidDisc:`Simula disco valido {disc}`,insertWrongDisc:`Simula disco errato`,startInstall:`Avvia copia e installazione`,applyUpdateNow:`Aggiorna ora (Snapshot SaveVault + pulizia mod)`,preloadPatch:`Precarica patch nella cache della libreria`,cancelAndRetain:`Annulla e conserva staging`,close:`Fatto`,phases:{preflight:`Verifica preliminare libreria`,staging:`Copia sequenziale e SHA-256`,verifying:`Verifica checksum`,repairing:`Riparazione PAR2`,awaiting_disc:`In attesa del cambio disco fisico`,chaining_virtual:`Concatenamento virtuale silenzioso (volumes/)`,installing:`Installazione silenziosa in corso`,applying_supplement:`Applicazione catena patch`,completed:`Completato con successo`,canceled:`In pausa — staging verificato conservato`,failed:`Non riuscito`}},modPack:{title:`Installatore pacchetto mod curato`,installedVersion:`Installata: v{version}`,requiredVersion:`Requisito: {constraint}`,versionMismatchTitle:`Versione gioco incompatibile`,versionMismatchDesc:`Questo pacchetto richiede {constraint}, ma è installata la v{installed}. L'applicazione forzata comporta rischi.`,forceApplyLabel:`Ho capito — Forza applicazione a mio rischio`,tiers:{required:`Nucleo richiesto`,recommended:`Consigliati`,optional:`Opzionali`},exclusiveGroup:`Gruppo esclusivo: {group}`,requiresMod:`Richiede: {mod}`,saveImpact:`Influisce sulla compatibilità salvataggi`,author:`Autore`,sourceUrl:`Fonte`,operations:`Operazioni dichiarative`,metadataAdditions:`Aggiunte al catalogo`,applySelected:`Distribuisci mod selezionate`,cancel:`Annulla`},saveConflict:{title:`Conflitto SaveVault rilevato`,subtitle:`I salvataggi locali e {remote} divergono per {game}. Scegli quale versione usare; l'altra sarà archiviata in history/.`,localCopy:`Copia locale nel vault`,cloudCopy:`Snapshot cloud ({remote})`,timestamp:`Data e ora`,deviceId:`Dispositivo`,size:`Dimensione totale`,fileCount:`File`,useLocal:`Tieni locale e avvia`,useCloud:`Scarica cloud e avvia`,cancel:`Annulla avvio`,archiveNotice:`Politica non distruttiva: la copia scartata viene archiviata in history/ prima del collegamento.`},settings:{title:`Impostazioni launcher`,sections:{libraries:`Librerie e staging`,language:`Lingua e regione`,audioMedia:`Audio e media`,updates:`Aggiornamenti e supplementi`,accessibility:`Accessibilità launcher`,saves:`SaveVault e remoti`,diagnostics:`Sistema e diagnostica`},libraries:{defaultBadge:`Predefinita`,setDefault:`Imposta predefinita`,freeSpace:`{free} liberi su {total}`,stagingUsage:`Staging conservato: {size}`,clearStaging:`Svuota staging`,safetyMargin:`Margine minimo di sicurezza: {size}`,modStore:`Archivio mod: {path}`,volumeFoldersTitle:`Cartelle volumi GVM`,volumeFoldersHint:`Aggiungi cartelle locali, unità USB o dischi contenenti volumi GVM autonomi (gvm_index.json).`,scanVolumesBtn:`Aggiungi e scansiona cartella`,removeScanPath:`Rimuovi`},language:{selectorLabel:`Lingua interfaccia`,autoSystem:`Automatica (Sistema)`,currentEffective:`Lingua attiva: {locale}`,rtlActive:`Layout RTL attivo (dir="rtl")`},audioMedia:{bgmVolume:`Musica ambientale (bgm.ogg)`,sfxVolume:`Effetti sonori interfaccia`,bgmSuppressed:`BGM attenuato ({reason})`,trailerAutoplay:`Riproduzione automatica trailer`,autoplayOff:`Disattivata`,autoplayMuted:`Senza audio (Consigliata)`,autoplayAudio:`Con audio`,reducedMotionLock:`La riproduzione automatica è disattivata con Movimento ridotto.`,galleryLruCap:`Budget LRU galleria non installata`},updates:{unattended:`Applicazione automatica supplementi`,unattendedDesc:`Applica i dischi patch verificati senza conferme (crea sempre uno snapshot SaveVault).`,appUpdates:`Aggiornamenti applicazione`,appUpdatesDesc:`GitHub Releases (verifica Minisign) — v0.1.0-phase0`,checkNow:`Controlla aggiornamenti`},accessibility:{textScale:`Scala testo interfaccia`,scaleNormal:`Predefinita (100%)`,scaleLarge:`Grande (114%)`,scaleXlarge:`Molto grande (128%)`,highContrast:`Bordi e superfici ad alto contrasto`,reducedMotion:`Movimento ridotto (disattiva transizioni e autoplay)`},saves:{vaultRoot:`Cartella locale SaveVault`,sizeWarning:`Avviso snapshot da 500 MB`,sizeWarningDesc:`Avviso non bloccante prima di caricare snapshot grandi; esclusioni nella Cronologia.`,openRemotes:`Configura remoti cloud (OpenDAL)`},diagnostics:{portableMode:`Modalità portatile (gvm.portable)`,portableInactive:`Percorsi di sistema standard`,portableActive:`Portatile (./data/)`,opticalDrives:`Unità ottiche rilevate`,sidecars:`Strumenti integrati ed esterni`,exportBtn:`Esporta pacchetto diagnostico (.zip)`,redactionNote:`Credenziali cloud, token del portachiavi, chiavi di recupero e percorsi personali vengono oscurati.`,byoNotice:`Politica BYO: GVM non include giochi protetti, BIOS, firmware o chiavi di decrittazione.`}},remotes:{title:`Remoti cloud SaveVault`,subtitle:`Sincronizzazione diretta Apache OpenDAL — nessun client desktop esterno necessario.`,roles:{primary:`Principale`,mirror:`Mirror`,archive:`Archivio`},encryption:`Crittografia client per remoto (E2EE)`,encryptionOffHint:`Disattivata di default per la leggibilità cloud.`,encryptionOnHint:`Cifrato prima del caricamento. Esporta il QR di recupero.`,showRecoveryQr:`Mostra QR di recupero`,recoveryTitle:`QR chiave di recupero ({name})`,lanOnboarding:`QR abbinamento mobile LAN`,statusConnected:`Connesso`,statusRetry:`Nuovo tentativo in coda`,statusDisabled:`In pausa`,close:`Chiudi remoti`},toasts:{volumeMountedSingle:`Montato {label} ({count} titoli) — fissato in Home.`,volumeMountedMulti:`Montato {label} ({count} titoli) — raggruppato in Libreria.`,volumeEjected:`Espulso {label}.`,installCompleted:`{title} installato correttamente.`,installCanceled:`Installazione in pausa — file verificati conservati.`,supplementApplied:`{title} aggiornato a v{version} (snapshot salvato).`,modsDeployed:`Distribuite {count} mod per {title}.`,vanillaRestored:`File originali ripristinati per {title} da _vanilla_backup.`,conflictResolved:`Conflitto risolto con {choice}; copia precedente archiviata.`,snapshotPinned:`Protezione snapshot aggiornata per {title}.`,autoSyncToggled:`Esclusione sincronizzazione aggiornata per {title}.`,diagnosticsExported:`Pacchetto diagnostico esportato senza segreti.`,integrityVerified:`Verifica SHA-256 e PAR2 superata.`,errorInsufficientSpace:`Spazio insufficiente (margine di sicurezza di 10 GiB richiesto).`,errorOpticalLocked:`Unità ottica bloccata durante trasferimento attivo.`},devtools:{title:`DevTools Sandbox Fase 0`,closeHint:`F9 o L1+R1+Select`,tabs:{scenarios:`Scenari`,tokens:`Token e formato`,inspector:`Audio e input`},scenarios:{hardwareTitle:`Hardware e volumi simulati`,mountFourPlus:`Monta raccolta BD-R XL (5 titoli / collasso 4+)`,mountVirtualSet:`Monta set virtuale volumes/ da 4 dischi`,mountRetailPs3:`Monta disco PS3 originale`,mountSupplement:`Monta CD patch supplementare`,mountModPack:`Monta DVD pacchetto mod`,statesTitle:`Casi limite e stati`,openConflict:`Apri modale conflitto SaveVault`,toggleOpticalLock:`Attiva/disattiva blocco ottico`,toggleRtlArabic:`Passa in tempo reale ad Arabo (RTL)`,resetSandbox:`Ripristina fixture mock`,ingestSectorSkip:`Importazione: Salto settori ottici (PAR2 Set)`,ingestQueuedSetRepair:`Importazione: Riparazione set in coda (Disco 1/2)`,ingestRepairingSet:`Importazione: Riparazione PAR2 unificata del set`,copyDeepLink:`Copia collegamento diretto (Deep-Link)`,showPreviewBadge:`Mostra badge anteprima`},tokens:{aspectFrame:`Simulazione rapporto d'aspetto`,aspectAuto:`Finestra nativa`,accentColor:`Colore accento`,bgBaseColor:`Sfondo base`,focusRingColor:`Anello focus`,exportJson:`Esporta design/tokens.json`,exported:`tokens.json scaricato / copiato`},inspector:{bgmActive:`Traccia BGM attiva`,bgmVolume:`Livelli BGM / SFX`,suppressed:`BGM attenuato`,lastIntent:`Ultimo intento`,activeGlyph:`Famiglia glifi attiva`}}},yo={app:{title:`Game Vault Mission`,shortName:`GVM`,mockBadge:`SANDBOX`},common:{yes:`Sim`,no:`Não`,on:`Ligado`,off:`Desligado`,none:`Nenhum`,unknown:`Desconhecido`,loading:`Carregando`,close:`Fechar`,confirm:`Confirmar`,cancel:`Cancelar`,optional:`Opcional`,recommended:`Recomendado`},nav:{home:`Início`,library:`Biblioteca`,settings:`Configurações`,eject:`Ejetar`,mountedCount:`{count} montados`,syncWarning:`Conflito de saves`,syncOffline:`Modo offline`,syncReady:`SaveVault sincronizado`,devtools:`DevTools`,hints:{navigate:`Navegar`,select:`Selecionar`,back:`Voltar`,gameSheet:`Ficha do jogo`,options:`Opções`,tabs:`Trocar aba`,mute:`Silenciar`,subtitles:`Legendas`,devtools:`DevTools`},mediaBluray:`Blu-ray`,mediaDvd:`DVD`,mediaCd:`CD`,mediaStorage:`Armazenamento externo`},home:{libraryTileTitle:`Biblioteca de jogos`,libraryTileSubtitle:`{total} títulos · {installed} instalados · {archived} no arquivo`,recentLabel:`Recentes e instalados`,pinnedBadge:`Fixado`,mountedBadge:`Volume montado`,compilationBadge:`Coletânea · {count} títulos`,compilationSummary:`{volume} montado com {count} títulos preservados prontos na Biblioteca.`,openInLibrary:`Abrir volume na Biblioteca`,playNow:`Jogar`,installNow:`Instalar do volume`,resumeInstall:`Retomar instalação preparada`,applyUpdate:`Atualizar para v{version}`,launchDisc:`Iniciar disco`,viewArchive:`Ver detalhes do arquivo`,resolveConflict:`Resolver conflito de save`,playtimeLabel:`Tempo de jogo`,lastPlayedLabel:`Última sessão`,neverPlayed:`Nunca jogado`,hoursShort:`{hours} h {minutes} min`,minutesShort:`{minutes} min`,exploreSheetHint:`Pressione Para baixo para ver ficha e mídia`,allGamesLabel:`Todos os jogos`,moreShort:`mais`,backToVideo:`Vídeo`},library:{title:`Biblioteca de preservação`,searchPlaceholder:`Buscar títulos, códigos ou estúdios...`,allPlatforms:`Todas as plataformas`,allStatuses:`Todos os status`,statusInstalled:`Instalado`,statusMounted:`Montado`,statusArchived:`No arquivo`,favoritesOnly:`Somente fixados`,volumeFilter:`Volume: {label}`,clearVolumeFilter:`Limpar filtro de volume`,sortRecent:`Jogados recentemente`,sortTitle:`Título (A–Z)`,sortPlaytime:`Mais jogados`,sortPlatform:`Plataforma`,inArchiveBadge:`No arquivo`,requiredDisc:`Disco: {label}`,resultsCount:`{count} títulos`,emptyTitle:`Nenhum título correspondente`,emptyDesc:`Ajuste os filtros de busca ou status para exibir edições arquivadas e instaladas.`,viewAll:`Todos`,viewPinned:`Fixados`,infoBtn:`Info`,closeInspector:`Fechar`,sheetBtn:`Ficha`,ejectBtn:`Ejetar`,platformLabel:`Plataforma`,storageLabel:`Armazenamento`,preservationLabel:`Preservação`,saveVaultLabel:`SaveVault`,saveSynced:`Sincronizado`,saveConflict:`Conflito`,verifiedLabel:`Verificado`},platforms:{"pc-windows":`PC (Windows)`,"pc-linux":`PC (Linux)`,"sony-ps1":`PlayStation`,"sony-ps2":`PlayStation 2`,"sony-ps3":`PlayStation 3`,"sony-psp":`PSP`,"ms-xbox":`Xbox`,"ms-xbox360":`Xbox 360`,"nintendo-gc":`GameCube`,"nintendo-wii":`Wii`},gameSheet:{tabs:{details:`Detalhes`,capabilities:`Recursos`,languages:`Idiomas`,accessibility:`Acessibilidade`,manage:`Gerenciar conteúdo`},common:{availableOn:`Disponível em`,installSize:`Tamanho estimado`,editionCode:`ID da edição`,discCount:`{count} discos`,singleDisc:`Volume único`,releaseDate:`Lançamento`,developers:`Desenvolvedores`,publishers:`Publicadores`,series:`Série`,genres:`Gêneros`,tags:`Marcadores`,ageRating:`Classificação indicativa`,descriptors:`Descritores de conteúdo`,noDescription:`Nenhuma descrição editorial foi incluída no manifesto deste disco.`,noAgeRating:`Nenhuma classificação regional registrada.`,mediaGallery:`Galeria de mídia`,screenshots:`Capturas de tela`,trailers:`Trailers`,spoilerWarning:`Spoiler`,openViewer:`Inspecionar`,opticalLockNotice:`A reprodução direta de disco óptico está pausada durante o staging ativo.`,playTrailer:`Reproduzir trailer`,trailerFallback:`Pôster alternativo`,addedByMod:`Adicionado por mod: {name}`,addedBySupplement:`Adicionado por suplemento: {name}`,pinFavorite:`Fixar no Início`,unpinFavorite:`Desafixar`,launchProfile:`Perfil de execução`,verifyIntegrity:`Verificar integridade`,ejectVolume:`Ejetar volume`,openModPacks:`Configurar pacote de mods`,close:`Fechar ficha`},ratings:{pegi:`PEGI`,esrb:`ESRB`,cero:`CERO`,descriptors:{violence:`Violência`,bad_language:`Linguagem imprópria`,fear:`Medo / Terror`,gambling:`Jogos de azar`,drugs:`Drogas`,discrimination:`Discriminação`,online:`Interação online`,in_game_purchases:`Compras no jogo`}},capabilities:{empty:`Nenhum recurso de hardware ou jogabilidade registrado para esta edição.`,playersSingle:`{count} jogador`,playersRange:`{min}–{max} jogadores`,groups:{players:`Jogadores e rede`,video:`Vídeo e desempenho`,audio:`Saída de áudio`,input:`Controles e preservação`},items:{single_player:`Um jogador`,local_coop:`Cooperativo local`,online_coop:`Cooperativo online`,lan_coop:`Cooperativo em LAN`,local_multiplayer:`Multijogador local`,online_multiplayer:`Multijogador online`,lan_multiplayer:`Multijogador em LAN`,split_or_shared_screen:`Tela dividida / compartilhada`,cross_platform_coop:`Cooperativo multiplataforma`,cross_platform_multiplayer:`Multijogador multiplataforma`,offline_playable:`100% jogável offline`,"4k_ultra_hd":`4K Ultra HD`,ultrawide:`21:9 Ultrawide`,hdr10:`HDR10`,dolby_vision:`Dolby Vision`,vrr:`Taxa de atualização variável (VRR)`,ray_tracing:`Ray Tracing`,"60_fps_plus":`60+ FPS`,"120_fps_plus":`120+ FPS`,unlocked_fps:`Taxa de quadros destravada`,surround_5_1:`Surround 5.1`,surround_7_1:`Surround 7.1`,spatial_sound:`Áudio espacial`,dolby_atmos:`Dolby Atmos`,dts_x:`DTS:X`,controller_full:`Suporte total a controle`,controller_partial:`Suporte parcial a controle`,keyboard_mouse:`Teclado e mouse`,dualsense_adaptive_triggers:`Gatilhos adaptáveis DualSense`,dualsense_haptics:`Resposta tátil DualSense`,vibration:`Vibração no controle`,cloud_save_supported:`Compatível com SaveVault Cloud`,cross_save:`Progresso cruzado`,drm_free:`Verificado sem DRM`}},languages:{empty:`Nenhuma matriz de idiomas declarada no manifesto deste volume.`,language:`Idioma`,interface:`Interface`,audio:`Áudio`,subtitles:`Legendas`,notes:`Observações`,activeLocalePin:`Idioma ativo`,supported:`Disponível`,notSupported:`Indisponível`},accessibility:{empty:`Nenhum recurso de acessibilidade registrado para este título.`,moreInfoQr:`QR do guia de acessibilidade`,notesHeading:`Notas de acessibilidade`,groups:{gameplay:`Jogabilidade`,auditory:`Áudio`,visual:`Visual`,input:`Controles`},items:{difficulty_levels:`Vários níveis de dificuldade`,save_anytime:`Salvar a qualquer momento`,accessibility_on_launch:`Opções de acessibilidade ao iniciar`,on_demand_tutorials:`Tutoriais sob demanda`,pausable:`Pausa no jogo e cenas`,multiple_volume_controls:`Controles de volume separados`,mono_sound:`Opção de áudio mono`,stereo_sound:`Áudio estéreo`,surround_sound:`Áudio surround`,narrated_menus:`Menus narrados`,clear_text:`Texto de alta legibilidade`,large_text:`Opção de texto grande`,large_and_clear_subtitles:`Legendas grandes e claras`,color_alternatives:`Alternativas para daltonismo`,camera_comfort:`Conforto de câmera / menos tremor`,basic_input_remapping:`Remapeamento básico de controles`,full_input_remapping:`Remapeamento completo de controles`,stick_inversion:`Inversão de alavancas`,playable_without_button_holds:`Jogável sem segurar botões`,playable_without_rapid_button_presses:`Jogável sem toques rápidos`,playable_with_buttons_only:`Jogável apenas com botões`,playable_with_keyboard_only:`Jogável apenas no teclado`,playable_with_mouse_only:`Jogável apenas no mouse`,playable_with_touch_only:`Jogável apenas por toque`,playable_without_motion_controls:`Jogável sem controle de movimento`,playable_without_touch_controls:`Jogável sem controles por toque`,chat_speech_to_text_and_text_to_speech:`Fala para texto e texto para fala no chat`,adjustable_input_sensitivity:`Sensibilidade ajustável`,single_stick_gameplay:`Jogável com um único analógico`}},manage:{baseAndUpdates:`Base e patches`,dlcs:`DLCs e expansões`,mods:`Pacotes de mods`,extras:`Extras de arquivo`,saveHistory:`Histórico do SaveVault`,versionInstalled:`Versão instalada: v{version}`,pendingSupplement:`Atualização disponível: v{target} em {label}`,bfsChain:`Cadeia de atualização: {chain}`,appliedSupplements:`Suplementos aplicados`,noSupplements:`Nenhum suplemento aplicado ainda.`,noDlcs:`Nenhum pacote DLC detectado para esta edição.`,noExtras:`Nenhum extra anexado (manuais, trilhas, artbooks).`,modsStorePath:`Armazém de mods: {path}`,vanillaBackupReady:`_vanilla_backup verificado com SHA-256`,modActive:`Ativo`,modDisabled:`Desativado`,enableMod:`Ativar`,disableMod:`Desativar`,uninstallMod:`Desinstalar`,restoreVanilla:`Restaurar jogo original`,noModsInstalled:`Nenhuma camada de mod aplicada. Arquivos originais preservados.`,createSnapshot:`Criar snapshot local`,pinSnapshot:`Fixar`,unpinSnapshot:`Desafixar`,pinnedBadge:`Protegido`,snapshotWarning:`Snapshot excede 500 MB ({size}). Considere excluir da sincronização automática.`,excludeAutoSync:`Excluir da sincronização`,includeAutoSync:`Ativar sincronização`,noSnapshots:`Nenhum snapshot local do SaveVault criado ainda.`}},mediaViewer:{close:`Fechar visualizador`,previous:`Anterior`,next:`Próximo`,play:`Reproduzir`,pause:`Pausar`,mute:`Silenciar`,unmute:`Ativar áudio`,subtitlesOn:`Legendas ligadas`,subtitlesOff:`Legendas desligadas`,opticalStagingLocked:`Reprodução direta da unidade óptica pausada durante staging ativo.`,codecFallbackNotice:`Decodificador de vídeo indisponível — exibindo pôster arquivado.`,spoilerTitle:`Possível spoiler da história`,spoilerDesc:`Esta captura está marcada com proteção contra spoilers no manifesto.`,revealSpoiler:`Revelar captura`,bgmDuckedBadge:`Música ambiente atenuada`},ingest:{titleInstall:`Instalar de volume de preservação`,titleSupplement:`Aplicar patch suplementar`,targetLibrary:`Biblioteca de destino`,requiredSpace:`Necessário (staging + instalação + margem)`,safetyMargin:`Margem de segurança de 10 GiB`,freeSpace:`Espaço livre disponível`,insufficientSpace:`Espaço insuficiente na biblioteca selecionada. Escolha outra ou limpe o staging.`,stagingRetainedNotice:`Arquivos verificados permanecem em .gvm-staging/ ao cancelar para retomar instalações multidisco.`,overallProgress:`Progresso geral do volume`,currentFileProgress:`Arquivo atual e fluxo SHA-256`,par2Status:`Integridade PAR2`,par2Healthy:`Íntegro (redundância ≥ 5% verificada)`,par2Repairing:`Recuperando setores danificados com par2cmdline-turbo...`,par2Repaired:`Setores reparados com sucesso via PAR2`,par2QueuedForSetRepair:`Na fila para reparo PAR2 ao final do conjunto`,par2RepairingSet:`Reparando com as fatias PAR2 reunidas do conjunto...`,par2ScopeSetBadge:`PAR2 entre discos do conjunto`,par2PolicyCompactBadge:`Compacto`,par2PolicyShieldedBadge:`Blindado`,sectorSkipNotice:`{sectors} setor(es) óptico(s) ilegível(is) ignorado(s) ({bytes}); a recuperação PAR2 restaurará os dados.`,deferredSetRepairNotice:`{count} arquivo(s) na fila para reparo PAR2 unificado assim que todos os discos do conjunto forem copiados.`,virtualChainingNotice:`Pastas virtuais detectadas em volumes/ — encadeamento automático sem prompts.`,discSwapTitle:`Insira o próximo disco de preservação`,discSwapManualTray:`Drives USB finos não fecham sozinhos. Insira o disco e feche a bandeja manualmente.`,expectedDisc:`Esperado: Disco {disc} de {total} (Conjunto {setId})`,detectedDisc:`Detectado: {label}`,mismatchError:`Volume incompatível! Detectado conjunto {actualSet} disco {actualDisc}, esperado {expectedSet} disco {expectedDisc}.`,insertValidDisc:`Simular disco válido {disc}`,insertWrongDisc:`Simular disco errado`,startInstall:`Iniciar staging e instalação`,applyUpdateNow:`Atualizar agora (Snapshot SaveVault + limpeza de mods)`,preloadPatch:`Pré-carregar patch no cache da biblioteca`,cancelAndRetain:`Cancelar e manter staging`,close:`Concluído`,phases:{preflight:`Verificação prévia da biblioteca`,staging:`Cópia sequencial e SHA-256`,verifying:`Verificando somas de verificação`,repairing:`Recuperação PAR2`,awaiting_disc:`Aguardando troca física de disco`,chaining_virtual:`Encadeamento virtual silencioso (volumes/)`,installing:`Executando instalador silencioso`,applying_supplement:`Aplicando cadeia de patches`,completed:`Concluído com sucesso`,canceled:`Pausado — staging verificado mantido`,failed:`Falhou`}},modPack:{title:`Instalador de pacote de mods`,installedVersion:`Instalada: v{version}`,requiredVersion:`Requisito: {constraint}`,versionMismatchTitle:`Versão de jogo incompatível`,versionMismatchDesc:`Este pacote requer {constraint}, mas a edição instalada é v{installed}. Forçar a aplicação envolve risco.`,forceApplyLabel:`Eu entendo — Forçar aplicação por minha conta e risco`,tiers:{required:`Núcleo obrigatório`,recommended:`Recomendados`,optional:`Opcionais`},exclusiveGroup:`Grupo exclusivo: {group}`,requiresMod:`Requer: {mod}`,saveImpact:`Afeta compatibilidade de saves`,author:`Autor`,sourceUrl:`Fonte`,operations:`Operações declarativas`,metadataAdditions:`Adições ao catálogo`,applySelected:`Implantar mods selecionados`,cancel:`Cancelar`},saveConflict:{title:`Conflito no SaveVault detectado`,subtitle:`Os saves locais e {remote} divergiram para {game}. Escolha qual estado usar; a cópia descartada será arquivada em history/.`,localCopy:`Cópia local do cofre`,cloudCopy:`Snapshot na nuvem ({remote})`,timestamp:`Data e hora`,deviceId:`Dispositivo`,size:`Tamanho total`,fileCount:`Arquivos`,useLocal:`Manter local e iniciar`,useCloud:`Baixar da nuvem e iniciar`,cancel:`Cancelar início`,archiveNotice:`Política não destrutiva: o estado descartado é salvo em history/ antes do vínculo.`},settings:{title:`Configurações do launcher`,sections:{libraries:`Bibliotecas e staging`,language:`Idioma e região`,audioMedia:`Áudio e mídia`,updates:`Atualizações e suplementos`,accessibility:`Acessibilidade do launcher`,saves:`SaveVault e remotos`,diagnostics:`Sistema e diagnóstico`},libraries:{defaultBadge:`Padrão`,setDefault:`Definir padrão`,freeSpace:`{free} livres de {total}`,stagingUsage:`Staging mantido: {size}`,clearStaging:`Limpar staging`,safetyMargin:`Margem mínima de segurança: {size}`,modStore:`Armazém de mods: {path}`,volumeFoldersTitle:`Pastas de volumes GVM`,volumeFoldersHint:`Adicione pastas locais, unidades USB ou discos contendo volumes GVM independentes (gvm_index.json).`,scanVolumesBtn:`Adicionar e verificar pasta`,removeScanPath:`Remover`},language:{selectorLabel:`Idioma da interface`,autoSystem:`Automático (Sistema)`,currentEffective:`Idioma ativo: {locale}`,rtlActive:`Layout RTL ativo (dir="rtl")`},audioMedia:{bgmVolume:`Música ambiente (bgm.ogg)`,sfxVolume:`Efeitos sonoros da interface`,bgmSuppressed:`BGM atenuado ({reason})`,trailerAutoplay:`Reprodução automática de trailers`,autoplayOff:`Desligado`,autoplayMuted:`Mudo (Recomendado)`,autoplayAudio:`Com áudio`,reducedMotionLock:`A reprodução automática é desativada com Movimento reduzido.`,galleryLruCap:`Orçamento LRU de galeria não instalada`},updates:{unattended:`Aplicação automática de suplementos`,unattendedDesc:`Aplica discos de patch verificados sem confirmação (ainda cria snapshot no SaveVault).`,appUpdates:`Atualizações do aplicativo`,appUpdatesDesc:`GitHub Releases (assinatura Minisign) — v0.1.0-phase0`,checkNow:`Verificar atualizações`},accessibility:{textScale:`Escala de texto da interface`,scaleNormal:`Padrão (100%)`,scaleLarge:`Grande (114%)`,scaleXlarge:`Extra grande (128%)`,highContrast:`Bordas e superfícies de alto contraste`,reducedMotion:`Movimento reduzido (desativa transições e autoplay)`},saves:{vaultRoot:`Pasta local do SaveVault`,sizeWarning:`Aviso de snapshot de 500 MB`,sizeWarningDesc:`Aviso não bloqueante antes de enviar snapshots grandes; exclusões no Histórico.`,openRemotes:`Configurar remotos na nuvem (OpenDAL)`},diagnostics:{portableMode:`Modo portátil (gvm.portable)`,portableInactive:`Caminhos padrão do sistema`,portableActive:`Portátil (./data/)`,opticalDrives:`Unidades ópticas detectadas`,sidecars:`Ferramentas integradas e externas`,exportBtn:`Exportar pacote de diagnóstico (.zip)`,redactionNote:`Credenciais, tokens do chaveiro, chaves de recuperação e caminhos pessoais são ocultados.`,byoNotice:`Política BYO: GVM não inclui jogos protegidos, BIOS, firmware ou chaves de descriptografia.`}},remotes:{title:`Remotos na nuvem do SaveVault`,subtitle:`Sincronização direta com Apache OpenDAL — sem clientes de desktop de terceiros.`,roles:{primary:`Primário`,mirror:`Espelho`,archive:`Arquivo`},encryption:`Criptografia por remoto (E2EE)`,encryptionOffHint:`Desativada por padrão para leitura simples na nuvem.`,encryptionOnHint:`Criptografado antes do envio. Exporte seu QR de recuperação.`,showRecoveryQr:`Mostrar QR de recuperação`,recoveryTitle:`QR da chave de recuperação ({name})`,lanOnboarding:`QR de pareamento móvel LAN`,statusConnected:`Conectado`,statusRetry:`Tentativa na fila`,statusDisabled:`Pausado`,close:`Fechar remotos`},toasts:{volumeMountedSingle:`{label} montado ({count} títulos) — fixado no Início.`,volumeMountedMulti:`{label} montado ({count} títulos) — agrupado na Biblioteca.`,volumeEjected:`{label} ejetado.`,installCompleted:`{title} instalado com sucesso.`,installCanceled:`Instalação pausada — arquivos verificados mantidos para retomar.`,supplementApplied:`{title} atualizado para v{version} (snapshot salvo).`,modsDeployed:`{count} camadas de mods implantadas para {title}.`,vanillaRestored:`Arquivos originais de {title} restaurados via _vanilla_backup.`,conflictResolved:`Conflito resolvido com {choice}; cópia anterior arquivada.`,snapshotPinned:`Proteção do snapshot atualizada para {title}.`,autoSyncToggled:`Exclusão de sincronização atualizada para {title}.`,diagnosticsExported:`Pacote de diagnóstico exportado sem segredos.`,integrityVerified:`Verificação SHA-256 e PAR2 aprovada.`,errorInsufficientSpace:`Espaço insuficiente (margem de 10 GiB necessária).`,errorOpticalLocked:`Unidade óptica bloqueada durante staging ativo.`},devtools:{title:`DevTools Sandbox Fase 0`,closeHint:`F9 ou L1+R1+Select`,tabs:{scenarios:`Cenários`,tokens:`Tokens e proporção`,inspector:`Áudio e entrada`},scenarios:{hardwareTitle:`Hardware e volumes simulados`,mountFourPlus:`Montar coletânea BD-R XL (5 títulos / colapso 4+)`,mountVirtualSet:`Montar conjunto virtual volumes/ de 4 discos`,mountRetailPs3:`Montar disco PS3 original`,mountSupplement:`Montar CD de patch suplementar`,mountModPack:`Montar DVD pacote de mods`,statesTitle:`Casos extremos e estados`,openConflict:`Abrir modal de conflito SaveVault`,toggleOpticalLock:`Alternar bloqueio óptico ativo`,toggleRtlArabic:`Trocar idioma para árabe (RTL)`,resetSandbox:`Restaurar dados de teste`,ingestSectorSkip:`Ingestão: Pulo de setores ópticos (PAR2 conjunto)`,ingestQueuedSetRepair:`Ingestão: Reparo do conjunto na fila (Disco 1/2)`,ingestRepairingSet:`Ingestão: Reparo PAR2 unificado do conjunto`,copyDeepLink:`Copiar link direto (Deep-Link)`,showPreviewBadge:`Mostrar selo de prévia`},tokens:{aspectFrame:`Simulação de proporção de tela`,aspectAuto:`Janela nativa`,accentColor:`Cor de destaque`,bgBaseColor:`Fundo base`,focusRingColor:`Anel de foco`,exportJson:`Exportar design/tokens.json`,exported:`tokens.json baixado / copiado`},inspector:{bgmActive:`Faixa BGM ativa`,bgmVolume:`Níveis BGM / SFX`,suppressed:`BGM atenuado`,lastIntent:`Última intenção`,activeGlyph:`Família de ícones ativa`}}},bo={app:{title:`Game Vault Mission`,shortName:`GVM`,mockBadge:`SANDBOX`},common:{yes:`はい`,no:`いいえ`,on:`オン`,off:`オフ`,none:`なし`,unknown:`不明`,loading:`読み込み中`,close:`閉じる`,confirm:`確定`,cancel:`キャンセル`,optional:`任意`,recommended:`推奨`},nav:{home:`ホーム`,library:`ライブラリ`,settings:`設定`,eject:`取り出し`,mountedCount:`{count} マウント中`,syncWarning:`セーブ競合あり`,syncOffline:`オフライン`,syncReady:`SaveVault 同期済み`,devtools:`DevTools`,hints:{navigate:`移動`,select:`決定`,back:`戻る`,gameSheet:`詳細シート`,options:`オプション`,tabs:`タブ切替`,mute:`消音`,subtitles:`字幕`,devtools:`DevTools`},mediaBluray:`Blu-ray`,mediaDvd:`DVD`,mediaCd:`CD`,mediaStorage:`外部ストレージ`},home:{libraryTileTitle:`ゲームライブラリ`,libraryTileSubtitle:`{total} タイトル · {installed} 導入済み · {archived} アーカイブ`,recentLabel:`最近プレイ・導入済み`,pinnedBadge:`ピン留め`,mountedBadge:`マウント済みメディア`,compilationBadge:`コンピレーション · {count} タイトル`,compilationSummary:`{volume} をマウントしました（{count} タイトルをライブラリで閲覧可能）。`,openInLibrary:`ライブラリでこのメディアを開く`,playNow:`プレイ`,installNow:`メディアからインストール`,resumeInstall:`ステージ済みインストールを再開`,applyUpdate:`v{version} へ更新`,launchDisc:`ディスクを起動`,viewArchive:`アーカイブ詳細を見る`,resolveConflict:`セーブ競合を解決`,playtimeLabel:`プレイ時間`,lastPlayedLabel:`最終プレイ`,neverPlayed:`未プレイ`,hoursShort:`{hours}時間 {minutes}分`,minutesShort:`{minutes}分`,exploreSheetHint:`下でゲームシート・ギャラリーを表示`,allGamesLabel:`すべてのゲーム`,moreShort:`件以上`,backToVideo:`動画`},library:{title:`保存ライブラリ`,searchPlaceholder:`タイトル・型番・開発元を検索...`,allPlatforms:`すべてのプラットフォーム`,allStatuses:`すべての状態`,statusInstalled:`インストール済み`,statusMounted:`マウント中`,statusArchived:`アーカイブ内`,favoritesOnly:`ピン留めのみ`,volumeFilter:`ボリューム: {label}`,clearVolumeFilter:`ボリューム絞り込み解除`,sortRecent:`最近プレイした順`,sortTitle:`タイトル順`,sortPlaytime:`プレイ時間順`,sortPlatform:`プラットフォーム順`,inArchiveBadge:`アーカイブ内`,requiredDisc:`ディスク: {label}`,resultsCount:`{count} 件`,emptyTitle:`一致するタイトルがありません`,emptyDesc:`検索語やフィルター条件を変更してアーカイブおよび導入済みタイトルを表示してください。`,viewAll:`すべて`,viewPinned:`ピン留め`,infoBtn:`情報`,closeInspector:`閉じる`,sheetBtn:`詳細`,ejectBtn:`取り出す`,platformLabel:`プラットフォーム`,storageLabel:`容量`,preservationLabel:`保存状態`,saveVaultLabel:`SaveVault`,saveSynced:`同期済み`,saveConflict:`競合`,verifiedLabel:`検証済み`},platforms:{"pc-windows":`PC (Windows)`,"pc-linux":`PC (Linux)`,"sony-ps1":`PlayStation`,"sony-ps2":`PlayStation 2`,"sony-ps3":`PlayStation 3`,"sony-psp":`PSP`,"ms-xbox":`Xbox`,"ms-xbox360":`Xbox 360`,"nintendo-gc":`ゲームキューブ`,"nintendo-wii":`Wii`},gameSheet:{tabs:{details:`詳細`,capabilities:`機能・仕様`,languages:`対応言語`,accessibility:`アクセシビリティ`,manage:`コンテンツ管理`},common:{availableOn:`対応メディア`,installSize:`推定容量`,editionCode:`エディションID`,discCount:`{count} 枚組`,singleDisc:`単一ボリューム`,releaseDate:`発売日`,developers:`開発元`,publishers:`発売元`,series:`シリーズ`,genres:`ジャンル`,tags:`タグ`,ageRating:`年齢レーティング`,descriptors:`コンテンツ区分`,noDescription:`このディスクのマニフェストに解説文は収録されていません。`,noAgeRating:`地域レーティング情報なし。`,mediaGallery:`メディアギャラリー`,screenshots:`スクリーンショット`,trailers:`トレーラー`,spoilerWarning:`ネタバレ注意`,openViewer:`拡大表示`,opticalLockNotice:`光学ドライブでステージング処理中のため、直接再生はロックされています。`,playTrailer:`トレーラー再生`,trailerFallback:`ポスター代替表示`,addedByMod:`Modによる追加: {name}`,addedBySupplement:`サプリメントによる追加: {name}`,pinFavorite:`ホームにピン留め`,unpinFavorite:`ピン留め解除`,launchProfile:`起動プロファイル`,verifyIntegrity:`整合性チェック`,ejectVolume:`ボリュームを取り出す`,openModPacks:`Modパックを設定`,close:`シートを閉じる`},ratings:{pegi:`PEGI`,esrb:`ESRB`,cero:`CERO`,descriptors:{violence:`暴力表現`,bad_language:`過激な言葉遣い`,fear:`恐怖表現`,gambling:`ギャンブル`,drugs:`薬物表現`,discrimination:`差別表現`,online:`オンライン交流`,in_game_purchases:`ゲーム内課金`}},capabilities:{empty:`このエディションの機能タグは記録されていません。`,playersSingle:`{count} 人プレイ`,playersRange:`{min}–{max} 人プレイ`,groups:{players:`プレイ人数・ネットワーク`,video:`映像・パフォーマンス`,audio:`オーディオ出力`,input:`入力・保存仕様`},items:{single_player:`シングルプレイ`,local_coop:`ローカル協力プレイ`,online_coop:`オンライン協力プレイ`,lan_coop:`LAN協力プレイ`,local_multiplayer:`ローカルマルチプレイ`,online_multiplayer:`オンラインマルチプレイ`,lan_multiplayer:`LANマルチプレイ`,split_or_shared_screen:`画面分割・共有プレイ`,cross_platform_coop:`クロスプラットフォーム協力`,cross_platform_multiplayer:`クロスプラットフォーム対戦`,offline_playable:`100% オフラインプレイ対応`,"4k_ultra_hd":`4K Ultra HD`,ultrawide:`21:9 ウルトラワイド`,hdr10:`HDR10`,dolby_vision:`Dolby Vision`,vrr:`可変リフレッシュレート (VRR)`,ray_tracing:`レイトレーシング`,"60_fps_plus":`60+ FPS`,"120_fps_plus":`120+ FPS`,unlocked_fps:`フレームレート上限なし`,surround_5_1:`5.1ch サラウンド`,surround_7_1:`7.1ch サラウンド`,spatial_sound:`立体音響`,dolby_atmos:`Dolby Atmos`,dts_x:`DTS:X`,controller_full:`コントローラー完全対応`,controller_partial:`コントローラー一部対応`,keyboard_mouse:`キーボード・マウス対応`,dualsense_adaptive_triggers:`DualSense アダプティブトリガー`,dualsense_haptics:`DualSense ハプティックフィードバック`,vibration:`コントローラー振動`,cloud_save_supported:`SaveVault クラウド対応`,cross_save:`クロスセーブ対応`,drm_free:`DRMフリー検証済み`}},languages:{empty:`このボリュームのマニフェストに言語マトリクスがありません。`,language:`言語`,interface:`UI`,audio:`音声`,subtitles:`字幕`,notes:`注記`,activeLocalePin:`現在のUI言語`,supported:`対応`,notSupported:`非対応`},accessibility:{empty:`このタイトルのアクセシビリティ情報は登録されていません。`,moreInfoQr:`アクセシビリティガイド QR`,notesHeading:`アクセシビリティ補足`,groups:{gameplay:`ゲームプレイ`,auditory:`オーディオ`,visual:`ビジュアル`,input:`操作・入力`},items:{difficulty_levels:`複数の難易度設定`,save_anytime:`いつでもセーブ可能`,accessibility_on_launch:`初回起動時のアクセシビリティ設定`,on_demand_tutorials:`チュートリアルの再表示`,pausable:`プレイ中・ムービーの一時停止`,multiple_volume_controls:`項目別の音量調整`,mono_sound:`モノラル音声オプション`,stereo_sound:`ステレオ音声`,surround_sound:`サラウンド音声`,narrated_menus:`メニュー読み上げ`,clear_text:`読みやすいテキスト表示`,large_text:`文字サイズ拡大オプション`,large_and_clear_subtitles:`大きく見やすい字幕`,color_alternatives:`色覚サポート・代替配色`,camera_comfort:`カメラ快適性・画面揺れ軽減`,basic_input_remapping:`基本操作のキー割り当て変更`,full_input_remapping:`全操作の自由な割り当て変更`,stick_inversion:`スティック反転設定`,playable_without_button_holds:`長押し操作なしでプレイ可能`,playable_without_rapid_button_presses:`連打操作なしでプレイ可能`,playable_with_buttons_only:`ボタンのみで操作可能`,playable_with_keyboard_only:`キーボードのみで操作可能`,playable_with_mouse_only:`マウスのみで操作可能`,playable_with_touch_only:`タッチのみで操作可能`,playable_without_motion_controls:`モーション操作なしでプレイ可能`,playable_without_touch_controls:`タッチ操作なしでプレイ可能`,chat_speech_to_text_and_text_to_speech:`チャットの音声文字起こし・読み上げ`,adjustable_input_sensitivity:`入力感度の調整`,single_stick_gameplay:`片側スティックのみでのプレイ対応`}},manage:{baseAndUpdates:`本体・パッチ`,dlcs:`DLC・拡張パック`,mods:`Modパック`,extras:`アーカイブ特典`,saveHistory:`SaveVault 履歴`,versionInstalled:`導入済みバージョン: v{version}`,pendingSupplement:`更新あり: {label} 経由で v{target}`,bfsChain:`更新チェーン: {chain}`,appliedSupplements:`適用済みサプリメント`,noSupplements:`適用済みのサプリメントはありません。`,noDlcs:`検出された DLC パッケージはありません。`,noExtras:`添付された特典（説明書・OST・設定資料）はありません。`,modsStorePath:`Modストア: {path}`,vanillaBackupReady:`_vanilla_backup SHA-256 検証済み`,modActive:`有効`,modDisabled:`無効`,enableMod:`有効化`,disableMod:`無効化`,uninstallMod:`削除`,restoreVanilla:`バニラ状態に復元`,noModsInstalled:`Modレイヤーは展開されていません。元ファイルはクリーンです。`,createSnapshot:`ローカルスナップショット作成`,pinSnapshot:`保護`,unpinSnapshot:`解除`,pinnedBadge:`保護済み`,snapshotWarning:`スナップショットが 500 MB ({size}) を超えています。自動クラウド同期から除外できます。`,excludeAutoSync:`自動同期から除外`,includeAutoSync:`自動同期を有効化`,noSnapshots:`SaveVault のローカルスナップショットはまだありません。`}},mediaViewer:{close:`ビューアーを閉じる`,previous:`前へ`,next:`次へ`,play:`再生`,pause:`一時停止`,mute:`ミュート`,unmute:`ミュート解除`,subtitlesOn:`字幕オン`,subtitlesOff:`字幕オフ`,opticalStagingLocked:`この光学ドライブでステージング実行中のため、直接ストリーミングを制限しています。`,codecFallbackNotice:`動画デコーダーを利用できないため、保存済みポスター画像を表示しています。`,spoilerTitle:`ネタバレを含む可能性があります`,spoilerDesc:`このスクリーンショットはマニフェストでネタバレ保護に設定されています。`,revealSpoiler:`画像を表示する`,bgmDuckedBadge:`BGM音量を自動低下中`},ingest:{titleInstall:`保存メディアからインストール`,titleSupplement:`追加パッチを適用`,targetLibrary:`インストール先ライブラリ`,requiredSpace:`必要容量（ステージング＋導入＋余裕）`,safetyMargin:`10 GiB 安全マージン`,freeSpace:`利用可能な空き容量`,insufficientSpace:`選択したライブラリの空き容量が不足しています。別のライブラリを選択してください。`,stagingRetainedNotice:`中断時も検証済みファイルは .gvm-staging/ に保持され、最初からやり直さずに再開できます。`,overallProgress:`ボリューム全体の進捗`,currentFileProgress:`現在のファイルと SHA-256 ストリーム`,par2Status:`PAR2 整合性`,par2Healthy:`正常（5%以上の冗長ブロックを確認）`,par2Repairing:`par2cmdline-turbo で破損セクタを修復中...`,par2Repaired:`PAR2 による破損修復が完了しました`,par2QueuedForSetRepair:`セット完了後のPAR2修復待ち`,par2RepairingSet:`集約したセットPAR2スライスで修復中...`,par2ScopeSetBadge:`ディスク横断セットPAR2`,par2PolicyCompactBadge:`コンパクト`,par2PolicyShieldedBadge:`シールド`,sectorSkipNotice:`読み取り不能な光学セクター {sectors} 件（{bytes}）をスキップしました。PAR2修復で復元します。`,deferredSetRepairNotice:`全ディスクのステージング完了後に統合PAR2修復を行うため、{count} 件のファイルをキューに入れました。`,virtualChainingNotice:`volumes/ 内に仮想ディスク群を検出 — プロンプトなしで自動連結します。`,discSwapTitle:`次の保存ディスクを挿入してください`,discSwapManualTray:`薄型USBドライブは自動収納できません。ディスクを入れ手動でトレイを閉じてください。`,expectedDisc:`待機中: ディスク {disc} / {total} (Set {setId})`,detectedDisc:`検出: {label}`,mismatchError:`ディスク不一致！Set {actualSet} Disc {actualDisc} が挿入されました（期待値: {expectedSet} Disc {expectedDisc}）。`,insertValidDisc:`正常なディスク {disc} をシミュレート`,insertWrongDisc:`誤ったディスクをシミュレート`,startInstall:`ステージングと導入を開始`,applyUpdateNow:`今すぐ更新（SaveVault保存＋Mod一時退避）`,preloadPatch:`ライブラリキャッシュへパッチを事前読込`,cancelAndRetain:`中断してステージングを保持`,close:`完了`,phases:{preflight:`ライブラリ事前容量チェック`,staging:`順次ステージング＆SHA-256計算`,verifying:`チェックサム検証`,repairing:`PAR2 リカバリ修復`,awaiting_disc:`物理ディスク交換待ち`,chaining_virtual:`仮想ボリューム自動連結 (volumes/)`,installing:`サイレントインストーラー実行中`,applying_supplement:`サプリメントチェーン適用中`,completed:`正常に完了しました`,canceled:`一時停止 — 検証済みデータを保持`,failed:`エラーが発生しました`}},modPack:{title:`キュレーション Modパック導入`,installedVersion:`導入済み: v{version}`,requiredVersion:`対象条件: {constraint}`,versionMismatchTitle:`ゲームバージョンの不一致`,versionMismatchDesc:`この Modパックは {constraint} 向けですが、現在は v{installed} です。強制適用は動作不良の原因になります。`,forceApplyLabel:`理解しました — 自己責任で強制適用する`,tiers:{required:`必須コア`,recommended:`推奨`,optional:`任意`},exclusiveGroup:`排他グループ: {group}`,requiresMod:`依存Mod: {mod}`,saveImpact:`セーブ互換性に影響`,author:`作者`,sourceUrl:`公開元`,operations:`宣言的操作`,metadataAdditions:`カタログ拡張`,applySelected:`選択した Mod を展開`,cancel:`キャンセル`},saveConflict:{title:`SaveVault セーブ競合を検出`,subtitle:`{game} のローカルと {remote} のセーブデータが分岐しています。使用する側を選んでください（破棄側は history/ へ退避されます）。`,localCopy:`ローカル Vault コピー`,cloudCopy:`クラウドスナップショット ({remote})`,timestamp:`更新日時`,deviceId:`デバイス`,size:`合計サイズ`,fileCount:`ファイル数`,useLocal:`ローカルを使用して起動`,useCloud:`クラウドを取得して起動`,cancel:`起動をキャンセル`,archiveNotice:`非破壊ポリシー: 破棄されたデータはリンク前に必ず history/ へ保管されます。`},settings:{title:`ランチャー設定`,sections:{libraries:`ライブラリ・ステージング`,language:`言語・地域`,audioMedia:`オーディオ・メディア`,updates:`更新・サプリメント`,accessibility:`ランチャーアクセシビリティ`,saves:`SaveVault・リモート`,diagnostics:`システム・診断`},libraries:{defaultBadge:`既定`,setDefault:`既定に設定`,freeSpace:`空き {free} / {total}`,stagingUsage:`保持中のステージング: {size}`,clearStaging:`ステージング消去`,safetyMargin:`最小空き容量マージン: {size}`,modStore:`Modストア: {path}`,volumeFoldersTitle:`GVM ボリュームフォルダ`,volumeFoldersHint:`独立した GVM ゲームボリューム (gvm_index.json) を含むローカルフォルダや USB ドライブを追加します。`,scanVolumesBtn:`フォルダを追加してスキャン`,removeScanPath:`削除`},language:{selectorLabel:`表示言語`,autoSystem:`自動（システム設定）`,currentEffective:`現在のロケール: {locale}`,rtlActive:`RTLレイアウト有効 (dir="rtl")`},audioMedia:{bgmVolume:`環境BGM (bgm.ogg)`,sfxVolume:`操作効果音 (UI SFX)`,bgmSuppressed:`BGM減衰中 ({reason})`,trailerAutoplay:`詳細画面でのトレーラー自動再生`,autoplayOff:`オフ`,autoplayMuted:`ミュート再生（推奨）`,autoplayAudio:`音声付きで再生`,reducedMotionLock:`視差効果を減らす設定が有効なため、自動再生はオフに固定されています。`,galleryLruCap:`未導入タイトルのギャラリー LRU 上限`},updates:{unattended:`サプリメント自動適用`,unattendedDesc:`検証済みパッチディスクを確認なしで自動適用します（事前の SaveVault バックアップは常に実行）。`,appUpdates:`アプリケーション更新`,appUpdatesDesc:`GitHub Releases (Minisign 署名検証) — v0.1.0-phase0`,checkNow:`更新を確認`},accessibility:{textScale:`UI テキスト倍率`,scaleNormal:`標準 (100%)`,scaleLarge:`大 (114%)`,scaleXlarge:`特大 (128%)`,highContrast:`高コントラスト境界線・サーフェス`,reducedMotion:`視差効果を減らす（アニメーションと自動再生を無効化）`},saves:{vaultRoot:`ローカル SaveVault パス`,sizeWarning:`500 MB スナップショット警告`,sizeWarningDesc:`大容量アップロード前に非ブロッキング警告を表示します（タイトル別の除外は履歴画面で管理）。`,openRemotes:`クラウドリモート設定 (OpenDAL)`},diagnostics:{portableMode:`ポータブルモード (gvm.portable)`,portableInactive:`標準OSデータパス`,portableActive:`ポータブル (./data/)`,opticalDrives:`検出された光学ドライブ`,sidecars:`同梱・外部ツール`,exportBtn:`診断バンドルを書き出す (.zip)`,redactionNote:`クラウド認証情報、キーリングのトークン、復旧鍵、個人パスは自動的にマスクされます。`,byoNotice:`BYO ポリシー: GVM にはゲーム本体・BIOS・ファームウェア・復号鍵は一切含まれません。`}},remotes:{title:`SaveVault クラウドリモート`,subtitle:`Apache OpenDAL による直接同期 — 外部クラウド同期クライアントは不要です。`,roles:{primary:`プライマリ`,mirror:`ミラー`,archive:`アーカイブ`},encryption:`リモートごとのクライアント暗号化 (E2EE)`,encryptionOffHint:`既定では無効（クラウド上でファイル確認が容易）。`,encryptionOnHint:`アップロード前に暗号化。復旧鍵QRを必ず控えてください。`,showRecoveryQr:`復旧鍵 QR を表示`,recoveryTitle:`復旧鍵 QR ({name})`,lanOnboarding:`LAN モバイル連携 QR`,statusConnected:`接続済み`,statusRetry:`再試行待機`,statusDisabled:`一時停止`,close:`閉じる`},toasts:{volumeMountedSingle:`{label} ({count} タイトル) をマウント — ホーム先頭にピン留め。`,volumeMountedMulti:`{label} ({count} タイトル) をマウント — ライブラリカードへ集約。`,volumeEjected:`{label} を取り出しました。`,installCompleted:`{title} のインストールが完了しました。`,installCanceled:`インストールを中断 — 再開用に検証済みファイルを保持しています。`,supplementApplied:`{title} を v{version} へ更新しました（事前スナップショット保存済み）。`,modsDeployed:`{title} に {count} 個の Mod レイヤーを展開しました。`,vanillaRestored:`_vanilla_backup から {title} のオリジナルファイルを復元しました。`,conflictResolved:`{choice} で競合を解決し、他方をアーカイブしました。`,snapshotPinned:`{title} のスナップショット保護を更新しました。`,autoSyncToggled:`{title} の自動同期設定を更新しました。`,diagnosticsExported:`機密情報をマスクした診断バンドルを出力しました。`,integrityVerified:`SHA-256 と PAR2 の整合性チェックに合格しました。`,errorInsufficientSpace:`空き容量不足（10 GiB の安全マージンが必要です）。`,errorOpticalLocked:`ステージング実行中のため光学ドライブがロックされています。`},devtools:{title:`GVM Phase 0 サンドボックス DevTools`,closeHint:`F9 または L1+R1+Select`,tabs:{scenarios:`シナリオ`,tokens:`トークン・比率`,inspector:`音声・入力`},scenarios:{hardwareTitle:`仮想ハードウェア・メディア`,mountFourPlus:`5タイトル入り BD-R XL をマウント（4+ 折りたたみ確認）`,mountVirtualSet:`volumes/ 4枚組仮想セットをマウント`,mountRetailPs3:`市販 PS3 ディスクをマウント`,mountSupplement:`パッチ収録 CD をマウント`,mountModPack:`Modパック収録 DVD をマウント`,statesTitle:`境界ケース・状態切替`,openConflict:`SaveVault 競合モーダルを開く`,toggleOpticalLock:`光学ステージングロックを切替`,toggleRtlArabic:`アラビア語 (RTL) に即時切替`,resetSandbox:`モックデータを初期化`,ingestSectorSkip:`取り込み: 光学セクタースキップ (セットPAR2)`,ingestQueuedSetRepair:`取り込み: セット修復待ち (ディスク 1/2 交換)`,ingestRepairingSet:`取り込み: 統合セットPAR2修復中`,copyDeepLink:`ディープリンクURLをコピー`,showPreviewBadge:`プレビューバッジを表示`},tokens:{aspectFrame:`アスペクト比シミュレーション`,aspectAuto:`ウィンドウに合わせる`,accentColor:`アクセントカラー`,bgBaseColor:`ベース背景色`,focusRingColor:`フォーカスリング色`,exportJson:`design/tokens.json を出力`,exported:`tokens.json を保存／コピーしました`},inspector:{bgmActive:`再生中の BGM`,bgmVolume:`BGM / SFX 音量`,suppressed:`BGM ダッキング状態`,lastIntent:`直近の操作インテント`,activeGlyph:`現在のボタン表記`}}},xo={app:{title:`Game Vault Mission`,shortName:`GVM`,mockBadge:`SANDBOX`},common:{yes:`是`,no:`否`,on:`开启`,off:`关闭`,none:`无`,unknown:`未知`,loading:`加载中`,close:`关闭`,confirm:`确认`,cancel:`取消`,optional:`可选`,recommended:`推荐`},nav:{home:`主页`,library:`游戏库`,settings:`设置`,eject:`弹出`,mountedCount:`已挂载 {count} 个`,syncWarning:`存档存在冲突`,syncOffline:`离线模式`,syncReady:`SaveVault 已同步`,devtools:`DevTools`,hints:{navigate:`移动`,select:`确认`,back:`返回`,gameSheet:`游戏详情`,options:`选项`,tabs:`切换标签页`,mute:`静音`,subtitles:`字幕`,devtools:`DevTools`},mediaBluray:`Blu-ray`,mediaDvd:`DVD`,mediaCd:`CD`,mediaStorage:`外部存储`},home:{libraryTileTitle:`游戏收藏库`,libraryTileSubtitle:`{total} 款游戏 · {installed} 款已安装 · {archived} 款在归档中`,recentLabel:`最近游玩与已安装`,pinnedBadge:`已置顶`,mountedBadge:`已挂载光盘/卷`,compilationBadge:`合集 · {count} 款游戏`,compilationSummary:`已挂载 {volume}，其中包含 {count} 款归档游戏，可在游戏库中浏览。`,openInLibrary:`在游戏库中查看此卷`,playNow:`开始游戏`,installNow:`从存储卷安装`,resumeInstall:`继续已暂存的安装`,applyUpdate:`更新至 v{version}`,launchDisc:`直接启动光盘`,viewArchive:`查看归档详情`,resolveConflict:`解决存档冲突`,playtimeLabel:`游玩时长`,lastPlayedLabel:`上次游玩`,neverPlayed:`从未游玩`,hoursShort:`{hours} 小时 {minutes} 分`,minutesShort:`{minutes} 分钟`,exploreSheetHint:`按向下键展开游戏详情与媒体库`,allGamesLabel:`全部游戏`,moreShort:`更多`,backToVideo:`视频`},library:{title:`归档收藏库`,searchPlaceholder:`搜索标题、官方编号或开发商...`,allPlatforms:`全部平台`,allStatuses:`全部状态`,statusInstalled:`已安装`,statusMounted:`已挂载`,statusArchived:`归档中`,favoritesOnly:`仅看置顶`,volumeFilter:`当前卷：{label}`,clearVolumeFilter:`清除卷筛选`,sortRecent:`最近游玩`,sortTitle:`标题 (A–Z)`,sortPlaytime:`最多游玩`,sortPlatform:`按平台`,inArchiveBadge:`在归档中`,requiredDisc:`所需光盘：{label}`,resultsCount:`{count} 款`,emptyTitle:`没有匹配的游戏`,emptyDesc:`请调整搜索关键词或状态筛选条件以查看已安装及归档版本。`,viewAll:`全部`,viewPinned:`已置顶`,infoBtn:`信息`,closeInspector:`关闭`,sheetBtn:`详情`,ejectBtn:`弹出`,platformLabel:`平台`,storageLabel:`存储空间`,preservationLabel:`保存状态`,saveVaultLabel:`SaveVault`,saveSynced:`已同步`,saveConflict:`冲突`,verifiedLabel:`已验证`},platforms:{"pc-windows":`PC (Windows)`,"pc-linux":`PC (Linux)`,"sony-ps1":`PlayStation`,"sony-ps2":`PlayStation 2`,"sony-ps3":`PlayStation 3`,"sony-psp":`PSP`,"ms-xbox":`Xbox`,"ms-xbox360":`Xbox 360`,"nintendo-gc":`GameCube`,"nintendo-wii":`Wii`},gameSheet:{tabs:{details:`详情`,capabilities:`特性与规格`,languages:`语言支持`,accessibility:`无障碍功能`,manage:`内容管理`},common:{availableOn:`可用介质`,installSize:`预估体积`,editionCode:`版本标识`,discCount:`{count} 张光盘`,singleDisc:`单卷介质`,releaseDate:`发行日期`,developers:`开发商`,publishers:`发行商`,series:`系列`,genres:`类型`,tags:`标签`,ageRating:`年龄分级`,descriptors:`内容提示`,noDescription:`此存储卷清单未包含编辑简介。`,noAgeRating:`未记录地区年龄分级。`,mediaGallery:`媒体画廊`,screenshots:`游戏截图`,trailers:`宣传片`,spoilerWarning:`剧透警告`,openViewer:`查看大图`,opticalLockNotice:`光驱正在执行暂存复制，已锁定直接播放光盘视频。`,playTrailer:`播放预告片`,trailerFallback:`封面替代显示`,addedByMod:`由 Mod 添加：{name}`,addedBySupplement:`由补丁卷添加：{name}`,pinFavorite:`置顶到主页`,unpinFavorite:`取消置顶`,launchProfile:`启动配置`,verifyIntegrity:`校验完整性`,ejectVolume:`弹出存储卷`,openModPacks:`配置 Mod 合集`,close:`关闭详情`},ratings:{pegi:`PEGI`,esrb:`ESRB`,cero:`CERO`,descriptors:{violence:`暴力`,bad_language:`粗俗语言`,fear:`恐怖元素`,gambling:`赌博内容`,drugs:`药物提及`,discrimination:`歧视内容`,online:`在线互动`,in_game_purchases:`游戏内购`}},capabilities:{empty:`此版本未记录硬件或玩法特性标签。`,playersSingle:`{count} 位玩家`,playersRange:`{min}–{max} 位玩家`,groups:{players:`玩家与联机`,video:`画面与性能`,audio:`音频输出`,input:`输入与保存特性`},items:{single_player:`单人游戏`,local_coop:`本地合作`,online_coop:`在线合作`,lan_coop:`局域网合作`,local_multiplayer:`本地多人`,online_multiplayer:`在线多人`,lan_multiplayer:`局域网多人`,split_or_shared_screen:`分屏 / 同屏`,cross_platform_coop:`跨平台合作`,cross_platform_multiplayer:`跨平台多人`,offline_playable:`100% 离线可玩`,"4k_ultra_hd":`4K 超高清`,ultrawide:`21:9 超宽屏`,hdr10:`HDR10`,dolby_vision:`杜比视界`,vrr:`可变刷新率 (VRR)`,ray_tracing:`光线追踪`,"60_fps_plus":`60+ FPS`,"120_fps_plus":`120+ FPS`,unlocked_fps:`不锁帧率`,surround_5_1:`5.1 环绕声`,surround_7_1:`7.1 环绕声`,spatial_sound:`空间音频`,dolby_atmos:`杜比全景声`,dts_x:`DTS:X`,controller_full:`完全支持手柄`,controller_partial:`部分支持手柄`,keyboard_mouse:`键盘与鼠标`,dualsense_adaptive_triggers:`DualSense 自适应扳机`,dualsense_haptics:`DualSense 触觉反馈`,vibration:`手柄震动`,cloud_save_supported:`支持 SaveVault 云同步`,cross_save:`跨平台存档`,drm_free:`已验证无 DRM`}},languages:{empty:`此卷清单中未声明语言支持矩阵。`,language:`语言`,interface:`界面`,audio:`语音`,subtitles:`字幕`,notes:`备注`,activeLocalePin:`当前界面语言`,supported:`支持`,notSupported:`不支持`},accessibility:{empty:`此游戏暂未记录无障碍特性。`,moreInfoQr:`无障碍指南二维码`,notesHeading:`无障碍说明`,groups:{gameplay:`游戏玩法`,auditory:`音频辅助`,visual:`视觉辅助`,input:`操作输入`},items:{difficulty_levels:`多档难度选择`,save_anytime:`随时保存进度`,accessibility_on_launch:`启动时配置无障碍选项`,on_demand_tutorials:`按需重温教程`,pausable:`随时暂停游戏与过场`,multiple_volume_controls:`独立音量控制`,mono_sound:`单声道音频选项`,stereo_sound:`立体声音频`,surround_sound:`环绕声`,narrated_menus:`菜单语音朗读`,clear_text:`清晰文本排版`,large_text:`大字体选项`,large_and_clear_subtitles:`大号清晰字幕`,color_alternatives:`色盲 / 色彩替代方案`,camera_comfort:`镜头舒适模式 / 减弱晃动`,basic_input_remapping:`基础按键重映射`,full_input_remapping:`完整按键自定义`,stick_inversion:`摇杆轴向反转`,playable_without_button_holds:`无需长按即可游玩`,playable_without_rapid_button_presses:`无需快速连击即可游玩`,playable_with_buttons_only:`仅用按键即可游玩`,playable_with_keyboard_only:`仅用键盘即可游玩`,playable_with_mouse_only:`仅用鼠标即可游玩`,playable_with_touch_only:`仅用触控即可游玩`,playable_without_motion_controls:`无需体感控制即可游玩`,playable_without_touch_controls:`无需触控操作即可游玩`,chat_speech_to_text_and_text_to_speech:`聊天语音转文字与文本转语音`,adjustable_input_sensitivity:`可调输入灵敏度`,single_stick_gameplay:`单摇杆操作模式`}},manage:{baseAndUpdates:`本体与更新`,dlcs:`DLC 与扩展`,mods:`Mod 整合包`,extras:`归档附赠内容`,saveHistory:`SaveVault 快照历史`,versionInstalled:`已安装版本：v{version}`,pendingSupplement:`可用更新：通过 {label} 升级至 v{target}`,bfsChain:`补丁升级链：{chain}`,appliedSupplements:`已应用的补丁卷`,noSupplements:`尚未应用任何补丁卷。`,noDlcs:`未检测到此版本的 DLC 包。`,noExtras:`无附赠内容（说明书、原声带、设定集）。`,modsStorePath:`Mod 仓库：{path}`,vanillaBackupReady:`_vanilla_backup 已通过 SHA-256 校验`,modActive:`已启用`,modDisabled:`已禁用`,enableMod:`启用`,disableMod:`禁用`,uninstallMod:`卸载`,restoreVanilla:`恢复纯净原版`,noModsInstalled:`未部署任何 Mod 层，游戏本体文件保持纯净。`,createSnapshot:`创建本地快照`,pinSnapshot:`保护`,unpinSnapshot:`取消保护`,pinnedBadge:`受保护`,snapshotWarning:`快照超过 500 MB ({size})，建议将其排除在自动云同步外。`,excludeAutoSync:`排除自动同步`,includeAutoSync:`启用自动同步`,noSnapshots:`尚无本地 SaveVault 快照。`}},mediaViewer:{close:`关闭预览`,previous:`上一项`,next:`下一项`,play:`播放`,pause:`暂停`,mute:`静音`,unmute:`取消静音`,subtitlesOn:`字幕已开启`,subtitlesOff:`字幕已关闭`,opticalStagingLocked:`当前光驱正在执行暂存任务，已暂停直接播放光盘视频。`,codecFallbackNotice:`当前环境不支持此视频编码硬件解码 —— 已降级显示归档海报。`,spoilerTitle:`可能包含剧情剧透`,spoilerDesc:`该截图在卷清单中标记了剧透保护。`,revealSpoiler:`查看截图`,bgmDuckedBadge:`环境音乐已自动压低`},ingest:{titleInstall:`从归档存储卷安装`,titleSupplement:`应用增量补丁卷`,targetLibrary:`目标游戏库`,requiredSpace:`所需空间（暂存 + 安装 + 预留）`,safetyMargin:`10 GiB 安全余量`,freeSpace:`可用剩余空间`,insufficientSpace:`目标游戏库剩余空间不足。请选择其他库或清理旧暂存。`,stagingRetainedNotice:`取消或失败时，已校验的暂存文件会保留在 .gvm-staging/ 中以便断点续传。`,overallProgress:`存储卷总进度`,currentFileProgress:`当前文件与 SHA-256 流式校验`,par2Status:`PAR2 纠错完整性`,par2Healthy:`健康（已验证 ≥ 5% 冗余恢复块）`,par2Repairing:`正在通过 par2cmdline-turbo 修复受损扇区...`,par2Repaired:`已通过 PAR2 完整修复受损数据`,par2QueuedForSetRepair:`已排队等待整套光盘 PAR2 修复`,par2RepairingSet:`正在使用汇总的整套 PAR2 分片进行修复...`,par2ScopeSetBadge:`跨盘整套 PAR2`,par2PolicyCompactBadge:`紧凑`,par2PolicyShieldedBadge:`强化防护`,sectorSkipNotice:`已跳过 {sectors} 个不可读光盘扇区（{bytes}）；PAR2 恢复将重建缺失数据。`,deferredSetRepairNotice:`已将 {count} 个文件加入队列，待整套所有光盘暂存完成后执行统一跨盘 PAR2 修复。`,virtualChainingNotice:`已在 volumes/ 中识别全部虚拟分卷 —— 将自动静默连续读取。`,discSwapTitle:`请插入下一张归档光盘`,discSwapManualTray:`超薄 USB 光驱无法自动合仓。请放入光盘并手动推回托盘。`,expectedDisc:`等待介质：第 {disc} / {total} 盘（套装 {setId}）`,detectedDisc:`已识别：{label}`,mismatchError:`介质不匹配！识别到套装 {actualSet} 第 {actualDisc} 盘，但期望 {expectedSet} 第 {expectedDisc} 盘。`,insertValidDisc:`模拟插入正确光盘 {disc}`,insertWrongDisc:`模拟插入错误光盘`,startInstall:`开始暂存并安装`,applyUpdateNow:`立即更新（自动备份存档并重整 Mod）`,preloadPatch:`预加载补丁至库缓存`,cancelAndRetain:`取消并保留暂存文件`,close:`完成`,phases:{preflight:`安装前空间预检`,staging:`顺序复制与 SHA-256 校验`,verifying:`核对文件校验和`,repairing:`PAR2 数据修复`,awaiting_disc:`等待更换物理光盘`,chaining_virtual:`静默衔接虚拟卷 (volumes/)`,installing:`正在执行静默安装`,applying_supplement:`正在应用补丁链`,completed:`已成功完成`,canceled:`已暂停 —— 已校验文件已保留`,failed:`执行失败`}},modPack:{title:`精选 Mod 包安装器`,installedVersion:`当前游戏版本：v{version}`,requiredVersion:`兼容要求：{constraint}`,versionMismatchTitle:`游戏版本不匹配`,versionMismatchDesc:`此 Mod 包要求 {constraint}，而当前已安装版本为 v{installed}。强制应用可能导致异常。`,forceApplyLabel:`我已了解风险 —— 强制应用`,tiers:{required:`核心必选`,recommended:`推荐配置`,optional:`可选扩展`},exclusiveGroup:`互斥组：{group}`,requiresMod:`前置依赖：{mod}`,saveImpact:`影响存档兼容性`,author:`作者`,sourceUrl:`来源`,operations:`声明式操作`,metadataAdditions:`目录元数据扩充`,applySelected:`部署所选 Mod`,cancel:`取消`},saveConflict:{title:`检测到 SaveVault 存档冲突`,subtitle:`{game} 的本地存档与 {remote} 出现分歧。请选择用于启动的版本，另一份将安全归档至 history/。`,localCopy:`本地保险库副本`,cloudCopy:`云端快照 ({remote})`,timestamp:`修改时间`,deviceId:`设备标识`,size:`总大小`,fileCount:`文件数`,useLocal:`保留本地并启动`,useCloud:`拉取云端并启动`,cancel:`取消启动`,archiveNotice:`非破坏性策略：被舍弃的版本会在链接前完整保存至 history/。`},settings:{title:`启动器设置`,sections:{libraries:`游戏库与暂存`,language:`语言与地区`,audioMedia:`音频与媒体`,updates:`更新与补丁卷`,accessibility:`界面无障碍`,saves:`SaveVault 与云端`,diagnostics:`系统与诊断`},libraries:{defaultBadge:`默认`,setDefault:`设为默认`,freeSpace:`可用 {free} / 共 {total}`,stagingUsage:`保留的暂存占用：{size}`,clearStaging:`清理暂存`,safetyMargin:`最小空间安全余量：{size}`,modStore:`Mod 仓库：{path}`,volumeFoldersTitle:`GVM 卷文件夹`,volumeFoldersHint:`添加包含独立 GVM 游戏卷 (gvm_index.json) 的本地文件夹、USB 驱动器或光盘。`,scanVolumesBtn:`添加并扫描卷文件夹`,removeScanPath:`移除`},language:{selectorLabel:`界面语言`,autoSystem:`自动（跟随系统）`,currentEffective:`当前生效语言：{locale}`,rtlActive:`已激活 RTL 布局 (dir="rtl")`},audioMedia:{bgmVolume:`背景氛围音乐 (bgm.ogg)`,sfxVolume:`主机界面音效 (UI SFX)`,bgmSuppressed:`BGM 已自动闪避 ({reason})`,trailerAutoplay:`详情页预告片自动播放`,autoplayOff:`关闭`,autoplayMuted:`静音播放（推荐）`,autoplayAudio:`开启声音`,reducedMotionLock:`开启减弱动态效果时，自动播放强制关闭。`,galleryLruCap:`未安装游戏画廊 LRU 缓存上限`},updates:{unattended:`无人值守自动打补丁`,unattendedDesc:`插入已校验的补丁盘时自动应用更新（仍会在更新前创建 SaveVault 快照）。`,appUpdates:`应用程序更新`,appUpdatesDesc:`GitHub Releases (Minisign 签名校验) — v0.1.0-phase0`,checkNow:`检查更新`},accessibility:{textScale:`界面文字缩放`,scaleNormal:`默认 (100%)`,scaleLarge:`大号 (114%)`,scaleXlarge:`超大 (128%)`,highContrast:`高对比度边框与面板`,reducedMotion:`减弱动态效果（禁用过渡动画与自动播放）`},saves:{vaultRoot:`本地 SaveVault 根目录`,sizeWarning:`500 MB 快照体积提醒`,sizeWarningDesc:`上传大体积存档前弹出非阻断提醒；可在历史记录中按游戏排除自动同步。`,openRemotes:`配置云端存储目标 (OpenDAL)`},diagnostics:{portableMode:`便携模式 (gvm.portable)`,portableInactive:`标准系统数据路径`,portableActive:`便携模式 (./data/)`,opticalDrives:`已检测到的光驱`,sidecars:`内置与外部工具`,exportBtn:`导出诊断日志包 (.zip)`,redactionNote:`云端凭证、密钥环令牌、恢复密钥及个人隐私路径均会自动脱敏。`,byoNotice:`自备文件 (BYO) 声明：GVM 不包含任何受版权保护的游戏、BIOS、固件或解密密钥。`}},remotes:{title:`SaveVault 云端存储源`,subtitle:`由 Apache OpenDAL 驱动直连同步 —— 无需安装任何第三方网盘客户端。`,roles:{primary:`主存储`,mirror:`镜像`,archive:`冷归档`},encryption:`独立客户端加密 (E2EE)`,encryptionOffHint:`默认关闭，便于云端直接明文浏览。`,encryptionOnHint:`上传前本地加密，请务必导出恢复密钥二维码。`,showRecoveryQr:`显示恢复密钥二维码`,recoveryTitle:`恢复密钥二维码 ({name})`,lanOnboarding:`局域网扫码配对二维码`,statusConnected:`已连接`,statusRetry:`等待重试队列`,statusDisabled:`已暂停`,close:`关闭`},toasts:{volumeMountedSingle:`已挂载 {label}（{count} 款游戏）—— 已置顶到主页。`,volumeMountedMulti:`已挂载 {label}（{count} 款游戏）—— 已折叠为游戏库入口卡片。`,volumeEjected:`已弹出 {label}。`,installCompleted:`{title} 安装完成。`,installCanceled:`安装已暂停 —— 已校验文件保留在暂存区供续传。`,supplementApplied:`{title} 已更新至 v{version}（已保留更新前快照）。`,modsDeployed:`已为 {title} 部署 {count} 个 Mod 层。`,vanillaRestored:`已从 _vanilla_backup 恢复 {title} 的纯净原版文件。`,conflictResolved:`已采用 {choice} 解决冲突，旧副本已归档。`,snapshotPinned:`已更新 {title} 的快照保护状态。`,autoSyncToggled:`已更新 {title} 的自动同步排除设置。`,diagnosticsExported:`已导出脱敏诊断包（不含任何密钥）。`,integrityVerified:`SHA-256 与 PAR2 校验全部通过。`,errorInsufficientSpace:`游戏库剩余空间不足（需保留 10 GiB 安全余量）。`,errorOpticalLocked:`暂存进行中，光驱当前已被锁定。`},devtools:{title:`GVM Phase 0 沙盒 DevTools`,closeHint:`F9 或 L1+R1+Select`,tabs:{scenarios:`模拟场景`,tokens:`令牌与比例`,inspector:`音频与输入`},scenarios:{hardwareTitle:`模拟硬件与存储卷`,mountFourPlus:`挂载 5 游戏 BD-R XL 合集（验证 4+ 折叠）`,mountVirtualSet:`挂载 volumes/ 4 盘虚拟套装`,mountRetailPs3:`挂载正版 PS3 光盘`,mountSupplement:`挂载增量补丁 CD`,mountModPack:`挂载 Mod 合集 DVD`,statesTitle:`边界情况与状态`,openConflict:`触发 SaveVault 冲突弹窗`,toggleOpticalLock:`切换光驱暂存锁定`,toggleRtlArabic:`实时切换至阿拉伯语 (RTL)`,resetSandbox:`重置沙盒测试数据`,ingestSectorSkip:`导入：光盘扇区跳过（整套 PAR2）`,ingestQueuedSetRepair:`导入：整套修复排队中（换盘 1/2）`,ingestRepairingSet:`导入：统一跨盘 PAR2 修复中`,copyDeepLink:`复制直达链接 (Deep-Link)`,showPreviewBadge:`显示预览构建徽章`},tokens:{aspectFrame:`画幅比例模拟`,aspectAuto:`跟随窗口`,accentColor:`强调色`,bgBaseColor:`主画布底色`,focusRingColor:`焦点框颜色`,exportJson:`导出 design/tokens.json`,exported:`tokens.json 已下载 / 复制`},inspector:{bgmActive:`当前 BGM 曲目`,bgmVolume:`BGM / SFX 音量`,suppressed:`BGM 压低状态`,lastIntent:`最近输入意图`,activeGlyph:`当前按键图标集`}}},So={app:{title:`Game Vault Mission`,shortName:`GVM`,mockBadge:`بيئة تجريبية`},common:{yes:`نعم`,no:`لا`,on:`مفعّل`,off:`معطّل`,none:`لا شيء`,unknown:`غير معروف`,loading:`جارٍ التحميل`,close:`إغلاق`,confirm:`تأكيد`,cancel:`إلغاء`,optional:`اختياري`,recommended:`موصى به`},nav:{home:`الرئيسية`,library:`المكتبة`,settings:`الإعدادات`,eject:`إخراج`,mountedCount:`{count} موصول`,syncWarning:`تعارض في الحفظ`,syncOffline:`وضع عدم الاتصال`,syncReady:`تمت مزامنة SaveVault`,devtools:`أدوات التطوير`,hints:{navigate:`تنقل`,select:`اختيار`,back:`رجوع`,gameSheet:`بطاقة اللعبة`,options:`خيارات`,tabs:`تبديل التبويب`,mute:`كتم الصوت`,subtitles:`الترجمة`,devtools:`أدوات التطوير`},mediaBluray:`Blu-ray`,mediaDvd:`DVD`,mediaCd:`CD`,mediaStorage:`تخزين خارجي`},home:{libraryTileTitle:`مكتبة الألعاب`,libraryTileSubtitle:`{total} عناوين · {installed} مثبتة · {archived} في الأرشيف`,recentLabel:`المثبتة والمشغّلة حديثاً`,pinnedBadge:`مثبت`,mountedBadge:`وحدة تخزين موصولة`,compilationBadge:`تجميعة · {count} عناوين`,compilationSummary:`تم توصيل {volume} مع {count} عناوين محفوظة جاهزة في المكتبة.`,openInLibrary:`فتح الوحدة في المكتبة`,playNow:`تشغيل`,installNow:`التثبيت من الوحدة`,resumeInstall:`استئناف التثبيت المحفوظ`,applyUpdate:`التحديث إلى v{version}`,launchDisc:`تشغيل القرص`,viewArchive:`عرض تفاصيل الأرشيف`,resolveConflict:`حل تعارض الحفظ`,playtimeLabel:`مدة اللعب`,lastPlayedLabel:`آخر تشغيل`,neverPlayed:`لم يُلعب بعد`,hoursShort:`{hours} س {minutes} د`,minutesShort:`{minutes} د`,exploreSheetHint:`اضغط للأسفل لبطاقة اللعبة والمعرض`,allGamesLabel:`جميع الألعاب`,moreShort:`المزيد`,backToVideo:`فيديو`},library:{title:`مكتبة الحفظ والأرشفة`,searchPlaceholder:`ابحث عن العناوين أو الرموز أو المطورين...`,allPlatforms:`جميع المنصات`,allStatuses:`جميع الحالات`,statusInstalled:`مثبت`,statusMounted:`موصول`,statusArchived:`في الأرشيف`,favoritesOnly:`المثبتة فقط`,volumeFilter:`الوحدة: {label}`,clearVolumeFilter:`إزالة تصفية الوحدة`,sortRecent:`المشغّلة حديثاً`,sortTitle:`العنوان (أ–ي)`,sortPlaytime:`الأكثر لعباً`,sortPlatform:`المنصة`,inArchiveBadge:`في الأرشيف`,requiredDisc:`القرص: {label}`,resultsCount:`{count} عناوين`,emptyTitle:`لا توجد عناوين مطابقة`,emptyDesc:`عدّل معايير البحث أو التصفية لعرض الإصدارات المؤرشفة والمثبتة.`,viewAll:`الكل`,viewPinned:`المثبتة`,infoBtn:`معلومات`,closeInspector:`إغلاق`,sheetBtn:`البطاقة`,ejectBtn:`إخراج`,platformLabel:`المنصة`,storageLabel:`التخزين`,preservationLabel:`الحفظ`,saveVaultLabel:`SaveVault`,saveSynced:`متزامن`,saveConflict:`تعارض`,verifiedLabel:`تم التحقق`},platforms:{"pc-windows":`PC (Windows)`,"pc-linux":`PC (Linux)`,"sony-ps1":`PlayStation`,"sony-ps2":`PlayStation 2`,"sony-ps3":`PlayStation 3`,"sony-psp":`PSP`,"ms-xbox":`Xbox`,"ms-xbox360":`Xbox 360`,"nintendo-gc":`GameCube`,"nintendo-wii":`Wii`},gameSheet:{tabs:{details:`التفاصيل`,capabilities:`القدرات`,languages:`اللغات`,accessibility:`إمكانية الوصول`,manage:`إدارة المحتوى`},common:{availableOn:`متاح على`,installSize:`الحجم التقديري`,editionCode:`معرّف الإصدار`,discCount:`{count} أقراص`,singleDisc:`وحدة مفردة`,releaseDate:`تاريخ الإصدار`,developers:`المطورون`,publishers:`الناشرون`,series:`السلسلة`,genres:`التصنيفات`,tags:`الوسوم`,ageRating:`التصنيف العمري`,descriptors:`مؤشرات المحتوى`,noDescription:`لم يُدرج وصف تحريري في بيان هذا القرص.`,noAgeRating:`لا يوجد تصنيف عمري إقليمي مسجل.`,mediaGallery:`معرض الوسائط`,screenshots:`لقطات الشاشة`,trailers:`العروض الترويجية`,spoilerWarning:`حرق أحداث`,openViewer:`معاينة`,opticalLockNotice:`تم إيقاف البث المباشر من القرص الضوئي مؤقتاً أثناء النسخ المرحلي.`,playTrailer:`تشغيل العرض`,trailerFallback:`ملصق بديل`,addedByMod:`أُضيف عبر التعديل: {name}`,addedBySupplement:`أُضيف عبر الملحق: {name}`,pinFavorite:`تثبيت في الرئيسية`,unpinFavorite:`إلغاء التثبيت`,launchProfile:`ملف التشغيل`,verifyIntegrity:`التحقق من السلامة`,ejectVolume:`إخراج الوحدة`,openModPacks:`تهيئة حزمة التعديلات`,close:`إغلاق البطاقة`},ratings:{pegi:`PEGI`,esrb:`ESRB`,cero:`CERO`,descriptors:{violence:`عنف`,bad_language:`ألفاظ نابية`,fear:`خوف / رعب`,gambling:`مقامرة`,drugs:`مواد مخدرة`,discrimination:`تمييز`,online:`تفاعل عبر الإنترنت`,in_game_purchases:`مشتريات داخل اللعبة`}},capabilities:{empty:`لم تُسجّل قدرات عتاد أو لعب لهذا الإصدار.`,playersSingle:`لاعب واحد ({count})`,playersRange:`{min}–{max} لاعبين`,groups:{players:`اللاعبون والشبكة`,video:`الفيديو والأداء`,audio:`مخرج الصوت`,input:`التحكم والحفظ`},items:{single_player:`لاعب فردي`,local_coop:`تعاوني محلي`,online_coop:`تعاوني عبر الشبكة`,lan_coop:`تعاوني عبر الشبكة المحلية`,local_multiplayer:`لعب جماعي محلي`,online_multiplayer:`لعب جماعي عبر الشبكة`,lan_multiplayer:`لعب جماعي محلي LAN`,split_or_shared_screen:`شاشة مقسمة / مشتركة`,cross_platform_coop:`تعاون عبر المنصات`,cross_platform_multiplayer:`لعب جماعي عبر المنصات`,offline_playable:`قابل للعب دون اتصال 100%`,"4k_ultra_hd":`دقة 4K Ultra HD`,ultrawide:`شاشة عريضة 21:9`,hdr10:`HDR10`,dolby_vision:`Dolby Vision`,vrr:`معدل تحديث متغير (VRR)`,ray_tracing:`تتبع الأشعة`,"60_fps_plus":`60+ إطار/ث`,"120_fps_plus":`120+ إطار/ث`,unlocked_fps:`معدل إطارات غير مقيد`,surround_5_1:`صوت محيطي 5.1`,surround_7_1:`صوت محيطي 7.1`,spatial_sound:`صوت مكاني`,dolby_atmos:`Dolby Atmos`,dts_x:`DTS:X`,controller_full:`دعم كامل ليد التحكم`,controller_partial:`دعم جزئي ليد التحكم`,keyboard_mouse:`لوحة المفاتيح والفأرة`,dualsense_adaptive_triggers:`أزرار DualSense التكيفية`,dualsense_haptics:`اهتزازات DualSense اللمسية`,vibration:`اهتزاز يد التحكم`,cloud_save_supported:`يدعم سحابة SaveVault`,cross_save:`حفظ مشترك عبر المنصات`,drm_free:`موثق خلوه من قيود DRM`}},languages:{empty:`لم تُعلن مصفوفة لغات في بيان هذه الوحدة.`,language:`اللغة`,interface:`الواجهة`,audio:`الصوت`,subtitles:`الترجمة`,notes:`ملاحظات`,activeLocalePin:`اللغة النشطة`,supported:`مدعوم`,notSupported:`غير متاح`},accessibility:{empty:`لم تُسجّل ميزات إمكانية وصول لهذا العنوان.`,moreInfoQr:`رمز QR لدليل الوصول`,notesHeading:`ملاحظات إمكانية الوصول`,groups:{gameplay:`أسلوب اللعب`,auditory:`الصوت`,visual:`الرؤية`,input:`الإدخال والتحكم`},items:{difficulty_levels:`مستويات صعوبة متعددة`,save_anytime:`الحفظ في أي وقت`,accessibility_on_launch:`إعدادات الوصول عند التشغيل`,on_demand_tutorials:`شروحات تعليمية عند الطلب`,pausable:`إمكانية إيقاف اللعب والمشاهد`,multiple_volume_controls:`عناصر تحكم منفصلة بمستوى الصوت`,mono_sound:`خيار الصوت الأحادي`,stereo_sound:`صوت ستيريو`,surround_sound:`صوت محيطي`,narrated_menus:`قوائم مسموعة`,clear_text:`نص واضح القراءة`,large_text:`خيار تكبير النص`,large_and_clear_subtitles:`ترجمات كبيرة وواضحة`,color_alternatives:`بدائل ألوان لعمى الألوان`,camera_comfort:`راحة الكاميرا وتقليل الاهتزاز`,basic_input_remapping:`إعادة تعيين أساسية للأزرار`,full_input_remapping:`إعادة تعيين كاملة للأزرار`,stick_inversion:`عكس محاور عصا التحكم`,playable_without_button_holds:`قابل للعب دون الضغط المطوّل`,playable_without_rapid_button_presses:`قابل للعب دون النقر السريع`,playable_with_buttons_only:`قابل للعب بالأزرار فقط`,playable_with_keyboard_only:`قابل للعب بلوحة المفاتيح فقط`,playable_with_mouse_only:`قابل للعب بالفأرة فقط`,playable_with_touch_only:`قابل للعب باللمس فقط`,playable_without_motion_controls:`قابل للعب دون تحكم حركي`,playable_without_touch_controls:`قابل للعب دون تحكم لمسي`,chat_speech_to_text_and_text_to_speech:`تحويل الكلام لنص والعكس في الدردشة`,adjustable_input_sensitivity:`حساسية إدخال قابلة للتعديل`,single_stick_gameplay:`اللعب بعصا تحكم واحدة`}},manage:{baseAndUpdates:`الأساس والتحديثات`,dlcs:`الإضافات والمحتوى الإضافي`,mods:`حزم التعديلات`,extras:`مرفقات الأرشيف`,saveHistory:`سجل SaveVault`,versionInstalled:`الإصدار المثبت: v{version}`,pendingSupplement:`تحديث متاح: v{target} عبر {label}`,bfsChain:`سلسلة التحديث: {chain}`,appliedSupplements:`الملحقات المطبّقة`,noSupplements:`لم تُطبّق أي ملحقات بعد.`,noDlcs:`لا توجد حزم إضافية لهذا الإصدار.`,noExtras:`لا توجد مرفقات أرشيفية (كتيبات، موسيقى، كتب فنية).`,modsStorePath:`مخزن التعديلات: {path}`,vanillaBackupReady:`تم التحقق من _vanilla_backup عبر SHA-256`,modActive:`نشط`,modDisabled:`معطّل`,enableMod:`تفعيل`,disableMod:`تعطيل`,uninstallMod:`إزالة`,restoreVanilla:`استعادة النسخة الأصلية`,noModsInstalled:`لا توجد طبقات تعديل منشورة. الملفات الأصلية سليمة.`,createSnapshot:`إنشاء لقطة محلية`,pinSnapshot:`تثبيت`,unpinSnapshot:`إلغاء التثبيت`,pinnedBadge:`محمية`,snapshotWarning:`يتجاوز حجم اللقطة 500 ميغابايت ({size}). يمكنك استبعادها من الرفع التلقائي.`,excludeAutoSync:`استبعاد من المزامنة التلقائية`,includeAutoSync:`تفعيل المزامنة التلقائية`,noSnapshots:`لم تُنشأ لقطات SaveVault محلية بعد.`}},mediaViewer:{close:`إغلاق العارض`,previous:`السابق`,next:`التالي`,play:`تشغيل`,pause:`إيقاف مؤقت`,mute:`كتم الصوت`,unmute:`إعادة الصوت`,subtitlesOn:`الترجمة مفعّلة`,subtitlesOff:`الترجمة معطّلة`,opticalStagingLocked:`تم إيقاف البث المباشر من القرص الضوئي مؤقتاً أثناء النسخ المرحلي.`,codecFallbackNotice:`وحدة فك الترميز غير متوفرة — يتم عرض صورة الملصق المؤرشفة.`,spoilerTitle:`احتمال حرق للأحداث`,spoilerDesc:`هذه اللقطة موسومة بحماية من حرق الأحداث في بيان الوحدة.`,revealSpoiler:`إظهار اللقطة`,bgmDuckedBadge:`تم خفض موسيقى الخلفية`},ingest:{titleInstall:`التثبيت من وحدة الحفظ`,titleSupplement:`تطبيق رقعة تحديث إضافية`,targetLibrary:`المكتبة المستهدفة`,requiredSpace:`المطلوب (نسخ مرحلي + تثبيت + هامش)`,safetyMargin:`هامش أمان 10 GiB`,freeSpace:`المساحة الحرة المتوفرة`,insufficientSpace:`المساحة غير كافية في المكتبة المحددة. اختر مكتبة أخرى أو امسح النسخ المرحلي.`,stagingRetainedNotice:`تُحفظ الملفات المحققة في .gvm-staging/ عند الإلغاء لاستئناف التثبيت متعدد الأقراص.`,overallProgress:`التقدم الإجمالي للوحدة`,currentFileProgress:`الملف الحالي وتدفق SHA-256`,par2Status:`سلامة PAR2`,par2Healthy:`سليم (تم التحقق من تكرار ≥ 5%)`,par2Repairing:`جارٍ استرداد القطاعات التالفة عبر par2cmdline-turbo...`,par2Repaired:`تم إصلاح القطاعات بنجاح عبر PAR2`,par2QueuedForSetRepair:`في قائمة الانتظار لإصلاح PAR2 بعد اكتمال المجموعة`,par2RepairingSet:`جارٍ الإصلاح باستخدام شرائح PAR2 المجمّعة للمجموعة...`,par2ScopeSetBadge:`PAR2 مشترك عبر أقراص المجموعة`,par2PolicyCompactBadge:`مضغوط`,par2PolicyShieldedBadge:`محصّن`,sectorSkipNotice:`تم تجاوز {sectors} قطاعًا ضوئيًا غير قابل للقراءة ({bytes})؛ سيستعيد PAR2 البيانات المفقودة.`,deferredSetRepairNotice:`تمت جدولة {count} ملف لإصلاح PAR2 الموحّد عبر الأقراص فور تجهيز جميع أقراص المجموعة.`,virtualChainingNotice:`تم اكتشاف المجلدات الافتراضية داخل volumes/ — تسلسل تلقائي دون مطالبات.`,discSwapTitle:`أدخل قرص الحفظ التالي`,discSwapManualTray:`محركات USB النحيفة لا تُغلق تلقائياً. أدخل القرص وأغلق الدرج يدوياً.`,expectedDisc:`المتوقع: القرص {disc} من {total} (المجموعة {setId})`,detectedDisc:`المكتشف: {label}`,mismatchError:`تعارض في القرص! تم اكتشاف المجموعة {actualSet} قرص {actualDisc} بدلاً من {expectedSet} قرص {expectedDisc}.`,insertValidDisc:`محاكاة قرص صالح {disc}`,insertWrongDisc:`محاكاة قرص خاطئ`,startInstall:`بدء النسخ المرحلي والتثبيت`,applyUpdateNow:`التحديث الآن (لقطة SaveVault + تصفية التعديلات)`,preloadPatch:`تحميل الرقعة مسبقاً في ذاكرة المكتبة`,cancelAndRetain:`إلغاء مع الاحتفاظ بالملفات المرحلية`,close:`تم`,phases:{preflight:`الفحص المسبق للمكتبة`,staging:`نسخ متسلسل وتحقق SHA-256`,verifying:`التحقق من بصمات الملفات`,repairing:`إصلاح PAR2`,awaiting_disc:`بانتظار تبديل القرص الفعلي`,chaining_virtual:`تسلسل افتراضي صامت (volumes/)`,installing:`تنفيذ المثبّت الصامت`,applying_supplement:`تطبيق سلسلة التحديثات`,completed:`اكتمل بنجاح`,canceled:`متوقف مؤقتاً — تم حفظ الملفات المحققة`,failed:`فشل`}},modPack:{title:`مثبّت حزمة التعديلات المنتقاة`,installedVersion:`المثبتة: v{version}`,requiredVersion:`الشرط: {constraint}`,versionMismatchTitle:`عدم تطابق إصدار اللعبة`,versionMismatchDesc:`تستهدف الحزمة {constraint} بينما الإصدار المثبت هو v{installed}. التطبيق القسري قد يسبب مشاكل.`,forceApplyLabel:`أفهم ذلك — فرض التطبيق على مسؤوليتي`,tiers:{required:`أساسي مطلوب`,recommended:`موصى به`,optional:`اختياري`},exclusiveGroup:`مجموعة حصرية: {group}`,requiresMod:`يتطلب: {mod}`,saveImpact:`يؤثر على توافق الحفظ`,author:`المؤلف`,sourceUrl:`المصدر`,operations:`عمليات تصريحية`,metadataAdditions:`إضافات الفهرس`,applySelected:`نشر التعديلات المحددة`,cancel:`إلغاء`},saveConflict:{title:`تم اكتشاف تعارض في SaveVault`,subtitle:`تباينت ملفات الحفظ المحلية و{remote} للعبة {game}. اختر النسخة للتشغيل؛ ستُحفظ الأخرى بأمان في history/.`,localCopy:`النسخة المحلية في الخزنة`,cloudCopy:`اللقطة السحابية ({remote})`,timestamp:`الطابع الزمني`,deviceId:`الجهاز`,size:`الحجم الإجمالي`,fileCount:`عدد الملفات`,useLocal:`إبقاء المحلية والتشغيل`,useCloud:`تنزيل السحابية والتشغيل`,cancel:`إلغاء التشغيل`,archiveNotice:`سياسة غير متلفة: تُؤرشف النسخة المستبعدة في history/ قبل الربط.`},settings:{title:`إعدادات المشغّل`,sections:{libraries:`المكتبات والنسخ المرحلي`,language:`اللغة والمنطقة`,audioMedia:`الصوت والوسائط`,updates:`التحديثات والملحقات`,accessibility:`إمكانية وصول الواجهة`,saves:`SaveVault والوجهات السحابية`,diagnostics:`النظام والتشخيص`},libraries:{defaultBadge:`افتراضية`,setDefault:`تعيين كافتراضية`,freeSpace:`{free} متاحة من {total}`,stagingUsage:`النسخ المرحلي المحتفظ به: {size}`,clearStaging:`مسح النسخ المرحلي`,safetyMargin:`هامش الأمان الأدنى: {size}`,modStore:`مخزن التعديلات: {path}`,volumeFoldersTitle:`مجلدات وسائط GVM`,volumeFoldersHint:`أضف مجلدات محلية أو أقراص USB تحتوي على مجلدات ألعاب GVM مستقلة (gvm_index.json).`,scanVolumesBtn:`إضافة وفحص مجلد وسائط`,removeScanPath:`إزالة`},language:{selectorLabel:`لغة الواجهة`,autoSystem:`تلقائي (لغة النظام)`,currentEffective:`اللغة النشطة: {locale}`,rtlActive:`تخطيط من اليمين لليسار نشط (dir="rtl")`},audioMedia:{bgmVolume:`الموسيقى المحيطة (bgm.ogg)`,sfxVolume:`المؤثرات الصوتية للواجهة`,bgmSuppressed:`تم خفض الخلفية ({reason})`,trailerAutoplay:`التشغيل التلقائي للعروض`,autoplayOff:`معطّل`,autoplayMuted:`صامت (موصى به)`,autoplayAudio:`مع الصوت`,reducedMotionLock:`يُجبر التشغيل التلقائي على الإيقاف عند تفعيل تقليل الحركة.`,galleryLruCap:`ميزانية التخزين المؤقت للمعرض غير المثبت`},updates:{unattended:`التطبيق التلقائي للملحقات`,unattendedDesc:`تطبيق أقراص التحديث المحققة دون تأكيد (مع إنشاء لقطة SaveVault مسبقة دائماً).`,appUpdates:`تحديثات التطبيق`,appUpdatesDesc:`GitHub Releases (توقيع Minisign) — v0.1.0-phase0`,checkNow:`التحقق من التحديثات`},accessibility:{textScale:`حجم نص الواجهة`,scaleNormal:`افتراضي (100%)`,scaleLarge:`كبير (114%)`,scaleXlarge:`كبير جداً (128%)`,highContrast:`حدود وأسطح عالية التباين`,reducedMotion:`تقليل الحركة (يعطّل الانتقالات والتشغيل التلقائي)`},saves:{vaultRoot:`مسار SaveVault المحلي`,sizeWarning:`تنبيه اللقطة عند 500 ميغابايت`,sizeWarningDesc:`تنبيه غير معيق قبل رفع اللقطات الكبيرة؛ تُدار الاستثناءات في سجل الحفظ.`,openRemotes:`إعداد الوجهات السحابية (OpenDAL)`},diagnostics:{portableMode:`الوضع المحمول (gvm.portable)`,portableInactive:`مسارات النظام القياسية`,portableActive:`محمول (./data/)`,opticalDrives:`محركات الأقراص المكتشفة`,sidecars:`الأدوات المضمنة والخارجية`,exportBtn:`تصدير حزمة التشخيص (.zip)`,redactionNote:`تُنقّح بيانات الاعتماد ومفاتيح الاسترداد والمسارات الشخصية تلقائياً.`,byoNotice:`سياسة BYO: لا يتضمن GVM أي ألعاب محمية أو ملفات BIOS أو مفاتيح فك تشفير.`}},remotes:{title:`وجهات SaveVault السحابية`,subtitle:`مزامنة مباشرة عبر Apache OpenDAL — دون الحاجة لتطبيقات مزامنة خارجية.`,roles:{primary:`أساسي`,mirror:`مرآة`,archive:`أرشيف`},encryption:`التشفير من طرف العميل لكل وجهة (E2EE)`,encryptionOffHint:`معطّل افتراضياً لتسهيل قراءة الملفات سحابياً.`,encryptionOnHint:`مشفر قبل الرفع. صدّر رمز QR لمفتاح الاسترداد.`,showRecoveryQr:`عرض QR مفتاح الاسترداد`,recoveryTitle:`رمز QR لمفتاح الاسترداد ({name})`,lanOnboarding:`رمز QR للربط عبر الشبكة المحلية`,statusConnected:`متصل`,statusRetry:`بانتظار إعادة المحاولة`,statusDisabled:`متوقف مؤقتاً`,close:`إغلاق`},toasts:{volumeMountedSingle:`تم توصيل {label} ({count} عناوين) — ثُبّت في الرئيسية.`,volumeMountedMulti:`تم توصيل {label} ({count} عناوين) — جُمّع في بطاقة بالمكتبة.`,volumeEjected:`تم إخراج {label}.`,installCompleted:`تم تثبيت {title} بنجاح.`,installCanceled:`تم إيقاف التثبيت مؤقتاً — تم الاحتفاظ بالملفات المحققة.`,supplementApplied:`تم تحديث {title} إلى v{version} (حُفظت لقطة مسبقة).`,modsDeployed:`تم نشر {count} طبقات تعديل للعبة {title}.`,vanillaRestored:`تمت استعادة الملفات الأصلية للعبة {title} من _vanilla_backup.`,conflictResolved:`تم حل التعارض باستخدام {choice} وأرشفة النسخة الأخرى.`,snapshotPinned:`تم تحديث حماية اللقطة للعبة {title}.`,autoSyncToggled:`تم تحديث استثناء المزامنة التلقائية للعبة {title}.`,diagnosticsExported:`تم تصدير حزمة التشخيص المنقّحة دون أسرار.`,integrityVerified:`نجح التحقق من SHA-256 وPAR2.`,errorInsufficientSpace:`المساحة الحرة غير كافية (يلزم هامش أمان 10 GiB).`,errorOpticalLocked:`محرك الأقراص مقفل أثناء النسخ المرحلي النشط.`},devtools:{title:`أدوات تطوير المرحلة 0`,closeHint:`F9 أو L1+R1+Select`,tabs:{scenarios:`السيناريوهات`,tokens:`الرموز ونسبة العرض`,inspector:`الصوت والإدخال`},scenarios:{hardwareTitle:`الأجهزة والوحدات المحاكاة`,mountFourPlus:`توصيل قرص BD-R XL بـ 5 ألعاب (طي 4+)`,mountVirtualSet:`توصيل مجموعة افتراضية volumes/ من 4 أقراص`,mountRetailPs3:`توصيل قرص PS3 أصلي`,mountSupplement:`توصيل قرص تحديث CD`,mountModPack:`توصيل قرص تعديلات DVD`,statesTitle:`حالات الحافة والواجهة`,openConflict:`فتح نافذة تعارض SaveVault`,toggleOpticalLock:`تبديل قفل القرص الضوئي`,toggleRtlArabic:`التبديل الفوري إلى العربية (RTL)`,resetSandbox:`إعادة ضبط البيانات التجريبية`,ingestSectorSkip:`الاستيراد: تجاوز القطاعات الضوئية (PAR2 للمجموعة)`,ingestQueuedSetRepair:`الاستيراد: إصلاح المجموعة قيد الانتظار (تبديل القرص 1/2)`,ingestRepairingSet:`الاستيراد: إصلاح PAR2 موحّد للمجموعة`,copyDeepLink:`نسخ الرابط المباشر (Deep-Link)`,showPreviewBadge:`إظهار شارة المعاينة`},tokens:{aspectFrame:`محاكاة نسبة العرض إلى الارتفاع`,aspectAuto:`النافذة الأصلية`,accentColor:`لون التمييز`,bgBaseColor:`خلفية اللوحة`,focusRingColor:`حلقة التركيز`,exportJson:`تصدير design/tokens.json`,exported:`تم تنزيل / نسخ tokens.json`},inspector:{bgmActive:`مسار الخلفية النشط`,bgmVolume:`مستويات BGM / SFX`,suppressed:`تخفيض BGM`,lastIntent:`آخر أمر تنقل`,activeGlyph:`عائلة الأزرار النشطة`}}},Co=[{code:`en`,endonym:`English`,dir:`ltr`},{code:`es-ES`,endonym:`Español (España)`,dir:`ltr`},{code:`fr-FR`,endonym:`Français (France)`,dir:`ltr`},{code:`de-DE`,endonym:`Deutsch`,dir:`ltr`},{code:`it-IT`,endonym:`Italiano`,dir:`ltr`},{code:`pt-BR`,endonym:`Português (Brasil)`,dir:`ltr`},{code:`ja-JP`,endonym:`日本語`,dir:`ltr`},{code:`zh-Hans`,endonym:`简体中文`,dir:`ltr`},{code:`ar`,endonym:`العربية`,dir:`rtl`}],wo={en:mo,"es-ES":ho,"fr-FR":go,"de-DE":_o,"it-IT":vo,"pt-BR":yo,"ja-JP":bo,"zh-Hans":xo,ar:So};function To(e){if(!e)return`en`;let t=e.trim().replace(/_/g,`-`).toLowerCase();for(let e of Co)if(e.code.toLowerCase()===t)return e.code;if(t.startsWith(`zh-hans`)||t===`zh-cn`||t===`zh-sg`||t===`zh`)return`zh-Hans`;let n=t.split(`-`)[0];return n===`es`?`es-ES`:n===`fr`?`fr-FR`:n===`de`?`de-DE`:n===`it`?`it-IT`:n===`pt`?`pt-BR`:n===`ja`?`ja-JP`:n===`ar`?`ar`:`en`}function Eo(){if(typeof navigator>`u`)return`en`;let e=navigator.languages?.length?navigator.languages:[navigator.language];for(let t of e){let e=To(t);if(e!==`en`||t.toLowerCase().startsWith(`en`))return e}return`en`}function Do(e,t){let n=t.split(`.`),r=e;for(let e of n)if(r&&typeof r==`object`&&e in r)r=r[e];else return;return typeof r==`string`?r:void 0}function Oo(e,t){return t?e.replace(/\{([a-zA-Z0-9_]+)\}/g,(e,n)=>n in t?String(t[n]):e):e}var X=new class{#e=N(`auto`);#t=N(rn(Eo()));#n=j(()=>V(this.#e)===`auto`?V(this.#t):V(this.#e));get effectiveLocale(){return V(this.#n)}set effectiveLocale(e){P(this.#n,e)}#r=j(()=>Co.find(e=>e.code===this.effectiveLocale)??Co[0]);get localeInfo(){return V(this.#r)}set localeInfo(e){P(this.#r,e)}#i=j(()=>this.localeInfo.dir);get dir(){return V(this.#i)}set dir(e){P(this.#i,e)}#a=j(()=>this.dir===`rtl`);get isRtl(){return V(this.#a)}set isRtl(e){P(this.#a,e)}get setting(){return V(this.#e)}get systemLocale(){return V(this.#t)}setLocaleSetting(e){P(this.#e,e,!0),this.syncDocumentAttributes()}refreshSystemLocale(){P(this.#t,Eo(),!0),this.syncDocumentAttributes()}syncDocumentAttributes(){if(typeof document>`u`)return;let e=document.documentElement;e.lang=this.effectiveLocale,e.dir=this.dir}t(e,t){return Oo(Do(wo[this.effectiveLocale],e)??Do(wo.en,e)??e,t)}resolveLocalized(e,t=``){if(!e)return t;let n=this.effectiveLocale;if(e[n])return e[n];let r=n.split(`-`)[0];if(e[r])return e[r];for(let[t,n]of Object.entries(e))if(t.toLowerCase().startsWith(`${r.toLowerCase()}-`)&&n)return n;return e.en?e.en:Object.values(e)[0]??t}resolveLocalizedParagraphs(e){if(!e)return[];let t=this.effectiveLocale;if(e[t]?.length)return e[t];let n=t.split(`-`)[0];if(e[n]?.length)return e[n];for(let[t,r]of Object.entries(e))if(t.toLowerCase().startsWith(`${n.toLowerCase()}-`)&&r.length)return r;return e.en?.length?e.en:Object.values(e)[0]??[]}},Z=new class{#e=null;#t=null;#n=.55;#r=.72;#i=new Set;#a=null;#o=new Set;#s=null;#c(){let e=this.getState();for(let t of this.#o)t(e)}#l=null;#u=null;#d=null;#f=!1;#p(){if(typeof window>`u`||!window.AudioContext)return null;if(this.#s||=new window.AudioContext,!this.#f){this.#f=!0;let e=()=>{this.#s&&(this.#s.state===`suspended`?this.#s.resume().then(()=>{this.#e&&!this.#u&&this.#_()}).catch(()=>{}):this.#e&&!this.#u&&this.#_())};window.addEventListener(`keydown`,e,{once:!0}),window.addEventListener(`pointerdown`,e,{once:!0}),window.addEventListener(`click`,e,{once:!0})}return this.#s}#m(){return this.#i.size>0?0:this.#n*.24}#h(){this.#s&&this.#l&&this.#l.gain.setTargetAtTime(this.#m(),this.#s.currentTime,.16)}#g(){this.#u&&clearInterval(this.#u),this.#u=null;let e=this.#s,t=this.#l;this.#l=null,e&&t&&(t.gain.setTargetAtTime(0,e.currentTime,.14),setTimeout(()=>{try{t.disconnect()}catch{}},900))}#_(){this.#g();let e=this.#s,t=this.#e;if(!e||e.state!==`running`||!t)return;let n=0x811c9dc5;for(let e of t)n=Math.imul(n^e.charCodeAt(0),16777619)>>>0;let r=[[0,2,3,5,7,8,10],[0,2,4,7,9],[0,2,4,6,7,9,11],[0,3,5,7,10],[0,2,3,5,7,9,10]],i=[[0,5,3,4],[0,3,4,0],[0,4,5,3],[0,2,5,4]],a=[[0,2,4,2,3,4,2,1],[0,4,3,2,0,2,4,5],[0,1,2,4,2,1,0,-1],[4,2,0,2,3,1,2,0]],o=r[n%r.length],s=i[(n>>>4)%i.length],c=a[(n>>>8)%a.length],l=45+(n>>>12)%10,u=.28+(n>>>16)%5*.065,d=[`triangle`,`sine`,`sawtooth`][(n>>>20)%3],f=d===`sawtooth`?1150:2100,p=e.createBiquadFilter();p.type=`lowpass`,p.frequency.value=f,p.Q.value=1.1;let m=e.createGain();m.gain.value=0,p.connect(m),m.connect(e.destination),this.#l=m,m.gain.setTargetAtTime(this.#m(),e.currentTime,.35);let h=e=>440*2**((e-69)/12),g=(e,t)=>{let n=o.length,r=(e%n+n)%n,i=Math.floor(e/n);return l+(t+i)*12+o[r]},_=(t,n,r,i,a,o=.03)=>{let s=e.createOscillator(),c=e.createGain();s.type=i,s.frequency.setValueAtTime(t,n),c.gain.setValueAtTime(1e-4,n),c.gain.exponentialRampToValueAtTime(a,n+o),c.gain.exponentialRampToValueAtTime(1e-4,n+r),s.connect(c),c.connect(p),s.start(n),s.stop(n+r+.06)},v=0,y=()=>{if(this.#l!==m)return;let t=e.currentTime+.04,r=Math.floor(v/8)%s.length,i=s[r];v%8==0&&(_(h(g(i,-1)),t,u*7.6,`sine`,.42,.14),_(h(g(i,0)),t,u*7.4,`triangle`,.18,.2),_(h(g(i+2,0)),t,u*7.2,`sine`,.13,.25));let a=c[v%c.length];if(v%2==0||(n&1)==1){let e=h(g(i+a,1)),n=d===`sawtooth`?.11:.22;_(e,t,u*1.65,d,n,.025)}v+=1};y(),this.#u=setInterval(y,Math.round(u*1e3))}playBgm(e,t=null){let n=e!==this.#e;this.#e=e,this.#t=t??e,this.#c(),n&&(this.#d&&clearTimeout(this.#d),this.#g(),this.#p()&&(this.#d=setTimeout(()=>{try{this.#s?.state===`running`?this.#_():this.#s?.resume().then(()=>this.#_()).catch(()=>{})}catch{}},300)))}stopBgm(){this.#e=null,this.#t=null,this.#d&&clearTimeout(this.#d),this.#g(),this.#c()}setBgmVolume(e){this.#n=Math.max(0,Math.min(1,e)),this.#h(),this.#c()}setSfxVolume(e){this.#r=Math.max(0,Math.min(1,e)),this.#c()}setBgmSuppressed(e,t){e?this.#i.add(t):this.#i.delete(t),this.#h(),this.#c()}playSfx(e){if(this.#a=e,this.#c(),!(this.#r<=.01||typeof window>`u`))try{let t=window.AudioContext;if(!t||(this.#s||=new t,this.#s.state===`suspended`))return;let n=this.#s.currentTime,r=this.#s.createOscillator(),i=this.#s.createGain();r.type=`sine`,r.frequency.setValueAtTime({focus:520,confirm:680,cancel:360,mount:600,eject:420,error:210}[e],n),i.gain.setValueAtTime(.03*this.#r,n),i.gain.exponentialRampToValueAtTime(1e-4,n+.065),r.connect(i),i.connect(this.#s.destination),r.start(n),r.stop(n+.07)}catch{}}getState(){let e=Array.from(this.#i);return{activeTrackId:this.#e,activeTrackLabel:this.#t,bgmVolume:this.#n,sfxVolume:this.#r,suppressedReasons:e,isSuppressed:e.length>0,lastSfxPlayed:this.#a}}subscribe(e){return this.#o.add(e),()=>{this.#o.delete(e)}}},ko={schemaVersion:1,generatedAt:`2026-12-24T15:52:10.703Z`,gameCount:18,games:[{id:`gog-1274966284`,gogId:`1274966284`,slug:`cyberpunk_2077_ultimate_edition`,title:`Cyberpunk 2077: Ultimate Edition`,releaseDate:`2023-09-26T00:50:00+0200`,developers:[`CD PROJEKT RED`],publishers:[`CD PROJEKT RED`],descriptionLead:`Cyberpunk 2077 is an open-world, action-adventure RPG set in Night City, a megalopolis obsessed with power, glamour, and body modification. Play as V, a cyberpunk mercenary, and take on the most powerful forces of the city in a fight for glory and survival. Legends will be made here. What will yours be?`,descriptionFull:`Cyberpunk 2077 is an open-world, action-adventure RPG set in Night City, a megalopolis obsessed with power, glamour, and body modification. Play as V, a cyberpunk mercenary, and take on the most powerful forces of the city in a fight for glory and survival. Legends will be made here. What will yours be? 
\r

\r
     \r

• product_feature_1274966284`,whatsCool:`product_feature_1274966284`,copyrights:`© 2023 CD PROJEKT S.A. All rights reserved. CD PROJEKT, the CD PROJEKT logo, Cyberpunk, Cyberpunk 2077, the Cyberpunk 2077 logo, Johnny Silverhand, Phantom Liberty and the SAMURAI logo are trademarks and/or registered trademarks of CD PROJEKT S.A. in the US and/or other countries.`,sizeMb:0,tags:[`Role-playing`,`Action`,`Sci-fi`],features:[`Achievements`,`Cloud saves`,`Controller support`,`Overlay`,`Single-player`],properties:[`Action`,`Story Rich`,`Atmospheric`,`Role-playing`,`Sci-fi`,`First-Person`,`Science`,`Choices Matter`,`Great Soundtrack`,`Open World`,`Mature`,`Nudity`,`Violent`,`Multiple Endings`,`FPS`,`Cyberpunk`],supportedOs:[`windows`,`osx`],localizations:[{code:`ar`,name:`Arabic`,audio:!1,text:!0},{code:`cn`,name:`Chinese Simplified`,audio:!0,text:!0},{code:`zh`,name:`Chinese Traditional`,audio:!1,text:!0},{code:`cz`,name:`Czech`,audio:!1,text:!0},{code:`en`,name:`English`,audio:!0,text:!0},{code:`fr`,name:`French`,audio:!0,text:!0},{code:`de`,name:`German`,audio:!0,text:!0},{code:`hu`,name:`Hungarian`,audio:!1,text:!0},{code:`it`,name:`Italian`,audio:!0,text:!0},{code:`jp`,name:`Japanese`,audio:!0,text:!0},{code:`ko`,name:`Korean`,audio:!0,text:!0},{code:`es_mx`,name:`Latin American Spanish`,audio:!1,text:!0},{code:`pl`,name:`Polish`,audio:!0,text:!0},{code:`br`,name:`Portuguese (Brazilian)`,audio:!0,text:!0},{code:`ru`,name:`Russian`,audio:!1,text:!0},{code:`es`,name:`Spanish`,audio:!0,text:!0},{code:`th`,name:`Thai`,audio:!1,text:!0},{code:`tr`,name:`Turkish`,audio:!1,text:!0},{code:`uk`,name:`Ukrainian`,audio:!1,text:!0}],ageRatings:[{system:`PEGI`,rating:`PEGI 18`,age:18,descriptors:[`Bad Language`,`Sex`,`Violence`]},{system:`ESRB`,rating:`Mature 17+`,age:17,descriptors:[`Intense Violence`,`Blood and Gore`,`Strong Sexual Content`,`Nudity`,`Strong Language`,`Use of Drugs and Alcohol`]},{system:`USK`,rating:`Not approved for young persons aged under 18`,age:18,descriptors:[]},{system:`BR`,rating:`BR 18`,age:18,descriptors:[`Conteúdo Sexual\r`,`Drogas\r`,`Violência Extrema\r`]},{system:`GOG`,rating:`GOG 18`,age:18,descriptors:[]}],dlcs:[{id:`1256837418`,title:`Cyberpunk 2077: Phantom Liberty`,slug:`cyberpunk_2077_phantom_liberty`}],bonuses:[{id:99772,name:`Cyberpunk 2077: Phantom Liberty`,type:`game add-ons`}],installers:[],changelog:``,storeUrl:`https://www.gog.com/en/game/cyberpunk_2077_ultimate_edition`,assets:{icon:{localPath:`mock-media/gog/1274966284/images/icon.png`,remoteUrl:`https://images.gog-statics.com/9eaa509e5197ccaea584448964880640dc52a5a46a867507de2cd5e9b4997250.png`},icon_square:{localPath:`mock-media/gog/1274966284/images/icon_square.png`,remoteUrl:`https://images.gog-statics.com/7b62bd1cf14963aa68f05683b434168ebec7fcbbb6f52cfb90ffe4edc6bc954e.png`},sidebar_icon:{localPath:`mock-media/gog/1274966284/images/sidebar_icon.png`,remoteUrl:`https://images-1.gog-statics.com/9eaa509e5197ccaea584448964880640dc52a5a46a867507de2cd5e9b4997250_sbicon.png`},sidebar_icon_2x:{localPath:`mock-media/gog/1274966284/images/sidebar_icon_2x.png`,remoteUrl:`https://images-2.gog-statics.com/9eaa509e5197ccaea584448964880640dc52a5a46a867507de2cd5e9b4997250_sbicon_2x.png`},notification_av:{localPath:`mock-media/gog/1274966284/images/notification_av.png`,remoteUrl:`https://images-3.gog-statics.com/9eaa509e5197ccaea584448964880640dc52a5a46a867507de2cd5e9b4997250_menu_notification_av.png`},notification_av_2x:{localPath:`mock-media/gog/1274966284/images/notification_av_2x.png`,remoteUrl:`https://images-4.gog-statics.com/9eaa509e5197ccaea584448964880640dc52a5a46a867507de2cd5e9b4997250_menu_notification_av2.png`},logo:{localPath:`mock-media/gog/1274966284/images/logo.png`,remoteUrl:`https://images.gog-statics.com/3e9fd0728cf8903162b52842f55f9ed01aef9ea0de6f7dadf48d92e61bd5d67a.png`},glx_logo:{localPath:`mock-media/gog/1274966284/images/glx_logo.jpg`,remoteUrl:`https://images-3.gog-statics.com/257b1513b1de9146a3e003b3766f14b0073f0152c4eddc01223dc3585ba50320_glx_logo.jpg`},glx_logo_2x:{localPath:`mock-media/gog/1274966284/images/glx_logo_2x.jpg`,remoteUrl:`https://images-1.gog-statics.com/257b1513b1de9146a3e003b3766f14b0073f0152c4eddc01223dc3585ba50320_glx_logo_2x.jpg`},box_art:{localPath:`mock-media/gog/1274966284/images/box_art.jpg`,remoteUrl:`https://images.gog-statics.com/499f5ff7f05b67c5d0cdcf94ac60915b4ac7c4bd8b5ad3b94585c5f4945cbf38.jpg`},product_card:{localPath:`mock-media/gog/1274966284/images/product_card.png`,remoteUrl:`https://images.gog-statics.com/257b1513b1de9146a3e003b3766f14b0073f0152c4eddc01223dc3585ba50320_product_630_2x.png`},background:{localPath:`mock-media/gog/1274966284/images/background.jpg`,remoteUrl:`https://images.gog-statics.com/3cda9e3401ceee851d044f8816efeb070419bd2ca426060baf640f96507cce5c.jpg`},galaxy_background:{localPath:`mock-media/gog/1274966284/images/galaxy_background.jpg`,remoteUrl:`https://images.gog-statics.com/262d408c0d0a5edc2bf69ca026e00261c574ac250d5c3cb19d4c21beee420e54.jpg`}},screenshots:[{index:1,localPath:`mock-media/gog/1274966284/screenshots/01.jpg`,remoteUrl:`https://images.gog-statics.com/459b8cac440be3b3f8cb5a19af7f11d03cca6de40cc2cafb017e9d186f85ca6c_1600.jpg`},{index:2,localPath:`mock-media/gog/1274966284/screenshots/02.jpg`,remoteUrl:`https://images.gog-statics.com/5dbab7de0eedc99eb56bf6b8955d1210e02f9cb8185536ca8c4c89027ed89a1c_1600.jpg`},{index:3,localPath:`mock-media/gog/1274966284/screenshots/03.jpg`,remoteUrl:`https://images.gog-statics.com/b96734393278bf263dfd147b9e50e1754625a215148f124cecc2c590d2733063_1600.jpg`},{index:4,localPath:`mock-media/gog/1274966284/screenshots/04.jpg`,remoteUrl:`https://images.gog-statics.com/77b31924112af1ede0e5190309b2175111f66131a3007b1b72fb72d19178c428_1600.jpg`},{index:5,localPath:`mock-media/gog/1274966284/screenshots/05.jpg`,remoteUrl:`https://images.gog-statics.com/8d6f8992f5edab39ca561d64383fd58e8d90e73f14620ef6fae4f3715d332893_1600.jpg`},{index:6,localPath:`mock-media/gog/1274966284/screenshots/06.jpg`,remoteUrl:`https://images.gog-statics.com/fd4e6a6b719325815041aeb5c42e6221a8e27d44a257648afbdf23883ee0f13d_1600.jpg`},{index:7,localPath:`mock-media/gog/1274966284/screenshots/07.jpg`,remoteUrl:`https://images.gog-statics.com/7150e272aa0bd44df91e4650114943b59f815bbbc2db307b5816d7d2910faaf4_1600.jpg`},{index:8,localPath:`mock-media/gog/1274966284/screenshots/08.jpg`,remoteUrl:`https://images.gog-statics.com/7a9f1285ce5046b9c9d2894b743539b78c727761ed043b1387b1e8bcdfcc40cd_1600.jpg`},{index:9,localPath:`mock-media/gog/1274966284/screenshots/09.jpg`,remoteUrl:`https://images.gog-statics.com/a2a74855404675ac3dde643e9bbaa1b6f8575f2c4962524d76ad7d9012ee3b70_1600.jpg`},{index:10,localPath:`mock-media/gog/1274966284/screenshots/10.jpg`,remoteUrl:`https://images.gog-statics.com/a6291d4afa1d02dc2cb71316715aa1d80a83135764246192173bbcd302640a32_1600.jpg`},{index:11,localPath:`mock-media/gog/1274966284/screenshots/11.jpg`,remoteUrl:`https://images.gog-statics.com/b7a5e64bfdfc4b416db833ce1d2ab020aded2a258a4482bd3b87703366b9ae3c_1600.jpg`},{index:12,localPath:`mock-media/gog/1274966284/screenshots/12.jpg`,remoteUrl:`https://images.gog-statics.com/47273062ebf3ec500d319ccb988125ac5ee546126a93ae97e7c9dca4ef575df7_1600.jpg`},{index:13,localPath:`mock-media/gog/1274966284/screenshots/13.jpg`,remoteUrl:`https://images.gog-statics.com/9e0b6f7504fdc66deecaa96855181c6e662c5520e02df49656fd95b6c035e659_1600.jpg`}],videos:[{index:1,provider:`youtube`,videoId:`X7OHx3MfJUQ`,watchUrl:`https://www.youtube.com/watch?v=X7OHx3MfJUQ`,embedUrl:`https://www.youtube.com/embed/X7OHx3MfJUQ?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1274966284/videos/thumb_01.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/X7OHx3MfJUQ/hqdefault.jpg`},{index:2,provider:`youtube`,videoId:`Gl7DW-GFKks`,watchUrl:`https://www.youtube.com/watch?v=Gl7DW-GFKks`,embedUrl:`https://www.youtube.com/embed/Gl7DW-GFKks?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1274966284/videos/thumb_02.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/Gl7DW-GFKks/hqdefault.jpg`},{index:3,provider:`youtube`,videoId:`tId4cs3ml-E`,watchUrl:`https://www.youtube.com/watch?v=tId4cs3ml-E`,embedUrl:`https://www.youtube.com/embed/tId4cs3ml-E?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1274966284/videos/thumb_03.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/tId4cs3ml-E/hqdefault.jpg`},{index:4,provider:`youtube`,videoId:`zBrkG3aeWCc`,watchUrl:`https://www.youtube.com/watch?v=zBrkG3aeWCc`,embedUrl:`https://www.youtube.com/embed/zBrkG3aeWCc?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1274966284/videos/thumb_04.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/zBrkG3aeWCc/hqdefault.jpg`},{index:5,provider:`youtube`,videoId:`oA-MJpUXZFM`,watchUrl:`https://www.youtube.com/watch?v=oA-MJpUXZFM`,embedUrl:`https://www.youtube.com/embed/oA-MJpUXZFM?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1274966284/videos/thumb_05.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/oA-MJpUXZFM/hqdefault.jpg`},{index:6,provider:`youtube`,videoId:`OW6KJ0vjPz8`,watchUrl:`https://www.youtube.com/watch?v=OW6KJ0vjPz8`,embedUrl:`https://www.youtube.com/embed/OW6KJ0vjPz8?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1274966284/videos/thumb_06.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/OW6KJ0vjPz8/hqdefault.jpg`}],ambientVideo:{localPath:`mock-media/gog/1274966284/videos/ambient_30s.mp4`,youtubeId:`X7OHx3MfJUQ`,embedUrl:`https://www.youtube.com/embed/X7OHx3MfJUQ?rel=0&modestbranding=1`,hasLocalFile:!0,clipSeconds:30}},{id:`gog-1308320804`,gogId:`1308320804`,slug:`hollow_knight`,title:`Hollow Knight`,releaseDate:`2017-02-24T18:55:00+0100`,developers:[`Team Cherry`],publishers:[`Team Cherry`],descriptionLead:`Hollow Knight Expands with Free Content

Godmaster - Take your place amongst the Gods. New Characters and Quest. New Boss Fights. Available now!

Lifeblood - A Kingdom Upgraded! New Boss. Upgraded Bosses. Tweaks and Refinements across the whole game.

The Grimm Troupe - Light the Nightmare Lantern. Summon the Troupe. New Major Quest. New Boss Fights. New Charms. New Enemies. New Friends.

Hidden Dreams - Mighty new foes emerge! New Boss fights. New Upgrades. New Music.

Brave the Depths of a Forgotten Kingdom

Beneath the fading town of Dirtmouth sleeps an ancient, ruined kingdom. Many are drawn below the surface, searching for riches, or glory, or answers to old secrets.

Hollow Knight is a classically styled 2D action adventure across a vast interconnected world. Explore twisting caverns, ancient cities and deadly wastes; battle tainted creatures and befriend bizarre bugs; and solve ancient mysteries at the kingdom's heart.

Game Features

• Classic side-scrolling action, with all the modern trimmings.

• Tightly tuned 2D controls. Dodge, dash and slash your way through even the most deadly adversaries.

• Explore a vast interconnected world of forgotten highways, overgrown wilds and ruined cities.

• Forge your own path! The world of Hallownest is expansive and open. Choose which paths you take, which enemies you face and find your own way forward.

• Evolve with powerful new skills and abilities! Gain spells, strength and speed. Leap to new heights on ethereal wings. Dash forward in a blazing flash. Blast foes with Fiery Soul!

• Equip Charms! Ancient relics that offer bizarre new powers and abilities. Choose your favourites and make your journey unique!

• An enormous cast of cute and creepy characters all brought to life with traditional 2D frame-by-frame animation.

• Over 130 enemies! 30 epic bosses! Face ferocious beasts and vanquish ancient knights on your quest through the kingdom. Track down every last twisted foe and add them to your Hunter's Journal! 

• Leap into minds with the Dream Nail. Uncover a whole other side to the characters you meet and the enemies you face.

• Beautiful painted landscapes, with extravagant parallax, give a unique sense of depth to a side-on world.

• Chart your journey with extensive mapping tools. Buy compasses, quills, maps and pins to enhance your understanding of Hollow Knight’s many twisting landscapes.

• A haunting, intimate score accompanies the player on their journey, composed by Christopher Larkin. The score echoes the majesty and sadness of a civilisation brought to ruin.

• Complete Hollow Knight to unlock Steel Soul Mode, the ultimate challenge!

An Evocative Hand-Crafted World

The world of Hollow Knight is brought to life in vivid, moody detail, its caverns alive with bizarre and terrifying creatures, each animated by hand in a traditional 2D style.

Every new area you’ll discover is beautifully unique and strange, teeming with new creatures and characters. Take in the sights and uncover new wonders hidden off of the beaten path.

If you like classic gameplay, cute but creepy characters, epic adventure and beautiful, gothic worlds, then Hollow Knight awaits!`,descriptionFull:`Hollow Knight Expands with Free Content

Godmaster - Take your place amongst the Gods. New Characters and Quest. New Boss Fights. Available now!

Lifeblood - A Kingdom Upgraded! New Boss. Upgraded Bosses. Tweaks and Refinements across the whole game.

The Grimm Troupe - Light the Nightmare Lantern. Summon the Troupe. New Major Quest. New Boss Fights. New Charms. New Enemies. New Friends.

Hidden Dreams - Mighty new foes emerge! New Boss fights. New Upgrades. New Music.

Brave the Depths of a Forgotten Kingdom

Beneath the fading town of Dirtmouth sleeps an ancient, ruined kingdom. Many are drawn below the surface, searching for riches, or glory, or answers to old secrets.

Hollow Knight is a classically styled 2D action adventure across a vast interconnected world. Explore twisting caverns, ancient cities and deadly wastes; battle tainted creatures and befriend bizarre bugs; and solve ancient mysteries at the kingdom's heart.

Game Features

• Classic side-scrolling action, with all the modern trimmings.

• Tightly tuned 2D controls. Dodge, dash and slash your way through even the most deadly adversaries.

• Explore a vast interconnected world of forgotten highways, overgrown wilds and ruined cities.

• Forge your own path! The world of Hallownest is expansive and open. Choose which paths you take, which enemies you face and find your own way forward.

• Evolve with powerful new skills and abilities! Gain spells, strength and speed. Leap to new heights on ethereal wings. Dash forward in a blazing flash. Blast foes with Fiery Soul!

• Equip Charms! Ancient relics that offer bizarre new powers and abilities. Choose your favourites and make your journey unique!

• An enormous cast of cute and creepy characters all brought to life with traditional 2D frame-by-frame animation.

• Over 130 enemies! 30 epic bosses! Face ferocious beasts and vanquish ancient knights on your quest through the kingdom. Track down every last twisted foe and add them to your Hunter's Journal! 

• Leap into minds with the Dream Nail. Uncover a whole other side to the characters you meet and the enemies you face.

• Beautiful painted landscapes, with extravagant parallax, give a unique sense of depth to a side-on world.

• Chart your journey with extensive mapping tools. Buy compasses, quills, maps and pins to enhance your understanding of Hollow Knight’s many twisting landscapes.

• A haunting, intimate score accompanies the player on their journey, composed by Christopher Larkin. The score echoes the majesty and sadness of a civilisation brought to ruin.

• Complete Hollow Knight to unlock Steel Soul Mode, the ultimate challenge!

An Evocative Hand-Crafted World

The world of Hollow Knight is brought to life in vivid, moody detail, its caverns alive with bizarre and terrifying creatures, each animated by hand in a traditional 2D style.

Every new area you’ll discover is beautifully unique and strange, teeming with new creatures and characters. Take in the sights and uncover new wonders hidden off of the beaten path.

If you like classic gameplay, cute but creepy characters, epic adventure and beautiful, gothic worlds, then Hollow Knight awaits!

• product_feature_1308320804`,whatsCool:`product_feature_1308320804`,copyrights:`Hollow Knight is © Copyright Team Cherry 2017`,sizeMb:1354,tags:[`Action`,`Adventure`,`Metroidvania`],features:[`Achievements`,`Cloud saves`,`Controller support`,`Overlay`,`Single-player`],properties:[`Adventure`,`Action`,`Indie`,`Fantasy`,`Story Rich`,`Atmospheric`,`2D`,`Exploration`,`Dark`,`Great Soundtrack`,`Open World`,`Platformer`,`Multiple Endings`,`Difficult`,`Cartoony`,`LGBTQ+`,`Metroidvania`,`Souls-like`],supportedOs:[`windows`,`osx`,`linux`],localizations:[{code:`cn`,name:`Chinese Simplified`,audio:!1,text:!0},{code:`en`,name:`English`,audio:!1,text:!0},{code:`fr`,name:`French`,audio:!1,text:!0},{code:`de`,name:`German`,audio:!1,text:!0},{code:`it`,name:`Italian`,audio:!1,text:!0},{code:`jp`,name:`Japanese`,audio:!1,text:!0},{code:`ko`,name:`Korean`,audio:!1,text:!0},{code:`br`,name:`Portuguese (Brazilian)`,audio:!1,text:!0},{code:`ru`,name:`Russian`,audio:!1,text:!0},{code:`es`,name:`Spanish`,audio:!1,text:!0}],ageRatings:[{system:`PEGI`,rating:`PEGI 7`,age:7,descriptors:[]}],dlcs:[{id:`1450472929`,title:`Hollow Knight - Gods & Nightmares`,slug:`hollow_knight_gods_nightmares`},{id:`1984697392`,title:`Hollow Knight - Official Soundtrack`,slug:`hollow_knight_ost`}],bonuses:[{id:102566,name:`Hollow Knight`,type:`game add-ons`}],installers:[{id:`installer_windows_en`,name:`Hollow Knight`,os:`windows`,language:`en`,version:`1.5.12620`,totalSizeBytes:0x49f00000,files:[{id:`en1installer0`,sizeBytes:0x49f00000}]},{id:`installer_mac_en`,name:`Hollow Knight`,os:`mac`,language:`en`,version:`1.5.12620`,totalSizeBytes:0x48800000,files:[{id:`en2installer0`,sizeBytes:0x48800000}]},{id:`installer_linux_en`,name:`Hollow Knight`,os:`linux`,language:`en`,version:`1.5.12620`,totalSizeBytes:0x48600000,files:[{id:`en3installer0`,sizeBytes:0x48600000}]}],changelog:`Patch 1.5.75 (28 June 2021)
• Fixed pantheons getting stuck at end screen when not using a controller

• Fixed language setting not saving when changed within game

Patch 1.4.3.2 (26 September 2018)
• Voidheart' menu style now available

• Fixed an issue where game could become slower over a game session for some players

• Fixed issue where Enraged Guardian gates don't open if Crystal Guardian was defeated in Godhome

• Little weaver corpse: Audio now obeys volume controls

• Godseeker dialogue after radiance statue no longer plays in Godseeker mode

• HP reduced for Ascended/Radiant Collector's spawned enemies

• Leg Eater Discount now working correctly

• Nail arts now affected by bindings in Godhome

• Fixed issue where Dung Defender's balls got stuck in corner

• Fixed an issue where Hornet Sentinel could get stuck in wall during Godhome battle

• Fixed issue where defeating Failed Champion or Lost Kin in Godhome also counted as defeating them in Hallownest, missing achievement (if achievement was missed previously it should now be awarded when player next rests at a bench)

• Added extra check to keep Pantheon of the Master bosses out of the ground

• Fixed issue with GM's final boss where attack would telegraph in wrong position

• Improved visibility of one of that boss's attacks

• Fixed issue where completing Trial of the Fool did not unlock God Tamer's statue in Hall of Gods

• Fixed file select screen display issue

• Godmaster boss 'PV' gets stunned more frequently

• Lifeblood Cocoons in Godhome produce more Lifeseeds

• Trial of the Fool is no longer a requirement for accessing Pantheon of the Sage

• Reduced HP of Godmaster's final battle

• Reduced Markoth's HP in Godmaster battles

• Several changes to Uumuu's Godmaster incarnation

• Fixed issue where Hornet Sentinel could get stuck in corner of her Godhome arena

• Fixed issue in final battle of Godmaster where a respawn could place player in the wrong location, ruining the battle

• Fixed issue where nail arts could lose their ability to damage enemies

• Fixed issue where a mechanism could be struck while it was retracted into the ground in Godhome

• Fixed issue where players could use Dreamgate to warp out of ending sequence and bust the game

• Fixed timer display issues for main game and Godmaster pantheons

• Fixed Moss Charger's rustling grass not appearing

• In Mantis Village, disallowed enemies from approaching the Mantis Claw item to prevent possible softlock

• Game text fixes

Patch 1.4.2.4 (23 August 2018)

• 
It's here gang! Hollow Knight's fourth free Content Pack, Godmaster, is now available for all players on PC, Mac and Linux.

• 
Hollow Knight: Godmaster is the final chapter of the Knight's story and the hugest content pack by far! Meet all-new characters, take on all-new quests, hunt for all-new secrets, and most of all, prepare yourself for an incredible battle to take your place once and for all amongst the gods of Hallownest!

Patch 1.3.1.5 Lifeblood (20 April 2018)
• A brand new boss with a new music track by Chris Larkin!

• One boss has been seriously upgraded. A true challenge awaits!

• Custom Map Markers are here! Cartographers rejoice!

• Extras added to the Extras menu!

• Numerous game balances and tweaks.

• Now playable in Japanese.

• Various bug fixes.

• Additional sound effects and voices.

• Optimisations and performance enhancements.

Patch 1.2.2.1 (13 November 2017)Additions

• The Grimm Troupe quest is now available. Seek out the Nightmare Lantern.

• New charms available

• Added Brazilian Portuguese (Beta)

• Added Russian (Beta)

• Added bindable mouse buttons

Fixes

• Fixed issue where Nosk could sometimes get stuck under low roof on left side when jumping

• Fixed issue where, after dying and having a glass charm break, you could incorrectly remain overcharmed 

• Fixed issue where you could incorrectly remain overcharmed after picking up or buying a new charm notch

• Fixed issue where using Dreamgate while standing in hot spring would cause some particle effects to follow player into next scene

• Language menu fix. Now only switchable via the main menu.

• Various optimisations

• Various small scene updates

• Animation fixes

Patch 1.2.1.4 (30th October 2017)
• Fixed Nightmare King not appearing

• Fixed issue where Nightmare King didn’t take damage correctly during stunned phase

• Fixed reactivity issue on Monomon’s tank

• Removed duplicate charm notch

• Updated credits

• Fixed issue where Grimmkin could be fought twice

• Enemy placement adjustment in City of Tears

Patch 1.2.1.3 (30th October 2017)
• Fixed issue where Collector’s jars did not spawn enemies

• Fixed potential soft-lock in late-game hidden area

• Fixed issue where backtracking in a late-game hidden area could warp you to a completely different location

• Fixed Russian display issue s

• Fixed missing button icon

• In certain scenes, charm effects will not display (eg. Glowing Womb, Defender’s Crest)

• Watcher Knights can now be damaged by spells while rolled up (seems fairer, right?)

• Fixed issues with Grimmchild targeting things incorrectly

• Fixed issue where Glimmback could get stuck in place

• Fixed a potential issue where players could be permanently locked out of Ancestral Mound after Crossroads become infected

• Additional effects during Grimmkin battles

• Fixed Flame Pin display issue on map

• Sped up process for opening inventory

• Effects changes

Hollow Knight 1.2.1.0 (The Grimm Troupe) Release NotesAdditions

• The Grimm Troupe quest is now available. Seek out the Nightmare Lantern.

• New charms available

• Added Brazilian Portuguese (Beta)

• Added Russian (Beta)

• Added bindable mouse buttons

Fixes

• Fixed issue where Nosk could sometimes get stuck under low roof on left side when jumping

• Fixed issue where, after dying and having a glass charm break, you could incorrectly remain overcharmed 

• Fixed issue where you could incorrectly remain overcharmed after picking up or buying a new charm notch

• Fixed issue where using Dreamgate while standing in hot spring would cause some particle effects to follow player into next scene

• Language menu fix. Now only switchable via the main menu.

• Various optimisations

• Various small scene updates

• Animation fixes

Patch 1.1.1.8 (11th August 2017)
• Fixed issue where defeating Collector with Defender’s Crest equipped could make Collector invincible.

• Fixed issue where certain bosses were invulnerable to Flukenest

• Fixed issue where defeating a Warrior Dream with Flukenest, spore cloud or dung cloud caused an error that locked you out of retrieving Essence

• Fixed issue where Flukemarm didn’t respond aggressively to being stunk out by Defender’s Crest.

• Re-added missing audio and art to new Hidden Dreams boss.

• Slight adjustment to a Hidden Dreams boss’s falling attack.

Patch 1.1.1.7 (08 August 2017)
• OS X version of the Hidden Dreams content pack has been added

Patch 1.1.1.4 (03 August 2017)
• Hi everyone, Hidden Dreams is here! Let's jump into some notes about what's new in the technical side of things.

NEW LANGUAGE: ITALIAN

• Hollow Knight can now be played in Italian, thanks to the help of a fantastic, dedicated bunch of fan translators!

CONTROLLERS: NATIVE INPUT MODE (BETA)

• 
Some players have been having issues with their controllers not being recognised by the game, or behaving weirdly. As a step toward fixing the issue, we've added this alternative control mode to the game. 

• 
If you're having issues with your controller, go to Options > Game Options and turn Native Controller Input (Beta) to 'On'. This should hopefully solve the issue.

• 
Note that this feature is still in Beta and will need some more testing before it is fully stable. Some testers have a reported an issue where quitting to the main menu causes the game to crash and close, but they report that this happens AFTER the save occurs so no data is lost - it's a just a bit inconvenient/jarring. We'll collect everyone's feedback on this feature and integrate it into the game fully in future.

MAC DELAY

• Quick note for Mac users: Due to a last-minute mac specific bug, there’ll be a very slight delay on the Hidden Dreams update. We’re sorry for the inconvenience, and please expect the Mac version to arrive very soon.

NEW FEATURES (HIDDEN DREAMS)

• New Upgrade: Dreamgate

• Two new bosses

• Two new music tracks

• New Stag Station

PATCH NOTES

• The barrier between Hallownest and Dream has weakened. Essence can be gathered by defeating enemies.

• Enemy placement changes in City of Tears

• Boss title fixes

• Failed Tramway is only fully mapped once Tram Pass is acquired

• Removed toll gate in Deepnest

• Audio changes in Blue Lake

• Cyclone Slash increased size, reduced knockback, reduced anticipation and recovery time

• Increased damage for Glowing Womb hatchlings

• Increased damage for Flukenest flukes

• Landing in water no longer freezes Knight in place during splash animation

• A foe became slightly deadlier

• Fixed an issue where thorn charm hitbox could stay on between scenes, if player took damage then immediately entered a door

• Fixed issue where player could become trapped under lift in Stag Nest

• Fixed issue where using Quick Map at bench could lock game

• Fixed breakable wall in mines playing audio without mixer specified

• Fixed issue where ‘Charm Broken’ message could display incorrectly

• Fixed issue where Soul Warrior could cause a ‘tink’ effect on its Battle Gate

• Additional small fixes

• Additional effects

• Optimisations to object fader code

• Various small scene changes

• Various slight map updates

• Various boss fixes

Patch 1.0.3.7 (26 June 2017)
• Fixed an issue where Great Shield Sentry could become frozen.

• Further language refinements and fixes.

• Fixed a soft-lock when speaking to certain characters in Chinese language.

• Further language refinements.

• Further refinements to translation and display for German (Beta), Spanish (Beta), Simplified Chinese (Beta), Korean (Beta).

• New languages: German (Beta), Spanish (Beta), Simplified Chinese (Beta), Korean (Beta).

• Fixed issue where some boss/NPC names weren't displaying correctly.

• Fixed issue where Quick Map shortcut could cause errors while entering/leaving scenes (for real).

• Slight adjustments to White Palace respawn locations.

• Enemy behaviour adjustments.

• Cutscene refinements.

Patch 1.0.3.1 (17 May 2017)
• Added initial language menu on first game launch

• Fixed issue where charms that increase nail-slash size didn’t apply while wallsliding.

• Fixed issue where in-game timer displayed incorrect playtime.

• Fixed issue where Soul Twister’s orb projectiles could get stuck in mid-air permanently

• Various adjustments to Hollow Shade spawn positions

• Fixed an issue where players could become stuck behind a gate in Greenpath.

• Fixed issue where menu wouldn’t allow start of a new game in certain circumstances

• Fixed issue where doublejump would fire instead of normal jump, resulting in a lame floaty jump.

• Fixed display issue for Shade Marker on map.

• Fixed issue where Hornet’s needle hitbox could stay active if stunned mid-attack.

• Fixed issue where super-dashing or quaking into a Vessel Fragment or Mask Fragment produced strange results.

• Fixed issue where rage-quitting during death sequence could leave impatient players with missing Geo but no Shade.

• Fixed Dream Dialogue not displaying correctly in late-game area.

• Fixed issue where quaking down into another scene caused a second loss of Soul.

• Fixed issue where player couldn’t super-dash from the very edge of a platform.

• Fixed issue where players could get stuck behind a gate in White Palace.

• Fixed issue where Shade music could be faintly heard at incorrect times.

• Slight amendment to Uumuu battle. No longer causes a large knockback while shrivelled. Increased HP a little to compensate. 

• Fixed an issue where stunning Dung Defender early left you fighting him without his extremely good theme playing in the background.

• Increased Fury of the Fallen’s damage multiplier from x1.5 to x1.75.

• Fixed issue where incorrect congratulations message was displaying after finishing game on Steel Soul mode.

• Fixed issue where breakable wall near a Hive exit could get the hero stuck moving left automatically.

• Fixed issue where map screen could be accessed without actually acquiring the map first.

• Fixed issue where striking a Warrior Dream with the Dream Nail as their ‘defeat’ animation plays could cause a soft-lock under certain circumstances.

• Fixed issue where footsteps could be heard during cutscenes

• Fixed issue where white flames weren’t showing on enemy corpses when they were killed by spell.

• Slight refinements to map room display

• Various enemy fixes

• Various interface/menu fixes

• Various SFX/Music fixes

• Various graphical fixes

• Small optimisations to enemy damage effects.

Patch 1.0.2.8 (13 April 2017)
• Fixed issue where trigger for Zote event could be skipped.

• Fixed issue where Failed Champion dealt incorrect damage after being stunned

• Improved performance in some targeted scenes, for lower end machines.

• Quickmap double-tap shortcut is now easier to register and works while sitting at benches

• Fixed an issue where dying just as you defeat your Shade could produce some odd results.

• Fixed an issue where Giant Hoppers ignored damage-over-time effects such as spores.

• Fixed soft-lock issue that could occur before fighting Broken Vessel.

• Improved hitbox on Broken Vessel projectiles (don’t worry, we made them more lenient).

• Fixed issue where a lift could stretch out player’s x-scale temporarily.

• Fixed issue where player couldn’t pause during first fight with a late-game boss

• Fixed Grub Mimic persistence issue.

• Added a particle reduction option, for lower end machines.

• Fixed issue with Shade spawning underground in a certain area

• Fixed an NPC name display bug

• Fixed an issue with Vengeful Spirit dissipating incorrectly

• Fixed an issue where a blank dialogue pane could cause a soft-lock

• Fixed an issue where Flukemarm was invulnerable to Scream spell

• Fixed an enemy damage effect display issue

• Improved recycling system for certain effect objects

• Fixed an issue where player could Superdash in mid-air

• Lore clarification for Deepnest Stagway

• Initial implementation of French language setting.

• Fixed inaccurate hitbox on Traitor Lord

• Added a check to tram system that ensures an error can’t place it at a non-existent station

• Fixed a display issue with Blue Hiveblood HP

• Fixed an acid pool in Fog Canyon that respawned the Knight outside the tilemap

• Fixed a certain gate taking damage as though it were an enemy

• Changed the way lifts alter the player’s physics, to avoid scenarios where player can get through walls

• Fixed a double-up of Iselda’s voice when she has no stock

• Fixed an issue where Hunter’s Journal entry for Elder Baldur could be missed. For existing files, if a single Elder Baldur has been killed, journal note is awarded

• When sitting on the ground, HUD now hides itself. Very atmospheric (eventually we’ll make a button that hides HUD… Hopefully)

• Game now auto-saves when Delicate Flower is broken. This may seem harsh, but it will make victory a lot sweeter. Please understand.

• Improved effects in an NPC cutscene

• Fixed missing Salubra title

• Fixed an issue where, after superdashing between scenes, player’s body wouldn’t break objects.

• Fixed a dodgy Camera Lock in White Palace

• Fixed an issue where player could respawn inside White Palace after completing it, forcing them to backtrack in order to leave

• Fixed an issue where a Heavy Sentry could spawn outside of a battle room in Isma’s Grove.

• Increased enemy knockback on Great Slash and Dash Slash

• Added an extra check for Charms equipped, so if a player’s filled notches count is set incorrectly by an error, opening the inventory will recalculate and correct the count

• Fixed an error where Grubfather would sometimes give out less Geo than he should.

• Fixed hitch when entering water

• Fixed an issue where Mawlek’s attack pattern could get stuck in a loop

• Added some flies eager for exciting new scents

• Minor map fixes

• Various small scene fixes

• Various audio improvements and fixes

Patch 1.0.1.4 (15 March 2017)
• Fixed an issue where opening full map via Quickmap shortcut while in a late game area caused a game-freeze

• Fixed an animation error on player character when exiting a late-game cutscene

• Fixed Shrumish Ogre persistence issue

• Fixed an issue where hitting Zote with Dreamnail during his battle cry made him invincible, which he doesn’t deserve.

• Decreased heap size allocation at start-up.

Update 1.0.1.3 (15 March 2017)

• Fixed issue where Soul Master’s shockwave attack would sometimes not spawn

• Fixed issue with sfx not playing correctly on some breakable one-way walls

• Fixed issue for some players whereby collecting a mask fragment would white out the screen

• Fixed display bug for cages in Colosseum of Fools

• Fixed bug on exiting Trial in the Colosseum of Fools that caused player to become stuck behind metal grate

• Fixed a dialogue issue for Iselda

• Fixed sound effects playing on incorrect mixer and thus being unaffected by in-game audio setting

• Fixed issue where Speed Completion achievement was not being awarded correctly

• Fixed an issue with Thorns of Agony charm not firing correctly when taking damage with inventory open

• Increased Geo reward for defeating Entombed Husk

• Fixed inaccurate hitbox on Broken Vessel/Lost Kin when stunned

• Fixed issue in City of Tears where entering a battle room from the left spawned an enemy outside of room

• Fixed an issue where Lifeseeds and their cocoons couldn’t be damaged by Grubberfly beam

Update 1.0.1.1 (15 March 2017)

• Fixed issue where defeating Crystal Guardian and then immediately dying prevented his bench from becoming useable.

• Fixed issue where defeating Crystal Guardian (rematch) and then immediately dying prevented Battle Gate from staying open.

• Fixed City Crest in statue displaying over player.

• Fixed issue with Isma’s Grove battle gates not re-opening on re-entry.

• Fixed players being able to escape tilemap in Abyss Dream.

• Increased Cyclone Slash size

• Fixed intermittent frame-flickering on certain enemies

• Fixed inventory button not opening inventory on Logitech F310 in X mode.

• Added anticipation SFX to certain enemy attacks

• Optimisation: New pooling system for spawned enemies

• Fixed gramatical, and, spelling errers in Game Text

• Fixed Hive Husk displaying incorrect Enemy Dream text

• Added additional SFX to Husk Hive

• Increased Geo awarded by Husk Hive

• Added additional SFX to Hive Soldier

• Fixed an issue where player could travel up through an unbroken window in Soul Sanctum, causing game freeze

• Fixed Gruz Mother sometimes turning into a weird, stretched-out fatty when dying in the Colosseum

• Increased Notch Cost of Quick Slash charm to 3 (affects new files only)

• Slightly decreased invulnerability time for Stalwart Shell charm

• Improved recycling system for frequently recycled objects

• Fixed an issue where Hornet was knocked out of the arena on being defeated, robbing the player of a hard-won victory

• Fixed an issue locking players out of Distant Village event

• Fixed an issue where getting hit with Inventory open and Thorns of Agony equipped caused a game-freeze

• Fixed an issue with lifts in City of Tears becoming inoperable

• Fixed issue with Grubberfly beams firing upward and downwards with Joni’s Blessing equipped, regardless of health remaining

• Fixed an issue with Red Grubberfly beams being fired with Joni’s Blessing/Grubberfly Elegy/Fury charms equipped, regardless of health remaining

• Fixed a Battle Scene in White Palace being triggered prematurely

• Fixed Failed Champion’s dream remaining accessible after his defeat

• Fixed fader stuttering in City lift scenes

• Fixed an issue where Failed Champion’s battle could be triggered prematurely

• Increased effect of Soul Eater charm

• Fixed a lever in White Palace that could be poked through its gate

• Fixed an issue with the Warrior Dream’s sprite lingering on after defeat

• Fixed an issue where player couldn’t jump out of water when up against some walls

• Fixed an issue where player could get locked back into a City room upon return

• Fixed an issue where progress past a Kingsmold battle was blocked by an unopening gate in certain circumstances

• Fixed an issue where dying on a conveyor belt could cause the effect to persist on respawn

• Fixed an issue where roar lock could persist after death

• Fixed issue where shade summoned by Jiji becomes invulnerable

• Fixed an issue where Hornet’s needle’s hitbox could remain after she’s stunned

• Fixed an issue where player could perform actions while respawning from a hazard

• Fixed an issue where player could become invulnerable when blocking a hit with Baldur Shell

• Fixed an issue where Soul could be reimbursed incorrectly when focusing with Shape of Unn equipped

• Fixed the spike respawn location in Soul Tyrant battle to be inside the battle arena.

• Fixed map display for Sharp Shade room showing the whole room whilst only able to access its entrance.

• Remodelled a wall in the White Palace that allowed a challenge to be bypassed.

• Fixed 2 spike pits in Deepnest that respawned the player outside the map.
Numerous small scene fixes.`,storeUrl:`https://www.gog.com/en/game/hollow_knight`,assets:{icon:{localPath:`mock-media/gog/1308320804/images/icon.png`,remoteUrl:`https://images.gog-statics.com/72cb1fcc17bab2312690ff0dcac072491b0400633f64c0c5cf9199ed3c298b79.png`},icon_square:{localPath:`mock-media/gog/1308320804/images/icon_square.png`,remoteUrl:`https://images.gog-statics.com/32169444674e654e90c69913dd982570c27be3d22cd4b5d6201f472c4e9f1c1c.png`},sidebar_icon:{localPath:`mock-media/gog/1308320804/images/sidebar_icon.png`,remoteUrl:`https://images-4.gog-statics.com/72cb1fcc17bab2312690ff0dcac072491b0400633f64c0c5cf9199ed3c298b79_sbicon.png`},sidebar_icon_2x:{localPath:`mock-media/gog/1308320804/images/sidebar_icon_2x.png`,remoteUrl:`https://images-4.gog-statics.com/72cb1fcc17bab2312690ff0dcac072491b0400633f64c0c5cf9199ed3c298b79_sbicon_2x.png`},notification_av:{localPath:`mock-media/gog/1308320804/images/notification_av.png`,remoteUrl:`https://images-1.gog-statics.com/72cb1fcc17bab2312690ff0dcac072491b0400633f64c0c5cf9199ed3c298b79_menu_notification_av.png`},notification_av_2x:{localPath:`mock-media/gog/1308320804/images/notification_av_2x.png`,remoteUrl:`https://images-4.gog-statics.com/72cb1fcc17bab2312690ff0dcac072491b0400633f64c0c5cf9199ed3c298b79_menu_notification_av2.png`},logo:{localPath:`mock-media/gog/1308320804/images/logo.png`,remoteUrl:`https://images.gog-statics.com/284150bf0e0f99576231c8212e2977b49b1b23937cf8878a1ae8d0eb2187e6ff.png`},glx_logo:{localPath:`mock-media/gog/1308320804/images/glx_logo.jpg`,remoteUrl:`https://images-2.gog-statics.com/e0a2e359588dcfd93af4fdf058f48ca8f77a79ad5c015d9f30bbda6190f1b777_glx_logo.jpg`},glx_logo_2x:{localPath:`mock-media/gog/1308320804/images/glx_logo_2x.jpg`,remoteUrl:`https://images-2.gog-statics.com/e0a2e359588dcfd93af4fdf058f48ca8f77a79ad5c015d9f30bbda6190f1b777_glx_logo_2x.jpg`},box_art:{localPath:`mock-media/gog/1308320804/images/box_art.jpg`,remoteUrl:`https://images.gog-statics.com/f4d36161412a6f30994503f3208ba285391b9eaf38bb879b4cf0fca2beabbaef.jpg`},product_card:{localPath:`mock-media/gog/1308320804/images/product_card.png`,remoteUrl:`https://images.gog-statics.com/e0a2e359588dcfd93af4fdf058f48ca8f77a79ad5c015d9f30bbda6190f1b777_product_630_2x.png`},background:{localPath:`mock-media/gog/1308320804/images/background.jpg`,remoteUrl:`https://images.gog-statics.com/613e614f0db93a535591d0658029013a6e78e681cc89d589759da91e4388382f.jpg`},galaxy_background:{localPath:`mock-media/gog/1308320804/images/galaxy_background.jpg`,remoteUrl:`https://images.gog-statics.com/79019bedff2a52b4252bfbab89344a9b0da906e4b1555028fce87d7798b3568c.jpg`}},screenshots:[{index:1,localPath:`mock-media/gog/1308320804/screenshots/01.jpg`,remoteUrl:`https://images.gog-statics.com/7ea90bf1c58ce2687e54a1989d1144420815b4b95a24183ebb2da1967a575cf1_1600.jpg`},{index:2,localPath:`mock-media/gog/1308320804/screenshots/02.jpg`,remoteUrl:`https://images.gog-statics.com/2a7e5c5c7f354168589194417cf0aa2f3af9ac3ffc820c0a8cc4ed70c3d7a588_1600.jpg`},{index:3,localPath:`mock-media/gog/1308320804/screenshots/03.jpg`,remoteUrl:`https://images.gog-statics.com/1e1daac5103b5add0adbbfc485878a408012a557ffe830d57cd6f94e4c1b0419_1600.jpg`},{index:4,localPath:`mock-media/gog/1308320804/screenshots/04.jpg`,remoteUrl:`https://images.gog-statics.com/bf7f6c99f312771b166ab5ffb110ae3ba8ede5ab3dcd729852512a7af2f38b3b_1600.jpg`},{index:5,localPath:`mock-media/gog/1308320804/screenshots/05.jpg`,remoteUrl:`https://images.gog-statics.com/b02afd18dc033c8afd82aaa1d2d39d72c384a4a458ce021e246b180b0a888759_1600.jpg`},{index:6,localPath:`mock-media/gog/1308320804/screenshots/06.jpg`,remoteUrl:`https://images.gog-statics.com/9ed4acab6801ea47c6d8c5f3f0ad52ea102e65e750c7c5a8ec13999b471c97f6_1600.jpg`},{index:7,localPath:`mock-media/gog/1308320804/screenshots/07.jpg`,remoteUrl:`https://images.gog-statics.com/098fc83f268ee0066fe1fb87bb896438e62cdc0575a36f5a7ac6133ad5d10621_1600.jpg`},{index:8,localPath:`mock-media/gog/1308320804/screenshots/08.jpg`,remoteUrl:`https://images.gog-statics.com/296a180c5e68a0f24a21e8d9ae9c3878623ee99fe06c6091d558a2e866aa8976_1600.jpg`},{index:9,localPath:`mock-media/gog/1308320804/screenshots/09.jpg`,remoteUrl:`https://images.gog-statics.com/d8d2a28660407932d8c721e363f032207f7feaadcc5067f23fbc6b921b732ee8_1600.jpg`},{index:10,localPath:`mock-media/gog/1308320804/screenshots/10.jpg`,remoteUrl:`https://images.gog-statics.com/9239fade664996123568b9f582b08a161b3b2b5c27073eace399a3d30d369c7c_1600.jpg`},{index:11,localPath:`mock-media/gog/1308320804/screenshots/11.jpg`,remoteUrl:`https://images.gog-statics.com/ea187d9d9b2661acf031767eb07aab354ae586a7499f6485c6f035eafd71faa4_1600.jpg`},{index:12,localPath:`mock-media/gog/1308320804/screenshots/12.jpg`,remoteUrl:`https://images.gog-statics.com/b568cc3d1b9cb1ba6f2cd235d43a8ec4589af3c6e80c770c3d714f9f3167e160_1600.jpg`},{index:13,localPath:`mock-media/gog/1308320804/screenshots/13.jpg`,remoteUrl:`https://images.gog-statics.com/c830259956266fbd5167b83c23a813979a6a83b248bab783b626810067d499ba_1600.jpg`},{index:14,localPath:`mock-media/gog/1308320804/screenshots/14.jpg`,remoteUrl:`https://images.gog-statics.com/e12dd3a4dc7378d7a26d95f7fd09f3cc16d7d450979313e9c93bed566816eb4c_1600.jpg`},{index:15,localPath:`mock-media/gog/1308320804/screenshots/15.jpg`,remoteUrl:`https://images.gog-statics.com/a80e69f012539cfe0349cadcf7f97b24b1c8f22e22c7619223fbc17c5bde6a86_1600.jpg`}],videos:[{index:1,provider:`youtube`,videoId:`jFwdbtqsM8c`,watchUrl:`https://www.youtube.com/watch?v=jFwdbtqsM8c`,embedUrl:`https://www.youtube.com/embed/jFwdbtqsM8c?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1308320804/videos/thumb_01.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/jFwdbtqsM8c/hqdefault.jpg`},{index:2,provider:`youtube`,videoId:`4wR_FHpA-zU`,watchUrl:`https://www.youtube.com/watch?v=4wR_FHpA-zU`,embedUrl:`https://www.youtube.com/embed/4wR_FHpA-zU?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1308320804/videos/thumb_02.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/4wR_FHpA-zU/hqdefault.jpg`},{index:3,provider:`youtube`,videoId:`T0pF-DuZ1qw`,watchUrl:`https://www.youtube.com/watch?v=T0pF-DuZ1qw`,embedUrl:`https://www.youtube.com/embed/T0pF-DuZ1qw?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1308320804/videos/thumb_03.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/T0pF-DuZ1qw/hqdefault.jpg`}],ambientVideo:{localPath:`mock-media/gog/1308320804/videos/ambient_30s.mp4`,youtubeId:`jFwdbtqsM8c`,embedUrl:`https://www.youtube.com/embed/jFwdbtqsM8c?rel=0&modestbranding=1`,hasLocalFile:!0,clipSeconds:30}},{id:`gog-1640424747`,gogId:`1640424747`,slug:`the_witcher_3_wild_hunt_game_of_the_year_edition`,title:`The Witcher 3: Wild Hunt — Remastered`,releaseDate:`2016-08-29T23:00:00+0200`,developers:[`CD PROJEKT RED`],publishers:[`CD PROJEKT RED`],descriptionLead:`Next-gen version of The Witcher 3: Wild Hunt is available on public "Next-gen" branch in GOG Galaxy or as offline installers in Extras section.`,descriptionFull:`Next-gen version of The Witcher 3: Wild Hunt is available on public "Next-gen" branch in GOG Galaxy or as offline installers in Extras section.\r

\r
\r
\r
\r

\r
\r
\r
\r

\r
\r
\r
     \r

\r
\r
\r
  \r

• product_feature_1640424747`,whatsCool:`product_feature_1640424747`,copyrights:`The Witcher 3: Wild Hunt – Remastered © 2015–2026 CD PROJEKT RED S.A. All rights reserved. Developed and published by CD PROJEKT RED. CD PROJEKT, the CD PROJEKT logo, CD PROJEKT RED, the CD PROJEKT RED logo, REDengine, The Witcher, and The Witcher logo are trademarks and/or registered trademarks of CD PROJEKT RED S.A. in the US and/or other countries. The Witcher game is set in the universe created by Andrzej Sapkowski in his series of books. All other copyrights and trademarks are the property of their respective owners.`,sizeMb:0,tags:[`Role-playing`,`Adventure`,`Fantasy`],features:[`Achievements`,`Cloud saves`,`Controller support`,`Overlay`,`Single-player`],properties:[`Adventure`,`Fantasy`,`Story Rich`,`Atmospheric`,`Role-playing`,`Exploration`,`Classic`,`Choices Matter`,`Great Soundtrack`,`Third Person`,`Open World`,`Sexual Content`,`Mature`,`Nudity`,`Violent`,`Multiple Endings`,`Gore`,`Magic`,`Medieval`,`Vampire`,`Werewolves`,`GeForce NOW`],supportedOs:[`windows`],localizations:[{code:`ar`,name:`Arabic`,audio:!1,text:!0},{code:`cn`,name:`Chinese Simplified`,audio:!0,text:!0},{code:`zh`,name:`Chinese Traditional`,audio:!1,text:!0},{code:`cz`,name:`Czech`,audio:!1,text:!0},{code:`en`,name:`English`,audio:!0,text:!0},{code:`fr`,name:`French`,audio:!0,text:!0},{code:`de`,name:`German`,audio:!0,text:!0},{code:`hu`,name:`Hungarian`,audio:!1,text:!0},{code:`it`,name:`Italian`,audio:!1,text:!0},{code:`jp`,name:`Japanese`,audio:!0,text:!0},{code:`ko`,name:`Korean`,audio:!0,text:!0},{code:`es_mx`,name:`Latin American Spanish`,audio:!1,text:!0},{code:`pl`,name:`Polish`,audio:!0,text:!0},{code:`br`,name:`Portuguese (Brazilian)`,audio:!0,text:!0},{code:`ru`,name:`Russian`,audio:!0,text:!0},{code:`es`,name:`Spanish`,audio:!1,text:!0},{code:`tr`,name:`Turkish`,audio:!1,text:!0},{code:`uk`,name:`Ukrainian`,audio:!1,text:!0}],ageRatings:[{system:`PEGI`,rating:`PEGI 18`,age:18,descriptors:[`Bad Language`,`Violence`,`In-Game Purchases`]},{system:`ESRB`,rating:`Mature 17+`,age:17,descriptors:[`Intense Violence`,`Blood and Gore`,`Strong Sexual Content`,`Nudity`,`Strong Language`,`Use of Alcohol`,`Interactive Elements: In-Game Purchases`]},{system:`USK`,rating:`Not approved for young persons aged under 18`,age:18,descriptors:[]},{system:`BR`,rating:`BR 16`,age:16,descriptors:[`Conteúdo Sexual\r`,`Drogas Ilícitas\r`,`Violência\r`]}],dlcs:[],bonuses:[{id:70273,name:`artworks`,type:`artworks`},{id:70283,name:`avatars`,type:`avatars`},{id:70293,name:`soundtrack (MP3)`,type:`audio`},{id:70303,name:`wallpapers`,type:`wallpapers`},{id:70313,name:`HD videos`,type:`video`},{id:70323,name:`soundtrack (FLAC)`,type:`audio`},{id:70333,name:`paper toys`,type:`game add-ons`},{id:70343,name:`paper toy catalog`,type:`game add-ons`},{id:70353,name:`comics (Reason of State - Part 1)`,type:`artworks`},{id:70363,name:`artbook`,type:`guides & reference`},{id:70373,name:`The Witcher Universe Compendium`,type:`guides & reference`},{id:70383,name:`manual`,type:`manuals`},{id:70393,name:`map`,type:`guides & reference`},{id:70403,name:`comics (Matters of Conscience)`,type:`guides & reference`},{id:70413,name:`Hearts of Stone renders`,type:`artworks`},{id:70433,name:`Hearts of Stone soundtrack (FLAC and MP3)`,type:`audio`},{id:70443,name:`Blood and Wine wallpaper`,type:`wallpapers`},{id:70453,name:`comics (Killing Monsters)`,type:`guides & reference`},{id:70463,name:`Blood and Wine concept arts`,type:`artworks`},{id:70473,name:`Blood and Wine renders`,type:`audio`},{id:70483,name:`Blood and Wine soundtrack (FLAC and MP3)`,type:`audio`},{id:91349,name:`comics (Killing Monsters)`,type:`guides & reference`}],installers:[],changelog:``,storeUrl:`https://www.gog.com/en/game/the_witcher_3_wild_hunt_game_of_the_year_edition`,assets:{icon:{localPath:`mock-media/gog/1640424747/images/icon.png`,remoteUrl:`https://images.gog-statics.com/cda6373769244f5251c1b72dcaf61093044269d9e3df78f70d7a22ac04eb66bf.png`},icon_square:{localPath:`mock-media/gog/1640424747/images/icon_square.png`,remoteUrl:`https://images.gog-statics.com/f9ce1b96fdd1c0f207aba1541593781419e260c2dc72885bccfb7612660f4b80.png`},sidebar_icon:{localPath:`mock-media/gog/1640424747/images/sidebar_icon.png`,remoteUrl:`https://images-4.gog-statics.com/cda6373769244f5251c1b72dcaf61093044269d9e3df78f70d7a22ac04eb66bf_sbicon.png`},sidebar_icon_2x:{localPath:`mock-media/gog/1640424747/images/sidebar_icon_2x.png`,remoteUrl:`https://images-2.gog-statics.com/cda6373769244f5251c1b72dcaf61093044269d9e3df78f70d7a22ac04eb66bf_sbicon_2x.png`},notification_av:{localPath:`mock-media/gog/1640424747/images/notification_av.png`,remoteUrl:`https://images-3.gog-statics.com/cda6373769244f5251c1b72dcaf61093044269d9e3df78f70d7a22ac04eb66bf_menu_notification_av.png`},notification_av_2x:{localPath:`mock-media/gog/1640424747/images/notification_av_2x.png`,remoteUrl:`https://images-3.gog-statics.com/cda6373769244f5251c1b72dcaf61093044269d9e3df78f70d7a22ac04eb66bf_menu_notification_av2.png`},logo:{localPath:`mock-media/gog/1640424747/images/logo.png`,remoteUrl:`https://images.gog-statics.com/b9be38f099a07136a703675087d153e358a3c17e3b90824c2608b3fb999fa18b.png`},glx_logo:{localPath:`mock-media/gog/1640424747/images/glx_logo.jpg`,remoteUrl:`https://images-4.gog-statics.com/536b00d90b91d9248d08aff37920d9706995337cb708cb69fa45e7900edf80b7_glx_logo.jpg`},glx_logo_2x:{localPath:`mock-media/gog/1640424747/images/glx_logo_2x.jpg`,remoteUrl:`https://images-3.gog-statics.com/536b00d90b91d9248d08aff37920d9706995337cb708cb69fa45e7900edf80b7_glx_logo_2x.jpg`},box_art:{localPath:`mock-media/gog/1640424747/images/box_art.jpg`,remoteUrl:`https://images.gog-statics.com/79ac87014addb87a16fb636a404ff8b667865f7059b9bc0a8438b69d17ddd88b.jpg`},product_card:{localPath:`mock-media/gog/1640424747/images/product_card.png`,remoteUrl:`https://images.gog-statics.com/536b00d90b91d9248d08aff37920d9706995337cb708cb69fa45e7900edf80b7_product_630_2x.png`},background:{localPath:`mock-media/gog/1640424747/images/background.jpg`,remoteUrl:`https://images.gog-statics.com/caad29bfa6f8a2b7a42da9ee9ff6d159982b76eb5deb35de53186fef82dfc970.jpg`},galaxy_background:{localPath:`mock-media/gog/1640424747/images/galaxy_background.jpg`,remoteUrl:`https://images.gog-statics.com/445643f95f77b7c7e65bcede9be2330080a58bf25bfd7870a026bd8524b0b6a4.jpg`}},screenshots:[{index:1,localPath:`mock-media/gog/1640424747/screenshots/01.jpg`,remoteUrl:`https://images.gog-statics.com/7f90d3ceac2d240ff069544bd11ea2f5c3bab17c39a812dc2d37479e8958e243_1600.jpg`},{index:2,localPath:`mock-media/gog/1640424747/screenshots/02.jpg`,remoteUrl:`https://images.gog-statics.com/cace52b541391f95311bb24c2cb029f540fde9bef5172424ca67c28dcc7da9ce_1600.jpg`},{index:3,localPath:`mock-media/gog/1640424747/screenshots/03.jpg`,remoteUrl:`https://images.gog-statics.com/9e038ca42618d8bc704fbf4cf411f9bef666c0a8445063f0f70c86b304b6dd48_1600.jpg`},{index:4,localPath:`mock-media/gog/1640424747/screenshots/04.jpg`,remoteUrl:`https://images.gog-statics.com/7df8da7b7a05c8acdb9c1fd5d2cf86a7ab18c9bbd4928cdd094b3b14790ed825_1600.jpg`},{index:5,localPath:`mock-media/gog/1640424747/screenshots/05.jpg`,remoteUrl:`https://images.gog-statics.com/578107838b123ff542615fe9200813db1f5d48eeb3402ee3dbec8c27f0aa04d0_1600.jpg`},{index:6,localPath:`mock-media/gog/1640424747/screenshots/06.jpg`,remoteUrl:`https://images.gog-statics.com/52fc3811335a16ffd5dabaa1c39d7551180cc10d23ed2a43a288c24811dcb477_1600.jpg`},{index:7,localPath:`mock-media/gog/1640424747/screenshots/07.jpg`,remoteUrl:`https://images.gog-statics.com/f5acd81ed1d83a7b1cdfead98473b03a13500b49aac6d5a88f9f4148c9f3e2fa_1600.jpg`},{index:8,localPath:`mock-media/gog/1640424747/screenshots/08.jpg`,remoteUrl:`https://images.gog-statics.com/528df4db27939c81722ff3f6d5b864a7a920f9d886c8f027114ecb170211e3db_1600.jpg`},{index:9,localPath:`mock-media/gog/1640424747/screenshots/09.jpg`,remoteUrl:`https://images.gog-statics.com/eefe9ba349455fe54dd5ef36b39071fcd48401a9b6e2ec95d33cf81b2aad6789_1600.jpg`},{index:10,localPath:`mock-media/gog/1640424747/screenshots/10.jpg`,remoteUrl:`https://images.gog-statics.com/e444f780afb4d8eaac816274dd478d2a888b2c7d642d323535e8352106fd3799_1600.jpg`},{index:11,localPath:`mock-media/gog/1640424747/screenshots/11.jpg`,remoteUrl:`https://images.gog-statics.com/7a2485556af636df295d257f9b1db7b9c8010f3cea256c0a23efc940e7f41a2e_1600.jpg`},{index:12,localPath:`mock-media/gog/1640424747/screenshots/12.jpg`,remoteUrl:`https://images.gog-statics.com/7b2d1026bc763858a687a12c0854a8bdecbcac66bdf563f35cf05ec19c60924e_1600.jpg`},{index:13,localPath:`mock-media/gog/1640424747/screenshots/13.jpg`,remoteUrl:`https://images.gog-statics.com/c5f22316d2c08a1fc08c87efb8e14ff894c927a66a025c2cf7feb2f190e06f98_1600.jpg`},{index:14,localPath:`mock-media/gog/1640424747/screenshots/14.jpg`,remoteUrl:`https://images.gog-statics.com/2cd3acb203a37148e45a38918f6aaf466bc36cf8cad34f04f766a2698d2601e4_1600.jpg`},{index:15,localPath:`mock-media/gog/1640424747/screenshots/15.jpg`,remoteUrl:`https://images.gog-statics.com/de3486cbba0ed383664c25c7bf57a559a10941380719c2fd65b8be23e14cc9e4_1600.jpg`},{index:16,localPath:`mock-media/gog/1640424747/screenshots/16.jpg`,remoteUrl:`https://images.gog-statics.com/9bcb6a6cd658ea21c6923594b2c7747f84eefa713e10cc7d29ded422a233b86e_1600.jpg`},{index:17,localPath:`mock-media/gog/1640424747/screenshots/17.jpg`,remoteUrl:`https://images.gog-statics.com/f35d58de31a866ebf513509df0054ac59ef62fe65c482bd05936e66e814b6d73_1600.jpg`},{index:18,localPath:`mock-media/gog/1640424747/screenshots/18.jpg`,remoteUrl:`https://images.gog-statics.com/7b5769e6788f85474d4368b62679568b3c2ae9f1ff85e01de8241cf15c4fa558_1600.jpg`},{index:19,localPath:`mock-media/gog/1640424747/screenshots/19.jpg`,remoteUrl:`https://images.gog-statics.com/74087cdff405d25e5b114466fcad2bbe307e4a8446734bd916bee6856aa64ffd_1600.jpg`},{index:20,localPath:`mock-media/gog/1640424747/screenshots/20.jpg`,remoteUrl:`https://images.gog-statics.com/b4ead25540a0a827af241c98d2197465e21f1a8c28cd0b9846bede9162bc58d0_1600.jpg`}],videos:[{index:1,provider:`youtube`,videoId:`xisSY6YhvXQ`,watchUrl:`https://www.youtube.com/watch?v=xisSY6YhvXQ`,embedUrl:`https://www.youtube.com/embed/xisSY6YhvXQ?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1640424747/videos/thumb_01.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/xisSY6YhvXQ/hqdefault.jpg`},{index:2,provider:`youtube`,videoId:`_Drp8UOsIas`,watchUrl:`https://www.youtube.com/watch?v=_Drp8UOsIas`,embedUrl:`https://www.youtube.com/embed/_Drp8UOsIas?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1640424747/videos/thumb_02.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/_Drp8UOsIas/hqdefault.jpg`},{index:3,provider:`youtube`,videoId:`1-l29HlKkXU`,watchUrl:`https://www.youtube.com/watch?v=1-l29HlKkXU`,embedUrl:`https://www.youtube.com/embed/1-l29HlKkXU?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1640424747/videos/thumb_03.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/1-l29HlKkXU/hqdefault.jpg`},{index:4,provider:`youtube`,videoId:`c0i88t0Kacs`,watchUrl:`https://www.youtube.com/watch?v=c0i88t0Kacs`,embedUrl:`https://www.youtube.com/embed/c0i88t0Kacs?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1640424747/videos/thumb_04.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/c0i88t0Kacs/hqdefault.jpg`}],ambientVideo:{localPath:`mock-media/gog/1640424747/videos/ambient_30s.mp4`,youtubeId:`xisSY6YhvXQ`,embedUrl:`https://www.youtube.com/embed/xisSY6YhvXQ?rel=0&modestbranding=1`,hasLocalFile:!0,clipSeconds:30}},{id:`gog-1456460669`,gogId:`1456460669`,slug:`baldurs_gate_iii`,title:`Baldur's Gate 3`,releaseDate:`2020-10-06T18:50:00+0200`,developers:[`Larian Studios`],publishers:[`Larian Studios`],descriptionLead:`Cross-platform multiplayer with Steam is supported.

Gather your party, and return to the Forgotten Realms in a tale of fellowship and betrayal, sacrifice and survival, and the lure of absolute power. 

Mysterious abilities are awakening inside you, drawn from a Mind Flayer parasite planted in your brain. Resist, and turn darkness against itself. Or embrace corruption, and become ultimate evil.  

From the creators of Divinity: Original Sin 2 comes a next-generation RPG, set in the world of Dungeons and Dragons.  

Choose from a wide selection of D&D races and classes, or play as an origin character with a hand-crafted background. Adventure, loot, battle and romance as you journey through the Forgotten Realms and beyond. Play alone, and select your companions carefully, or as a party of up to four in multiplayer. 

Abducted, infected, lost. You are turning into a monster, but as the corruption inside you grows, so does your power. That power may help you to survive, but there will be a price to pay, and more than any ability, the bonds of trust that you build within your party could be your greatest strength. Caught in a conflict between devils, deities, and sinister otherworldly forces, you will determine the fate of the Forgotten Realms together.

Forged with the new Divinity 4.0 engine, Baldur’s Gate 3 gives you unprecedented freedom to explore, experiment, and interact with a world that reacts to your choices. A grand, cinematic narrative brings you closer to your characters than ever before, as you venture through our biggest world yet. 

The Forgotten Realms are a vast, detailed and diverse  world, and there are secrets to be discovered all around you -- verticality is a vital part of exploration. Sneak, dip, shove, climb, and jump as you journey from the depths of the Underdark to the glittering rooftops of the Upper City. How you survive, and the mark you leave on the world, is up to you.

allows you to combine your forces in combat, and split your party to follow your own quests and agendas. Concoct the perfect plan together… or introduce an element of chaos when your friends least expect it.

offer a hand-crafted experience, each with their own unique traits, agenda, and outlook on the world. Their stories intersect with the entire narrative, and your choices will determine whether those stories end in redemption, salvation, domination, or many other outcomes. 

 

based on the D&D 5e ruleset. Team-based initiative, advantage & disadvantage, and roll modifiers join combat cameras, expanded environmental interactions, and a new fluidity in combat that rewards strategy and foresight. 

 

through your choices, and the roll of the dice. No matter who you play, or what you roll, the world and its inhabitants will react to your story. 

 

allows you to pause the world around you at any time even outside of combat. Whether you see an opportunity for a tactical advantage before combat begins, want to pull off a heist with pin-point precision, or need to escape a fiendish trap. Split your party, prepare ambushes, sneak in the darkness -- create your own luck!`,descriptionFull:`Cross-platform multiplayer with Steam is supported.

Gather your party, and return to the Forgotten Realms in a tale of fellowship and betrayal, sacrifice and survival, and the lure of absolute power. 

Mysterious abilities are awakening inside you, drawn from a Mind Flayer parasite planted in your brain. Resist, and turn darkness against itself. Or embrace corruption, and become ultimate evil.  

From the creators of Divinity: Original Sin 2 comes a next-generation RPG, set in the world of Dungeons and Dragons.  

Choose from a wide selection of D&D races and classes, or play as an origin character with a hand-crafted background. Adventure, loot, battle and romance as you journey through the Forgotten Realms and beyond. Play alone, and select your companions carefully, or as a party of up to four in multiplayer. 

Abducted, infected, lost. You are turning into a monster, but as the corruption inside you grows, so does your power. That power may help you to survive, but there will be a price to pay, and more than any ability, the bonds of trust that you build within your party could be your greatest strength. Caught in a conflict between devils, deities, and sinister otherworldly forces, you will determine the fate of the Forgotten Realms together.

Forged with the new Divinity 4.0 engine, Baldur’s Gate 3 gives you unprecedented freedom to explore, experiment, and interact with a world that reacts to your choices. A grand, cinematic narrative brings you closer to your characters than ever before, as you venture through our biggest world yet. 

The Forgotten Realms are a vast, detailed and diverse  world, and there are secrets to be discovered all around you -- verticality is a vital part of exploration. Sneak, dip, shove, climb, and jump as you journey from the depths of the Underdark to the glittering rooftops of the Upper City. How you survive, and the mark you leave on the world, is up to you.

allows you to combine your forces in combat, and split your party to follow your own quests and agendas. Concoct the perfect plan together… or introduce an element of chaos when your friends least expect it.

offer a hand-crafted experience, each with their own unique traits, agenda, and outlook on the world. Their stories intersect with the entire narrative, and your choices will determine whether those stories end in redemption, salvation, domination, or many other outcomes. 

 

based on the D&D 5e ruleset. Team-based initiative, advantage & disadvantage, and roll modifiers join combat cameras, expanded environmental interactions, and a new fluidity in combat that rewards strategy and foresight. 

 

through your choices, and the roll of the dice. No matter who you play, or what you roll, the world and its inhabitants will react to your story. 

 

allows you to pause the world around you at any time even outside of combat. Whether you see an opportunity for a tactical advantage before combat begins, want to pull off a heist with pin-point precision, or need to escape a fiendish trap. Split your party, prepare ambushes, sneak in the darkness -- create your own luck!  

• product_feature_1456460669`,whatsCool:`product_feature_1456460669`,copyrights:`© 2020 WIZARDS OF THE COAST. ALL RIGHTS RESERVED. WIZARDS OF THE COAST, BALDUR’S GATE, DUNGEONS & DRAGONS, D&D, AND THEIR RESPECTIVE LOGOS
ARE REGISTERED TRADEMARKS OF WIZARDS OF THE COAST LLC
© 2020 LARIAN STUDIOS. ALL RIGHTS RESERVED. LARIAN STUDIOS IS A REGISTERED TRADEMARK OF ARRAKIS NV, AFFILIATE OF LARIAN STUDIOS GAMES LTD.
ALL COMPANY NAMES, BRAND NAMES, TRADEMARKS AND LOGOS ARE THE PROPERTY OF THEIR RESPECTIVE OWNERS.`,sizeMb:132426,tags:[`Role-playing`,`Turn-based`,`Fantasy`],features:[`Achievements`,`Controller support`,`Co-op`,`Multi-player`,`Multi-player`,`Overlay`,`Single-player`],properties:[`Fantasy`,`Story Rich`,`Atmospheric`,`Role-playing`,`Exploration`,`Turn-Based`,`Dark`,`Choices Matter`,`Third Person`,`Multiplayer`,`Mature`,`Magic`,`Isometric`,`Medieval`,`Romance`,`Choose Your Own Adventure`,`Local Co-Op`,`Tactical RPG`,`Fighting`,`CRPG`,`Local Multiplayer`,`Cats`,`Dog`,`Crossplay`,`GeForce NOW`],supportedOs:[`windows`,`osx`],localizations:[{code:`cn`,name:`Chinese Simplified`,audio:!1,text:!0},{code:`zh`,name:`Chinese Traditional`,audio:!1,text:!0},{code:`en`,name:`English`,audio:!0,text:!0},{code:`fr`,name:`French`,audio:!1,text:!0},{code:`de`,name:`German`,audio:!1,text:!0},{code:`it`,name:`Italian`,audio:!1,text:!0},{code:`jp`,name:`Japanese`,audio:!1,text:!0},{code:`ko`,name:`Korean`,audio:!1,text:!0},{code:`es_mx`,name:`Latin American Spanish`,audio:!1,text:!0},{code:`pl`,name:`Polish`,audio:!1,text:!0},{code:`br`,name:`Portuguese (Brazilian)`,audio:!1,text:!0},{code:`ru`,name:`Russian`,audio:!1,text:!0},{code:`es`,name:`Spanish`,audio:!1,text:!0},{code:`tr`,name:`Turkish`,audio:!1,text:!0},{code:`uk`,name:`Ukrainian`,audio:!1,text:!0}],ageRatings:[{system:`PEGI`,rating:`PEGI 18`,age:18,descriptors:[`Bad Language`,`Violence`]},{system:`ESRB`,rating:`Mature 17+`,age:17,descriptors:[`Intense Violence`,`Blood and Gore`,`Strong Sexual Content`,`Nudity`,`Strong Language`,`Interactive Elements: Users Interact`]},{system:`USK`,rating:`Not approved for young persons aged under 18`,age:18,descriptors:[]}],dlcs:[{id:`1157299235`,title:`Baldur's Gate 3 - Digital Deluxe Edition upgrade`,slug:`baldurs_gate_3_digital_deluxe_edition_upgrade`},{id:`2031538439`,title:`BG3 Toolkit Data`,slug:`bg3_toolkit_data`}],bonuses:[],installers:[{id:`installer_windows_en`,name:`Baldur's Gate 3`,os:`windows`,language:`en`,version:`Release - v4.1.1.7854485 - Patch Patch8_HotFix11`,totalSizeBytes:0x1fe6800000,files:[{id:`en1installer0`,sizeBytes:2097152},{id:`en1installer1`,sizeBytes:0xffd00000},{id:`en1installer10`,sizeBytes:0xfff00000},{id:`en1installer11`,sizeBytes:0xfff00000},{id:`en1installer12`,sizeBytes:0xfff00000},{id:`en1installer13`,sizeBytes:0xfff00000},{id:`en1installer14`,sizeBytes:0xfff00000},{id:`en1installer15`,sizeBytes:0xfff00000},{id:`en1installer16`,sizeBytes:0xfff00000},{id:`en1installer17`,sizeBytes:0xfff00000},{id:`en1installer18`,sizeBytes:0xfff00000},{id:`en1installer19`,sizeBytes:0xfff00000},{id:`en1installer2`,sizeBytes:0xfff00000},{id:`en1installer20`,sizeBytes:0xfff00000},{id:`en1installer21`,sizeBytes:0xfff00000},{id:`en1installer22`,sizeBytes:0xfff00000},{id:`en1installer23`,sizeBytes:0xfff00000},{id:`en1installer24`,sizeBytes:0xfff00000},{id:`en1installer25`,sizeBytes:0xfff00000},{id:`en1installer26`,sizeBytes:0xfff00000},{id:`en1installer27`,sizeBytes:0xfff00000},{id:`en1installer28`,sizeBytes:0xfff00000},{id:`en1installer29`,sizeBytes:0xfff00000},{id:`en1installer3`,sizeBytes:0xfff00000},{id:`en1installer30`,sizeBytes:0xfff00000},{id:`en1installer31`,sizeBytes:0xfff00000},{id:`en1installer32`,sizeBytes:0xe8700000},{id:`en1installer4`,sizeBytes:0xfff00000},{id:`en1installer5`,sizeBytes:0xfff00000},{id:`en1installer6`,sizeBytes:0xfff00000},{id:`en1installer7`,sizeBytes:0xfff00000},{id:`en1installer8`,sizeBytes:0xfff00000},{id:`en1installer9`,sizeBytes:0xfff00000}]},{id:`installer_mac_en`,name:`Baldur's Gate 3`,os:`mac`,language:`en`,version:`BG3 MacOS v7631656 Gold (Release CL 4.1.1.7854485)`,totalSizeBytes:0x2427a00000,files:[{id:`en2installer0`,sizeBytes:4938792960},{id:`en2installer1`,sizeBytes:0xff400000},{id:`en2installer10`,sizeBytes:4294967296},{id:`en2installer11`,sizeBytes:262144e3},{id:`en2installer12`,sizeBytes:0xfff00000},{id:`en2installer13`,sizeBytes:0xfff00000},{id:`en2installer14`,sizeBytes:4294967296},{id:`en2installer15`,sizeBytes:4294967296},{id:`en2installer16`,sizeBytes:330301440},{id:`en2installer17`,sizeBytes:0xffc00000},{id:`en2installer18`,sizeBytes:0xfe700000},{id:`en2installer19`,sizeBytes:0xfff00000},{id:`en2installer2`,sizeBytes:0xff300000},{id:`en2installer20`,sizeBytes:0xffe00000},{id:`en2installer21`,sizeBytes:0xffc00000},{id:`en2installer22`,sizeBytes:0xffe00000},{id:`en2installer23`,sizeBytes:4294967296},{id:`en2installer24`,sizeBytes:829423616},{id:`en2installer25`,sizeBytes:4294967296},{id:`en2installer26`,sizeBytes:4294967296},{id:`en2installer27`,sizeBytes:4294967296},{id:`en2installer28`,sizeBytes:0x87900000},{id:`en2installer29`,sizeBytes:0xffa00000},{id:`en2installer3`,sizeBytes:0xf9c00000},{id:`en2installer30`,sizeBytes:4294967296},{id:`en2installer31`,sizeBytes:4294967296},{id:`en2installer32`,sizeBytes:0x87400000},{id:`en2installer33`,sizeBytes:0xffe00000},{id:`en2installer34`,sizeBytes:0xac100000},{id:`en2installer35`,sizeBytes:0xff100000},{id:`en2installer36`,sizeBytes:0xff800000},{id:`en2installer37`,sizeBytes:0xff400000},{id:`en2installer38`,sizeBytes:0xfff00000},{id:`en2installer39`,sizeBytes:0xfff00000},{id:`en2installer4`,sizeBytes:0xff900000},{id:`en2installer5`,sizeBytes:0xffa00000},{id:`en2installer6`,sizeBytes:0xffc00000},{id:`en2installer7`,sizeBytes:0xffd00000},{id:`en2installer8`,sizeBytes:4294967296},{id:`en2installer9`,sizeBytes:4294967296}]}],changelog:`Patch #1 Now Live! - Aug 25th 2023All information about the recent patch notes can be found [here](https://baldursgate3.game/news/).

Version Number: 4.1.1.3669438

HIGHLIGHTS

Showstoppers

• The Emperor will no longer leave you stranded in the Morphic Pool.
• Starting to use the boat to go to the Morphic Pool, sending that character to camp, and then using another character to make the journey will no longer block you from progressing.
• Fixed a bug where listening in on a conversation as Player 1 and then exiting the dialogue prematurely could result in not being able to interact with anything anymore.
• Fixed an issue causing the Reaction UI to not work correctly and potentially block progress in combat if you save the game in the middle of a reaction.
• Fixed loot in corpses sometimes not appearing in multiplayer until an item is dragged onto the corpse.
• Fixed a bug causing you to get a Game Over screen after helping Downed party members.
• Fixed the Helm of Arcane Acuity crashing the game. The condition is now capped to 7 stacks.
• Attacking an NPC during a dialogue after being Downed will now get you arrested rather than giving you a Game Over screen.
• Fixed an issue where characters could get stuck in an infinite falling loop.
• Fixed an issue with Marcus being resurrected by players hitting him with a dual-wield attack - the second hit will no longer revive him.
Story Flow and Logic

• Wyll should be able to talk about Ravengard being at Moonrise Towers, and will no longer have an exclamation point above his head without having anything new to say.
• Wyll should now be able to tell you what to do next if Ansur is killed and he has an exclamation mark above his head.
• Ravengard no longer addresses non-tadpoled characters as True Souls in Wyrm's Rock.
• Shadowheart should more easily follow up on her proposed romance moments in Act III.
• Fixed conditions being updated before a savegame finished loading. This, for instance, caused the hag to have 0 HP if loading an autosave created when entering the Lower City, preventing you from progressing through related quests.
• Fixed Karlach not going to camp after being freed from the Wyrm's Rock prison if your party was full.
• Jaheira and Minsc's paths are tied after you save Minsc, so if you've forsaken him, Jaheira should now follow after him.
• Fixed bug that made it possible to break up with Astarion without meaning to.
• The drider will now recognise that you're with him when reaching Moonrise Towers if you start following him in the middle of his route.
• Art Cullagh and Fist J'ehlar no longer get so scared of bears and spiders that their quest breaks.
• The Zhentarim will more consistently use the mines after their allies have fallen back to safety, and will no longer actively try to blow themselves up by checking active mines.
• Minthara no longer references irrelevant topics or passes judgement on companions more than once.
• Fixed the dialogue flow when dating Minthara.
• Fixed Minthara's body disappearing at camp after you decide to bring a sweet moment to a terrible end.
• You can no longer recruit both Halsin and Minthara to camp in the same playthrough.
• Changed several precise map markers into more appropriate general area markers, such as for investigating Kagha, investigating the cellar in the Blighted Village, and finding Halsin at the Goblin Camp.
• Made it less ambiguous that you're starting a romance with Gale when choosing certain dialogue options.
• During Gale's spell-teaching scene, you now have the option to picture a future with Gale that falls somewhere in between kissing him and kicking him in the head.
• When confronting Raphael in the House of Hope, Raphael will no longer target his own pillars or allies with Flames of Avernus.
• The Rescue the Grand Duke quest should now receive a proper update about the duke's whereabouts, regardless of the way the quest started.
• Fixed an issue where using non-lethal attacks on Auntie Ethel would still kill her.
• You can now opt to respect the privacy of the bugbear and the ogre outside the Blighted Village again. Don't get in the way of real love.
• Fixed a level design quirk that would allow you to use a spell like Misty Step or Dimension Door to skip part of the main quest sequence in Act II.
• Fixed an issue where the Baldur's Mouth headline about a cute cat could get accidentally overwritten.
• If Wyll isn't recruited, he will now recognise Avatar Karlach and initiate dialogue.
• Made sure Mizora can always interrupt Wyll, no matter where he runs off to.
• Throwing a single coin at the beggars will no longer damage them.
• If Dolly Dolly Dolly curses you with the A Clown in Town condition for making her angry while inside the Moonlantern, she will now paint your face. That'll teach you.
• The Zhentarim at the Goblin Camp should now be more tolerant if you approach them.
Balance

• Made gold bounties more generous in several containers across the game.
• Increased players' HP bonus in Explorer Mode from +50% to +100%.
• Fixed the Freecast tadpole power to properly reset on Long Rest. It was creating infinite spell slots and Sorcery Points for sorcerers.
• Arcane Tricksters' Mage Hand Legerdemain now does not expire until destroyed, and does not lose Invisibility on Long Rest.
• You can no longer have multiple Mage Hands active at the same time.
• The Shield reaction can no longer be used while Silenced.
• Fixed not being able to create 5th Level spell slots from Sorcery Points.
• College of Lore bards can now pick which additional skill proficiency they receive. Bards that are already of the College of Lore need to respec to get this choice.
• Made sure proper spell DC is applied during multiclassing.
• Added spells to bards' Magical Secrets feature: Banishing Smite, Animate Dead, Crusader's Mantle, Hunger of Hadar, Revivify, Sleet Storm, Rage of Enfeeblement, Web, Entangle, Hunter's Mark, Sanctuary, Thunderous Smite, Bone Chill, Eldritch Morphic Blast, Fire Bolt, Ray of Frost, Sacred Flame.
• The Club of Hill Giant Strength now increases Strength to 19 and not some puny 15.
• Fixed a bug with ranged enemies reapplying Hunter's Mark constantly, even when not needed.
• Warlocks' Pact of the Chain summons now get to use their Extra Attack more than once.
• Fixed NPCs sometimes spotting you even if they're not supposed to be able to.
• Fixed an issue where multiple rolls trigger if you walk along the edge of a cone of vision.
• Danse Macabre ghouls will no longer kill you when you Long Rest.
• If you make a successful Saving Throw against a poison, you will now gain immunity to that specific poison for 2 turns.
• Grym, the Protector of the Forge, now deals more damage in Tactician Mode.
• Meenlocks are now immune to the shadow curse.
• Increased the HP and AC of Orin.
• Lorroakan can no longer cast his signature reaction spell, Elemental Retort, when silenced.
• Helped Minthara remember how to use her weapons.
• Fixed enemies targeting you from above through the ceiling in the Gauntlet of Shar.
• Enabled trespass warnings for any additional characters that trespass after the first instead of immediately triggering combat.
• Fixed NPCs attacking outside of their turn when combat starts during forced Turn-Based Mode.
Usability

• Fixed dialogue notifications, like approval ratings and roll results, disappearing too early.
• The Launcher will now remember whether you chose DX11 or Vulkan.
• Fixed the incorrect amount of gold being displayed in all UI menus if the amount is too large.
• Fixed spells like Hex randomly shifting in order, causing you to misclick if you're moving and clicking around intuitively.
• Fixed players who are merely listening in on a dialogue being able to skip lines - only the speaker can now do this.
• Fixed an issue with Camp Supply values for the second local player in multiplayer if they joined during a game. Long Rests will, alas, no longer cost nothing.
• You can no longer interact with another player's inventory (e.g. send multiselected items or use their items) if their inventory is locked.
• Fixed the critical hit text sometimes not appearing.
• Improved the performance of the minimap when new map markers appear or old ones disappear.
• Dyed armour will now appear in the right colour in the Level Up screen.
• Halsin's Wild Shape tooltip will now correctly call him a cave bear.
Visuals

• Fixed the modesty filter not working on dragonborns.
• Fixed earrings on tiefling female strong character models.
• Added a Controller Style option, which allows you to override which controller's icons are displayed.
• Fixed an issue causing the clown makeup to not only not appear on Lae'zel's face when applied, but also remove her characteristic tattoos and makeup.
• Invoke Duplicity now works as an identical copy of your character. And they're not naked.
• Fixed a leather helmet, a metal helmet, and the Helmet of Smiting floating on some character models.
• Undergoing partial ceremorphosis will now rot your teeth!
• Lae'zel's underwear will now more accurately reflect the colour of dyes used on it.
Cinematic Scenes

• Made fixes to kissing scenes with the Origin characters across the game, for example to make sure physical contact is made properly, to account for shorter races, and to account for uneven ground.
• Made sure Dame Aylin's armour and wings are correct in the scene where she kicks Lorroakan's butt.
• Fixed items like mugs and newspapers floating in the air during dialogues - the characters holding them were correctly hidden but the items themselves weren't. Ghosties begone!
• Fixed Scratch's position so you can try to get that ball out of his mouth. Whether he'll let you have it is another matter.
• Improved Volo's aim during your ice pick lobotomy.
• Lae'zel no longer floats up and down during your dialogue where you discuss dating.
• Made sure Wyll has room to dance no matter where you're camping.
• Fixed some cameras that couldn't contain the force that is Astarion in a dialogue with him at night at camp. Also tweaked and added facial expressions where needed.
• The red dragon you see through the telescope in the Emerald Grove will no longer remain blurry after you pass the Perception check.
• Fixed a camera position when Karlach hugs you for the first time after getting her upgrade.
• Fixed the mind flayer not appearing in the cinematic dialogue with Dror Ragzlin if you manually trigger the dialogue.
Loot and Trade

• Traders who stock dyes now also stock dye remover.
• Made Lady Esther available to trade with after you've completed her quests.
• Fish vendors now have more fish to sell. That new bait must be doing the trick!
• Popper the kobold at the circus now sells more oddities.
• Lady Jannath will now have artsy items to trade.
• Skeletons around the Selûnite Outpost no longer have fresh food in their inventory.
• Lohse's portrait is now reachable, chief.
Misc

• Updated the credits and reformatted them into two neater columns.
• The Digital Deluxe DLC's D:OS2 bard songs are now also granted to companions as well, instead of just player avatars.
• All the extra bard songs from the Deluxe Edition will now be available even if you use Lohse's Lute of the Merryweather Bard from the Deluxe Edition.
• DLC rewards will no longer get removed if you load a save with that DLC not installed. Any rewards that were removed due to this will be restored.
• Steel Watcher idle sounds no longer take up streaming bandwidth.
• You can no longer climb the Shambling Mound.
• Optimised the walking bounds of Glut so that it navigates the world and the battlefield better.
CRASHES AND BLOCKERS

• Fixed a crash on loading savegames that had party followers with what we call 'local items'.
• Fixed a random crash when going to Long Rest in the camp on split-screen.
• Fixed a crash in Vulkan API.
• Fixed textures trying to load in twice when they were requested again while still pending unload, which could cause a crash later on.
• Fixed a crash that could occur when destroying projectiles.
• Fixed a crash that could occur when the Sunlit Wetlands illusion dropped.
• Fixed an issue with cross-save that prevented players with unstable internet connections from creating or loading a savegame.
• Fixed clients getting stuck on the loading screen when attempting to join a host game with mods running.
• Fixed a crash related to interacting with the transponder on the nautiloid and then opening the Character Sheet or Party View.
MULTIPLAYER

• Fixed the game thinking you have two controllers and entering split-screen if you connect one controller via Bluetooth and then also plug it in physically.
• Fixed save and load warning messages appearing for non-host players and overlapping on the controller game menu in split-screen.
• Fixed multiple issues when, in a multiplayer game, a client leaves a game during a roll in a dialogue.
COMBAT AND BALANCE

• Fixed not being able to end turn in combat when a character kills an enemy while outside of combat.
• Multiclassing into ranger now correctly provides proficiency in martial weapons.
• Increased the HP of swarms in the Guildhall to bring their totals more in line with level expectations.
• Fixed the Toll Collector's visages not attacking you if she can't initiate combat herself.
• Adventurer Rosanna in the Flophouse is now Level 5 instead of Level 1.
• The Voiceless Penitent in the Lower City is now a Level 10 paladin. A worthy opponent.
• Githyanki will now move position when Crèche Y'llek turns hostile.
• Harper Donner now has the Ability scores and proficiencies of a proper wizard.
• Made sure certain bushes in the wilderness and the swamp in Act I don't block projectiles during combat.
• Fixed the Slayer Form not receiving an AC bonus from killing marked targets.
• The ambushers in the Temple of Bhaal were ambushing and hiding too well. They now correctly wait in ambush or leave, depending on whether their leader is alive or dead.
• The rats in the Gauntlet of Shar should no longer scurry to lower depths after you've engaged them in combat.
• Fixed the hag using an incorrect spell during one of her phases and tweaked the damage values for the spell that she should have been using.
• Made the assault at Moonrise Towers a little less unforgiving if Jaheira is alone or dead and you don't have the Harpers to help you.
• Fixed the Flaming Sphere having an Attack of Opportunity.
• Fixed an infinite damage loop between The Oak's Father Embrace and Justiciar Avengers in Tactician Mode.
• Fixed Archfey warlocks not being able to use their warlock spell slots if they are a lower level than regular spell slots when multiclassing.
• Fixed the Sneak Attack reaction not working if a melee finesse weapon is not equipped.
• The Durable feat now has the intended maximum Constitution of 20.
• Fixed some Smokepowder Arrows having an incorrect weight and price.
• NPCs are now less likely to attack Spiritual Weapons.
• Fixed Spiritual Weapon and Spirit Guardian receiving a to-hit bonus in Tactician Mode.
• Spiritual Weapon upcast to 6th Level will now have the correct 36 HP when spawned.
• Second Wind and Lay on Hands healing amounts now correctly scale with class level rather than overall character level.
• Fixed characters trying to move into combat position if they're casting a spell, so they no longer move back and forth from their combat position and spellcasting.
• Mimics will now react to being attacked from afar.
• Using the 'Call Forth Allies' summons no longer causes allies to enter combat hostile towards you.
• Allies now always join combat no matter the distance they are from enemies when summoned.
• Whirlwind no longer requires Concentration and has been reduced to 3 rounds.
• The Owlbear Wild Shape will no longer lose access to its Rage charges at Level 8.
• Spiders in the Goblin Camp should no longer stack on top of each other when they're trying to bite their victim.
• Minthara is no longer immortal for the entirety of the attack on the Emerald Grove.
• Fixed goblins rolling Initiative while in combat and skipping their turn at the Goblin Camp checkpoint.
• Halfling cultists in Crèche Y'llek now wear leather armour.
• Fixed the combat AI timing out and ending the turn due to the game trying to create a puddle when it wasn't possible.
• Reduced the flesh golem's attack damage in Explorer Mode.
• Tweaked the relationship between goblins and spiders: goblins will react if you attack the spiders, but the spiders don't care much for the goblins and won't join their combats.
• Fixed Auntie Ethel dying instead of getting Knocked Out even when Non-Lethal Attacks are toggled on.
• In Tactician Mode, meenlocks now have increased Dexterity and Constitution stats, as was intended.
• In Tactician Mode, dinosaurs now have an Extra Attack.
• In Tactician Mode, Houndmaster Pol's dogs now have a Terrifying Howl action.
• Gremishkas' Panther Polymorph now has Jump.
ACTIONS AND CONDITIONS

• Dragonborns' Breath Weapon attack now scales with your character level and uses Constitution as its Saving Throw.
• Made sure Kith'raki Inferno can only be used once, as intended.
• Sapped characters now always fail Dexterity and Strength Saving Throws.
• Fixed Pommel Strike being able to knock out characters that are immune to being knocked out.
• The Winged Horror Claw attack no longer paralyses undead.
• The Magic Weapon spell upcasted to 4th Level or higher now grants the correct bonus value.
• Corrected the DC of Death's Head's Stunning Gaze, and fixed the distance in the description (which said 9m instead of 18m).
• Fixed the Feared condition causing a Saving Throw even when the affected character is in the direct line of sight of the source of the Fear.
• Added a workaround for cases where casting the Silence spell caused the game to freeze for long periods.
• Fixed certain savegames where you cannot talk to any or certain NPCs after the Silence or Garotte spells were used.
• Multiattack spells such as Flurry of Blows should now only trigger the Netherbrain's Psionic Rebuke reaction when the final attack is landed, instead of after the first attack.
• Fixed Minor Illusion and Invoke Duplicity causing an infinite loop of starting and ending combat.
• Symbiotic Entity now works with unarmed attacks.
• Wild Magic Surge: Retribution now also works for ranged attacks.
• The Crusader's Mantle action now shows the aura radius during its preview.
• The Telekinesis spell now works correctly when you attempt to use it from the hotbar.
• Fixed the Sword of Life Stealing's effect not triggering when dealing a critical hit.
• Insect Plague now correctly rolls a Constitution Saving Throw each turn to deal full or half damage. Characters will also make a Saving Throw if they walk into the Insect Plague for the first time each turn.
• Fixed Shield of Thralls being able to stun allies.
• Ki Resonation Blast targeting now shows the correct 5m AoE around the target.
• Fixed Stinking Cloud not reapplying its condition to characters that had the condition on the previous turn.
• Fixed Silence blocking casting Ice Knife.
• Mystic Carrion's canopic jar condition is no longer removed on his death.
• Fixed the Exposing Bite condition being removed on any attack instead of only melee attacks.
• Fixed the Cloud of Daggers spell sometimes not being considered a hostile action and not starting combat.
• Fixed the Stoneskin spell granting resistance to magical damage - it should now only provide resistance to non-magical damage.
• Fixed the Prepare and Brace weapon actions requiring 75% movement to be available. Also fixed the associated misleading 'Can't be Immobilised' warning when that happens.
GAMEPLAY

• You now gain XP for enemies destroyed at the end of the lakeside ritual by Last Light.
• Entering the city sewers from a certain location now gives the same exploration XP as other routes.
• Added XP rewards for the area around the Mason's house in the Shadow-Cursed Lands. Because you deserve it.
• When defending Halsin's portal, individual enemies now give less XP.
• Fixed a bug allowing you to use the Knock spell to unlock magically protected doors in Cazador's dungeon.
• Fixed the Oil of Combustion exploding after its condition expires.
• Fixed the Wall of Fire area of effect not matching the target indicator.
• A Scroll of Summon Quasit should now drop even if the container that held it was destroyed.
• The Planar Ally: Cambion fire surface no longer creates a fire surface on death.
• Made adjustments to balance Danse Macabre and fixed the School of Necromancy version to summon creatures correctly again.
• Crystals in the Astral Prism can now only be broken with the Orphic Hammer.
• Certain skeletons in Crèche Y'llek will no longer be highlighted when pressing the Alt key.
• Fixed a vase that was creating a water surface that could not spawn.
• Fixed a potential performance issue caused by one of the turrets beneath the Emerald Grove.
• Gave the prison guards at Moonrise Towers more fitting staves.
• Updated the situation involving Nettie's poison so that you can use Alchemy rather than her cauldron.
• Doozy the Dunce will now actively look for his ring in the mud.
• You can now cure the zaith'isk debuffs with tadpoles.
• Partial and full ceremorphosis now remove the zaith'isk debuffs.
• Shar will no longer clone the tadpoles themselves in the Mirror Trial.
• Made it easier to select Cloakers and made them sneakier at Sneaking.
• Added some generic headlines back into the Baldur's Mouth gazette if you generate a lot of papers.
• You should no longer need to disarm the Crushed Spike Trap near the nautiloid crash site.
• Fixed Undead Thralls not using increased proficiency bonuses at higher levels.
• The cambion from the Infernal Rapier can now be dismissed.
• You can no longer use Dimension Door on creatures that are Grounded.
• The Transmuter's Stone's cooldown can now be reset by the Potion of Angelic Slumber.
• Fixed the Trial of Courage being half as long as necessary, dead enemies staying in the combat, and some characters not joining the combat.
• Fixed a Perception check not triggering correctly in the sewers near Basilisk Gate due to a line-of-sight issue.
• Fixed the Encumbered condition not always reacting correctly to changes to your weight.
• Characters that leave the location you're in will now have their summons dismissed.
• Using the ladder in Zevlor's secluded chambers is no longer forbidden.
• The sloop at Moonrise Towers Prison will no longer leave with you even if you choose to stay.
• Increased the range at which restoration pods work in the High Hall so that you can reuse them on party members who were standing far away when they were first used.
• Fixed characters floating or squatting when they become visible, for example after cinematic dialogues.
• Fixed Contagion Poisoned disappearing after one successful Saving Throw during Stage 2 or Stage 3.
• Fixed Mind Sanctuary allowing a free action if you didn't have any before entering the aura.
• Fixed the Sharpshooter feat not applying its penalty to off-hand ranged attacks.
• Characters will now sheathe the Everburn Blade when idle.
• Fixed the Twisting Vines surface expiring early instead of ticking with combat turns.
• Fixed the Wavemother's Robe not providing Cold resistance.
• Wild Shaped players can no longer run around the final confrontation with Ketheric without triggering a reaction.
• Fixed Concentration not updating correctly after you load into a new region.
• Fixed Wild Magic: Vine Growth not triggering correctly for barbarians.
• You can no longer avoid Ansur by sneaking or being shapeshifted when interacting with him.
• Added a Perception check to a particular still life painting in the Lower City.
• Fixed a bug where switching characters right before a cinematic would cause the cinematic to not play.
• Talking to Topaz no longer consumes a Wild Shape charge.
• Fixed spells that should work on allies sometimes not working on certain party members.
• Fixed a bug where if a player character or NPC stops being affected by a Silencing spell, they can no longer talk to anyone.
• Fixed Minsc not following your party even if he's grouped and recruited as a companion.
• Tweaked the Action Surge achievement to only allow specific spells to count multiple times.
• Fixed a black screen appearing at the end of the tutorial if a dead avatar is in a companion's inventory.
• Adjusted the outer bounds of the Nyrulna trident.
• Made some especially repetitive overhead dialogues in the Emerald Grove less annoying.
• Fixed the Crawler Mucus and Malice poison flasks applying weapon coating when thrown like a grenade, instead of applying their poisonous condition like other poisons.
• Fixed Wild Magic: Protective Lights not highlighting affected allies.
• Fixed Fist of Unbroken Air not applying fall damage when pushing the target.
• Fixed some keybind options that weren't working and removed some old ones.
• You will no longer be thrown into the Moonrise Towers jail if the emergency lever has already been activated.
• All broken Moonlanterns, not just Nere's, can now be investigated in a dialogue.
FLOW AND SCRIPTING

• The 'The Best Offence is Virtually Nonsense' background goal for soldiers is no longer missing from the game.
• The 'An Apple a Day Keeps the Scalpel Away' background goal for soldiers is no longer unlocked at the wrong moment.
• Fixed the 'Not Another Soul' background goal sometimes completing after the wrong combat.
• Fixed an issue where killing the mind flayer at the nautiloid crash site triggered the 'Fresh Kindle for the Fire' background goal. Now it correctly triggers 'To Sleep, Perchance to Dream Tentacled Dreams' instead.
• During the attack of the Emerald Grove, Lump and the ogres will no longer attack Cerys.
• Fixed the elevator summon stones in the Gauntlet of Shar remaining active even after the elevator has arrived at its destination.
• The Guardian of Faith in Crèche Y'llek will no longer reappear after you've killed it.
• We've asked Shadowheart to be more careful with the mysterious artefact and not let guards take it from her when being sent to prison.
• Made various improvements to how the gith react to combat in Crèche Y'llek.
• Fixed a potential softblock that made it more difficult to find the self-destruct code for the Neurocitor.
• Fixed some issues with the hostility of the eagles on top of Rosymorn Monastery: they will now be hostile when summoned, and will no longer be hostile if you enter their nest without being spotted.
• Added a fade between the Dark Urge and Karlach's dialogue with Gortash and his main dialogue during the inauguration at Wyrm's Rock.
• Fixed an issue where killing Nere, Wulbren, or Karlach with Necrotic, Cold or Acid damage would result in failing quests to get their heads.
• Fixed a bug with Gortash not attacking the Dark Urge and Karlach immediately after they choose to attack him in Wyrm's Rock during the inauguration.
• Fixed Gortash talking about 'clearing up mysteries' twice if he is confronted by the Dark Urge and Karlach and they agree to listen to him.
• You no longer need to pass a Survival check to find the Brewer's alchemy stash after learning about it from his research notes.
• Priestess Gut should now be more careful with her Potion of Sleep and not put it up for sale or drop it on death.
• You no longer need to pass a Survival check to find the secret stash of the blue jay near Rosymorn Monsastery after it reveals its location.
• Florrick now understands that if you're sneaking around her cell at Wyrm's Rock Prison when trying to rescue her, the sneaking is for her own benefit.
• Fixed Astarion talking about things that are no longer relevant.
• Removed an incorrect line when Companion Astarion meets Ulma after killing Cazador.
• Fixed a rare edge-case where the Dark Urge could miss the battle at the Temple of Bhaal, meaning Bhaal should have been disappointed, but they would also end up being able to choose whether to accept or resist Bhaal.
• Fed Three-Piece, Bad Twin Bubbins, and Carlorina the Wolf some more lines.
• Fixed the game sometimes not recognising that the party has met Karlach.
• Tweaked an endgame dialogue flow in case Karlach is in the party and not a mind flayer.
• Karlach will now enter a rage even if she was defeated and resurrected while fighting the paladins, as long as she is near where the fight happened.
• Karlach will no longer ask Lae'zel about being betrayed by Vlaakith in Crèche Y'llek if it didn't happen.
• Characters with the Dual Wielder feat will no longer see their weapons duplicated in one of Shar's trials.
• The statues in the Gauntlet of Shar will no longer have an option to give Shadowheart permission to undertake the trial if she did not ask for it.
• Fixed some flow issues in dialogues with the Dark Urge and Minsc.
• Fixed the hostages getting stuck and not running to the submersible if you left the Iron Throne when warned by Gortash and then returned later.
• Fixed not being able to speak with Volo in Act III if you poisoned the goblins' brew while Volo was performing on stage at the Goblin Camp and you didn't save him afterwards
• Fixed Mayrina appearing in Baldur's Gate if you gave her to the hag in Act I, and fixed some savegames with this bug in them if you hadn't progressed through the related quest in the city.
• Fixed the hag being hostile to players from the beginning of Act III.
• Steel Watchers will now more correctly and consistently choose sides (e.g. fight alongside mind flayers in the outburst) in different states of the city of Baldur's Gate.
• Fixed the dead family members in Ambrust's House disappearing.
• Jaheira and Minsc's paths are tied after you save him, meaning that if you've forsaken him, Jaheira will now go after him.
• Fixed the owlbear cub not becoming a camp follower when it should due to choosing certain dialogue options in its scene at night.
• Fixed an issue causing the post-credit scenes to be skipped in old savegames.
• Your Dream Visitor now asks you to gather your allies if you use a waypoint to leave the Shadow-Cursed Lands.
• All players are now presented with the option to destroy or dominate the Netherbrain regardless of the presence of the Dark Urge.
• The Spear of Night marker should be removed now upon finding the room it is stored in.
• The Dark Urge now has a specific flow when talking to Minthara after killing Orin.
• You can no longer ask Avery Sonshal about Felogyr more than once in the Lower City.
• You no longer need to unlock the printer again if you haven't changed the headline yet after unlocking it once.
• Fixed Art Cullagh sometimes talking about someone as though he isn't right there in the room.
• Fixed a bug where Halsin would fail to return to the Emerald Grove even though he said he would meet you there.
• Fixed repeating lines in the dialogue with Chell during the celebration at camp.
• Gale's mirror image that invites you for a private conversation should no longer talk to companions.
• Elminster should no longer repeat his lines if you send him to camp and leave him there for an extended period of time.
• Fixed some potential instances of party members becoming neutral to each other.
• Auntie Ethel's illusion at the entrance to her cellar should no longer appear inside the walls.
• Added fading to the transitions between Kagha's dialogues and the druids' assault on the tieflings.
• Bugthimble now exclaims before turning hostile if you interact with her coffin.
• Fixed some flow issues in dialogues with Jaheira.
• Made sure the coffin maker now takes the money you offer him.
• Fixed not being able to talk to Origin companions about Ketheric after he escapes.
• Added a dialogue option to allow you to refuse Raphael and enter a Game Over state if you'd already refused him once before.
• Fixed a potential blocker when trying to leave the Astral Prism after you've decided how to deal with Orpheus.
• Tidied up the dialogue flow if you used the Supreme Tadpole but then chose to put it away.
• Fixed the same dialogue with Orpheus in the Astral Plane triggering twice before you free him.
• Lae'zel will no longer mention Astarion coming for your neck during the camp celebration if he hasn't revealed he's a vampire yet.
• Fixed an issue where bribing Klaus at the circus entrance didn't deduct gold from your inventory. No such thing as a free clown.
• Fixed an issue where goblins could start a dialogue about you making noise and waking them up, even if the goblins have already left the camp.
• Fixed a line for the drow in Sharess' Caress not recognising a client of their sibling.
• Fixed being able to talk to Gale about his last night if you weren't there.
• Fixed an infinitely looping dialogue with Sazza.
• Fixed the Stormshore Tabernacle shrine acting as though you had donated, despite no donation having been made.
• You can now tell Devella, after saving her from the serial killer, that you already killed Orin.
• Fixed a VO cut-off and potential dialogue blocker with the Inquisitor in the Knights of the Shield hideout.
• Fixed a missing ready check for inter-region waypoint travel.
• Made sure you go to a specific active camp for the camp night during inter-region travel.
• Fixed one of Florrick's lines not playing after you rescue her from Waukeen's Rest.
• You can update Ravengard on a certain request he had for you without having to go through his dialogue again.
• Moved the location of Elminster in camp, so that his dialogue with Gale is a lot more likely to happen when we want it to.
• You can now talk to the captain's wolves, Ur'uth and D'hak, using Speak with Animals.
• Improved the flow for the Mage Hand and the gremishka in Crèche Y'llek, in particular making it harder for it to break out of its box.
• Talking and submitting to the dying mind flayer near the crash site will now only kill the player submitting to it rather than all companions listening in.
• You can no longer skip the 'spotted' cinematic scene of the skeletons in the Chapel crypt, and the fight will always trigger as expected.
• Voss will now wait for you in the sewers if he promises to.
• Fixed being able to talk to Wyll as though you'd already met and recruited him if you killed Karlach before the scene at the Emerald Grove gate.
• Prior to the dialogue with Orin, if her abductee was rescued by someone other than the Dark Urge, the abductee will now be teleported out so it doesn't break the duel when they wake up.
• Failing to help Astarion with Raphael's quest now leads to him breaking up with you.
• Isobel will stop repeatedly dragging you into conversation at the end of Act II.
• Toobin no longer tells the Gondians to leave if they are all dead in the Steel Watch Foundry.
• The telescope in the Emerald Grove won't show the red dragon anymore if the event with githyanki near the Mountain Pass has already happened.
• Companions will no longer talk about saving the crèche from imminent destruction if its destruction was never triggered.
• Shadowheart will no longer talk about a fight with Lae'zel that did not happen.
• Fixed the heroic statue from the circus sculptor Boney getting stuck in Karlach's tent in the farm camp. Also fixed it not appearing in the Elfsong Tavern camp.
• Changed the positions of the orthon when he appears at the Lower City camps.
• Fixed Boney, the circus sculptor, not letting you trade with him after the fight in the circus is over.
• You will no longer take your summons with you when teleported to the jungle by the djinni.
• Fixed a dialogue with Shadowheart in the Shadow-Cursed Lands showing an empty line if you triggered it twice.
• Shadowheart will no longer try to flee when attacked while she is unconscious on the beach.
• Fixed characters like Nine-Fingers and Minsc talking about Jaheira as if she's alive and recruited if she isn't.
• Improved how Haarlep handles crimes in the House of Hope.
• Synchronised the destruction of Orpheus' chains more closely with the Orphic Hammer's spell.
• Freed prisoners from Moonrise Towers will now react to crimes committed by players.
• Made sure no harmful conditions on the Emperor carry over from Act II to the endgame.
• Adjusted the conditions for Haarlep's follow-up scene in Baldur's Gate.
• Avery will now give you more potent free fireworks if your allegiances align.
• Fixed Mirkon's dialogue not triggering after defeating the harpies, particularly for Wild Shaped characters.
• Jaheira is now always forced out of combat groups once she is recruited or the assault on Moonrise Towers is over.
• Fixed Fezzerk maintaining his Surrendered condition after being looted and fixed fleeing characters from being considered permadead in certain cases.
• Fixed Gale appearing in cinematic dialogues after his dramatic end.
• Pandirna, the paralysed tiefling, can no longer witness the guard being killed to prevent the tieflings suddenly becoming hostile as Pandirna's witness report would happen off-screen.
• Mol no longer repeats 'Kids! Scatter!' indefinitely.
• Withers no longer re-engages you in dialogue from a distance after you've already entered the Watch Citadel in the Upper City.
• Cal and Lia now react properly to Rolan's death while they're in Last Light.
• Made sure you can talk to Sarevok during the blood baptism if someone is standing in his way.
• You can now use the key you can loot from Malus Thorm to free his patient.
• Fixed the flow for Anders' reaction after you fulfil his request to hunt down Karlach.
• Fixed Gale making the same comment every time you speak to Bernard.
• Companions and dangerous Wild Shapes like wolves and bears won't stop the drider from escorting you to Moonrise Towers anymore.
• Companions will now comment when talking to the entrance guards at Moonrise Towers.
• You can now go through Varsh Ko'kuu's dialogue only once, so listen up!
• Before the final fight, when playing as Gale, you can now properly address your companions (or lack thereof).
• In the Elfsong Tavern, you cannot ask Lakrissa about Alfira if Alfira is already dead.
• The Myconid Sovereign now gives you the intended explosive.
• Fixed an issue preventing you from reporting to Manip Nestor about explosive toys in the barn before disarming or detonating them.
• Fixed an issue where talking to Manip Nestor after being caught by other guards could result in him sending the player to prison.
• Volo will now appear at camp immediately after being saved.
• Fixed Lae'zel triggering a discussion about the zaith'isk on certain camp nights before you've used it.
• Committing two crimes at the same time will not always result in hostility.
• When the Dark Urge wakes up with blood on their hands, this should no longer provoke attacks from camp followers and the victim's fate should now be clearer if the Dark Urge is killed that same night. The conditions for paladins losing their oath that night have also been refined.
• Fixed companions mentioning a dead tiefling in the House of Healing in Reithwin even though there's only a dead goblin on the bed.
• Ravengard will no longer react to crimes committed against Mizora.
• Oskar will no longer linger in Jannath's Estate if Lady Jannath has kicked him out.
• Oskar will no longer fight Kerri in the final combat; instead, he will cower.
• Lady Jannath will no longer talk to you as if the house is haunted if you've already exorcised Kerri.
• Shadowheart's approval will now be affected when you loot the cache in the owlbear cave.
• If you don't intervene, Devella will no longer appear to die in the dialogue with Dolor and will be killed by the doppelgangers afterwards.
• After Dolor's soliloquy, if you pick the Stealth dialogue option, you will remain in hiding after the dialogue.
• Halsin now shows up in other characters' dialogues at camp at the end of Act II.
• Fixed a repeated line in a dialogue with Wyll about his eye.
• If Astarion has died, you can now report this to Gandrel.
• After Mol alerts the guards about you, they will no longer approach with a crime dialogue multiple times.
• Removed some references to the Sentient Amulet quest when interacting with the coffins in the Open Hand Temple Crypt.
• If you refuse to suffer the Mad Monk's madness in the Open Hand Temple Crypt, party members will be surprised by the ensuing combat.
• Minthara will now speak to you if you kill Sazza near her.
• You can no longer tell Zevlor to do as Kagha says if she's dead.
• The endgame dialogue that begins when dominating the Crown of Karsus will now play even if you have Downed characters.
• Your Dream Visitor should continue to refuse to speak to characters without tadpoles in their brains.
• Fixed an issue where deep gnomes would disappear after being saved in Grymforge and resting if you didn't talk to them, which resulted in the quest to save them being blocked.
• Killing the Emperor at the end of Act II will now trigger a Game Over.
• Fixed the hag in Act III being hostile by default if you attacked her in the Teahouse before she escaped to her lair in Act I.
• Fixed an issue where Sazza gets stuck waiting at the entrance to the Goblin Camp if she was rescued from the Emerald Grove.
• Fixed an issue relating to Lump and the ogres killing Cerys if they were summoned during the attack on the Emerald Grove, and both Asharak and Zevlor are dead.
• Quests to save Ravengard won't wrongly state that he is in the Iron Throne if you skipped Gortash's ceremony.
• You can no longer send items to camp during the endgame state.
• Made sure Ravengard is at camp after you rescue him from the Iron Throne.
• Fixed Mizora's camp dialogue where she offers a pact concerning Ravengard not triggering if Ravengard was knocked out during Gortash's ceremony.
• Fixed a crash when attacking Jaheira's children in a specific party setup.
• Fixed a scenario where players in the endgame could kill the Emperor but would still continue playing.
• NPCs no longer react to bard performances if the Bard is in combat: fixes spamming of reactions.
JOURNAL

• Improved the journal updates for Lae'zel in Act III.
• Updated some objectives and entries in the Deal with the Devil and Save Hope quests to be more granular and precise.
• Added a new quest step for when you kill Sarevok before finding Valeria at the Murder Tribunal.
• Halsin's Act I quest now closes with the correct update even if you managed to skip a couple of his scenes.
• The Find Mystic Carrion's Servant quest will now close properly if you give Thrumbo or Thrumbo's jar to Mystic Carrion.
• Fixed an issue with the journal flow for The Hellion's Heart.
• The journal will now know whether you already know about the three goblin leaders.
• A new journal entry will now unlock when you show Valeria the murder weapon.
• Made journal improvements for the Lifting the Curse quest so it's easier to know where to meet Halsin.
• Jaheira's quest updates correctly in Act II now if you recruit her right away rather than waiting until Act III to update.
• Fixed journal markers leading to hidden doors in the Goblin Camp.
• The journal now provides better guidance about what to do after freeing Minthara from Moonrise Towers.
• The journal and dialogues for Lae'zel in Act III will now correctly reference past events when she's left in camp.
• Added a journal update for Lae'zel's quest when you find out how to enter the House of Hope.
• Improved journal feedback when progressing through Karlach's quest to upgrade her infernal engine.
• Making a deal with the rats in the Gauntlet of Shar will only close the Break Yurgir's Contract quest when you discover their importance to Yurgir's contract.
• The journal updates regarding betraying Halsin are now more accurate.
WRITING

• Fixed an unpolished subtitle in a dialogue between Astarion and Cazador.
• Removed a spell description for Guiding Bolt that was unique to the controller UI. The same one is used everywhere now.
• Added a lore description to the Ring of Murderous Opportunity.
• Amended the Muddy condition description to mention slowing, not halting, affected targets.
• Gave two Divination Wizard Prophecy abilities exciting names.
• Fixed an incorrect dragon name.
• Added text to indicate dragon landing spots in the combat at the High Hall.
• Fixed the names of levitating platforms in the Mind of the Netherbrain.
• Made several tweaks to tooltips for clarity and accuracy, such as the Divine Strike variants, Sneak Attack, and Kereska's Poison.
• Updated the Danse Macabre tooltip to not mention corpses.
• Fixed several text issues like typos and mismatches between subtitles and VO.
• You can no longer bring up Mystra before you know about her when talking to Gale after the camp celebration.
• Rewrote a book to align more closely with dragonborn lore.
• Updated the descriptions for Gale's and Astarion's camp clothing.
• Altered Symbiotic Entity description to specify that the extra damage works on unarmed strikes too.
• Warding Bond spell tooltip now mentions that the caster shares damage with their warded ally.
• The Uncanny Dodge tooltip now mentions that it is a reaction.
• The content should now correspond with the titles in the books about Selûne and Shar in the owlbear cave.
• Fixed some flow issues and reworded a dialogue option for Avatar Gale to make it clearer that Gale explodes on top of the Netherbrain alone.
• Fixed a blank dialogue option when talking to Halsin.
• Updated the descriptions for the debuffs given by the zaith'isk to suggest a possible solution.
• Reworded a dialogue option to make it clearer that you are inviting a kiss from Wyll.
• Amended half-orcs' Savage Attacks to mention the correct amount of extra damage dice on a critical hit.
• Clarified in the Illithid Powers tutorial pop-up that tadpoles are a shared party resource.
• Cambions in the House of Hope are now called Vengeful Cambions.
• Fixed the Blood of Lathander's Sunbeam tooltip incorrectly stating you can recast it in combat for free.
• Rewrote Hunter rangers' Level 11 Multiattack ability to explain the separate attack rolls against targets.
• Amended a Sage background goal to be less misleading.
• Changed the incorrectly named 'Mirror Trial' to 'Self-Same Trial'.
• Added an upcast damage description to the Cloudkill tooltip.
• Fixed the upcast description for Gaseous Form.
• Corrected the information on the Blight spell tooltip about the effect on plant creatures.
• Avatar Lae'zel no longer ends up with only one choice in the confrontation with Shadowheart in camp.
• Updated the lore description of the Floral Key to Fraygo's Flophouse.
• Added a display name for a secret door in the Lower City.
• Added dialogue options for players who don't have the Orphic Hammer to declare to the Emperor that they're going to try to find a way to free Orpheus (so long as Raphael is alive and able to show up to offer that solution).
• Added a subregion name for the Hag Survivor Basement.
LOOT AND TRADE

• One of the chests in the Emerald Grove now has more treasure.
• Fixed meenlocks not carrying any belongings.
• Added some missing poison ingredients in the Brewer's stash.
• The Banite clerk at Felogyr's Fireworks will now sell free samples.
• The Steel Watch Titan now carries Infernal Metal.
• Improved the loot for Auntie Ethel when she's in the city.
• Added treasure to the buried mound revealed by the blue jay near Rosymorn Monastery.
• Added more gold to the Risen Road Tollhouse treasure.
• Stonemason Kith, A'jak'nir Jeera, and Entharl Danthelon now sell Scrolls of Revivify.
• Servants of Umberlee now carry more belongings.
• Fixed a pouch in Wyrm's Crossing missing its treasure.
• Filled the pockets of Shar's Sentinels in the Sharran Sanctuary.
• Added more valuables to the chest from the Rescue the Trapped Man quest.
• Worgs now drop Worg Fangs.
• There are now fewer empty bottles in alcohol-related loot.
• Looting Kagha and the Shadow Druids is now permitted if you enter combat with them.
• All gremishka nests will now have loot.
• Looting the corpses of the goblins Wyll kills during the fight at the Emerald Grove's front gate is now permitted.
• Alchemical elixirs aren't as rare for higher levels anymore.
• Keys now cost 1 gold instead of 0.
• Fixed being able to barter for the Hellrider's Pride reward.
• Fixed magic items not spawning correctly at the traders in rare situations in Act I.
• Slightly tweaked the frequency of Hyena Ear drops.
CHARACTER CREATION AND LEVEL UP

• Skill proficiency selection has been fixed on both keyboard and controller.
• Removed a frame delay at the end of the Origins' introductions during Character Creation.
• Fixed an issue where players were unable to skip the Origin character introductions when they played.
• Elf ears will no longer clip through helmets on the Level Up screen.
• Fixed drow not receiving the Dancing Lights cantrip in Character Creation.
• Fixed the voices of your Guardian in Character Creation appearing in reverse order when using a controller.
ITEMS

• Fixed an issue where you could store items in containers that cannot be opened (such as destructive barrels).
• Boxes of fireworks will now specify the damage that can be done if they explode.
• Fixed a bug where adding items to the Chest of the Mundane changed the weight of an item.
• Fixed an issue where the Chest of the Mundane stopped functioning as intended once you arrived in Wyrm's Crossing.
• Fixed some unreachable items in the Underdark.
• Fixed some unreachable items on a desk near the Slack-Skinned Head in the Necrotic Laboratory.
• Fixed several unreachable items in the House of Healing surgery room.
• Fixed some unreachable loot on the nautiloid.
UI AND TOOLTIPS

• Fixed the Vitriol of Shadowroot Sac being displayed twice in the Alchemy panel.
• Fixed the Crystalline Lens alchemical ingredient being highlighted in orange as an important story item.
• Made it easier to tell which settings you can't change due to a previous choice.
• Improved the formatting of the radial customisation pop-up.
• Fixed some text overlap issues with the bonuses in the Active Roll screen.
• Fixed various issues with the minimap render in several locations.
• Specified that the Savage Attacker feat applies to melee weapon attacks.
• Supreme and Astral tadpoles are now properly highlighted in orange as story items.
• Fixed the minimap not updating when walking into Last Light Inn.
• Made it easier to understand which dialogue option was selected when listening in to a conversation in multiplayer and made sure it stays on the screen for longer.
• Map objective text will now wrap if the line is too long.
• Fixed layout issues with waypoints on the minimap and added extra messaging for when fast travel is blocked.
• Unarmed Attack tooltips will now display bonuses correctly.
• Added several tutorial entries back to the journal.
• Fixed the icon and duration in the tooltip for Improved Minor Illusion.
• Prevented containers from automatically closing when you click Take All if not all items are actually taken (for example if you're overencumbered).
• Fixed item and spell bonuses being incorrectly displayed in the Roll UI for characters who are incapacitated in some way (e.g. unconscious, concentration broken).
• Fixed some monk spell tooltips not displaying their Unarmed Strike boost bonuses.
• Fixed tooltip titles and durations overlapping.
• The tutorial for the Item Context Menu is delayed until the end of the combat at the Emerald Grove gate. (Kanon! No!)
• Prevented the Orphic Favour aura from spamming overhead and in the combat log.
• Fixed the Combat Log displaying the wrong tooltip for Psionic Backlash.
• To avoid showing two very similar warning messages, we added a line that will tell you why you can't load or save the game if the reason for both is the same.
• Fixed messages that explain why an action or spell is unavailable, that were only showing the cause, and/or that were not showing in the hotbar.
• Fixed the Cloud of Daggers tooltip specifying the incorrect amount of damage when upcasted at 4th level.
• Attempting to Long Rest when in a zone where it's impossible now shows the right error message.
• The Short Rest tutorial will no longer pop up when you're at camp.
• Made general optimisation improvements and clean-ups to the UI.
• Updated the cooldown system of the hotbar to avoid certain actions being disabled after you use them once.
• Fixed the Remarkable Athlete: Proficiency bonus not getting added to the active roll UI.
• Fixed missing approval ratings in the Character Sheet.
• Added Grant Flight's missing upcast description.
• Fixed the Eyebite spell not displaying the condition in its tooltip correctly.
• Fixed the Shar's Embrace condition missing an icon.
• Removed the empty facial hair tab for drow in Character Creation, who can't have facial hair anyway.
• Fixed the icon for emeralds.
• Fixed Lightning Arrow not specifying the roll type in its tooltip.
• Fixed the Shield spell tooltip specifying the duration of the spell incorrectly.
• Fixed tooltips for Bardic Inspiration not updating their recharge time after Level 5.
• Fixed 'throw' spells such as Telekinesis not showing their range in tooltips.
• Fixed tooltips not reopening after you close pinned tooltips or the party line when using the controller.
• Fixed 'Translation Not Found' showing for spell targets in the combat log.
• Fixed one side of the Journal UI temporarily disappearing if a player exits split-screen while it is open.
• Fixed several UI issues when playing with controller relating to panels and tooltips.
• Fixed Origin portraits in Character Creation when playing with a controller after returning from the Guardian customisation screen.
• Fixed the wrong Spell Save DC and Spell Attack values appearing in Character Creation when proceeding to edit your Guardian and then going back to edit your character.
• Fixed the incorrect icon for Orin's dagger.
• The 'Unavailable: Spell not prepared' error message for reactions no longer overlaps other text.
• Moved the error messages that tell you when you can't do something to the hotbar if the reason for the restriction is a condition.
• Translated the Manage Experiences button for managing your Illithid Powers.
• Improved the performance of the minimap when new map markers appear or old ones disappear.
• Fixed a rare case of the Level Up UI not appearing.
• Fixed passives and bonuses not showing up on the initial screen on Level Up for rangers of the Hunter subclass.
• Added a campfire icon to the tutorial pop-up/window.
• Cosmetically updated map warnings and made them less transparent.
• Added a new icon to more clearly distinguish exiting camp and going to camp.
• Fixed the Death Saving Throw UI disappearing after saving the game.
• Fixed missing text for the Advantage reason for the Knocked Out condition.
• Fixed some denizens of the Emerald Grove showing up as traders on the map even if they had nothing to trade.
• Fixed the Salts of Copper Shavings recipe being listed thrice in the list of alchemical recipes.
• Fixed the Active Search tutorial pop-up disappearing too early before you approach the gate to the Emerald Grove.
• Fixed the Active Search tutorial pop-up showing the wrong button prompt.
• Small Shovels will no longer automatically take up a slot in your hotbar.
• Removed the '0' that appeared for Concentration spells that don't expire after a specific number of turns.
• Players using controller are now able to see their character tags correctly.
• Players using controller will now be able to skip the Level Up intro animation.
• Fixed a localisation issue for spellbook category names.
• Fixed the icons for resources and reactions overlapping on the hotbar at higher levels.
• Fixed the text about Concentration being cut off on split-screen when too long.
• Fixed HTML tags being visible in the journal.
• Fixed Feat selection during level up in some multiclass combinations while using a controller
• Fixed the Encumbrance icon's height in tutorial messages.
LEVEL DESIGN AND MAP

• Fixed unreachable digging mounds across the game.
• Positioned the camp chests a little better at Moonrise Towers and the Elfsong Tavern.
• Fixed an issue causing the shroud to not clear when you enter the Silent Library in the Gauntlet of Shar.
• Added some scenery to a small, inaccessible alcove in the Lower City to make it clear that it's inaccessible.
• Fixed a small pocket in the Shadowfell area where no actions could be taken.
• Made camera improvements in the hag's lair.
• Fixed the Crèche Y'llek entrance camera rotation so you face the correct way upon entering.
• Fixed Kuo-Toa entrance camera rotation so you face the correct way upon entering.
• Fixed some camera issues around the Cragged Rock in the owlbear cave.
• Fixed some fading issues in the ogre and bugbear's barn.
• Fixed moon vista shadows.
• Fixed some floating items in the nautiloid crash site and a stretched texture.
• Players will now be able to access the secret floor in the House of Healing.
• Fixed a brazier in the Dank Crypt in the Chapel being non-interactable.
• Parts of the gnoll cave won't disappear anymore due to a camera fix.
• Guards outside will no longer incorrectly join the fight in Figaro's shop.
• Fixed several fading and camera issues in Crèche Y'llek.
• Adjusted the location of a diggable mound in Crèche Y'llek.
• Adjusted the location of a diggable mound in the Underdark.
• Fixed an incorrectly fading wooden walkway in the Wyrm's Crossing region.
• Fixed a platform being stuck under the lava in Grymforge when trying to forge a second Adamantine item.
• Fixed a roof fading bug in the Steel Watch Foundry.
• The door leading to the Shadowfell in the Gauntlet of Shar is now protected by Arcane Lock.
• Opening the Ornate Mirror in the Blighted Village will now clear the shroud beyond it.
• The Crimson Draughts subregion of the Lower City now spans the entire house.
• The portal to the House of Hope will now be visible even after travelling back to the Lower City.
• Fixed floors being darkened on the minimap when entering Last Light.
• Created taller triggers when changing floors via jumps and ladders to fix the minimap briefly showing the wrong floor.
• Fixed the wrong floor textures showing up on the minimap behind the waterfall by the Goblin Camp.
• Fixed some floating rocks in the owlbear cave.
• Fixed the minimap not matching up precisely with where the stairs are in the Upper City near the High Hall.
• Tweaked the hover visibility of a secret crumbling wall in Crèche Y'llek so it's not as easy to find.
• Added a minimap marker for the entrance door to the Chapel so it's easier to find the way out.
• Added missing quest details to the map for The High Harper.
• Tweaked the placement of some objects in the High Hall.
• Shifted the placement of a tiny hole in the High Hall.
• Fixed the fading on a skull that hangs on a post.
• Fixed some fading issues around the barn where you find the ogre and bugbear.
• Fixed a fading terrain issue in Waukeen's Rest.
• Fixed a gap in the ground outside Rosymorn Monastery that would make it look like you were walking in the air.
• Fixed some stairs in the Undercity Ruins getting visually cut off too early, which made it hard to climb up them.
• Fixed a cage on the upper floor of Danthelon's Dancing Axe not fading away when you're on the floor beneath it.
• Fixed a table not fading away in Fraygo's Flophouse.
• Fixed a chain not fading away in the Audience Hall at Wyrm's Rock.
• Fixed a beam not fading away and a floating cage in Auntie Ethel's Teahouse.
• Fixed an area where you could get stuck by a window in the Selûnite Outpost in the Underdark.
• Fixed several item fading issues in Candulhallow's Tombstones.
• Fixed certain areas of the Grymforge lava not dealing damage.
• Fixed some floating objects and terrain paint in the Underdark.
• Made the quest marker for the Iron Throne more suitable in the Save the Gondians quest.
• Made one of the map markers in Moonrise Towers secret.
• Updated an incorrectly named map marker in the Chamber of Loss.
• Fixed issues with unwalkable areas in and around the harpies behind the Emerald Grove.
• Shadowheart's childhood graffiti now shows up on the wall properly.
• A goblin corpse in the Whispering Depths no longer clips with the terrain.
• Using the doors to go into the inner Goblin Camp shouldn't rotate the camera as much.
ANIMATION

• On higher framerates, fixed an issue where sometimes the open/close sounds of doors would play after the door had finished opening/closing.
• Fixed Karlach's animations not playing correctly before her recruitment dialogue.
• Updated skinning on footwear.
• Dismissing familiars doesn't pause anymore before actually dismissing.
• Fixed body parts going through the Wavemother's Robe.
• Fixed a hairstyle that was showing visual artefacts when the head moved around on the strong male body type.
• Fixed a seam between tiefling bodies and their tails.
• Adjusted a half-orc neck type so it doesn't clip with armour.
• Tweaked a male human head so it fits better with the strong body type.
• Fixed eyelashes clipping on tiefling children.
• Updated the placement of piercings on Tiefling head types.
• Piercings will no longer be seen through the Mask of the Shapeshifter when worn.
• Fixed meenlocks T-posing when killed.
• Improved the fit of certain gloves and armours.
• Adjusted a male human head so it fits the strong body type better.
• Adjusted a half-orc head to avoid clipping with armour.
• Adjusted a tiefling child head to avoid their eyelashes clipping and added custom emotion poses.
• Fixed the hitbox of the cloaker, and improved their sneaking animation.
• Made it look a bit more like Gothric Rilyn came out of his coffin rather than appeared out of nowhere.
• Fixed the incorrect combat animations playing for Lae'zel.
• Fixed animations not playing on NPCs when seeking invisible player characters.
• Fixed large skeletoids like Death Shepherds using the wrong walking animation.
• Fixed Karlach playing the wrong prepare animation for Reckless Spell when she's not Raging to fix her weapon clipping through her head.
• Fixed broken head animations for the displacer beast.
• Improved the fit of male and female tiefling tails for the strong body type.
• Fixed a gap between the tail and the body on strong male tieflings.
• Updated the trousers for female vampire spawn to reduce stretching at the cuffs.
• Fixed clipping on Ring Mail for male characters and a collapsed stomach on Scale Mail on male halflings.
• Fixed female half-orcs' shins disappearing when wearing the barbarian outfit without shoes.
• Fixed floating and clipping headwear.
• Fixed stretched paws on cats and dogs.
• Fixed Raphael T-posing upon death.
• Cleaned up some jerky movement in the torsos of male humans.
• Added a fix to stop some animations from popping when a character's bodily attitude changes during cinematics.
• Fixed some missing animations for allies during the endgame.
ART

• Fixed some light streaming through a crack in the cave wall in the background image of the Main Menu screen. (We mushed some wet clay between the rocks and that seems to have done the job.)
• Added blood and dirt to the mangled dwarf corpse in the ogre hut.
• Fixed a belt clipping with padded armour on strong and half-orc characters.
• Fixed a texture seam on the drider's chest.
• Fixed Martina Kostaka's skirt clipping when she walks around.
• Fixed Lumbar having a translucent hood. So much for anonymity.
• Updated Duke Stelmane's visuals to ensure her look is consistent.
• Removed Stonemason Kith's clown makeup.
• Dressed some (unintentionally) bald and naked Absolute Cultist corpses in the City Sewers.
• Fixed Stonemason Kith's sleeves clipping through his gloves.
• Removed Grundril's clown makeup. We're not sure how the heat of Grymforge didn't melt it off.
• With human female strong and female half-orc body types, fixed lower legs becoming invisible when wearing certain barbarian armour, and no shoes.
• Fixed clipping on hobgoblin NPCs wearing clothing.
• Fixed clipping on Keren's shirt in the circus.
• Fixed the Unwanted Masterwork Scalemail looking stretchy on strong female body types.
• Fixed Karlach wearing a bra that wasn't hers.
• Updated Ffion's appearance to look more like Dolor.
• Aurelia the vampire spawn's eyes will now be red as opposed to white.
• Fixed a seam on Dame Aylin's neck.
• Tweaked how our colour system interprets Lae'zel's trousers to make dyes work better on them.
• Fixed some gaps in male githyanki plate armour.
• Fixed some helmet hair.
• Fixed certain clothing and shoes not showing your chosen skin colour.
• Fixed characters' hair floating away from them.
• Fixed the inside of the collar of Shadowheart's camp clothes being transparent.
• Tweaked the art for some collars.
• Tweaked how our colour system interprets Gortash's clothes to make dyes work better on them.
• Added a missing symbol to the portrait of Vlaakith in Crèche Y'llek.
• Removed symbols from weapon textures to avoid their misinterpretation.
• Fixed the barrels next to the hyenas along the Risen Road clipping with a cart.
• Created a new version of the mask worn by Iron Consul Nuff to avoid clipping on half-orc faces.
• Made a minor adjustment to Gale's camp shirt.
• Made Minthara's camp top ever-so-slightly less revealing.
• Added extra cliffs around the tollhouse vista as it was showing the edge of the world.
• Fixed several instances in Crèche Y'llek, the Underdark, and the Gauntlet of Shar of the scenery disappearing when moving the camera inside cliffs at certain angles.
• Added a ceiling to the tollhouse basement to fix fading issues.
• Upscaled a low-resolution texture for some mushrooms in the Underdark.
• Filled up a gap in the rock formation beneath Moonrise Towers.
• Made sure the door leading to Shadow-Cursed Lands from Grymforge matches the one in the cinematic dialogue.
• Fixed a floating heavy stone in the owlbear cave.
• Added visuals for old, mouldy pouches.
• Fixed some blurry landscape decor in the Shadow-Cursed Lands.
• The main doors in Wyrm's Fortress don't scale down anymore after being destroyed.
• Fixed a visible seam on the terrain textures in the Emerald Grove.
• Changed the colour of Ketheric's throne in Moonrise Towers.
• Added a new colour variation of the clown makeup for the 'A Clown in Town' condition set by Dolly Dolly Dolly.
• Added new visuals for if you're cursed by Dolly Dolly Dolly.
• Improved the background art around Baldur's Gate, particularly in the scene about the identity of the Emperor.
• Fixed Gale's trousers at camp clipping with his shirt.
• Fixed invisible arms on Kressa Bonedaughter.
• Fixed makeup colours appearing on random parts of dragonborn heads in Character Creation, like their hair and horns.
• Fixed Porter Juxon's clipping belt.
• Fixed a dark section on Mizora's dress.
• Fixed clipping issues for different races wearing the Bonespike Gloves.
• Fixed circlets causing hair to phase through hoods.
• Tweaked the position of the tent in the Emerald Grove where you can find Auntie Ethel because she was hard to spot.
• Fixed some stretched terrain visible from the cliffs by the beach behind the Emerald Grove.
• Fixed several minor issues with items in the apothecary's shop in the Blighted Village, like floating bottles and inaccessible bottle racks.
• Fixed some floating and clipping books and notes.
• Fixed some floating scenery in the owlbear cave.
• Fixed several visual artefacts and glitches in the Guildhall.
• Fixed Astarion's cuff laces clipping through his worn gloves.
• Fixed the Icebite Robe missing its texture when equipped by female dwarves.
• Fixed a visible seam on Sharp-Eye Sluck's neck.
• Optimised the lighting in the High Hall.
• Added fancier waste bins in the Baldur's Mouth Gazette building.
AUDIO

• Made several mixing adjustments across the game.
• Tweaked the audio to make it sound like vocalisations are coming from the head rather than the body in several dialogues across the game.
• Polished character vocalisations in several dialogues across the game.
• Adjusted audio levels for breathing sounds in several dialogues across the game.
• Fixed a sound issue with the Malus Thorm scene.
• Fixed a sound issue with Withers rising from the tomb.
• Fixed a sound issue with Ketheric in the assault on Moonrise Towers scene.
• Fixed an issue with fading during Ketheric's fight on the rooftop.
• Fixed music cues in Lae'zel's confrontation with Vlaakith.
• Added several tweaks and polish to music cues throughout.
• Fixed a music transition in Astarion's scene in the ritual room of Cazador's palace.
• Removed music during the final scene with Withers. Silence for the dead, please.
• Music will now be muted during dialogues with companions and solo avatars in the endgame.
• Adjusted the audio levels for the music in some fight scenes.
• Extended the music to play through the whole credits.
• Increased volume on music during the Grymforge boss fight.
• Added sounds like screams, grunts, and laughter in various dialogues where needed.
• Updated the music states during the Crèche Y'llek destruction sequence.
• Fixed the music and ambient sounds in Character Creation not stopping when a split-screen player disconnects.
• Fixed the music stuttering during the credits.
• Removed excess bass from the ping sound.
• Fixed an issue with fire causing some other sounds to not play properly.
• Updated character vocals and footsteps.
• Optimised performance by stopping sounds that are so quiet that they're inaudible anyway.
• Adjusted the background noises and levels of the nautiloid in the Upper City.
• Adjusted the mixing on some of the Level Up, Inspiration Point, and UI sounds.
• Adjusted the mixing and background audio in the dialogue where Omeluum enters your mind to talk about the Iron Throne.
• Mixed the audio in the intimate scene with the drow at Sharess' Caress.
• Adjusted volumes in the cutscene where you first step out of the pod on the nautiloid.
• Added some pained breaths for Petras.
• Fixed the music for the goblin festivities at the Goblin Camp continuing to play after everyone's left for the raid.
• Added some sound resources for the owlbear cub.
• Lowered the music volume in Karlach's scene after defeating Gortash so the dialogue can be heard better.
• Adjusted the music volume in Karlach's final scene.
• Fixed the wrong music playing during the Crèche Y'llek destruction sequence.
SFX

• Made SFX fixes and polish in dialogues across the game.
• Adjusted SFX, ambiance, and music levels during several dialogues in the Colony and at Wyrm's Crossing, the Lower City, and camp.
• Mixed the SFX for dialogues in the Stormshore Tabernacle, Philgrave's Mansion, Cazador's Palace, and the House of Hope.
• Added new SFX and adjusted the positioning of voices and other sounds in one of the endgame scenes.
• Fixed the SFX getting cut off when Ansur uses Stormheart Nova in combat.
• Removed some unneeded SFX in the dialogue with Astarion after combat with Cazador.
• Updated the mixing in the scene where you confront the Netherbrain for a better balance between music and SFX.
• Added unique SFX for Detect Thoughts to distinguish it from entering people's minds using your tadpole.
• Added SFX for sounds made by creatures like hyenas, ravens, and flesh golems.
• Adjusted audio levels and SFX in several places across the game, like for armour, kissing, and punching.
• Fixed the SFX for entering someone's mind being too loud in several scenes across the game.
• Fixed gate SFX triggering late after combat in Cazador's palace.
• One of the male Origin voices will make quieter pain sounds during the incubus romance in the House of Hope.
• Fixed the wrong SFX for items being moved in the inventory.
• Fixed the wrong SFX when looting containers.
• Fixed missing SFX for both dragonborn and half-orc crossbow animations.
• Fixed missing SFX for cage door closing and opening.
• Fixed missing SFX for Step of the Wind's Disengage and Prepare actions.
• Fixed missing SFX for preparing bards' Flourish spells.
• Fixed missing SFX when entering the Countercharm aura.
• Fixed missing door SFX.
• Fixed missing SFX for the Umbral Transporter in the Gauntlet of Shar.
• Fixed missing SFX for the minotaur's Charge action.
• Fixed missing SFX when destroying the Umbral Tremor portal in the Gauntlet of Shar.
• Fixed missing SFX for gnolls' Soul Offering action.
• Fixed the SFX for Nature's Step being too loud.
• Fixed missing SFX for when the ogres in the Blighted Village disappear.
• Fixed looted containers making the wrong sound.
• Fixed missing SFX for fairy rings.
• Fixed missing SFX for the bell that summons Balthazar's flesh golem.
• Fixed missing SFX for preparing Wild Shape: Water Myrmidon's Healing Vapours action.
• Fixed missing SFX for the Ice Knife projectile.
• Fixed missing SFX for the Githyanki Parry passive.
• Fixed missing SFX for preparing Wild Shape: Panther's Prowl action.
• Fixed missing SFX for repulsion mines in Crèche Y'llek.
• Made several other minor tweaks for mixing and missing SFX.
• Tweaked the SFX during Gale's dramatic end with the three Chosen in the Colony.
VFX

• Crawler Mucus and Drow Poison cloud surfaces now show a visible cloud effect.
• Removed smoke VFX above the Lodge as there is no longer a chimney.
• Fixed VFX not rendering on some scenery.
• Assigned some paladin effects and animations to Minthara's Soul Branding buff.
• Fixed a fire not coming directly out of a brazier in the Undercity Ruins.
• Fixed missing VFX during gameplay for the Scry Screen in the Steel Watch Foundry.
• Fixed missing VFX in the scenes before and after the combat at Cazador's palace and some issues with decorations.
• Fixed overly bright lava VFX in the cutscene in Grymforge where you turn the valve, and fixed other VFX spawning into the shot abruptly.
• Fixed some low poly VFX decorations covering the pods on the Netherbrain.
• Adjusted the VFX on Lorroakan's palm in Sorcerous Sundries.
• Fixed a trail of light coming out of Dolly Dolly Dolly inconsistently.
• Added missing VFX to the Brewer scene.
• Fixed Karlach's flames during her recruitment dialogue not dying down on certain paths.
• Made some VFX tweaks to the scene with Malus Thorm and the nurses in the House of Healing.
• Fixed the VFX we use for tadpoling into people's minds remaining after the mind flayers are defeated.
• Added missing VFX for tadpoling into people's minds in the scene in the Iron Throne where Wyll and Ravengard are reunited.
• Added missing VFX for tadpoling into people's minds in the main dialogue with Minsc.
• Fixed VFX issues in the dialogue after combat with Cazador.
• Fixed the lighting on magic weapons in cinematic dialogues.
CINEMATICS

• Made general improvements to cameras, pops, mocap and staging in many dialogues across the game.
• Added custom touches and polishes to many dialogues across the game.
• Cleaned up the mocap in many dialogues across the game.
• Fixed a twisting forearm in one dialogue and a twisting elbow in another. No NPCs were harmed in the process.
• Fixed the position of Orin's daggers in her Temple of Bhaal scene.
• Fixed issues with Orin's mocap in her Temple of Bhaal scene.
• Fixed some arm positions for strong male humans, for example when drinking with the Brewer.
• Added a new animation for Shadowheart's romance for better continuity.
• Fixed a barrel clipping with the Brewer's pipes.
• Your tentacles no longer clip with your armour when you undergo complete ceremorphosis.
• As Astarion, fixed popping and clipping issues in his 'hunger' scene at camp.
• Fixed dragonborn avatars blocking the camera when they wake up in camp because Astarion is biting them.
• Ensured everyone makes it to their bedroll when they aren't feeling well without clipping into each other.
• Added some idle animations for myrmidons and elementals.
• Fixed Jaheira's jittering in her dialogue with Tate.
• Moved Cazador's staff away from the camera in the dialogue before combat.
• Fixed the Strange Ox in the Watch Citadel rearing up at you oddly, flipping upside down, and blinking at you as though nothing's wrong.
• Fixed animation issues in Shadowheart's romance scene.
• Smoothed some pops during transitions between lines while romancing Shadowheart. Lord knows you need all the help you can get.
• Fixed some mocap issues in the dialogue after combat with Cazador.
• Fixed the drider's jittery legs when you find and talk to him in the Shadow-Cursed Lands.
• Improved streaming in textures and model details in the Nightsong flight cinematic scene.
• Overall, prevent character animations popping when going in and out of cinematic scenes.
• Fixed dragonborns' arms flipping in a romantic scene with Shadowheart.
• Fixed the drider dipping into the ground during one line.
• Fixed foreground lighting and updated lighting positions and intensities.
• Fixed pops and cleaned up the mocap on Orin in the Temple of Bhaal.
• Addressed some tentacle clipping issues if you become a mind flayer.
• Ensured the correct animations play for halflings when extracting Us on the nautiloid.
• Made sure bears close their eyes when they sleep.
• Fixed the mocap for one of Nere's lines so he's no longer kicking the sky.
• Fixed stretchy legs during Halsin's dialogues.
• Fixed hand positions for short races when interacting with the console near Shadowheart on the nautiloid.
• Improved the appearance of giving Bernard a nice hug for players with the strong female human body type.
• Removed jittering mocap in the dialogue where Lae'zel is in a cage near the nautiloid crash site.
• Fixed paddle hands in several dialogues.
• Fixed Mayrina remaining in her sheep state but talking as though she was cured in Old Garlow's Place.
• Fixed character legs clipping through a tree trunk in the owlbear cub scene at camp.
• Tweaked some cameras in dialogue with Halsin.
• Made sure the cinematics flow well in dialogues with new lines for Wyll and the narrator.
• Fixed some pops between lines in the dialogue between Halsin and Kagha.
• Improved facial expressions and camera angles in Wyll's dialogues about Duke Stelmane.
• Made sure characters aren't facing a wall in the crime dialogue that triggers when interacting with a forbidden item.
• Fixed an issue causing Jaheira to teleport off screen at Moonrise Towers.
• Fixed Anders' twitchy leg and removed an unnecessary camera shot.
• Smoothed animations during Mizora's big arrival scene, pup.
• Fixed an interrupted cinematic node during Lae'zel's camp celebration scene.
• Made cinematic adjustments to account for a fix to a flow issue where Lae'zel would talk about Astarion's hunger even if you didn't know about it yet.
• Fixed dragonborns' chests blocking Lae'zel's body in a camp night.
• Fixed multiple issues with cameras, clipping, and animation quirks in the initial dialogue with Jaheira at the bridge into Last Light.
• Fixed where Dame Aylin is looking in Sorcerous Sundries.
• Fixed some unusual character positioning in the confrontation between Aradin and Zevlor, particularly for dragonborns.
• Adjusted the cameras in the dialogue with Farlin at Wyrm's Crossing to better reflect who is talking to whom.
• Lowered Roger Gherkins' head position in his cinematic dialogue.
• Fixed a half-orc guard's lines being cut off in Gortash's audience hall at Wyrm's Rock.
• Fixed some player expressions that didn't suit the tone of Lae'zel's dating dialogue.
• Fixed a lighting pop when speaking to Auntie Ethel in the Emerald Grove.
• Fixed the citizens of Baldur's Gate looking like they're walking in the ground in the scene after the city is saved.
• Fixed an issue with a jerking dagger when stabbing Cazador in his coffin.
• Fixed some empty spaces in dialogues.
• Fixed the cinematic ending too early when you slow down the windmill with the trapped gnome on it.
• Fixed some cinematics sometimes showing the wrong location.
• Fixed the facial expressions of companions when talking to Gale about his background.
• Fixed Orin's hair sometimes behaving strangely when transformed into a smaller race.
• Fixed issue with animation blends when tadpoling into Nere's mind in dialogue.
• Fixed an issue with who's speaking in the dialogue where you find a hunk of spider meat.
• Fixed vibration on Mizora's wings.
• Tweaked some issues with companion characters in the dialogue at the Morphic Pool.
• Tweaked scenes where larger characters weren't fitting in frame properly.
• Updated shots of Barcus Wroot flying off the windmill.
• Fixed the new introduction in the dialogue you get when you interact with the mysterious artefact.
• Paladins can now drink the potion in the dialogue with Priestess Gut.
• Fixed a pop in the dialogue you get when you interact with the Book of Dead Gods.
• Fixed a blocked camera in the crime dialogue when you use a forbidden item.
• Fixed some camera issues in the dialogue with Araj at Moonrise Towers.
• Fixed characters looking in the wrong direction and appearing in the wrong vision in dialogue with Spaw in the Underdark.
• Adjusted the posture of goblins in some dialogues to improve how they look at the player.
• Fixed an NPC flying into frame from off screen in the dialogue where a Doppelganger gives you a certain task.
• Shadowheart no longer pops at the end of the dialogue when she enters the Gauntlet of Shar for the first time.
• Fixed Karlach's eyes flickering slightly after you send Minthara to the Emerald Grove.
• Made general improvements to the dialogue with Wyll about Florrick and Mizora.
• Adjusted weapons so they don't block the camera in the dialogue with the Ironhand Gnomes in the Underdark.
• Added some polish (cameras, emotional expressions) to dialogue with Lump the Enlightened and friends.
• Fixed the last line getting cut off during dialogue with Fezzerk.
• Fixed some persistent looping sounds in the cinematic dialogue where you see an image of the three Chosen.
• Tweaked Edowin's pose a bit.
• Fixed Gale's 'paddle hands' in his default dialogue. Paddles are for astral boats only.
• Smoothed out some of the animation wrinkles in the final confrontation with the Netherbrain.
• Tweaked animations during the scene where your Dream Visitor visits you to avoid hands clipping into bellies.
• Tweaked and updated some of the animations and fixed hand poses and clipping with the lyre for halflings in the scene where you summon the drider in the Shadow-Cursed Lands.
• The newly transformed mind flayer in the pod on the nautiloid now has better hand animations and more dynamic body animations.
• Your fingers now make better contact with your lips after a scorching kiss with Karlach.
• Fixed the position of dragonborns after Astarion gets a tasty snack at camp.
• Gave Sceleritas Fel a spinal adjustment so he can look you in the eye in certain scenes.
• Dialogues will now temporarily remove your Wild Shape form for the duration of the dialogue to fix some cinematic quirks.
• Removed a duplicated character and fixed issues with clipping and character poses in the dialogue with the gnarled door in the hag's lair.
• Fixed companions blocking the camera and clipping into the raft in the Underdark.
• Removed an unexpected head movement in the dialogue with Mol and Raphael at Last Light.
• Improved cinematic fidelity for Chell and Kavil during the camp celebration.
• Touched up Withers' cinematic fidelity during his dialogue in the endgame.
• Fixed a broken flow of dialogue nodes during Lord Gortash's inauguration. Anything for the Archduke.
• Made sure Jaheira's voiced lines don't get cut off in her dialogue in the Last Light Inn. No one interrupts the High Harper.
• Adjusted the camera in the dialogue with Brynna, Andrick, and Edowin.
• Fixed some minor issues in the dialogue after you free Nere.
• Made some tweaks to the cutscene where the illusion in the Sunlit Wetlands melts away after you interact with one of the sheep.
• Updated the cameras to show the Sharran altar on a certain path in the Shadow-Cursed Lands.
• Fixed an issue that was causing pops to appear in the first frame of certain dialogues.
• Fixed a visual artefact during one of Astarion's bite scenes.
• Added some transformation SFX and VFX to Raphael's final transformation dialogue.
• Fixed some poses and floating animations in the dialogue with Sarevok at the Murder Tribunal.
• Cleaned up Thisobald Thorm's weirdly twisting pipes.
• Made sure no one has (accidental) double swords during the scene where you and the Harpers ambush the drider's caravan.
• Made it so background characters are giving Shadowheart and the Nightsong their full attention during their climactic scene.
• Moved a camera in the scene where Shadowheart meets with her parents in the Sharran Grotto to prevent characters from fading in and out.
• Reduced the depth of field on the water in the establishing shot of the scene where you can go swimming with Shadowheart.
• Hid the knife and the rock at appropriate times in the fight between Shadowheart and Lae'zel at camp.
• Fixed some VO that wasn't playing in a dialogue with Balthazar and in another with Karlach at camp.
• Made some tweaks to the cinematic dialogue with Wulbren after you break him out of prison to avoid clipping and awkward camera angles.
• Fixed camera issues in the scene with the kuo-toa about BOOOAL.
• Fixed an issue causing the cameras to behave strangely in the scene with Jaheira at Moonrise Towers.
• Fixed a broken camera in a scene at Cazador's palace.
• Ironed out some quirks in the dialogue that plays if you steal an item.
• Fixed some issues with cameras and where characters are looking in the dialogue with Florrick at Last Light, and when Shadowheart meets Viconia at the House of Grief.
• Tweaked a camera shot in the dialogue with Wyll after Mizora's initial visit.
• Added new touches to account for new lines in the dialogue with the Echo of Amelyssan in the Murder Tribunal.
• Players will no longer be blocked by a black visual artefact during conversation with Glut.
• The Guardian Gate vision is no longer pitch black when the Myconid Sovereign reveals its reward to the player.
• Lighting has been fixed for the Voice of the Absolute cinematic.
• Minsc no longer disappears in the middle of dialogue.
• Fixed a clipping issue between Gale's arms and his clothing when he kneels.
• Fixed issues with Nym Orlith's hands.
• Fixed the sitting angle for female dwarves and characters with the strong male body type (including half-orcs and dragonborns).
• Fixed several camera shots in the dialogue with the monk's amulet.
• Tweaked an animation for male gnomes to avoid clipping when male halflings interact with the Helm of Balduran.
• Fixed an animation loop that caused your character to pop when holding an amulet.
• Removed a long pause in the dialogue with Astarion about his scars.
• Karlach now draws her weapon a little more suavely in her recruitment dialogue.
• Polished up the scene after the gith depart the Material Plane during the endgame.
• Tweaked scene triggers for the dialogue at camp where Mizora reminds Wyll what he needs to do for her.
• Moved the candles, plate, and hourglass on the altar to avoid clipping in a nighttime camp dialogue with Shadowheart.
• Fixed a cut-off ceiling in Minsc's dialogue in the Counting House.
• Made sure you can see the altar behind Viconia in dialogue with her.
• Tweaked camera shots across several dialogues, particularly in romance scenes.
• Fixed the Emperor's tentacles jittering in a certain camp dialog.
• Fixed Wyll's head popping in a dialogue near the endgame.
• Fixed Lae'zel looking in an awkward direction in a dialogue near the endgame.
• Fixed some awkward head positioning in a dialogue with Bering Gahorst in Wyrm's Crossing.
• Fixed dagger placement and a head direction in the first dialogue with Viconia.
• Fixed an empty camera shot when talking to the worgs and goblins near the windmill in the Blighted Village while Wild Shaped.
• Made characters' heads turning feel less snappy in the dialogue with Thenar in Philgrave's Mansion.
• Healed Raphael's broken fingers in the House of Hope - he must have been gesticulating too hard.
• Cured Lae'zel of the jitters in one of the endgame cinematic dialogues.
• Made companions face the squirrel properly when talking to it.
• Fixed the mysterious artefact rotating by itself in Shadowheart's hands. It may be mysterious but it's certainly not followed around by a poltergeist.
• Fixed it looking like you're kissing the air in a romantic moment with Lae'zel at camp in Act II.
• Fixed an issue where you'd step a bit too far forward when chatting to the goblins near the Worg Pens in the Goblin Camp, causing some funky camera shots.
• Fixed strong body types blocking the camera in the scene with Voss by the Mountain Pass.
• Fixed Thodric Shedeveer sometimes appearing out of his market stall during dialogues.
• Fixed a certain statue looking like it's been absolutely drenched in blood in a scene at night with Shadowheart.
• Fixed hands clipping into the body when talking to Blades Bakstir in the Guildhall.
• Prevented some of the convoy of the Absolute from stepping up onto invisible platforms when approaching the hut with the drider.
• Fixed an issue where Sceleritas Fel's hands could clip into each other during a scene when he orders you to commit an act of evil while he talks about cooking your dinner.
• Added new scene staging in the Morphic Pool after you kill Gortash.
• You will no longer be wearing a helmet during Volo's sophisticated operation on you.
• Fixed an issue where asking the bloated hyena what happened to it after failing an Arcana check in the dialogue resulted in the bursting scene triggering twice.
• Made several improvements to the first dialogue you have with Baelen.
• Fixed the pile of bodies showing up at the wrong time in the dialogue with the Strange Ox in the barn in Rivington.
• Polished Orin's animations in the dialogue with the Dark Urge at the Temple of Bhaal.
• Fixed the Duergar Spore Servant's appearance in dialogue not matching up with how he looks in-game. He's now rightfully fungal.
• Cleaned up jitters in the dialogue with Devella Fountainhead at Basilisk Gate.
• Cleaned up jitters and strange-looking fingers in the dialogue with Clerk Zollerix at the Counting House.
• Adjusted where characters are looking in Jaheira's dialogue with Tate.
• Fixed female elves clipping through the door of the barn with the ogre and the bugbear.
• Added more detailed animations for the Spectator in the Underdark.
• Adjusted the intro shot when you first enter the Astral Prism through the planecaster in Crèche Y'llek to account for dragonborn body types.
• Polished the animation for when Dame Aylin brings Lorroakan down into a backbreaker.
• Adjusted fade-ins to avoid the incubus starting the conversation standing in the House of Hope.
• Fixed Thodric Shedeever standing behind his stall during gameplay but in front of it during his dialogue.
• Fixed Lae'zel clipping in the dialogue with the zaith'isk in Crèche Y'llek.
• Readjusted lip contact for dragonborns when kissing Astarion.
• Polished the scene with Shadowheart on a lonely camp night when she steps in close to you.
• Fixed Waldo Walnut's head position in his dialogue in the Elfsong Tavern.
• Fixed the nudity filters not working correctly on Haarlep.
• Cleaned up some animations and clipping on female dwarves and gnomes in a dialogue with your Dream Visitor in the Astral Plane.
• Fixed hand contact with the lyre in the Shadow-Cursed Lands if you fail a dialogue check.
• Fixed jittering and an issue with where Dame Aylin is looking in her dialogue with Lorroakan at Sorcerous Sundries.
• Fixed Ciara Blank's awkward head position in the Lower City.
• Adjusted an awkward head position on Bunt Chugley in the Lower City.
• Fixed a trigger issue in the dialogue with Raphael in the House of Hope after the alarm goes off.
• Fixed the cinematic of Minsc leaving the party ending prematurely.
• Fixed some cameras to account better for shorter races.
• Polished Karlach's facial expressions in her recruitment dialogue.
• Fixed several issues for female dragonborn body types when getting touchy-smoochy with Wyll in Act III.
• Adjusted halflings' legs so they don't intersect when crossing over in the scene with Lae'zel at camp after the celebration.
• Added explosion VFX in the dialogue with the Brewer.
• Tweaked a camera in the scene with the Chosen in the Colony.
• Fixed a sliding foot and fixed some cameras for small races in the dialogue where Sazza is caged in the Emerald Grove.
• Fixed a head pop in the dialogue where Sazza is caged in the Emerald Grove.
• Added a new camera to the dialogue with Harper Skywin after the drider ambush.
• Fixed some broken tentacle animations and background characters not appearing in the right place in a cinematic dialogue at the Morphic Pool.
• Fixed some animations for Lae'zel in the dialogue at night after the camp celebration.
• Fixed clipping in a dialogue with Yafeu the djinni.
• Fixed a disappearing character in a dialogue with Lorroakan in Sorcerous Sundries.
• Fixed hugs clipping for taller players, Astarion jittering, and other issues in Astarion's main Act II romance scene.
• Adjusted the animations for dragonborn characters in the eye-removal scene with the hag.
• Fixed some animations for large characters and humans when interacting with the wall in Moonrise Towers.
• Added additional head animations for the Emperor's tentacles and adjusted the mocap.
• Fixed Lae'zel's leg clipping into the bedroll in the camp scene with Gale in the secluded grove.
• Fixed clipping in the camp scene with Lae'zel after the camp celebration for dragonborns.
• Added custom animation for male mind flayer tentacles and tweaked the mocap in the dialogue with the Dream Visitor about Stelmane.
• Smoothed the animation to reduce jitter in the dialogue with Jaheira about the events at Danthelon's."Fixed cinematic issues with some dialogues with animals. They will now temporarily remove your Wild Shape form for the duration of the dia
• Toned down characters' reactions to tossing food to the owlbear cub at camp.
• Fixed several issues like pops, adjusted some cameras, and made sure there's contact when kissing in Shadowheart's main dialogue.
• Fixed clipping in a dialogue with Karlach about her upgrade.
• Fixed Karlach's comment not playing if the dialogue with Nadira triggers automatically.
• Fixed an offset camera when talking to Findal in the Emerald Grove.
• Fixed Gauntlet Yeva floating about in her dialogue, plus other minor tweaks to cameras and head directions.
• Made sure dialogues with the Counting House clerks and cashiers play in the right location.
• Fixed a line that was cut too short when talking to Fezzerk by the windmill.
• Fixed a camera issue in the dialogue with Aurelia in Cazador's Palace.
• Tweaked some mocap, removed jitters, and adjusted poses in the dialogue with Sharlz Molar.
• Fixed a blocked camera, some jump cuts, and an animation in the dialogue with Karlach about Soul Coins at Moonrise Towers.
• Added some fade-outs for Lae'zel's dialogue after the endgame battle.
• Fixed Lae'zel's hair popping when she climbs the dragon in the endgame.
• Fixed some frozen mocap on Malus Thorm.
• Fixed Dame Aylin missing her wings and helmet in a dialogue in Sorcerous Sundries.
• Fixed the lighting in a shot in the dialogue where you first use one of the tadpoles.
• Fixed missing VFX for Minsc in the Lower City.
• Oliver will no longer be visible in cutscenes after he walks off.
• Fixed the door disappearing too soon in a camp scene with Gale.
• Fixed facial expressions in a Lorroakan dialogue in Sorcerous Sundries.
• Fixed the lighting in a Lorroakan dialogue in Sorcerous Sundries.
• Made several touch-ups in the scene with the ogres at the Blighted Village.
• Made several touch-ups when you talk to Orpheus before freeing him .
• Fixed a camera when talking to Shadow-Whiskers in the circus at Wyrm's Crossing.
• Made fixes relating to carving onto Cazador's back when resolving the Black Mass ritual.
• More polish relating to Karlach cinematics.
• Facial expression polish relating to certain Gondian Workers in the Steel Watch Foundry.
• Fixed a voice line cutting off early when talking to Warrior Plagg at the Goblin Camp.
• Fixed magical weapons casting powerful lighting on characters during cinematics.
• Fixed a goblin floating up from a bent position in the chicken chase scene at the Goblin Camp.
• Clipping fixes for Shadowheart in the Path of Darkness cinematic.
• More polish relating to Karlach and Astarion romance cinematic.
• Did a polish pass on Karlach's first dialogue in the House of Hope.
• Fixed pops and camera issues in the camp dialogue with Astarion after his bloodthirst goes too far.
• Cleaned some jittery mocap in dialogues in the Elfsong Tavern and in Cazador's Palace.
• Fixed camera shots in the dialogue with Dolly Dolly Dolly.
• Updated cameras for short races when interacting with the tentacle in the wall at Moonrise Towers.
• Fixed some tentacle clipping and animations when talking to the Emperor.
• Fixed where characters are looking in a dialogue in the Worg Pens.
• Fixed some facial expressions in the dialogue that triggers if you attempt to progress through Act II without Ketheric's Netherstone.
• Fixed some emotions for Minthara when she says she'll stay in the Shadow-Cursed Lands.
• Fixed looping animations for Bernard and player characters.
• Fixed Wyll sometimes missing from certain shots in the camp dialogue with Mizora.
• Fixed head jitters and a kiss making no physical contact in a dialogue with Lae'zel.
• Fixed Lae'zel popping in an endgame dialogue.
• Fixed the skiff at the Morphic Pool moving sideways and unnaturally and fixed an empty shot where your character should appear.
• Fixed Volo's needle not appearing.
• Fixed Lae'zel's head popping in a dialogue about Vlaakith.
• Fixed a pop and a blocked camera in Shadowheart's dialogue in the endgame.
• Fixed characters looking the wrong way at night with Minthara after the camp celebration.
• Made minor adjustment to character positions when opening the barn with the ogre and the bugbear.
• Fixed an issue in dialogue with Gale caused by uneven ground.
• Fixed some clipping and head issues in a romance scene with Karlach.
• Fixed some paddle hands and cleaned up the animation for Harper Donner at Last Light.
• Fixed some animation pops in the dialogue with Steelclaw, the delightful Moonrise cat.
• Fixed several issues like pops and clips in Gale's recruitment dialogue.
• Fixed Nettie's branch clipping through her clothes.
• Fixed some animations on short races when recruiting Gale.
• Added some custom twists and turns for mind flayer tentacles.
• Fixed some quirky elbows and mocap issues in the dialogue with Lacy Dancer.
• Fixed an awkward shot of Orin in one of her reveals.
• Made some improvements to the dialogue with Bernard, including a missing Gale.
ENGINE

• Made miscellaneous performance optimisations.
• Made minor GPU time improvements on the Vulkan renderer.
LAUNCHER

• Added a clearer message about mod and data mismatches and some options to help fix it.
• Added confirmation for resetting your graphics.
CONTROLLER

• Fixed the controller cursor disappearing when switching from controller to keyboard and mouse by pressing the Escape key and then switching back to controller.
• Fixed secondary weapon slots not working correctly on controller if something was already equipped there.
• Fixed a controller issue preventing you from selecting an oath when multiclassing into a paladin.
• Fixed a missing healing icon on controller.
OTHER

• Fixed a memory leak on saving and loading.
• Fixed allies' abilities causing a performance issue in the endgame.
• Fixed non-dialogue scenes not updating their animations (e.g. the rats in the main menu).
• Improved robustness of behaviour animations and script interaction.
Out-Of-EA Update - Release - v4.1.1.3622274 - August 3rd 2023Six years in the making and more than twenty years in the waiting, we can finally say this:

Baldur’s Gate 3 is out now on PC!
It's time to gather your party and venture forth. Make sure you're sufficiently prepared with our tips for ensuring a smooth transition from Early Access to release.

Look for more updates from us in the coming days, but for now, here's a message from our founder & creative director, Swen Vincke.

It’s hard to express how much love went into creating Baldur’s Gate 3. For over six years, more than 400 of us poured our hearts and souls into making this, helped by over 2.5 million Early Access players who spent countless hours giving us feedback.

The result is a beautiful, rich universe where you can escape from your daily worries, experience adventure and wonder, and have many many cool and exciting encounters. It’s a place where your identity and choices matter, where surprise lies around every corner, and where your agency is truly rewarded.

I’m super proud of what our team accomplished and I hope you will have an incredible amount of fun exploring what we prepared for you.

Swen Vincke

Hotfix #26 Now Live! - Jul 20th 2022Version Number: 4.1.1.1721785
Hello everyone,

We’ve got a new hotfix for you today, taking care of multiple crashes, bugs, and issues. Sometimes, corpses get nostalgic for those halcyon days of being less corpse-y. When this happens, they tend to stand bolt upright in an act of what can only be described as undead defiance. We’ve told them to act their age (dead being their age), hopefully leading to fewer weird ‘Didn’t I kill you already?’ moments.

As ever, thank you for playing Baldur’s Gate 3 and reporting these issues to us through all our channels. We really appreciate it!

CRASHES AND BLOCKERS
Party members now appear correctly at camp regardless of how many times you go there.
Fixed a major blocker causing a permanent black screen if the game had just loaded after you went to camp.
Fixed a major multiplayer issue causing you to get blocked if you gave a fellow player control of an Origin character.
Fixed an issue that would block you in the Active Roll UI if you were interrupted by an NPC’s crime interrogation dialogue.
Fixed a crash related to the bibberbangs’ explosion VFX.
Fixed a crash that would occur after loading a savegame.
Fixed a crash that would occur if you had created the Vision of the Absolute spear and saved in camp.
Fixed a blocker that would occur if you took a Long Rest after defeating Bernard and the automatons atop the Arcane Tower.
CINEMATICS
Fixed cinematic issues related to Barcus and Beldron at Grymforge.
Fixed a cinematic issue related to missing water VFX when speaking to Gauntlet Dain at Waukeen's Rest.
Fixed the myconids freezing during their cinematic dialogue.
Fixed a cinematic issue causing party members to have jittering heads during the cinematic dialogue with the deep rothé.
Fixed female halflings and gnomes not looking at the correct speakers in a cinematic dialogue during the introduction to the camp area.
Fixed cinematic issues in the conversation with Nettie involving drinking the antidote.
Fixed a continuity issue where the bard dialogue options with BOOOAL wouldn’t proceed correctly.
Fixed several cinematic issues related to camera angles, animations, depth of field, popping, lighting, and clipping.
UI
Fixed an issue related to the new combat cameras causing the gold dice overlay and vignette to go missing after the first critical camera shot.
Added missing weapon damage resistance to the resistances' update.
Fixed an issue causing the inventory to appear empty if a character was looted as a soul and then revived.
Fixed an issue causing spells in the custom Hotbar to be removed after Wildshaping.
Fixed a UI issue where searching for filtered names did not display the relevant items.
Fixed spell options becoming greyed out if you moved around in-game whilst the Variant Hotbar was open and active.
Fixed some global inventory filters not working if your character wasn't Proficient.
Fixed the visibility of the Options screen when applying any Interface option while in a dialogue.
CONTINUITY AND OTHER BUGS
Fixed corpses standing upright after you leave a region and go to camp. This was also affected by Autosave.
Fixed an issue causing druids to lose all their prepared spells if they had used Dismiss Wild Shape or if they dropped to 0 HP.
Fixed an infinite loop of entering and exiting combat when only one character and one in-world item remained.
Fixed the Short Rest SFX.`,storeUrl:`https://www.gog.com/en/game/baldurs_gate_iii`,assets:{icon:{localPath:`mock-media/gog/1456460669/images/icon.png`,remoteUrl:`https://images.gog-statics.com/f7ab85fe0f3c4dbc86cf669d4f197504530862158e1ab3a27d28137311d96815.png`},icon_square:{localPath:`mock-media/gog/1456460669/images/icon_square.png`,remoteUrl:`https://images.gog-statics.com/f74225023c5998035693f1e59e6fd75a0f626bf9e668fc1ad2b2fbd637ed2e16.png`},sidebar_icon:{localPath:`mock-media/gog/1456460669/images/sidebar_icon.png`,remoteUrl:`https://images-1.gog-statics.com/f7ab85fe0f3c4dbc86cf669d4f197504530862158e1ab3a27d28137311d96815_sbicon.png`},sidebar_icon_2x:{localPath:`mock-media/gog/1456460669/images/sidebar_icon_2x.png`,remoteUrl:`https://images-1.gog-statics.com/f7ab85fe0f3c4dbc86cf669d4f197504530862158e1ab3a27d28137311d96815_sbicon_2x.png`},notification_av:{localPath:`mock-media/gog/1456460669/images/notification_av.png`,remoteUrl:`https://images-4.gog-statics.com/f7ab85fe0f3c4dbc86cf669d4f197504530862158e1ab3a27d28137311d96815_menu_notification_av.png`},notification_av_2x:{localPath:`mock-media/gog/1456460669/images/notification_av_2x.png`,remoteUrl:`https://images-2.gog-statics.com/f7ab85fe0f3c4dbc86cf669d4f197504530862158e1ab3a27d28137311d96815_menu_notification_av2.png`},logo:{localPath:`mock-media/gog/1456460669/images/logo.png`,remoteUrl:`https://images.gog-statics.com/ac40b40a610a5564fb1a2fdba8fc8156f7673ad7b71d102ca6882ada0df728da.png`},glx_logo:{localPath:`mock-media/gog/1456460669/images/glx_logo.jpg`,remoteUrl:`https://images-2.gog-statics.com/0a805be8cf3d0848483595fb492b2f99d6def432e2fb9ed42c029cb38f9ccfdd_glx_logo.jpg`},glx_logo_2x:{localPath:`mock-media/gog/1456460669/images/glx_logo_2x.jpg`,remoteUrl:`https://images-3.gog-statics.com/0a805be8cf3d0848483595fb492b2f99d6def432e2fb9ed42c029cb38f9ccfdd_glx_logo_2x.jpg`},box_art:{localPath:`mock-media/gog/1456460669/images/box_art.jpg`,remoteUrl:`https://images.gog-statics.com/6f504c7fd4dcfb1bf964624f44b590390c88111d9fac6c0d0365f2c57b700a06.jpg`},product_card:{localPath:`mock-media/gog/1456460669/images/product_card.png`,remoteUrl:`https://images.gog-statics.com/0a805be8cf3d0848483595fb492b2f99d6def432e2fb9ed42c029cb38f9ccfdd_product_630_2x.png`},background:{localPath:`mock-media/gog/1456460669/images/background.jpg`,remoteUrl:`https://images.gog-statics.com/6055712780b4a8ef076385a9cfe8b92a7241faf5f2ae9393a45bf6212453dc26.jpg`},galaxy_background:{localPath:`mock-media/gog/1456460669/images/galaxy_background.jpg`,remoteUrl:`https://images.gog-statics.com/6142569dc721f23b35277e83ac93173e472e36215f8c7b71dc005b132bda3319.jpg`}},screenshots:[{index:1,localPath:`mock-media/gog/1456460669/screenshots/01.jpg`,remoteUrl:`https://images.gog-statics.com/12eb24fb7b04b4dacab55fdfc1c58f4c3539dc17955282317e50c621a12fa436_1600.jpg`},{index:2,localPath:`mock-media/gog/1456460669/screenshots/02.jpg`,remoteUrl:`https://images.gog-statics.com/48327bab9f9d3b910cb476a59f9123fdb523fafe408cf3f72059073bf3360619_1600.jpg`},{index:3,localPath:`mock-media/gog/1456460669/screenshots/03.jpg`,remoteUrl:`https://images.gog-statics.com/5c69db376648f7c760814b5979ca65fdd3be8aaf107971bde74f8e934d5f7703_1600.jpg`},{index:4,localPath:`mock-media/gog/1456460669/screenshots/04.jpg`,remoteUrl:`https://images.gog-statics.com/90f7a7df0dd334dc2ace23f5706aed763292b7a0f5e5d09d3d84db58ab6306af_1600.jpg`},{index:5,localPath:`mock-media/gog/1456460669/screenshots/05.jpg`,remoteUrl:`https://images.gog-statics.com/d8bb3aa39ff762c8134206d3bd0da3a59c8686eb3ce0042e1e8ca1e07f2a1bf9_1600.jpg`},{index:6,localPath:`mock-media/gog/1456460669/screenshots/06.jpg`,remoteUrl:`https://images.gog-statics.com/639a138ae552da51c50f1a276f5a07f07eb7a4bf0374dcb4603d1aabfacde26d_1600.jpg`},{index:7,localPath:`mock-media/gog/1456460669/screenshots/07.jpg`,remoteUrl:`https://images.gog-statics.com/e4c3041febd7d67799dba72185877866274ca505d6b5f2ecc12443ecdc360458_1600.jpg`},{index:8,localPath:`mock-media/gog/1456460669/screenshots/08.jpg`,remoteUrl:`https://images.gog-statics.com/4ac85d615a085c8c24b1fcc6f63b7b2bc8dcda6c2b7fcc0d691871666c3de201_1600.jpg`},{index:9,localPath:`mock-media/gog/1456460669/screenshots/09.jpg`,remoteUrl:`https://images.gog-statics.com/031b5010e665b8794be92683cfd3e03fa8d0cf9aa4bb2755055f0e4fb3381c8f_1600.jpg`},{index:10,localPath:`mock-media/gog/1456460669/screenshots/10.jpg`,remoteUrl:`https://images.gog-statics.com/fddd5a08c0610b69a19bd7e1ef9a2ed566afd816514627618321d6a4ecf17808_1600.jpg`},{index:11,localPath:`mock-media/gog/1456460669/screenshots/11.jpg`,remoteUrl:`https://images.gog-statics.com/85d0ddfcefd0762721e4e5b6869711d81dee2c16a7f3eac7e670d085341a10e5_1600.jpg`},{index:12,localPath:`mock-media/gog/1456460669/screenshots/12.jpg`,remoteUrl:`https://images.gog-statics.com/2b57321cd5c71182db58fc865946e96cc71cd52b04855570eab6402ddc282299_1600.jpg`},{index:13,localPath:`mock-media/gog/1456460669/screenshots/13.jpg`,remoteUrl:`https://images.gog-statics.com/2edb2f2b8575fdc81ed448ebede970b53e0967edc40d94af2f73d7fc12909cb1_1600.jpg`},{index:14,localPath:`mock-media/gog/1456460669/screenshots/14.jpg`,remoteUrl:`https://images.gog-statics.com/0100c35a04a4c579106f11e80a8f181a5f4bb21b93a79c3ba0a545b6575c156f_1600.jpg`},{index:15,localPath:`mock-media/gog/1456460669/screenshots/15.jpg`,remoteUrl:`https://images.gog-statics.com/799d396ed73de5cec866e0de32b5d65a9870db5b8d519588726bf3a995351416_1600.jpg`},{index:16,localPath:`mock-media/gog/1456460669/screenshots/16.jpg`,remoteUrl:`https://images.gog-statics.com/d7f17d7ac1945eac8c52a629d9e1638501faf9c7003d7c9dfe5ae9d4a433e926_1600.jpg`},{index:17,localPath:`mock-media/gog/1456460669/screenshots/17.jpg`,remoteUrl:`https://images.gog-statics.com/b63aabf0fef6e95833d073f31369562f92d7d6fecf9933f5c3ce18b9c08288e6_1600.jpg`},{index:18,localPath:`mock-media/gog/1456460669/screenshots/18.jpg`,remoteUrl:`https://images.gog-statics.com/930ebc1a280984c9bc0c740fa33158ca547efd471e0912025e4ededd3fcae1fb_1600.jpg`},{index:19,localPath:`mock-media/gog/1456460669/screenshots/19.jpg`,remoteUrl:`https://images.gog-statics.com/3ed742bb69a110007643c0ca14e3a488c6dc66a3a432e839654320a5a7400953_1600.jpg`},{index:20,localPath:`mock-media/gog/1456460669/screenshots/20.jpg`,remoteUrl:`https://images.gog-statics.com/6c2766462c2934255f525916a5c977b22fe5c7eb29a91f65ed9046fbd9e293f2_1600.jpg`},{index:21,localPath:`mock-media/gog/1456460669/screenshots/21.jpg`,remoteUrl:`https://images.gog-statics.com/f8b0ad06e204d77cc974f92c0bcc3e572907fbaacd7f76dc247bf4e38b7ab6f8_1600.jpg`},{index:22,localPath:`mock-media/gog/1456460669/screenshots/22.jpg`,remoteUrl:`https://images.gog-statics.com/e286a99cbaa5bd8da3fe469ee4dc589c7798926a375985d1405fdf59af84de06_1600.jpg`},{index:23,localPath:`mock-media/gog/1456460669/screenshots/23.jpg`,remoteUrl:`https://images.gog-statics.com/15dbce9f31d017f86e725faf066125dd235416cadd2a9ac40bbdc3eeeb769f1e_1600.jpg`},{index:24,localPath:`mock-media/gog/1456460669/screenshots/24.jpg`,remoteUrl:`https://images.gog-statics.com/d6ce0459de62a77130c940cc3a23091aaf5219b4e2b8502144eee9794d6e5bbe_1600.jpg`},{index:25,localPath:`mock-media/gog/1456460669/screenshots/25.jpg`,remoteUrl:`https://images.gog-statics.com/b4961a5c582c1122c3271d4bfbcb998432906aa11c8607e89e9c9eb5ce58c8c3_1600.jpg`},{index:26,localPath:`mock-media/gog/1456460669/screenshots/26.jpg`,remoteUrl:`https://images.gog-statics.com/9e68582a548fd37aee678babf9467d520aa9920505a5d0d86dc7a772931403f9_1600.jpg`},{index:27,localPath:`mock-media/gog/1456460669/screenshots/27.jpg`,remoteUrl:`https://images.gog-statics.com/b0c2190a8c811b67a79133765a91cfb8eb10fc875e2ffb53ab55e97a571f56da_1600.jpg`},{index:28,localPath:`mock-media/gog/1456460669/screenshots/28.jpg`,remoteUrl:`https://images.gog-statics.com/836be36a22c6070e777b51c17385e11f2e5240c900df0a64de291b037a40b7d7_1600.jpg`},{index:29,localPath:`mock-media/gog/1456460669/screenshots/29.jpg`,remoteUrl:`https://images.gog-statics.com/b7703563ec59fc5556f598bd0f91f2d789f708df61595bb86da789dd31d95b7d_1600.jpg`},{index:30,localPath:`mock-media/gog/1456460669/screenshots/30.jpg`,remoteUrl:`https://images.gog-statics.com/69cef7bd44a620a5da2288b3e0a6f3332abfc83a69c677930d3762f634d51b7b_1600.jpg`}],videos:[{index:1,provider:`youtube`,videoId:`xg53H-H2gqk`,watchUrl:`https://www.youtube.com/watch?v=xg53H-H2gqk`,embedUrl:`https://www.youtube.com/embed/xg53H-H2gqk?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1456460669/videos/thumb_01.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/xg53H-H2gqk/hqdefault.jpg`},{index:2,provider:`youtube`,videoId:`w0abETFbem8`,watchUrl:`https://www.youtube.com/watch?v=w0abETFbem8`,embedUrl:`https://www.youtube.com/embed/w0abETFbem8?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1456460669/videos/thumb_02.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/w0abETFbem8/hqdefault.jpg`},{index:3,provider:`youtube`,videoId:`7QLKvBPt8NE`,watchUrl:`https://www.youtube.com/watch?v=7QLKvBPt8NE`,embedUrl:`https://www.youtube.com/embed/7QLKvBPt8NE?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1456460669/videos/thumb_03.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/7QLKvBPt8NE/hqdefault.jpg`},{index:4,provider:`youtube`,videoId:`0r2b82ZG6rs`,watchUrl:`https://www.youtube.com/watch?v=0r2b82ZG6rs`,embedUrl:`https://www.youtube.com/embed/0r2b82ZG6rs?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1456460669/videos/thumb_04.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/0r2b82ZG6rs/hqdefault.jpg`},{index:5,provider:`youtube`,videoId:`yYkt2sNE4Wc`,watchUrl:`https://www.youtube.com/watch?v=yYkt2sNE4Wc`,embedUrl:`https://www.youtube.com/embed/yYkt2sNE4Wc?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1456460669/videos/thumb_05.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/yYkt2sNE4Wc/hqdefault.jpg`}],ambientVideo:{localPath:`mock-media/gog/1456460669/videos/ambient_30s.mp4`,youtubeId:`xg53H-H2gqk`,embedUrl:`https://www.youtube.com/embed/xg53H-H2gqk?rel=0&modestbranding=1`,hasLocalFile:!0,clipSeconds:30}},{id:`gog-1998527297`,gogId:`1998527297`,slug:`fallout_4_game_of_the_year_edition`,title:`Fallout 4: Game of the Year Edition`,releaseDate:`2023-08-17T15:50:00+0200`,developers:[`Bethesda Game Studios`],publishers:[`Bethesda Softworks LLC`],descriptionLead:`Fallout 4: Game of the Year Edition currently doesn't include the Next Gen update.

Please note: With GOG GALAXY you can skip updates you dislike by either disabling the auto-update option (for your whole library or per game) or by using the Rollback Feature and choosing the game version that you want to have. If you're using Offline Installers, game updates are done manually and always up to you.

Fallout 4: Game of the Year Edition includes the base game and all the following add-ons:

• Far Harbor - A new case from Valentine’s Detective Agency leads you on a search for a young woman and a secret colony of synths. Travel off the coast of Maine to the mysterious island of Far Harbor, where higher levels of radiation have created a more feral world.

• Automatron - The mysterious Mechanist has unleashed a horde of evil robots into the Commonwealth, including the devious Robobrain. Hunt them down and harvest their parts to build and mod your own custom robot companions.

• Nuka-World - Take a trip to Nuka-World, a vast amusement park now a lawless city of Raiders. Explore an all-new region with an open wasteland and park zones like Safari Adventure, Dry Rock Gulch, Kiddie Kingdom, and the Galactic Zone.

• Wasteland Workshop - With the Wasteland Workshop, design and set cages to capture live creatures – from raiders to Deathclaws! Tame them or have them face off in battle, even against your fellow settlers.

• Contraptions Workshop - Machines that sort! Machines that build! Machines that combine! With Fallout 4 Contraptions, use conveyer belts, scaffolding kits, track kits, even logic gates to construct crazy and complex gadgets to improve your Wasteland settlements.

• Vault-Tec Workshop - Build a brighter future underground with the all-new Vault-Tec Workshop. Create a massive Vault and attract new Dwellers using pre-war industrial kits complete with retro-nostalgic furniture, lighting, and art.

Bethesda Game Studios, the award-winning creators of Fallout 3 and The Elder Scrolls V: Skyrim, welcome you to the world of Fallout 4 – their most ambitious game ever, and the next generation of open-world gaming.

As the sole survivor of Vault 111, you enter a world destroyed by nuclear war. Every second is a fight for survival, and every choice is yours. Only you can rebuild and determine the fate of the Wasteland. Welcome home.Key Features:• Freedom and Liberty!

Do whatever you want in a massive open world with hundreds of locations, characters, and quests. Join multiple factions vying for power or go it alone, the choices are all yours.

• You’re S.P.E.C.I.A.L!

Be whoever you want with the S.P.E.C.I.A.L. character system. From a Power Armored soldier to the charismatic smooth talker, you can choose from hundreds of Perks and develop your own playstyle.

 

• Super Deluxe Pixels!

An all-new next generation graphics and lighting engine brings to life the world of Fallout like never before. From the blasted forests of the Commonwealth to the ruins of Boston, every location is packed with dynamic detail. 

• Violence and V.A.T.S.!

Intense first or third person combat can also be slowed down with the new dynamic Vault-Tec Assisted Targeting System (V.A.T.S) that lets you choose your attacks and enjoy cinematic carnage.

• Collect and Build!

Collect, upgrade, and build thousands of items in the most advanced crafting system ever. Weapons, armor, chemicals, and food are just the beginning - you can even build and manage entire settlements.

Please note that the DRM-Free version of Fallout 4 GOTY does not include the Creation Club feature. For a premium modding experience, we recommend  Nexus Mods, which provides free access to tens of thousands of amazing modifications, and hundreds of curated collections.`,descriptionFull:`Fallout 4: Game of the Year Edition currently doesn't include the Next Gen update.

Please note: With GOG GALAXY you can skip updates you dislike by either disabling the auto-update option (for your whole library or per game) or by using the Rollback Feature and choosing the game version that you want to have. If you're using Offline Installers, game updates are done manually and always up to you.

Fallout 4: Game of the Year Edition includes the base game and all the following add-ons:

• Far Harbor - A new case from Valentine’s Detective Agency leads you on a search for a young woman and a secret colony of synths. Travel off the coast of Maine to the mysterious island of Far Harbor, where higher levels of radiation have created a more feral world.

• Automatron - The mysterious Mechanist has unleashed a horde of evil robots into the Commonwealth, including the devious Robobrain. Hunt them down and harvest their parts to build and mod your own custom robot companions.

• Nuka-World - Take a trip to Nuka-World, a vast amusement park now a lawless city of Raiders. Explore an all-new region with an open wasteland and park zones like Safari Adventure, Dry Rock Gulch, Kiddie Kingdom, and the Galactic Zone.

• Wasteland Workshop - With the Wasteland Workshop, design and set cages to capture live creatures – from raiders to Deathclaws! Tame them or have them face off in battle, even against your fellow settlers.

• Contraptions Workshop - Machines that sort! Machines that build! Machines that combine! With Fallout 4 Contraptions, use conveyer belts, scaffolding kits, track kits, even logic gates to construct crazy and complex gadgets to improve your Wasteland settlements.

• Vault-Tec Workshop - Build a brighter future underground with the all-new Vault-Tec Workshop. Create a massive Vault and attract new Dwellers using pre-war industrial kits complete with retro-nostalgic furniture, lighting, and art.

Bethesda Game Studios, the award-winning creators of Fallout 3 and The Elder Scrolls V: Skyrim, welcome you to the world of Fallout 4 – their most ambitious game ever, and the next generation of open-world gaming.

As the sole survivor of Vault 111, you enter a world destroyed by nuclear war. Every second is a fight for survival, and every choice is yours. Only you can rebuild and determine the fate of the Wasteland. Welcome home.Key Features:• Freedom and Liberty!

Do whatever you want in a massive open world with hundreds of locations, characters, and quests. Join multiple factions vying for power or go it alone, the choices are all yours.

• You’re S.P.E.C.I.A.L!

Be whoever you want with the S.P.E.C.I.A.L. character system. From a Power Armored soldier to the charismatic smooth talker, you can choose from hundreds of Perks and develop your own playstyle.

 

• Super Deluxe Pixels!

An all-new next generation graphics and lighting engine brings to life the world of Fallout like never before. From the blasted forests of the Commonwealth to the ruins of Boston, every location is packed with dynamic detail. 

• Violence and V.A.T.S.!

Intense first or third person combat can also be slowed down with the new dynamic Vault-Tec Assisted Targeting System (V.A.T.S) that lets you choose your attacks and enjoy cinematic carnage.

• Collect and Build!

Collect, upgrade, and build thousands of items in the most advanced crafting system ever. Weapons, armor, chemicals, and food are just the beginning - you can even build and manage entire settlements.

Please note that the DRM-Free version of Fallout 4 GOTY does not include the Creation Club feature. For a premium modding experience, we recommend  Nexus Mods, which provides free access to tens of thousands of amazing modifications, and hundreds of curated collections.

• product_feature_1998527297`,whatsCool:`product_feature_1998527297`,copyrights:`© 2015 Bethesda Softworks LLC, a ZeniMax Media company. Bethesda, Bethesda Softworks, Bethesda Game Studios, ZeniMax and related logos are registered
trademarks or trademarks of ZeniMax Media Inc. in the U.S. and/or other countries. Fallout, Vault Boy, and related logos are registered trademarks or trademarks of
Bethesda Softworks LLC in the U.S. and/or other countries. All other trademarks or trade names are the property of their respective owners. All Rights Reserved.`,sizeMb:32974,tags:[`Role-playing`,`Action`,`Open World`],features:[`Achievements`,`Cloud saves`,`Controller support`,`Overlay`,`Single-player`],properties:[`Action`,`Story Rich`,`Atmospheric`,`Role-playing`,`Exploration`,`Sci-fi`,`First-Person`,`Great Soundtrack`,`Third Person`,`Open World`,`Sandbox`,`Survival`,`FPS`,`Post-apocalyptic`,`GeForce NOW`],supportedOs:[`windows`],localizations:[{code:`en`,name:`English`,audio:!0,text:!0},{code:`fr`,name:`French`,audio:!0,text:!0},{code:`de`,name:`German`,audio:!0,text:!0},{code:`it`,name:`Italian`,audio:!0,text:!0},{code:`pl`,name:`Polish`,audio:!1,text:!0},{code:`br`,name:`Portuguese (Brazilian)`,audio:!1,text:!0},{code:`ru`,name:`Russian`,audio:!1,text:!0},{code:`es`,name:`Spanish`,audio:!0,text:!0}],ageRatings:[{system:`PEGI`,rating:`PEGI 18`,age:18,descriptors:[`Bad Language`,`Violence`]},{system:`ESRB`,rating:`Mature 17+`,age:17,descriptors:[`Intense Violence`,`Blood and Gore`,`Strong Language`,`Use of Drugs`]},{system:`GOG`,rating:`GOG 18`,age:18,descriptors:[]}],dlcs:[{id:`1408237434`,title:`Fallout 4 - High Resolution Texture Pack`,slug:`fallout_4_high_resolution_texture_pack`}],bonuses:[],installers:[{id:`installer_windows_br`,name:`Fallout 4: Game of the Year Edition`,os:`windows`,language:`br`,version:`1.10.163.0`,totalSizeBytes:0x80c500000,files:[{id:`br1installer0`,sizeBytes:1048576},{id:`br1installer1`,sizeBytes:0xffe00000},{id:`br1installer2`,sizeBytes:0xfff00000},{id:`br1installer3`,sizeBytes:0xfff00000},{id:`br1installer4`,sizeBytes:0xfff00000},{id:`br1installer5`,sizeBytes:0xfff00000},{id:`br1installer6`,sizeBytes:0xfff00000},{id:`br1installer7`,sizeBytes:0xfff00000},{id:`br1installer8`,sizeBytes:0xfff00000},{id:`br1installer9`,sizeBytes:0xcd00000}]},{id:`installer_windows_de`,name:`Fallout 4: Game of the Year Edition`,os:`windows`,language:`de`,version:`1.10.163.0`,totalSizeBytes:0x811900000,files:[{id:`de1installer0`,sizeBytes:1048576},{id:`de1installer1`,sizeBytes:0xffe00000},{id:`de1installer2`,sizeBytes:0xfff00000},{id:`de1installer3`,sizeBytes:0xfff00000},{id:`de1installer4`,sizeBytes:0xfff00000},{id:`de1installer5`,sizeBytes:0xfff00000},{id:`de1installer6`,sizeBytes:0xfff00000},{id:`de1installer7`,sizeBytes:0xfff00000},{id:`de1installer8`,sizeBytes:0xfff00000},{id:`de1installer9`,sizeBytes:303038464}]},{id:`installer_windows_en`,name:`Fallout 4: Game of the Year Edition`,os:`windows`,language:`en`,version:`1.10.163.0`,totalSizeBytes:0x80ce00000,files:[{id:`en1installer0`,sizeBytes:1048576},{id:`en1installer1`,sizeBytes:0xffe00000},{id:`en1installer2`,sizeBytes:0xfff00000},{id:`en1installer3`,sizeBytes:0xfff00000},{id:`en1installer4`,sizeBytes:0xfff00000},{id:`en1installer5`,sizeBytes:0xfff00000},{id:`en1installer6`,sizeBytes:0xfff00000},{id:`en1installer7`,sizeBytes:0xfff00000},{id:`en1installer8`,sizeBytes:0xfff00000},{id:`en1installer9`,sizeBytes:0xd600000}]},{id:`installer_windows_es`,name:`Fallout 4: Game of the Year Edition`,os:`windows`,language:`es`,version:`1.10.163.0`,totalSizeBytes:0x811900000,files:[{id:`es1installer0`,sizeBytes:1048576},{id:`es1installer1`,sizeBytes:0xffe00000},{id:`es1installer2`,sizeBytes:0xfff00000},{id:`es1installer3`,sizeBytes:0xfff00000},{id:`es1installer4`,sizeBytes:0xfff00000},{id:`es1installer5`,sizeBytes:0xfff00000},{id:`es1installer6`,sizeBytes:0xfff00000},{id:`es1installer7`,sizeBytes:0xfff00000},{id:`es1installer8`,sizeBytes:0xfff00000},{id:`es1installer9`,sizeBytes:303038464}]},{id:`installer_windows_fr`,name:`Fallout 4: Game of the Year Edition`,os:`windows`,language:`fr`,version:`1.10.163.0`,totalSizeBytes:0x805f00000,files:[{id:`fr1installer0`,sizeBytes:1048576},{id:`fr1installer1`,sizeBytes:0xffe00000},{id:`fr1installer2`,sizeBytes:0xfff00000},{id:`fr1installer3`,sizeBytes:0xfff00000},{id:`fr1installer4`,sizeBytes:0xfff00000},{id:`fr1installer5`,sizeBytes:0xfff00000},{id:`fr1installer6`,sizeBytes:0xfff00000},{id:`fr1installer7`,sizeBytes:0xfff00000},{id:`fr1installer8`,sizeBytes:0xfff00000},{id:`fr1installer9`,sizeBytes:0x6700000}]},{id:`installer_windows_it`,name:`Fallout 4: Game of the Year Edition`,os:`windows`,language:`it`,version:`1.10.163.0`,totalSizeBytes:0x80fe00000,files:[{id:`it1installer0`,sizeBytes:1048576},{id:`it1installer1`,sizeBytes:0xffe00000},{id:`it1installer2`,sizeBytes:0xfff00000},{id:`it1installer3`,sizeBytes:0xfff00000},{id:`it1installer4`,sizeBytes:0xfff00000},{id:`it1installer5`,sizeBytes:0xfff00000},{id:`it1installer6`,sizeBytes:0xfff00000},{id:`it1installer7`,sizeBytes:0xfff00000},{id:`it1installer8`,sizeBytes:0xfff00000},{id:`it1installer9`,sizeBytes:274726912}]},{id:`installer_windows_pl`,name:`Fallout 4: Game of the Year Edition`,os:`windows`,language:`pl`,version:`1.10.163.0`,totalSizeBytes:0x80c500000,files:[{id:`pl1installer0`,sizeBytes:1048576},{id:`pl1installer1`,sizeBytes:0xffe00000},{id:`pl1installer2`,sizeBytes:0xfff00000},{id:`pl1installer3`,sizeBytes:0xfff00000},{id:`pl1installer4`,sizeBytes:0xfff00000},{id:`pl1installer5`,sizeBytes:0xfff00000},{id:`pl1installer6`,sizeBytes:0xfff00000},{id:`pl1installer7`,sizeBytes:0xfff00000},{id:`pl1installer8`,sizeBytes:0xfff00000},{id:`pl1installer9`,sizeBytes:0xcd00000}]},{id:`installer_windows_ru`,name:`Fallout 4: Game of the Year Edition`,os:`windows`,language:`ru`,version:`1.10.163.0`,totalSizeBytes:0x80c500000,files:[{id:`ru1installer0`,sizeBytes:1048576},{id:`ru1installer1`,sizeBytes:0xffe00000},{id:`ru1installer2`,sizeBytes:0xfff00000},{id:`ru1installer3`,sizeBytes:0xfff00000},{id:`ru1installer4`,sizeBytes:0xfff00000},{id:`ru1installer5`,sizeBytes:0xfff00000},{id:`ru1installer6`,sizeBytes:0xfff00000},{id:`ru1installer7`,sizeBytes:0xfff00000},{id:`ru1installer8`,sizeBytes:0xfff00000},{id:`ru1installer9`,sizeBytes:0xcd00000}]}],changelog:``,storeUrl:`https://www.gog.com/en/game/fallout_4_game_of_the_year_edition`,assets:{icon:{localPath:`mock-media/gog/1998527297/images/icon.png`,remoteUrl:`https://images.gog-statics.com/4f164c1659b7f85790abe8484cd4de6068778c2dc0d62a34b301b4185c0e89bf.png`},icon_square:{localPath:`mock-media/gog/1998527297/images/icon_square.png`,remoteUrl:`https://images.gog-statics.com/811ae070fcf4c2dd6dc664579412f90bb3b67642c4e894dd40e34e5a4b8bc7de.png`},sidebar_icon:{localPath:`mock-media/gog/1998527297/images/sidebar_icon.png`,remoteUrl:`https://images-3.gog-statics.com/4f164c1659b7f85790abe8484cd4de6068778c2dc0d62a34b301b4185c0e89bf_sbicon.png`},sidebar_icon_2x:{localPath:`mock-media/gog/1998527297/images/sidebar_icon_2x.png`,remoteUrl:`https://images-3.gog-statics.com/4f164c1659b7f85790abe8484cd4de6068778c2dc0d62a34b301b4185c0e89bf_sbicon_2x.png`},notification_av:{localPath:`mock-media/gog/1998527297/images/notification_av.png`,remoteUrl:`https://images-1.gog-statics.com/4f164c1659b7f85790abe8484cd4de6068778c2dc0d62a34b301b4185c0e89bf_menu_notification_av.png`},notification_av_2x:{localPath:`mock-media/gog/1998527297/images/notification_av_2x.png`,remoteUrl:`https://images-4.gog-statics.com/4f164c1659b7f85790abe8484cd4de6068778c2dc0d62a34b301b4185c0e89bf_menu_notification_av2.png`},logo:{localPath:`mock-media/gog/1998527297/images/logo.png`,remoteUrl:`https://images.gog-statics.com/83b0412cca5c0652035aa500314a126bfa2e4611bba5a380cf753297a1ab1802.png`},glx_logo:{localPath:`mock-media/gog/1998527297/images/glx_logo.jpg`,remoteUrl:`https://images-4.gog-statics.com/8b074a51347f0377d0a60ac241e8c5535d829540fe9c2e7ddf9277e4cc6d53d1_glx_logo.jpg`},glx_logo_2x:{localPath:`mock-media/gog/1998527297/images/glx_logo_2x.jpg`,remoteUrl:`https://images-4.gog-statics.com/8b074a51347f0377d0a60ac241e8c5535d829540fe9c2e7ddf9277e4cc6d53d1_glx_logo_2x.jpg`},box_art:{localPath:`mock-media/gog/1998527297/images/box_art.jpg`,remoteUrl:`https://images.gog-statics.com/634bb301339d0a687a034801434197f88ded87326fcbe66338e8a798ffc64ad4.jpg`},product_card:{localPath:`mock-media/gog/1998527297/images/product_card.png`,remoteUrl:`https://images.gog-statics.com/8b074a51347f0377d0a60ac241e8c5535d829540fe9c2e7ddf9277e4cc6d53d1_product_630_2x.png`},background:{localPath:`mock-media/gog/1998527297/images/background.jpg`,remoteUrl:`https://images.gog-statics.com/def5acd30727d40c48673d991fc828abf75a8d6400a790c51fe19f0f1b94ee2e.jpg`},galaxy_background:{localPath:`mock-media/gog/1998527297/images/galaxy_background.jpg`,remoteUrl:`https://images.gog-statics.com/a617fe8e9f37d4f66f2fe34d00efae0d44646e2ad8696c84012e498756310ce4.jpg`}},screenshots:[{index:1,localPath:`mock-media/gog/1998527297/screenshots/01.jpg`,remoteUrl:`https://images.gog-statics.com/7d890f4fd6cae24928c39263d6cc1be1d98f033d97a2bcbbabd8a27257a1a1cc_1600.jpg`},{index:2,localPath:`mock-media/gog/1998527297/screenshots/02.jpg`,remoteUrl:`https://images.gog-statics.com/fb681f9ec219169674a65f1d59e2e95323840dec14bafb791b1802565b21ce2e_1600.jpg`},{index:3,localPath:`mock-media/gog/1998527297/screenshots/03.jpg`,remoteUrl:`https://images.gog-statics.com/13e6b550e16944ad923c38f78afdac27371f5ead8c74960da8ca8ecc0013ecc2_1600.jpg`},{index:4,localPath:`mock-media/gog/1998527297/screenshots/04.jpg`,remoteUrl:`https://images.gog-statics.com/74a643bd9078760178b5abd58764d74875165d18a3dbf43d1cc01d81a8c38c9a_1600.jpg`},{index:5,localPath:`mock-media/gog/1998527297/screenshots/05.jpg`,remoteUrl:`https://images.gog-statics.com/fa3f573db170679b3f572135afa15d204bd454d7cc4e19db12fcc7a199cd7107_1600.jpg`},{index:6,localPath:`mock-media/gog/1998527297/screenshots/06.jpg`,remoteUrl:`https://images.gog-statics.com/9f9b21e69addf88b99bd9dd8ac6c1546cf0b1f4c42094145b1fb364248d2029a_1600.jpg`},{index:7,localPath:`mock-media/gog/1998527297/screenshots/07.jpg`,remoteUrl:`https://images.gog-statics.com/cc63089464cd54b9cbf883cca5f2554cba178a588037f5d1e41a08c3e6c9cde5_1600.jpg`},{index:8,localPath:`mock-media/gog/1998527297/screenshots/08.jpg`,remoteUrl:`https://images.gog-statics.com/df0286f619b32b743d866613082d699a5f8156676deb5d4b168a3370b5b2e534_1600.jpg`},{index:9,localPath:`mock-media/gog/1998527297/screenshots/09.jpg`,remoteUrl:`https://images.gog-statics.com/f11b2773c16dcf16eb5db4c6fc152a02fe6e4e4a2726c7eeeadd54191f1fbd04_1600.jpg`},{index:10,localPath:`mock-media/gog/1998527297/screenshots/10.jpg`,remoteUrl:`https://images.gog-statics.com/de5b92e045f86bb3f5f9a2c5cb24e9c58ebe63bcbae4bfac46353431b87c0b8d_1600.jpg`},{index:11,localPath:`mock-media/gog/1998527297/screenshots/11.jpg`,remoteUrl:`https://images.gog-statics.com/09e8e59ff909c5436a64f2609f0b7b9385449dac762ae3aa0fb56c9df56923a3_1600.jpg`},{index:12,localPath:`mock-media/gog/1998527297/screenshots/12.jpg`,remoteUrl:`https://images.gog-statics.com/1b9d718890120f3493dcd8f3569312b1475e6001e609aec582357377315665c2_1600.jpg`},{index:13,localPath:`mock-media/gog/1998527297/screenshots/13.jpg`,remoteUrl:`https://images.gog-statics.com/5157f66091a9a910bdf8b9ad7b94084236d04d560c7077fb1a8e07c347eddc4d_1600.jpg`},{index:14,localPath:`mock-media/gog/1998527297/screenshots/14.jpg`,remoteUrl:`https://images.gog-statics.com/2a14826678b5466ac7ccf57756c22d3b0847fbc77e1a0282a4aec13f3c3c3fda_1600.jpg`},{index:15,localPath:`mock-media/gog/1998527297/screenshots/15.jpg`,remoteUrl:`https://images.gog-statics.com/076cd11e6858e18e0059ff608fa179e76fe8144a2d731784db2e315585fec7ec_1600.jpg`},{index:16,localPath:`mock-media/gog/1998527297/screenshots/16.jpg`,remoteUrl:`https://images.gog-statics.com/3cd6b6e4b0c1425c325adc4fc715694cd169a986fc5bebaf6033210b18718e87_1600.jpg`},{index:17,localPath:`mock-media/gog/1998527297/screenshots/17.jpg`,remoteUrl:`https://images.gog-statics.com/b55f08f10bc05172b1051dd49038e2947a946cb1de129fe1c6d248af3092c1dd_1600.jpg`},{index:18,localPath:`mock-media/gog/1998527297/screenshots/18.jpg`,remoteUrl:`https://images.gog-statics.com/e9d9242779d0c5f86fdb3c29ab626860bafdd510a74be1c23c9af7ac74f0e139_1600.jpg`},{index:19,localPath:`mock-media/gog/1998527297/screenshots/19.jpg`,remoteUrl:`https://images.gog-statics.com/7ef103025cdd6bf795db2082bffe105d4b84b2032976db4357ae4a05da0222b2_1600.jpg`},{index:20,localPath:`mock-media/gog/1998527297/screenshots/20.jpg`,remoteUrl:`https://images.gog-statics.com/04b82cd3826fa573c5deef88db29172985dfbccd606a0f2f977de4222d278ff1_1600.jpg`},{index:21,localPath:`mock-media/gog/1998527297/screenshots/21.jpg`,remoteUrl:`https://images.gog-statics.com/68764afe439913c9e241ae400ab194f34a5048579c33b63551f5e1fc2097c802_1600.jpg`}],videos:[{index:1,provider:`youtube`,videoId:`EgimUJoz2Zk`,watchUrl:`https://www.youtube.com/watch?v=EgimUJoz2Zk`,embedUrl:`https://www.youtube.com/embed/EgimUJoz2Zk?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1998527297/videos/thumb_01.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/EgimUJoz2Zk/hqdefault.jpg`}],ambientVideo:{localPath:`mock-media/gog/1998527297/videos/ambient_30s.mp4`,youtubeId:`EgimUJoz2Zk`,embedUrl:`https://www.youtube.com/embed/EgimUJoz2Zk?rel=0&modestbranding=1`,hasLocalFile:!0,clipSeconds:30}},{id:`gog-1453375253`,gogId:`1453375253`,slug:`stardew_valley`,title:`Stardew Valley`,releaseDate:`2016-02-26T18:59:00+0100`,developers:[`ConcernedApe`],publishers:[`ConcernedApe`],descriptionLead:`You've inherited your grandfather's old farm plot in Stardew Valley. Armed with hand-me-down tools and a few coins, you set out to begin your new life. Can you learn to live off the land and turn these overgrown fields into a thriving home? It won't be easy. Ever since Joja Corporation came to town, the old ways of life have all but disappeared. The community center, once the town's most vibrant hub of activity, now lies in shambles. But the valley seems full of opportunity. With a little dedication, you might just be the one to restore Stardew Valley to greatness!

Features 

• Turn your overgrown field into a lively farm!   Raise animals, grow crops, start an orchard, craft useful machines, and more! You'll have plenty of space to create the farm of your dreams. 

• 4 Player Farming! Invite 1-3 players to join you in the valley online! Players can work together to build a thriving farm, share resources, and improve the local community.  As more hands are better than one, players have the option to scale profit margin on produce sold for a more challenging experience.

• Improve your skills over time.  As you make your way from a struggling greenhorn to a master farmer, you'll level up in 5 different areas: farming, mining, combat, fishing, and foraging. As you progress, you'll learn new cooking and crafting recipes, unlock new areas to explore, and customize your skills by choosing from a variety of professions. 

• Become part of the local community.  With over 30 unique characters living in Stardew Valley, you won't have a problem finding new friends! Each person has their own daily schedule, birthday, unique mini-cutscenes, and new things to say throughout the week and year. As you make friends with them, they will open up to you, ask you for help with their personal troubles, or tell you their secrets! Take part in seasonal festivals such as the luau, haunted maze, and feast of the winter star. 

• Explore a vast, mysterious cave.  As you travel deeper underground, you'll encounter new and dangerous monsters, powerful weapons, new environments, valuable gemstones, raw materials for crafting and upgrading tools, and mysteries to be uncovered. 

• Breathe new life into the valley. Since JojaMart opened, the old way of life in Stardew Valley has changed. Much of the town's infrastructure has fallen into disrepair. Help restore Stardew Valley to it's former glory by repairing the old community center, or take the alternate route and join forces with Joja Corporation.

• Court and marry a partner to share your life on the farm with.  There are 12 available bachelors and bachelorettes to woo, each with unique character progression cutscenes. Once married, your partner will live on the farm with you. Who knows, maybe you'll have kids and start a family?

• Spend a relaxing afternoon at one of the local fishing spots.  The waters are teeming with seasonal varieties of delicious fish. Craft bait, bobbers, and crab pots to help you in your journey toward catching every fish and becoming a local legend! 

• Donate artifacts and minerals to the local museum. 

• Cook delicious meals and craft useful items to help you out.  With over 100 cooking and crafting recipes, you'll have a wide variety of items to create. Some dishes you cook will even give you temporary boosts to skills, running speed, or combat prowess. Craft useful objects like scarecrows, oil makers, furnaces, or even the rare and expensive crystalarium. 

• Customize the appearance of your character and house.  With hundreds of decorative items to choose from, you'll have no trouble creating the home of your dreams!

• Xbox controller support (with rumble)! (Keyboard still required for text input) 

• Over two hours of original music.`,descriptionFull:`You've inherited your grandfather's old farm plot in Stardew Valley. Armed with hand-me-down tools and a few coins, you set out to begin your new life. Can you learn to live off the land and turn these overgrown fields into a thriving home? It won't be easy. Ever since Joja Corporation came to town, the old ways of life have all but disappeared. The community center, once the town's most vibrant hub of activity, now lies in shambles. But the valley seems full of opportunity. With a little dedication, you might just be the one to restore Stardew Valley to greatness!

Features 

• Turn your overgrown field into a lively farm!   Raise animals, grow crops, start an orchard, craft useful machines, and more! You'll have plenty of space to create the farm of your dreams. 

• 4 Player Farming! Invite 1-3 players to join you in the valley online! Players can work together to build a thriving farm, share resources, and improve the local community.  As more hands are better than one, players have the option to scale profit margin on produce sold for a more challenging experience.

• Improve your skills over time.  As you make your way from a struggling greenhorn to a master farmer, you'll level up in 5 different areas: farming, mining, combat, fishing, and foraging. As you progress, you'll learn new cooking and crafting recipes, unlock new areas to explore, and customize your skills by choosing from a variety of professions. 

• Become part of the local community.  With over 30 unique characters living in Stardew Valley, you won't have a problem finding new friends! Each person has their own daily schedule, birthday, unique mini-cutscenes, and new things to say throughout the week and year. As you make friends with them, they will open up to you, ask you for help with their personal troubles, or tell you their secrets! Take part in seasonal festivals such as the luau, haunted maze, and feast of the winter star. 

• Explore a vast, mysterious cave.  As you travel deeper underground, you'll encounter new and dangerous monsters, powerful weapons, new environments, valuable gemstones, raw materials for crafting and upgrading tools, and mysteries to be uncovered. 

• Breathe new life into the valley. Since JojaMart opened, the old way of life in Stardew Valley has changed. Much of the town's infrastructure has fallen into disrepair. Help restore Stardew Valley to it's former glory by repairing the old community center, or take the alternate route and join forces with Joja Corporation.

• Court and marry a partner to share your life on the farm with.  There are 12 available bachelors and bachelorettes to woo, each with unique character progression cutscenes. Once married, your partner will live on the farm with you. Who knows, maybe you'll have kids and start a family?

• Spend a relaxing afternoon at one of the local fishing spots.  The waters are teeming with seasonal varieties of delicious fish. Craft bait, bobbers, and crab pots to help you in your journey toward catching every fish and becoming a local legend! 

• Donate artifacts and minerals to the local museum. 

• Cook delicious meals and craft useful items to help you out.  With over 100 cooking and crafting recipes, you'll have a wide variety of items to create. Some dishes you cook will even give you temporary boosts to skills, running speed, or combat prowess. Craft useful objects like scarecrows, oil makers, furnaces, or even the rare and expensive crystalarium. 

• Customize the appearance of your character and house.  With hundreds of decorative items to choose from, you'll have no trouble creating the home of your dreams!

• Xbox controller support (with rumble)! (Keyboard still required for text input) 

• Over two hours of original music. 

• product_feature_1453375253`,whatsCool:`product_feature_1453375253`,copyrights:`© 2016 ConcernedApe`,sizeMb:616,tags:[`Simulation`,`Managerial`,`Role-playing`],features:[`Cloud saves`,`Controller support`,`Co-op`,`Multi-player`,`Overlay`,`Single-player`],properties:[`Indie`,`Role-playing`,`2D`,`Simulation`,`Casual`,`Pixel Graphics`,`Great Soundtrack`,`Open World`,`Multiplayer`,`Sandbox`,`Relaxing`,`Building`,`Crafting`,`Managerial`,`LGBTQ+`,`Dating Sim`,`Cozy`,`LifeSim`,`Fishing`,`Farming`],supportedOs:[`windows`,`osx`,`linux`],localizations:[{code:`cn`,name:`Chinese Simplified`,audio:!1,text:!0},{code:`en`,name:`English`,audio:!1,text:!0},{code:`fr`,name:`French`,audio:!1,text:!0},{code:`de`,name:`German`,audio:!1,text:!0},{code:`hu`,name:`Hungarian`,audio:!1,text:!0},{code:`it`,name:`Italian`,audio:!1,text:!0},{code:`jp`,name:`Japanese`,audio:!1,text:!0},{code:`ko`,name:`Korean`,audio:!1,text:!0},{code:`br`,name:`Portuguese (Brazilian)`,audio:!1,text:!0},{code:`ru`,name:`Russian`,audio:!1,text:!0},{code:`es`,name:`Spanish`,audio:!1,text:!0},{code:`tr`,name:`Turkish`,audio:!1,text:!0}],ageRatings:[{system:`PEGI`,rating:`PEGI 7`,age:7,descriptors:[]},{system:`BR`,rating:`BR 10`,age:10,descriptors:[`Violência\r`]}],dlcs:[{id:`1541385446`,title:`Stardew Valley Soundtrack`,slug:`stardew_valley_soundtrack`}],bonuses:[{id:93064,name:`MAC 1.5.6 32bit Build`,type:`game add-ons`}],installers:[{id:`installer_windows_en`,name:`Stardew Valley`,os:`windows`,language:`en`,version:`1.6.15.24357.8705766150`,totalSizeBytes:645922816,files:[{id:`en1installer0`,sizeBytes:645922816}]},{id:`installer_mac_en`,name:`Stardew Valley`,os:`mac`,language:`en`,version:`1.6.15.24357.8705766150`,totalSizeBytes:489684992,files:[{id:`en2installer0`,sizeBytes:489684992}]},{id:`installer_linux_en`,name:`Stardew Valley`,os:`linux`,language:`en`,version:`1.6.15.24357.8705766150`,totalSizeBytes:493879296,files:[{id:`en3installer0`,sizeBytes:493879296}]}],changelog:`1.6.3 update (March 27th, 2024)[New content & features]

• Added scaling edibility to  juice, jellies, wine, and pickles.

• Void egg  is now poisonous.

[Balance changes]

• You can now access Clint's shop and geode service while your tool is being upgraded.

• Added  Krobus portrait.

• Added minecart shortcut to year 1 Spirit's Eve  festival.

• You can now paint the new cabins (at third upgrade level).

[Balance changes]

• 

• Increased  raccoon bug meat and bat wing request amount.

• Harvesting  moss now grants 1 foraging exp per moss.

• The Infinite Power achievement is now more generous with how it activates, allowing pre-1.6 saves to trigger the achievement.

• You now have to collect (not just donate) the four prismatic shards for the  "Four Precious Stones" Qi quest.

• The Junimo Kart Qi quest now rewards 20 Qi gems.

• Adult mossy green rain trees boost the moss growth rate of nearby trees.

• Moss now grows more slowly on sunny summer days, and recovers more slowly after harvest.

• Reduced meteorite prismatic shard chance (100% -> 25%).

• Ancient seed packets can no longer be sold at the traveling cart.

[Quality of life changes]

• Waterfall and some other ambient positional sounds now fade out more smoothly.

• If you don't have a pet in year two, you can now start adopting them from Marnie's shop.

[Bug fixes]

• Added the new cabin styles to the multiplayer starter layouts.

• Starter cabins now appear in the actual order intended.

• If a journal quest title is too wide, the clock icon and the rest of the text will be shifted down to make room.

• You can now press the Escape or menu button to "go back" on a shipping menu category page.

• Made berry bush state consistent overnight and on load (both at 20% plus a small new random bonus chance).

• Minor graphical fixes.

• Fixed glitch where farming speed is changed depending on the player's direction.

• Fixed several translation errors and missing translations.

• Fixed large character sprites having a visual glitch (e.g. bear, island frog, or Clint when hammering).

• Fixed a visual error in the shop menu if an item's name was longer than the width of the menu.

• Fixed a crash related to the new festival.

• Fixed a bug that caused excess trash to be fished.

• Fixed bug preventing Emily's 10-heart mail and event from triggering.

• Fixed graphics issues with the shipping menu.

• Fixed several more cases of out-of-bounds spawning.

[Changes for mod authors]

• Fixed items able to have a null  Name  or  DisplayName  in 1.6. They now default to the qualified item ID and "Unnamed Item ()" respectively.

• The  \${...}$  gender-switch syntax now works in events.

• The  character.EventActor  flag is now synced in multiplayer.

• Added paint masks for the new cabins style.

• The  debug whereis  command now lists event actors too.

• Fixed pet license name delimiter conflicting with unique string ID format.

• Fixed NPC duplication bug with movie theater.

• Fixed fruit trees above growth stage 4 no longer producing fruit.

• Fixed current location's building interiors not being actively synced.

• Fixed error processing a machine with no  Data/Machines  entry.

• Fixed broken fruit tree sprite if it's synced from another player and has a custom texture in  Data/FruitTrees.

1.6.2 update (March 21st, 2024)[Balance changes]

• Added scaling edibility to  juice, jellies, wine, and pickles.

• Void egg  is now poisonous.

[Bug fixes]

• Fixed an issue with Willy's rod.

• Fixed for invisible tea sprites.

• Fixed an error in the Luau event in Portuguese.

• Fixed visual error with pre-1.6 basic wines.

• Fixed a soft-lock if you charged a tool and then strafed to a warp spot, and released the tool while warping.

• Fixed inedible ingredients being poisonous after turning into jelly or pickles.

• Fixed  Volcano dwarf bombs not matching regular dwarf bombs.

• Fixed  adventure guild open hours on map.

• Fixed various translation issues.

1.6.1 update (March 19th, 2024)
• Fixed botched German egg quest text (for new players going forward)

• Prevent animal page from crashing when clicking on the scroll bar when there are a low number of animals

• Fix Junimo harvester in save crash

• Fix Meadowlands farm quest persisting if the farm icon was selected, but then another farm was started

• Fixed the telephone robin house upgrade question being malformed

• Improved cases where the quest title could go off the edge of the quest log

• Fixed eyebrow accessory looking weird when fishing

• Don't allow clipboard to be set to a null string

• Fixed crash when farmhand re-connects to town during green rain (and potentially other related crashes)

• Fixed several map tile issues and places where forage could spawn out of bounds

1.6 update (March 19th, 2024)The Stardew Valley 1.6 update is here!

I hope you all enjoy the update.

This update adds new content to the game, focusing mainly on the valley, with additions and improvements to almost all areas of the game. There are also a ton of quality of life features, and bug fixes.  

Some of the changes:  

• 
A new major festival  

• 
Two new mini festivals  

• 
A new environmental event  

• 
Hundreds of new lines of dialogue  

• 
A new end-game skill system  

• 
New crops, crafting items, furniture, and more  

• 
A new farm type: Meadowlands Farm  

• 
Multiple pets  

• 
WAY MORE, I don't want to spoil everything
Full patch notes (with spoilers) can be found here and here

1.5.5 update (November 30th, 2021)Hey everyone,

1.5.5 just went live. It's a small update, which doesn't add new content, but has some important technical changes for modders, some quality of life changes, and some bug fixes:

[Architectural changes]

• Migrated the game from XNA (targeting .NET Framework 4.5.2) to MonoGame (targeting .NET 5). This futureproofs the game and allows mods to access more than 4 gigs of RAM.

• Made various internal changes for mod authors.

[Quality of life changes]

• Holding the CTRL key in addition to shift now lets you purchase/craft stacks of 25 items at a time.

• When starting a new save, many settings now default to what they were the last time you played the game. Some settings like zoom level, gamepad mode, and multiplayer server privacy aren't copied over.

• You can now build or move farm buildings onto artifact spots. This destroys the artifact spots.

• You can now nudge pets out of the way while building/moving a building by clicking on them.

• You can now buy back items accidentally sold in the same shopping session.

• The in-game time is now shown on the upper-right hand corner of the screen when playing Journey of the Prairie King in multiplayer.

• Grass placed using Grass Starter during Winter no longer disappears when the game is reloaded (but it still won't grow or spread).

[Localization fixes]

• Fixed Shane's 6-heart event soft-locking in the Hungarian translation.

• Fixed incorrect backslash characters in various events in the Hungarian localization.

• Fixed typos in the French localization.

• Fixed a typo in Livin' Off The Land that incorrectly states that Super Cucumber can be caught in Winter.

[Cosmetic fixes]

• Added commas to the price display on the various building construction menus.

• Adjusted collisions in the Calico Desert to avoid a minor sorting issue on the top-left edge of the raised cliffside.

• Fixed issue where Sebastian's sprite would shift into an invalid position at 1:00 PM when he's working on his bike on the farm.

[General fixes]

• After completing the Cryptic Note quest, subsequently reaching the 100th floor of the Skull Cavern will guarantee a loot chest.

• Fixed an issue where hard mode mines could become permanently enabled.

• The Blacksmith profession now affects Radioactive Bars.

• Garden Pots no longer lose any applied fertilizers when they are harvested from.

• Fixed the explosion radius not being centered when dislodging flooring and certain other types of items.

• When placing a Garden Pot on Ginger Island on a rainy day, it will now spawn with its dirt correctly watered.

• Fixed an issue where moving a cabin with a cellar would cause the stairs to the cellar to warp the players out of bounds for the rest of the play session.

• Fixed a case where entering the Farm from the south on horseback and triggering an event could cause the player to get stuck in a wall.

• Fixed various invisible tiles preventing certain spots in the Mountain lake from spawning fish activity bubbles.

• Fixed the tile holding the plant on Elliott's table not being passable from behind.

• Fixed some tiles on the left side of the beach farm being unbuildable.

If you are a modder, please check out PathosChild's 1.5.5 migration guide, which goes into greater depth on some of the changes in this patch.

A 1.5.6 update is also currently underway. We're working directly with PathosChild (creator of SMAPI, a very popular Stardew modding tool) to add even more modding support to the game, including some long requested "holy grail" changes which should make some aspects of modding much easier in the future. We've given PathosChild source code access to help us accomplish this task.

There may be some new content in 1.5.6, too, but it's not going to be anything huge like 1.5.

Thanks for playing Stardew Valley!
-Ape

Patch 1.5.4 (January 22nd, 2021)
Hi everyone,
The 1.5.4 patch is now available. It fixes some more lingering issues from the 1.5 update, and makes some slight adjustments to the game. Hopefully it will be the last bug fix patch necessary for 1.5

Changelog (w/ Spoilers):

• Adjusted the logic for checking for Perfection so that it accounts for games where the farm switched to the Joja route partway through a Community Center playthrough.

• Lucky Rings no longer lose their luck bonus overnight.

• Fixed an issue where fishing with multiple rods in your inventory after catching a treasure could cause your character to softlock when casting from a different rod. This was the cause of the fishing rod softlock next to Willy’s house and during the Festival of Ice.

• Pam no longer visits the Island Resort on Sandy’s birthday.

• Fixed a rare crash that could occur when watching an event in multiplayer as the clock hits midnight/1:00 AM.

• The sound of fiber crops being harvested can no longer be heard if you are in another area.

• The Stardew Valley Fair shop no longer sells multiples of the randomly chosen items. - - Tea Sapling has also been replaced by Triple Shot Espresso.

• Qi Challenge and Special Order related items are now properly removed from both Marlon’s Item Recovery Service, and items requested to be recovered are now removed from the mailbox once the quest expires.

• Fixed an exploit where entering the Skull Caves would immediately unlock all 120 floors on the elevator.

• Fixed a rare instance where a charged Hoe could dislodge a nonempty chest and destroying its contents if it was placed in a specific configuration next to other chests.

• Fixed an issue where the buttons in the Calico Jack and Calico Spin minigames wouldn’t respond to controller input if the UI Scale setting didn’t match Zoom Level setting.

• Bombing certain floor tiles in the Quarry mine area no longer spawns items.

• You can no longer collect Golden Coconuts from Palm Trees in the Desert.

• You can no longer interact with objects while warping using the Scepter of Return.

• You can no longer place and retrieve certain wallpapers in chests to obtain a Lost Book.

• Trees no longer grow on top of placed furniture items.

• Fixed a minor graphical inconsistency with the quality indicator on procedurally colored objects such as flowers.

• Fixed a formatting issue with Leo’s first event in the Korean localization, preventing the event from completing.

• The Special Order board is no longer invisible during summer in the Korean localization.
Various localization corrections.

-Ape

Patch 1.5.3 (January 15th, 2021)Hi everyone,
The 1.5.3 patch is now available. It fixes some more lingering issues from the 1.5 update, makes some slight adjustments to the game, and adds better support for high-res displays.

Changelog (w/ Spoilers):

• Added an experimental change to allow the game to render correctly on ultra-wide displays.

• Potential fix for various cases where the player could get stuck/soft-locked in an animation after using a tool. This fixes the Horse Flute softlock, and may potentially solve getting softlocked while trying to fish (on the Beach dock/during the Festival of Ice minigame, etc.).

• If the player is flagged as having seen the Summit event but does not have its music marked as heard, they can re-trigger the event. The Summit event now automatically marks its music as being heard as soon as the event is started.
The Summit event now properly triggers if the player is married to another player character.

• Skipping the Island departure event in such a way that the character is still pathing while the screen completely fades out no longer causes them to spawn on the island on the upper left corner of the map.

• Fix for post-6 heart Leo using the wrong schedule on Wednesdays.

• Slight adjustments to Leo’s gift tastes.

• Crab Pots are now affected by the crab pot related professions of the farmer who refills the bait. This fixes a case in multiplayer where a player’s profession (such as Mariner) would appear to not work because the Crab Pot was originally placed in the water by someone else.

• Fixed an issue where the Quality Bobber was not applying its bonus.

• You can now catch Night Market fish using Magic Bait in the southwest corner of the Beach.

• Fixed an issue where you could get soft-locked if you hooked a fish right as the Pirate cave event begins.

• Fixed some minor data entry issues on Normal Bundles that also appear in Remixed - - - Bundles (Animal Bundle requiring a Small Brown Egg instead of a Large White Egg, and normal Cheese not being an option in the Artisan bundle)

• Made Prismatic Slimes a little more common (1/125 chance to 1/83 chance) and also made Luck modify the chances of encountering it.

• Fixed bug preventing Prismatic Slimes from not dropping Prismatic Jelly in rare cases.

• The Strange Capsule now only spawns once per game.

• Made Stone Owl rarer and touched up the sprite.

• Fixed bug where the Strange Capsule would leave a residual light glow.

• The overnight Lost & Found tool check now also checks the Island Farmhouse fridge.

• Penny’s 14 heart event now places your existing bed in a chest rather than replacing it.

• Qi Beans/Fruit are now properly removed from any machines/craftables after the Qi Challenge expires.

• You can no longer catch Qi Beans when fishing during festivals.

• Fixed a crash that could occur if a Dust Spirit’s stone-breaking move would cause a Qi Bean to spawn.

• Removed a long delay after talking to the Gourmand when you’ve got the crop he’s requested growing, but not yet fully grown.

• Furniture is no longer visible/can no longer block movement during events that take place outside of the Farm.

• The daytime music from Ginger Island can now properly be played on the Saloon jukebox.

• Fix for a crash using a Warp Totem while the Mermaid Show is playing.

• You can now properly go back to sleep immediately after waking up after passing out.

• Fixed various item duplication glitches related to moving Rings around in certain menus.

• Fixed certain gemstones appearing on the Daily Quest board before they are actually accessible in-game.

• Fixed the menu backgrounds option displaying incorrectly when playing on splitscreen on a rainy day.

• The Farmer no longer blinks while charging a tool. This was causing a minor visual issue.

• Fixed incorrect button mapping shown on Local Coop Join screen.

• Various localization fixes.

• (Modding) Added an exception when specifying invalid items in randomized bundles.

• (Modding) Fixed big craftables losing mod data when removed.

• (Modding) Fixed an issue where going from one floor to another on horseback inside the Volcano could cause the player to be positioned incorrectly on the next floor.

-Ape

Patch 1.5.2  (January 8th, 2021)Hi everyone,

The 1.5.2 patch is now available on PC. This patch addresses some lingering issues with the 1.5 update, and makes some slight adjustments.

Full patch notes:

• Qi Fruit can now be grown on the Farm during Winter.

• Tools now track the previous two enchantments that were added to them and prevents those enchantments from being randomly selected.

• Adjusted one of the Journal Scrap treasure map images to more accurately represent the in-game location.

• Junimos will now harvest crops on the farm even if you spent the night on the Island. - - - They will also properly harvest crops even if you are not physically present on the farm.

• You can now place Mini-Fridges inside the Island Farmhouse.

• You can now collect Honey from Beehouses on the Island farm in Winter.

• Garden Pots on the Island farm no longer become watered on days it is raining in Stardew Valley.

• Forage crops no longer disappear overnight on the Island farm on Saturdays/Sundays.

• Added a failsafe preventing players from warping to the upper left corner of the southern Island map.

• Fixed an issue preventing Perfection in the Joja route.

• Fixed graphical issues with the post-Perfection event.

• Coral and other aquatic forage items are now included for the “Botanist” profession.

• Coral is now considered a “red” item.

• Added Dark Cowboy Hat to Skull Cave chest loot table.

• Hearts that are dropped during Qi’s Hungry Challenge can always be collected even if your inventory is full.

• Qi Seasoning will no longer increase speed buffs. The duration of buffs granted by Qi - - Seasoned food/drinks has been increased by 50%.

• The “Level Up” screen’s “Ok” button will never be positioned offscreen. You can also dismiss the menu by pressing the ESC key.

• The Key to the City now allows you to go into Pierre’s Seed Shop, even if you completed the game through the Joja route.

• Fixed an issue where large amounts of Beets placed in a Mill would not produce the proper amount of Sugar.

• Fixed gifting related Special Order objectives not correctly checking the minimum liked value of items gifted.

• You can no longer complete the “Danger In The Deep” Qi Challenge by visiting the Skull Caves.

• Special Order related items that are stashed in Junimo Chests are now properly removed once the Special Order expires.

• Fruit tree saplings and seeds sold at Festivals now properly reduce their price according to the profit margins setting.

• Fixed an issue where most minigames would appear misaligned in split screen.

• Fixed a crash that could occur in the Mermaid Show in split screen.

• When two split screen players select the same farmhand, one of them will no longer get stuck on a Loading screen.

• Passing out in Qi’s secret room no longer causes you to wake up on the mainland.

• Fixed Sign items no longer showing their placement indicator once a Fish Pond had been built on the farm.

• Combined Rings now properly display the stat buffs of all of their component rings instead of just the first.

• Combined Rings now properly uses their localized name.

• Fixed a Ring duplication glitch in the Dye Pot menu.

• Fixed a crash and other issues related to obtaining the Iridium Krobus item.

• Potential fix for a random crash that occurs when going to bed.

• Potential fix for a crash in the mines.

• Fishing from the pond on your farm using Magic Bait no longer crashes the game.

• Fixed a crash when Crabpots are removed by a farmhand.

• Ducks now sell for the appropriate price.

• Reduced the sell price of Cookout Kits from 3000g to 80g.

• Fixed a bug causing Cheese Cauliflower to not display in Collections tab.

• Breaking open Geodes and Artifact Troves no longer erroneously count as 2 item collects on the Collections tab.

• You can no longer sit on chairs if the game is currently pausing your character due to an animation (such as using a tool or kissing your spouse).

• Fixed a crash that could occur when clicking in the scrollbar region of a shop menu when there are less than 4 items available.

• Bomb fuse sounds are now forcibly silenced overnight, fixing an issue where placing a bomb and sleeping could cause the fuse sound to play indefinitely.

• You can no longer instantly kill Fector as a Zombie in Journey of the Prairie King.

• Adjusted the rendering of very wide furniture items so that they do not extend too far past an inventory slot.

• Fixed an issue where weeds could appear as Batteries.

• Weapon cooldown timers no longer display on weapons in the Shop menu.

• Fixed a missing event in Willy’s shop from the Hungarian localization.

• Fixed an issue with Leo’s 6-Heart event in the German localization. This fix is applied retroactively .

• Fixed an issue where some weapons added in 1.5 would display an incorrect weapon name in the German localization.

• Fixed crashes related to Lewis’s phone call in various localizations.

• Various minor typo fixes.

• Various localization fixes.

• (Modding) Made the order and naming of tilesheets on the Beach Farm more consistent with the other farm types.

Hope you’re having fun with the new update.
pe

Patch 1.5.1 (December, 24th 2020)The 1.5.1 patch is now available on PC. It fixes several bugs and issues that were discovered since the launch of 1.5. Below is a changelog:

Warning: Spoilers

Changes:

• The crystal cave puzzle now gradually get easier after repeated misses.

• The “Spawn monsters on the farm” advanced game option will no longer reset when selecting a different farm type after the setting has been modified.

• Spouses will no longer stand around looking at rug-type furniture items. This fixes a case where a spouse might stare at a Floor Divider, which could cause them to block the player’s way through a narrow hallway.

General Bug Fixes:

• Fix a crash that can occur overnight if you place the  Auto-Petter anywhere that isn’t a Coop or a Barn.

• When dismissing the Forge menu, items that can’t fit in your inventory will now be dropped downwards instead of upwards, to avoid items being dropped into the lava.

• Stacks of items that can be redeemed at the Stardew Valley Fair now properly grant you the whole stack, instead of just one of the item.

• Fixed various issues related to having a child named Leo or Kent. Existing friendship points for these characters will be transferred over to your children.

• You can longer place objects in some out-of-bounds areas in the Farmhouse.

• Fixed pets sometimes warping out of bounds in the Farmhouse.

• Fixed some of the new hairstyles clipping through hats.

• Fixed an issue where purchasing the Master Slingshot would give the player a normal Slingshot.

• You can now properly select the “Beach Farm” on the new game screen when playing with controller at minimum resolution.

• Leo is no longer available as a Feast Of The Winter Star gift recipient if he isn’t in Town.

• Fixed a crash that occurs when demolishing Cabins.

• Fixed being able to place objects in certain tiles that block player movement such as the rockslide that blocks the path to the Mines.

• Fixed a bug where killing Big Slimes carrying hearts during Qi’s Hungry Challenge, while wearing the Burglar’s Ring, would cause the hearts to be collectable in the player’s inventory.

• Maru no longer stands on the wrong tile outside the farm on Saturdays if you’re married to her.

• Fixed Hair #56 accidentally being replaced.

• Birdie’s item trade quest no longer removes all stacks of an item when they are given to their intended recipient.

• (Modding) Fixed the Return Scepter not returning to overwritten Farmhouse entry locations.

Localization Fixes:

• Various localization fixes and changes.

• Fixed a bug in the German localization preventing characters from completing Birdie’s Quest.

• Fixed a bug in the Spanish localization preventing Birdie’s introduction event from completing.

• Fixed a crash when bombing the cave entrance next to the Field Office in the Spanish localization.

• Fixed issues with Lewis’s phone call in various localizations.

Multiplayer Fixes:

• Fixed an exploit where you could regain stamina in bed in multiplayer, even if the game was paused.

• Fixed a rare issue that would cause the game’s host to warp to an invalid position if a farmhand had just completed a Community Center bundle.

Changes from Hotfix #3 (12/23/2020):

• Fix for shared events in multiplayer potentially putting players out of bounds.

• Allow Local Multiplayer clients to play other players’ characters. This fixes an issue with - players continuing multiplayer farms in local multiplayer not being able to select their old farmers.

• Fixed the am/pm display not displaying properly in non-English languages.

• Various localization fixes and changes.

Changes from Hotfix #2 (12/22/2020):

• Hotfix for malformed item data causing the game to crash on the Turkish localization.

Changes from Hotfix #1 (12/21/2020):

• Hotfix for game crashing when interacting with the Junimo Notes in the Community center on non-English localizations.

• If you are still experiencing any issues with the update, the best place to report them is on the Stardew Valley Forums: https://forums.stardewvalley.net

Hope you’re having fun playing 1.5 so far!

-Ape

Update 1.5 (December 21th, 2020)Hi everyone,

Santa came early... Stardew Valley's 1.5 update is now available! As always, this update is completely free for anyone who owns Stardew Valley.

1.5 adds a big piece of new content to the "end-game" of Stardew Valley.
Now, completing the Community Center is just the beginning...

It's not all about end-game content, though... there's plenty of new stuff all throughout the game, as well as useful improvements and convenience features.

This update also adds local (split-screen) co-op.

I like to keep most of the big stuff secret, so that you'll be surprised when you encounter it in game.
However, if you don't mind spoiling it, and want to know everything that's in the update,
here's a full changelog.

A no-spoiler list of some of the new features:

• Local (split-screen) co-op

• New people to meet

• New goals

• Many new items

• A new type of quest

• A new farm layout

• New game options like "remixed" bundles (see below)

• New character events

• A new Community Upgrade

• Home renovations (after you've fully upgraded your house)

• Ducks can now swim

• You can sit in chairs

• You can move your bed

• Fish Tanks

• A bunch of new furniture items as well as new furniture types like wall sconces
New secrets

• 9 new music tracks
And so much more... you'll just have to see, I can't bear to spoil it

If you are starting a new farm for this update, make sure to check out the new farm layout (Beach Farm) and the advanced game options menu (click the wrench icon in the lower left of the character creation screen). Choosing "Remixed" bundles randomizes the Community Center bundles with some brand new ones, and variations of the classics.

NOTE: To play split-screen mode, you'll need cabins on your farm to house the other players (Robin can build them, or If you're starting a new game, you can choose to start with cabins already placed on the farm via the advanced game options menu). Once the cabins are there, open your game menu, scroll down to multiplayer, and select "Start local co-op" . The other player can now press start on a controller to initiate split-screen.

Well, please have fun with the new update, and as always, thanks for playing Stardew Valley!

-ConcernedApe

Patch 1.4.4 (31 January 2020)
• Adjusted dropped item pickups so that they’re more responsive for clients in multiplayer and will “rubber band back” to their previous locations less frequently.

• Adjusted item collection code so that machines tucked in corners can be refilled without using cursor mode.

• Added Elliott’s 14-heart not properly working in non-English languages.

• Fixed a data entry issue that caused some fish ponds to use incorrect data.

• Fixed the Shrimp Enthusiast Shirt applying the wrong shirt artwork.

• Fixed a softlock when watching the 2nd Fall movie in all non-English languages.

• Fixed the cursor not appearing in the level up profession selector if the Controller Style Menus option is toggled off while using a controller.

• Unsuccessfully crafting an unstackable item while already holding an item on your cursor no longer grants you credit for crafting it.

• Fixed an issue where Garden Pots would consume seeds without planting them if they were planted from more than a tile away.

• Fixed the color selector sliders on the Farmhand creation screen having incorrect navigation on controller.

• Fixed the logic for fruit tree obstruction checking the wrong tile.

• Fixed the dagger swipe sound effect repeating an extra time in multiplayer if another player is in the same area.

• Krobus will no longer get jealous if you gift characters you’re dating after he moves in.

• Penny now leaves Garden Pots alone in her 14 heart event.

• Fixed an issue that could cause Sam’s 6 heart event to soft-lock.

• The game now re-issues the player the Qi’s Challenge quest if they had previously opened the mail, but dismissed it without accepting the quest.

• Items placed in an ex’s room are now collected and placed in a chest after divorce.

• You can no longer give away quest items or non-giftable items during the Feast of the Winter Star.

• Adjusted some NPC gift reactions (Vincent and Jas now dislike Triple Shot Espresso, Dwarf now loves Lemon Stone, and Sam now enjoys concession stand Joja Cola.)

• Adjusted Desert map so that crab pots placed in the water no longer render incorrectly, and objects can no longer be placed on top of the Desert Trader.

• Removed Catfish from Willy’s fishing quests during Winter, as it’s impossible to catch one without a Rain Totem.
-Fixed a crash that could occur on the host when a client connects to a game that was set to Friends or Invite Only that is now being hosted on a platform that doesn’t support those online modes.

• Fixed incorrectly looping ambient noise in the Deep Woods at night.

• Fixed an issue where the Japanese localization’s dialogue for a spouse watering your crops would incorrectly show both gender variants of the text.

• Fixed the Simplified Chinese localization incorrectly showing Sunflower Seeds as a Fall only crop.

• Removed the ‘<‘ from the Simplified Chinese localization of the “Pet loves you” dialogue.

• Fixed an issue where Junimos would show an empty text bubble when bringing a bundle to the Junimo Hut after completing a bundle in Simplified Chinese or Korean.

• Fixed an issue where viewing the Junimo Note before learning to read it would cause certain text to permanently display much larger in the Simplified Chinese, Japanese, and Korean localizations

• Filled in some missing characters in the Korean fonts. This fixes some instances where an asterisk appears instead of a Korean character.

• Fixed a minor typo in Grandpa’s Note in the Korean localization.
Also, the mobile 1.4 update is currently in the process of rolling out to players over the next several days… first with android, and then followed by iOS.v

Update 1.4.361914464 (26 November 2019)
Hi everyone,

The new 1.4 update for Stardew Valley is now available! As usual, this update is completely free for anyone who owns Stardew Valley. It's always fun & exciting to share new content with you, and I really hope you enjoy discovering all the new stuff.

This update not only adds new content and features to the game, but improves the gameplay experience with a ton of "quality of life" features... including some popular & long-standing requests from the community. There's also an enormous amount of bug fixes and some optimizations improvements--in short, the game is more polished than ever. I hope this update will greatly improve your Stardew Valley experience, and make your time in the valley even more joyful, seemless, and fun.

Below is a very, very condensed version of the 1,4 changelog, with some spoilers:

• A new mystery to the abandoned JojaMart ...

• Added some more character events... including a new 14-heart event for every spouse.

• Added Fish Ponds, a new farm building that allows you to raise fish and harvest a variety of items from them.

• Added a new farm map: Four Corners

• Added a tailoring & clothing system

• Over 60 new items, some fun, some practical and some powerful

• Added 24 new hairstyles, 181 new shirts, 35 new hats, 14 new pants, and 2 new boots

• Added the ability to invite a certain friend to be your "Housemate"

• Junimo Kart has been almost completely re-done

• You can now choose from 3 cat breeds & 3 dog breeds.

• Added a new end-game farm building

• Sheds can be upgraded to double their interior size

• Added a Desert Trader

• Added 2 new monsters and 2 new alternative levels to the mines

• A new type of upgrade at the Blacksmith's

• An emote menu for your farmer (default key is Y)

• The social tab now keeps track of villagers' likes and dislikes (click on a villager's icon)

• Marlon can now recover an item for you after getting knocked out in the mines

• You now have the option to play multiplayer with separate money coffers, instead of shared.

• Huge amount of Quality of Life improvements, like being able to stack "big" items (like kegs), or seeing the Junimo Note icon pulse when hovering over an item that's required for a bundle.

• 14 new music tracks!

• Hundreds of bug fixes

Again, please keep in mind this is a highly condensed version of the changelog that leaves out a lot of details. The actual changelog is much too long to paste here, but if you'd like to see the complete, spoiler-filled version, please check out this link.

https://www.stardewvalley.net/stardew-valley-1-4-update-full-changelog/

I hope you have fun with the new update, and as always, thanks for playing Stardew Valley!

Update 1.3.36.241109 (03 March 2019)Hi everyone,

The new languages update (1.3.36) is now live for everyone, and includes a couple of bug fixes.

Changelog:

• Added French, Korean, Italian, Hungarian, and Turkish language support

• Fixes bug where giving a gift to an NPC caused the gift action to happen twice in rapid succession

• Fixes furniture rotation bug for "stools"

• Fixes morning music not being played correctly

• (spoiler) Fixes Junimos not disappearing after the final goodbye

• New "About/Credits" menu on title screen

Thanks everyone who helped test out the beta, your feedback was really helpful!

Next up is a big free content update (1.4), that includes lots of new stuff, as well as some really nice quality of life features.

Thanks for playing Stardew Valley!

-ConcernedApe

Update 1.3.33 (9 January 2019)Changes:

• Improved performance in locations with lots of light sources (e.g. torches).

• Improved performance on farms with lots of animals.

• Tweaked new "H" health icon.

Bug fixes:

• Fixed multiplayer visual glitch when another player uses a tool and then starts moving in a new direction.

• Fixed "fishing stance" visual glitches in multiplayer.

Update 1.3.32 (19 November 2018)Changes

• Optimised network performance.

• Added more ways for the host to unpause the server (by pressing ESC, B, Back).

• Added alternative way to show the chat box (press right stick button on a controller).

• Added internal changes for modders (should have no effect on vanilla gameplay).
Bug fixes

• Fixed slimes not pouncing correctly.

• Fixed items-crafted stat being 0 after loading a file until you craft something again.

• Fixed rabbit's foot not affecting the breakup scene in non-English language modes.

• Fixed some rare tool-related crashes in multiplayer.

• Fixed an audio-related crash often caused when using bombs.

• Fixed Junimos dropping crops on the floor instead of collecting them.

• Fixed NPCs walking through the saloon doors.

• Fixed a few rare-ish crashes that can occur when connecting to another player's game.

• Fixed eye color being reset to brown after reloading.

• Fixed inability to use rod / slingshot in festival minigames.

• Fixed the title menu back button being hidden behind submenus.

• Fixed inability to move after receiving a gift at the Feast of the Winter Star.

• Fixed crash when saving after the game adds Lewis's shorts to Marnie's house.

• Fixed crash viewing the map when another player is in certain events.

• Fixed "double sound" when using singing stone.

• Fixed a Geneva Convention violation (by replacing red crosses in graphics).

• Fixed clicks on the chatbox not being registered when the game is paused.

• Fixed players sometimes walking off in a straight line through all terrain when they get disconnected.

• Fixed babies sometimes spawning in houses that don't belong to the parents.

• Fixed the potential for overnight events to cancel or skip a wedding event.

• Fixed a desync that could occur if a player tried to get into the casino after a different player has removed the bouncer.

• Fixed players able to simultaneously build overlapping farm buildings.

• Fixed only one player being able to get the dark talisman.

• Fixed the inability to place donated items on the bottom two rows of the museum.

• Fixed farmhands being unable to pick up items they dropped in festivals.

• Fixed Pam's upgraded house interior event not happening.

• Fixed visual glitches caused by triggering a shared event simultaneously with the return scepter.

• Fixed softlock caused by mistaken ability to use daggers during events.

• Fixed players all receiving the same personal overnight events on the same day (e.g. spouse asking if you want a baby).

• Fixed attempting to demolish cabins of abnormally disconnected farmhands causing the cabin to be destroyed after you leave the buildings menu.

• Fixed farmers getting stuck in the fishing casting animation after picking up someone else's rod.

• Fixed host sometimes appearing stuck using tool in shared events.

• Fixed softlock when you play the Journey of the Prairie King past 2am.

• Fixed glitched chest lid appearing when you destroy a cabin.

• Fixed duplicate songs in the jukebox.

• Fixed only one player's glow ring working at a time.

• Fixed farmhands not being able to see each others' bundle changes.

• Fixed bug causing some players to become married to two other players in 3-4 player farms.

• Fixed player sometimes getting stuck in bed after another player got in and then back got out.

Update 1.3.28 (14 August 2018)
• Fixed bug preventing buildings from being placed where there would be a path/flooring tile in front of the door.

• Fixed music not playing at the Luau festival and in town.

• Fixed clients occasionally crashing in rainy weather.

• Fixed server crash when there are no available network adapters.

• Fixed the load menu showing 'no saved games' while searching for files.

• Fixed crash that occurred if you collided with a monster on the first frame you entered a new location.

• Fixed Robin forgetting that she's meant to upgrade a farmhand cabin if the farmhand disconnects abnormally.

• Fixed farmhands not being able to set the next day's weather with rain totems.

• Fixed farmhands 'swimming' inside their cabins if they're disconnected while swimming in the spa.

• Fixed swimming-related visual bugs in on farmers' faces.

• Fixed furniture rotation graphical glitch.

• Fixed a crash that occurs if you try to copy an invite code while remotely logged into the machine the game is running on.

• Fixed a German localisation issue with '%Farm' appearing in text instead of the farm's name.

• Fixed spouse NPCs not kissing farmers.

• Various internal changes requested on the modding wishlist.

Update 1.3.27 (1st August 2018)
• Full changelog available here https://stardewvalley.net/stardew-valley-1-3-multiplayer-update-is-now-available/

Update (09 November 2017)
• Fixed overlay support for the Mac version of Stardew Valley.

Patch 1.2.33 (11 July 2017)
• Fixes a long-standing issue where starting a new save file after using exit to title can overwrite an existing file

• Restores some localised content that was unintentionally excluded in 1.2.31

Patch 1.2.31 (07 July 2017)
• Fixed a couple of crashes related to use of slot machines

• Fixed a couple of potential sources of unnecessarily increased memory usage

• Fixed some options in dialogue not being usable with a controller

• Fixed the 'loading...' message on loading screens wrapping incorrectly in some languages

• Added more space for the '(single)' text on the social page (Russian)

• Fixed the cut-off 'level up' title (Portuguese)

• Fixed some dialogue options in Linus's 0 heart event being missing (Portuguese)

Patch 1.2.30 (15 May 2017)
• windowed / fullscreen preferences are shared between all save files now

• fixed crashes while loading save files

Patch 1.2.29 (08 May 2017)
• fixed crashes while loading save files

• fixed crashes when going fullscreen

• fixed crashes while saving due to slay-monster quests

Patch 1.2.26 (25 April 2017)Features:

• Translations for German, Spanish, Brazilian Portuguese, Russian, Japanese and Simplified Chinese.

• When using a controller, the cursor will snap between menu buttons by default. If you disable that, the cursor will instead accelerate while moving.

• When using a controller, pressing the back button will skip events that are skippable.

• Exit to Title has returned.

Bugs fixed:

• Fixed lighting shader not covering the whole screen on Mac and Linux.

• Switching from "Windowed Borderless" to "Fullscreen" should now go straight to fullscreen instead of Windowed mode.

• Wallpapers and floors no longer have a tile placement indicator showing a random object

• Increased stability of preference-saving code. This should fix infrequent crashes that require the player to delete startup_preferences.

• Fixed a crash that can happen when a pig tries to spawn a truffle but there's no space for it.

• Fixed a couple of rare crashes that could have occurred at any time during the game.

• Fixed a typo of the word 'pronounce' in the marriage event.

• Fixed the player not getting the recipe for Cookies if they skip Evelyn's event.

• Farming level now affects crop yield prior to level 10

Update 1.11(A) (22 March 2017)
• Added support for Cloud Saves in GOG Galaxy 1.2 and newer

Patch 1.11 (07 October 2016
• Farm bulidings can now be placed in more areas, including on grass. 

• All the new farm maps now provide some kind of fishing opportunity, although the Riverlands farm is still superior 

• The Riverlands farm now has the potential to spawn splashing fish nodes and ore panning nodes. 

• On the Riverlands and Forest maps, some bushes can be destroyed with an upgraded axe 

• Digging spots now appear on the Farm, although less frequent as elsewhere. The Hill- Top farm quarry also has a chance of spawning them.

• Slime Egg prices increased (green to 1000g, blue to 1750g, red to 2500g, purple to 5000g) 

• Placing a Wicked Statue in a slime hutch prevents the witch from cursing it. 

• Mutant Bug Lair now replenishes itself a bit each day. 

• On the Forest map, forage items have a chance to spawn on any grassy area, not just in the west.

Bug Fixes:

• Price of Galaxy Dagger has been corrected to 35,000 (it was at 350,000) 

• The Artisan Perk description has been corrected to reflect the actual bonus (it's 40% now, but the description still says 50%) 

• Weeds in the Mutant Bug Lair no longer change with the season (and no longer turn to battery packs in the winter) 

• Monsters in the mutant bug lair will now always be mutant... not revert to the standard grub/fly after saving and reloading. 

• Meteorites can no longer land on top of stumps or boulders 

• You can once again place buildings in the little shaded strip right below cliffs. 

• Fixes a crash that could occur while saving after seeing a town improvement cutscene on the Wilderness farm. 

• Forage no longer spawns under stumps. 

• Spring onions and seasonal berries can be iridium quality with the botanist perk 

• Truffles should no longer spawn in the water 

• Pets can no longer walk down the cellar stairs into the void. 

• The Outlaw boss in Journey Of The Prairie King will warp back to the center of the map if he happens to run too far off screen in either direction 

• Coop animals can now actually produce higher quality produce, like they were supposed to 

• You can no longer fill your watering can at a well that's in construction 

• The forage berry bushes are now affected by the botanist perk 

• Forage items shouldn't spawn in inaccessible places. 

• When you reach level 5 or 10 in a skill, but haven't slept yet, it no longer shows your new profession as "Desperado" 

• Fixed issue where lightning that struck an object on the farm would cause that object to "pop" into the current map when the current map was not the farm. 

• Spouses will now speak to you when they come home on Friday nights. 

• Trees can no longer spread off the map into the void, causing the game to start getting slower with each day. 

• Minor convenience adjustments and bug fixes.

Patch 1.1 (04 October 2016)
• Shane and Emily are now available to marry. They each have new events, music, and more! 

• Spouses now have a unique outdoor area and behavior on the farm. 

• You can now choose from 5 different farm maps at character creation. Each map is focused on a different skill area. 

• Standard Farm - The original Stardew Valley farm. 

• Riverland Farm - Lots of water, good for fishing. 

• Forest Farm - Foraging opportunities and a unique weed that always drops mixed seeds. 

• Hill-top Farm - Has a small mineral deposit from which ores spawn, including a unique geode-bearing ore. 

• Wilderness Farm - Monsters spawn at night.

• "Shed" building... An empty room that can be decorated, filled with kegs, etc. 

• "Mill" building... Can be used to turn wheat into flour and beets into sugar overnight. 

• A new quest that can be started after the Community Center or JojaMart quest arc is complete. The new quest results in a new "magical construction" feature available from the Wizard's Tower. The new quest is triggered when you enter the Railroad area. 

• Added several new locations that are related to the above quest. "Junimo Hut" building (Magical Construction). Junimos will harvest crops within a certain distance of the hut, instantly transporting the harvest back to the hut for you to gather at your convenience. 

• "Earth Obelisk" building (Magical Construction). A permanent warp totem to the mountains. 

• "Water Obelisk" building (Magical Construction). A permanent warp totem to the beach. 

• "Gold Clock" building (Magical Construction). Prevents weeds from spawning and fences from decaying on your farm. 

• You can now move your buildings via Robin's construction menu. 

• New house upgrade from Robin that adds a cellar to your house and teaches you the "cask" crafting recipe. In the cellar, you can use Casks to age cheese and alcohol, increasing their quality. 

• "Iridium-star" level quality is now attainable for goods, fruit, and forage items (if you have the botanist perk). Iridium-star level items have twice the value of normal items.
NPC's now appreciate quality level in gifts, but it only has an effect on gifts they "like" or "love". 

• Added Coffee, a spring/summer crop, and Coffee Bean. The bean acts as the produce and the seed, similar to sunflowers. 

• 5 Coffee beans can be added to a Keg to make coffee. 

• Honey can be placed in a keg to make mead. 

• Void eggs can be placed in mayonnaise machines to make void mayonnaise. 

• 2 new fish, "Void Salmon" and "Slimejack" 

• You can now choose to color your chests with one of 20 color options. 

• Evil Shrines, where you can make offerings in exchange for dark magic. 

• Divorce. You can file from a little book in mayor's house. 

• You can now wallpaper the little hallways in your upgraded house. 

• When you beat Journey Of The Prairie King, you can now start over in a harder mode, keeping your upgrades and coins. 

• 2 new "Lost Books" 

• Krobus now sells a "Return Scepter"... a tool which acts as a permanent warp totem to the farm. 

• Giving someone a gift on their birthday will never make your spouse jealous. 

• Pierre now sells a "Catalogue" furniture item that can be used for unlimited free access to all wallpapers and floors. 

• Robin now sells a "Furniture Catalogue" furniture item that can be used for unlimited free access to nearly all furnitures. 

• If you’ve found the Galaxy Sword, you can now buy another from Marlon.

• You can also buy the Galaxy Dagger and Galaxy Hammer. 

• Slime balls have a chance to drop petrified slime 

• Added a graphics option to display “sharper” stack number digits. 

• You can once again plant fruit trees around the edge of the Greenhouse interior.

Balance changes:

• All animal products are increased in value by 25% 

• The Rancher profession now increases the value of animal products by 20%, up from 10% 

• The Artisan profession now increases the value of Artisan goods by 40%, down from 50% 

• The Blacksmith profession now increases the value of metal bars by 50%, up from 25% 

• The value of Blueberry is now 50g, down from 80g 

• The value of Starfruit is now 750g, down from 800g 

• The value of Cranberry is now 75g, down from 130g 

• The value of Ancient Fruit is now 550g, down from 750g
Cranberry Seeds now sell for 60g, down from 120g (The price to buy them from the store is the same) 

• Fences take twice as long to decay

Bug Fixes

• Wild plums are now labeled as fruit. 

• Grandpa's Shrine should now always properly give the reward for reaching 4 candles. 

• Fixed issue where gathering an item with the "botanist" profession would fail if the inventory was full, even though the gold-level item was present in the inventory. 

• Slime charmer ring should now protect against giant slimes 

• You can no longer tap a stump 

• Fixed Joja Warehouse graphic issue in winter 

• "Check action"-mapped keys should now work to attach bait to a rod. 

• Rain ambient sound should no longer play in Sandy's Oasis under any conditions. 

• Your baby should now be properly born, even if you pass out in the mines on the eve of the birth. 

• Moonlight Jellies engagement crash 

• Galaxy sword should now be truly unloseable 

• You can no longer lose hay to a hopper because you have no silo. 

• You can no longer plant fruit trees off the farm. 

• “Attack” foods now properly give an attack buff. 

• Clay can no longer always be found one tile above a previously discovered clay spot. 

• Blue Jazz flowers in the refrigerator are now properly consumed in cooking recipes. 

• Fruit that drops when you chop a tree now properly stacks with fruit that drops when you shake a tree 

• Worm bins no longer continue to produce worms every 10 minutes after midnight 

• Jack-o-lanterns properly glow 

• Torches and other light sources held by player are now properly lit after saving/reloading 

• You will now see the final Joja cutscene if you switched to Joja after starting with the community center. 

• When retrieving the cave carrot for Marnie, she will only take one from you. 

• Fixed strange behaviors when picking up certain items with a full inventory. 

• When a bomb is placed and then the player leaves the area, the resulting debris will no longer erroneously appear in the new area. 

• Watering a trough in a slime hutch will now have no effect on the troughs in other slime hutches. 

• Using the rain totem and then quickly entering your house no longer causes you to become stuck in the wall. 

• The stone floor now look correct in any configuration. 

• Numerous minor bug fixes. 

• Typo fixes

Note:
The new balancing changes correct the values of a few outlier crops that were far more valuable than all others by a huge margin. I don't want Stardew Valley to make players feel "forced" into one particular way of making money. I think it's a lot more fun to feel like there are many different options for success. However, I do understand that growing blueberries and making ancient fruit wine is part of the Stardew culture at this point, so I've made sure that they are still very lucrative options. But these changes should help players feel like they have a few more options.

Update (05 August 2016)
• updated the Linux version of Stardew Valley with better support for 32-bit systems.

Update (03 August 2016)
• added the Mac & Linux versions of Stardew Valley.

Patch 1.07 Hotfix (08 April 2016)
• quick fix for Harvey's bugged 4-heart event.

Patch 1.07 (07 April 2016)
• Spouses now say unique dialogues during festivals (most of the time), rather than the generic handful of dialogues 

• Spouse stands next to you at the Dance of the Moonlight Jellies 

• In-law dialogue... when you marry someone, their parents/relatives dialogues will change slightly to account for the change 

• Sam, Sebastian, and Abigail now go to the saloon on fridays after you marry them. 

• Spouses won't leave on rainy days, unless they have to go to work. 

• Fruit trees produce higher quality fruit as they age. (once per year, up to gold star) 

• Fruit tree harvesting now involves shaking the tree to drop the fruit 

• Lightning strikes now have a unique effect on fruit trees 

• Lightning is more likely to strike trees and crops, but lightning rods now have a very good chance of intercepting lightning strikes (if they aren't already processing a lightning bolt) 

• Charcoal Kiln now requires 10 wood to produce 1 coal, down from 20 

• Maxed-out friendship levels will no longer decay 

• Added another digit to the shipping menu money counters. 

• Dying in mines is less harsh: money lost caps at 5000g, rate of item loss reduced, can't lose rings or the Galaxy Sword

• Your assigned movement keys are now used within Journey Of The Prairie King 

• You can now retrieve powerups and coins that drop on the edge of the map in Journey Of The Prairie King 

• The last two hearts are now greyed-out for marriage candidates until you give them the bouquet 

• Willy now likes most fish dishes 

• Adventurer's Guild now sells monster slayer rewards after you've unlocked them (you still get the free reward) 

• Hardware mouse cursor option

Bug Fixes:

• Tools left in chests within farm buildings won't count as "missing" 

• Poppy properly consumed in poppyseed muffin recipe 

• Can no longer incorrectly "consume" trap bobbers (click to make them disappear with strange sound) 

• Agriculturist profession no longer causes an extra 25% growth rate when speed-gro isn't present. Speed increase effects should now properly apply to very slow-growing crops. 

• Fixed sunflower seed price at JojaMart 

• Chests should no longer appear on top of you in bed after upgrading your house. 

• Item placement with the gamepad improved, and there is now an option to show an item placement indicator 

• Snow yams shouldn't appear in the desert anymore 

• Sea Cucumber should properly appear in the fishing tab of the Shipping menu 

• Farm animals should no longer get stuck on fences placed directly to the right of the barn door. 

• Various minor bug fixes. 

• Minor changes/fixes to dialogue

Patch 1.06 (21 March 2016)
• Added unique dialogues for all spouses. 

• Spouses now leave the house on mondays. 

• Value of most animal products increased. 

• Holly is now poisonous. 

• Missing events problem shouldn't happen anymore. 

• Fixed weird rectangle lighting problem. 

• Flooring can now be removed by bombs. 

• You can press a "menu" button (Esc. or 'E' by default) to close out of yes/no dialogues 

• If no other function is mapped to it, the 'Y' key will choose "yes" in a yes/no dialogue 

• You can use the trigger buttons on a gamepad to navigate through the Community Center menu. 

• Fixed disappearing item problem. (items can still be destroyed by farm debris) 

• Kegs now require oak resin to craft. 

• Bee houses now require maple syrup to craft. 

• Tortilla price changed from 75g to 50g. 

• Nautilus shell (artifact) renamed to Nautilus fossil.

• Minor fixes. 

• More secrets.

Patch 1.05 (10 March 2016)
• Restored a "Lost" Shane event. 

• Changed earthquake to Summer 3rd... to make it clear that it's the season change that kills crops. 

• Increased opportunities for iridium. The chance to find iridium in the skull caves increases significantly every ten levels.

• Added a zoom in/out feature to the options tab. 

• Added volume sliders for ambient sounds and footstep sounds. 

• Added snow transparency slider. 

• Added option to turn off flash effects. 

• Added lighting quality option. 

• Leah's schedule has been fixed. 

• Spouses who have jobs won't get stuck in the bus area anymore. 

• Upgrading a house with crafted flooring should no longer cause a mess. 

• Added quest (Rat Problem) to make it clearer that you have to investigate the Community Center. 

• Restored more advanced NPC end-point behavior. 

• "Secret" NPC's should no longer show up on calendar until you meet them. 

• Escargot, chowder, etc. should now properly give fishing buff. 

• You now truly cannot pass the bouncer.

• You can no longer get stuck trying to board the bus.

• Fixed issue with invisible trees preventing interaction with tiles. 

• Dead flowers no longer affect honey. 

• You can now dance with your spouse at the Flower Dance. 

• Fixed issue where inactive window was still responding to input. 

• Fixed fertilizer prices in Pierre's shop. 

• Fixed Fector's Challenge

• You can now press the toolbar shortcut keys (1,2,3, etc. by default) to change the active slot while the inventory menu is up. 

• Iron ore nodes can no longer be removed, only destroyed. 

• Dog should no longer sit on chests... 

• Spouses less likely to run away into the dark abyss. 

• Naming your child after an NPC should no longer cause issues. 

• Fixed issue where recipes would sometimes consume more ingredients than they should. 

• Fixed crashes in certain cutscenes, when certain dialogue options were chosen. 

• Many small bug and typo fixes.

• Grandpa's had a change of heart... he feels he's been a little too harsh with his judgements. He no longer mentions "great honors", and his dialogue is a lot softer. If he's already visited you, check his shrine for a new opportunity...

Patch 1.04 (4 March 2016)Gameplay Additions/Changes

• Added a randomize character button to the character creation screen. 

• Robin now sells crafting recipes for "Wood Floor", "Stone Floor", and "Stepping Stone Path". 

• Added a secret new way to modify a rare item. 

• Increased grass growth rate. 

• Increased forage spawn possibilities, and made it much less likely for forage to spawn behind trees. 

• Reduced value of honey from 200g to 100g. 

• Raised clint's ore prices. 

• Inventory menus now indicate which slot is the "active slot". 

• Made the meteor look snazzier.

Bug Fixes

• Fixed problem with swinging sword while riding horse. 

• Fixed strange lighting behavior when holding torches. 

• Fixed problem where stone fence was spawning debris. 

• Spouse should no longer get stuck on their way to town. 

• Wild seeds now produce the proper produce when in the greenhouse. 

• Secret Gift exchange should now work properly. 

• All scarecrows now give reports on their crow-scaring activity. 

• Bouncer is now truly impassable. 

• Trees no longer grow in front of warp statues.

• Willy's shop no longer counts as water. 

• The meteor should no longer appear in pond or buildings. 

• If an object is ever directly underneath you, preventing you from moving, right click to remove it. 

• Mariner and Luremaster professions should now work properly 

• Tappers are now properly destroyed by bombs. 

• Fixed bathing hairstyle inconsistency. 

• Fixed various item duplication and stacking issues. 

• Poppyseed Muffin now actually looks like a muffin. 

• Quest items should no longer disappear when you die. 

• You can no longer give quest items to the wrong person. 

• The skull cave quest can no longer be completed before receiving the actual journal entry.

Patch 1.03 (29 February 2016)Gameplay Additions/Changes:

• The cooking menu now looks for items in your refrigerator as well as your inventory.

• Scarecrow range reduce to 8 tiles radius.

• Run speed increase a very small amount.

• The price of mayonnaise and other artisan animal products now increased by the rancher profession.

• Once you befriend someone to 2 hearts, their room is permanently unlocked, even if you go below 2 hearts again.

Bug Fixes

• Diagonal speed now proper.

• Fixed duplicate item issue in the mines.

• Ladders should no longer spawn underneath the player, locking them in place.

• Fixed problems with the Community Center menu. You can now throw items down and delete them ('delete' key) in the Community Center menu.

• Fixed item quality exploit.

• You can now throw items down while in the crafting menu.

• If you destroy the stable, you can now rebuild it.

• Spa won't recharge you while the game is paused.

• Fixed problems with the Stardew Valley Fair fishing game.

• Various stability fixes.

• Scrolling through Community Center tabs fixed.

Patch 1.02 (29 February 2016)
• If you never received your pet, you will now have another opportunity.

• When you go to sleep, the game now checks if any of your essential tools are missing. If so, they will appear next to your bed in the morning.

• The game now properly saves on level-up nights.

• Eating skill food and then going to bed on a level-up night works properly now.

• Fixed problem where completing the Crafts Room while standing in certain locations causes your character to get stuck.

• Player character should now walk correctly while in a cutscene after drinking coffee.

• Removed an item duplication exploit.

• Forage items should no longer spawn in the woods above the beach.

• Fixed Crab Pot problem (again)

• Fixed exploding armchair bug.

• Relaxing in the spa with your menu up no longer restores energy.

• Removed Leah's doppelganger.

• Debris should no longer spawn in the pathway between farm & forest.

• Fixed disappearing tapper problem.

• Fixed a few minor graphics problems & dialogue typos.

• Other minor issues (spoilers)

• Tools being upgraded no longer erroneously considered "missing"

• Clay duplication bug fixed

• Pet cutscene won't refer to the "cat" as a "dog" anymore.

• Leah's 10-heart event fixed

• Pepper Popper recipe now requires cheese.

Patch 1.01 (29 February 2016)
• Fixed random crash when going to sleep after getting your pet

• Sound effect volume now properly applied on load

• 'Error item' should no longer appear for sale in the Saloon

• 'Z' key is now bind-able

• No longer possible to exit the Community Center menus while having an item selected by the cursor (which used to delete that item).

• Finding your first artifact from a geode no longer destroys remaining held geodes.

• Mature wild crops no longer disappear on day of load.

• Crab pots can now be placed and removed without issue.

• Fixed crash when inspecting chests in the mines.

• You can no longer place chests in the mines

• Tree seeds no longer incorrectly show a "Wrong Season" message

• Fixed some map issues`,storeUrl:`https://www.gog.com/en/game/stardew_valley`,assets:{icon:{localPath:`mock-media/gog/1453375253/images/icon.png`,remoteUrl:`https://images.gog-statics.com/f2d5f144c555aeccb731d646954ece0022f81b3024fa69d83ae74b0acae0bf05.png`},sidebar_icon:{localPath:`mock-media/gog/1453375253/images/sidebar_icon.png`,remoteUrl:`https://images-2.gog-statics.com/f2d5f144c555aeccb731d646954ece0022f81b3024fa69d83ae74b0acae0bf05_sbicon.png`},sidebar_icon_2x:{localPath:`mock-media/gog/1453375253/images/sidebar_icon_2x.png`,remoteUrl:`https://images-3.gog-statics.com/f2d5f144c555aeccb731d646954ece0022f81b3024fa69d83ae74b0acae0bf05_sbicon_2x.png`},notification_av:{localPath:`mock-media/gog/1453375253/images/notification_av.png`,remoteUrl:`https://images-1.gog-statics.com/f2d5f144c555aeccb731d646954ece0022f81b3024fa69d83ae74b0acae0bf05_menu_notification_av.png`},notification_av_2x:{localPath:`mock-media/gog/1453375253/images/notification_av_2x.png`,remoteUrl:`https://images-1.gog-statics.com/f2d5f144c555aeccb731d646954ece0022f81b3024fa69d83ae74b0acae0bf05_menu_notification_av2.png`},logo:{localPath:`mock-media/gog/1453375253/images/logo.png`,remoteUrl:`https://images.gog-statics.com/f21e5e63791499f90d1f1ef2feee52da2313cff275645db0371c27150bae0c93.png`},glx_logo:{localPath:`mock-media/gog/1453375253/images/glx_logo.jpg`,remoteUrl:`https://images-1.gog-statics.com/27d65260098fedca970a717b09a3e2513d8c2a84d02a81ac508b768c011cb46b_glx_logo.jpg`},glx_logo_2x:{localPath:`mock-media/gog/1453375253/images/glx_logo_2x.jpg`,remoteUrl:`https://images-1.gog-statics.com/27d65260098fedca970a717b09a3e2513d8c2a84d02a81ac508b768c011cb46b_glx_logo_2x.jpg`},box_art:{localPath:`mock-media/gog/1453375253/images/box_art.jpg`,remoteUrl:`https://images.gog-statics.com/882582078ddac553dd0a63c4a1f9cbe1a20774692cffce786cf9bc89338be930.jpg`},product_card:{localPath:`mock-media/gog/1453375253/images/product_card.png`,remoteUrl:`https://images.gog-statics.com/27d65260098fedca970a717b09a3e2513d8c2a84d02a81ac508b768c011cb46b_product_630_2x.png`},background:{localPath:`mock-media/gog/1453375253/images/background.jpg`,remoteUrl:`https://images.gog-statics.com/12871df007610d0c3df17d6b986292382fcf9eabd28708bcbd6cc66f98c484ef.jpg`},galaxy_background:{localPath:`mock-media/gog/1453375253/images/galaxy_background.jpg`,remoteUrl:`https://images.gog-statics.com/723acbdd8ca04d3969b26aac949cbd1ea2fbc2ffc22ac516af4410e1cde19dc1.jpg`}},screenshots:[{index:1,localPath:`mock-media/gog/1453375253/screenshots/01.jpg`,remoteUrl:`https://images.gog-statics.com/3f56b69c38b21a44c8e1b526dd8835a1e391caf121339dcaf7ed0cb5b173e24a_1600.jpg`},{index:2,localPath:`mock-media/gog/1453375253/screenshots/02.jpg`,remoteUrl:`https://images.gog-statics.com/c2b5fafe3295f9c8a34f1df45446236fbeeaea2336846629cd8e194d4b69691a_1600.jpg`},{index:3,localPath:`mock-media/gog/1453375253/screenshots/03.jpg`,remoteUrl:`https://images.gog-statics.com/c5bb7b9124161f779f391fac8df4998c5256b3abc650a46985686a0b7cb83930_1600.jpg`},{index:4,localPath:`mock-media/gog/1453375253/screenshots/04.jpg`,remoteUrl:`https://images.gog-statics.com/c8cd09b1612be6eb2e25d3b885a2c37f59828f459210d45191fa1584856f408b_1600.jpg`},{index:5,localPath:`mock-media/gog/1453375253/screenshots/05.jpg`,remoteUrl:`https://images.gog-statics.com/d10b987d021738258192a1729e3497f3e2ff17af22d21d3f7a419b7226e4d22e_1600.jpg`},{index:6,localPath:`mock-media/gog/1453375253/screenshots/06.jpg`,remoteUrl:`https://images.gog-statics.com/890f7c33be76482c07e1c94064a6bfd416ae9e1e67dbb039e41e86dba517fe07_1600.jpg`},{index:7,localPath:`mock-media/gog/1453375253/screenshots/07.jpg`,remoteUrl:`https://images.gog-statics.com/ea0be7717a90ec48df9647ebc76e6604410262ad830a78f903faf90f5cd2a098_1600.jpg`},{index:8,localPath:`mock-media/gog/1453375253/screenshots/08.jpg`,remoteUrl:`https://images.gog-statics.com/e0cfab871efca25b0f937de21ee57915d74c21b31ff79ba6e1265b5c7af6cb54_1600.jpg`},{index:9,localPath:`mock-media/gog/1453375253/screenshots/09.jpg`,remoteUrl:`https://images.gog-statics.com/c5ea908b0eda37cf1339c9a0b2b8f9a13915d49bcc6910f3b23159218bf03c68_1600.jpg`},{index:10,localPath:`mock-media/gog/1453375253/screenshots/10.jpg`,remoteUrl:`https://images.gog-statics.com/981b99dd119b42d24e190f66dfb27f367c1c1a4149d6afdc2752037d998ccdc5_1600.jpg`},{index:11,localPath:`mock-media/gog/1453375253/screenshots/11.jpg`,remoteUrl:`https://images.gog-statics.com/02fde1ee12036cfd6f1aabf681efc8086187113635b00ee95359cb2e57173e29_1600.jpg`},{index:12,localPath:`mock-media/gog/1453375253/screenshots/12.jpg`,remoteUrl:`https://images.gog-statics.com/43aab88249fde5b1894ed72e528a14032602f348046ca88d828a4f3bb1423085_1600.jpg`},{index:13,localPath:`mock-media/gog/1453375253/screenshots/13.jpg`,remoteUrl:`https://images.gog-statics.com/b60e930d668bd4ef9926a8aa79fb2b1ab1619681da6e573ccb1631aa6d8c0f12_1600.jpg`}],videos:[{index:1,provider:`youtube`,videoId:`UqC_MELvUXQ`,watchUrl:`https://www.youtube.com/watch?v=UqC_MELvUXQ`,embedUrl:`https://www.youtube.com/embed/UqC_MELvUXQ?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1453375253/videos/thumb_01.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/UqC_MELvUXQ/hqdefault.jpg`},{index:2,provider:`youtube`,videoId:`HZ-st7cCrQA`,watchUrl:`https://www.youtube.com/watch?v=HZ-st7cCrQA`,embedUrl:`https://www.youtube.com/embed/HZ-st7cCrQA?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1453375253/videos/thumb_02.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/HZ-st7cCrQA/hqdefault.jpg`}],ambientVideo:{localPath:`mock-media/gog/1453375253/videos/ambient_30s.mp4`,youtubeId:`UqC_MELvUXQ`,embedUrl:`https://www.youtube.com/embed/UqC_MELvUXQ?rel=0&modestbranding=1`,hasLocalFile:!0,clipSeconds:30}},{id:`gog-1207666283`,gogId:`1207666283`,slug:`star_wars_knights_of_the_old_republic`,title:`STAR WARS™: Knights of the Old Republic`,releaseDate:`2014-10-28T08:00:00+0100`,developers:[`Lucasfilm`],publishers:[`Disney`],descriptionLead:`Choose Your Path!

Four thousand years before the rise of the Galactic Empire, the Republic verges on collapse. Darth Malak , last surviving apprentice of the Dark Lord Revan, has unleashed an invincible Sith armada upon an unsuspecting galaxy.

Crushing all resistance, Malak’s war of conquest has left the Jedi Order scattered and vulnerable as countless Knights fall in battle, and many more swear allegiance to the new Sith Master. In the skies above the Outer Rim world of Taris, a Jedi battle fleet engages the forces of Darth Malak in a desperate effort to halt the Sith's galactic domination.

Hundreds of Jedi Knights have already fallen in battle against the ruthless Sith. You are the last hope of the Jedi Order. Can you master the awesome power of the Force™ on your quest to save the Republic? Or will you fall to the lure of the dark side? Hero or villain, savior or conqueror... you alone will determine the destiny of the entire galaxy!

• Learn to use the Force with over 40 different powers and build your own lightsaber.
• Adventure through some of the most popular STAR WARS™ locations, including Tatooine and the Wookiee homeworld Kashyyyk.
• Travel to eight enormous worlds in your own starship, the Ebon Hawk.
• Choose your party from nine customisable characters, including Twi'leks, Droids™ and Wookiees.`,descriptionFull:`Choose Your Path!

Four thousand years before the rise of the Galactic Empire, the Republic verges on collapse. Darth Malak , last surviving apprentice of the Dark Lord Revan, has unleashed an invincible Sith armada upon an unsuspecting galaxy.

Crushing all resistance, Malak’s war of conquest has left the Jedi Order scattered and vulnerable as countless Knights fall in battle, and many more swear allegiance to the new Sith Master. In the skies above the Outer Rim world of Taris, a Jedi battle fleet engages the forces of Darth Malak in a desperate effort to halt the Sith's galactic domination.

Hundreds of Jedi Knights have already fallen in battle against the ruthless Sith. You are the last hope of the Jedi Order. Can you master the awesome power of the Force™ on your quest to save the Republic? Or will you fall to the lure of the dark side? Hero or villain, savior or conqueror... you alone will determine the destiny of the entire galaxy!

• Learn to use the Force with over 40 different powers and build your own lightsaber.
• Adventure through some of the most popular STAR WARS™ locations, including Tatooine and the Wookiee homeworld Kashyyyk.
• Travel to eight enormous worlds in your own starship, the Ebon Hawk.
• Choose your party from nine customisable characters, including Twi'leks, Droids™ and Wookiees.

• Learn to use the Force with over 40 different powers and build your own lightsaber.
• 
Adventure through some of the most popular STAR WARS™ locations, including Tatooine and the Wookiee homeworld Kashyyyk.
• 
Travel to eight enormous worlds in your own starship, the Ebon Hawk.
• 
Choose your party from nine customisable characters, including Twi'leks, Droids™ and Wookiees.`,whatsCool:`Learn to use the Force with over 40 different powers and build your own lightsaber.

Adventure through some of the most popular STAR WARS™ locations, including Tatooine and the Wookiee homeworld Kashyyyk.

Travel to eight enormous worlds in your own starship, the Ebon Hawk.

Choose your party from nine customisable characters, including Twi'leks, Droids™ and Wookiees.`,copyrights:`LucasArts, the LucasArts logo, STAR WARS and related properties are trademarks in the United States and/or in other countries of Lucasfilm Ltd. and/or its affiliates. © Lucasfilm Ltd. All rights reserved. Used under Authorization.`,sizeMb:2479,tags:[`Role-playing`,`Adventure`,`Sci-fi`],features:[`Cloud saves`,`Single-player`],properties:[`Adventure`,`Fantasy`,`Story Rich`,`Atmospheric`,`Role-playing`,`Exploration`,`Sci-fi`,`Classic`,`Female Protagonist`,`Science`,`Choices Matter`,`Great Soundtrack`,`Third Person`,`Open World`,`Space`,`LGBTQ+`],supportedOs:[`windows`],localizations:[{code:`en`,name:`English`,audio:!0,text:!0},{code:`fr`,name:`French`,audio:!0,text:!0},{code:`de`,name:`German`,audio:!0,text:!0},{code:`it`,name:`Italian`,audio:!1,text:!0},{code:`es`,name:`Spanish`,audio:!1,text:!0}],ageRatings:[{system:`PEGI`,rating:`PEGI 12`,age:12,descriptors:[`Violence`]},{system:`ESRB`,rating:`Teen`,age:13,descriptors:[`Violence`]},{system:`USK`,rating:`Approved for children aged 12 and above`,age:12,descriptors:[]},{system:`BR`,rating:`BR 14`,age:14,descriptors:[]}],dlcs:[],bonuses:[{id:36763,name:`manual`,type:`manuals`}],installers:[{id:`installer_windows_de`,name:`STAR WARS™: Knights of the Old Republic`,os:`windows`,language:`de`,version:`1.03`,totalSizeBytes:0x9c700000,files:[{id:`de1installer0`,sizeBytes:2097152},{id:`de1installer1`,sizeBytes:0x9c500000}]},{id:`installer_windows_en`,name:`STAR WARS™: Knights of the Old Republic`,os:`windows`,language:`en`,version:`1.03`,totalSizeBytes:0x9af00000,files:[{id:`en1installer0`,sizeBytes:2097152},{id:`en1installer1`,sizeBytes:0x9ad00000}]},{id:`installer_windows_es`,name:`STAR WARS™: Knights of the Old Republic`,os:`windows`,language:`es`,version:`1.03`,totalSizeBytes:0x9ad00000,files:[{id:`es1installer0`,sizeBytes:2097152},{id:`es1installer1`,sizeBytes:0x9ab00000}]},{id:`installer_windows_fr`,name:`STAR WARS™: Knights of the Old Republic`,os:`windows`,language:`fr`,version:`1.03`,totalSizeBytes:0x9b800000,files:[{id:`fr1installer0`,sizeBytes:2097152},{id:`fr1installer1`,sizeBytes:0x9b600000}]},{id:`installer_windows_it`,name:`STAR WARS™: Knights of the Old Republic`,os:`windows`,language:`it`,version:`1.03`,totalSizeBytes:0x9aa00000,files:[{id:`it1installer0`,sizeBytes:2097152},{id:`it1installer1`,sizeBytes:0x9a800000}]}],changelog:`Internal Update (29 May 2019)
• [WIN] removed legacy ATI fixes that could cause conflicts with modern GPU cards;`,storeUrl:`https://www.gog.com/en/game/star_wars_knights_of_the_old_republic`,assets:{icon:{localPath:`mock-media/gog/1207666283/images/icon.png`,remoteUrl:`https://images.gog-statics.com/a9d1e27c5fc554f76c46a156927f6459dacf52f7f2bbff3a3cd34ab9f53e3c5f.png`},sidebar_icon:{localPath:`mock-media/gog/1207666283/images/sidebar_icon.png`,remoteUrl:`https://images-3.gog-statics.com/a9d1e27c5fc554f76c46a156927f6459dacf52f7f2bbff3a3cd34ab9f53e3c5f_sbicon.png`},sidebar_icon_2x:{localPath:`mock-media/gog/1207666283/images/sidebar_icon_2x.png`,remoteUrl:`https://images-1.gog-statics.com/a9d1e27c5fc554f76c46a156927f6459dacf52f7f2bbff3a3cd34ab9f53e3c5f_sbicon_2x.png`},notification_av:{localPath:`mock-media/gog/1207666283/images/notification_av.png`,remoteUrl:`https://images-4.gog-statics.com/a9d1e27c5fc554f76c46a156927f6459dacf52f7f2bbff3a3cd34ab9f53e3c5f_menu_notification_av.png`},notification_av_2x:{localPath:`mock-media/gog/1207666283/images/notification_av_2x.png`,remoteUrl:`https://images-4.gog-statics.com/a9d1e27c5fc554f76c46a156927f6459dacf52f7f2bbff3a3cd34ab9f53e3c5f_menu_notification_av2.png`},logo:{localPath:`mock-media/gog/1207666283/images/logo.png`,remoteUrl:`https://images.gog-statics.com/04199f1aa0800ffd184c9499dca22c31b3171f1ab428aa6645fbe9bf90226316.png`},glx_logo:{localPath:`mock-media/gog/1207666283/images/glx_logo.jpg`,remoteUrl:`https://images-3.gog-statics.com/61a5a59b9feb118d2e2b018de69976e6c0e3c10c5fa7c31a7f922c730b89d5a6_glx_logo.jpg`},glx_logo_2x:{localPath:`mock-media/gog/1207666283/images/glx_logo_2x.jpg`,remoteUrl:`https://images-3.gog-statics.com/61a5a59b9feb118d2e2b018de69976e6c0e3c10c5fa7c31a7f922c730b89d5a6_glx_logo_2x.jpg`},box_art:{localPath:`mock-media/gog/1207666283/images/box_art.jpg`,remoteUrl:`https://images.gog-statics.com/8554cbd9c3a114d123a7cfdbc7957253b8313950390d1dccb2e9acc2560e1f83.jpg`},product_card:{localPath:`mock-media/gog/1207666283/images/product_card.png`,remoteUrl:`https://images.gog-statics.com/61a5a59b9feb118d2e2b018de69976e6c0e3c10c5fa7c31a7f922c730b89d5a6_product_630_2x.png`},background:{localPath:`mock-media/gog/1207666283/images/background.jpg`,remoteUrl:`https://images.gog-statics.com/63481cf5d25ccdfa1dfa4e8734521f599e08555e9719f5cdee9cc1ca1e538b20.jpg`},galaxy_background:{localPath:`mock-media/gog/1207666283/images/galaxy_background.jpg`,remoteUrl:`https://images.gog-statics.com/c7ac601683c4f6224afcac953db69f6fcb01245d22ac80873beb9c917727160f.jpg`}},screenshots:[{index:1,localPath:`mock-media/gog/1207666283/screenshots/01.jpg`,remoteUrl:`https://images.gog-statics.com/9e026d6f35cfa176c015b1eab2199dc2d1a60fe23b7e5339292f8588d6b96b0a_1600.jpg`},{index:2,localPath:`mock-media/gog/1207666283/screenshots/02.jpg`,remoteUrl:`https://images.gog-statics.com/6b830d91bacbc2a9be323a88ea8886a090ef966674a73d9c279eae3c52a4826b_1600.jpg`},{index:3,localPath:`mock-media/gog/1207666283/screenshots/03.jpg`,remoteUrl:`https://images.gog-statics.com/a7737b4de6a802e48a069a73e05811becb1b8d42a93aba6922b9db9b7fc86f05_1600.jpg`},{index:4,localPath:`mock-media/gog/1207666283/screenshots/04.jpg`,remoteUrl:`https://images.gog-statics.com/dae210500f55bba191d6bf019e205deccf1e4996591b7880fbfb88232a35245a_1600.jpg`},{index:5,localPath:`mock-media/gog/1207666283/screenshots/05.jpg`,remoteUrl:`https://images.gog-statics.com/33547a664eb880fd6722afaedd498e1706afb279d961ed4e161ea55f69fb2405_1600.jpg`},{index:6,localPath:`mock-media/gog/1207666283/screenshots/06.jpg`,remoteUrl:`https://images.gog-statics.com/b2b920200836ae4de2deaaeda43cbf0852389e2806df866ad7758c3844f757d9_1600.jpg`},{index:7,localPath:`mock-media/gog/1207666283/screenshots/07.jpg`,remoteUrl:`https://images.gog-statics.com/3fea4d350419a72ba0ec3907824bf43af4641153b7398d37d5aa67d5ff3982dc_1600.jpg`},{index:8,localPath:`mock-media/gog/1207666283/screenshots/08.jpg`,remoteUrl:`https://images.gog-statics.com/317012401b8be8c76c0fe0dba0a93a4c75287941cbefce6791ffa2b44f7b3b13_1600.jpg`},{index:9,localPath:`mock-media/gog/1207666283/screenshots/09.jpg`,remoteUrl:`https://images.gog-statics.com/9a6961f80ae09008c02fb0c8413d9dc621b6546a6f2e2d3ab3ceccfae3fcf081_1600.jpg`},{index:10,localPath:`mock-media/gog/1207666283/screenshots/10.jpg`,remoteUrl:`https://images.gog-statics.com/c3cbd9360fefcc1a8fec522ebaf814243c0afe769f29ba49c7eebfd0ec7006bf_1600.jpg`},{index:11,localPath:`mock-media/gog/1207666283/screenshots/11.jpg`,remoteUrl:`https://images.gog-statics.com/40704ad90f332ed4023cc751aba5249631eb00ff0b22b66388fab66fc527c1ad_1600.jpg`}],videos:[{index:1,provider:`youtube`,videoId:`I-pfnPQAUgs`,watchUrl:`https://www.youtube.com/watch?v=I-pfnPQAUgs`,embedUrl:`https://www.youtube.com/embed/I-pfnPQAUgs?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1207666283/videos/thumb_01.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/I-pfnPQAUgs/hqdefault.jpg`}],ambientVideo:{localPath:`mock-media/gog/1207666283/videos/ambient_30s.mp4`,youtubeId:`I-pfnPQAUgs`,embedUrl:`https://www.youtube.com/embed/I-pfnPQAUgs?rel=0&modestbranding=1`,hasLocalFile:!0,clipSeconds:30}},{id:`gog-1207658959`,gogId:`1207658959`,slug:`dungeon_keeper_2`,title:`Dungeon Keeper™ 2`,releaseDate:`2011-08-25T06:00:00+0200`,developers:[`Bullfrog Productions`],publishers:[`Electronic Arts`],descriptionLead:`It feels good to be bad, but it feels even better to be the embodiment of evil! Discover your evil side as you build your own underground kingdom. Carve out a living, breathing world and attract a host of devilish creatures to swell the ranks of your dark hoards. Form an alliance with the Horned Reaper and expand your empire in your quest to reach the daylight and invade the realms above.

Dungeon Keeper 2 is everything its predecessor was, only better and badder! It is probably one of the most addictive and fun games ever created; with tons of dark humor, smooth gameplay, and high replayability value. In addition to that there is a well designed multiplayer mode and a pet-dungeon module that tests your ability to build the ultimate underground labyrinth filled with traps, monsters, and other hellish devices. If you liked Dungeon Keeper you will love this ultimate installment of the Bullfrog series.`,descriptionFull:`It feels good to be bad, but it feels even better to be the embodiment of evil! Discover your evil side as you build your own underground kingdom. Carve out a living, breathing world and attract a host of devilish creatures to swell the ranks of your dark hoards. Form an alliance with the Horned Reaper and expand your empire in your quest to reach the daylight and invade the realms above.

Dungeon Keeper 2 is everything its predecessor was, only better and badder! It is probably one of the most addictive and fun games ever created; with tons of dark humor, smooth gameplay, and high replayability value. In addition to that there is a well designed multiplayer mode and a pet-dungeon module that tests your ability to build the ultimate underground labyrinth filled with traps, monsters, and other hellish devices. If you liked Dungeon Keeper you will love this ultimate installment of the Bullfrog series.`,whatsCool:``,copyrights:`© 1999 Electronic Arts Inc.`,sizeMb:451,tags:[`Strategy`,`Action`,`Fantasy`],features:[`Cloud saves`,`Multi-player`,`Single-player`],properties:[`Action`,`Fantasy`,`Strategy`,`Classic`,`Dark`,`Management`,`Resource Management`,`Isometric`,`City builder`,`Good Old Game`,`Underground`],supportedOs:[`windows`],localizations:[{code:`da`,name:`Danish`,audio:!0,text:!0},{code:`nl`,name:`Dutch`,audio:!0,text:!0},{code:`en`,name:`English`,audio:!0,text:!0},{code:`fr`,name:`French`,audio:!0,text:!0},{code:`de`,name:`German`,audio:!0,text:!0},{code:`it`,name:`Italian`,audio:!0,text:!0},{code:`pl`,name:`Polish`,audio:!0,text:!0},{code:`es`,name:`Spanish`,audio:!0,text:!0},{code:`sv`,name:`Swedish`,audio:!0,text:!0}],ageRatings:[{system:`PEGI`,rating:`PEGI 12`,age:12,descriptors:[`Violence`]},{system:`ESRB`,rating:`Mature 17+`,age:17,descriptors:[`Violence`,`Animated Blood and Gore`,`Animated Violence`]},{system:`USK`,rating:`Approved for children aged 12 and above`,age:12,descriptors:[]}],dlcs:[],bonuses:[{id:11963,name:`manual`,type:`manuals`},{id:11973,name:`reference card`,type:`guides & reference`},{id:11983,name:`Dungeon Keeper 2 level editor`,type:`game add-ons`}],installers:[{id:`installer_windows_da`,name:`Dungeon Keeper™ 2`,os:`windows`,language:`da`,version:`1.7_alttab_hotfix`,totalSizeBytes:477102080,files:[{id:`da1installer0`,sizeBytes:1048576},{id:`da1installer1`,sizeBytes:476053504}]},{id:`installer_windows_de`,name:`Dungeon Keeper™ 2`,os:`windows`,language:`de`,version:`1.7_alttab_hotfix`,totalSizeBytes:476053504,files:[{id:`de1installer0`,sizeBytes:1048576},{id:`de1installer1`,sizeBytes:475004928}]},{id:`installer_windows_en`,name:`Dungeon Keeper™ 2`,os:`windows`,language:`en`,version:`1.7_alttab_hotfix`,totalSizeBytes:472907776,files:[{id:`en1installer0`,sizeBytes:1048576},{id:`en1installer1`,sizeBytes:471859200}]},{id:`installer_windows_es`,name:`Dungeon Keeper™ 2`,os:`windows`,language:`es`,version:`1.7_alttab_hotfix`,totalSizeBytes:477102080,files:[{id:`es1installer0`,sizeBytes:1048576},{id:`es1installer1`,sizeBytes:476053504}]},{id:`installer_windows_fr`,name:`Dungeon Keeper™ 2`,os:`windows`,language:`fr`,version:`1.7_alttab_hotfix`,totalSizeBytes:471859200,files:[{id:`fr1installer0`,sizeBytes:1048576},{id:`fr1installer1`,sizeBytes:470810624}]},{id:`installer_windows_it`,name:`Dungeon Keeper™ 2`,os:`windows`,language:`it`,version:`1.7_alttab_hotfix`,totalSizeBytes:473956352,files:[{id:`it1installer0`,sizeBytes:1048576},{id:`it1installer1`,sizeBytes:472907776}]},{id:`installer_windows_nl`,name:`Dungeon Keeper™ 2`,os:`windows`,language:`nl`,version:`1.7_alttab_hotfix`,totalSizeBytes:478150656,files:[{id:`nl1installer0`,sizeBytes:1048576},{id:`nl1installer1`,sizeBytes:477102080}]},{id:`installer_windows_pl`,name:`Dungeon Keeper™ 2`,os:`windows`,language:`pl`,version:`1.7_alttab_hotfix`,totalSizeBytes:481296384,files:[{id:`pl1installer0`,sizeBytes:1048576},{id:`pl1installer1`,sizeBytes:480247808}]},{id:`installer_windows_sv`,name:`Dungeon Keeper™ 2`,os:`windows`,language:`sv`,version:`1.7_alttab_hotfix`,totalSizeBytes:480247808,files:[{id:`sv1installer0`,sizeBytes:1048576},{id:`sv1installer1`,sizeBytes:479199232}]}],changelog:`Update 1.7_alttab_hotfix (18th November 2024)
• Added AltTabFix flag to DDrawCompat to mitigate game freezes when minimalized for too long

Update (13 November 2024)
• Added missing localizations (DE, DA, NL, FR, IT, PL, SV) for a more inclusive experience

• Resolved registry issues for smoother functionality

• Fixed broken maps where creatures were not recruitable

• Optimized configuration settings for better performance

• Validated stability

• Verified compatibility with Windows 10 and 11

• Added Cloud Saves support

Internal Update (23 July 2018)
• [WIN] Updated internal installer structure, no changes to game files`,storeUrl:`https://www.gog.com/en/game/dungeon_keeper_2`,assets:{icon:{localPath:`mock-media/gog/1207658959/images/icon.png`,remoteUrl:`https://images.gog-statics.com/37d17039017a53f8c2b4023cc81bd17eef7a597c7ce4f60e33e58a82441de132.png`},icon_square:{localPath:`mock-media/gog/1207658959/images/icon_square.png`,remoteUrl:`https://images.gog-statics.com/762c14da50225d5686d45ba221b5db523721e9cf1a7cac45c6396c44325909ed.png`},sidebar_icon:{localPath:`mock-media/gog/1207658959/images/sidebar_icon.png`,remoteUrl:`https://images-3.gog-statics.com/37d17039017a53f8c2b4023cc81bd17eef7a597c7ce4f60e33e58a82441de132_sbicon.png`},sidebar_icon_2x:{localPath:`mock-media/gog/1207658959/images/sidebar_icon_2x.png`,remoteUrl:`https://images-1.gog-statics.com/37d17039017a53f8c2b4023cc81bd17eef7a597c7ce4f60e33e58a82441de132_sbicon_2x.png`},notification_av:{localPath:`mock-media/gog/1207658959/images/notification_av.png`,remoteUrl:`https://images-2.gog-statics.com/37d17039017a53f8c2b4023cc81bd17eef7a597c7ce4f60e33e58a82441de132_menu_notification_av.png`},notification_av_2x:{localPath:`mock-media/gog/1207658959/images/notification_av_2x.png`,remoteUrl:`https://images-2.gog-statics.com/37d17039017a53f8c2b4023cc81bd17eef7a597c7ce4f60e33e58a82441de132_menu_notification_av2.png`},logo:{localPath:`mock-media/gog/1207658959/images/logo.png`,remoteUrl:`https://images.gog-statics.com/43b96bfa17e1095fc50338e815cfc3fa1c53463ae83ff543ebf72bfc2f9f5dfa.png`},glx_logo:{localPath:`mock-media/gog/1207658959/images/glx_logo.jpg`,remoteUrl:`https://images-4.gog-statics.com/3f85f1590f99c8d3ff5c70321fd15e7f7b9e3db71d409bcf7549ae53934374d1_glx_logo.jpg`},glx_logo_2x:{localPath:`mock-media/gog/1207658959/images/glx_logo_2x.jpg`,remoteUrl:`https://images-2.gog-statics.com/3f85f1590f99c8d3ff5c70321fd15e7f7b9e3db71d409bcf7549ae53934374d1_glx_logo_2x.jpg`},box_art:{localPath:`mock-media/gog/1207658959/images/box_art.jpg`,remoteUrl:`https://images.gog-statics.com/30b33b50ee729e6c2a5b12e56a8df5ab79b0188c359a44f6e563be219c264f60.jpg`},product_card:{localPath:`mock-media/gog/1207658959/images/product_card.png`,remoteUrl:`https://images.gog-statics.com/3f85f1590f99c8d3ff5c70321fd15e7f7b9e3db71d409bcf7549ae53934374d1_product_630_2x.png`},background:{localPath:`mock-media/gog/1207658959/images/background.jpg`,remoteUrl:`https://images.gog-statics.com/6c719ff56ec41beca0f32306fa7a1ef5bfcd075ca8628c268152b144b0ff20f4.jpg`},galaxy_background:{localPath:`mock-media/gog/1207658959/images/galaxy_background.jpg`,remoteUrl:`https://images.gog-statics.com/a0f926bc5fd4b667b3c39dbdbfbe72d7d98bc637e2cf2b0ad9d8b855b0ea2aa2.jpg`}},screenshots:[{index:1,localPath:`mock-media/gog/1207658959/screenshots/01.jpg`,remoteUrl:`https://images.gog-statics.com/e8a9331397e102f10dcdbfcfac73d0680989e17a13ae72c71fe0eff35a4f1370_1600.jpg`},{index:2,localPath:`mock-media/gog/1207658959/screenshots/02.jpg`,remoteUrl:`https://images.gog-statics.com/9a505893ab7e0f45ce6aa65d8a1207c1b3f4c704b2b07430e3a265c4ed055631_1600.jpg`},{index:3,localPath:`mock-media/gog/1207658959/screenshots/03.jpg`,remoteUrl:`https://images.gog-statics.com/4243475afce22e2a86a2d896db2fa3f93a7c7a7723db42125ff85e207ed57f0d_1600.jpg`},{index:4,localPath:`mock-media/gog/1207658959/screenshots/04.jpg`,remoteUrl:`https://images.gog-statics.com/cbaa43c525f90f26ea91e19ad7b12f3f419891cadd9b963911915f24b3549c24_1600.jpg`},{index:5,localPath:`mock-media/gog/1207658959/screenshots/05.jpg`,remoteUrl:`https://images.gog-statics.com/97946776695cdcedd031c3f852abcb3faf8021afa38f413e0ffa95cd14e722be_1600.jpg`},{index:6,localPath:`mock-media/gog/1207658959/screenshots/06.jpg`,remoteUrl:`https://images.gog-statics.com/c2543fb66e9746a6879a08dff7663a22779a51062dbdaf15575a6732480998af_1600.jpg`},{index:7,localPath:`mock-media/gog/1207658959/screenshots/07.jpg`,remoteUrl:`https://images.gog-statics.com/5065768374a322ca1bec58452b6f8ea2359107d8deccde8e1748080ed2eaa1fb_1600.jpg`},{index:8,localPath:`mock-media/gog/1207658959/screenshots/08.jpg`,remoteUrl:`https://images.gog-statics.com/001531a4d97a0257786453b27ff2efa8a634f3e0e4334d10c22550b3651dd49f_1600.jpg`},{index:9,localPath:`mock-media/gog/1207658959/screenshots/09.jpg`,remoteUrl:`https://images.gog-statics.com/10d8d85ae8eab62a59f1f3ca669a6ce015e3974afa9c324bb1d16852c08fd946_1600.jpg`},{index:10,localPath:`mock-media/gog/1207658959/screenshots/10.jpg`,remoteUrl:`https://images.gog-statics.com/39bb0c093fbfd106bfbf52d8de01a81be1482a397d9831bc368d1a5650d89b2b_1600.jpg`},{index:11,localPath:`mock-media/gog/1207658959/screenshots/11.jpg`,remoteUrl:`https://images.gog-statics.com/4b48b3b64ecd530da9066ac6da630b3e7b2835adb3e539f1d272d96084639ada_1600.jpg`},{index:12,localPath:`mock-media/gog/1207658959/screenshots/12.jpg`,remoteUrl:`https://images.gog-statics.com/7689017635b86f0d538befb64ae36c328c61785439d99f60d844cc8bf66f531b_1600.jpg`}],videos:[{index:1,provider:`youtube`,videoId:`CXRVmtkX7Pc`,watchUrl:`https://www.youtube.com/watch?v=CXRVmtkX7Pc`,embedUrl:`https://www.youtube.com/embed/CXRVmtkX7Pc?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1207658959/videos/thumb_01.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/CXRVmtkX7Pc/hqdefault.jpg`}],ambientVideo:{localPath:`mock-media/gog/1207658959/videos/ambient_30s.mp4`,youtubeId:`CXRVmtkX7Pc`,embedUrl:`https://www.youtube.com/embed/CXRVmtkX7Pc?rel=0&modestbranding=1`,hasLocalFile:!0,clipSeconds:30}},{id:`gog-1807117822`,gogId:`1807117822`,slug:`clair_obscur_expedition_33_deluxe_edition`,title:`Clair Obscur: Expedition 33 Deluxe Edition`,releaseDate:`2025-09-25T14:59:00+0200`,developers:[`Sandfall Interactive`],publishers:[`Kepler Interactive`],descriptionLead:`'Thank You' 1.5 Update Available Now!

The Deluxe Edition includes:

\xA0
	• Clair Obscur: Expedition 33 Base Game

	• The “Flowers” Collection - Six outfits and hairstyles inspired by the Flowers of Lumière, along with six additional “Gommage” outfit variations. One for each playable character.

	• “Clair” - A custom outfit for Maelle

	• “Obscur” - A custom outfit for Gustave`,descriptionFull:`'Thank You' 1.5 Update Available Now!

The Deluxe Edition includes:

\xA0
	• Clair Obscur: Expedition 33 Base Game

	• The “Flowers” Collection - Six outfits and hairstyles inspired by the Flowers of Lumière, along with six additional “Gommage” outfit variations. One for each playable character.

	• “Clair” - A custom outfit for Maelle

	• “Obscur” - A custom outfit for Gustave

\xA0\xA0

• product_feature_1807117822`,whatsCool:`product_feature_1807117822`,copyrights:`Developed by Sandfall Interactive. Published by Kepler Interactive. All rights reserved.`,sizeMb:0,tags:[`Role-playing`,`Turn-based`,`Fantasy`],features:[`Achievements`,`Cloud saves`,`Controller support`,`Overlay`,`Single-player`],properties:[`Fantasy`,`Role-playing`,`Turn-Based`],supportedOs:[`windows`],localizations:[{code:`ar`,name:`Arabic`,audio:!1,text:!0},{code:`cn`,name:`Chinese Simplified`,audio:!1,text:!0},{code:`zh`,name:`Chinese Traditional`,audio:!1,text:!0},{code:`cz`,name:`Czech`,audio:!1,text:!0},{code:`en`,name:`English`,audio:!0,text:!0},{code:`fr`,name:`French`,audio:!0,text:!0},{code:`de`,name:`German`,audio:!1,text:!0},{code:`id`,name:`Indonesian`,audio:!1,text:!0},{code:`it`,name:`Italian`,audio:!1,text:!0},{code:`jp`,name:`Japanese`,audio:!1,text:!0},{code:`ko`,name:`Korean`,audio:!1,text:!0},{code:`es_mx`,name:`Latin American Spanish`,audio:!1,text:!0},{code:`pl`,name:`Polish`,audio:!1,text:!0},{code:`br`,name:`Portuguese (Brazilian)`,audio:!1,text:!0},{code:`ru`,name:`Russian`,audio:!1,text:!0},{code:`es`,name:`Spanish`,audio:!1,text:!0},{code:`th`,name:`Thai`,audio:!1,text:!0},{code:`tr`,name:`Turkish`,audio:!1,text:!0},{code:`uk`,name:`Ukrainian`,audio:!1,text:!0},{code:`vi`,name:`Vietnamese`,audio:!1,text:!0}],ageRatings:[{system:`PEGI`,rating:`PEGI 18`,age:18,descriptors:[`Bad Language`,`Violence`]},{system:`ESRB`,rating:`Mature 17+`,age:17,descriptors:[`Violence`,`Blood and Gore`,`Suggestive Themes`,`Strong Language`]},{system:`USK`,rating:`Approved for children aged 16 and above`,age:16,descriptors:[]}],dlcs:[{id:`1709801985`,title:`Clair Obscur: Expedition 33 - Deluxe Edition Upgrade`,slug:`clair_obscur_expedition_33_deluxe_edition_upgrade`}],bonuses:[],installers:[],changelog:``,storeUrl:`https://www.gog.com/en/game/clair_obscur_expedition_33_deluxe_edition`,assets:{logo:{localPath:`mock-media/gog/1807117822/images/logo.png`,remoteUrl:`https://images.gog-statics.com/d7212bc7dc43e6eda9833161ccb8301f31e01224aca8f03a01124bddb1292f76.png`},glx_logo:{localPath:`mock-media/gog/1807117822/images/glx_logo.jpg`,remoteUrl:`https://images-2.gog-statics.com/f66f749512143551ca5ec14c442522954cf5dc5677952c2d59130aa27cf6733a_glx_logo.jpg`},glx_logo_2x:{localPath:`mock-media/gog/1807117822/images/glx_logo_2x.jpg`,remoteUrl:`https://images-2.gog-statics.com/f66f749512143551ca5ec14c442522954cf5dc5677952c2d59130aa27cf6733a_glx_logo_2x.jpg`},box_art:{localPath:`mock-media/gog/1807117822/images/box_art.jpg`,remoteUrl:`https://images.gog-statics.com/277f8a1023f68de293fd8448e0b032523ed0addb6567951db8edbbc79fc80d2d.jpg`},product_card:{localPath:`mock-media/gog/1807117822/images/product_card.png`,remoteUrl:`https://images.gog-statics.com/f66f749512143551ca5ec14c442522954cf5dc5677952c2d59130aa27cf6733a_product_630_2x.png`},background:{localPath:`mock-media/gog/1807117822/images/background.jpg`,remoteUrl:`https://images.gog-statics.com/b98b4566ebfcf95940c8f0dc3f3f2c6d1458288a122960a7e90f697df7c3f232.jpg`},galaxy_background:{localPath:`mock-media/gog/1807117822/images/galaxy_background.jpg`,remoteUrl:`https://images.gog-statics.com/299f303014f175c509c3e1a884338d1af357f4b200c87253b5091b8a427b0df2.jpg`}},screenshots:[{index:1,localPath:`mock-media/gog/1807117822/screenshots/01.jpg`,remoteUrl:`https://images.gog-statics.com/4030d55b7064a836d64be1dfa7b0c8a6bce706c0d49fd8609cee549a3a5ae346_1600.jpg`},{index:2,localPath:`mock-media/gog/1807117822/screenshots/02.jpg`,remoteUrl:`https://images.gog-statics.com/224f82355ec337fd789ae67ddb7b11610965bcc7104721c3ba7097ba3291cfa2_1600.jpg`},{index:3,localPath:`mock-media/gog/1807117822/screenshots/03.jpg`,remoteUrl:`https://images.gog-statics.com/3bb0b7a6f51e96ecd856a70183bbaeb99922d9fdccb913984921f9ef2b755bf1_1600.jpg`},{index:4,localPath:`mock-media/gog/1807117822/screenshots/04.jpg`,remoteUrl:`https://images.gog-statics.com/e8ba8f3cdf8422ea6b354093ca83868757f7ce3f5968b8d21153b985796b923b_1600.jpg`},{index:5,localPath:`mock-media/gog/1807117822/screenshots/05.jpg`,remoteUrl:`https://images.gog-statics.com/d0b158d4821cb31bb27c33c16727e16dcbc392c1ad1cf32bee913c81b041dde8_1600.jpg`},{index:6,localPath:`mock-media/gog/1807117822/screenshots/06.jpg`,remoteUrl:`https://images.gog-statics.com/398b3fc94000c1c1f6dfc7b5664fa67a4ab45ac3c8c56432243325140be43f01_1600.jpg`},{index:7,localPath:`mock-media/gog/1807117822/screenshots/07.jpg`,remoteUrl:`https://images.gog-statics.com/0381a6338cc68ae26f2ad6bfde431a0045d202aa5bbb5456523ac7b1b1c60108_1600.jpg`},{index:8,localPath:`mock-media/gog/1807117822/screenshots/08.jpg`,remoteUrl:`https://images.gog-statics.com/f3d692a0b61743a530bcd20d9c08d8bf2d8d56f39838b856913c53e58d09eeb1_1600.jpg`},{index:9,localPath:`mock-media/gog/1807117822/screenshots/09.jpg`,remoteUrl:`https://images.gog-statics.com/90402fdebd1bd0f1f9aea0be77ab598290080dec4ae704b5932b15d083c51f03_1600.jpg`},{index:10,localPath:`mock-media/gog/1807117822/screenshots/10.jpg`,remoteUrl:`https://images.gog-statics.com/7c0ecd3b3a810c9ca12b377ca880b5a01698908b566af9e9a8b42b413fbbd65b_1600.jpg`}],videos:[{index:1,provider:`youtube`,videoId:`mfWvfVi5hVQ`,watchUrl:`https://www.youtube.com/watch?v=mfWvfVi5hVQ`,embedUrl:`https://www.youtube.com/embed/mfWvfVi5hVQ?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1807117822/videos/thumb_01.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/mfWvfVi5hVQ/hqdefault.jpg`}],ambientVideo:{localPath:`mock-media/gog/1807117822/videos/ambient_30s.mp4`,youtubeId:`mfWvfVi5hVQ`,embedUrl:`https://www.youtube.com/embed/mfWvfVi5hVQ?rel=0&modestbranding=1`,hasLocalFile:!0,clipSeconds:30}},{id:`gog-1197056652`,gogId:`1197056652`,slug:`warhammer_40000_space_marine_master_crafted_edition`,title:`Warhammer 40,000: Space Marine - Master Crafted Edition`,releaseDate:`2025-06-10T15:50:00+0200`,developers:[`Relic Entertainment`,`SneakyBox`],publishers:[`SEGA`],descriptionLead:`Discover the grim dark universes of Warhammer where there is only war. From Warhammer 40,000 to Warhammer Fantasy and more - discover it all on GOG Warhammer Franchise page.

Warhammer 40,000: Space Marine returns. Enhanced for a new generation!

Enjoy quality of life & graphical improvements that take the Warhammer 40,000: Space Marine experience to the next level.

Improvements:

• Higher fidelity & improved textures

• 4k Resolution

• Improved character models

• Modernised control scheme + interface overhaul

• Remastered audio

Step into the armor of a relentless Space Marine and use a combination of lethal weaponry to crush overwhelming Ork forces. Immerse yourself in an intense and brutally violent world based on the richest science fantasy ever created.

In Warhammer 40,000: Space Marine you are captain Titus, a Space Marine of the Ultramarines chapter and a seasoned veteran of countless battles. A millions-strong Ork horde has invaded an Imperial forge world, one of the planet-sized factories where the war machines for humanity's never-ending battle for survival are created. Losing this planet is not an option, but a darker and far more evil threat is lurking large in the shadows of this world. With an Imperial liberation fleet en-route, the Ultramarines are sent in to hold key locations until reinforcements arrive. Captain Titus and a squad of Ultramarine veterans use bolters and chainswords to take the fight to the enemies of mankind.

Warhammer 40,000: Space Marine – Master Crafted Edition includes the original Space Marine game & all DLC:

• Chaos Unleashed Map Pack

• Dreadnought Assault DLC

• Iron Hand Veteran Chapter Pack DLC

• Death Guard Champion Chapter Pack DLC

• Golden Relic Bolter

• Golden Relic Chainsword

• Power Sword

• Blood Angels Veteran Armour Set

• Salamanders Veteran Armour Set

• Alpha Legion Champion Armour Set

• Legion of the Damned Armour Set

• Emperor's Elite Pack

• Traitor Legions Pack

STORM INTO BATTLE

Step fearlessly into the heart of combat as an unstoppable Space Marine. Never hide, never cower, just purge all that stand in your way.

UNLEASH VISIBLE VIOLENT DEATH

Using an innovative combat system, switch seamlessly from high-caliber ranged weapons to devastating close-combat strikes. Taking out an enemy has never been so satisfying.

EXPERIENCE THE GRIM DARKNESS OF WARHAMMER 40,000

Jump into a rich universe of awe-inspiring landscapes, deadly enemies, immense battles and ruthless annihilation.

TAKE THE BATTLE ONLINE

Form your own Space Marine squad or Chaos Space Marine warband and face off in 8 vs 8 online matches. Gain experience and unlock new weapons and armor to customize the devastator, assault, and tactical marine classes. Supports Cross-Play functionality`,descriptionFull:`Discover the grim dark universes of Warhammer where there is only war. From Warhammer 40,000 to Warhammer Fantasy and more - discover it all on GOG Warhammer Franchise page.

Warhammer 40,000: Space Marine returns. Enhanced for a new generation!

Enjoy quality of life & graphical improvements that take the Warhammer 40,000: Space Marine experience to the next level.

Improvements:

• Higher fidelity & improved textures

• 4k Resolution

• Improved character models

• Modernised control scheme + interface overhaul

• Remastered audio

Step into the armor of a relentless Space Marine and use a combination of lethal weaponry to crush overwhelming Ork forces. Immerse yourself in an intense and brutally violent world based on the richest science fantasy ever created.

In Warhammer 40,000: Space Marine you are captain Titus, a Space Marine of the Ultramarines chapter and a seasoned veteran of countless battles. A millions-strong Ork horde has invaded an Imperial forge world, one of the planet-sized factories where the war machines for humanity's never-ending battle for survival are created. Losing this planet is not an option, but a darker and far more evil threat is lurking large in the shadows of this world. With an Imperial liberation fleet en-route, the Ultramarines are sent in to hold key locations until reinforcements arrive. Captain Titus and a squad of Ultramarine veterans use bolters and chainswords to take the fight to the enemies of mankind.

Warhammer 40,000: Space Marine – Master Crafted Edition includes the original Space Marine game & all DLC:

• Chaos Unleashed Map Pack

• Dreadnought Assault DLC

• Iron Hand Veteran Chapter Pack DLC

• Death Guard Champion Chapter Pack DLC

• Golden Relic Bolter

• Golden Relic Chainsword

• Power Sword

• Blood Angels Veteran Armour Set

• Salamanders Veteran Armour Set

• Alpha Legion Champion Armour Set

• Legion of the Damned Armour Set

• Emperor's Elite Pack

• Traitor Legions Pack

STORM INTO BATTLE

Step fearlessly into the heart of combat as an unstoppable Space Marine. Never hide, never cower, just purge all that stand in your way.

UNLEASH VISIBLE VIOLENT DEATH

Using an innovative combat system, switch seamlessly from high-caliber ranged weapons to devastating close-combat strikes. Taking out an enemy has never been so satisfying.

EXPERIENCE THE GRIM DARKNESS OF WARHAMMER 40,000

Jump into a rich universe of awe-inspiring landscapes, deadly enemies, immense battles and ruthless annihilation.

TAKE THE BATTLE ONLINE

Form your own Space Marine squad or Chaos Space Marine warband and face off in 8 vs 8 online matches. Gain experience and unlock new weapons and armor to customize the devastator, assault, and tactical marine classes. Supports Cross-Play functionality

• product_feature_1197056652`,whatsCool:`product_feature_1197056652`,copyrights:`Warhammer 40,000: Space Marine © Games Workshop Limited 2010 - 2025. Published by SEGA. Space Marine, the Space Marine logo, Master Crafted Edition, GW, Games Workshop, 40K, Warhammer, Warhammer 40,000, 40,000, the Aquila Two-Headed Eagle logo, and all associated logos, artwork, images, names, creatures, races, vehicles, locations, weapons, characters, and distinctive appearance are either ® or, and ™/or © Games Workshop Limited, registered in various locations around the world and used under license. All rights reserved to their respective owners. Developed by Relic Entertainment. Relic Entertainment and its respective logos are registered trademarks and/or trademarks of Relic Holdings. All rights reserved. SEGA is registered with the U.S. Patent and Trademark Office. SEGA and the SEGA logo are registered trademarks or trademarks of SEGA CORPORATION. All other trademarks, logos, and copyrights are the property of their respective owners. `,sizeMb:43682,tags:[`Shooter`,`TPP`,`Sci-fi`],features:[`Achievements`,`Cloud saves`,`Controller support`,`Multi-player`,`Leaderboards`,`Multi-player`,`Single-player`],properties:[`Story Rich`,`Atmospheric`,`Sci-fi`,`Classic`,`Great Soundtrack`,`Third Person`,`Gore`,`Shooter`,`Dystopian`,`Crossplay`],supportedOs:[`windows`],localizations:[{code:`cz`,name:`Czech`,audio:!1,text:!0},{code:`nl`,name:`Dutch`,audio:!1,text:!0},{code:`en`,name:`English`,audio:!0,text:!0},{code:`fr`,name:`French`,audio:!1,text:!0},{code:`de`,name:`German`,audio:!1,text:!0},{code:`it`,name:`Italian`,audio:!1,text:!0},{code:`pl`,name:`Polish`,audio:!1,text:!0},{code:`es`,name:`Spanish`,audio:!1,text:!0}],ageRatings:[],dlcs:[],bonuses:[],installers:[{id:`installer_windows_en`,name:`Warhammer 40,000: Space Marine - Master Crafted Edition`,os:`windows`,language:`en`,version:`4326`,totalSizeBytes:0xaaa200000,files:[{id:`en1installer0`,sizeBytes:1048576},{id:`en1installer1`,sizeBytes:0xffe00000},{id:`en1installer10`,sizeBytes:0xfff00000},{id:`en1installer11`,sizeBytes:0xaac00000},{id:`en1installer2`,sizeBytes:0xfff00000},{id:`en1installer3`,sizeBytes:0xfff00000},{id:`en1installer4`,sizeBytes:0xfff00000},{id:`en1installer5`,sizeBytes:0xfff00000},{id:`en1installer6`,sizeBytes:0xfff00000},{id:`en1installer7`,sizeBytes:0xfff00000},{id:`en1installer8`,sizeBytes:0xfff00000},{id:`en1installer9`,sizeBytes:0xfff00000}]}],changelog:``,storeUrl:`https://www.gog.com/en/game/warhammer_40000_space_marine_master_crafted_edition`,assets:{icon:{localPath:`mock-media/gog/1197056652/images/icon.png`,remoteUrl:`https://images.gog-statics.com/b11efed8090742c3a2aaf4255d86a3a4c6389902a91e87c673b85d69740c8a7c.png`},icon_square:{localPath:`mock-media/gog/1197056652/images/icon_square.png`,remoteUrl:`https://images.gog-statics.com/7e470231a67252da2a388a0842e31a60aa4caf2c07d7983df9bbe15230008743.png`},sidebar_icon:{localPath:`mock-media/gog/1197056652/images/sidebar_icon.png`,remoteUrl:`https://images-3.gog-statics.com/b11efed8090742c3a2aaf4255d86a3a4c6389902a91e87c673b85d69740c8a7c_sbicon.png`},sidebar_icon_2x:{localPath:`mock-media/gog/1197056652/images/sidebar_icon_2x.png`,remoteUrl:`https://images-1.gog-statics.com/b11efed8090742c3a2aaf4255d86a3a4c6389902a91e87c673b85d69740c8a7c_sbicon_2x.png`},notification_av:{localPath:`mock-media/gog/1197056652/images/notification_av.png`,remoteUrl:`https://images-1.gog-statics.com/b11efed8090742c3a2aaf4255d86a3a4c6389902a91e87c673b85d69740c8a7c_menu_notification_av.png`},notification_av_2x:{localPath:`mock-media/gog/1197056652/images/notification_av_2x.png`,remoteUrl:`https://images-1.gog-statics.com/b11efed8090742c3a2aaf4255d86a3a4c6389902a91e87c673b85d69740c8a7c_menu_notification_av2.png`},logo:{localPath:`mock-media/gog/1197056652/images/logo.png`,remoteUrl:`https://images.gog-statics.com/9588ae181e6dcb0ec82483baa204911266a18fbf4e69076de9cfa7c729b95cb8.png`},glx_logo:{localPath:`mock-media/gog/1197056652/images/glx_logo.jpg`,remoteUrl:`https://images-3.gog-statics.com/8ef7517b5bb9e81386a5681c0fafb960bfe67eb1a47bb2027a6bc72f76326a73_glx_logo.jpg`},glx_logo_2x:{localPath:`mock-media/gog/1197056652/images/glx_logo_2x.jpg`,remoteUrl:`https://images-2.gog-statics.com/8ef7517b5bb9e81386a5681c0fafb960bfe67eb1a47bb2027a6bc72f76326a73_glx_logo_2x.jpg`},box_art:{localPath:`mock-media/gog/1197056652/images/box_art.jpg`,remoteUrl:`https://images.gog-statics.com/a1ce4ac4aea79fc02f1c259e62887591ac73b8968a167293124ea11fee810982.jpg`},product_card:{localPath:`mock-media/gog/1197056652/images/product_card.png`,remoteUrl:`https://images.gog-statics.com/8ef7517b5bb9e81386a5681c0fafb960bfe67eb1a47bb2027a6bc72f76326a73_product_630_2x.png`},background:{localPath:`mock-media/gog/1197056652/images/background.jpg`,remoteUrl:`https://images.gog-statics.com/2ad6945b16ce19ca4c1157cb90125a8b0dc7d9d852b0660370915cf9f797b589.jpg`},galaxy_background:{localPath:`mock-media/gog/1197056652/images/galaxy_background.jpg`,remoteUrl:`https://images.gog-statics.com/053593499bf43b9dcfdbd2aa4267fdeba74d9cd26d5768f7a7298cb24ee2cfb8.jpg`}},screenshots:[{index:1,localPath:`mock-media/gog/1197056652/screenshots/01.jpg`,remoteUrl:`https://images.gog-statics.com/adb4a4a3a48d7cf4150e3c55520faf0bf61424d7921ed71a8710a1a02506cf44_1600.jpg`},{index:2,localPath:`mock-media/gog/1197056652/screenshots/02.jpg`,remoteUrl:`https://images.gog-statics.com/3dcd01b859bc86dcbed3f03b742fa1c52a8d7c8738e672134faea4fb4a62eb42_1600.jpg`},{index:3,localPath:`mock-media/gog/1197056652/screenshots/03.jpg`,remoteUrl:`https://images.gog-statics.com/49873a8ddbfd28a32955cec1970733a7bbd2bfdabd4436d9f97e8d115b5fa1bc_1600.jpg`},{index:4,localPath:`mock-media/gog/1197056652/screenshots/04.jpg`,remoteUrl:`https://images.gog-statics.com/fd856b3b3737b83af890f3a406f7155874b39653881f2b57b4309809fde34211_1600.jpg`},{index:5,localPath:`mock-media/gog/1197056652/screenshots/05.jpg`,remoteUrl:`https://images.gog-statics.com/8236e0eb7158bdb6fb4776f8ec08f3933f336c67b61c39930a0c1acaf35d7bb1_1600.jpg`},{index:6,localPath:`mock-media/gog/1197056652/screenshots/06.jpg`,remoteUrl:`https://images.gog-statics.com/f60d72d15687fba01a51d57ae66d8cb4391100126142458bf697da253ba396cb_1600.jpg`},{index:7,localPath:`mock-media/gog/1197056652/screenshots/07.jpg`,remoteUrl:`https://images.gog-statics.com/bb08fdd38e931645883d44adbf4354d5112422a7ab1f52bb1deb8e7fb9101a5d_1600.jpg`},{index:8,localPath:`mock-media/gog/1197056652/screenshots/08.jpg`,remoteUrl:`https://images.gog-statics.com/1ec26f1cf527354a6f47d53b2c6ca64d4a5715d6ae7bb27b9c350345fdcd734b_1600.jpg`},{index:9,localPath:`mock-media/gog/1197056652/screenshots/09.jpg`,remoteUrl:`https://images.gog-statics.com/ca753bf501dfedcb52bfc800cc0a06cee0e43fec403ce1dcf598971377cf1aa4_1600.jpg`},{index:10,localPath:`mock-media/gog/1197056652/screenshots/10.jpg`,remoteUrl:`https://images.gog-statics.com/1406e0e147e488a636f0cdb57399291036dd1a6d733520ab7580ef459b0480d4_1600.jpg`}],videos:[{index:1,provider:`youtube`,videoId:`OX2HxgWHuxI`,watchUrl:`https://www.youtube.com/watch?v=OX2HxgWHuxI`,embedUrl:`https://www.youtube.com/embed/OX2HxgWHuxI?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1197056652/videos/thumb_01.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/OX2HxgWHuxI/hqdefault.jpg`}],ambientVideo:{localPath:`mock-media/gog/1197056652/videos/ambient_30s.mp4`,youtubeId:`OX2HxgWHuxI`,embedUrl:`https://www.youtube.com/embed/OX2HxgWHuxI?rel=0&modestbranding=1`,hasLocalFile:!0,clipSeconds:30}},{id:`gog-1242384383`,gogId:`1242384383`,slug:`dragons_dogma_dark_arisen`,title:`Dragon's Dogma: Dark Arisen`,releaseDate:`2017-06-05T14:50:00+0200`,developers:[`Capcom`],publishers:[`Capcom`],descriptionLead:`Set in a huge open world, Dragon’s Dogma: Dark Arisen presents a rewarding action combat experience. Players embark on an epic adventure in a rich, living world with three AI companions, known as Pawns. These partners fight independently, demonstrating prowess and ability that they have developed based on traits learned from each player. Players can share these Pawns online and reap rewards of treasure, tips and strategy hints for taking down the terrifying enemies. Pawns can also be borrowed when specific skills are needed to complete various challenging quests.

• Dynamic combat experience – Cut off the four heads of a Hydra, climb atop griffins and fight airborne, or defeat dragons and other creatures by finding out their weaknesses.
• Tons of content – Includes all previously released DLCs, pre-order bonuses, retailer-exclusives, and the Dark Arisen expansion content. Features the highly praised combat experience and rich customization, plus a huge underground realm to explore with terrifying monsters.
• Customization options galore – Nine different vocations for players to choose from with a variety of skill options for each, armor that can be upgraded and enhanced, plus Pawn companions that can be trained to fit your desired combat style.
• Stunning visuals – Beautiful high res graphics with increased fidelity.
• Full GOG GALAXY platform support – Includes Achievements, Cloud Save, Pawn Hiring between players, Trading, and Leaderboards.
• Expanded controller support – In addition to supporting the traditional keyboard and mouse control scheme, the game natively supports Xbox 360, Xbox One, and other DirectInput-based game pads such as the DualShock controller.
• New Achievements - 9 brand new Achievements for both new and returning Dragon’s Dogma fans! Get ready to delve deep into Bitterblack Isle…`,descriptionFull:`Set in a huge open world, Dragon’s Dogma: Dark Arisen presents a rewarding action combat experience. Players embark on an epic adventure in a rich, living world with three AI companions, known as Pawns. These partners fight independently, demonstrating prowess and ability that they have developed based on traits learned from each player. Players can share these Pawns online and reap rewards of treasure, tips and strategy hints for taking down the terrifying enemies. Pawns can also be borrowed when specific skills are needed to complete various challenging quests.

• Dynamic combat experience – Cut off the four heads of a Hydra, climb atop griffins and fight airborne, or defeat dragons and other creatures by finding out their weaknesses.
• Tons of content – Includes all previously released DLCs, pre-order bonuses, retailer-exclusives, and the Dark Arisen expansion content. Features the highly praised combat experience and rich customization, plus a huge underground realm to explore with terrifying monsters.
• Customization options galore – Nine different vocations for players to choose from with a variety of skill options for each, armor that can be upgraded and enhanced, plus Pawn companions that can be trained to fit your desired combat style.
• Stunning visuals – Beautiful high res graphics with increased fidelity.
• Full GOG GALAXY platform support – Includes Achievements, Cloud Save, Pawn Hiring between players, Trading, and Leaderboards.
• Expanded controller support – In addition to supporting the traditional keyboard and mouse control scheme, the game natively supports Xbox 360, Xbox One, and other DirectInput-based game pads such as the DualShock controller.
• New Achievements - 9 brand new Achievements for both new and returning Dragon’s Dogma fans! Get ready to delve deep into Bitterblack Isle…

• Dynamic combat experience – Cut off the four heads of a Hydra, climb atop griffins and fight airborne, or defeat dragons and other creatures by finding out their weaknesses.
• 
Tons of content – Includes all previously released DLCs, pre-order bonuses, retailer-exclusives, and the Dark Arisen expansion content. Features the highly praised combat experience and rich customization, plus a huge underground realm to explore with terrifying monsters.
• 
Customization options galore – Nine different vocations for players to choose from with a variety of skill options for each, armor that can be upgraded and enhanced, plus Pawn companions that can be trained to fit your desired combat style.
• 
Stunning visuals – Beautiful high res graphics with increased fidelity.
• 
Full GOG GALAXY platform support – Includes Achievements, Cloud Save, Pawn Hiring between players, Trading, and Leaderboards.
• 
Expanded controller support – In addition to supporting the traditional keyboard and mouse control scheme, the game natively supports Xbox 360, Xbox One, and other DirectInput-based game pads such as the DualShock controller.
• 
New Achievements - 9 brand new Achievements for both new and returning Dragon’s Dogma fans! Get ready to delve deep into Bitterblack Isle…`,whatsCool:`Dynamic combat experience – Cut off the four heads of a Hydra, climb atop griffins and fight airborne, or defeat dragons and other creatures by finding out their weaknesses.

Tons of content – Includes all previously released DLCs, pre-order bonuses, retailer-exclusives, and the Dark Arisen expansion content. Features the highly praised combat experience and rich customization, plus a huge underground realm to explore with terrifying monsters.

Customization options galore – Nine different vocations for players to choose from with a variety of skill options for each, armor that can be upgraded and enhanced, plus Pawn companions that can be trained to fit your desired combat style.

Stunning visuals – Beautiful high res graphics with increased fidelity.

Full GOG GALAXY platform support – Includes Achievements, Cloud Save, Pawn Hiring between players, Trading, and Leaderboards.

Expanded controller support – In addition to supporting the traditional keyboard and mouse control scheme, the game natively supports Xbox 360, Xbox One, and other DirectInput-based game pads such as the DualShock controller.

New Achievements - 9 brand new Achievements for both new and returning Dragon’s Dogma fans! Get ready to delve deep into Bitterblack Isle…`,copyrights:`©CAPCOM CO., LTD. 2012, 2017 ALL RIGHTS RESERVED.`,sizeMb:19828,tags:[`Role-playing`,`Action`,`Open World`],features:[`Achievements`,`Cloud saves`,`Controller support`,`Multi-player`,`Leaderboards`,`Overlay`,`Single-player`],properties:[`Action`,`Fantasy`,`Story Rich`,`Atmospheric`,`Role-playing`,`Exploration`,`Great Soundtrack`,`Third Person`,`Open World`,`Multiplayer`,`Difficult`,`JRPG`,`Magic`,`Hack and Slash`],supportedOs:[`windows`],localizations:[{code:`en`,name:`English`,audio:!0,text:!0},{code:`fr`,name:`French`,audio:!1,text:!0},{code:`de`,name:`German`,audio:!1,text:!0},{code:`it`,name:`Italian`,audio:!1,text:!0},{code:`jp`,name:`Japanese`,audio:!1,text:!0},{code:`es`,name:`Spanish`,audio:!1,text:!0}],ageRatings:[{system:`PEGI`,rating:`PEGI 18`,age:18,descriptors:[`Violence`]},{system:`ESRB`,rating:`Mature 17+`,age:17,descriptors:[`Violence`,`Blood and Gore`,`Suggestive Themes`,`Partial Nudity`]},{system:`USK`,rating:`Approved for children aged 16 and above`,age:16,descriptors:[]},{system:`BR`,rating:`BR 16`,age:16,descriptors:[`Violência\r`]}],dlcs:[],bonuses:[],installers:[{id:`installer_windows_de`,name:`Dragon's Dogma: Dark Arisen`,os:`windows`,language:`de`,version:`1.0.0.18`,totalSizeBytes:0x4d8900000,files:[{id:`de1installer0`,sizeBytes:1048576},{id:`de1installer1`,sizeBytes:0xffe00000},{id:`de1installer2`,sizeBytes:0xfff00000},{id:`de1installer3`,sizeBytes:0xfff00000},{id:`de1installer4`,sizeBytes:0xfff00000},{id:`de1installer5`,sizeBytes:0xd8d00000}]},{id:`installer_windows_en`,name:`Dragon's Dogma: Dark Arisen`,os:`windows`,language:`en`,version:`1.0.0.18`,totalSizeBytes:0x4d7400000,files:[{id:`en1installer0`,sizeBytes:1048576},{id:`en1installer1`,sizeBytes:0xffe00000},{id:`en1installer2`,sizeBytes:0xfff00000},{id:`en1installer3`,sizeBytes:0xfff00000},{id:`en1installer4`,sizeBytes:0xfff00000},{id:`en1installer5`,sizeBytes:0xd7800000}]},{id:`installer_windows_es`,name:`Dragon's Dogma: Dark Arisen`,os:`windows`,language:`es`,version:`1.0.0.18`,totalSizeBytes:0x4d7400000,files:[{id:`es1installer0`,sizeBytes:1048576},{id:`es1installer1`,sizeBytes:0xffe00000},{id:`es1installer2`,sizeBytes:0xfff00000},{id:`es1installer3`,sizeBytes:0xfff00000},{id:`es1installer4`,sizeBytes:0xfff00000},{id:`es1installer5`,sizeBytes:0xd7800000}]},{id:`installer_windows_fr`,name:`Dragon's Dogma: Dark Arisen`,os:`windows`,language:`fr`,version:`1.0.0.18`,totalSizeBytes:0x4d8900000,files:[{id:`fr1installer0`,sizeBytes:1048576},{id:`fr1installer1`,sizeBytes:0xffe00000},{id:`fr1installer2`,sizeBytes:0xfff00000},{id:`fr1installer3`,sizeBytes:0xfff00000},{id:`fr1installer4`,sizeBytes:0xfff00000},{id:`fr1installer5`,sizeBytes:0xd8d00000}]},{id:`installer_windows_it`,name:`Dragon's Dogma: Dark Arisen`,os:`windows`,language:`it`,version:`1.0.0.18`,totalSizeBytes:0x4d7400000,files:[{id:`it1installer0`,sizeBytes:1048576},{id:`it1installer1`,sizeBytes:0xffe00000},{id:`it1installer2`,sizeBytes:0xfff00000},{id:`it1installer3`,sizeBytes:0xfff00000},{id:`it1installer4`,sizeBytes:0xfff00000},{id:`it1installer5`,sizeBytes:0xd7800000}]},{id:`installer_windows_jp`,name:`Dragon's Dogma: Dark Arisen`,os:`windows`,language:`jp`,version:`1.0.0.18`,totalSizeBytes:0x4d7400000,files:[{id:`jp1installer0`,sizeBytes:1048576},{id:`jp1installer1`,sizeBytes:0xffe00000},{id:`jp1installer2`,sizeBytes:0xfff00000},{id:`jp1installer3`,sizeBytes:0xfff00000},{id:`jp1installer4`,sizeBytes:0xfff00000},{id:`jp1installer5`,sizeBytes:0xd7800000}]}],changelog:`Update 1.0.18 (8th June 2017)
• fixed an issue with saves sometimes becoming corrupted while switching between offline and online modes`,storeUrl:`https://www.gog.com/en/game/dragons_dogma_dark_arisen`,assets:{icon:{localPath:`mock-media/gog/1242384383/images/icon.png`,remoteUrl:`https://images.gog-statics.com/bea15b1570dc93a99a6ed62c5c3db4537d2737cb6b6d4c2583bf6ce724187f59.png`},sidebar_icon:{localPath:`mock-media/gog/1242384383/images/sidebar_icon.png`,remoteUrl:`https://images-2.gog-statics.com/bea15b1570dc93a99a6ed62c5c3db4537d2737cb6b6d4c2583bf6ce724187f59_sbicon.png`},sidebar_icon_2x:{localPath:`mock-media/gog/1242384383/images/sidebar_icon_2x.png`,remoteUrl:`https://images-2.gog-statics.com/bea15b1570dc93a99a6ed62c5c3db4537d2737cb6b6d4c2583bf6ce724187f59_sbicon_2x.png`},notification_av:{localPath:`mock-media/gog/1242384383/images/notification_av.png`,remoteUrl:`https://images-2.gog-statics.com/bea15b1570dc93a99a6ed62c5c3db4537d2737cb6b6d4c2583bf6ce724187f59_menu_notification_av.png`},notification_av_2x:{localPath:`mock-media/gog/1242384383/images/notification_av_2x.png`,remoteUrl:`https://images-2.gog-statics.com/bea15b1570dc93a99a6ed62c5c3db4537d2737cb6b6d4c2583bf6ce724187f59_menu_notification_av2.png`},logo:{localPath:`mock-media/gog/1242384383/images/logo.png`,remoteUrl:`https://images.gog-statics.com/7e61ea9a466f67a792c2c905aaa1e4c4f2e5a68ed10a063dedd10be9ff20005b.png`},glx_logo:{localPath:`mock-media/gog/1242384383/images/glx_logo.jpg`,remoteUrl:`https://images-3.gog-statics.com/584f5d8883c707f2c1c8a0e47c91174b4269b1c2748e2241d3df42739339d5af_glx_logo.jpg`},glx_logo_2x:{localPath:`mock-media/gog/1242384383/images/glx_logo_2x.jpg`,remoteUrl:`https://images-1.gog-statics.com/584f5d8883c707f2c1c8a0e47c91174b4269b1c2748e2241d3df42739339d5af_glx_logo_2x.jpg`},box_art:{localPath:`mock-media/gog/1242384383/images/box_art.jpg`,remoteUrl:`https://images.gog-statics.com/b172d5a7075eedcc35fd7d5b0b7c0b7a1935fa52792b68224f94a6edfb82e5ff.jpg`},product_card:{localPath:`mock-media/gog/1242384383/images/product_card.png`,remoteUrl:`https://images.gog-statics.com/584f5d8883c707f2c1c8a0e47c91174b4269b1c2748e2241d3df42739339d5af_product_630_2x.png`},background:{localPath:`mock-media/gog/1242384383/images/background.jpg`,remoteUrl:`https://images.gog-statics.com/c75d43d1ca6bbf8ee02addf8e4434c5622c64f0b28d75c2416413cf323055868.jpg`},galaxy_background:{localPath:`mock-media/gog/1242384383/images/galaxy_background.jpg`,remoteUrl:`https://images.gog-statics.com/8f29043db21026bfa51ebc691badcaf755f76ccdd7e077a5262e412eba5b42a4.jpg`}},screenshots:[{index:1,localPath:`mock-media/gog/1242384383/screenshots/01.jpg`,remoteUrl:`https://images.gog-statics.com/45e7723f34f2252bca4c188b641fcf24503193aa9716e76a8b46a59d31230945_1600.jpg`},{index:2,localPath:`mock-media/gog/1242384383/screenshots/02.jpg`,remoteUrl:`https://images.gog-statics.com/d20e95900beaa6fee70a431ecb3ce562aacbc1eefe8950579ceb66d84f90534c_1600.jpg`},{index:3,localPath:`mock-media/gog/1242384383/screenshots/03.jpg`,remoteUrl:`https://images.gog-statics.com/040658a2143c3ad49ec24ceb37649005ac2865675c1ea4e7ed35a751de420746_1600.jpg`},{index:4,localPath:`mock-media/gog/1242384383/screenshots/04.jpg`,remoteUrl:`https://images.gog-statics.com/672cec22c869b977e7842bb8556c8f098fa04bead3a62b463c3fd390952b7887_1600.jpg`},{index:5,localPath:`mock-media/gog/1242384383/screenshots/05.jpg`,remoteUrl:`https://images.gog-statics.com/1e49b76ac80380109ba2b4f1bbc1a6d632e3530ab059fb27022cbff1918d05ee_1600.jpg`},{index:6,localPath:`mock-media/gog/1242384383/screenshots/06.jpg`,remoteUrl:`https://images.gog-statics.com/f55de8fb0ce4b15d86851bf1eb9a9d1e352784812122b28691ddbc1127a70823_1600.jpg`},{index:7,localPath:`mock-media/gog/1242384383/screenshots/07.jpg`,remoteUrl:`https://images.gog-statics.com/075c9b7321f6652d663ad73807edb5030ab43ce57d61c6c09e1c91e6146221d7_1600.jpg`},{index:8,localPath:`mock-media/gog/1242384383/screenshots/08.jpg`,remoteUrl:`https://images.gog-statics.com/a930859a82ba6672acb30303d972efe030df0ce0669fc3ca99ce1dc56b044c0d_1600.jpg`},{index:9,localPath:`mock-media/gog/1242384383/screenshots/09.jpg`,remoteUrl:`https://images.gog-statics.com/599827659ade67abaf4ae83b94b5f58f22241dfe0330a706bbf0082a6a057148_1600.jpg`},{index:10,localPath:`mock-media/gog/1242384383/screenshots/10.jpg`,remoteUrl:`https://images.gog-statics.com/d5454e7ef5a2ad49de0a93640d646e7b9177d048a559c723132dd5836a38beda_1600.jpg`},{index:11,localPath:`mock-media/gog/1242384383/screenshots/11.jpg`,remoteUrl:`https://images.gog-statics.com/c886bd844728ee420b49f97ced2a64ea9494811c8cdd46ebffc222e9bdd9ab71_1600.jpg`},{index:12,localPath:`mock-media/gog/1242384383/screenshots/12.jpg`,remoteUrl:`https://images.gog-statics.com/8a419736463d92c8104cf1cad183e24be0327814bc4b767e0ee952616de0e8b5_1600.jpg`},{index:13,localPath:`mock-media/gog/1242384383/screenshots/13.jpg`,remoteUrl:`https://images.gog-statics.com/1d07cc9a2088a501c81827aabf46dc370f378f32b5ea84e64a66a1a0e8a92100_1600.jpg`},{index:14,localPath:`mock-media/gog/1242384383/screenshots/14.jpg`,remoteUrl:`https://images.gog-statics.com/58eee5399bb1f81faf275ef062ee6434be3af9940af0785dcd93da6e07808dd9_1600.jpg`},{index:15,localPath:`mock-media/gog/1242384383/screenshots/15.jpg`,remoteUrl:`https://images.gog-statics.com/2baec193343e54dc8e6d2eccc30e6cd09be3b766f1e12962270b7c4de6add7f6_1600.jpg`},{index:16,localPath:`mock-media/gog/1242384383/screenshots/16.jpg`,remoteUrl:`https://images.gog-statics.com/fe8de6c2bf5c323f5173bf063d5263484feeb556e1fd06fe5343f091297a4fd2_1600.jpg`},{index:17,localPath:`mock-media/gog/1242384383/screenshots/17.jpg`,remoteUrl:`https://images.gog-statics.com/faf701925493eabe4213f024b8b5091cc215ef6d60cfaa11e60828a6f3ba3b17_1600.jpg`}],videos:[{index:1,provider:`youtube`,videoId:`BLXBi_cnxec`,watchUrl:`https://www.youtube.com/watch?v=BLXBi_cnxec`,embedUrl:`https://www.youtube.com/embed/BLXBi_cnxec?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1242384383/videos/thumb_01.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/BLXBi_cnxec/hqdefault.jpg`}],ambientVideo:{localPath:`mock-media/gog/1242384383/videos/ambient_30s.mp4`,youtubeId:`BLXBi_cnxec`,embedUrl:`https://www.youtube.com/embed/BLXBi_cnxec?rel=0&modestbranding=1`,hasLocalFile:!0,clipSeconds:30}},{id:`gog-2040865409`,gogId:`2040865409`,slug:`the_alters_deluxe_edition`,title:`The Alters: Deluxe Edition`,releaseDate:`2025-06-13T13:55:00+0200`,developers:[`11 bit studios`],publishers:[`11 bit studios`],descriptionLead:`Dive into an emotional sci-fi story and alter your experience even further, with the Deluxe Edition of the game.\r

\r
\r
\r
 \r

\r
\r
\r
This inspiring collection includes:\r

\r
\r
\r
 \r

\r
\r
	• The Alters
\r
	• The Alters: Last Variable DLC
\r
	• The Alters: Deluxe Outfits
\r
	• The Alters: Original Soundtrack
\r
The Alters\r
\r
 \r

\r
\r
\r
Explore an emotional sci-fi game with a unique blend of survival, adventure, and base-building elements. Help Jan Dolski, the sole survivor of an ill-fated space expedition, create alternative versions of himself to escape a hostile planet and tackle personal turmoils with this unconventional crew.\r

\r
The Alters: Last Variable\r
\r
 \r

\r
\r
\r
Continue Jan Scientist's story as he stays behind to unlock the planet's secrets. Build an underground base, assemble a crew of specialised Scientist alters, master Terraformation, invent new technologies, and conduct research that could define a legacy.\r

\r
The Alters: Deluxe Outfits\r
\r
 \r

\r
\r
\r
Your journey across an inhospitable alien planet can gain neat, unexpected colors. Choose alternative, gold- and silver-embellished versions of the main character’s tracksuit and spacesuit for your Alters, and bring a futuristic, reflective look to their wardrobe.\r

\r
The Alters: Original Soundtrack\r
\r
 \r

\r
\r
\r
Set out on a space expedition with sounds of mystery intertwined with deep personal questions. In The Alters, award-winning composer Piotr Musiał joins forces with 11 bit studios to deliver a music score (MP3 and WAV formats) that will shake you to the core.`,descriptionFull:`Dive into an emotional sci-fi story and alter your experience even further, with the Deluxe Edition of the game.\r

\r
\r
\r
 \r

\r
\r
\r
This inspiring collection includes:\r

\r
\r
\r
 \r

\r
\r
	• The Alters
\r
	• The Alters: Last Variable DLC
\r
	• The Alters: Deluxe Outfits
\r
	• The Alters: Original Soundtrack
\r
The Alters\r
\r
 \r

\r
\r
\r
Explore an emotional sci-fi game with a unique blend of survival, adventure, and base-building elements. Help Jan Dolski, the sole survivor of an ill-fated space expedition, create alternative versions of himself to escape a hostile planet and tackle personal turmoils with this unconventional crew.\r

\r
The Alters: Last Variable\r
\r
 \r

\r
\r
\r
Continue Jan Scientist's story as he stays behind to unlock the planet's secrets. Build an underground base, assemble a crew of specialised Scientist alters, master Terraformation, invent new technologies, and conduct research that could define a legacy.\r

\r
The Alters: Deluxe Outfits\r
\r
 \r

\r
\r
\r
Your journey across an inhospitable alien planet can gain neat, unexpected colors. Choose alternative, gold- and silver-embellished versions of the main character’s tracksuit and spacesuit for your Alters, and bring a futuristic, reflective look to their wardrobe.\r

\r
The Alters: Original Soundtrack\r
\r
 \r

\r
\r
\r
Set out on a space expedition with sounds of mystery intertwined with deep personal questions. In The Alters, award-winning composer Piotr Musiał joins forces with 11 bit studios to deliver a music score (MP3 and WAV formats) that will shake you to the core.`,whatsCool:``,copyrights:`This game may contain content not appropriate for all ages (e.g. realistic violence, blood, use of tobacco, consumption of alcohol, mention of illegal drugs, crude language).\r
<br><br>\r
11 BIT STUDIOS®, THE ALTERS® are registered trademarks of 11 BIT STUDIOS S.A.<br>\r
© 11 BIT STUDIOS S.A. All other marks and trademarks are the property of their respective owners. All rights reserved.`,sizeMb:0,tags:[`Adventure`,`Building`,`Survival`],features:[`Achievements`,`Cloud saves`,`Controller support`,`Overlay`,`Single-player`],properties:[`Adventure`,`Story Rich`,`Atmospheric`,`Exploration`,`Sci-fi`,`Simulation`,`Science`,`Third Person`,`Management`,`OST`,`Survival`,`Resource Management`,`Building`,`Space`,`Crafting`,`Base Building`,`Emotional`,`Psychological`,`Philosophical`],supportedOs:[`windows`],localizations:[{code:`cn`,name:`Chinese Simplified`,audio:!1,text:!0},{code:`en`,name:`English`,audio:!0,text:!0},{code:`fr`,name:`French`,audio:!1,text:!0},{code:`de`,name:`German`,audio:!1,text:!0},{code:`jp`,name:`Japanese`,audio:!1,text:!0},{code:`ko`,name:`Korean`,audio:!1,text:!0},{code:`pl`,name:`Polish`,audio:!1,text:!0},{code:`br`,name:`Portuguese (Brazilian)`,audio:!1,text:!0},{code:`ru`,name:`Russian`,audio:!1,text:!0},{code:`es`,name:`Spanish`,audio:!1,text:!0},{code:`tr`,name:`Turkish`,audio:!1,text:!0},{code:`uk`,name:`Ukrainian`,audio:!1,text:!0}],ageRatings:[],dlcs:[],bonuses:[{id:100435,name:`Deluxe Outfits`,type:`game add-ons`},{id:100438,name:`Last Variable DLC`,type:`game add-ons`}],installers:[],changelog:``,storeUrl:`https://www.gog.com/en/game/the_alters_deluxe_edition`,assets:{icon:{localPath:`mock-media/gog/2040865409/images/icon.png`,remoteUrl:`https://images.gog-statics.com/1d3c42a492c349a2571abc7a3a53d07a84c949b134f25e7af001a62d4805399e.png`},sidebar_icon:{localPath:`mock-media/gog/2040865409/images/sidebar_icon.png`,remoteUrl:`https://images-4.gog-statics.com/1d3c42a492c349a2571abc7a3a53d07a84c949b134f25e7af001a62d4805399e_sbicon.png`},sidebar_icon_2x:{localPath:`mock-media/gog/2040865409/images/sidebar_icon_2x.png`,remoteUrl:`https://images-4.gog-statics.com/1d3c42a492c349a2571abc7a3a53d07a84c949b134f25e7af001a62d4805399e_sbicon_2x.png`},notification_av:{localPath:`mock-media/gog/2040865409/images/notification_av.png`,remoteUrl:`https://images-3.gog-statics.com/1d3c42a492c349a2571abc7a3a53d07a84c949b134f25e7af001a62d4805399e_menu_notification_av.png`},notification_av_2x:{localPath:`mock-media/gog/2040865409/images/notification_av_2x.png`,remoteUrl:`https://images-3.gog-statics.com/1d3c42a492c349a2571abc7a3a53d07a84c949b134f25e7af001a62d4805399e_menu_notification_av2.png`},logo:{localPath:`mock-media/gog/2040865409/images/logo.png`,remoteUrl:`https://images.gog-statics.com/da537547a46466a01af4da507db222e8091a1b256becfd3b28218695c39a89e6.png`},glx_logo:{localPath:`mock-media/gog/2040865409/images/glx_logo.jpg`,remoteUrl:`https://images-4.gog-statics.com/211e263d6c45fa3a9a6f3ca9ee299d27ee289403a601fa7b7de72fa8c20bf7c9_glx_logo.jpg`},glx_logo_2x:{localPath:`mock-media/gog/2040865409/images/glx_logo_2x.jpg`,remoteUrl:`https://images-2.gog-statics.com/211e263d6c45fa3a9a6f3ca9ee299d27ee289403a601fa7b7de72fa8c20bf7c9_glx_logo_2x.jpg`},box_art:{localPath:`mock-media/gog/2040865409/images/box_art.jpg`,remoteUrl:`https://images.gog-statics.com/6883a9d93beceee0e525586176d67d10175ee702428163dd101c90aab8fd1222.jpg`},product_card:{localPath:`mock-media/gog/2040865409/images/product_card.png`,remoteUrl:`https://images.gog-statics.com/211e263d6c45fa3a9a6f3ca9ee299d27ee289403a601fa7b7de72fa8c20bf7c9_product_630_2x.png`},background:{localPath:`mock-media/gog/2040865409/images/background.jpg`,remoteUrl:`https://images.gog-statics.com/e574eb142befc0bb077fffcc87b1ad4838d484ccbbff7498b385b747db1925da.jpg`},galaxy_background:{localPath:`mock-media/gog/2040865409/images/galaxy_background.jpg`,remoteUrl:`https://images.gog-statics.com/81f2919750d0e4eec248747b3d5d11f6e9f4661ec993eb9767fb12332e6c6575.jpg`}},screenshots:[{index:1,localPath:`mock-media/gog/2040865409/screenshots/01.jpg`,remoteUrl:`https://images.gog-statics.com/961b68be2d6934aae0517360a3f8bb90c7be3b28b30b79d60d824fc8172f13c8_1600.jpg`},{index:2,localPath:`mock-media/gog/2040865409/screenshots/02.jpg`,remoteUrl:`https://images.gog-statics.com/a70bd47d2429f43ebff20041fbccdd46bdb0dc75f353a8953e54c1fe68ba4549_1600.jpg`},{index:3,localPath:`mock-media/gog/2040865409/screenshots/03.jpg`,remoteUrl:`https://images.gog-statics.com/2302f7f37ee1613075780dc1b0c26c75928b5d0eaf62c05698237a61be31dc32_1600.jpg`},{index:4,localPath:`mock-media/gog/2040865409/screenshots/04.jpg`,remoteUrl:`https://images.gog-statics.com/f0acfbd94f6f58a06e435c04efa68a55c30818f36891b92a3593ce8c12ac51d3_1600.jpg`},{index:5,localPath:`mock-media/gog/2040865409/screenshots/05.jpg`,remoteUrl:`https://images.gog-statics.com/e5a558ec4f6351d88e4d150eadec8a310645da1a9d374e566d91a90d1256df59_1600.jpg`},{index:6,localPath:`mock-media/gog/2040865409/screenshots/06.jpg`,remoteUrl:`https://images.gog-statics.com/714edaa582678cc443667aa4c40ae397fb7d0233807b29f1151c1341edecd457_1600.jpg`},{index:7,localPath:`mock-media/gog/2040865409/screenshots/07.jpg`,remoteUrl:`https://images.gog-statics.com/ccc191d25573fbb4846e61000a4bbb1bcd2064c1ccc97b3874ac3555fd0a4e61_1600.jpg`},{index:8,localPath:`mock-media/gog/2040865409/screenshots/08.jpg`,remoteUrl:`https://images.gog-statics.com/607b21b8166c237f9f6359ef82c823e14adab1f58df5cb656daa82c0b8330863_1600.jpg`},{index:9,localPath:`mock-media/gog/2040865409/screenshots/09.jpg`,remoteUrl:`https://images.gog-statics.com/a3f701e4fa7a245d65cac67ef3599844a056d99bcd665327e50902f5b0ae2dcc_1600.jpg`},{index:10,localPath:`mock-media/gog/2040865409/screenshots/10.jpg`,remoteUrl:`https://images.gog-statics.com/51d8ebef7fd2506124ac95ac4fdc94ff8bfd03f2f34c288ace5755b674f75b64_1600.jpg`},{index:11,localPath:`mock-media/gog/2040865409/screenshots/11.jpg`,remoteUrl:`https://images.gog-statics.com/d9d1f9ceb583884eed74564bb6998e83dc28fdd146fa9963639df597262edaf6_1600.jpg`}],videos:[{index:1,provider:`youtube`,videoId:`pPRqJCs_BH0`,watchUrl:`https://www.youtube.com/watch?v=pPRqJCs_BH0`,embedUrl:`https://www.youtube.com/embed/pPRqJCs_BH0?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/2040865409/videos/thumb_01.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/pPRqJCs_BH0/hqdefault.jpg`},{index:2,provider:`youtube`,videoId:`qBcLNDWidQI`,watchUrl:`https://www.youtube.com/watch?v=qBcLNDWidQI`,embedUrl:`https://www.youtube.com/embed/qBcLNDWidQI?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/2040865409/videos/thumb_02.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/qBcLNDWidQI/hqdefault.jpg`},{index:3,provider:`youtube`,videoId:`r7wAn1affCo`,watchUrl:`https://www.youtube.com/watch?v=r7wAn1affCo`,embedUrl:`https://www.youtube.com/embed/r7wAn1affCo?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/2040865409/videos/thumb_03.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/r7wAn1affCo/hqdefault.jpg`},{index:4,provider:`youtube`,videoId:`3Ce5kduNST0`,watchUrl:`https://www.youtube.com/watch?v=3Ce5kduNST0`,embedUrl:`https://www.youtube.com/embed/3Ce5kduNST0?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/2040865409/videos/thumb_04.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/3Ce5kduNST0/hqdefault.jpg`}],ambientVideo:{localPath:`mock-media/gog/2040865409/videos/ambient_30s.mp4`,youtubeId:`pPRqJCs_BH0`,embedUrl:`https://www.youtube.com/embed/pPRqJCs_BH0?rel=0&modestbranding=1`,hasLocalFile:!0,clipSeconds:30}},{id:`gog-1182943037`,gogId:`1182943037`,slug:`kingdom_come_deliverance_royal_edition`,title:`Kingdom Come: Deliverance Royal Edition`,releaseDate:`2019-05-28T18:45:00+0200`,developers:[`Warhorse Studios`],publishers:[`Deep Silver`],descriptionLead:`The Kingdom Come: Deliverance Royal Edition contains award-winning Kingdom Come: Deliverance and all released DLCs.

• Kingdom Come: Deliverance
 You're Henry, the son of a blacksmith. Thrust into a raging civil war, you watch helplessly as invaders storm your village and slaughter your friends and family.\xA0 Narrowly escaping the brutal attack, you grab your sword to fight back. Avenge the death of your parents and help repel the invading forces!

• Treasures of the Past
 Treasure maps of the lords banished by King Sigismund of Hungary, leading to the hidden treasures of those patriots, bandits and schemers.

• From the Ashes
 As a newly appointed bailiff, you must decide what buildings to erect and what people to bring in, and you must also settle disputes between the villagers. Each building is unique and comes with its own upgrades, material and labour requirements, so you will face some difficult decisions.\xA0

• The Amorous Adventures of Bold Sir Hans Capon
\xA0The quest DLC revolves around his attempts to woo the fairest maid he has ever set eyes upon, and his success will not depend only on his own mastery of the art of love – it’s also up to his trusty wingman, you - Henry, to ensure that The Amorous Adventures of Bold Sir Hans Capon come to a happy end!

• Band of Bastards
 Kingdom Come: Deliverance's third DLC focuses on combat and minor skirmishes. Sir Radzig's old enemies are pillaging his estates, so he enlists the help of an old acquaintance, Kuno of Rychwald, the leader of an infamous mercenary band. Naturally, they need a guide, and who better for the job than Henry?

• A Woman's Lot
 Armed with fortitude and dignity, she faces the coming days with a smile on her lips. And since God moves in mysterious ways, none of us can know the lot we shall have to bear. But it is often those of whom we least expect it who encounter an extraordinary destiny...`,descriptionFull:`The Kingdom Come: Deliverance Royal Edition contains award-winning Kingdom Come: Deliverance and all released DLCs.

• Kingdom Come: Deliverance
 You're Henry, the son of a blacksmith. Thrust into a raging civil war, you watch helplessly as invaders storm your village and slaughter your friends and family.\xA0 Narrowly escaping the brutal attack, you grab your sword to fight back. Avenge the death of your parents and help repel the invading forces!

• Treasures of the Past
 Treasure maps of the lords banished by King Sigismund of Hungary, leading to the hidden treasures of those patriots, bandits and schemers.

• From the Ashes
 As a newly appointed bailiff, you must decide what buildings to erect and what people to bring in, and you must also settle disputes between the villagers. Each building is unique and comes with its own upgrades, material and labour requirements, so you will face some difficult decisions.\xA0

• The Amorous Adventures of Bold Sir Hans Capon
\xA0The quest DLC revolves around his attempts to woo the fairest maid he has ever set eyes upon, and his success will not depend only on his own mastery of the art of love – it’s also up to his trusty wingman, you - Henry, to ensure that The Amorous Adventures of Bold Sir Hans Capon come to a happy end!

• Band of Bastards
 Kingdom Come: Deliverance's third DLC focuses on combat and minor skirmishes. Sir Radzig's old enemies are pillaging his estates, so he enlists the help of an old acquaintance, Kuno of Rychwald, the leader of an infamous mercenary band. Naturally, they need a guide, and who better for the job than Henry?

• A Woman's Lot
 Armed with fortitude and dignity, she faces the coming days with a smile on her lips. And since God moves in mysterious ways, none of us can know the lot we shall have to bear. But it is often those of whom we least expect it who encounter an extraordinary destiny...

• product_feature_1182943037`,whatsCool:`product_feature_1182943037`,copyrights:`© 2019 Warhorse Studios s.r.o., Kingdom Come: Deliverance® is trademark of Warhorse Studios s.r.o. All rights reserved.
<br>
Prime Matter is a division of Koch Media GmbH, Austria. Prime Matter and its respective logos are trademarks of Koch Media GmbH`,sizeMb:0,tags:[`Role-playing`,`Adventure`,`Historical`],features:[`Achievements`,`Cloud saves`,`Controller support`,`Overlay`,`Single-player`],properties:[`Adventure`,`Story Rich`,`Atmospheric`,`Role-playing`,`First-Person`,`Choices Matter`,`Great Soundtrack`,`Open World`,`Nudity`,`Historical`,`Medieval`,`Realistic`,`Choose Your Own Adventure`],supportedOs:[`windows`],localizations:[{code:`cn`,name:`Chinese Simplified`,audio:!1,text:!0},{code:`cz`,name:`Czech`,audio:!0,text:!0},{code:`en`,name:`English`,audio:!0,text:!0},{code:`fr`,name:`French`,audio:!0,text:!0},{code:`de`,name:`German`,audio:!0,text:!0},{code:`it`,name:`Italian`,audio:!1,text:!0},{code:`jp`,name:`Japanese`,audio:!0,text:!0},{code:`ko`,name:`Korean`,audio:!1,text:!0},{code:`pl`,name:`Polish`,audio:!1,text:!0},{code:`pt`,name:`Portuguese`,audio:!1,text:!0},{code:`br`,name:`Portuguese (Brazilian)`,audio:!1,text:!0},{code:`ru`,name:`Russian`,audio:!1,text:!0},{code:`es`,name:`Spanish`,audio:!1,text:!0},{code:`tr`,name:`Turkish`,audio:!1,text:!0},{code:`uk`,name:`Ukrainian`,audio:!1,text:!0}],ageRatings:[],dlcs:[{id:`1201995925`,title:`Kingdom Come: Deliverance – From the Ashes`,slug:`kingdom_come_deliverance_from_the_ashes`},{id:`1300320746`,title:`Kingdom Come: Deliverance - Treasures of the Past`,slug:`kingdom_come_deliverance_treasures_of_the_past`},{id:`1336069439`,title:`Kingdom Come: Deliverance – The Amorous Adventures of Bold Sir Hans Capon`,slug:`kingdom_come_deliverance_the_amorous_adventures_of_bold_sir_hans_capon`},{id:`1460218995`,title:`Kingdom Come: Deliverance – A Woman's Lot`,slug:`kingdom_come_deliverance_a_womans_lot`},{id:`1957357825`,title:`Kingdom Come: Deliverance – Band of Bastards`,slug:`kingdom_come_deliverance_band_of_bastards`}],bonuses:[],installers:[],changelog:``,storeUrl:`https://www.gog.com/en/game/kingdom_come_deliverance_royal_edition`,assets:{icon:{localPath:`mock-media/gog/1182943037/images/icon.png`,remoteUrl:`https://images.gog-statics.com/52632ebdaf2202f105e9de264baba28f91be9f4509f5038ee170c10707c9fd3e.png`},sidebar_icon:{localPath:`mock-media/gog/1182943037/images/sidebar_icon.png`,remoteUrl:`https://images-3.gog-statics.com/52632ebdaf2202f105e9de264baba28f91be9f4509f5038ee170c10707c9fd3e_sbicon.png`},sidebar_icon_2x:{localPath:`mock-media/gog/1182943037/images/sidebar_icon_2x.png`,remoteUrl:`https://images-4.gog-statics.com/52632ebdaf2202f105e9de264baba28f91be9f4509f5038ee170c10707c9fd3e_sbicon_2x.png`},notification_av:{localPath:`mock-media/gog/1182943037/images/notification_av.png`,remoteUrl:`https://images-1.gog-statics.com/52632ebdaf2202f105e9de264baba28f91be9f4509f5038ee170c10707c9fd3e_menu_notification_av.png`},notification_av_2x:{localPath:`mock-media/gog/1182943037/images/notification_av_2x.png`,remoteUrl:`https://images-1.gog-statics.com/52632ebdaf2202f105e9de264baba28f91be9f4509f5038ee170c10707c9fd3e_menu_notification_av2.png`},logo:{localPath:`mock-media/gog/1182943037/images/logo.png`,remoteUrl:`https://images.gog-statics.com/37a38f1b8c5effc5d407eb88670138453ce8fb52ff68511a1dd151c2a31adff4.png`},glx_logo:{localPath:`mock-media/gog/1182943037/images/glx_logo.jpg`,remoteUrl:`https://images-3.gog-statics.com/5e94ea37d9b60f625402695a729688e8c408de76ce4d856d842c50684491eab4_glx_logo.jpg`},glx_logo_2x:{localPath:`mock-media/gog/1182943037/images/glx_logo_2x.jpg`,remoteUrl:`https://images-2.gog-statics.com/5e94ea37d9b60f625402695a729688e8c408de76ce4d856d842c50684491eab4_glx_logo_2x.jpg`},box_art:{localPath:`mock-media/gog/1182943037/images/box_art.jpg`,remoteUrl:`https://images.gog-statics.com/99fd5e3bb1e97f7ae810177ab3260f3c65023ae473339a499b0fdbc354f64f57.jpg`},product_card:{localPath:`mock-media/gog/1182943037/images/product_card.png`,remoteUrl:`https://images.gog-statics.com/5e94ea37d9b60f625402695a729688e8c408de76ce4d856d842c50684491eab4_product_630_2x.png`},background:{localPath:`mock-media/gog/1182943037/images/background.jpg`,remoteUrl:`https://images.gog-statics.com/3c33f6fddc7d9c43fdb06870172bbebc4e429c13532f001bfec9917c35cc637d.jpg`},galaxy_background:{localPath:`mock-media/gog/1182943037/images/galaxy_background.jpg`,remoteUrl:`https://images.gog-statics.com/cfb9dd971bc5041c24d893ea7f255112e7fdb909d35c60c8d302a3c923a83629.jpg`}},screenshots:[{index:1,localPath:`mock-media/gog/1182943037/screenshots/01.jpg`,remoteUrl:`https://images.gog-statics.com/0208b773b2c703c5ebe54f715b6a35200dc33c4b205787963316928647220758_1600.jpg`},{index:2,localPath:`mock-media/gog/1182943037/screenshots/02.jpg`,remoteUrl:`https://images.gog-statics.com/5187c11e155cb40e221a0891d9bd010d6a32dbe556143408cebb599b8779c935_1600.jpg`},{index:3,localPath:`mock-media/gog/1182943037/screenshots/03.jpg`,remoteUrl:`https://images.gog-statics.com/8bbefd25b00b48857c43bbfbf66bc080ca75ff67406275f44a3827a0a79ebf9a_1600.jpg`},{index:4,localPath:`mock-media/gog/1182943037/screenshots/04.jpg`,remoteUrl:`https://images.gog-statics.com/d1fbc8d6d7e1f019e0555d374d27f51442b1c120d9c3f06ae04664c5e14483d0_1600.jpg`},{index:5,localPath:`mock-media/gog/1182943037/screenshots/05.jpg`,remoteUrl:`https://images.gog-statics.com/44d45ee2362ecfb265239ab7315f284809bee550ce155a6f7993ee3c2925eb6e_1600.jpg`},{index:6,localPath:`mock-media/gog/1182943037/screenshots/06.jpg`,remoteUrl:`https://images.gog-statics.com/206b81b29784ae4a856f226b31ba859d452745ec3d15e5a653e1cceeb15e8d52_1600.jpg`},{index:7,localPath:`mock-media/gog/1182943037/screenshots/07.jpg`,remoteUrl:`https://images.gog-statics.com/3421dae0bf774f151e20dc0b80f096c314fda9a5b88b16fdcb6b954848516d70_1600.jpg`},{index:8,localPath:`mock-media/gog/1182943037/screenshots/08.jpg`,remoteUrl:`https://images.gog-statics.com/1b7c9d331770e38310e7131439e75b90968247429e52f9f7b4612ec948a5f63c_1600.jpg`},{index:9,localPath:`mock-media/gog/1182943037/screenshots/09.jpg`,remoteUrl:`https://images.gog-statics.com/2c334c0fa3630ebb1a7585d221516c975107f047528e973ce999456d70180dc9_1600.jpg`},{index:10,localPath:`mock-media/gog/1182943037/screenshots/10.jpg`,remoteUrl:`https://images.gog-statics.com/87f609692801b58dae182e85e5ee271244f9f74fb460caa3921aec1f4c029223_1600.jpg`},{index:11,localPath:`mock-media/gog/1182943037/screenshots/11.jpg`,remoteUrl:`https://images.gog-statics.com/63249bf05e219016e38840c182387c68c3514b5eb32dff30517b755332c0cf8d_1600.jpg`},{index:12,localPath:`mock-media/gog/1182943037/screenshots/12.jpg`,remoteUrl:`https://images.gog-statics.com/8576e3a90e71acba8bccb8ca28b61e0c35816c09dde8c1eafc484c4bcf5b58e5_1600.jpg`}],videos:[{index:1,provider:`youtube`,videoId:`Iw48zbwdDB4`,watchUrl:`https://www.youtube.com/watch?v=Iw48zbwdDB4`,embedUrl:`https://www.youtube.com/embed/Iw48zbwdDB4?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1182943037/videos/thumb_01.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/Iw48zbwdDB4/hqdefault.jpg`},{index:2,provider:`youtube`,videoId:`bROR2qInJrQ`,watchUrl:`https://www.youtube.com/watch?v=bROR2qInJrQ`,embedUrl:`https://www.youtube.com/embed/bROR2qInJrQ?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1182943037/videos/thumb_02.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/bROR2qInJrQ/hqdefault.jpg`},{index:3,provider:`youtube`,videoId:`PXG27A74TBQ`,watchUrl:`https://www.youtube.com/watch?v=PXG27A74TBQ`,embedUrl:`https://www.youtube.com/embed/PXG27A74TBQ?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1182943037/videos/thumb_03.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/PXG27A74TBQ/hqdefault.jpg`},{index:4,provider:`youtube`,videoId:`svCP6vRaPmg`,watchUrl:`https://www.youtube.com/watch?v=svCP6vRaPmg`,embedUrl:`https://www.youtube.com/embed/svCP6vRaPmg?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1182943037/videos/thumb_04.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/svCP6vRaPmg/hqdefault.jpg`}],ambientVideo:{localPath:`mock-media/gog/1182943037/videos/ambient_30s.mp4`,youtubeId:`Iw48zbwdDB4`,embedUrl:`https://www.youtube.com/embed/Iw48zbwdDB4?rel=0&modestbranding=1`,hasLocalFile:!0,clipSeconds:30}},{id:`gog-1485720934`,gogId:`1485720934`,slug:`kingdom_come_deliverance_ii_royal_edition`,title:`Kingdom Come: Deliverance II Royal Edition`,releaseDate:`2025-03-28T14:50:00+0100`,developers:[`Warhorse Studios`],publishers:[`Deep Silver`],descriptionLead:`Live a life medieval with the unforgettable RPG experience of Kingdom Come: Deliverance II. Immerse yourself in a thrilling adventure - through the eyes of Henry - as you embark on a quest of epic proportions.

The Royal Edition includes the base game, all the exciting story DLC and additional expansion sets to make your Middle Ages journey truly unforgettable.

Kingdom Come: Deliverance II Royal Edition contains:

• Gallant Huntsman’s Kit

• Shields of Seasons Passing

• The Lion’s Crest

• Brushes with Death

• Legacy of the Forge

• Mysteria Ecclesiae

PLAION’s Player Account system\xA0Prism Ray Online Services (“PROS”)\xA0is not implemented in the GOG version of Kingdom Come: Deliverance II. As such, any bonus content that relies on PROS to unlock will not be available in the GOG version.`,descriptionFull:`Live a life medieval with the unforgettable RPG experience of Kingdom Come: Deliverance II. Immerse yourself in a thrilling adventure - through the eyes of Henry - as you embark on a quest of epic proportions.

The Royal Edition includes the base game, all the exciting story DLC and additional expansion sets to make your Middle Ages journey truly unforgettable.

Kingdom Come: Deliverance II Royal Edition contains:

• Gallant Huntsman’s Kit

• Shields of Seasons Passing

• The Lion’s Crest

• Brushes with Death

• Legacy of the Forge

• Mysteria Ecclesiae

PLAION’s Player Account system\xA0Prism Ray Online Services (“PROS”)\xA0is not implemented in the GOG version of Kingdom Come: Deliverance II. As such, any bonus content that relies on PROS to unlock will not be available in the GOG version.

• product_feature_1485720934`,whatsCool:`product_feature_1485720934`,copyrights:`© 2025 Warhorse Studios s.r.o. Published by Deep Silver. Deep Silver is a division of PLAION. Deep Silver and Plaion and their respective logos are trademarks of Plaion GmbH, Embracer Platz 1, 6604 Hoefen, Austria. Warhorse and Kingdom Come: Deliverance are registered trademarks of Warhorse Studios s.r.o. Portions of this software are included under license © 2019-2025 Crytek GmbH. All rights reserved. Crytek, Cryengine and their respective logos are trademarks of Crytek GmbH. All other trademarks, logos and copyrights are property of their respective owners. All rights reserved.`,sizeMb:0,tags:[`Historical`,`Adventure`,`Role-playing`],features:[`Achievements`,`Controller support`,`Single-player`],properties:[`Adventure`,`Story Rich`,`Atmospheric`,`Role-playing`,`Exploration`,`First-Person`,`Choices Matter`,`Open World`,`Historical`,`Medieval`,`Crafting`,`Realistic`],supportedOs:[`windows`],localizations:[{code:`cn`,name:`Chinese Simplified`,audio:!1,text:!0},{code:`zh`,name:`Chinese Traditional`,audio:!1,text:!0},{code:`cz`,name:`Czech`,audio:!0,text:!0},{code:`en`,name:`English`,audio:!0,text:!0},{code:`fr`,name:`French`,audio:!0,text:!0},{code:`de`,name:`German`,audio:!0,text:!0},{code:`it`,name:`Italian`,audio:!1,text:!0},{code:`jp`,name:`Japanese`,audio:!0,text:!0},{code:`ko`,name:`Korean`,audio:!1,text:!0},{code:`pl`,name:`Polish`,audio:!1,text:!0},{code:`br`,name:`Portuguese (Brazilian)`,audio:!1,text:!0},{code:`ru`,name:`Russian`,audio:!1,text:!0},{code:`es`,name:`Spanish`,audio:!0,text:!0},{code:`tr`,name:`Turkish`,audio:!1,text:!0},{code:`uk`,name:`Ukrainian`,audio:!1,text:!0}],ageRatings:[{system:`PEGI`,rating:`PEGI 18`,age:18,descriptors:[`Bad Language`,`Drugs`,`Violence`,`In-Game Purchases`]},{system:`ESRB`,rating:`Mature 17+`,age:17,descriptors:[`Intense Violence`,`Blood and Gore`,`Partial Nudity`,`Sexual Content`,`Strong Language`,`Use of Alcohol`,`Interactive Elements: In-Game Purchases`]},{system:`USK`,rating:`Not approved for young persons aged under 18`,age:18,descriptors:[]}],dlcs:[{id:`1223179941`,title:`Kingdom Come: Deliverance II - Gallant Huntsman's Kit`,slug:`kingdom_come_deliverance_ii_gallant_huntsmans_kit`},{id:`1340091827`,title:`Kingdom Come: Deliverance II - Mysteria Ecclesiae `,slug:`kingdom_come_deliverance_ii_mysteria_ecclesiae`},{id:`1427462703`,title:`Kingdom Come: Deliverance II - Voice pack - Japanese`,slug:`kingdom_come_deliverance_ii_voice_pack_japanese`},{id:`1485865958`,title:`Kingdom Come: Deliverance II - Voice pack - French`,slug:`kingdom_come_deliverance_ii_voice_pack_french`},{id:`1576730773`,title:`Kingdom Come: Deliverance II - Voice pack - German`,slug:`kingdom_come_deliverance_ii_voice_pack_german`},{id:`1712194210`,title:`Kingdom Come: Deliverance II - Voice pack – Spanish`,slug:`kingdom_come_deliverance_ii_voice_pack_spanish`},{id:`1741646252`,title:`Kingdom Come: Deliverance II - Voice pack - Czech`,slug:`kingdom_come_deliverance_ii_voice_pack_czech`},{id:`1774073357`,title:`Kingdom Come: Deliverance II - The Lion's Crest `,slug:`kingdom_come_deliverance_ii_the_lions_crest`},{id:`1816578202`,title:`Kingdom Come: Deliverance II - Legacy of the Forge `,slug:`kingdom_come_deliverance_ii_legacy_of_the_forge`},{id:`1893634777`,title:`Kingdom Come: Deliverance II - Brushes with Death`,slug:`kingdom_come_deliverance_ii_brushes_with_death`},{id:`2057803684`,title:`Kingdom Come: Deliverance II - Shields of Seasons Passing `,slug:`kingdom_come_deliverance_ii_shields_of_seasons_passing`}],bonuses:[],installers:[],changelog:``,storeUrl:`https://www.gog.com/en/game/kingdom_come_deliverance_ii_royal_edition`,assets:{icon:{localPath:`mock-media/gog/1485720934/images/icon.png`,remoteUrl:`https://images.gog-statics.com/29aa3744ca03bd9ee530022b3c27ba1b54fd55b8410039d7f09dc8647cc0830e.png`},icon_square:{localPath:`mock-media/gog/1485720934/images/icon_square.png`,remoteUrl:`https://images.gog-statics.com/98089587cbd7bbc0f7cf2898e42195ae3fb2971a3715b8102043acc66190620a.png`},sidebar_icon:{localPath:`mock-media/gog/1485720934/images/sidebar_icon.png`,remoteUrl:`https://images-1.gog-statics.com/29aa3744ca03bd9ee530022b3c27ba1b54fd55b8410039d7f09dc8647cc0830e_sbicon.png`},sidebar_icon_2x:{localPath:`mock-media/gog/1485720934/images/sidebar_icon_2x.png`,remoteUrl:`https://images-3.gog-statics.com/29aa3744ca03bd9ee530022b3c27ba1b54fd55b8410039d7f09dc8647cc0830e_sbicon_2x.png`},notification_av:{localPath:`mock-media/gog/1485720934/images/notification_av.png`,remoteUrl:`https://images-3.gog-statics.com/29aa3744ca03bd9ee530022b3c27ba1b54fd55b8410039d7f09dc8647cc0830e_menu_notification_av.png`},notification_av_2x:{localPath:`mock-media/gog/1485720934/images/notification_av_2x.png`,remoteUrl:`https://images-4.gog-statics.com/29aa3744ca03bd9ee530022b3c27ba1b54fd55b8410039d7f09dc8647cc0830e_menu_notification_av2.png`},logo:{localPath:`mock-media/gog/1485720934/images/logo.png`,remoteUrl:`https://images.gog-statics.com/e6448427222c7e63bf376518b9262773ac7187d5e41ad91c3389f3df7245c964.png`},glx_logo:{localPath:`mock-media/gog/1485720934/images/glx_logo.jpg`,remoteUrl:`https://images-3.gog-statics.com/326029a858e0e9add303ed2844ec5c460656e62fe4d70cf664868d46477d4f4c_glx_logo.jpg`},glx_logo_2x:{localPath:`mock-media/gog/1485720934/images/glx_logo_2x.jpg`,remoteUrl:`https://images-2.gog-statics.com/326029a858e0e9add303ed2844ec5c460656e62fe4d70cf664868d46477d4f4c_glx_logo_2x.jpg`},box_art:{localPath:`mock-media/gog/1485720934/images/box_art.jpg`,remoteUrl:`https://images.gog-statics.com/8b8b632cdfd9ab96c673ba9691043024372385eda1639b8dd33e4a529b62f1d8.jpg`},product_card:{localPath:`mock-media/gog/1485720934/images/product_card.png`,remoteUrl:`https://images.gog-statics.com/326029a858e0e9add303ed2844ec5c460656e62fe4d70cf664868d46477d4f4c_product_630_2x.png`},background:{localPath:`mock-media/gog/1485720934/images/background.jpg`,remoteUrl:`https://images.gog-statics.com/b512f61f53e736018039cd207a17025f7e9b07cc773b7ebfebdc32d99b4d2299.jpg`},galaxy_background:{localPath:`mock-media/gog/1485720934/images/galaxy_background.jpg`,remoteUrl:`https://images.gog-statics.com/97a6101969f6f44ad52f2f57a60a8fe373e65e4536933d5b346d77b8a175b143.jpg`}},screenshots:[{index:1,localPath:`mock-media/gog/1485720934/screenshots/01.jpg`,remoteUrl:`https://images.gog-statics.com/e9a8457099d4ae8109835ae3aef947e7c94558ab84a17fb5fedf4bf6a63a708b_1600.jpg`},{index:2,localPath:`mock-media/gog/1485720934/screenshots/02.jpg`,remoteUrl:`https://images.gog-statics.com/ba82dec4085b8912c751dcd0c6e6b3373e4394604b35278c112f4239eaded822_1600.jpg`},{index:3,localPath:`mock-media/gog/1485720934/screenshots/03.jpg`,remoteUrl:`https://images.gog-statics.com/48372fdc3a6982fbd9bb1f0aba4216ef2f9cac831031f0cb25be98644446059f_1600.jpg`},{index:4,localPath:`mock-media/gog/1485720934/screenshots/04.jpg`,remoteUrl:`https://images.gog-statics.com/e29847188050043f17e8e6d4f05c8488a3e36b697975818d15f8f217d6b64cc6_1600.jpg`},{index:5,localPath:`mock-media/gog/1485720934/screenshots/05.jpg`,remoteUrl:`https://images.gog-statics.com/c78fcdd4ec480aaf6a92baa0642ece3efd17523c6e53c8f95d545e16462f0352_1600.jpg`},{index:6,localPath:`mock-media/gog/1485720934/screenshots/06.jpg`,remoteUrl:`https://images.gog-statics.com/6bebfde34ade28a2e3079a8e0a95bcf946b77883a3d42a1fd49073f59c0d7381_1600.jpg`},{index:7,localPath:`mock-media/gog/1485720934/screenshots/07.jpg`,remoteUrl:`https://images.gog-statics.com/3b32fb86da767d42b82c39542278a0e8e1373f07a5179c030b2062031228368a_1600.jpg`},{index:8,localPath:`mock-media/gog/1485720934/screenshots/08.jpg`,remoteUrl:`https://images.gog-statics.com/e28363b5ae716e7ac4a4d9746882a2a220282a9938773ab082d57fdeb43821c5_1600.jpg`},{index:9,localPath:`mock-media/gog/1485720934/screenshots/09.jpg`,remoteUrl:`https://images.gog-statics.com/2023b1f863fd2e939f23b352fe2a1941a77f5fdd0dbccb92f1459a41bed7abe4_1600.jpg`},{index:10,localPath:`mock-media/gog/1485720934/screenshots/10.jpg`,remoteUrl:`https://images.gog-statics.com/537ea186282d35fe7cf9bc40860d316cf022047cd1557792305834eed906dae5_1600.jpg`},{index:11,localPath:`mock-media/gog/1485720934/screenshots/11.jpg`,remoteUrl:`https://images.gog-statics.com/1f55407045d438acfba5459e52f9c414086a2bf3e30b37cb38fcdca2bbca1f62_1600.jpg`},{index:12,localPath:`mock-media/gog/1485720934/screenshots/12.jpg`,remoteUrl:`https://images.gog-statics.com/48bd1afc24024b0034bf1f5d58aaac1fbd2cfe6e9d6648739e1318599952435d_1600.jpg`}],videos:[{index:1,provider:`youtube`,videoId:`Fm5dvk2BkcQ`,watchUrl:`https://www.youtube.com/watch?v=Fm5dvk2BkcQ`,embedUrl:`https://www.youtube.com/embed/Fm5dvk2BkcQ?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1485720934/videos/thumb_01.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/Fm5dvk2BkcQ/hqdefault.jpg`},{index:2,provider:`youtube`,videoId:`CjXj3zQoRtU`,watchUrl:`https://www.youtube.com/watch?v=CjXj3zQoRtU`,embedUrl:`https://www.youtube.com/embed/CjXj3zQoRtU?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1485720934/videos/thumb_02.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/CjXj3zQoRtU/hqdefault.jpg`},{index:3,provider:`youtube`,videoId:`0AJtNECnTeM`,watchUrl:`https://www.youtube.com/watch?v=0AJtNECnTeM`,embedUrl:`https://www.youtube.com/embed/0AJtNECnTeM?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1485720934/videos/thumb_03.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/0AJtNECnTeM/hqdefault.jpg`},{index:4,provider:`youtube`,videoId:`xvUjAW-4FQc`,watchUrl:`https://www.youtube.com/watch?v=xvUjAW-4FQc`,embedUrl:`https://www.youtube.com/embed/xvUjAW-4FQc?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1485720934/videos/thumb_04.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/xvUjAW-4FQc/hqdefault.jpg`}],ambientVideo:{localPath:`mock-media/gog/1485720934/videos/ambient_30s.mp4`,youtubeId:`Fm5dvk2BkcQ`,embedUrl:`https://www.youtube.com/embed/Fm5dvk2BkcQ?rel=0&modestbranding=1`,hasLocalFile:!0,clipSeconds:30}},{id:`gog-1435294665`,gogId:`1435294665`,slug:`metro_exodus_gold_edition`,title:`Metro Exodus - Gold Edition`,releaseDate:`2020-05-27T14:50:00+0200`,developers:[`4A Games`],publishers:[`Deep Silver`],descriptionLead:`The Metro Exodus PC Enhanced Edition is out now! The radical update which harnesses the power of Ray Tracing capable GPUs to deliver an incredible visual upgrade.

The Metro Exodus PC Enhanced Edition is free for all existing owners of Metro Exodus on PC, but the upgrade is so extensive, it can not be delivered as a patch - instead, it is available as a separate entitlement. Upgrades include DLSS 2.0 Inclusion, Ray Traced Emissive Lighting used throughout, FOV slider, increased framerates and display resolutions. A Ray Tracing capable GPU is the minimum spec for this beast, and you can upgrade right now for free if you own Metro Exodus. 

Please check here how to access Metro Exodus Enhanced Edition on GOG.

Metro Exodus - Gold Edition contains the main game and two major pieces of story-driven DLC: The Two Colonels & Sam's Story

Metro Exodus

The year is 2036.

A quarter-century after nuclear war devastated the earth, a few thousand survivors still cling to existence beneath the ruins of Moscow, in the tunnels of the Metro.

They have struggled against the poisoned elements, fought mutated beasts and paranormal horrors, and suffered the flames of civil war. 

But now, as Artyom, you must flee the Metro and lead a band of Spartan Rangers on an incredible, continent-spanning journey across post-apocalyptic Russia in search of a new life in the East.

Metro Exodus is an epic, story-driven first person shooter from 4A Games that blends deadly combat and stealth with exploration and survival horror in one of the most immersive game worlds ever created.

Explore the Russian wilderness across vast, non-linear levels and follow a thrilling story-line that spans an entire year through spring, summer and autumn to the depths of nuclear winter.

Inspired by the novels of Dmitry Glukhovsky, Metro Exodus continues Artyom’s story in the greatest Metro adventure yet.Features• Embark on an incredible journey - board the Aurora, a heavily modified steam locomotive, and join a handful of survivors as they search for a new life in the East

• Experience Sandbox Survival - a gripping story links together classic Metro gameplay with new huge, non-linear levels 

• A beautiful, hostile world - discover the post-apocalyptic Russian wilderness, brought to life with stunning day / night cycles and dynamic weather

• Deadly combat and stealth - scavenge and craft in the field to customize your arsenal of hand-made weaponry, and engage human and mutant foes in thrilling tactical combat

• Your choices determine your comrades’ fate - not all your companions will survive the journey; your decisions have consequence in a gripping storyline that offers massive re-playability

• The ultimate in atmosphere and immersion - a flickering candle in the darkness; a ragged gasp as your gasmask frosts over; the howl of a mutant on the night wind - Metro will immerse and terrify you like no other game…

Metro Exodus base game also supports Chinese Simplified (text), Chinese Traditional (text), Czech (text), Ukrainian (text) and Japanese (text) languages.

Metro Exodus - The Two Colonels
Just below the surface, under the dead city of Novosibirsk, Colonel Khlebnikov makes his way home to his son, Kirill, for New Years Eve.\xA0

\xA0

But all is not well with the people here: the slime is further consuming the tunnels, mutant attacks appear to be on the rise and the precious ‘green stuff’ that protects the people from radiation poisoning is running low. In order to secure the survival of any of the people, those in charge may need to take drastic measures…\xA0

\xA0

Following the journey and experiences of Khlebnikov during the last days of life in Novosibirsk, retraced by Colonel Miller a year later, players can expect the classic story-driven gameplay of the Metro series in this new linear chapter, complete with a brand new weapon, the deadly flame-thrower, claustrophobic environments, and the all-too-familiar hair-raising tension.

Metro Exodus - Sam's Story
Sam, a US marine at the Moscow embassy before the bombs were dropped, has long dreamed of returning to his homeland, and maybe finding his family alive. The prospect seemed impossible in the darkened tunnels of the Metro, but when the Spartans discovered that Moscow was not the only city left alive after the war, holding out hope didn’t feel so foolish anymore. 
 

Sam makes his way away from the Aurora in search of a way back to the USA, arriving at the remains of Vladivostok’s tsunami ravaged harbours, ruined industrial buildings, and crumbling residential districts.  To complete his journey, Sam will discover that he needs every tactic he has learned so far to survive, as his surroundings prove to be far trickier than expected. 
  

Players will forge Sam's path through the sandbox survival landscape of Vladivostok, as they take a brand new journey across the wasteland of post-apocalyptic Russia.`,descriptionFull:`The Metro Exodus PC Enhanced Edition is out now! The radical update which harnesses the power of Ray Tracing capable GPUs to deliver an incredible visual upgrade.

The Metro Exodus PC Enhanced Edition is free for all existing owners of Metro Exodus on PC, but the upgrade is so extensive, it can not be delivered as a patch - instead, it is available as a separate entitlement. Upgrades include DLSS 2.0 Inclusion, Ray Traced Emissive Lighting used throughout, FOV slider, increased framerates and display resolutions. A Ray Tracing capable GPU is the minimum spec for this beast, and you can upgrade right now for free if you own Metro Exodus. 

Please check here how to access Metro Exodus Enhanced Edition on GOG.

Metro Exodus - Gold Edition contains the main game and two major pieces of story-driven DLC: The Two Colonels & Sam's Story

Metro Exodus

The year is 2036.

A quarter-century after nuclear war devastated the earth, a few thousand survivors still cling to existence beneath the ruins of Moscow, in the tunnels of the Metro.

They have struggled against the poisoned elements, fought mutated beasts and paranormal horrors, and suffered the flames of civil war. 

But now, as Artyom, you must flee the Metro and lead a band of Spartan Rangers on an incredible, continent-spanning journey across post-apocalyptic Russia in search of a new life in the East.

Metro Exodus is an epic, story-driven first person shooter from 4A Games that blends deadly combat and stealth with exploration and survival horror in one of the most immersive game worlds ever created.

Explore the Russian wilderness across vast, non-linear levels and follow a thrilling story-line that spans an entire year through spring, summer and autumn to the depths of nuclear winter.

Inspired by the novels of Dmitry Glukhovsky, Metro Exodus continues Artyom’s story in the greatest Metro adventure yet.Features• Embark on an incredible journey - board the Aurora, a heavily modified steam locomotive, and join a handful of survivors as they search for a new life in the East

• Experience Sandbox Survival - a gripping story links together classic Metro gameplay with new huge, non-linear levels 

• A beautiful, hostile world - discover the post-apocalyptic Russian wilderness, brought to life with stunning day / night cycles and dynamic weather

• Deadly combat and stealth - scavenge and craft in the field to customize your arsenal of hand-made weaponry, and engage human and mutant foes in thrilling tactical combat

• Your choices determine your comrades’ fate - not all your companions will survive the journey; your decisions have consequence in a gripping storyline that offers massive re-playability

• The ultimate in atmosphere and immersion - a flickering candle in the darkness; a ragged gasp as your gasmask frosts over; the howl of a mutant on the night wind - Metro will immerse and terrify you like no other game…

Metro Exodus base game also supports Chinese Simplified (text), Chinese Traditional (text), Czech (text), Ukrainian (text) and Japanese (text) languages.

Metro Exodus - The Two Colonels
Just below the surface, under the dead city of Novosibirsk, Colonel Khlebnikov makes his way home to his son, Kirill, for New Years Eve.\xA0

\xA0

But all is not well with the people here: the slime is further consuming the tunnels, mutant attacks appear to be on the rise and the precious ‘green stuff’ that protects the people from radiation poisoning is running low. In order to secure the survival of any of the people, those in charge may need to take drastic measures…\xA0

\xA0

Following the journey and experiences of Khlebnikov during the last days of life in Novosibirsk, retraced by Colonel Miller a year later, players can expect the classic story-driven gameplay of the Metro series in this new linear chapter, complete with a brand new weapon, the deadly flame-thrower, claustrophobic environments, and the all-too-familiar hair-raising tension.

Metro Exodus - Sam's Story
Sam, a US marine at the Moscow embassy before the bombs were dropped, has long dreamed of returning to his homeland, and maybe finding his family alive. The prospect seemed impossible in the darkened tunnels of the Metro, but when the Spartans discovered that Moscow was not the only city left alive after the war, holding out hope didn’t feel so foolish anymore. 
 

Sam makes his way away from the Aurora in search of a way back to the USA, arriving at the remains of Vladivostok’s tsunami ravaged harbours, ruined industrial buildings, and crumbling residential districts.  To complete his journey, Sam will discover that he needs every tactic he has learned so far to survive, as his surroundings prove to be far trickier than expected. 
  

Players will forge Sam's path through the sandbox survival landscape of Vladivostok, as they take a brand new journey across the wasteland of post-apocalyptic Russia.

• product_feature_1435294665`,whatsCool:`product_feature_1435294665`,copyrights:`© 2018 Koch Media GmbH and published by Deep Silver. Developed by 4A Games. Inspired by the internationally bestselling novel METRO 2035 by Dmitry Glukhovsky`,sizeMb:0,tags:[`Shooter`,`FPP`,`Sci-fi`],features:[`Achievements`,`Cloud saves`,`Controller support`,`Overlay`,`Single-player`],properties:[`Story Rich`,`Atmospheric`,`Sci-fi`,`First-Person`,`Science`,`Horror`,`Mature`,`Nudity`,`Survival`,`Violent`,`Gore`,`FPS`,`Shooter`,`Post-apocalyptic`,`Stealth`,`Survival Horror`,`Psychological Horror`],supportedOs:[`windows`],localizations:[{code:`en`,name:`English`,audio:!0,text:!0},{code:`fr`,name:`French`,audio:!0,text:!0},{code:`de`,name:`German`,audio:!0,text:!0},{code:`it`,name:`Italian`,audio:!0,text:!0},{code:`ko`,name:`Korean`,audio:!1,text:!0},{code:`pl`,name:`Polish`,audio:!1,text:!0},{code:`br`,name:`Portuguese (Brazilian)`,audio:!1,text:!0},{code:`ru`,name:`Russian`,audio:!0,text:!0},{code:`es`,name:`Spanish`,audio:!0,text:!0},{code:`uk`,name:`Ukrainian`,audio:!0,text:!0}],ageRatings:[{system:`PEGI`,rating:`PEGI 18`,age:18,descriptors:[`Bad Language`,`Violence`]},{system:`ESRB`,rating:`Mature 17+`,age:17,descriptors:[`Intense Violence`,`Blood and Gore`,`Sexual Themes`,`Partial Nudity`,`Strong Language`,`Use of Drugs`]},{system:`USK`,rating:`Not approved for young persons aged under 18`,age:18,descriptors:[]}],dlcs:[{id:`1414471894`,title:`Metro Exodus - Sam's Story`,slug:`metro_exodus_sams_story`},{id:`2063590233`,title:`Metro Exodus - The Two Colonels`,slug:`metro_exodus_the_two_colonels`}],bonuses:[{id:85400,name:`Metro Exodus`,type:`game add-ons`},{id:85403,name:`The Two Colonels DLC`,type:`game add-ons`},{id:85421,name:`Sam’s Story DLC`,type:`game add-ons`}],installers:[],changelog:``,storeUrl:`https://www.gog.com/en/game/metro_exodus_gold_edition`,assets:{icon:{localPath:`mock-media/gog/1435294665/images/icon.png`,remoteUrl:`https://images.gog-statics.com/c296457e2655a7a88956e78c89e3c17611ecf2fd8603311a933a229b1ef57b92.png`},icon_square:{localPath:`mock-media/gog/1435294665/images/icon_square.png`,remoteUrl:`https://images.gog-statics.com/5daf04797854e522f70d36dcb00632ed9ca09f8de345c104c5c9392195ae52e0.png`},sidebar_icon:{localPath:`mock-media/gog/1435294665/images/sidebar_icon.png`,remoteUrl:`https://images-1.gog-statics.com/c296457e2655a7a88956e78c89e3c17611ecf2fd8603311a933a229b1ef57b92_sbicon.png`},sidebar_icon_2x:{localPath:`mock-media/gog/1435294665/images/sidebar_icon_2x.png`,remoteUrl:`https://images-2.gog-statics.com/c296457e2655a7a88956e78c89e3c17611ecf2fd8603311a933a229b1ef57b92_sbicon_2x.png`},notification_av:{localPath:`mock-media/gog/1435294665/images/notification_av.png`,remoteUrl:`https://images-1.gog-statics.com/c296457e2655a7a88956e78c89e3c17611ecf2fd8603311a933a229b1ef57b92_menu_notification_av.png`},notification_av_2x:{localPath:`mock-media/gog/1435294665/images/notification_av_2x.png`,remoteUrl:`https://images-2.gog-statics.com/c296457e2655a7a88956e78c89e3c17611ecf2fd8603311a933a229b1ef57b92_menu_notification_av2.png`},logo:{localPath:`mock-media/gog/1435294665/images/logo.png`,remoteUrl:`https://images.gog-statics.com/bfc4b7cdc7abd8b2ec4466036c8a0bbfd07b9ad41b0ef9fbf0a1321a8c80488a.png`},glx_logo:{localPath:`mock-media/gog/1435294665/images/glx_logo.jpg`,remoteUrl:`https://images-2.gog-statics.com/0550913e8ab28c1d22a00498f3acc46b137a1ddf797b89d176357102679157e3_glx_logo.jpg`},glx_logo_2x:{localPath:`mock-media/gog/1435294665/images/glx_logo_2x.jpg`,remoteUrl:`https://images-4.gog-statics.com/0550913e8ab28c1d22a00498f3acc46b137a1ddf797b89d176357102679157e3_glx_logo_2x.jpg`},box_art:{localPath:`mock-media/gog/1435294665/images/box_art.jpg`,remoteUrl:`https://images.gog-statics.com/25686aea720868a0dfc268c2cef629f5349c8e05f7eabda2ca97626e9821ff54.jpg`},product_card:{localPath:`mock-media/gog/1435294665/images/product_card.png`,remoteUrl:`https://images.gog-statics.com/0550913e8ab28c1d22a00498f3acc46b137a1ddf797b89d176357102679157e3_product_630_2x.png`},background:{localPath:`mock-media/gog/1435294665/images/background.jpg`,remoteUrl:`https://images.gog-statics.com/5fa9ca6a705d5d76baf9723efa0bda8fe2775d79c8328b92e2a551c01c69302b.jpg`},galaxy_background:{localPath:`mock-media/gog/1435294665/images/galaxy_background.jpg`,remoteUrl:`https://images.gog-statics.com/19e236156ba8c37be44d424a2dd8dd4d20b33a99d4d1f6f4287ef6ea1003d4a8.jpg`}},screenshots:[{index:1,localPath:`mock-media/gog/1435294665/screenshots/01.jpg`,remoteUrl:`https://images.gog-statics.com/40b9cdd97fc134520ec2ab77466897561cfd81e98537db0744479dfac190afb5_1600.jpg`},{index:2,localPath:`mock-media/gog/1435294665/screenshots/02.jpg`,remoteUrl:`https://images.gog-statics.com/28d0be1f63ad704898f0fc1c1ea0c995f840ab9461f56fbd8d0ade18c597ed35_1600.jpg`},{index:3,localPath:`mock-media/gog/1435294665/screenshots/03.jpg`,remoteUrl:`https://images.gog-statics.com/1c4959d640279ff9e2cc145ddaf22f754118695fd222b6c6b7d43f3032e80435_1600.jpg`},{index:4,localPath:`mock-media/gog/1435294665/screenshots/04.jpg`,remoteUrl:`https://images.gog-statics.com/0e2f4b28951ebf83e748d9737c5367a12c1ed8b73177d4da7f1fb88bfceb87d5_1600.jpg`},{index:5,localPath:`mock-media/gog/1435294665/screenshots/05.jpg`,remoteUrl:`https://images.gog-statics.com/521a178d0b29f3052171334bcb02cef86665fc6f7dd3d5131b7ca6a9131a77c4_1600.jpg`},{index:6,localPath:`mock-media/gog/1435294665/screenshots/06.jpg`,remoteUrl:`https://images.gog-statics.com/7fec1d38f62c343fbfc7060c77ac045507c54f16f929da2d124224d5aef513d8_1600.jpg`},{index:7,localPath:`mock-media/gog/1435294665/screenshots/07.jpg`,remoteUrl:`https://images.gog-statics.com/966232f3bf590bc63e8cf6f3c6a47d1b4bdc28670777cc44fcd88968337c64a7_1600.jpg`},{index:8,localPath:`mock-media/gog/1435294665/screenshots/08.jpg`,remoteUrl:`https://images.gog-statics.com/f031f31ea745b5e2054772001a5dfc9ae688826a4c1452f4d1b78a34096604c2_1600.jpg`},{index:9,localPath:`mock-media/gog/1435294665/screenshots/09.jpg`,remoteUrl:`https://images.gog-statics.com/4f41cbb2844439c3f789d1c499cd0429a990c4a4a02359c9931d92de404a899e_1600.jpg`},{index:10,localPath:`mock-media/gog/1435294665/screenshots/10.jpg`,remoteUrl:`https://images.gog-statics.com/ab7299bb3db40902993ab5330ccbf015c761214546bc71b0d3042625ebf0e596_1600.jpg`},{index:11,localPath:`mock-media/gog/1435294665/screenshots/11.jpg`,remoteUrl:`https://images.gog-statics.com/f86a506c41d84561032f31cd21f521eb1cd42df2c367382a0bad87882243a1f0_1600.jpg`},{index:12,localPath:`mock-media/gog/1435294665/screenshots/12.jpg`,remoteUrl:`https://images.gog-statics.com/8884d8990525edc8f51b8c497837a36b23274db489e32a31ddd331e0d2742f65_1600.jpg`},{index:13,localPath:`mock-media/gog/1435294665/screenshots/13.jpg`,remoteUrl:`https://images.gog-statics.com/f0262830b7c9b8870c74b8e244a7d26eab107a76c4a6cd9f95303046148a86a9_1600.jpg`}],videos:[{index:1,provider:`youtube`,videoId:`dv_KUQg_ffY`,watchUrl:`https://www.youtube.com/watch?v=dv_KUQg_ffY`,embedUrl:`https://www.youtube.com/embed/dv_KUQg_ffY?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1435294665/videos/thumb_01.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/dv_KUQg_ffY/hqdefault.jpg`},{index:2,provider:`youtube`,videoId:`9CF8rIwm598`,watchUrl:`https://www.youtube.com/watch?v=9CF8rIwm598`,embedUrl:`https://www.youtube.com/embed/9CF8rIwm598?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1435294665/videos/thumb_02.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/9CF8rIwm598/hqdefault.jpg`},{index:3,provider:`youtube`,videoId:`f738RiyKPgU`,watchUrl:`https://www.youtube.com/watch?v=f738RiyKPgU`,embedUrl:`https://www.youtube.com/embed/f738RiyKPgU?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1435294665/videos/thumb_03.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/f738RiyKPgU/hqdefault.jpg`},{index:4,provider:`youtube`,videoId:`fy_noGX3GpM`,watchUrl:`https://www.youtube.com/watch?v=fy_noGX3GpM`,embedUrl:`https://www.youtube.com/embed/fy_noGX3GpM?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1435294665/videos/thumb_04.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/fy_noGX3GpM/hqdefault.jpg`}],ambientVideo:{localPath:`mock-media/gog/1435294665/videos/ambient_30s.mp4`,youtubeId:`dv_KUQg_ffY`,embedUrl:`https://www.youtube.com/embed/dv_KUQg_ffY?rel=0&modestbranding=1`,hasLocalFile:!0,clipSeconds:30}},{id:`gog-1323465345`,gogId:`1323465345`,slug:`octopath_traveler`,title:`OCTOPATH TRAVELER™`,releaseDate:`2026-10-08T09:00:00+0200`,developers:[`Square Enix`,`ACQUIRE Corp.`],publishers:[`Square Enix`],descriptionLead:`The award-winning RPG comes to PC! 

Eight travelers. Eight adventures. Eight roles to play. Embark on an epic journey across the vast and wondrous world of Orsterra and discover the captivating stories of each of the eight travelers. 

- Play as eight different characters, each with their own stories to uncover and side quests to complete 

- Explore the enchanting yet perilous world of Orsterra, spanning 8 vast regions and discover each character’s full story as their journey unfolds 

- Use each character's distinctive abilities (Path Actions), skills and talents in frenetic battles 

- Enjoy the accessible yet deep turn-based combat battle system and break through enemy lines by identifying and targeting their weaknesses 

- Solve side quests and story scenarios in a few different ways and take decisions that shape your path. 

- Experience visuals inspired by retro 2D RPGs with beautiful realistic elements set in a 3D world`,descriptionFull:`The award-winning RPG comes to PC! 

Eight travelers. Eight adventures. Eight roles to play. Embark on an epic journey across the vast and wondrous world of Orsterra and discover the captivating stories of each of the eight travelers. 

- Play as eight different characters, each with their own stories to uncover and side quests to complete 

- Explore the enchanting yet perilous world of Orsterra, spanning 8 vast regions and discover each character’s full story as their journey unfolds 

- Use each character's distinctive abilities (Path Actions), skills and talents in frenetic battles 

- Enjoy the accessible yet deep turn-based combat battle system and break through enemy lines by identifying and targeting their weaknesses 

- Solve side quests and story scenarios in a few different ways and take decisions that shape your path. 

- Experience visuals inspired by retro 2D RPGs with beautiful realistic elements set in a 3D world`,whatsCool:``,copyrights:`© SQUARE ENIX`,sizeMb:3024,tags:[`Role-playing`,`Adventure`,`JRPG`],features:[`Achievements`,`Cloud saves`,`Controller support`,`Overlay`,`Single-player`],properties:[`Adventure`,`Fantasy`,`Story Rich`,`Atmospheric`,`Strategy`,`Role-playing`,`Turn-Based`,`Casual`,`Pixel Graphics`,`Choices Matter`,`Great Soundtrack`,`Open World`,`Management`,`Sandbox`,`Multiple Endings`,`JRPG`,`Magic`,`Good Old Game`],supportedOs:[`windows`],localizations:[{code:`cn`,name:`Chinese Simplified`,audio:!1,text:!0},{code:`zh`,name:`Chinese Traditional`,audio:!1,text:!0},{code:`en`,name:`English`,audio:!0,text:!0},{code:`fr`,name:`French`,audio:!1,text:!0},{code:`de`,name:`German`,audio:!1,text:!0},{code:`it`,name:`Italian`,audio:!1,text:!0},{code:`jp`,name:`Japanese`,audio:!0,text:!0},{code:`ko`,name:`Korean`,audio:!1,text:!0},{code:`es`,name:`Spanish`,audio:!1,text:!0}],ageRatings:[{system:`PEGI`,rating:`PEGI 12`,age:12,descriptors:[`Bad Language`,`Sex`]},{system:`ESRB`,rating:`Teen`,age:13,descriptors:[`Fantasy Violence`,`Blood`,`Suggestive Themes`,`Mild Language`,`Use of Alcohol`]},{system:`USK`,rating:`Approved for children aged 12 and above`,age:12,descriptors:[]},{system:`BR`,rating:`BR 10`,age:10,descriptors:[`Conteúdo Sexual\r`,`Linguagem Imprópria\r`]}],dlcs:[],bonuses:[],installers:[{id:`installer_windows_en`,name:`OCTOPATH TRAVELER™`,os:`windows`,language:`en`,version:`1.0 GOG v1`,totalSizeBytes:0xbd000000,files:[{id:`en1installer0`,sizeBytes:1048576},{id:`en1installer1`,sizeBytes:0xbcf00000}]}],changelog:`1.0 GOG v1 changelog (8 October 2026):• Full compatibility with Windows 10 and 11.
• Added support for modern controllers (including Sony DualSense / DualShock 4, Microsoft Xbox Series / Xbox One / Xbox 360, Nintendo Switch 2 Pro / Switch Pro, Logitech F, Amazon Luna) with optimal button binding, hotplugging and wireless mode.
• Validated stability.`,storeUrl:`https://www.gog.com/en/game/octopath_traveler`,assets:{icon:{localPath:`mock-media/gog/1323465345/images/icon.png`,remoteUrl:`https://images.gog-statics.com/9988b915783a0b4ccd7ca0e1df431a1a4ebfa8bb42738f00c739444c430dd2a3.png`},icon_square:{localPath:`mock-media/gog/1323465345/images/icon_square.png`,remoteUrl:`https://images.gog-statics.com/6b5527daed80434a2d7b3dd2dc0b12c0e4b4d8906d681d95ba2b84353986758e.png`},sidebar_icon:{localPath:`mock-media/gog/1323465345/images/sidebar_icon.png`,remoteUrl:`https://images-1.gog-statics.com/9988b915783a0b4ccd7ca0e1df431a1a4ebfa8bb42738f00c739444c430dd2a3_sbicon.png`},sidebar_icon_2x:{localPath:`mock-media/gog/1323465345/images/sidebar_icon_2x.png`,remoteUrl:`https://images-3.gog-statics.com/9988b915783a0b4ccd7ca0e1df431a1a4ebfa8bb42738f00c739444c430dd2a3_sbicon_2x.png`},notification_av:{localPath:`mock-media/gog/1323465345/images/notification_av.png`,remoteUrl:`https://images-1.gog-statics.com/9988b915783a0b4ccd7ca0e1df431a1a4ebfa8bb42738f00c739444c430dd2a3_menu_notification_av.png`},notification_av_2x:{localPath:`mock-media/gog/1323465345/images/notification_av_2x.png`,remoteUrl:`https://images-4.gog-statics.com/9988b915783a0b4ccd7ca0e1df431a1a4ebfa8bb42738f00c739444c430dd2a3_menu_notification_av2.png`},logo:{localPath:`mock-media/gog/1323465345/images/logo.png`,remoteUrl:`https://images.gog-statics.com/2ed1fc8a5e43e9007b69371b0ce6b436c7621dae9b639b26e55e62723b7113ee.png`},glx_logo:{localPath:`mock-media/gog/1323465345/images/glx_logo.jpg`,remoteUrl:`https://images-4.gog-statics.com/18a1b2f8a2a641631320c21bb5f710712c6258a3ad16f4e753e71a7f57afb2bf_glx_logo.jpg`},glx_logo_2x:{localPath:`mock-media/gog/1323465345/images/glx_logo_2x.jpg`,remoteUrl:`https://images-4.gog-statics.com/18a1b2f8a2a641631320c21bb5f710712c6258a3ad16f4e753e71a7f57afb2bf_glx_logo_2x.jpg`},box_art:{localPath:`mock-media/gog/1323465345/images/box_art.jpg`,remoteUrl:`https://images.gog-statics.com/f1db325fee1baf0f82422ce4d7c5486f6903c2545afbf08af5e37d8336c94c0b.jpg`},product_card:{localPath:`mock-media/gog/1323465345/images/product_card.png`,remoteUrl:`https://images.gog-statics.com/18a1b2f8a2a641631320c21bb5f710712c6258a3ad16f4e753e71a7f57afb2bf_product_630_2x.png`},background:{localPath:`mock-media/gog/1323465345/images/background.jpg`,remoteUrl:`https://images.gog-statics.com/21de77e4e957d49f7736a7008f85553a8f079ce7662a14a5231501eb847a22e7.jpg`},galaxy_background:{localPath:`mock-media/gog/1323465345/images/galaxy_background.jpg`,remoteUrl:`https://images.gog-statics.com/105e0c6371e2abb2d5ababa9ab4115e962dedb61090b0b9c7b8f18b84b5601cf.jpg`}},screenshots:[{index:1,localPath:`mock-media/gog/1323465345/screenshots/01.jpg`,remoteUrl:`https://images.gog-statics.com/80f7aa6c3a0cbe79a32e1711c500b93d2679569ff16d70040ac166a371925313_1600.jpg`},{index:2,localPath:`mock-media/gog/1323465345/screenshots/02.jpg`,remoteUrl:`https://images.gog-statics.com/305dbeb5fe5126b4cc51f84cf06e625c4cf37f2bc7af3da13d2ea8e95a12e873_1600.jpg`},{index:3,localPath:`mock-media/gog/1323465345/screenshots/03.jpg`,remoteUrl:`https://images.gog-statics.com/d4d6079fa2c4a3b1065875615d867467381f0114806006c3f4cfa8bf758d3da6_1600.jpg`},{index:4,localPath:`mock-media/gog/1323465345/screenshots/04.jpg`,remoteUrl:`https://images.gog-statics.com/5837ae592f8bc1232a2e11be06b67bcae5b9bc7b004ddbcb830f3e46aa9a4dd8_1600.jpg`},{index:5,localPath:`mock-media/gog/1323465345/screenshots/05.jpg`,remoteUrl:`https://images.gog-statics.com/31d8dc8f2ffafdc01acf538cff0c42e5d0aea9af346869f28a99eff32d97265d_1600.jpg`},{index:6,localPath:`mock-media/gog/1323465345/screenshots/06.jpg`,remoteUrl:`https://images.gog-statics.com/a210a69374bd4377e6b0e9199376c78fdbf81181e9a3a0106d445646b5992229_1600.jpg`},{index:7,localPath:`mock-media/gog/1323465345/screenshots/07.jpg`,remoteUrl:`https://images.gog-statics.com/172d01c55ec95d6626f0a41c7ca588bac831d5d3ba4844dddb49e2ff92d58a26_1600.jpg`},{index:8,localPath:`mock-media/gog/1323465345/screenshots/08.jpg`,remoteUrl:`https://images.gog-statics.com/33600e2e9f10cccbf392d340bfe42b2adc113db24a9fa05052716a6793c43c92_1600.jpg`},{index:9,localPath:`mock-media/gog/1323465345/screenshots/09.jpg`,remoteUrl:`https://images.gog-statics.com/f9191b7f172dc09483e122d94c6371cf35be8393415bab5965fe4459f67f9a36_1600.jpg`},{index:10,localPath:`mock-media/gog/1323465345/screenshots/10.jpg`,remoteUrl:`https://images.gog-statics.com/088837fafbd43062a92407fcdbdf79af7ed96c139208fc505353028887c83ff2_1600.jpg`},{index:11,localPath:`mock-media/gog/1323465345/screenshots/11.jpg`,remoteUrl:`https://images.gog-statics.com/17b668948baedf2ca41d0124cd2b11f4fcd73551abc7c0e0ef6245407bb88499_1600.jpg`},{index:12,localPath:`mock-media/gog/1323465345/screenshots/12.jpg`,remoteUrl:`https://images.gog-statics.com/a29d3f64136918be9163b3671373baf65adc53a9b0c44258af4a27c3b0c8e344_1600.jpg`},{index:13,localPath:`mock-media/gog/1323465345/screenshots/13.jpg`,remoteUrl:`https://images.gog-statics.com/e991be75c4de86a8c96f8d1a14928a5b39f54ee821fa8d973298975e8a26d0cd_1600.jpg`},{index:14,localPath:`mock-media/gog/1323465345/screenshots/14.jpg`,remoteUrl:`https://images.gog-statics.com/1791a9777a79cdde6db8945c41d94b640f8d3ffc6c7726e731af721cd0544cd7_1600.jpg`},{index:15,localPath:`mock-media/gog/1323465345/screenshots/15.jpg`,remoteUrl:`https://images.gog-statics.com/d92d9ce4ce1930acf79f6c06735d0298c627562dec8c2b00eb1ff3238214e684_1600.jpg`},{index:16,localPath:`mock-media/gog/1323465345/screenshots/16.jpg`,remoteUrl:`https://images.gog-statics.com/3a4ab83f55d95a82fd50ec708d1c5fe81fb9361002f3434d8c6d541a76b8f3cf_1600.jpg`},{index:17,localPath:`mock-media/gog/1323465345/screenshots/17.jpg`,remoteUrl:`https://images.gog-statics.com/de1bf07eb363412c91f82350bab809922757eae8413ef75513d0ca3fb8e513e8_1600.jpg`}],videos:[{index:1,provider:`youtube`,videoId:`CmzAjHjWOAk`,watchUrl:`https://www.youtube.com/watch?v=CmzAjHjWOAk`,embedUrl:`https://www.youtube.com/embed/CmzAjHjWOAk?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1323465345/videos/thumb_01.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/CmzAjHjWOAk/hqdefault.jpg`}],ambientVideo:{localPath:`mock-media/gog/1323465345/videos/ambient_30s.mp4`,youtubeId:`CmzAjHjWOAk`,embedUrl:`https://www.youtube.com/embed/CmzAjHjWOAk?rel=0&modestbranding=1`,hasLocalFile:!0,clipSeconds:30}},{id:`gog-1205574826`,gogId:`1205574826`,slug:`octopath_traveler_ii`,title:`OCTOPATH TRAVELER II`,releaseDate:`2026-10-08T09:00:00+0200`,developers:[`Square Enix`,`ACQUIRE Corp.`],publishers:[`Square Enix`],descriptionLead:`The story takes place in Solistia, a land comprising an eastern and western continent divided by the sea. 
\r

\r
It is a bustling era, wherein large vessels navigate busy sea routes and the power of steam gives birth to new technologies. 
\r

\r
Some people thrill to glamorous stars of the stage and industry, while others are brought to tears by war, plague, and poverty. 
\r

\r
In this faraway realm, eight travelers hailing from different regions venture forth for their own reasons. Step into their shoes and explore the land as you see fit, using their unique talents to aid you along your journey. 
\r

\r
Embark on an adventure all your own. 
\r

\r
 
\r
 \r

\r
\r
	• Begin your adventure as one of eight new travelers, each with their own origins, motivations, and unique skills.
\r
	• The series’ HD-2D graphics, a fusion of retro pixel art and 3DCG, have reached even greater heights.
\r
	• The story takes place in Solistia, where diverse cultures thrive from east to west and the industries of the new era flourish. You can sail the seas and explore every corner of a world that changes from day to night.
\r
	• Each traveler has a unique set of Path Actions they can use to battle townspeople, obtain items, take others along in their travels, and more. Where will you go? What will you do? Every path is yours to take.
\r
	• Familiar mechanics from the original game have been preserved, like the freedom to develop your travelers’ jobs and skills, as well as the Break and Boost system that made battles so exhilarating. New mechanics have also been added.
\r
\r
\r

\r
 
\r
\r

\r
\r
\r
 \r

\r
\r
	• Toggle between day and night with the push of a button to transform towns and the people within them. Path Actions will also vary by the time of day, enabling you to further explore the world.
\r
 
\r
\r
\r
\r

\r
\r
\r
 \r

\r
\r
	• A new type of tale starring two travelers who now walk the same path
\r
 
\r
\r
\r
\r

\r
\r
\r
 \r

\r
\r
	• Each traveler possesses a unique latent power, which can be used to turn the tide of battle.
\r
 
\r
\r
\r
\r

\r
\r
\r
 \r

\r
\r
	• Board canoes to cross rivers or sail the sea on a large vessel to voyage to every corner of the realm.`,descriptionFull:`The story takes place in Solistia, a land comprising an eastern and western continent divided by the sea. 
\r

\r
It is a bustling era, wherein large vessels navigate busy sea routes and the power of steam gives birth to new technologies. 
\r

\r
Some people thrill to glamorous stars of the stage and industry, while others are brought to tears by war, plague, and poverty. 
\r

\r
In this faraway realm, eight travelers hailing from different regions venture forth for their own reasons. Step into their shoes and explore the land as you see fit, using their unique talents to aid you along your journey. 
\r

\r
Embark on an adventure all your own. 
\r

\r
 
\r
 \r

\r
\r
	• Begin your adventure as one of eight new travelers, each with their own origins, motivations, and unique skills.
\r
	• The series’ HD-2D graphics, a fusion of retro pixel art and 3DCG, have reached even greater heights.
\r
	• The story takes place in Solistia, where diverse cultures thrive from east to west and the industries of the new era flourish. You can sail the seas and explore every corner of a world that changes from day to night.
\r
	• Each traveler has a unique set of Path Actions they can use to battle townspeople, obtain items, take others along in their travels, and more. Where will you go? What will you do? Every path is yours to take.
\r
	• Familiar mechanics from the original game have been preserved, like the freedom to develop your travelers’ jobs and skills, as well as the Break and Boost system that made battles so exhilarating. New mechanics have also been added.
\r
\r
\r

\r
 
\r
\r

\r
\r
\r
 \r

\r
\r
	• Toggle between day and night with the push of a button to transform towns and the people within them. Path Actions will also vary by the time of day, enabling you to further explore the world.
\r
 
\r
\r
\r
\r

\r
\r
\r
 \r

\r
\r
	• A new type of tale starring two travelers who now walk the same path
\r
 
\r
\r
\r
\r

\r
\r
\r
 \r

\r
\r
	• Each traveler possesses a unique latent power, which can be used to turn the tide of battle.
\r
 
\r
\r
\r
\r

\r
\r
\r
 \r

\r
\r
	• Board canoes to cross rivers or sail the sea on a large vessel to voyage to every corner of the realm.`,whatsCool:``,copyrights:`© SQUARE ENIX`,sizeMb:7157,tags:[`Role-playing`,`Adventure`,`JRPG`],features:[`Achievements`,`Cloud saves`,`Controller support`,`Overlay`,`Single-player`],properties:[`Adventure`,`Fantasy`,`Story Rich`,`Atmospheric`,`Strategy`,`Role-playing`,`Turn-Based`,`Casual`,`Pixel Graphics`,`Choices Matter`,`Great Soundtrack`,`Open World`,`JRPG`,`Magic`,`Good Old Game`],supportedOs:[`windows`],localizations:[{code:`cn`,name:`Chinese Simplified`,audio:!1,text:!0},{code:`zh`,name:`Chinese Traditional`,audio:!1,text:!0},{code:`en`,name:`English`,audio:!0,text:!0},{code:`fr`,name:`French`,audio:!1,text:!0},{code:`de`,name:`German`,audio:!1,text:!0},{code:`it`,name:`Italian`,audio:!1,text:!0},{code:`jp`,name:`Japanese`,audio:!0,text:!0},{code:`ko`,name:`Korean`,audio:!1,text:!0},{code:`es`,name:`Spanish`,audio:!1,text:!0}],ageRatings:[{system:`PEGI`,rating:`PEGI 12`,age:12,descriptors:[`Bad Language`,`Sex`]},{system:`ESRB`,rating:`Teen`,age:13,descriptors:[`Fantasy Violence`,`Mild Blood`,`Suggestive Themes`,`Mild Language`,`Use of Alcohol and Tobacco`]},{system:`USK`,rating:`Approved for children aged 12 and above`,age:12,descriptors:[]},{system:`BR`,rating:`BR 14`,age:14,descriptors:[`Drogas Ilícitas\r`,`Violência\r`]}],dlcs:[],bonuses:[],installers:[{id:`installer_windows_en`,name:`OCTOPATH TRAVELER II`,os:`windows`,language:`en`,version:`1,0 GOG v1`,totalSizeBytes:7504658432,files:[{id:`en1installer0`,sizeBytes:1048576},{id:`en1installer1`,sizeBytes:0xfff00000},{id:`en1installer2`,sizeBytes:0xbf500000}]}],changelog:`1,0 GOG v1 changelog (8 October 2026):• Full compatibility with Windows 10 and 11.
• Added support for modern controllers (including Sony DualSense / DualShock 4, Microsoft Xbox Series / Xbox One / Xbox 360, Nintendo Switch 2 Pro / Switch Pro, Logitech F, Amazon Luna) with optimal button binding, hotplugging and wireless mode.
• Validated stability.`,storeUrl:`https://www.gog.com/en/game/octopath_traveler_ii`,assets:{icon:{localPath:`mock-media/gog/1205574826/images/icon.png`,remoteUrl:`https://images.gog-statics.com/8f99aa69bf587488687d887def9f8690eb4a8a4257561bd2f3c899fcdb3a8307.png`},icon_square:{localPath:`mock-media/gog/1205574826/images/icon_square.png`,remoteUrl:`https://images.gog-statics.com/2d390c3afe831b6208d1861fefc6d363e82b559c749ab6fdefa7d98f58c4bbce.png`},sidebar_icon:{localPath:`mock-media/gog/1205574826/images/sidebar_icon.png`,remoteUrl:`https://images-4.gog-statics.com/8f99aa69bf587488687d887def9f8690eb4a8a4257561bd2f3c899fcdb3a8307_sbicon.png`},sidebar_icon_2x:{localPath:`mock-media/gog/1205574826/images/sidebar_icon_2x.png`,remoteUrl:`https://images-3.gog-statics.com/8f99aa69bf587488687d887def9f8690eb4a8a4257561bd2f3c899fcdb3a8307_sbicon_2x.png`},notification_av:{localPath:`mock-media/gog/1205574826/images/notification_av.png`,remoteUrl:`https://images-2.gog-statics.com/8f99aa69bf587488687d887def9f8690eb4a8a4257561bd2f3c899fcdb3a8307_menu_notification_av.png`},notification_av_2x:{localPath:`mock-media/gog/1205574826/images/notification_av_2x.png`,remoteUrl:`https://images-3.gog-statics.com/8f99aa69bf587488687d887def9f8690eb4a8a4257561bd2f3c899fcdb3a8307_menu_notification_av2.png`},logo:{localPath:`mock-media/gog/1205574826/images/logo.png`,remoteUrl:`https://images.gog-statics.com/8740adaf13b8d3aecf950acb98abb6371f777e407abb4e928a048c4158799b1a.png`},glx_logo:{localPath:`mock-media/gog/1205574826/images/glx_logo.jpg`,remoteUrl:`https://images-2.gog-statics.com/330ea5c896ed57df82c023f659b9458e2476a4bce93b369f5fda905760703961_glx_logo.jpg`},glx_logo_2x:{localPath:`mock-media/gog/1205574826/images/glx_logo_2x.jpg`,remoteUrl:`https://images-2.gog-statics.com/330ea5c896ed57df82c023f659b9458e2476a4bce93b369f5fda905760703961_glx_logo_2x.jpg`},box_art:{localPath:`mock-media/gog/1205574826/images/box_art.jpg`,remoteUrl:`https://images.gog-statics.com/66536f060d2b181442b619e21d1888f92fb2ddd192bf659bb1285e1a5dca83b5.jpg`},product_card:{localPath:`mock-media/gog/1205574826/images/product_card.png`,remoteUrl:`https://images.gog-statics.com/330ea5c896ed57df82c023f659b9458e2476a4bce93b369f5fda905760703961_product_630_2x.png`},background:{localPath:`mock-media/gog/1205574826/images/background.jpg`,remoteUrl:`https://images.gog-statics.com/c91b1d6d81980cde1e0eff5f4d9625c71afd9e8127377381b50132e0651ae8a2.jpg`},galaxy_background:{localPath:`mock-media/gog/1205574826/images/galaxy_background.jpg`,remoteUrl:`https://images.gog-statics.com/3db48cd7399a87a3c0b4588e01d98fcecd9c03fea54d0ab2caaefdb091d0c4e8.jpg`}},screenshots:[{index:1,localPath:`mock-media/gog/1205574826/screenshots/01.jpg`,remoteUrl:`https://images.gog-statics.com/ec1b9dc1e0994569e1c477a271a6aafa4365a1f90fde83c20ff5adf032a64012_1600.jpg`},{index:2,localPath:`mock-media/gog/1205574826/screenshots/02.jpg`,remoteUrl:`https://images.gog-statics.com/6bafaf891ce402eaa550e96d36b367f54fbeeec116ef0da7cd389ad3f44c8af2_1600.jpg`},{index:3,localPath:`mock-media/gog/1205574826/screenshots/03.jpg`,remoteUrl:`https://images.gog-statics.com/e0ef0de08a441cbce1005b06551c5f4049e378a428c5982dcc270e2742a970f6_1600.jpg`},{index:4,localPath:`mock-media/gog/1205574826/screenshots/04.jpg`,remoteUrl:`https://images.gog-statics.com/b91521448097d7fe63adaf2ed8da5c6624afffa469c953595bd80a3ed08d8570_1600.jpg`},{index:5,localPath:`mock-media/gog/1205574826/screenshots/05.jpg`,remoteUrl:`https://images.gog-statics.com/47fc3fa7a2e31749ea3c4c787ce0d81e47abf53afde26f984f92ad569a78ff86_1600.jpg`},{index:6,localPath:`mock-media/gog/1205574826/screenshots/06.jpg`,remoteUrl:`https://images.gog-statics.com/e5eef43290d0f3374108f86e5a9f432c60232063b2373560230ede1a9867cf61_1600.jpg`}],videos:[{index:1,provider:`youtube`,videoId:`cSjAvcRBmqI`,watchUrl:`https://www.youtube.com/watch?v=cSjAvcRBmqI`,embedUrl:`https://www.youtube.com/embed/cSjAvcRBmqI?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1205574826/videos/thumb_01.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/cSjAvcRBmqI/hqdefault.jpg`}],ambientVideo:{localPath:`mock-media/gog/1205574826/videos/ambient_30s.mp4`,youtubeId:`cSjAvcRBmqI`,embedUrl:`https://www.youtube.com/embed/cSjAvcRBmqI?rel=0&modestbranding=1`,hasLocalFile:!0,clipSeconds:30}},{id:`gog-1584823040`,gogId:`1584823040`,slug:`divinity_original_sin_2`,title:`Divinity: Original Sin 2 - Definitive Edition`,releaseDate:`2017-09-14T16:55:00+0200`,developers:[`Larian Studios`],publishers:[`Larian Studios`],descriptionLead:`The eagerly anticipated sequel to the award-winning RPG. Gather your party. Master deep, tactical combat. Join up to 3 other players - but know that only one of you will have the chance to become a God.

The Divine is dead. The Void approaches. And the powers lying dormant within you are soon to awaken. The battle for Divinity has begun. Choose wisely and trust sparingly; darkness lurks within every heart.

Who will you be?
A flesh-eating Elf, an Imperial Lizard or an Undead, risen from the grave? Discover how the world reacts differently to who - or what - you are.

It’s time for a new Divinity!
Gather your party and develop relationships with your companions. Blast your opponents in deep, tactical, turn-based combat. Use the environment as a weapon, use height to your advantage, and manipulate the elements themselves to seal your victory.
Ascend as the god that Rivellon so desperately needs.
Explore the vast and layered world of Rivellon alone or in a party of up to 4 players in drop-in/drop-out cooperative play. Go anywhere, unleash your imagination, and explore endless ways to interact with the world. Beyond Rivellon, there’s more to explore in the brand-new PvP and Game Master modes.

“One of the most captivating role-playing games ever made”

10/10 – GameSpot

“Larian's epic sequel is one of the best RPGs of the decade.”

9.6/10 – IGN

“One of the greatest PC RPGs of all time”

9.75/10 – Game Informer

• Choose your race and origin. Choose from 6 unique origin characters with their own backgrounds and quests, or create your own as a Human, Lizard, Elf, Dwarf, or Undead. All choices have consequences.

• Unlimited freedom to explore and experiment. Go anywhere, talk to anyone, and interact with everything! Kill any NPC without sacrificing your progress, and speak to every animal. Even ghosts might be hiding a secret or two…

• The next generation of turn-based combat. Blast your opponents with elemental combinations. Use height to your advantage. Master over 200 skills in 12 skill schools. But beware - the game’s AI 2.0 is our most devious invention to date.

• Up to 4-player online and split-screen multiplayer. Play with your friends online or in local split-screen with full controller support.

• Game Master Mode: Take your adventures to the next level and craft your own stories with the Game Master Mode.`,descriptionFull:`The eagerly anticipated sequel to the award-winning RPG. Gather your party. Master deep, tactical combat. Join up to 3 other players - but know that only one of you will have the chance to become a God.

The Divine is dead. The Void approaches. And the powers lying dormant within you are soon to awaken. The battle for Divinity has begun. Choose wisely and trust sparingly; darkness lurks within every heart.

Who will you be?
A flesh-eating Elf, an Imperial Lizard or an Undead, risen from the grave? Discover how the world reacts differently to who - or what - you are.

It’s time for a new Divinity!
Gather your party and develop relationships with your companions. Blast your opponents in deep, tactical, turn-based combat. Use the environment as a weapon, use height to your advantage, and manipulate the elements themselves to seal your victory.
Ascend as the god that Rivellon so desperately needs.
Explore the vast and layered world of Rivellon alone or in a party of up to 4 players in drop-in/drop-out cooperative play. Go anywhere, unleash your imagination, and explore endless ways to interact with the world. Beyond Rivellon, there’s more to explore in the brand-new PvP and Game Master modes.

“One of the most captivating role-playing games ever made”

10/10 – GameSpot

“Larian's epic sequel is one of the best RPGs of the decade.”

9.6/10 – IGN

“One of the greatest PC RPGs of all time”

9.75/10 – Game Informer

• Choose your race and origin. Choose from 6 unique origin characters with their own backgrounds and quests, or create your own as a Human, Lizard, Elf, Dwarf, or Undead. All choices have consequences.

• Unlimited freedom to explore and experiment. Go anywhere, talk to anyone, and interact with everything! Kill any NPC without sacrificing your progress, and speak to every animal. Even ghosts might be hiding a secret or two…

• The next generation of turn-based combat. Blast your opponents with elemental combinations. Use height to your advantage. Master over 200 skills in 12 skill schools. But beware - the game’s AI 2.0 is our most devious invention to date.

• Up to 4-player online and split-screen multiplayer. Play with your friends online or in local split-screen with full controller support.

• Game Master Mode: Take your adventures to the next level and craft your own stories with the Game Master Mode.

• Choose your race and origin. Choose from 6 unique origin characters with their own backgrounds and quests, or create your own as a Human, Lizard, Elf, Dwarf, or Undead. All choices have consequences.

• 
Unlimited freedom to explore and experiment. Go anywhere, talk to anyone, and interact with everything! Kill any NPC without sacrificing your progress, and speak to every animal. Even ghosts might be hiding a secret or two…

• 
The next generation of turn-based combat. Blast your opponents with elemental combinations. Use height to your advantage. Master over 200 skills in 12 skill schools. But beware - the game’s AI 2.0 is our most devious invention to date.

• 
Up to 4-player online and split-screen multiplayer. Play with your friends online or in local split-screen with full controller support.

• 
Game Master Mode: Take your adventures to the next level and craft your own stories with the Game Master Mode.`,whatsCool:`Choose your race and origin. Choose from 6 unique origin characters with their own backgrounds and quests, or create your own as a Human, Lizard, Elf, Dwarf, or Undead. All choices have consequences.

Unlimited freedom to explore and experiment. Go anywhere, talk to anyone, and interact with everything! Kill any NPC without sacrificing your progress, and speak to every animal. Even ghosts might be hiding a secret or two…

The next generation of turn-based combat. Blast your opponents with elemental combinations. Use height to your advantage. Master over 200 skills in 12 skill schools. But beware - the game’s AI 2.0 is our most devious invention to date.

Up to 4-player online and split-screen multiplayer. Play with your friends online or in local split-screen with full controller support.

Game Master Mode: Take your adventures to the next level and craft your own stories with the Game Master Mode.`,copyrights:`©2016 Larian Studios. All rights reserved. Divinity, Divinity: Original Sin and Larian are registered trademarks of Larian Studios Games Ltd.`,sizeMb:48584,tags:[`Role-playing`,`Turn-based`,`Fantasy`],features:[`Achievements`,`Cloud saves`,`Controller support`,`Co-op`,`Multi-player`,`Overlay`,`Single-player`],properties:[`Fantasy`,`Story Rich`,`Atmospheric`,`Role-playing`,`Exploration`,`Turn-Based`,`Female Protagonist`,`Choices Matter`,`Magic`,`Isometric`,`Romance`,`Local Co-Op`,`Tactical RPG`,`LGBTQ+`,`CRPG`,`Local Multiplayer`],supportedOs:[`windows`,`osx`],localizations:[{code:`cn`,name:`Chinese Simplified`,audio:!1,text:!0},{code:`zh`,name:`Chinese Traditional`,audio:!1,text:!0},{code:`cz`,name:`Czech`,audio:!1,text:!0},{code:`en`,name:`English`,audio:!0,text:!0},{code:`fr`,name:`French`,audio:!1,text:!0},{code:`de`,name:`German`,audio:!1,text:!0},{code:`it`,name:`Italian`,audio:!1,text:!0},{code:`jp`,name:`Japanese`,audio:!1,text:!0},{code:`ko`,name:`Korean`,audio:!1,text:!0},{code:`pl`,name:`Polish`,audio:!1,text:!0},{code:`br`,name:`Portuguese (Brazilian)`,audio:!1,text:!0},{code:`ru`,name:`Russian`,audio:!1,text:!0},{code:`es`,name:`Spanish`,audio:!1,text:!0}],ageRatings:[{system:`PEGI`,rating:`PEGI 18`,age:18,descriptors:[]},{system:`ESRB`,rating:`Mature 17+`,age:17,descriptors:[`Violence`,`Blood and Gore`,`Sexual Themes`,`Language`,`Online Interactions Not Rated by the ESRB`]},{system:`BR`,rating:`BR 14`,age:14,descriptors:[`Conteúdo Sexual\r`,`Linguagem Imprópria\r`,`Violência\r`]}],dlcs:[{id:`1326441817`,title:`Divinity: Original Sin 2 - Sir Lora`,slug:`divinity_original_sin_2_sir_lora`},{id:`1615856005`,title:`Divinity Original Sin 2 Editor`,slug:`divinity_original_sin_2_editor`},{id:`2027346477`,title:`Divinity: Original Sin 2 - Divine Ascension`,slug:`divinity_original_sin_2_divine_ascension`}],bonuses:[{id:78073,name:`manual`,type:`manuals`},{id:78153,name:`editor`,type:`game add-ons`},{id:80860,name:`editor (definitive edition)`,type:`game add-ons`}],installers:[{id:`installer_windows_en`,name:`Divinity: Original Sin 2 - Definitive Edition`,os:`windows`,language:`en`,version:`3.6.117.3735_ptbr`,totalSizeBytes:0xbdc800000,files:[{id:`en1installer0`,sizeBytes:1048576},{id:`en1installer1`,sizeBytes:0xffe00000},{id:`en1installer10`,sizeBytes:0xfff00000},{id:`en1installer11`,sizeBytes:0xfff00000},{id:`en1installer12`,sizeBytes:0xdd300000},{id:`en1installer2`,sizeBytes:0xfff00000},{id:`en1installer3`,sizeBytes:0xfff00000},{id:`en1installer4`,sizeBytes:0xfff00000},{id:`en1installer5`,sizeBytes:0xfff00000},{id:`en1installer6`,sizeBytes:0xfff00000},{id:`en1installer7`,sizeBytes:0xfff00000},{id:`en1installer8`,sizeBytes:0xfff00000},{id:`en1installer9`,sizeBytes:0xfff00000}]},{id:`installer_mac_en`,name:`Divinity: Original Sin 2 - Definitive Edition`,os:`mac`,language:`en`,version:`3.6.117.3735`,totalSizeBytes:0x4aa200000,files:[{id:`en2installer0`,sizeBytes:0x4a9600000},{id:`en2installer1`,sizeBytes:1048576},{id:`en2installer10`,sizeBytes:1048576},{id:`en2installer11`,sizeBytes:1048576},{id:`en2installer12`,sizeBytes:1048576},{id:`en2installer2`,sizeBytes:1048576},{id:`en2installer3`,sizeBytes:1048576},{id:`en2installer4`,sizeBytes:1048576},{id:`en2installer5`,sizeBytes:1048576},{id:`en2installer6`,sizeBytes:1048576},{id:`en2installer7`,sizeBytes:1048576},{id:`en2installer8`,sizeBytes:1048576},{id:`en2installer9`,sizeBytes:1048576}]}],changelog:`Update 3.6.117.3735 (8 September 2021)
• Fixed the launcher not fitting on certain display resolutions and windows scaling combinations.

• Possible fix for the launcher not starting the game correctly on network mapped drives or symlinks.

• Added a launch option to the LariLauncher so players can skip the launcher entirely.

Aso, we've put skip instructions for GOG on our forums:
https://forums.larian.com/ubbthreads.php?ubb=showflat&Number=789413#Post789413

Gift Bag #5: The Four Relics of Rivellon (14 June 2020)Hey, everyone!  

Today we are releasing our biggest Gift Bag yet, The Four Relics of Rivellon!  

As always, it’s delivered directly to your version of DOS2 and at no extra cost, via an update released alongside this text!  

In The Four Relics of Rivellon, you’ll embark upon new quests in search of four ancient armour sets imbued with magical properties. You’ll face new foes, fight brand new fights, and even take on an entirely new Undead Dragon boss. Discover new lore, new loot, and new narration on the hunt for distant relics.  

What you see of course depends on the choices you make during your adventure. Be sure to check out the trailer!  

https://youtu.be/tODY9i8TE94

The four sets of armour are:  

Captain Armour

A set of armour that can dominate the minds of those around you. Each piece also boosts Lucky Charm, Persuasion and Bartering.  

Vulture Armour

A light set of armour based off of dwarven rituals. Each part of the set enhances range and damage dealt from higher ground, while the complete set gives the wearer a pair of permanent, vulture-like wings.  

Contamination Armour

An ancient set of armour created from magic thought lost long ago. Each piece offers resistance to poison, while the entire set grants immunity to poison along with a special ability to spawn exploding spores that will damage enemies in combat.  

Devourer Armour

A set of armour said to make its wearer almost invincible. In combat, the armour will mark a certain target in range. Any attacks on this target cannot miss and will deal extra damage.  

The new content will be available in any new game you start and does not affect your achievements.  

Remember, if you want exclusive updates on all things Larian, Divinity and Baldur’s Gate 3, make sure you’re signed up to the Larian Gazette at the following link: eepurl.com/gs7nAb  

Happy adventures,  

The Larian Crew

In addition to the Gift Bag content, there are also a number of inclusions and fixes in the update today. These cover:
Updates:

• Added Free Gift Bag "The Four Relics of Rivellon"

Bug Fixes:

• Fixed a crash related to picking rewards after returning Saheila to the Elven camp    

• Fixed a crash when re-assigning a character that was in the rewards screen    

• Fixed a crash in split screen when a character gets charmed  

• Fixed a crash when approaching Queen Justinia and Isbeil    

• Fixed a corruption issue in the undertavern, causing NPCs to freeze in place or walk out of bounds   

• Fixed getting invisible status permanently after pickpocketing specific animals with Master Thief talent    

• Fixed Eternal Arbiter being hostile when he should be neutral    

• Fixed unlimited range of bedroll when Source Meditation is enabled    

• Fixed summons getting random buffs from Combat Randomizer in multiplayer    

• Fixed container window disappearing behind inventory when dragging    

• Fixed Greedy Vessel talent restoring source points on dead characters    

• Fixed missing exit icon in the map’s legend    

• Fixed automatically added spells to be added to the currently active hotbar number instead of the first one    

• Fixed being able to see enemies in hotseat arena    

• Fixed “can’t reach” issue during pipe puzzle in Arx    

• Fixed overlapping item interactions during dialogs    

• Fixed Soulcatcher talent spawning zombies even if the player with the talent is dead    

• Fixed a multiplayer connection flow issue when the host is using mods    

• Fixed Circle of Protection’s tooltip    

• Fixed sometimes being unable to surrender in arena mode    

• Fixed an issue displaying empty archived journal page when loading older savegames    

• Fixed not being able to switch out of the character sheet tab when assigning points without saving    

• Fixed map names not loading correctly in the lobby sometimes    

• Fixed Arena mode team colours when sending items    

• Fixed an issue with inviting players to your party while they are in dialog    

• Fixed an issue with surrendering on the AI’s turn in Hotseat Arena mode    

• Fixed Erratic Entity staying in combat when Combat Randomizer is active    

• Fixed Lone Wolf giving double attributes when combined with Magic Cycles talent    

• Fixed an issue with attribute bonuses in the magic mirror being applied incorrectly    

• Fixed an issue with lobby map filtering    

• Fixed hold in hand feature when trying it from within containers    

• Fixed notification system messages while trying to cast scrolls when silenced    

• Fixed dialog log when restoring NPC attitudes towards the player after combat    

• Fixed text visibility issue in rune enchantment window   

• Fixed an issue with reassigning characters that have active summons    

• Fixed AI behavior when affected by Ruptured Tendons and Resist Death    

• Fixed not getting a confirmation window when donating multiple items (controller)    

• Fixed Shrieker portraits    

• Fixed being able to manipulate Higba’s armor while controlling him, resulting in lost items    

• GM Mode: fixed peace mode activated message appearing incorrectly    

• GM Mode: fixed party reroll breaking player’s attributes, abilities and talents    

• GM Mode: fixed a crash with giving NPCs Shields Up skill    

• GM Mode: fixed dice roll updates in combat log    

• GM Mode: fixed Game Master icon being visible on possessed creatures

Update 3.6.58.1306 (18 February 2020)
• Fixed a crash related to two split-screen sessions joining

• Fixed a crash related to loading a savegame that had Reactive Shot status active

• Fixed haymaker talent tooltip

• Fixed localization issues in Korean and Japanese

Update 3.6.54.8890b (24 January 2020)Hey Everyone,

Today we have released our latest Gift Bag: Sourceror Secrets. This new content has been added to your game absolutely free and is filled with new features - including the ability to use your bedroll to restore Source Points and the inclusion of new talents to pick from when you create or respec your character.

The contents of each Gift Bag are accessible via the in-game menu where you can independently enable or disable each individual feature. And all of these new features are compatible with all prior Gift Bags (Beauty Salon, Song Of Nature and Order & Magic.)

Gift Bag 4 includes:

• 
From The Ashes
Party members automatically resurrect when using the bedroll out of combat.

• 
Source Meditation
Source Points are restored when using the bedroll.

• 
Divine Talents
Adds several new talents to pick from during Character Creation or Character Respec.

• 
Spirit Vision
Spirit Vision lasts forever and has a larger range.

Please note that once enabled, these features will roll over to your saves on PC, or vice versa on Switch if you have cloud save transfers enabled.

Remember, if you want exclusive updates on all things Larian, Divinity and Baldur’s Gate 3, make sure you’re signed up to the Larian Gazette at the following link: eepurl.com/gs7nAb

Happy adventures,
The Larian Crew

In addition to the Gift Bag content there are a number of updates and fixes in the update today, these cover:

Updates:

• Added Czech language

• Improved usability on the Larian Modifications menu

Bug FIxes:
-Fixed Achievements being locked in a new Campaign game having started a separate Adventure with Larian Modifications turned on first
-Fixed Black Cat becoming hostile after the client uses the Black Cat Whistle in multiplayer
-Fixed several issues with having two black cats after escaping from Fort Joy and having Nine Lives modifier turned on
-Fixed Sir Lora being a ninja. He now has correct footstep sounds.
-Fixed some dialogue inconsistencies in Fort Joy with Song Of Nature Gift Bag
-Fixed small text and name issues
-Fixed macOS 10.15 specific compatibility issues

Update 3.6.51.1333 (11 November 2019)Gift Bag 3 includes:

• 
Pet Power
Pet Power greatly enhances the summoning class and its infusion spells. With this feature, you can cast infusion spells on all available summons, not just your own Incarnate. Each summons receives different skills depending on the base elemental infusion type.

• 
Combat Randomizer
When entering combat, one or more random enemies will receive one of the new special statuses created specially for this feature. Think you know how a particular fight is going to go down? Not any more! This will change everything you thought you knew about combat, with each battle presenting a fresh new challenge.

• 
Nine Lives (Black Cat+)
Transforms the Black Cat into a follower. Once rescued, a whistle will appear in your inventory. You can use this if your cat gets lost or if you want to change who it follows.

• 
Improved Organisation
Find a collection of special bags that allow you to better (and automatically) organise your inventory.

• 
Sourcerous Sundries
In each major hub, you can now find a mysterious vendor selling exotic and potent artifacts. These artifacts can upgrade a character’s gear with immense power, bringing them up to the players' current level.

• 
Hagglers
Tired of forgetting to switch to your 'haggling' character when talking to traders? Now the reputation and skill of your whole party can help you wrangle the best prices!

Please note that once enabled, these features will roll over to your saves on PC, or vice versa on Switch if you have cloud save transfers enabled. These new features come free and are automatically downloaded to the game.

Remember, if you want exclusive updates on all things Larian, Divinity and Baldur’s Gate 3, make sure you’re signed up to the Larian Gazette at the following link: Larian Gazette

Happy adventures through Rivellon,
Larian Crew

In addition to the Gift Bag content, there are a number of fixes included in the patch today. These cover:

Updates:

• Added Japanese language

Bug Fixes:

• Fixed crash in multiplayer Mac-PC crossplay with Crafter’s Kit enabled

• Fixed crash related to loading saves with Larian modifications enabled

• Fixed major issue related to enabling/disabling Larian modifications in conjunction with community mods

• Fixed issue where player could steal Drudanae from the Elf Herbalist without any consequence

• Fixed player not receiving points for level up if inside Magic Mirror

• Fixed the Battered Raft being destructible

• Fixed music not playing during loading sequence when Larian modifications are enabled

• Fixed rare issue with Alexandar remaining in battle even after death

• Fixed rare issue when failing to pickpocket Meistr Siva

• Fixed rare chance of player ending up stuck in combat during the fight for the Divinity

• Fixed minor issues with UI selection when playing with a gamepad

• Fixed small issues with VO and dialogue in Herb Gardens

• Fixed minor text and localization issues

• Fixed minor visual and animation issues

Update 3.6.48.3268b (04 September 2019)We have two pieces of exciting news to talk about today.

First, today marks the release of a new Gift Bag: Song of Nature. There are thousands of mods out there but some have proven to be quite popular within our team and we decided to turn them into game features. Full credit for this goes to each and every mod-maker we reached out to for this to come to light. We've tried to do their ideas justice by fully integrating them into the game and developing them further. There is now a special entry in the in-game menu from which you can access all these features and the list will be extended with future Gift Bags, with original content to come. 

Secondly, we have some massive news for you. If you happen to own a Nintendo Switch, then you’ll be able to take all your hundreds of hours of gameplay on the go from today. Divinity: Original Sin 2 has just been released on the Nintendo E-Shop, and it comes not only with all of the Gift Bags you’ve enjoyed on Steam, but also cross-save progression between the Switch and Steam. 

It works pretty simply: once you buy DOS2 from the E-Shop and load up the game, you’ll be asked if you want to link to Steam. If you choose to, it’ll automatically grab your saves from the elusive and impenetrable Steam cloud (you’ll see how we managed this next week), and your save will be playable on the Switch. It works vice-versa, too. Finished with a game? It’ll upload the save back into the cloud. You’ll need to be connected to the internet as well as Nintendo’s online service, but you’ll need that anyway if you’re venturing into four player coop on the Switch (which is totally possible!)

We’re extremely proud to be able to bring this to the players in cooperation with Nintendo and Valve who helped us plug everything together.

Happy adventures through Rivellon,
Larian Crew

Gift Bag 2 features

• 
Crafter's Kit
Plenty of new recipes and unique items to craft!

• 
Endless Runner
Find a new icon in your Hotbar which you can use to toggle sprint on and off. Sprint increases your movement speed of your party and the movement speed of your followers.

• 
Animal Empathy
Allows all player characters to talk to animals without having to spend a talent point. Also Changes Pet Pal talent to grant maximum positive attitude in all conversations with animals.

• 
Fort Joy Magic Mirror
Manifests a Magic Mirror in the Arena of Fort Joy, along with a new Character Creation level. This allows you to respec before moving on to the next act of the game.

• 
8 Action Points
Increases the base maximum Action Points of hero characters to 8.

• 
Herb Gardens
Plant your own herb garden! Take any herb and combine it with a bucket to create a seedling. Then just place your seedling in the ground and watch it grow.
We will have additional Gift Bags of free and cool content for you in the coming months, too!

Special thanks to Helaene, Kalavinka, LadyCassandra, Rockfire, LaughingLeader, SimranZenov, Elvasat, Baardvaark, JonTerp, DeadlyEssence01 and The Composer for creating the awesome mods these features were inspired by.

In addition to the Gift Bag content, there are a number of fixes included in the patch today. These cover:

Bug Fixes:

• Fixed rare crash when using the Magic Mirror in multiplayer

• Fixed rare crash when returning to the Main Menu from Story

• Fixed issue with conjuring Incarnates on electrified water surfaces

• Fixed some inconsistencies between in-game models and portraits

• Fixed skills not staying on hotbar after being unmemorized

• Fixed character portraits getting stuck to the cursor in certain situations

• Fixed rare chance of player indefinitely boosting stats while in multiplayer

• Fixed rare issue with turn order after player gets knocked down

• Fixed several small UI issues

• Fixed small text and name issues

• Fixed minor visual and audio issues

Update 3.6.37.7694 hotfix (10 May 2019)
• Korean is added as a language

Update 3.6.37.7694 (08 March 2019)Updates:

• Added new Character Creation assets

• Mac Pro 2013 now supported

• MacOS 10.14.4 introduces a fix for Apple Gamecenter lobbies

Bug Fixes:

• Fixed a rare crash when joining multiplayer games with certain mods

• Fixed save file compatibility issue

• Fixed an issue with using the Swornbreaker in multiplayer games

• Fixed issue with player fast-traveling to Lady Vengeance

• Fixed Dashing June not taking gold from player inventory

• Fixed Sir Lora incorrectly absorbing Source

• Fixed the Frozen Family incorrectly initiating combat if defrosted in a certain way

• Fixed issue with Malady not appearing on the lower deck in some situations

• Fixed issues with players not receiving Seascape and Liberator achievements

• Fixed issues with The Gargoyle's Maze quest not appearing in the Journal under certain circumstances

• GM: Fixed issues with certain children missing faces and limbs when switching torsos

• Fixed minor visual and audio issues

• Fixed some dialogue issues

• Fixed UI cutoff in Spanish

Update 3.6.36.3440 (15 February 2019)Updates:

• Italian is added as a language

Mac Specific Bug Fixes:

• Fixed visual issue with journal pages

• Fixed scrolling issue when using a mouse wheel

Bug Fixes:

• Fixed empty containers not closing with space bar

• Fixed certain NPCs not entering combat when attacked from a distance

Update 3.6.36.1643 (07 February 2019)
• 
Hi Everyone,

• 
Our latest update for Divinity: Original Sin 2 - Definitive Edition is now live! We've addressed the AI skipping turns and issues with loading saves when certain mods are in use.

• 
Wishing you happy travels through Rivellon!

• 
Larian Crew

Full changelist below:
General issues:

• Fixed AI skipping turns in some cases

• Fixed crash loading saves with certain mods

Mac Specific:

• Initial support for Intel Iris configs

• The launcher now shows on first launch so you can select a language

Update 3.6.35.8270 (31 January 2019)Updates:

• The Kraken is now immune to Chicken Form to avoid breaking certain animations

• Cursor-Focused Movement is enabled by default when creating a profile

• The Resurrection Idol can be chosen only once, and henchmen can no longer do the related quest

• Teleporter Pyramids are no longer removed from the inventory after the Wellspring is destroyed

• Targh now has the Troll Blood status

• Crispin no longer joins combat with NPCs

Bug Fixes:

• Fixed a crash when loading savegames that were made with preset mods enabled

• Fixed a rare crash related to using a Razer keyboard and trying to connect to host in multiplayer

• Fixed a crash when using Magic Mirror from Active Search as the second player in split screen

• Fixed a crash when loading a save or starting new campaign in Simplified or Traditional Chinese

• Fixed a crash happening when using a gamepad to close the level-up confirmation message

• Fixed an issue with lobbies timing out instead of closing when the host leaves

• Fixed status modifiers on weapons disappearing after saving and loading

• Fixed some corpses not showing up as Empty after getting looted

• Fixed summons occasionally spawning without the correct buff on stats

• Fixed incorrect party alignments when attacking Tarquin

• Fixed Dallis’ dragon transformation when leaving Fort Joy

• Fixed Dallis not having the correct weapons in later acts if defeated at Fort Joy

• Fixed the Vault of Braccus Rex quest not closing correctly after Act One

• Fixed the Burning Pigs quest not closing when all pigs are killed

• Fixed Mona’s reaction to her Diseased status being healed in certain conditions

• Fixed being able to avoid combat with Andras after leaving the Crypt

• Fixed the corpse in the elven encampment being moveable

• Fixed an issue with the placement of eggs in Wrecker’s Cave

• Fixed an issue with missing trap feedback on the Source Bridge

• Fixed the crafting menu not closing after combining a Broken Lever with a Silver Level Shaft

• Fixed another player being able to receive the reward for the Murderous Gheist quest while in a different party

• Fixed ghosts’ behaviour after the ritual is stopped in Ryker’s Mansion

• Fixed Sebille not leaving with Shadow Prince after Mother Tree is killed

• Fixed the reactions of kids and Ryker’s servants to being pickpocketed

• Fixed Barin not fleeing the scene after being teleported to the boat

• Fixed an issue with the Evasion Aura skill status icon appearing infinitely

• Fixed characters never ending their turn if provoked on a hazardous surface

• Fixed Sebille refusing to teach the scar song despite having a good relationship with the player

• Fixed the Mask of the Shapeshifter not working in the epilogue

• Fixed the possibility of getting stuck in an endless fight with Beast during the epilogue

• Fixed the map marker not being highlighted when the player clicks ‘On Map’ in the journal

• Fixed the assault on the Lady Vengeance quest occasionally being completed even if all playable characters are dead

• Fixed an issue where cancelling lockpicking with the controller caused players to leave stealth

• Fixed an issue with the display map showing up as black when a second player joined an ongoing session in split screen

• Fixed issues caused in the final fight if an ally is encumbered

• Fixed an issue with skill casting not cancelling when dismissing a tutorial popup

• Fixed Time Warp giving two extra turns instead of one when used during a delayed turn

• Fixed an issue with crafting poisoned food and drinks using objects that are already poisoned

• Fixed a rare issue with being unable to join the fight for Divinity when loading savegames

• Fixed shapeshifted Fane being unable to solve the puzzle in Lucian’s Tomb

• Fixed Beast being unable to fight in ambushes if the player doesn’t speak to him at the start of Act Two

• Fixed Source Puppets getting stuck in an incorrect state after being summoned

• Fixed a feedback issue when trying to identify objects with insufficient AP

• Fixed the journal entry for A Lizard Nightmare quest

• Fixed an issue with two Ascending companions not entering combat if the player chooses to not become a new Divine

• Fixed Wind-up Toys spawning twice after the wedding cake is attacked

• Fixed a rare issue with Waypoints becoming unusable in Honour Mode

• Fixed an issue with player characters sometimes getting stuck in dialogue mode

• Fixed Gareth not appearing on the Lady Vengeance if all the Seekers are killed in Fort Joy

• Fixed the content menus in crafting not appearing if the player interacts with an object or NPC while it’s open

• Fixed the player character losing the ability to speak to NPCs after pickpocketing someone in Fort Joy

• Fixed Alexandar sometimes getting stuck at Fort Joy’s gates and not appearing at the end of Act One

• GM: Fixed a crash related to changing atmosphere when four clients are connected

• GM: Updated books containing placeholder text at the start of The Dark Eye campaign

• GM: Fixed stats for the Source Titan

• GM: Fixed several minor gameplay issues in The Dark Eye campaign

• GM: Fixed camera bounds on the Demon Ark in The Dark Eye campaign

• GM: Fixed containers not opening and closing correctly in certain situations

• GM: Fixed issues with the GM’s ability to add and move items in character inventories

• GM: Fixed hotkeys for Skill Panel, World Map, and journal when possessing a creature

• GM: Fixed the display of skills in the Spellbook after selecting monster skills

• GM: Fixed an issue with the level loading incorrectly for the first player if they confirm in Character Creation but the second player leaves the game

• GM: Fixed an issue with opening the Custom Stats tab with a gamepad 

• Fixed an issue with text overlapping and getting cut-off in German and Russian

• Fixed minor issues in dialogue and text

• Fixed several incorrect or missing icons for objects and talents

• Fixed minor issues with skill casting effects and animations

• Fixed missing or incorrect portraits for several NPCs

• Fixed many interface readability, usability, and control issues

• Fixed minor texture and item placement issues

• Fixed certain animation and pathfinding issues

• Fixed several minor sound issues

Update 3.6.33.5509 (7 December 2018)Hi everyone,

We have released a new update today to fix a crash (or black screen), that could occur when starting or alt-tabbing the game for a small percentage of our Windows 7 users.

Please keep reporting any issues you encounter.

Larian Crew

Update 3.6.33.2684 (5 December 2018)Hi everyone,

The latest update for Divinity: Original Sin 2 - Definitive Edition is now live!

If you've been looking for new ways to create Static Cloud Arrows, Explosive Arrows, or grant immunity to Madness we have you covered with new recipes in this update. It's easier to be Sir Lora's shield now that he's ignored by Shriekers and your battles will be easier to navigate thanks to notifications in combat being moved up. We've also addressed issues with the combat log.

Enjoy your adventures throughout Rivellon!

And if you're interested in how Divinity: Original Sin 2 came to be, there's a making of documentary here: https://www.youtube.com/watch?v=A_wKAmBEa8Q

Larian Crew

Full patch notes below:

Updates:

• More than 15 items in the barter window are now allowed when using a controller

• The correct DOS2 edition launches automatically when receiving a multiplayer invite instead of having to manually select it in the launcher

• Moved notifications to allow better visibility during combat

• Party members now run through non-damaging surfaces like oil and ice automatically

• Dimensional bolt now correctly heals undead when rolling poison damage

• Lohse can no longer bypass the Doctor’s possession by wearing an Immune to Charmed item

• Summons no longer teleport together with their masters in Arena Mode

• Tentacle lash is no longer affected by low ground penalties

• Worm tremor no longer entangles undead characters when they have active magic armor 

• The unique gloves Soft Touch now allow the wearer to cast Healing Tears instead of setting the status directly

• Sir Lora is now ignored by Shriekers

• Added 5 per cent accuracy and dodging bonuses for players in Story Mode to match Explorer Mode. Also decreased Story Mode NPC’s accuracy by 15 per cent

• The Apotheosis tooltip now mentions the increased primary attributes

• Reallocated Radeka's attributes in the Arena to have more points in Wits, making her Savage Sortilege talent more useful with a new Critical Chance of 8 per cent

• Potions of Strong Will and Cryogenic Stasis now provide immunity to Madness

• Added new recipes:

• Stunning Arrowhead + Well = Static Cloud Arrowhead

• Stunning Arrow + Well = Static Cloud Arrow

• Stunning Arrowhead + any source of water = Static Cloud Arrowhead

• Stunning Arrow + any source of water = Static Cloud Arrow

• Fire Arrow + Any oil source = Explosive Arrow

Bug Fixes:

• Fixed windows7 specific issue when changing vsync settings

• Fixed a crash on start-up related to cloth settings. Added a ClothGPUAcceleration option in the graphicSettings.lsx file for users experiencing issues with this

• Fixed Fake Fullscreen always using the desktop resolution. It should now allow resolutions lower than the native resolutions. 

• Fixed not being able to write to network paths on start-up (Failed to create dir:\\ error)

• GM: fixed several minor visual and gameplay issues with The Dark Eye campaign

• GM: added default music settings to The Dark Eye campaign

• GM: fixed lighting issues when loading a level with default atmosphere

• GM: fixed a crash related to changing levels right after changing the atmosphere 

• GM: fixed item generation levels being incorrect when using keyboard input

• GM: fixed a visual issue in the Character Creation screen for clients after a party reroll 

• Fixed an issue with changing graphics options and pressing the close button 

• Fixed an issue with clients connecting to hosts with several mods installed and enabled

• Fixed inactive quests not being hidden correctly in the journal

• The correct Game Edition is now automatically launched when receiving an invite

• Fixed tooltips sometimes not fitting on the screen

• Fixed the launcher buttons not being visible on certain machines with a specific combination of display scaling and Windows versions

• Drag and drop is now cancelled when switching characters during combat to avoid issues and exploits with summons

• Fixed the combat log not automatically showing the latest entries

• Fixed a rare crash when opening and closing the same dialogue many times in a row

• Fixed not being able to progress to Act Three due an issue with Malady’s dialogue

• Fixed a crash related to taking shared gold from a dead party member (when buying resurrection scrolls, for example)

• Fixed a rare crash related to video playback

• Fixed a crash when trading a large amount of items

• Fixed a crash related to receiving the Eternal Blade

• Fixed certain mods causing a blocker with Malady’s dialogue when trying to go to Act Three

• Fixed a Game Over message appearing in rare cases during the endgame dialogue. The epilogue should now show correctly.

• Fixed not being able to talk to Saheila anymore after escorting her to the camp

• Fixed Corbin not teleporting to the Lady Vengeance correctly

• Fixed a memory and performance issue when AI needs to evaluate too many barrels during combat

• Fixed Malady incorrectly starting The Weakening event on the Lady Vengeance 

• Fixed a visual issue with the inventory after using the Shapeshifter Mask

• Fixed an issue with the Seven Altars achievement

• Fixed Almira disappearing if players were doing her quest in two separate parties

• Fixed an alignment issue with Zaleskar and Sergeant Zrilla on the Lady Vengeance

• Fixed multiple players being able to use the same consumable at the same time

• Fixed an issue with the Bard’s dialogue in Arx when one player character has already tried to pay him

• Fixed not being able to do certain actions in the inventory after dismissing a party member

• Fixed certain tooltips reserving empty space, which made them larger than necessary

• Fixed combat continuing after escaping the secret room in the Lady Vengeance

• Fixed an issue with teleporting party followers when freeing Saheila after the fight with Roost

• Fixed not being able to cast certain spells in the tutorial after loading a savegame from the main menu

• Fixed not being able to cast spells by opening the skill hotbar

• Fixed surfaces re-appearing incorrectly after saving and loading

• Fixed several portraits not being rendered correctly for specific NPCs

• Fixed not being able to click on the top left blocks of the pipe puzzle in Arx

• Fixed not being able to rejoin an ongoing Arena match in some cases

• Fixed certain items floating in the air after stacking and destroying other items beneath them

• Fixed infinite loading screen when connecting to a lobby that no longer exists

• Fixed an exploit that allowed players to take a trader’s gold in controller mode

• Fixed Traditional Chinese being labelled incorrectly in the launcher

• Fixed vibration being reset to zero after opening the audio menu

• Fixed selection issues in the skills interface after memorizing or forgetting a skill

• Fixed an issue where player 1 could affect the interface of player 2 in split screen during combat

• Fixed container interface not closing when switching characters

• Fixed the Toggle Info button not working correctly in the Actions menu

• Fixed the Lone Wolf Talent not taking the skill cap into account in Character Creation

• Fixed the map filter on the lobby screen

• Fixed item rotation when using the shoulder buttons on a controller

• Fixed an issue with getting stuck when refreshing the list of lobbies 

• Fixed an issue with cancelling lockpicking in stealth also cancelling stealth

• Fixed incarnates not teleporting correctly when using gateways or waypoints

• Fixed an issue with characters still being in the Magic Mirror during a level swap

• Fixed summons not getting the correct music instrument assigned if summoned out of combat

• Fixed the dialogue interface being displayed incorrectly when clients in hotseat mode would connect to an ongoing multiplayer game

• Fixed the amount of available talent points not updating correctly

• Fixed the saving progress icon not being displayed in some cases

• Fixed the map interface not updating correctly when switching characters

• Fixed weapon shadows appearing when certain enemies are invisible 

• Fixed armor values not updating correctly when equipping an armor piece

• Fixed Oil Voidlings constantly exploding and being healed during combat

• Fixed the camera not following the player characters correctly in Wrecker’s Cave

• Fixed portraits not updating correctly after using the Shapeshifter Mask

• Fixed selection looping from bottom to top in several interfaces

• Fixed a selection issue in several interfaces after closing tutorial messages

• Fixed the inventory being stuck in a locked state if the player opened it during a dialogue

• Fixed an issue with entering combat incorrectly when stepping onto a party member’s surface

• Fixed all NPCs reacting to selling the Djinn’s amulet in Reaper’s Coast

• Fixed Dallis not being able to use ladders correctly in Arena Mode

• Fixed Sir Lora teleporting to the wrong location in the Arena of the One

• Fixed Almira’s source point quest not closing correctly

• Fixed Veiled Undead status not being restored correctly after being resurrected

• Fixed an issue with the Playing Dead status being stuck on Fane when the party is teleported to the Lady Vengeance for the first time

• Fixed Sir Lora not following the party anymore in certain conditions. Talking to him again should fix current savegames

• Fixed multi-select not being deactivated correctly when closing a container

• Fixed Almira not following the party anymore during her escort

• Fixed crime investigation not stopping after a successful bribe

• Fixed Ryker’s Mansion hatches not being opened the first time, even when the player has enough strength

• Fixed voidwoken hatchlings near Peeper counting towards the player’s Villain tag

• Fixed enemies receiving a killing blow from Lavafall in Arena mode

• Fixed Hannag’s quest not closing correctly if she dies as Hannag reborn

• Fixed the Lost and Found quest journal not closing correctly when moving on to the Nameless Isle

• Fixed the Death Belowdecks quest not updating correctly when Magister Waters is dead

• Fixed Magister William sometimes surviving Windego’s Source Blast 

• Fixed starting equipment Threadbare Gown not being shown correctly on undead lizards

• Fixed the Damaged Oil Pump not accepting the correct lever combination after failing it at least once

• Fixed Magister Reed not always reacting correctly to attacking Higba

• Fixed projectiles not doing any damage on certain spots of several arena maps

• Fixed several smaller visual issues with terrain all over the game

• Fixed the Arx Destroyed ending movie not playing correctly

• Fixed not being able to trade with Papa Thrash when he invites Beast to the undertavern

• Moved status icons up slightly in Chinese and Traditional Chinese languages to improve readability

• Fixed not being able to poison all types of fish

• Fixed attributes not going over 30 inside the Magic Mirror when they should go up to 40

• Fixed the controller point being visible in the Magic Mirror

• Fixed the readability of the text in the Teleporter Pyramid’s interface

• Fixed the selector not being in the correct place near your player character at the start of a turn in Arena Mode

• Fixed certain summons taking minor magic damage from the surface they were created from

• Fixed traps on the Source Bridge in Reaper’s Coast staying invisible even when stepping on them

• Fixed move action not being cancelled when activating the hotbar

• Fixed an issue related to crimes and areas being in alert mode while having Sir Lora in your party

• Fixed Gheists reacting to crimes committed near them while they should not be able to talk

• Fixed the borders of all arena maps

• Fixed several minor sound issues 

• Fixed several minor interface readability and usability issues

• Fixed several minor level design and item placement issues

• Fixed certain texts being cut off in French, Spanish, German, Russian, Chinese and Traditional Chinese

Update v3.6.32.4166 (16 November 2018)
• Fixed game crash after DXGI_Error_DEVICE_Removed

• Fixed issues related to changing display modes in graphics options

• Fixed Windows 7 compatibility issues

• Fixed DirectX errors related to 144hz screens (also gave DXGI_Error_Device_Removed error)

• Fixed alt-tab stability issues

• Fixed crash on startup related to graphics settings

• Fixed Fake Fullscreen resolution issues

Update Hotfix v3.6.32.1810  (08 November 2018)Hi Everyone,

Our latest update is now live. This update fixes a known crash for some users and adds extra logging information to help us make your game experience even better.

Please keep reporting any issues you may have.

Larian Crew

Update Hotfix v3.6.31.2130  (18 October 2018)Hi Everyone,

Our support team flagged a few urgent issues, so we are releasing a second hotfix to address them. Thanks to the detailed information sent in by community members, we were able to quickly track down and fix them!

Larian Crew

• Fixed Alexandar, Han and Sergeant Zrilla being hostile towards the player on the Lady Vengeance

• Fixed infinite loading screens for specific savegames

• Fixed issues with automatically unlocking the third Source Point under certain conditions. Unfortunately, this fix is not retroactive. Savegames that already have the third Source Point unlocked should be able to progress without issues, and the unlocked Source Point will not be removed by this fix.

Update v3.6.31.1571 (16 October 2018)We're releasing a hotfix following our larger patch from last week. Some issues slipped through our net and we would like to address these with today's hotfix.
Crashing while saving in multiplayer should now be fixed and we've disabled the overhead interface that was causing visibility issues of other information on the screen.

Please keep reporting any issues you may have!

Thanks, 

Larian Crew

Changes for this hotfix:

• Disabled the overhead interface when taking damage, which was causing general visibility issues to other interface elements] 

• Fixed a crash for Windows 8 users on startup

• Fixed an issue related to unlocking a third source point in Act Two

• Fixed an issue related to saving in multiplayer under certain conditions

• Added Traditional Chinese Launcher

Update v3.6.29.1090 (06 September 2018)
• Added a Definitive Edition tag to GM campaigns published in the new version since they are not compatible with Classic Edition.

• Fixed a blocking issue related to saving or opening menus right before a companion initiated a dialog with you. Loading the save would block the player.

• Fixed a crash related to status change and loading a save

• Fixed a crash related to changing equipment (when switching characters in character creation for example)

• Fixed an issue with the meat golems in Fort Joy Castle. They now correctly attack their prison doors again

Hotfix v3.6.29.390 - Fix for Chinese players  (04 September 2018)Hello,

We have published a hotfix that fixes a crash that was happening for Chinese players that were using a controller.

Thank you very much for your patience and understanding.

Kick some Magister butt,

Larian Crew

Hotfix v3.6.28.9969  (31 August 2018)Hello everyone!

We have been watching the problems coming in, and have tried to address a couple of the issues some of you have been experiencing.

We have updated the game with a hotfix that should make the game more stable.

Now onward to divine glory!

The People at Larian

Editor Update  (24 May 2018)
• updated The Divinity Engine 2 to the newest version

Update 3.0.226.993 CN (17 May 2018)
• added Chinese subtitles

Update 3.0.226.993 LOCA (16 May 2018)
• Game Master Mode: Fixed Medusa head giving wings instead of snakes

• Game Master Mode: Fixed a bug where selected talents of creatures were blocked or removed after saving and loading

• Game Master Mode: Fixed a bug where NPCs could lose assigned abilities and talents

• Game Master Mode: Player can no longer send a party invitation to a possessed creature, which broke the GM's inventory

• Game Master Mode: Custom GM adventures now allow GM add-ons

• Game Master Mode: GM can now set lockpick level

• Game Master Mode: GM or possessed creature should not see game shroud

• Game Master Mode: Skills given by GM are now in the correct section

• Game Master Mode: Skills given by GM can now be unlearned

• Game Master Mode: Fixed items taken from creatures being marked as stolen

• Razer Chroma support added for compatible devices

• Clarified options with tooltips

• Controller UI: Can now identify items in another character's inventory

• Set all ghosts to ‘Floating’ by default

• Multiple text fixes

• Fixed name reset when someone joins in Character Creation

• Removed the confusing error message 'Connection to the Larian support server failed’

• Fixed Arran's treasure table

• Private party quests now share updates with the party

• Removed Global Chat

• You can now remove player marker from map in controller UI

• Fixed crash when started from GeForce Experience

• Fixed crafting list being locked until you visited runes panel

• Fixed turn counter appearing on Source Mute status after dismissing and re-inviting player

• Fixed crafting progression bar not showing sometimes

• Fixed permanent statuses showing a turn counter

• Fixed controller UI renaming character requiring two confirmations

• Fixed terrain transmutation scroll icon

• Fixed Source fountain showing internal name

• Fixed tooltip issues where they'd disappear or not show anymore

• Fixed issues with the prompt to hold 'B' to end turn 

• Fixed skills sometimes not being added to available skills pool

• Fixed empty portraits when clicking accept in character creation before fading is done

• Fixed right clicking terrain sometimes not cancelling queued actions

Update 3.0.190.74e (24 April 2018)
• Spanish subtitles added

Update v3.0.190.74c (20 April 2018)
• Polish subtitles added

Hotfix v3.0.190.74 (22 March 2018)We've released a small hotfix that addresses Shriekers becoming invisible for some people with mods.
They are now targetable again and still as dangerous to the Sourcerers as before.

Update v3.0.180.158 (7 March 2018)Changes and improvements

• Crippling blow no longer hits allies

• Can now force formation when entering combat (formation UI)

• Listening in on another player's dialogue now autoscrolls

• Made puzzle maze portals interactable so that you can click both them and the gargoyle

• Improved physics on pipes and cogs in imp level in COS

• Improved a JumpToTurn story call so it doesn't cause loss of turns in combat

• Improved sound fx on sand storm

• Teleporting party characters outside of combat unchains them

• Certain characters that used to overreact to stealing will now first warn you

• Without pet pal, animals now animate and play sound fx when talked to

• When a character triggers a "stop stealing" dialog, another character can no longer rob the NPC blind without a reaction

• Followers and summons can now use the toggle actions button to perform certain actions

• Kemm's journal is quest item now so you can't sell it (by accident)

• Removed toys from treasure tables because they were confusing

• Attacking Gareth during ritual now interrupts it

• Added difficulty filter to lobby in controller mode

• All party members can talk to Victor Flynn about the coffin regardless of who read the letter

• Skillbooks now show required weapon

Bug Fixes

• Fixed a crash related to casting tentacle lash in certain conditions

• Fixed a crash related to listening to dialogs started by players that have left the game

• Fixed quicksave crashing under certain conditions

• Fixed a rare crash loading into the nameless isle (runtime error)

• Removed skill battle shouts on humanoid NPC’s

• Fixed party members becoming unchained after using certain waypoints or entrances

• Fixed savegame names sometimes having the wrong location by default

• Fixed not being able to equip items from the player’s main character just after recruiting new companions (when using a controller)

• Fixed not seeing the second player’s portrait sometimes when joining the game in splitscreen

• Fixed Reactive Shot not working correctly in the bonus range area when the player has higher ground

• Fixed turn being skipped when stopping a moving character (when using a controller)

• Fixed error 300 on loading savegames (for specific cases)

• Fixed dialog log being cleared for the host when removing other players from the active party

• Fixed Action Point bar sometimes disappearing (when using a controller)

• Fixed Hanag’s Supply Kit disappearing when loading a savegame

• Fixed Laser Ray sound effects

• Fixed portraits for characters that were shapeshifted when entering the magic mirror

• Fixed several dialog logic issues with shapeshifted characters

• Fixed potential performance drop when a female lizard character is charmed or sleeping

• Fixed timing and text for several journal updates

• Fixed not being able to receive quest rewards while having a charmed or polymorphed status. Reward is now delayed until player regains control of his character

• Fixed Lucky Charm not being shared between characters in the same party in multiplayer

• Fixed host lobby sometimes not appearing in LAN tab

• Fixed Matis sitting animation in Fort Joy

• Fixed first character in Driftwood arena having to skip turn

• Fixed being able to tell Slane you have killed Radeka even if you have not

• Fixed blessing bloodflow in Arx only working on part of the blood

• Fixed some AI grids

• Fixed paladin Blanchefort in Arx sometimes not giving reward

• Fixed roof on the Heroic Rescue quest house so that voidwoken cannot fly through it

• Fixed arena saying current turn is -1 if turns set to unlimited

• Fixed that you can talk to Ryker again after fleeing combat with him

• Fixed missing corpses of Lynn Pryce and Conway Pryce, if their spirits were consumed

• Fixed rare case bug of dialog not starting in End game tomb if you had made certain decisions

• Fixed combat not starting with Vasyna after you chose dialog option to fight 

• Fixed doctor in Arx still inviting player after turning hostile

• Fixed Dallis in other form not attacking anymore

• Fixed Dorian Gall having generic behaviour active when it doesn't make sense

• Fixed Fane's dialog not accounting for aborted love scene (Dark night of the Soul)

• Fixed that your betrayed companions could rejoin your party after accepting Doctor's pact

• Fixed magic mirror in controller UI still showing active search window

• Fixed Baran Levere not recognizing Ifan (Act 2)

• Fixed Eithne asking for the book after giving it to her

• Fixed NPCs sometimes joining combat with neutral alignment in multiplayer where it doesn't make sense

• Fixed dialogue between Shadow Prince and Red Prince where they don't seem to know each other

• Spoiler: Fixed several combat issues in the Counting your Chickens quest

• Spoiler: Fixed an issue related to destroying the Meistr’s Chair in her basement, causing her to return to her house

• Spoiler: Fixed combat issue when attacking the seekers as they leave the seeker camp

• Spoiler: Fixed being stuck in the dialog when the God King shows up and players are in 4 player multiplayer with a sworn character in the party

• Spoiler: Fixed not being able to talk to the ghosts of the sailors in Driftwood Tavern

• Spoiler: Fixed quest not closing when killing Saheila before freeing Amyro

• Spoiler: Fixed not being able to talk to Alexandar’s ghost in certain cases

• Spoiler: Fixed a scenario where Alexandar would be neutral towards the player’s companions

• Spoiler: Fixed Hannag not giving the player a source point after saving her

• Spoiler: Fixed voices of the Gods in the Hall of Echoes during Master Siva’s quest

• Spoiler: Fixed Dallis not flying away if the player almost killed her

• Spoiler: Fixed The Red Prince not waking up from his Dream with Stingtail under certain conditions

• Spoiler: Fixed possible dialog blocker after killing Mordus

• Spoiler: Fixed Drillworm not appearing after Alexandar dies during his own turn due to interaction with certain surfaces

• Spoiler: Fixed Windego having weapons when she is in prison in Arx

UI Fixes

• Fixed the memorised skills interface not updating immediately upon learning new skills

• Fixed an issue related to skills not showing up on the second skillbar depending the used resolution

• Fixed items being added to the skillbar twice when moving them between containers inside the inventory

• Fixed error messages regarding innate skills when pressing the Reset All button in the skills screen

• Fixed overlapping text in the Runes screen for certain items

• Fixed selection of items that have Rune slots when using a controller

• Fixed being able to see items from several players in the Crafting panel under certain conditions

• Fixed an issue related to unequipping two-handed weapons via context menu when using a controller. You can now immediately equip other weapons after doing this

• Added player feedback when trying to start an arena game with only one active team

• The skill bar lock is automatically unlocked when opening the skills panel

• Fixed summons being able to interact with crafting screen, allowing them to use, equip or pickup items

• Fixed sorting functionality in pickpocket interface when using a controller

• Fixed being able to drag other player's portraits around

• Fixed dialog options overlapping in some cases

• Fixed missing recipes after leaving party

GM Mode

• Added Game Master Journal feature: allows the GM to plan a campaign with notes and descriptions of events. This is not visible to the player.

• You can now make a copy of a scene

• Fixed a possible crash when clicking on certain campaigns in the Campaign List window

• Fixed a crash related to changing atmosphere several times

• Fixed items spawned by GM being unidentified by default

• Fixed selection issue in vignette on client side for players using a controller

• Fixed character position issue when host loads a scene from a mod and then disables the mod

• Fixed deactivated characters not being visible when gm does a party reroll

• Fixed items not being tagged as “unidentified” to players, even though the GM specifically made items to be like this

• Fixed broken characters when doing a party reroll and having players in splitscreen reconnect

• Fixed GM not being able to use Vignettes after using travel function on the overview map

• Fixed players with controllers being able to choose vignette answers before they are published

• Fixed vignette text that is displayed for players using a controller

• Fixed the combat log for the GM after doing an initial possess of the same creature

• Fixed Edit Skillset Sheet being broken after party reroll if the GM gane a player more than 12 skills of the same school

• Fixed available skills for several creature types (several had too many by default)

• Fixed GM not being able to drag and drop items from the ground onto creatures

• Fixed hotbar being active on the overview map screen when using a controller

• Skills dragged onto NPC’s no longer require that NPC to have free memory slots

• Equipment now scales with characters changed by the GM (not for players)

• Introduced level lock mode on spawn monsters panel!

• Fixed UI buttons overlapping text

• GM can now create unidentified items

• Player can use combat log in global pause mode

• Fixed game crashing when loading a savegame made with an addon after removing that addon

• Fixed rare issues with dead and joining characters during party reroll

• Fixed some creature portraits

• Fixed overview map blocking when travelling with a sticky on it

Modding / Editor

• Added localization modding support

• Added video modding support

• Added OnCharacterStartAttackObject and OnCharacterStartAttackPosition in story and behaviour scripting

• Added ItemAddBoost and ItemHasBoost in story and behaviour scripting

• Instance painting with existing instance groups now works in inherited levels

• Level data of inherited levels can now be edited

• Fixed the “Can’t load texture for preview of icon!” error on opening the

• character Icon dialog

Hotfix 3.0.171.819 (12 February 2018)Hi everyone,

We've just released a new hotfix to address some of the urgent issues affecting some playthroughs. Shriekers no longer wrongly hide, and for those who couldn't enter the -
Braccus Rex vault, now you can!

• Fixed being unable to enter the vault of Braccus Rex in Fort Joy

• Fixed companion items disappearing on death if the companion was pickpocketed before recruitment

• Fixed combat being stuck on enemy turn in certain conditions

• Fixed invisible shriekers in certain locations

• GM : Fixed trade inventory disappearing after GM kills a trader

• Restored LB/RB functionality when using a controller

Patch 3.0.169.700 (02 February 2018)
• Fixed Incarnate spells not showing up in the hotbar

• Fixed losing shroud progress after loading a savegame in patch6 (unfortunately, savegames made in patch 6 cannot be fixed, so you may want to load savegames that were made before if you want your shroud back)

• The extra sounds for casting spells are removed until their frequencies can be tweaked

Patch 3.0.168.526 (01 February 2018)Changes and improvements

• Added fast waypoint travel via the main map. Clicking waypoints now lets you travel to that location directly

• Added map markers for sub-region entrances and exits

• Added a “Toggle Screenshot Mode” button to hide the UI (default: F10)

• Added range value to ranged skill and ranged skill book tooltips

• Added sorting to the trade window

• Added “Sell all wares” option to the controller trade window

• Added highlighting of new recipes to the crafting window

• Improved selection of NPCs that have items right behind them. This should prevent accidentally triggering theft behavior

• GM mode: GM can now set XP gained from monsters

• Updated and fixed several journal entries

Balancing changes

• Rebalanced trader prices in the Nameless Isle and Arx regions

• Break the Shackles can be cast while Silenced-- removes Silence and Plague in addition to other statuses

• Maddening Song now targets only enemy characters

• Demonic Stare damage and restoration increased by 50%

• Taunt now pierces Physical Armour, costs 2AP, has a cooldown of 5 turns

• Incarnate no longer has Taunt on spawn

• Breathing Bubble now provides Silence immunity

• Improved scaling of Attribute buff from Encourage. E.g. +2 to Primary attributes at L7.

• Oily Carapace now removes Slowed

• Turn to Oil radius increased to 5m

• Gag Order now costs 2AP, damage increased by 35%

• Smoke Cover cost decreased to 1AP, increased cloud radius to 3m

• Black Shroud and Blessed Smoke Cloud now have 4m radius

• Bleed Fire now decreases Fire Resistance by 20%

• Wind Up Toy's Suicide now costs 1 AP, deals 15% more damage

• Dimensional Bolt damage increased by 10%

• Mend Metal and Soothing Cold armour restored increased by a 35%

• Cryotherapy now clears Burning and Necrofire

• Shocking Touch damage increased by 10%

• Petrifying Touch now costs 1AP

• Meteor Shower damage reduced by 10%

• Corrupted Blade damage increased by 30%

• Corrosive Touch damage increased by 10%

• Vacuum Touch damage increased by 100%

• Ground Smash damage reduced by 35%

• Death Wish no longer deals damage to the target

• Rain Of Arrows damage reduced by 50% to match other 3SP skills

• Sabotage range increased to 13m. Only characters with grenades and arrows are highlighted by Sabotage

• Equalize now costs 2AP

• Door to Eternity now costs 2AP

• First Aid range increased to 8m

• Supercharger bonus increased to 70%, tooltip now mentions that it can be cast on totems

• Arcane Stitch now removes Frozen, Stunned, Petrified, Plague, Suffocating, Poisoned, Burning, Necrofire, Terrified, Silenced, Taunted, Mad

• Shed Skin now costs 1AP

• Favourable Wind buff duration increased to 4 turns

• Flaming Crescendo can be set ignoring Magic Armour. Cost reduced to 1AP, delay before explosion to 1 turn

• Cannibalise now restores Vitality and Armours equal to what the summon has instead of only half. Cooldown to 2 turns

• Silencing Stare now destroys Magic Armour in the cone, cooldown increased to 3 turns

• Necromancer Totems now creates a totem next to every enemy, living or dead

• Steel Skin bonus increased by 35%

• Infect damage increased by 40%

• Fan of Knives damage increased by 25%

• Soul Mate now shares full Vitality and Magic Armour restoration instead of half. Duration increased to 3 turns, cooldown to 5 turns

• Flay Skin now costs 2 AP, destroys less Magic Armour, debuff lasts 3 turns

• Challenge cost reduced to 1 AP

• Acid Spores now fires 3 spores that each deals more damage, increasing total damage by 8%

• Farsight bonus range increased to 4m, no longer improves Accuracy

• Planar Gateway AP cost reduced to 0

• Cryogenic Stasis heals Undead instead of damaging them, removes Shackles Of Pain

• Fix Artillery Plant shooting 5 acid spores instead of 1. Its Poison Wave now costs 2AP instead of 4

• Fix Favourable Wind not displaying entire 10m radius on precast

• Fix Bull Rush not scaling damage with equipped weapon

• Fix tooltip of Thick of the Fight not mentioning size of the bonus

• Blessed water puddles and clouds now remove Necrofire

• Fix damage boosts on some framed runes not being consistent with unframed runes of same size

• Shields Up skill now requires another click to confirm activation to make it consistent with other skills

• Incarnate's Epidemic of Fire that is granted by Necrofire Infusion now correctly costs 2 SP

Bug Fixes

• Fixed several issues with Lohse’s quest line (relationship, dialogs)

• Fixed several issues with Withermoore’s quest line

• Fixed Tarquin not returning to the Lady Vengeance (again!)

• Fixed Tarquin being hostile while making major story progressions, resulting in Tarquin attacking the player or other NPC’s during certain scenes

• Fixed incorrect Tarquin dialog after returning to Lady Vengeance

• Fixed an issue where Malady would sacrifice herself even though the party already knows where to go

• Fixed an issue where talking to the Lady Vengeance ship head would not summon Malady

• Fixed an issue where the client would get stuck in a loading screen if the host has certain Mods installed

• Fixed a rare issue where custom characters would disappear from the party entirely after loading a save. Save games related to this issue should now be fixed

• Fixed several issues with combat and dialogs at the end of the game

• Fixed several issues with the use of the Magic Mirror

• Fixed a crash related to story not being initialized correctly in certain mods

• Fixed a crash related to loading save games with mods that are no longer installed

• Fixed a crash related to loading a savegame that had incorrect information on the state of certain surfaces

• Fixed a rare crash by opening the crafting menu during combat when using a controller

• Fixed a rare crash when reloading the same savegame a second time

• Fixed possible loss of savegame if a crash happens during the saving process

• Fixed Deploy Mass Traps spawning traps that do not explode

• Fixed Dragon’s Flight skill causing performance drops

• Fixed certain NPC’s not being aware of death fog areas

• Fixed an issue with skills not correctly getting added to or removed from the hotbar

• Fixed another case of certain stacked items reappearing after saving and loading

• Fixed several dialog issues related to joining, loading a level, and assigning characters while the host is in dialog with a companion

• Fixed several minor sound effects issues related to skills

• Fixed several minor texture issues

• Fixed origin music not playing correctly in certain encounters

• Fixed paladins attacking immediately after failing persuasion event at Windego’s prison in Arx

• Fixed Red Prince’s Achievement “A Dream Undone”

• Fixed the “Liberator” Achievement

• Fixed the “Convincing” Achievement from triggering incorrectly

• Fixed certain items being marked stolen in companion inventories after recruiting them again on the Lady Vengeance

• Fixed an issue with re-assigning of characters in multiplayer when one of the players was controlling a summon that is no longer under his control

• Fixed several incorrect crime behaviors in specific encounters

• Fixed not being able to get spells like Spirit Vision when being over your available memory cap due to items

• Fixed an issue when clients were connecting to the host while host was still loading into the character creation screen

• Fixed several issues with Play Dead skill when combining this with other skills or saving and loading while the Play Dead status is active

• Fixed not being able to easily select characters and objects during the Arena fight in Driftwood

• Fixed blocking issue when using Time Warp on a delayed turn

• Fixed companions incorrectly returning to their recruitment spots on the Lady Vengeance after returning from the Hall of Echoes

• Fixed Cursed Electrified Water and Cursed Electrified Blood surfaces turning into Cursed Water and Cursed Blood surfaces when a player absorbs the Electrified status by walking onto it

• Fixed summoned characters having blinded status when summoner is blindfolded

• Fixed certain enemies taking too long to spawn during combat

• Fixed persuasion feedback when persuasion is impossible

• Fixed “Steal and add to wares” option not correctly tagging items as wares

• Fixed Glowing Idol of Rebirth not triggering correctly when the entire parties dies

• Fixed several smaller issues related to journal updates, NPC alignments, dialogs and specific combats

• Spoiler: Fixed Ifan not participating in the combat following the decision to deny him his ultimate revenge

• Spoiler: Fixed eternal imprisonment when killing your romantic partner after the Dark Night of the Soul moment

• Fixed not being able to re-enter the arena if one of your characters is dead inside of it

• Fixed a blocking issue when the hosts disconnects and reconnects the controller during a loading screen

• Fixed certain NPC’s having incorrect talents and resistances after being Polymorphed

• Fixed several issues related to text cutoff in Russian

• Fixed an issue related to using a crafting station, which would incorrectly trigger hostile behavior from guards

• Spoiler: Fixed a blocking issue when saving and loading during the Kraken’s Death scene

• Spoiler: Fixed being able to make gods vulnerable in the hall of echoes after using Bless

• Spoiler: Fixed a blocking issue related to a character with the Promise dying during the final combat

• Spoiler: Fixed a blocking issue related to accepting the Promise with one specific character in a multiplayer game. The end game dialog was stuck in this case

UI Fixes

• Updated save and load UI’s for controller

• Fixed a rare issue where the Hotbar would disappear when using a controller after opening and closing several UI’s at the same time

• Fixed being able to accidentally lose skill points in Character Creation and the Magic Mirror when using a controller

• Fixed selection of items in rune crafting interface when using a controller

• Fixed the tooltip for surface and cloud durations during combat

• Fixed “Delay your Turn” button not being shown correctly during the first round of combat

• Fixed client Hotbar switching to second tab automatically after loading a save in split screen mode

• Fixed rune preview tooltips on armour pieces

• Fixed scrollbar position of the dialog window when using a controller

• Fixed text overlap in dialog log when the amount of NPC text was too large

• Fixed issues with controller disconnection during lobby menu

• Fixed overlapping Hotbars when another player dies while using split screen

• Fixed a portrait placement issue when using split screen combined with several summoned characters

• Fixed missing icons for journal updates in certain situations

• Fixed not being able to open the connectivity menu in the character creation screen when using a controller

• Fixed being able to repick heroes after setting ready state in the Arena Lobby when using a controller

• Fixed not being able to see high ground bonus damage on certain skills when using a controller

• Fixed difficulty setting text overlap in the game options screen when using a controller

• Fixed the summon’s amount of Source Points not always being correct

GM Mode

• Fixed Character sheet tabs after possessing a creature

• Fixed a crash on clients that do not have a character assigned during GM rolls

• Fixed a crash related to the host having certain mods enabled (like Bard and Artificer classes)

• Fixed several issues with scrollbars not appearing correctly

• Fixed camera position when double clicking on an item in the GM’s item sheet

• Fixed a blocking issue related to disabling add-ons and loading saves related to that mod

• Fixed GM being able to invite players while still in prepare mode

• Fixed stats for items that are increased in level through the Item Sheet. Their stats are now properly adjusted to their level

• Fixed surfaces dealing incorrect amount of damage when placed by GM

Modding / Editor (link to larian forum)[larian.com]

• Painted instances are now saved in level templates. (Not in this patch: New instances are not correctly saved for inherited levels)

• Ctrl+z no longer requires multiple actions to undo moves/rotates/..., depending on how many objects are selected

• Localization modding support added: Localization files are now read from mod folders as well (same folder structure as Data/Localization/{YourLanguage}/..., but now also in Data/Mods/{YourMod}/Localization/{YourLanguage}). Support for new files as well as overriding existing Localization files with the same name

• Video modding support added: .bik files now supported. Videos are now loaded from mod folders as well (same folder structure as Data/Localization/{YourLanguage}/Video, but now also in Data/Mods/{YourMod}/Localization/{YourLanguage}/Video). Support for new files as well as overriding existing videos with the same name

• Right click > Move to Level now works properly instead of creating a _merged.lsf file

• Open File dialog (single file) now returns the first selected file when multi-selecting

• Less sporadic camera jumps

• Possible crash fixed when checking out level data when generating the AI grid

• Mod load order fixes (load order internally would not always match with the settings in cases where add-ons depended on other add-ons)

• Fix for "Can't load texture for preview of icon!" on opening character Icon dialog

• Import visual resource browser now default searches for .lsm instead of .gr2

• Terrain Painter: Terrain selection overlay now hides while editing the terrain

• Journal Editor: Possible crash fixed when opening the quest overview with 2 quest pages open

• Instance Painter now saves its settings better

• Animation Resource Editor: Animation text keys can be added via right click

• Level browser: Level thumbnails for Larian levels now visible

• Level browser: Basic and Empty level blueprints now have the correct icon and banner

• Added new ShowNotification parameter for CharacterAddSkill in story (it already existed in behaviour script)

• Added new ItemLevelUp and ItemLevelUpTo calls in story

• Added new GetSurfaceTurns query in story and behaviour script

• Added new ItemGetRuneItemTemplate query in story and behaviour script

• Added new ItemInsertRune and ItemRemoveRune queries in story and behaviour script

• Added new RuneInserted and RuneRemoved events in story and behaviour script

• Added new ItemAddBoost call and ItemHasBoost query in story and behaviour script

• Added new OnCharacterStartAttackObject and OnCharacterStartAttackPosition events in story and behaviour script

• The GetStatusTurns query in story and behaviour script now returns -1 instead of 0 for statuses with infinite lifetime

• The ItemGetStat query in behaviour script can now also get information about the following properties: VitalityMax, PhysicalArmor, PhysicalArmorPoints, Movement, Fire/Earth/Water/Air/Poison/Piercing/Physical/Corrosive/Magic/ShadowResistance, Initiative, Willpower, Bodybuilding

Update for Divinie Ascension (16th January 2018)
• Update to Artbook, Lorebook and FLAC/Wav soundtracks.

Update (12 January 2018)
• Updated the Editor to version 4.

Patch 3.0.159.021 Hotfix (07 December 2017)
• 
Hi everyone,

• 
In our enthusiasm to get as many issues fixed as we could in our latest patch, a bug slipped through the net! This hotfix should address the most urgent problems, but we will continue to look into your feedback on the patch. 

• 
Don't forget to report any issue here on the forums, or contact our support via supportdos2@larian.com and we will do our best to get critical problems out of the way as soon as possible.

• 
Fixed an issue making items used via the hotbar cost an incorrect amount of AP

• 
Fixed a problem regarding destroyed visuals reappearing when loading a savegame from the previous patch

• 
Fixed context menu in GM character management panel

• 
Fixed a crash related to split-screen in character creation 

• 
Fixed a visual problem related to split-screen when using the magic mirror

Patch 3.0.158.595 (05 DEcember 2017)Greetings all!

Thanks to the support and feedback from you our players, the latest patch comes chock full of fixes and updates. So, hats off to you, community. (Unless it’s a bicorne hat, in which case we may keep it firmly on our heads. Those tend to get lost.)

One feature many of you requested was the ability to turn off the automatic addition of skills or items to the hotbar. Another feature that might make life a little easier for you: having Lucky Charm on one character now applies that talent to the whole party. And lockpicks and trap disarm kits are now shared automatically via Magic Pockets!

Along with the many bug-fixes we’ve made improvements all across the game, including to the UI and to Game Master Mode. We’ve also made changes that will increase compatibility with mods. You’ll find the full list below. (Some of the fixes apply to story so beware, here lieth spoilers.)

Thanks again for your help and support, you’ve helped make 2017 an extraordinary year for Larian. We wish you all a happy and healthy holiday season.

The Larian Team

Changes and improvements

• Added a toggle in the options menu to automatically add certain groups of items or skills from the hotbar

• Lucky Charm is now a party-wide talent. Players no longer need to select the character with the talent to open containers

• Added exact armor values to controller mode UI when hovering over enemies

• Arena lobby settings are now saved while in the same play session

• Fixed issues with reassigning middle mouse button and right mouse button

• Lockpicks and trap disarm kits are now shared automatically via Magic Pockets

• Improved selecting doors when using a controller

• Added the ability to drop or move items to a specific location in the world when using a controller. The “hold in hand” option now has a context menu

• Added friendly fire damage from traps to combat log

• Added Summoning information from NPCs to combat log

• Updated save/load interface when using a controller

• Added extra dialog animations to Trolls

• Revealed items are now highlighted when pressing ALT, after the player has revealed them

• Improved the flow of the companion dialog between Sebille and Stingtail

• Changing equipment or using items now breaks “Play Dead” status

• Updated several visual effects and sound effects to certain regions, story moments and skills

• Added player feedback when an enemy is immune to a certain type of attack

• Improved the journal update when picking up a purging wand in Braccus’ vault

• Improved the timing of certain quest rewards during dialog

• Splitscreen mode in Character Creation now allows players to edit their characters again after having pressed Start

• Fixed the issue where, under certain conditions, Tarquin wasn’t moving from the Lady Vengeance to the Stonegarden

• You can now create Armour of the Eternals with both types of Eternal artefact

• The “Medusa Head” skill now correctly overrides the “Bull Horns” skill

• Improved the behavior of Hannag during combat

• Updated subtitles for several endgame scenes

• SPOILER: Destroying Arx by releasing Deathfog will now make the player fail the Path of Blood

• SPOILER: Delorus can no longer be resurrected if he dies while following the party

Bug Fixes

• Fixed pillars for the Lunar Puzzle on the Nameless Isle

• Fixed crash in multiplayer lobby when host changes number of free slots

• Fixed an issue with the Eternal Arbiter. It should now correctly teleport the party back to the Arena

• Fixed issue with characters being reassigned when they are in the magic mirror

• Fixed several incorrect character portraits

• Fixed custom player characters disappearing in conjunction with certain mods that had a dependency on the Arena. This fix should work retroactively

• Fixed area-of-effect (AoE) skills taking benefit from high ground damage several times when targeting multiple opponents

• Fixed a rare crash related to overwriting savegames, causing subsequent saves to crash

• Fixed visual issue with long cloaks

• Fixed corruption issue when loading duplicated stats (e.g.: crashing in GM mode when using the “Greed - Increase Loot Variety” mod)

• Fixed issue where certain dialogs continued incorrectly upon entering combat

• Fixed charm causing “waiting for other player” issue if charmed character is in dialog during combat

• Fixed electrified blood blocking some AoE skills, like Encourage

• Fixed Fear status animation being stuck, even when the status had faded

• Fixed an issue where certain NPCs would become hostile after they involuntarily get hit with retribution damage

• Fixed Dazing Bolt - now hits click position instead of nearest target

• Fixed multiplayer issue where client player triggers dialogs for the host player even when they are not near each other

• Fixed item visuals not updating correctly when dropping an item and targeting enemies directly with a controller

• Fixed Andras’ behavior when attacked outside of combat

• Fixed narrator dialog sometimes not triggering when the player unlocks his first source point

• Fixed crafting progress bar sometimes getting stuck

• Fixed permanent burning status from equipping Tyrant set

• Fixed certain effects remaining in the world incorrectly after NPCs use Source skills

• Fixed certain effects not playing when the caster is not on the screen

• Fixed decal effects not rendering on animated objects like drawbridges

• Fixed item statuses ticking in real time in arena mode

• Fixed several dialogs that did not recognize Fane when shapeshifted

• Fixed an issue where two different parties would both get a quest update

• Fixed several locations that had “can’t reach” issues when trying to pick up items

• Fixed an issue with reconnecting a controller while in Character Creation in splitscreen mode

• Fixed several issues with committing crimes in the chapel at Fort Joy and near Paladin Cork

• Fixed an issue where music would not restart after saving and loading in specific locations

• Fixed an issue that would cause the player to lose AP when equipping items he already has equipped

• Fixed “Set Action” context menu when using it on the skill bar of a summon

• Fixed Undead players getting Bleeding status in certain cases after saving and loading

• Fixed an issue allowing players to increase stats of player characters by repeatedly joining and disconnecting in the Character Creation screen in splitscreen mode

• Fixed the magic mirror from removing certain statuses (like Blood Rose Elixir)

• Stolen items that the player has moved to Lady Vengeance, now correctly keep their “Stolen” label

• Fixed an issue with Resist Death status after loading a savegame

• Fixed skipping a turn when using a controller and pressing B while pressing a trigger button

• Fixed being permanently shapeshifted when equipping an item that silences you

• Fixed being able to change the difficulty of the game higher than Classic when starting out in Explorer or Classic mode

• Fixed conflicting status info when standing in a fire cloud above water

• Fixed an issue with crime flags not being cleared correctly, causing some NPCs to become hostile to the player

• Fixed barter prices for containers that contain gold to include the full value of contents.

• Fixed stuck AI decision-making when attempting to use a ladder at the end of a movement turn with 0 AP

• Fixed inconsistencies between status tooltip damage and combat log damage

• Fixed performance issue in the third phase of the Arena of the One combat

• Fixed being able to Play Dead while in the magic mirror

• Fixed incorrect companion journal logs after the final combat

• Fixed an issue regarding Lohse’s closing dialog at the end of the game not triggering correctly

• Fixed several issues related to ALT-tabbing out of the game when in dedicated fullscreen mode

• Fixed several issues with attacking Barin directly during the Heroic Rescue quest

• Fixed Five-Star Diner talent to correctly double the effects of potions

• Fixed a possession issue on the last party member that is alive during the Bound By Pain combat. This should no longer block the player

• Fixed Dallis scene not triggering correctly during the Arena of the One combat

• Fixed inconsistencies in Fane’s end scene

• Fixed not being able to give a savegame the same name in GM and Story modes, even though they are in separate folders

• Fixed a rare crash related to quickloading

• Disabled being able to load into a new region while a character is inside the magic mirror, since this was causing issues

• Fixed automatic unlearning of skills upon entering and exiting the magic mirror, when using a controller

• SPOILER: Fixed Malady and Gareth being stuck in combat at the lower deck of the Lady Vengeance in the Hall of Echoes

• SPOILER: Fixed a rare issue that stopped players from finishing Act 1 when talking to Malady after defeating Alexandar

• SPOILER: Fixed remaining support issues regarding Tarquin at the Stonegarden and Tarquin not returning to Lady Vengeance

• SPOILER: Fixed an issue with Malady being stuck in the Arena of the One combat

• Fixed issue with Armor levels not being correct after loading on the client player(s)

• Fixed not being able to raise the attitude of traders under certain conditions

• Fixed a crash related to using Blood Sucker while still performing a basic attack

• SPOILER: Fixed a progression issue with Malady's Nameless Isle location reveal

• SPOILER: Fixed Infernal Lizards in the Consulate not dying even when no more fire surfaces are near

• SPOILER: Fixed Empyreo’s dialog to acknowledge that you have met Septa in Fort Joy

• SPOILER: Fixed a blocking issue at the entrance to the Academy if one or several party members are dead on arrival

• SPOILER: Fixed looping effects after Lohse starts playing her song and the player interrupts it

• SPOILER: Fixed an issue where under certain conditions players were still getting cursed by the God King

• SPOILER: Fixed the quest flow in case the player frees Gwydian without interacting with him first

• SPOILER: Fixed not being able to talk to Alexandar’s ghost

• SPOILER: Fixed Magister Varland’s dialog after completing the Strange Cargo quest

• SPOILER: Fixed too many puppets spawning in the Death Room when entering with multiple player characters

• SPOILER: Fixed not being able to talk to Bant and Cade after killing Mordus

• SPOILER: Fixed visual of the player’s Inner Hero in the Hall of Echoes

• SPOILER: Fixed Saheila possibly having an empty dialog after rescuing her from Roost

• SPOILER: Fixed not being able to talk to Tovah and Saheila under certain conditions

• SPOILER: Fixed not being able to re-enter Kemm’s vault

• SPOILER: Fixed Lohse’s lute getting destroyed even when Adramahlihk is dead

• SPOILER: Fixed an issue with the war owl not appearing if Ryker was the only Sourcerer left and the player refuses his quest

UI Fixes

• Added an indication that players are ready when picking characters in Arena mode

• Added more player feedback when failing a persuasion

• Fixed incorrect scrolling position of journal

• Fixed overlapping text in journal

• Fixed several overlap issues when using splitscreen

• Fixed shapeshifter mask not correctly updating player portrait in certain parts of the UI, when using a controller

• Fixed several issues with cut-off text in French, German and Russian

• Fixed negative movement modifiers from armor or shields showing as positive

• Fixed being able to toggle the map legend when using a controller

• Fixed not being able to send stacks of items to the Lady Vengeance via context menu

• Fixed several issues when escaping Fort Joy via the pipe to the swamp during combat

• Fixed not being able to dismiss the Red Prince as companion while in Arx

• Fixed Rune screen not updating correctly when switching characters in controller mode

GM Mode

• Added an option via the in-game menu to re-roll the party while already in a campaign

• Players can now join the session during party re-roll

• Added a Reputation Management screen to set NPC attitudes towards the players

• Added a keyboard shortcut (Caps Lock) to make movable objects parallel to the surface, tilting them

• Added a warning message when disabling mods during a GM session

• Fixed Magical Armor and Physical armor values after possessing a creature

• Fixed Make War option not working in GM mode

• Fixed a crash related to the GM character not being assigned to a player

• Fixed GM being able to load a level when players have not finished preparing their characters

• Fixed players being blocked on the Character Creation screen when reconnecting

• Fixed incorrect alignment of NPCs if GM possesses them during combat, then saves and loads

• Fixed Context menu when right-clicking on stickies in the Vignette window

• Fixed visual of characters being dragged by the GM

• Fixed an issue that would, when an object was being moved, automatically make it assume a position parallel to the ground, resulting in it being tilted.

• Fixed an interface issue if a character has no memorized skills

• Fixed white icons in the Encounter panel

• Fixed not being able to select items from the Encounter panel under certain conditions

• Fixed skill cooldowns during pause

• Fixed a crash related to selecting an origin character with certain mods activated

• Fixed a crash when holding right-shift and dragging a character

• Fixed clients not being able to download images larger than 1Mb

• Disabled Trade Context menu for dead NPCs

• Disabled NPCs incorrectly receiving XP when a GM possesses them

Modding Larian Forum Thread[larian.com]

• Fixed Windows 10 Creator's Update middle mouse camera rotation stuttering

• Items/characters/triggers in an updated add-on now get loaded into an existing savegame without having to unload/load the add-on

• Game Master Mode now always loads Game Master story. Enabling add-ons with custom story to GM no longer wrongly loads any story of those add-ons

• Fixed crash on checkout of Origin level terrains

• Terrains can no longer be converted to prefab root templates

• Fixed possible “Could not open meta.lsb” error on loading Origin levels

• Fixed crash on material generation (when path names contained spaces)

• Material Editor no longer crashes when saving files outside of the current project’s Editor folder

• Fixed error where the ‘New Script’ dialog returned a path to the wrong mod

• Memory leak fix in the World Outliner causing freezes on initial object selection

• Fixed crash when dragging equipment in Game Mode from Equipment Panel to the world

• AI metadata now loads for inherited levels. This includes painted cells. Mods should no longer break the AI by regenerating the AI grid (as evidenced by previous issues in Fort Joy)

• Instance Painter in inherited levels now lists the instances in that level

• Script Editor now shows inherited files

• Translated String Key Editor can now open files from Larian mods

• Terrain Slope Interaction Mode no longer resets itself

• Fixed crash when levels contained invalid layers

• Property descriptions now correctly reference the “Resource Manager” instead of the “Content Browser”

• Terrain interaction mode: brush updates every tick instead of on mouse move

• Terrain interaction mode: added an option to disable terrain shape toggle hotkeys (shift, ctrl, enter)

• Terrain interaction mode: fixed max brush radius for shaping tools

• Fixed a crash that occurred when using "Pick thumbnail" and selecting the current level thumbnail

• Story Editor now checks out file on symbol keys (-?/\\,. etc) and on ctrl+c, ctrl+v

• Fixed a crash in the Translated String Key Editor when adding empty rows with the row edit button

• More long path support

• Sidebar propertygrid now refreshes when a property is changed outside the property grid (including transform properties)

• Fixed crash on switching projects while the Stats Editor cell still has unsaved content

• Level Browser: 'Create' button is no longer available in the pop-up level browser for selecting a level from which to copy

• Dialog Editor: Fixed crash on double-clicking on a node's header while in Play Dialog mode

• Stats Editor: Delete button now deletes a cell’s value instead of the entire row

• Fixed crash on assigning or reassigning "Source file" for multiple AnimationResource components

• Stats Editor: Fixed error where “Set custom color” for column stopped working after the first use

• Removed Transform Properties from Resources

• Fixed crash on wall construction deletion

• Switching between wireframe and default view mode in the preview panel no longer affects the main render window and vice versa

• Fixed a crash that would occur when the Open Material dialog closes

Modding - Scripting (compatibility issues)

• Game modes (Story/GM/Arena) are now compatible. Mods can safely load both GM and Story data without causing issues such as disabled characters in a new Story game. All story goals are now parented under a respective Story/GM/Arena goal (DOS2ModWrapper/GMModWrapper/ArenaModWrapper). Existing mods will still work, but to make your mod compatible between game modes, make sure to parent any modded goals under the newly added root goals (DOS2ModWrapper/GMModWrapper/ArenaModWrapper).

• Added new GetStatusTurns query to story and script: returns the lifetime in turns of a given status on an object.

• Added new GetSurfaceSize query to story and script: returns the surface size in tiles of a surface at a given position.

• Added new ItemGetTeleportTarget query in script: returns the teleport target of the teleport action of an item (if it has one).

• Added new GlobalShareFlag call in story: allows you to share an individual flag (sets a global flag without throwing the GlobalEventSet event)

• Added new FadeOutBlack call in story: allows you to start a black fade-out

• Added new FadeOutWhite call in story: allows you to start a white fade-out

• Added new FadeIn call in story: allows you to start a fade-in

• Changed ApplyDamage call in story: new 'source' parameter

• Changed ApplyStatus call in story and CharacterApplyStatus in script: new 'source' parameter

• Changed CharacterDie(Immediate) call in story and script: new 'source' parameter

• Changed ReceivedDamage event in story: new 'source' and 'damage' parameters (not compatible with previous version)

• Changed CharacterUseSkill call in story: new 'ignoreChecks' parameter which allows you to ignore muted and disarmed checks

• Changed ItemToInventory call in story: new 'ClearOriginalOwner' parameter which allows you to skip clearing the original owner

• Changed CharacterDestroyedItem event in story: parameter 'ItemTemplate' format changed from '' to '_'

• Renamed FadeDone event in story to FadeOutDone (old event is now legacy, but will still work)

• Renamed ClearFadeDone event in story to FadeInDone (old event is now legacy, but will still work)

Patch 3.0.151.229 (06 November 2017)Hi everyone,

After our last patch, some players were still affected by a bug involving Tarquin's refusal to move on with his quest in Act 2. With this patch, his stubbornness should finally end. We've tested this patch against all of the remaining Tarquin issues in our support inbox.

Should you still have issues stopping you from seeking out Divinity, please let us know in the comments or contact us through supportdos2@larian.com.

Thank you for your patience!

• The Larian Team

Patch 3.0.150.954 (31 October 2017)
• 
Hi everyone,

• 
Unfortunately, we introduced new issues with our big patch from last week. Thanks to feedback via our support channel and forums, we were able to track down and fix the following problems:

• 
When the host or client had the Elemental Affinity talent, and the host was standing in a surface, the client's skillbars would be empty after loading a savegame
After updating the stats of the Hanal Lechet Axe, some players reported it disappearing completely, instead of returning to the inventory as intended. This was due to an error in updating stats on off-hand slot weapons. This is now fixed, but unfortunately, this does not return the axe automatically.

• 
If you have continued your journey through Rivellon without the axe and would like it restored, please contact our support team at supportdos2@larian.com.

• 
We apologize for the inconvenience the issues have caused.

Patch 3.0.150.760 (31 October 2017)
• 
Hi everybody!

• 
We’ve seen the community feedback to yesterday’s patch and have a hotfix ready for you with the following changes:

• 
Fixed additional cases where Tarquin would not return to the Lady Vengeance.

• 
Fixed crash related to loading savegames with mods enabled.

• 
Fixed incorrect installation path for updating workshop mods.

• 
Fixed a crash related to loading a game with items without rune stats.

• 
Fixed a looping sound in inventory in certain scenarios.

• 
Fixed pickpocketed gold stacks always pickpocketing for max value.

• 
Fixed talent ‘The Pawn’ sometimes not triggering in the first turn of combat.

• 
GM mode - Fixed missing context menu in Overview Map after deleting a folder in some cases.

• 
GM mode - Fixed monsters not being able to attack when player gives them any weapon in weapon slot.

• 
GM mode - Tooltips are now displayed correctly for inventory when possessing a creature.

• 
GM mode - Fixed crash caused when an addon introducing statuses is removed/turned off.

Patch 3.0.150.188 (27 October 2017)
• 
Hi everybody!

• 
Our latest update is filled to the brim with updates and fixes reported to us by the community. We want to stress how much we appreciate your feedback. We are doing our best to get as many fixes out you as we possibly can.

• 
We’ve updated the story to include Tarquin’s questline update for existing savegames, and we’ve added many journal updates for the more creative solutions some of you have found. It never ceases to amaze us what some of you can accomplish with system mechanics and a dash of creativity.

• 
Next to a long list of bug fixes, several issues that you reported via our support channels and feedback tool have been fixed.

• 
We’ve also included updates to gameplay, balancing, modding, GM mode, and the Editor (your handy dandy modding tool).

• 
Keep reading for a full list of changes to the game, and follow this link[larian.com] to see what’s new in the Editor.

• 
Some of the highlights for this patch include:

• 
A “Pick up and send to wares” and “Steal and add to wares” option in the context menu of world items.

• 
Several journal entries have been made clearer to the player when the quest is automatically ended for whatever reason.

• 
Added several items and related journal updates to improve links between certain NPCs and story lines.

• 
A bunch of new effects to ensure certain important dialog options stand out more.

• 
You can now examine an enemy, even when it’s not your turn!

• 
Multi-region levels now supported in the GM mode.

• 
The Larian Team

Improvements and changes

• Improved several journal entries to be clearer to the player if quests get closed automatically

• Added several items and related journal updates to improve links between certain NPCs and story lines

• Journal update XP gains are now shown alongside the corresponding update

• Improved performance in very specific locations, related to items being equipped by players or NPCs

• Added “Pick up and send to wares” and “Steal and add to wares” in context menu of world items

• Increased prices of unique weapons sold in Arx

• Added missing weapon skills to unique two-handed weapons

• Flaming Crescendo should now correctly receive bonus damage from Intelligence

• Using the Equalise skill is now a hostile action

• Skills from items now correctly respect weapon requirements

• Reactive shot no longer deals damage on casting

• You can now enter Sneak mode after activating the Play Dead skill

• Added several new effects to make important dialog moments stand out more

• Adjusted Meistr’s Vault so that it gives a ritual dagger and ritual bowl each time the player opens it, if the player does not have it in his inventory

• Improved detection for being able to flee from combat

• Skill preview trajectory should now be more accurate when fighting certain enemies

• Improved landing position of Backlash skill

• Blood Totem is now immune to Decaying status

• Improved AI behavior that was leading to skipped turns incorrectly

• Partial Action Points, after moving a small amount, are now saved correctly

• Added several new icons

• Framed Frost runes and Framed Thunder runes now have the correct bonuses

• Fixed several crafting recipes that incorrectly required very specific items or gave incorrect results

• Items dragged from equipment slot to inventory are now placed in the correct slot

• You can now examine an enemy, even when it is not your turn

• Roses increase Wits when consumed

• When stealing a container, cost of its contents should be added to the cost of the container

• Demonic Tutelage and Flaming Tongues now attack enemies until their duration runs out instead of only attacking first three enemies

• Charm is now cleared when the charmer dies

• Charm is now cleared from summons when the owner is uncharmed

• Updated several skill tooltips to take into account extra modifiers

• Updated several audio effects

• Temporarily allied NPCs no longer have crime investigation behaviors about the crimes they helped commit

• Henchmen now correctly have Source skills depending on where the player is in the storyline

• Gratiana now sells back Soul Jars from other NPCs if the player gave them to her

• End game Arena combat was made clearer to the player. Arena combatants are now clearly marked and they will target each other first

• Updated Empyreo the Stalwart’s stats and abilities

• Outlines now include corpses

• Added player feedback when being Enwebbed, Crippled, Entangled or Encumbered

• Improved Inner Demon, Demonic Tutelage and Terrify visual effects

Bug Fixes

• Fixed Tarquin’s location and dialog after finishing his quest line

• Fixed sorting by last picked up

• Fixed ghosts spawning in incorrect locations

• Fixed auras not correctly reapplying under certain conditions

• Fixed forced group formation initializing when using certain spells to initiate combat

• Fixed a problem with characters not following the party correctly anymore

• Fixed Party Follower NPCs possibly getting stuck in dialog when talking to the wrong Player Character

• Fixed triggering the unconsciousness of Dallis or Lucian only once if they are lying on a damaging surface

• Fixed rested status blocking dialog with Malady at the end of the game

• Fixed Kniles not participating in combat if he's teleported into a closed cage

• Disabled trading with companions before recruiting them

• Fixed Dallis’ moving closet on the Lady Vengeance

• Fixed characters not being reassigned to the correct player after loading a co-op game from main menu

• Fixed a dialog issue between Fane and Lohse after visiting the Hall of Echoes with Fane. The correct god is now mentioned in the dialog

• Fixed several dialog issues related to gender

• Fixed several dialog issues that would result in dialog loops or incorrect flags being set

• Fixed several XP reward issues related to quests and certain enemies

• Fixed the Red Prince being invisible during the wagon scene with the Red Princess

• Fixed flaming pig not being blessed or cursed when talking to a shrine for the first time

• Fixed a visual issue with electrified surfaces re-appearing after it wears off

• Fixed an audio issue during the Council of Seven Arena, when talking to the embodiments of the gods

• Fixed the sewer pipe exit to Fort Joy swamps. It can no longer be destroyed

• Fixed the Scroll of Atonement disappearing from inventory

• Fixed the Cathedral door being blocked in Arx

• Fixed characters becoming stuck after summoning a totem in combat and then running out of combat

• Fixed being able to save right before entering the magic mirror

• Fixed being able to use the magic mirror with party followers by using context menu

• Fixed an issue wherein a player joins the host for the first time and is being assigned the main character when host is controlling a companion

• Fixed a crash related to dialog flags not being removed properly

• Fixed Higba incorrectly being a party member later in the game due to Charmed status

• Fixed a crash related to summoning totems near certain objects

• Fixed a crash when transitioning to certain regions or instantly reloading the last savegame twice (runtime error)

• Fixed wrong spirit appearing after killing Jonathan

• Fixed dialog getting stuck when a charmed character enters the dialog

• Fixed dialog history not showing up when a client player joins a dialog

• Fixed a blocking issue during the Kraken fight when instantly killing Braccus during the first turn

• Fixed turn order issue when characters transform (for example: The Doctor)

• Fixed several journal updates triggering incorrectly under certain conditions

• Fixed a crash when trying to teleport an item that has been picked up by someone else

• Fixed several audio issues with the Kraken combat

• Fixed several issues related to multiple tutorial messages popping up

• Fixed Malady thinking Gareth is missing when he has left the area correctly

• Fixed not being able to re-recruit party members on the Lady Vengeance due to a message saying the party is full

• Fixed several issues with end game combat when the main character dies, but the player still defeats Braccus

• Fixed Magister Borris not dropping Ifan’s contract

• Fixed Ifan having Pet Pal talent regardless of which class you want him to be when recruiting him

• Fixed Malady’s attitude dropping lower than intended

• Fixed Jahan becoming hostile on the Lady Vengeance if the player frees the demons

• Fixed tooltip for Evidence Chest

• Fixed not being able to deal any damage to a number of specific NPCs

• Fixed bears attacking when player uses Source Skills near them

• Fixed not being able to get Infiltration achievement for lockpicking as an undead

• Fixed Gareth’s dialog on the Lady Vengeance if he followed the path of light in Reaper’s Coast and spared Alexandar

• Fixed several automated dialogs repeating at incorrect times or too frequently

• Fixed being able to craft scrolls with important letters, destroying them in the process

• Fixed Sallow Man dialog. In certain cases, he would not give out the Capacitor

• Fixed Fane incorrectly being placed into a crime dialog after being dismissed

• Fixed the Doctor having incorrect stats after transforming

• Fixed being able to log in with more than 2 profiles when using controllers

• Fixed being able to flee from certain situations when the player is not supposed to

• Fixed being able to target corpses correctly when using a controller

• Fixed dialog not scrolling anymore after loading while in a dialog

• Fixed Avatar character not being assigned to player anymore after specific party death scenario

• Fixed alignment issue causing player characters to be neutral after being resurrected

• Fixed losing Black Rose status effect during certain story events

• Fixed dialog issue with trespassing in Fort Joy near certain Magisters

• Fixed Shackles of Pain effect after loading

• Fixed Throw Explosive Trap skill in Arena Mode

• Fixed barter trader exploit when using a controller

• Fixed not being able to disable certain add-ons after campaign creation

• Fixed various minor animation issues

• Fixed a dialog issue in when fleeing from the fight with Saheila

• Fixed Tarquin Skill Book selling issue

• Fixed several issues related to destroying Soul Jars

• Fixed target picking issues when near Noxious Voidwoken bodies

• Fixed an issue with Elemental Affinity not updating the Skillbar correctly in certain cases

• Fixed some cases when Blitz Attack and Backlash would ignore Ruptured Tendons

• Fixed several map markers

• Fixed being able to break the Kraken’s skill “Fate of the Sworn” by spamming ESC as he is casting it

• Fixed having a summon time out in the Hall of Echoes resulting in the camera going to an incorrect location

• Fixed empty catacombs pipe puzzle in Arx

UI Fixes

• Improved tooltips for runes

• Minimap now shows the direction of pings from other players when they are out of range

• Fixed tooltips for surfaces not being displayed when using a controller

• Added extra feedback for controller mode when not being able to pick something up due to not having enough strength

• Fixed refresh issue of tooltips when players send items to each other

• Character Creation: players can now edit their name while navigating any tab

• Assigning points in Constitution in controller mode character screen should not increase Vitality until the point distribution is confirmed by exiting character screen

• Fixed Direct Connect option in controller mode

• Fixed being able to see target health bars when it is not your turn in controller mode

• Updated the Options menu

• Added UI fallback font for Chinese characters

• Added turn timer in Arena Mode when using a controller

• Fixed action bar getting stuck when skill bar is hidden by other interfaces

• Incompatible saves now have a version indicator on the load screen

• Fixed an issue in Arena Mode where one player would be unable to select heroes

• Fixed a blocking issue at the end of the game when you deny Ifan having his revenge

GM Mode

• Updated music tab. Added new music and fixed several playback issues

• Added support for multi-region levels in GM mode

• You can now drag items with or without snapping to terrain (by pressing the Caps Lock button)

• Fixed inconsistency when spawning and dragging an existing item

• Fix for characters sometimes not being assigned to anyone when a player disconnects from a GM session

• Fixed error 300 and error 302 issues and related crash when trying to load zones that had a global entity removed

• Fixed not being able to see custom stats tab when playing with controller

• Fixed a crash related to NPCs joining dialog

• Fixed a crash related to duplicate characters not being cleared correctly

• Fixed a crash when dragging certain items to inventory

• Fixed AI type panel and Alignment context menu not closing when GM changes character

• Fixed an issue causing the encounter panel to display characters in the wrong order if there is a global character

• GMs are now able to change the layout of add-ons for savegames (active sessions), as well as add new add-ons for already ongoing sessions

• Fixed player character being teleported incorrectly when GM takes item that player was sitting or lying on

• Users no longer lose Action Points when the GM manages their items during combat

• Fixed exported characters not having the correct skills memorized

• Fixed item use state being broken after GM has moved it to his inventory and back into the world

• Fixed peace mode after saving and loading

• Fixed cancel button in Level Templates search field

• Fixed swapping around items not being synced correctly to clients

• Fixed being able to load a pin with a deleted scene

• Fixed Character Sheet background after managing a Character

• Fixed incorrect tier of items being generated for creatures

• Fixed GM not being able to do a GM roll during combat when possessing a character

• Players can now load add-ons when loading a savegame

Modding

• Fixed an issue with downloading add-ons from the host when entering a multiplayer game

• Fixed a possible global entity duplication issue when downloading an add-on into an existing campaign

• New items in mods now get added to an existing savegame if the savegame already contained the mod and the mod is of a newer version than the version in the savegame

• Mods now get loaded after the lobby screen in order to avoid players having to download mods just to enter the lobby (for Campaign and Game Master)

Patch 3.0.146.559 (06 October 2017)Like said it´s big. But big is good because this update should address the most important issues you’ve been flagging. In addition to the obligatory bug fixes and balancing changes, this patch contains a number of content changes that should make your journal clearer and your journey through Arx smoother.

Check it out and remember to leave more feedback for us in the forums!

The Larian Team

Improvements and changes

• Improved and added several quest status updates in the Journal

• Fixed several quests not closing properly or when expected

• Spider legs now correctly prevent player from getting Webbed

• Tweaked frequency of certain automated dialogs

• Fleeing from combat now pops up the waypoint menu instead of moving you to nearest waypoint

• Added several improvements and hints in Arx that tie people together, and that introduce places and characters (e.g. added a thief corpse/ghost in the death-fog storage room)

• Save/load screen has been reskinned

• Removed camera shake from poison damage over time

• Smoke now blocks Attack Of Opportunity

• Lowered Persuasion difficulty in Arx

• Pressing the right mouse button now stops all characters’ movement chained to the current character

• Reskinned lobby and serverlist

• Improved Taunting in favour of the Taunter

• Optimised performance on certain AI actions

• Filter states on inventory are now saved

• Made the surfaces created by intersection temporary, but long-lived, instead of infinite (also fixes some surface puzzles)

• Reactive Shot now uses equipped weapon stats to calculate damage

• Reduced survivability and base damage of Bone Widow

• Reduced Chicken form running distance to 6 meters

• Small reduction in XP gain in Reaper’s Coast and Council of Seven areas

• Fixed melee and rogue archetypes ignoring characters with Stench talent

• Fixed Windego’s skills if you meet her in Council of Seven

• Made several changes to Captive Deep-dweller in the third round of the Arena in Reaper’s Coast

• The puzzle to get to Reimond now has a perception check on the hidden wall, and the wall supports lockpicking

• Voidwoken chicken should not be able to absorb source points

• Updated stats, skills, loot and archetype of Zaleskar

• Lobby browser now shows map names alphabetically

• Controller UI shows button hint in dialog windows when you can scroll

• Controller type can be auto detected and button hints are shown accordingly

• There is now a button to immediately go to the Recipe window (H by default)

• In the rune screen, you can now see all runes in all your party members’
inventories

Bug Fixes

• Fixed crash that could happen when putting parent containers into child containers

• Fixed crash when you accept a party invitation from a client that has left the game

• Fixed crash when attacking ground with a projectile strike type of skill (via script or modding)

• Fixed a crash that could happen when loading game or returning to main menu (destroying AiGrid)

• Fixed crash if you choose to sleep again with lizard after you put on all equipment and the thieves were already killed

• Fixed a Story Patching issue. This prevented certain previous storyline fixes to not be applied correctly.

• Fixed a blocking issue in the Hall of Echoes: not having the cloud appear after completing the third part of the ritual and talking to a God

• Fixed a blocking issue with characters playing dead during the Kraken combat

• Fixed a blocking issue when selecting the option “pick up” when talking to the Parrotplant in Arx

• Fixed a blocking issue when saving during Braccus’ dialogue in the endgame scene

• Fixed a blocking issue that could happen in a dialogue with Dallis in the endgame scene

• Fixed a blocking issue where characters would still be considered in combat in the endgame scene, and nothing would be clickable

• Fixed blocking issues caused by story scripting setting items offstage

• Fixed a blocking issue with the Pilgrim Door not opening in Arx

• Fixed a blocking issue with the crypt puzzle where blocks would rotate 45 degrees instead of 90 degrees in multiplayer or in savegames

• Fixed a blocking issue that could happen when being teleported while in the middle of casting a skill

• Fixed issue where Gwydian could end up being non-interactable (kill magisters without triggered Gwydian and voidwoken)

• Fixed an issue where some companions would not be recruitable after the attack on the Lady Vengeance

• Fixed magic mirror portrait rendering

• Fixed magic mirror showing encumbered icon

• Fixed scrolls not scaling with primary attribute

• Fixed desync when using Enrage which could cause lack of crits

• Fixed a bug where instakill surfaces would make it impossible to resurrect a character inside them

• Fixed several instances where Reactive Shot would not trigger correctly

• Fixed Reactive Shot being triggered by invisible characters

• Fixed Dome of Protection ignoring vision blockers

• Fixed melee attackers sometimes being able to still attack enemies on a higher ledge

• Fixed issues with statuses not being set during dialogues which could cause other issues in turn

• Fixed some quest markers not showing up for all party members

• Fixed a bug with the cat following the last of the players, not the first one

• Fixed an issue with Malady having the wrong alignment

• Can no longer unassign all characters from a player

• Fixed clicking through NPCs, picking up items (often by accident)

• Fixed certain limbs not triggering the correct dialogs in Council of Seven

• Fixed jump skill issue that allowed players to end up in unintended locations

• Fixed combat turn order being broken after character could no longer get a turn

• Fixed Magister Julian sending the player East instead of West

• Fixed several minor dialog text issues

• Fixed several dialog flag issues

• Fixed certain waypoints not being activated correctly

• Fixed several issues with nodes in dialogs not playing voice file

• Fixed several issues with Lovrik encounter

• Fixed issue with spirit vision sometimes not working after save/load

• Fixed incorrect gender in certain cutscenes

• Fixed being able to teleport into the Magic Mirror room

• Fixed bartering screen where “Balance offer” would show incorrect gold amount after something was changed in offer

• Controller mode: fixed summons not being able to delay their turn

• Fixed not getting up after being knocked down or teleported after using Play Dead skill

• Fixed issue where disarming a knocked down character would cause character to stand up straight

• Fixed issue where certain origin moments were queued one after the other

• Fixed issue with story call ItemTemplateRemoveFrom not searching recursively through all inventories inside of the parent inventory

• Fixed wrong vision cones (shift) when player has points in Sneaking ability

• Fixed issue with White Magister ship not always moving correctly

• Fixed pipe exit to escape Fort Joy being easily destructible

• Fixed a repeating issue in Beast’s recruitment dialog

• Fixed pathfinding issues on Lady Vengeance

• Fixed issue with poison surface not spawning correctly under undead party members

• Fixed evidence chest not having a tooltip

• Fixed several issues related to stealing

• Fixed previews of Attack Of Opportunity not always reflecting execution

• Fixed AI endlessly complaining about doors being stuck (they will only nag once, e.g. in Arena’s treasure room)

• Fixed issue where character could be stuck in combat mode and could never sheathe their weapon (desync issue)

• Fixed queueing actions not always picking up item by default

• Fixed an issue with skills disappearing from Skillbars or being un-memorised when dragging them around in the skillbar

• Fixed make war issues near Gods in Hall of Echoes

• Fixed not having anymore source if you want to bless each God in the Hall of Echoes

• Fixed notification being sent about un-memorising skills even if character was not under control of the player

• Fixed issue when attacking Gareth as he is carrying Jonathan

• Fixed possible endgame combat blocker (combat would not start automatically)

• Fixed recipe categories

• Fixed dead characters getting stuck in Arx Arena combat due to horror sleep status

• Fixed turn order issue in the fight for the Lady Vengeance

• Fixed a bug where mask of the shapeshifter could shift you back to original shape

• Fixed Dream Undone and All-Father, Life-Shaper achievements triggering incorrectly

• Fixed several issues with Lohse’s shapeshifted form

• Fixed volatile voidlings having incorrect level in Reaper’s Coast

• Fixed Arx Death room having puppets that endlessly spawn and die instantly during combat

• In multiplayer, use client language setting for showing origin names

• Fixed mirror image of a hero character sometimes being wrong

• Disabled trading with Kemm when he arrives at Arhu’s

• Fixed being moved to a different region altogether after teleporting into Windego’s cell

• Fixed Tarquin not telling you about Godslayer and not showing up at the Graveyard

• When Malady mentions Tarquin, now set map marker on Tarquin instead of Graveyard cause Tarquin could be at 3 spots

• Fixed bug where clearing a keybinding would not be saved

• Fixed “glass weapons” not breaking when using with a skill

• Fixed issue with Arx pipes puzzle: blessed blood would not propagate correctly

• Fixed resurrecting sometimes not adding you to combat

• Fixed not being able to receive skill from an item if you already memorised it but don't meet requirements anymore

• Fixed a bug where dismissing henchmen seemed to give them a free talent point after you spent it already

• Fixed being able to use projectile strike skills on items or characters that were out of sight range

• Fixed characters teleporting automatically

• Fixed being able to cast Swap Ground out of sight

• Fixed not being able to talk to Gwydian Rince under certain conditions

• Fixed being able to use fast targeting to find invisible characters

• Fixed leaking PPGammaCorrection shader

• Prevented party management tutorials from playing inside split screen character creation

• Prevent flee tutorial if no waypoints available

• Fixed creating water on top of electrified cursed blood: now leaves electrified water

• In controller mode, fixed talking to ghost when ghost was on top of his corpse

• Fixed visual effects (e.g. camera shake) playing eternally for second player if he joins game in the middle of the effect

• Fixed issue with the camera not going correctly to the origin presentation camera in controller mode

• Fixed AI still using taunt when near death or when no allies left

• Smoke cloud after using laser ray is now blocking vision

• Fixed source lich alignment issues and repeating dialogs

• Made Siwan bleed because dialog says Siwan is bleeding

• Fixed Almira trade table sometimes generating items of wrong quality

• Fixed a bug where Illusionist dungeon objects could become invisible after save-load

• Fixed Qanna fighting and talking while petrified

• When memorial dig sites are unlocked on map, difficulty check now turns to trivial so you can find them

UI Fixes

• Fixed journal map camera clamping

• Fixed controller journal marking read quests as new when changing tabs

• Fix Take All button sometimes missing on containers

• Fix context menu displacement in splitscreen controller UI when opening inventory

• Fixed text cutoff issues in some UIs

• Fixed AP bar sometimes disappearing in controller mode when switching characters

• Controller mode: now show HP bars of characters while it’s not your turn

• Controller mode: “invite to party” no longer bypasses the diplomacy manager

• Fixed bug where icon of dismissed character would still be shown in party manager

• Scrolling through more than four characters in the character-sheet UI now looks good and understandable

• Selecting a stack in the crafting UI now shows item splitter

• In controller mode, the Skillbar can now be used in combat when it’s not your turn (for browsing, previewing)

• Fixed issue when in controller mode player would teleport character or use waypoint while in selector mode, camera would not follow character but would still be locked on selector

• Fixed item tooltip still showing after opening a book, blocking the view of the book

• Overhead damage numbers displays are now offset, reducing overlap

• Fixed missing strings for loca in Roll UI

• Fixed text cut offs and button positioning in Inventory and Character Sheet

• Fixed scrollbar in inventory sometimes not showing

• Fixed message boxes with really long text

• Fixed adding to wares sometimes moving wrong item when shift clicking item in inventory

• Fixed up/down key assignment confusion on keyboard hotbar UI

• Fixed close buttons in controls options not showing warning if there are unsaved changes

• Fixed width of statuses in examine UI

• Made longer enemy names fit enemy health bars

• Fixed max gold amount not fitting in icon slot

• Fixed some cooldowns in skillbar showing zero when it should be one

• Fixed how main menu and some UIs in GM would handle the Escape button

• Fixed dialog cutoffs in split screen when players are in different dialogs

• Can now copy paste in direct connect message box

• Fixed magic mirror throwing an invalid error message about tags

• Fixed “mute sound” option in controller mode menu

• Voice label in character creation was sometimes showing wrong name when choosing origin character

• Updated backgrounds in the credits screen

GM Mode

• Fixed issue that dragging items to inventory went directly into equipment slot

• Fixed issue with loading a savegame while having new active mods

• Fixed a crash related to equipment

• Fixed broken stats for spawned equipment

• Fixed names and labels of several building blocks

• Fixed crafting being interrupted by global pause

• Fixed Music Assets in mood panel

• Fixed several issues on level binding screen

• Removed some items from GM menus that shouldn’t have been available

• Fixed an issue that could happen where a GM couldn’t seem to place an item or character in a certain spot when not using drag and drop

• Fixed issue with adding physical and magical armour to characters

• Fixed roll dice UI not showing up on top of some other windows

• Fixed copied GM Campaign not showing in the list of My Campaigns until player launches GM Campaign Manager screen

• When GM possesses creature, fixed UI showing tags instead of custom stats

• Fixed duplication and saving of a shapeshifted character

• Fixed issue when GM possessed a creature and could use the party management screen (invite/make war)

• Character sheet in GM now uses shortest possible names for stats

• Fixed Vignette half showing after spamming show/hide

• Fixed being unable to make choice on vignette screen if skill bar is active in controller mode

• Fixed player slots drawn outside of the border in the connectivity UI

• Fixed ambiance not being saved in GM level

• “New vignette” string can now be localised

• Fixed "delete" button of exported monsters and items

• Fixed groups update after exporting any monster or item

• Fixed dragging newly created monsters to encounter pane

• Fixed magnifying glass not opening sticky UI when expected

• Fixed MoodPanel sometimes breaking after loading

Sound

• Closing inventory / stats now makes sound

• Fixed some drop item sounds

• Fixed drop sound when splitting items

• Trying to equip item without meeting the requirements makes sound now

• Fixed music changing to wrong state when switching party members

• Fixed voice of black ring reaver ghost in RC

Modding

• Fixed: not being able to publish campaign after user sets dependency add-on for GM

• Added extra osiris call CharacterResurrectAndResetXPReward() which resets the resurrected flag of the resurrected character.

• Fixed having to create stats twice before it would be committed

• Notify user of mods without valid story

Patch 3.0.143.909_hotfix (29 September 2017)

• Inserted a warning when a “Device lost” situation happens. This message box contains information that can help the player in identifying the cause of this problem.

• Fixed an eternal damage loop situation in combat.

• Lucky Charm has been re-balanced: it now grows in power at a slower rate.

• Tweaked Journal XP.

• Several fixes and improvements for German, French and Russian languages.

Patch 3.0.143.148  (21 September 2017)Hi everybody!

After a few hotfixes, we’re happy to announce the first patch for Divinity: Original Sin 2. The focus of this patch has been fixing the issues we’ve seen pop up. Existing savegames will work with this patch.

There will be a further update later today featuring improved German, French, and Russian translations, as well as a series of improvements for the game’s different endings. 

Thank you for sending us so much feedback! 

The Larian Team

Improvements and changes

• Added henchman support in the endgame dialog

• Updated several quest log entries

• Several inventory settings (filters and sorting) will now be saved

• Teleporter pyramids are now sent to the Avatar when a companion is dismissed

• Rune slots are now limited to one slot per item

• Mass Cleanse Wounds now properly clears Decaying from allies and damages Undead enemies

• Void-Enhanced Poison now inflicts more damage

• Reactive armor changes:

• Cost changed to 2 AP

• Cooldown changed to 6 turns

• Damage reduced

• Fixed Unstable talent not scaling with maximum Vitality like it should. Reduced multiplier to 50%.

• Fixed Dodging from Leadership not corresponding to amount stated in the tooltip.

• Loot has been modified in the final boss fight, the demons near bloodmoon island, a corpse in the Wrecker Cave, in and around the Arena of the One

• Non-recruited Godwoken now have Curse instead of Bless

• Tweaked XP rewards for certain Voidwoken

• Fixed certain Voidwoken that create Cursed blood surfaces when they died

• Updated credits screen

Bug Fixes

• Fixed journal being updated incorrectly for certain quests

• Note: For ‘Call to Arms’ and the ‘Imprisoned Elf’, existing savegames may still display the wrong journal entry. This has no impact on the further game.

• Fixed several crashes, of which the most important ones are:

• Fixed crash related to reward screen

• Fixed crash related to loading savegame

• Fixed crash on dropping an item

• Fixed crash related to controller disconnect

• Fixed crash related to the user interface

• Fixed crash related to Guardian Angel status

• Fixed incorrect/permanent weather statuses

• Fixed Player Character being blocked after talking to Nicholas in Reaper’s Coast

• Fixed not being able to send items to the chests on the Lady Vengeance

• Fixed cause of savegame issue (resulting in error 302)

• Existing savegames remain affected for now, but the error will not happen again after this patch

• Fixed several dialog flags

• Fixed dialog issues during Sebille and Fane’s origin moments

• Fixed Cloisterwood Waypoint possibly killing party members due to lava placement

• Fixed Reimond triggering generic behaviors incorrectly

• Fixed several alignment issues

• Fixed Saheila not having enough points in Hydrosophist

• Fixed eating Alexandar’s head triggering an incorrect achievement

• Fixed blood puzzle getting stuck if you start the flow of blood before Blessing it

• Fixed player possibly getting stuck when using context menu to drop a barrel

• Fixed several tutorial messages

• Fixed Shapeshift visual being stuck when removed during level change

• Fixed issue regarding progress bars remaining visible on client side

• Fixed Play Dead skill causing a combat loop

• Fixed Oil slugs fight: some enemies were ending their turn incorrectly

• Fixed origin moment with Saheila in the Elf encampment

• Disabled the warning that pops up when a player leaves the Magic Mirror without having choosen tags.

• You can now refuse to consume Roost’s Source

• Various fixes in the epilogue dialogs

• Fixed a number of repeating dialog nodes

• Fixed issue with Fullscreen Gamma settings

• Fixed not being able to drag items from containers to inventory

• Fixed issues with Withermoore’s Soul Jar

• Fixed a bug where trade items could appear in the same inventory slot

• Improvements to our NAT detection system. This should improve connectivity between players who were having connectivity problems.

• Malady will now remind you of the companion quests that are left open on Reaper’s coast, even if you are shapeshifted

• Ifan will no longer have the Undertavern romance moment outside of the Undertavern

• Fixed an issue where the Source amulet was not working as intended.

• Fixed an issue where the Slane quest does not close correctly if you kill the Shriekers before freeing him.

• Fixed sound attenuations being incorrect for some objects.

• Fixed naming of giant healing potions.

• Fixed AI characters trying to move out of invalid positions when they are unable to move

• Fixed the White Magister who kept repeating her shout for every hit during combat.

• All players will now resurrect after finishing the Arena of the One so that the dialog with - Malady can continue correctly afterwards.

• Fixed an issue where players could be eternally Wet

• Sebille no longer proclaims she is free when enthralled

• Fixed the FX of resurrection skills

• Fixed Ryker not being hostile when player chooses to refuse the quest/ attack

• Blocked illogical node from Sebille dialog while speaking with Tovah

• Fixed gamma correction not working in windowed and fake fullscreen mode

• Fixed issue where Hannag's first greeting after being saved by the player wouldn't give a reward

• Fixed ‘A Sheep in Wolf's Clothing’ achievement

• Removed wrong dialog nodes from Fane’s dialogs.

• Fixed Malady refusing to come to the Lady Vengeance after attacking her on Bloodmoon Island (Really, why would you do that?)

• You can now tell Malady only once about the Meistr

• Removed looping from dialogs in the Blackpits.

• Ex-companions no longer drop loot in the Arena of the One.

• Voicebarks now play on the correct characters in the Arx death room

• Fixed a scripting issue wherein a player enters Arx in multiplayer when the host is near the Lady Vengeance, Malady starts a dialog with an incorrect player.
If players were betrayed by their friends so they cannot be resurrected anymore and all other players are dead, a ‘game over’ condition has been added.

• Made it clearer in Cullwood Mills that you are not allowed in

• Removed Roost’s floating hand near Bloodmoon Island

• Fixed text in the Gwydian execution scene

• Fixed Meistr dialog when player performed ritual outside of the cellar

• Added Ifan origin moments with ghost of Hannah

• Fixed shapeshifting visual being stuck during level swapping

• Meistr now reacts logically to being Source Vampirised

• Fixed Red Prince dialog in Driftwood tavern when he is a companion

UI Fixes

• Fixed layout problems on the examine window in keyboard mode

• Fixed various UI text overlaps

• Added a delay to some tutorial messages, so they do not appear at the start of the game.

• Allow pinging to work during combat, when it’s not your turn.

• Added an option to enable/disable sound muting when the game window does not have focus.

• Re-enabled the drag and drop functionality on the player names in the inventory screen

• Increased FPS limit to 240 in the options screen

• Restricted visual lobby name length but added a tooltip showing the full name

• Fixed an issue where the resolution selection was empty for some players

• Added a delay to the Hotbar tutorial of 5 minutes so it doesn't trigger as soon as you start a game

• Fix for some items not being selected when looking at them when playing with a controller

• Fixed issue with appearance selectors not updating correctly when quickly switching between presets, causing some visual bugs like the voice being wrong on the origin characters in character creation.

• Fixed aspect ratio issues when using controller in split-screen mode

Arena

• Fixed a situation where a player is kicked from the lobby when a player presses certain keys to start splitscreen.

• Fixed issue with ‘ready’ button on client side

• Fixed some rare selection issue in the character selection screen

GM Mode

• Overview map. Level popup of existing scenes now closes if GM deletes all scenes.

• FIxed an issue where after subscribing to a GM campaign, it was not visible.

• Fixed GameMaster not being able to see invisible items

Patch 3.0.142.271 (18 September 2017)

• Fixed the most common crashes reported by the community

• Fixed permanent wet status

• Fixed Direct Connect and its related multiplayer issues

• Fixed savegame corruption issue

• Fixed getting stuck when dropping a barrel via context menu

Patch 3.0.141.822 (15 September 2017)

• Added language support: French, German, Russian (text only)

• Fixed game showing wrong subtitles

• Fixed crash when saving and loading with the journal open

• Fixed certain voice not playing

Divinity: Original Sin 2 is out of Early Access (14 September 2017)`,storeUrl:`https://www.gog.com/en/game/divinity_original_sin_2`,assets:{icon:{localPath:`mock-media/gog/1584823040/images/icon.png`,remoteUrl:`https://images.gog-statics.com/ff7dfc7949e6819604aeb1d8c12bf15ae18d3d1642030c13fc3e21004c87fef9.png`},icon_square:{localPath:`mock-media/gog/1584823040/images/icon_square.png`,remoteUrl:`https://images.gog-statics.com/74a22463f11e13bb2e9b8c0de1ee746332bf5db99aab1d3f48047845a963fa71.png`},sidebar_icon:{localPath:`mock-media/gog/1584823040/images/sidebar_icon.png`,remoteUrl:`https://images-2.gog-statics.com/ff7dfc7949e6819604aeb1d8c12bf15ae18d3d1642030c13fc3e21004c87fef9_sbicon.png`},sidebar_icon_2x:{localPath:`mock-media/gog/1584823040/images/sidebar_icon_2x.png`,remoteUrl:`https://images-2.gog-statics.com/ff7dfc7949e6819604aeb1d8c12bf15ae18d3d1642030c13fc3e21004c87fef9_sbicon_2x.png`},notification_av:{localPath:`mock-media/gog/1584823040/images/notification_av.png`,remoteUrl:`https://images-2.gog-statics.com/ff7dfc7949e6819604aeb1d8c12bf15ae18d3d1642030c13fc3e21004c87fef9_menu_notification_av.png`},notification_av_2x:{localPath:`mock-media/gog/1584823040/images/notification_av_2x.png`,remoteUrl:`https://images-1.gog-statics.com/ff7dfc7949e6819604aeb1d8c12bf15ae18d3d1642030c13fc3e21004c87fef9_menu_notification_av2.png`},logo:{localPath:`mock-media/gog/1584823040/images/logo.png`,remoteUrl:`https://images.gog-statics.com/a12253819426d17583f6d2afd23bcbfb7febdd5ee2f9e4c43c49fcb7c5c43e0c.png`},glx_logo:{localPath:`mock-media/gog/1584823040/images/glx_logo.jpg`,remoteUrl:`https://images-3.gog-statics.com/8b875b32d64740d89f040de98b3be41148b1fcf16702e2c97c9bb5434efffea5_glx_logo.jpg`},glx_logo_2x:{localPath:`mock-media/gog/1584823040/images/glx_logo_2x.jpg`,remoteUrl:`https://images-4.gog-statics.com/8b875b32d64740d89f040de98b3be41148b1fcf16702e2c97c9bb5434efffea5_glx_logo_2x.jpg`},box_art:{localPath:`mock-media/gog/1584823040/images/box_art.jpg`,remoteUrl:`https://images.gog-statics.com/67f47fd304abe5ad7bd7f4a4f624037d3b7d96c4da9006eaf767aeb01dd14a75.jpg`},product_card:{localPath:`mock-media/gog/1584823040/images/product_card.png`,remoteUrl:`https://images.gog-statics.com/8b875b32d64740d89f040de98b3be41148b1fcf16702e2c97c9bb5434efffea5_product_630_2x.png`},background:{localPath:`mock-media/gog/1584823040/images/background.jpg`,remoteUrl:`https://images.gog-statics.com/1d6297ef8372d921b5e7f3a10174f2d2260a9263682f6e4c56120a55071c1d49.jpg`},galaxy_background:{localPath:`mock-media/gog/1584823040/images/galaxy_background.jpg`,remoteUrl:`https://images.gog-statics.com/ffd365ad459049353acf12763a238e502638ff3e60a7d4888556132da1e527b7.jpg`}},screenshots:[{index:1,localPath:`mock-media/gog/1584823040/screenshots/01.jpg`,remoteUrl:`https://images.gog-statics.com/9a42e6d25c65a6e930ae879435586f74c82e623d96f34ba62a1f365e7155e723_1600.jpg`},{index:2,localPath:`mock-media/gog/1584823040/screenshots/02.jpg`,remoteUrl:`https://images.gog-statics.com/5e01024dc95a0c219c6e069ebb785584768c08e332410d7e1ef86a54c3532b82_1600.jpg`},{index:3,localPath:`mock-media/gog/1584823040/screenshots/03.jpg`,remoteUrl:`https://images.gog-statics.com/5b61c05ad0268996bd024ff471c8984620b5a82337ef22afd103b1a940493726_1600.jpg`},{index:4,localPath:`mock-media/gog/1584823040/screenshots/04.jpg`,remoteUrl:`https://images.gog-statics.com/2e7f4890037702bb7ca17553db3a778876ca6060133aa40bd65ee81d3ea07957_1600.jpg`},{index:5,localPath:`mock-media/gog/1584823040/screenshots/05.jpg`,remoteUrl:`https://images.gog-statics.com/08201ed4045b8f9bcc01575f524862a7a47b74a45add06eac69502656d575490_1600.jpg`},{index:6,localPath:`mock-media/gog/1584823040/screenshots/06.jpg`,remoteUrl:`https://images.gog-statics.com/21dcf9374608cbb35142f8416c1098318664df23b4c62b812604d1193158453a_1600.jpg`},{index:7,localPath:`mock-media/gog/1584823040/screenshots/07.jpg`,remoteUrl:`https://images.gog-statics.com/e0c1eabe59d05172d1e17ce556012958e3c7c2a489dc255f342c287fba57dd18_1600.jpg`},{index:8,localPath:`mock-media/gog/1584823040/screenshots/08.jpg`,remoteUrl:`https://images.gog-statics.com/cb53082132305c9b3718cb016c8457e30e840d719a822cf9ba0ec650f42897b1_1600.jpg`},{index:9,localPath:`mock-media/gog/1584823040/screenshots/09.jpg`,remoteUrl:`https://images.gog-statics.com/915cd55455bfc3a21e3abfdd9e857142c37aa70abd4910366f7fd6836f8d4811_1600.jpg`},{index:10,localPath:`mock-media/gog/1584823040/screenshots/10.jpg`,remoteUrl:`https://images.gog-statics.com/02b6991ffa74660fe9e5f794291d6569096f82f4d0e0661401899eb1770149ba_1600.jpg`},{index:11,localPath:`mock-media/gog/1584823040/screenshots/11.jpg`,remoteUrl:`https://images.gog-statics.com/77ac1a414235936c9faa48f77988d621827269f895ce304d872c24d1da669f49_1600.jpg`},{index:12,localPath:`mock-media/gog/1584823040/screenshots/12.jpg`,remoteUrl:`https://images.gog-statics.com/e9666d4b4992d0838d4276222f4c0769beea3f4e88979d3f380992a61155d47c_1600.jpg`}],videos:[{index:1,provider:`youtube`,videoId:`KOWor0Oqc9o`,watchUrl:`https://www.youtube.com/watch?v=KOWor0Oqc9o`,embedUrl:`https://www.youtube.com/embed/KOWor0Oqc9o?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1584823040/videos/thumb_01.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/KOWor0Oqc9o/hqdefault.jpg`},{index:2,provider:`youtube`,videoId:`5ga2b2FTpMk`,watchUrl:`https://www.youtube.com/watch?v=5ga2b2FTpMk`,embedUrl:`https://www.youtube.com/embed/5ga2b2FTpMk?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1584823040/videos/thumb_02.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/5ga2b2FTpMk/hqdefault.jpg`},{index:3,provider:`youtube`,videoId:`R15Z2hTcpjA`,watchUrl:`https://www.youtube.com/watch?v=R15Z2hTcpjA`,embedUrl:`https://www.youtube.com/embed/R15Z2hTcpjA?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1584823040/videos/thumb_03.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/R15Z2hTcpjA/hqdefault.jpg`},{index:4,provider:`youtube`,videoId:`sE6kYSj0E-0`,watchUrl:`https://www.youtube.com/watch?v=sE6kYSj0E-0`,embedUrl:`https://www.youtube.com/embed/sE6kYSj0E-0?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1584823040/videos/thumb_04.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/sE6kYSj0E-0/hqdefault.jpg`}],ambientVideo:{localPath:`mock-media/gog/1584823040/videos/ambient_30s.mp4`,youtubeId:`KOWor0Oqc9o`,embedUrl:`https://www.youtube.com/embed/KOWor0Oqc9o?rel=0&modestbranding=1`,hasLocalFile:!0,clipSeconds:30}}]},Ao=1024**3,jo=1024**2,Mo=!0,No=e=>`/gvm-preview/issue-33/launcher/${e.replace(/^\/+/,``)}`;function Po(e){if(e)return Mo?No(e.localPath):e.remoteUrl}function Fo(e,t){return Mo?No(e):t}var Io={en:`en`,es:`es-ES`,fr:`fr-FR`,de:`de-DE`,it:`it-IT`,br:`pt-BR`,pt:`pt-BR`,jp:`ja-JP`,ja:`ja-JP`,cn:`zh-Hans`,zh:`zh-Hans`,ar:`ar`,pl:`pl-PL`,ru:`ru-RU`,ko:`ko-KR`,kr:`ko-KR`,tr:`tr-TR`,cz:`cs-CZ`,hu:`hu-HU`,uk:`uk-UA`};function Lo(e){let t=[];for(let n of e){let e=n.system.toLowerCase();(e===`pegi`||e===`esrb`||e===`cero`)&&t.push({system:e,rating:n.rating,descriptors:n.descriptors.length>0?n.descriptors:void 0})}return t}function Ro(e){let t=new Set,n=[];for(let r of e){let e=Io[r.code.toLowerCase()]??r.code.toLowerCase();t.has(e)||(t.add(e),n.push({locale:e,interface:r.text||r.audio,audio:r.audio,subtitles:r.text}))}return n.slice(0,12)}function zo(e){let t=[],n=e.map(e=>e.toLowerCase());return n.some(e=>e.includes(`single-player`))&&t.push({id:`single_player`,min_players:1,max_players:1}),n.some(e=>e.includes(`co-op`))&&t.push({id:`online_coop`,min_players:2,max_players:4}),n.some(e=>e.includes(`multi-player`)||e.includes(`multiplayer`))&&t.push({id:`online_multiplayer`,min_players:2,max_players:8}),n.some(e=>e.includes(`controller`))&&t.push({id:`controller_full`}),n.some(e=>e.includes(`cloud`))&&t.push({id:`cloud_saves`}),n.some(e=>e.includes(`achievement`))&&t.push({id:`achievements`}),t.length===0&&t.push({id:`single_player`,min_players:1,max_players:1}),t}function Bo(e){return e.split(/\n{2,}/).map(e=>e.trim()).filter(e=>e.length>20).slice(0,4)}var Vo={"gog-1274966284":{pinned:!0,status:`installed`,libraryId:`lib-nvme-primary`,installBytesFallbackGb:84.6,discTotal:4,volumeLabel:`CP2077_ULT_BD1OF4`,mediaClass:`optical_bd_dl`,hasModLayer:!0,lastPlayedAt:`2026-12-23T21:15:00Z`,playtimeSeconds:184200},"gog-1456460669":{pinned:!0,status:`archived`,installBytesFallbackGb:138.4,discTotal:3,volumeLabel:`BG3_GOG_BD1OF3`,mediaClass:`optical_bd_xl`,playtimeSeconds:92400},"gog-1640424747":{pinned:!0,status:`installed`,libraryId:`lib-nvme-primary`,installBytesFallbackGb:56.2,discTotal:2,volumeLabel:`WITCHER3_GOTY_BD1OF2`,mediaClass:`optical_bd_dl`,hasConflict:!0,lastPlayedAt:`2026-12-22T19:40:00Z`,playtimeSeconds:312e3},"gog-1308320804":{pinned:!0,status:`installed`,libraryId:`lib-nvme-primary`,installBytesFallbackGb:8.4,discTotal:1,volumeLabel:`HOLLOW_KNIGHT_BD1`,mediaClass:`optical_bd_sl`,lastPlayedAt:`2026-12-21T16:10:00Z`,playtimeSeconds:64800},"gog-1485720934":{pinned:!0,status:`installed`,libraryId:`lib-sata-archive`,installBytesFallbackGb:92,discTotal:2,volumeLabel:`KCD2_ROYAL_BD1OF2`,mediaClass:`optical_bd_xl`,lastPlayedAt:`2026-12-20T22:05:00Z`,playtimeSeconds:51600},"gog-1807117822":{pinned:!0,status:`mounted`,installBytesFallbackGb:46.8,discTotal:2,volumeLabel:`EXPEDITION33_BD1OF2`,mediaClass:`optical_bd_dl`,playtimeSeconds:19800},"gog-1998527297":{status:`installed`,libraryId:`lib-sata-archive`,installBytesFallbackGb:39.2,discTotal:1,volumeLabel:`FALLOUT4_GOTY_BD1`,mediaClass:`optical_bd_dl`,playtimeSeconds:142e3},"gog-1453375253":{status:`installed`,libraryId:`lib-nvme-primary`,installBytesFallbackGb:.72,discTotal:1,volumeLabel:`STARDEW_VALLEY_DVD1`,mediaClass:`optical_dvd_sl`,lastPlayedAt:`2026-12-19T18:30:00Z`,playtimeSeconds:221e3},"gog-1207666283":{status:`archived`,installBytesFallbackGb:3.8,discTotal:1,volumeLabel:`GVM_CLASSICS_COMP_BD1`,mediaClass:`optical_bd_sl`,playtimeSeconds:48200},"gog-1207658959":{status:`archived`,installBytesFallbackGb:.95,discTotal:1,volumeLabel:`GVM_CLASSICS_COMP_BD1`,mediaClass:`optical_bd_sl`,playtimeSeconds:31500},"gog-1197056652":{status:`installed`,libraryId:`lib-sata-archive`,installBytesFallbackGb:24.5,discTotal:1,volumeLabel:`SPACE_MARINE_MC_BD1`,mediaClass:`optical_bd_dl`,playtimeSeconds:28900},"gog-1242384383":{status:`archived`,installBytesFallbackGb:21.4,discTotal:1,volumeLabel:`GVM_CLASSICS_COMP_BD1`,mediaClass:`optical_bd_sl`,playtimeSeconds:73100},"gog-2040865409":{status:`installed`,libraryId:`lib-nvme-primary`,installBytesFallbackGb:34,discTotal:1,volumeLabel:`THE_ALTERS_DLX_BD1`,mediaClass:`optical_bd_dl`,playtimeSeconds:14400},"gog-1182943037":{status:`archived`,installBytesFallbackGb:68.5,discTotal:2,volumeLabel:`KCD1_ROYAL_BD1OF2`,mediaClass:`optical_bd_dl`,playtimeSeconds:118e3},"gog-1435294665":{status:`installed`,libraryId:`lib-sata-archive`,installBytesFallbackGb:72.3,discTotal:2,volumeLabel:`METRO_EXODUS_BD1OF2`,mediaClass:`optical_bd_dl`,playtimeSeconds:44600},"gog-1323465345":{status:`archived`,installBytesFallbackGb:4.1,discTotal:1,volumeLabel:`GVM_CLASSICS_COMP_BD1`,mediaClass:`optical_bd_sl`,playtimeSeconds:61200},"gog-1205574826":{status:`installed`,libraryId:`lib-nvme-primary`,installBytesFallbackGb:8.9,discTotal:1,volumeLabel:`OCTOPATH_II_BD1`,mediaClass:`optical_bd_sl`,playtimeSeconds:83400},"gog-1584823040":{status:`installed`,libraryId:`lib-sata-archive`,installBytesFallbackGb:58.6,discTotal:2,volumeLabel:`DOS2_DE_BD1OF2`,mediaClass:`optical_bd_dl`,playtimeSeconds:165e3}};function Ho(){return[{id:`lib-nvme-primary`,name:`NVMe Preservation Vault`,path:`/mnt/nvme0/GVM-Library`,is_default:!0,total_bytes:2e3*Ao,free_bytes:486*Ao,retained_staging_bytes:14.4*Ao,mod_store_path:`/mnt/nvme0/GVM-Library/.gvm-mods`},{id:`lib-sata-archive`,name:`SATA SSD Secondary`,path:`/mnt/ssd1/GVM-Secondary`,is_default:!1,total_bytes:1e3*Ao,free_bytes:192*Ao,retained_staging_bytes:0,mod_store_path:`/mnt/ssd1/GVM-Secondary/.gvm-mods`},{id:`lib-tight-drive`,name:`Compact USB SSD (Tight Space)`,path:`/mnt/usb0/GVM-Compact`,is_default:!1,total_bytes:128*Ao,free_bytes:11.5*Ao,retained_staging_bytes:0,mod_store_path:`/mnt/usb0/GVM-Compact/.gvm-mods`}]}function Uo(){return[{id:`remote-nextcloud`,name:`Home Nextcloud Vault`,provider:`nextcloud`,role:`primary`,endpoint:`https://cloud.home.arpa/remote.php/dav/files/vault/`,status:`connected`,encrypted:!1,recovery_key_fingerprint:`GVM-E2EE-7F9A-4B2C-9D11`,last_sync_at:`2026-12-23T08:40:00Z`},{id:`remote-s3-mirror`,name:`MinIO S3 Mirror`,provider:`s3`,role:`mirror`,endpoint:`s3://nas-local.lan:9000/gvm-saves-mirror`,status:`connected`,encrypted:!0,recovery_key_fingerprint:`GVM-E2EE-3C1E-88A4-5F02`,last_sync_at:`2026-12-23T08:38:00Z`},{id:`remote-sftp-archive`,name:`Cold SFTP Archive`,provider:`sftp`,role:`archive`,endpoint:`sftp://archive.nas.lan/srv/gvm-cold-saves`,status:`retry_queued`,encrypted:!1,recovery_key_fingerprint:`GVM-E2EE-9A41-22D0-6E19`,last_sync_at:`2026-12-22T21:15:00Z`}]}function Wo(){return{locale:`auto`,bgm_volume:.55,sfx_volume:.72,trailer_autoplay:`muted`,gallery_lru_budget_bytes:8*Ao,safety_margin_bytes:10*Ao,unattended_supplements:!1,text_scale:`normal`,high_contrast:!1,reduced_motion:!1,save_vault_root:`/home/antigravity/.local/share/gamevaultmission/saves`,portable_mode:!1}}function Go(){return{app_version:`0.2.0-mock`,platform:`linux-x86_64 (WebKitGTK / Real GOG Mock)`,portable_mode:!1,optical_drives:[{id:`/dev/sr0`,model:`Pioneer BDR-XD08UMB-S Slimline BD-XL`,bus:`USB 3.2 Gen 1`}],sidecars:[{name:`par2cmdline-turbo`,version:`v1.1.1`,license:`GPL-2.0`,available:!0},{name:`innoextract`,version:`1.9`,license:`Zlib`,available:!0},{name:`ffmpeg`,version:`7.1`,license:`LGPL/GPL`,available:!0},{name:`xorriso`,version:`1.5.6`,license:`GPL-3.0`,available:!0}],retained_log_days:7}}function Ko(){return[{volume_id:`5e91f108-7b1a-5d22-910b-8c4f1d2e3301`,set_id:`a71c3090-142d-5e08-891c-3b0d9a120001`,label:`CP2077_ULT_BD1OF4`,media_class:`optical_bd_dl`,transport:`optical`,disc_number:1,disc_total:4,drive_id:`/dev/sr0`,mounted_at:`2026-12-23T09:10:00Z`,kind:`base`,entry_ids:[`gog-1274966284`],par2_coverage_percent:8.6},{volume_id:`b820d411-903a-5f20-a11c-9120e4a90202`,set_id:`882a0912-300b-5011-889d-1102a8f77101`,label:`EXPEDITION33_BD1OF2`,media_class:`optical_bd_dl`,transport:`optical`,disc_number:1,disc_total:2,drive_id:`/dev/sr1`,mounted_at:`2026-12-23T09:12:00Z`,kind:`base`,entry_ids:[`gog-1807117822`],par2_coverage_percent:12.4}]}function qo(){return ko.games.map(e=>{let t=Vo[e.id]??{status:`installed`,libraryId:`lib-nvme-primary`,installBytesFallbackGb:Math.max(2,(e.sizeMb||4096)/1024),discTotal:1,volumeLabel:`${e.slug.toUpperCase().slice(0,14)}_BD1`,mediaClass:`optical_bd_sl`,playtimeSeconds:12e3},n=e.sizeMb>256?Math.round(e.sizeMb*jo):Math.round(t.installBytesFallbackGb*Ao),r={};for(let[t,n]of Object.entries(e.assets)){let e=Po(n);e&&(r[t]=e)}let i=Po(e.assets.icon_square)??Po(e.assets.box_art)??Po(e.assets.icon)??Po(e.assets.product_card),a=Po(e.assets.logo)??Po(e.assets.glx_logo_2x)??Po(e.assets.glx_logo),o=Po(e.assets.background)??Po(e.assets.galaxy_background)??(e.screenshots[0]?Fo(e.screenshots[0].localPath,e.screenshots[0].remoteUrl):void 0),s=e.id===`gog-1274966284`,c=e.screenshots.map((t,n)=>{let r=Fo(t.localPath,t.remoteUrl);return{id:`${e.id}-shot-${String(t.index).padStart(2,`0`)}`,rel_path:r,thumb_rel_path:r,spoiler:s&&n===2,caption:{en:`${e.title} — Screenshot ${t.index}`,"es-ES":`${e.title} — Captura ${t.index}`}}}),l=e.videos.map((t,n)=>({id:`${e.id}-vid-${t.index}`,rel_path:n===0&&e.ambientVideo?.hasLocalFile&&Mo?No(e.ambientVideo.localPath):t.embedUrl,poster_rel_path:Fo(t.thumbnailLocalPath,t.thumbnailRemoteUrl),title:{en:`${e.title} — Official Trailer #${t.index}`,"es-ES":`${e.title} — Tráiler oficial #${t.index}`},duration_seconds:n===0&&e.ambientVideo?.hasLocalFile?e.ambientVideo.clipSeconds:120,codec_supported:!(s&&n===1)})),u=e.dlcs.slice(0,6).map(e=>({id:`gog-dlc-${e.id}`,title:{en:e.title,"es-ES":e.title},version:`1.0.0`,size_bytes:Math.round(1.8*Ao),installed:t.status===`installed`})),d=e.bonuses.slice(0,8).map((t,n)=>({id:`${e.id}-bonus-${t.id??n}`,kind:(t.type||`bonus`).toLowerCase(),title:{en:t.name||`Bonus #${n+1}`,"es-ES":t.name||`Extra #${n+1}`},format:t.type||`ARCHIVE`,size_bytes:Math.round(145*jo),volume_disc:1})),f=e.descriptionLead||e.descriptionFull.slice(0,260),p=Bo(e.descriptionFull||e.descriptionLead),m=t.hasConflict?{status:`conflict`,auto_sync_excluded:!1,snapshots:[{snapshot_id:`${e.id}-snap-local`,created_at:`2026-12-23T20:10:00Z`,device_id:`CachyOS-LivingRoom`,size_bytes:Math.round(540*jo),file_count:18,pinned:!0,active_mods:[],exceeds_500mb:!0}],conflict:{entry_id:e.id,game_title:e.title,remote_name:`Home Nextcloud Vault`,local:{timestamp:`2026-12-23T20:10:00Z`,device_id:`CachyOS-LivingRoom`,size_bytes:Math.round(540*jo),file_count:18},cloud:{timestamp:`2026-12-23T21:05:00Z`,device_id:`SteamDeck-OLED`,size_bytes:Math.round(544*jo),file_count:19}}}:{status:t.status===`installed`?`synced`:`local_only`,auto_sync_excluded:!1,snapshots:t.status===`installed`?[{snapshot_id:`${e.id}-snap-01`,created_at:`2026-12-23T18:00:00Z`,device_id:`CachyOS-LivingRoom`,size_bytes:Math.round(28*jo),file_count:14,pinned:s,active_mods:t.hasModLayer?[`cp2077-community-patch`]:[],exceeds_500mb:!1}]:[]};return{entry_id:e.id,title:e.title,kind:`pc_installer`,platform:`pc-windows`,available_platforms:e.supportedOs.includes(`linux`)?[`pc-windows`,`pc-linux`]:[`pc-windows`],status:t.status,pinned:!!t.pinned,installed_version:t.status===`installed`?s?`2.0.0`:`2.2.1`:void 0,installed_library_id:t.status===`installed`?t.libraryId:void 0,estimated_size_bytes:n,staging_bytes:Math.round(n*.65),disc_count:t.discTotal,required_volume_label:t.volumeLabel,last_played_at:t.lastPlayedAt,playtime_seconds:t.playtimeSeconds,launch_profiles:[{id:`default`,label:{en:`DirectX 12 / Native`,"es-ES":`DirectX 12 / Nativo`},runner_id:`pc-direct`,executable_rel:`bin/${e.slug}.exe`}],active_profile_id:`default`,details:{developers:e.developers,publishers:e.publishers,release_date:e.releaseDate?e.releaseDate.slice(0,10):void 0,genres:e.tags.slice(0,3),tags:[...e.tags,...e.properties.slice(0,4)],summary:f?{en:f,"es-ES":f}:void 0,description:p.length>0?{en:p,"es-ES":p}:void 0,age_ratings:Lo(e.ageRatings)},capabilities:zo(e.features),languages:Ro(e.localizations),accessibility:{info_url:e.storeUrl??void 0,features:[{id:`difficulty_levels`},{id:`subtitles`},{id:`remappable_controls`},{id:`volume_sliders`}]},media:{icon:i,logo:a,background:o,galaxy_background:Po(e.assets.galaxy_background),box_art:Po(e.assets.box_art),bgm:`bgm-${e.id}`,ambient_video:e.ambientVideo&&Mo?No(e.ambientVideo.localPath):void 0,ambient_video_has_local:!!(e.ambientVideo?.hasLocalFile&&Mo),ambient_youtube_id:e.ambientVideo?.youtubeId,extra_assets:r,screenshots:c,trailers:l},dlcs:u,extras:d,applied_supplements:s?[{entry_id:`gog-1274966284--supp-2.2`,title:{en:`Patch 2.2 Preservation Delta`,"es-ES":`Parche 2.2 Delta de Preservación`},from_version:`2.1.3`,to_version:`2.2.1`,applied_at:`2026-12-20T14:22:00Z`,volume_label:`CP2077_PATCH_CD1`}]:[],installed_mods:t.hasModLayer?[{mod_id:`cp2077-community-patch`,name:{en:`Community Preservation Fixes`,"es-ES":`Correcciones comunitarias de preservación`},version:`2.2.0`,priority:10,enabled:!0,deploy_strategy:`reflink`,author:`Night City Preservation Group`,source_url:`https://www.gog.com/en/game/cyberpunk_2077_ultimate_edition`}]:[],save_vault:m}})}function Jo(){return{pack_id:`gog-1274966284--modpack-preservation-plus`,target_entry_id:`gog-1274966284`,title:{en:`Cyberpunk 2077 Preservation & Localization Pack v2`,"es-ES":`Pack de Preservación y Localización Cyberpunk 2077 v2`,ar:`حزمة الحفظ والتعريب Cyberpunk 2077 الإصدار 2`},game_version_constraint:`>=2.1.0`,volume_label:`CP2077_MODPACK_DVD1`,mods:[{mod_id:`cp2077-community-patch`,name:{en:`Community Preservation Fixes`,"es-ES":`Correcciones comunitarias de preservación`,ar:`إصلاحات الحفظ المجتمعية`},description:{en:`Fixes ultrawide HUD clipping, restores uncropped archival cinematics, and resolves engine memory leaks.`,"es-ES":`Corrige recortes en formato panorámico, restaura cinemáticas archivadas y repara fugas de memoria.`,ar:`يصلح تداخل الواجهة للشاشات العريضة ويستعيد المشاهد السينمائية الكاملة.`},tier:`required`,priority:10,save_impact:!1,author:`Night City Preservation Group`,source_url:`https://www.gog.com/en/game/cyberpunk_2077_ultimate_edition`,operations_summary:[`copy_tree -> archive/pc/mod/`,`merge_ini -> engine/config/display.ini`],metadata_additions:{sourceType:`mod_pack`,sourceName:`Community Preservation Fixes`,capabilities:[{id:`ultrawide`}]}},{mod_id:`cp2077-arabic-fan-loc`,name:{en:`Complete Arabic & High-Legibility Fonts`,"es-ES":`Traducción árabe completa y tipografía legible`,ar:`التعريب الكامل والخطوط عالية الوضوح`},description:{en:`Adds full Arabic UI and subtitle fonts plus scalable large-text tables directly in catalog metadata.`,"es-ES":`Añade interfaz y subtítulos completos en árabe junto con tablas tipográficas de texto grande.`,ar:`يضيف ترجمة عربية كاملة للواجهة والترجمات مع خيار النص الكبير.`},tier:`recommended`,priority:20,requires:[`cp2077-community-patch`],save_impact:!1,author:`MENA Preservation Collective`,source_url:`https://www.gog.com/en/game/cyberpunk_2077_ultimate_edition`,operations_summary:[`extract -> archive/pc/locale_ar/`,`merge_json -> config/languages.json`],metadata_additions:{sourceType:`mod_pack`,sourceName:`Arabic & Legibility Pack`,languages:[{locale:`ar`,interface:!0,audio:!1,subtitles:!0}],accessibility:[`large_text`]}},{mod_id:`lighting-vanilla-preserved`,name:{en:`Lighting: Original Tone Curve`,"es-ES":`Iluminación: Curva tonal original`},description:{en:`Preserves original atmospheric shadows and neon bloom without post-process contrast boosts.`,"es-ES":`Mantiene las sombras atmosféricas originales sin alterar el contraste.`},tier:`optional`,priority:30,exclusive_group:`lighting_profile`,save_impact:!1,author:`Visual Purists Guild`,source_url:`https://www.gog.com/en/game/cyberpunk_2077_ultimate_edition`,operations_summary:[`merge_ini -> config/shaders.ini`]},{mod_id:`lighting-hdr-remaster`,name:{en:`Lighting: Extended HDR10 Color Grading`,"es-ES":`Iluminación: Gradación HDR10 extendida`},description:{en:`Mutually exclusive alternative expanding shadow detail and specular highlights for HDR10 OLED displays.`,"es-ES":`Alternativa exclusiva que amplía el rango dinámico para pantallas OLED HDR10.`},tier:`optional`,priority:31,exclusive_group:`lighting_profile`,requires:[`cp2077-community-patch`],save_impact:!1,author:`Prism Shader Works`,source_url:`https://www.gog.com/en/game/cyberpunk_2077_ultimate_edition`,operations_summary:[`copy_tree -> shaders_hdr/`,`merge_ini -> config/shaders.ini`]},{mod_id:`cp2077-hardcore-economy`,name:{en:`Tactical Overhaul & Save Format v3`,"es-ES":`Reequilibrio táctico (cambia formato de partida)`},description:{en:`Rebalances crafting recipes and late-game encounters. Creates incompatible save files while enabled.`,"es-ES":`Reequilibra economía y combates avanzados. Modifica el formato de guardado mientras está activo.`},tier:`optional`,priority:40,requires:[`cp2077-community-patch`],save_impact:!0,author:`Meridian Balance Lab`,source_url:`https://www.gog.com/en/game/cyberpunk_2077_ultimate_edition`,operations_summary:[`apply_xdelta -> data/balance.pak`,`append_line -> config/rules.cfg`]}]}}var Yo=1024**3;function Xo(e){return structuredClone(e)}var Q=new class{#e=qo();#t=Ko();#n=Ho();#r=Uo();#i=Wo();#a=Go();#o=null;#s=null;#c=null;#l=!1;#u=new Set;#d=null;async initialize(){return this.getSnapshot()}getSnapshot(){return Xo({titles:this.#e,volumes:this.#t,libraries:this.#n,remotes:this.#r,settings:this.#i,diagnostics:this.#a,activeIngest:this.#o,activeModPack:this.#s,activeOpticalStagingDrive:this.#c,offlineMode:this.#l})}subscribe(e){return this.#u.add(e),()=>{this.#u.delete(e)}}#f(e){for(let t of this.#u)t(e)}#p(e){let t=this.#e.find(t=>t.entry_id===e);if(!t)throw Error(`Unknown entry_id: ${e}`);return t}#m(){this.#d!==null&&(clearInterval(this.#d),this.#d=null)}async togglePin(e){let t=this.#p(e);t.pinned=!t.pinned,this.#f({type:`catalog_updated`})}async setActiveLaunchProfile(e,t){let n=this.#p(e);n.launch_profiles.some(e=>e.id===t)&&(n.active_profile_id=t,this.#f({type:`catalog_updated`}))}async launchTitle(e){let t=this.#p(e);if(t.save_vault.status===`conflict`&&t.save_vault.conflict){let e=Xo(t.save_vault.conflict);return this.#f({type:`save_conflict`,conflict:e}),{launched:!1,conflict:e}}return t.last_played_at=new Date().toISOString(),t.playtime_seconds+=900,this.#f({type:`catalog_updated`}),{launched:!0}}async verifyVolumeIntegrity(e){return this.#f({type:`toast`,i18nKey:`toasts.integrityVerified`,tone:`success`}),!0}async ejectVolume(e){let t=this.#t.findIndex(t=>t.volume_id===e);if(t===-1)return;let[n]=this.#t.splice(t,1);for(let t of this.#e)t.required_volume_id===e&&t.status===`mounted`&&(t.status=t.installed_library_id?`installed`:`archived`);this.#c===n.drive_id&&(this.#c=null),this.#f({type:`volume_ejected`,volumeId:e,label:n.label}),this.#f({type:`toast`,i18nKey:`toasts.volumeEjected`,tone:`info`,params:{label:n.label}}),this.#f({type:`catalog_updated`})}async startInstall(e,t,n=!1){this.#m();let r=this.#p(e),i=this.#n.find(e=>e.id===t)??this.#n[0],a=this.#t.find(t=>t.entry_ids.includes(e)),o=n||!!a?.has_virtual_chain,s=!a||a.transport===`optical`,c={job_id:`job-${Date.now()}`,mode:`install`,entry_id:r.entry_id,game_title:r.title,volume_label:a?.label??r.required_volume_label,set_id:r.set_id??`a71c3090-142d-5e08-891c-3b0d9a120001`,phase:`preflight`,target_library_id:i.id,staging_bytes:r.staging_bytes,installed_bytes:r.estimated_size_bytes,safety_margin_bytes:this.#i.safety_margin_bytes,overall_progress:.08,file_progress:.15,current_file:`entries/`+r.entry_id+`/installers/windows/setup_01.bin`,par2_status:`healthy`,current_disc:1,total_discs:Math.max(1,r.disc_count),is_virtual_chain:o,uses_optical_drive:s&&!o},l=c.staging_bytes+c.installed_bytes+c.safety_margin_bytes;if(i.free_bytes<l)return c.phase=`failed`,this.#o=c,this.#f({type:`ingest_updated`,job:Xo(c)}),this.#f({type:`toast`,i18nKey:`toasts.errorInsufficientSpace`,tone:`danger`}),Xo(c);c.uses_optical_drive&&(this.#c=a?.drive_id??`/dev/sr0`),c.phase=`staging`,this.#o=c,this.#f({type:`ingest_updated`,job:Xo(c)}),this.#f({type:`catalog_updated`});let u=0;return this.#d=setInterval(()=>{this.#o?(u+=1,u===1?(this.#o.phase=`verifying`,this.#o.overall_progress=.28,this.#o.file_progress=.85):u===2?(this.#o.phase=`repairing`,this.#o.par2_status=`repairing`,this.#o.overall_progress=.42):u===3?(this.#o.par2_status=`repaired`,this.#o.total_discs>1?this.#o.is_virtual_chain?(this.#o.phase=`chaining_virtual`,this.#o.current_disc=this.#o.total_discs,this.#o.overall_progress=.72,this.#o.current_file=`volumes/CHRONO_BD2OF2/entries/setup_02.bin`):(this.#o.phase=`awaiting_disc`,this.#o.overall_progress=.52,this.#o.file_progress=1,this.#m()):(this.#o.phase=`installing`,this.#o.overall_progress=.85)):u>=4&&this.#h(),this.#o&&this.#f({type:`ingest_updated`,job:Xo(this.#o)})):this.#m()},320),Xo(c)}#h(){this.#m();let e=this.#o;if(!e)return;e.phase=`completed`,e.overall_progress=1,e.file_progress=1,this.#c=null;let t=this.#p(e.entry_id);t.status=`installed`,t.installed_library_id=e.target_library_id,t.has_retained_staging=!1,t.installed_version=t.installed_version??`1.0.0`,t.last_played_at=t.last_played_at??new Date().toISOString(),this.#f({type:`ingest_updated`,job:Xo(e)}),this.#f({type:`toast`,i18nKey:`toasts.installCompleted`,tone:`success`,params:{title:t.title}}),this.#f({type:`catalog_updated`})}async selectIngestLibrary(e){if(!this.#o)return;this.#o.target_library_id=e;let t=this.#n.find(t=>t.id===e);if(t){let e=this.#o.staging_bytes+this.#o.installed_bytes+this.#o.safety_margin_bytes;t.free_bytes<e&&(this.#o.phase=`failed`,this.#f({type:`toast`,i18nKey:`toasts.errorInsufficientSpace`,tone:`danger`}))}this.#f({type:`ingest_updated`,job:Xo(this.#o)})}async simulateDiscInsert(e){let t=this.#o;if(!t||t.phase!==`awaiting_disc`)return;let n=Math.min(t.total_discs,t.current_disc+1);e?(t.mismatch_error=void 0,t.current_disc=n,t.phase=`installing`,t.overall_progress=.84,t.current_file=`entries/${t.entry_id}/installers/windows/setup_disc${n}.bin`,this.#f({type:`ingest_updated`,job:Xo(t)}),setTimeout(()=>{this.#o&&this.#o.job_id===t.job_id&&this.#h()},350)):(t.mismatch_error={actual_set:`deadbeef-0000-5000-8000-000000009999`,actual_disc:3,expected_set:t.set_id,expected_disc:n},this.#f({type:`ingest_updated`,job:Xo(t)}))}async startSupplement(e,t){this.#m();let n=this.#p(e),r=n.pending_supplement;if(!r)throw Error(`No pending supplement for ${e}`);let i=this.#n.find(e=>e.id===t)??this.#n[0],a=n.status===`archived`,o={job_id:`supp-${Date.now()}`,mode:`supplement`,entry_id:n.entry_id,game_title:n.title,volume_label:r.volume_label,set_id:r.volume_id,phase:`applying_supplement`,target_library_id:i.id,staging_bytes:r.staging_bytes,installed_bytes:r.workspace_bytes+Math.max(0,r.delta_installed_bytes),safety_margin_bytes:this.#i.safety_margin_bytes,overall_progress:.45,file_progress:.65,current_file:`entries/`+n.entry_id+`/patches/windows/patch_1.0.0_to_1.1.0.exe`,par2_status:`healthy`,current_disc:1,total_discs:1,is_virtual_chain:!1,uses_optical_drive:!1,bfs_chain:r.bfs_chain,preload_only:a};return this.#o=o,this.#f({type:`ingest_updated`,job:Xo(o)}),setTimeout(()=>{if(!this.#o||this.#o.job_id!==o.job_id)return;let e=n.installed_version??`1.0.0`;a||(n.installed_version=r.target_version,n.applied_supplements=[...n.applied_supplements??[],{entry_id:r.entry_id,title:r.title,from_version:e,to_version:r.target_version,applied_at:new Date().toISOString(),volume_label:r.volume_label}],n.save_vault.snapshots.unshift({snapshot_id:`snap-prepatch-${Date.now()}`,created_at:new Date().toISOString(),device_id:`gvm-host`,size_bytes:44*1024**2,file_count:15,pinned:!0,active_mods:(n.installed_mods??[]).filter(e=>e.enabled).map(e=>e.mod_id),exceeds_500mb:!1}),n.pending_supplement=void 0),o.phase=`completed`,o.overall_progress=1,o.file_progress=1,this.#f({type:`ingest_updated`,job:Xo(o)}),this.#f({type:`toast`,i18nKey:`toasts.supplementApplied`,tone:`success`,params:{title:n.title,version:r.target_version}}),this.#f({type:`catalog_updated`})},360),Xo(o)}async cancelIngestAndRetain(){this.#m();let e=this.#o;if(!e)return;e.phase=`canceled`,this.#c=null;let t=this.#p(e.entry_id);t.has_retained_staging=!0;let n=this.#n.find(t=>t.id===e.target_library_id);n&&(n.retained_staging_bytes+=Math.round(e.staging_bytes*Math.max(.25,e.overall_progress))),this.#f({type:`ingest_updated`,job:Xo(e)}),this.#f({type:`toast`,i18nKey:`toasts.installCanceled`,tone:`warning`}),this.#f({type:`catalog_updated`})}async closeIngest(){this.#m(),this.#o=null,this.#c=null,this.#f({type:`ingest_updated`,job:null}),this.#f({type:`catalog_updated`})}async openModPackForTitle(e){return e===`gog-1274966284`?(this.#s=Jo(),Xo(this.#s)):null}async deployModPack(e,t,n){let r=this.#p(e),i=(this.#s??Jo()).mods.filter(e=>t.includes(e.mod_id));r.installed_mods=i.sort((e,t)=>e.priority-t.priority).map(e=>({mod_id:e.mod_id,name:e.name,version:`2.4.1`,priority:e.priority,enabled:!0,deploy_strategy:`reflink`,author:e.author,source_url:e.source_url,metadata_additions:e.metadata_additions})),r.vanilla_backup_verified=!0,this.#f({type:`toast`,i18nKey:`toasts.modsDeployed`,tone:`success`,params:{count:i.length,title:r.title}}),this.#f({type:`catalog_updated`})}async toggleModEnabled(e,t){let n=this.#p(e).installed_mods?.find(e=>e.mod_id===t);n&&(n.enabled=!n.enabled,this.#f({type:`catalog_updated`}))}async uninstallMod(e,t){let n=this.#p(e);n.installed_mods&&(n.installed_mods=n.installed_mods.filter(e=>e.mod_id!==t),this.#f({type:`catalog_updated`}))}async restoreVanillaGame(e){let t=this.#p(e);t.installed_mods=[],this.#f({type:`toast`,i18nKey:`toasts.vanillaRestored`,tone:`info`,params:{title:t.title}}),this.#f({type:`catalog_updated`})}async resolveSaveConflict(e,t){let n=this.#p(e),r=n.save_vault.conflict;if(!r)return;let i=t===`local`?r.cloud:r.local;n.save_vault.snapshots.unshift({snapshot_id:`snap-archived-${Date.now()}`,created_at:i.timestamp,device_id:i.device_id,size_bytes:i.size_bytes,file_count:i.file_count,pinned:!1,active_mods:[],exceeds_500mb:i.size_bytes>500*1024**2}),n.save_vault.conflict=void 0,n.save_vault.status=`synced`,n.last_played_at=new Date().toISOString(),this.#f({type:`toast`,i18nKey:`toasts.conflictResolved`,tone:`success`,params:{choice:t.toUpperCase()}}),this.#f({type:`catalog_updated`})}async createLocalSnapshot(e){let t=this.#p(e);t.save_vault.snapshots.unshift({snapshot_id:`snap-manual-${Date.now()}`,created_at:new Date().toISOString(),device_id:`gvm-local-host`,size_bytes:36*1024**2,file_count:11,pinned:!1,active_mods:(t.installed_mods??[]).filter(e=>e.enabled).map(e=>e.mod_id),exceeds_500mb:!1}),this.#f({type:`catalog_updated`})}async toggleSnapshotPin(e,t){let n=this.#p(e),r=n.save_vault.snapshots.find(e=>e.snapshot_id===t);r&&(r.pinned=!r.pinned,this.#f({type:`toast`,i18nKey:`toasts.snapshotPinned`,tone:`info`,params:{title:n.title}}),this.#f({type:`catalog_updated`}))}async toggleAutoSyncExclusion(e){let t=this.#p(e);t.save_vault.auto_sync_excluded=!t.save_vault.auto_sync_excluded,this.#f({type:`toast`,i18nKey:`toasts.autoSyncToggled`,tone:`info`,params:{title:t.title}}),this.#f({type:`catalog_updated`})}async toggleRemoteEncryption(e){let t=this.#r.find(t=>t.id===e);t&&(t.encrypted=!t.encrypted,this.#f({type:`catalog_updated`}))}async setDefaultLibrary(e){for(let t of this.#n)t.is_default=t.id===e;this.#f({type:`catalog_updated`})}async clearLibraryStaging(e){let t=this.#n.find(t=>t.id===e);if(t){t.free_bytes+=t.retained_staging_bytes,t.retained_staging_bytes=0;for(let t of this.#e)t.installed_library_id===e&&(t.has_retained_staging=!1);this.#f({type:`catalog_updated`})}}async updateSettings(e){let t={...this.#i,...e};return t.reduced_motion&&(t.trailer_autoplay=`off`),this.#i=t,this.#f({type:`catalog_updated`}),Xo(this.#i)}async exportDiagnosticBundle(){let e=`gvm-diagnostics-${new Date().toISOString().replace(/[:.]/g,`-`)}.zip`,t={app_version:this.#a.app_version,platform:this.#a.platform,portable_mode:this.#i.portable_mode,optical_drives:this.#a.optical_drives,sidecars:this.#a.sidecars,retained_log_days:this.#a.retained_log_days,remotes:this.#r.map(e=>({id:e.id,provider:e.provider,role:e.role,encrypted:e.encrypted,credentials:`[REDACTED]`,recovery_key:`[REDACTED]`})),save_vault_root:`[REDACTED_USER_HOME]/saves`};return this.#f({type:`toast`,i18nKey:`toasts.diagnosticsExported`,tone:`success`}),{filename:e,redactedFields:this.#r.length*2+1,contentPreview:JSON.stringify(t,null,2)}}async triggerMockScenario(e){if(e===`reset_sandbox`)this.#m(),this.#e=qo(),this.#t=Ko(),this.#n=Ho(),this.#r=Uo(),this.#i=Wo(),this.#a=Go(),this.#o=null,this.#s=null,this.#c=null,this.#f({type:`catalog_updated`});else if(e===`toggle_optical_staging_lock`)this.#c=this.#c===`/dev/sr1`?null:`/dev/sr1`,this.#f({type:`catalog_updated`});else if(e===`mount_four_plus_compilation`){let e=`comp-bd-xl-005`;this.#t=this.#t.filter(t=>t.volume_id!==e);let t=[`gog-1456460669`,`gog-1207666283`,`gog-1207658959`,`gog-1242384383`,`gog-1323465345`],n={volume_id:e,set_id:`comp-set-bdxl-0001`,label:`GVM_CLASSICS_COMP_BDXL`,media_class:`optical_bd_xl`,transport:`optical`,disc_number:1,disc_total:1,drive_id:`/dev/sr0`,mounted_at:new Date().toISOString(),kind:`compilation`,entry_ids:t,par2_coverage_percent:8.2};this.#t.unshift(n);for(let n of t){let t=this.#e.find(e=>e.entry_id===n);t&&t.status===`archived`&&(t.status=`mounted`,t.required_volume_id=e)}this.#f({type:`volume_mounted`,volume:Xo(n)}),this.#f({type:`toast`,i18nKey:`toasts.volumeMountedMulti`,tone:`info`,params:{label:n.label,count:t.length},actionVolumeId:n.volume_id}),this.#f({type:`catalog_updated`})}else if(e===`mount_virtual_volumes_set`){let e=`virtual-bg3-set`;this.#t=this.#t.filter(t=>t.volume_id!==e);let t={volume_id:e,set_id:`c44019aa-210f-5b31-9c22-4110e8a10002`,label:`volumes/BG3_GOG_SET (3 Discs)`,media_class:`virtual_dir`,transport:`virtual_dir`,disc_number:1,disc_total:3,drive_id:`/mnt/usb-archive/volumes`,mounted_at:new Date().toISOString(),kind:`virtual_set`,entry_ids:[`gog-1456460669`],has_virtual_chain:!0,par2_coverage_percent:6.8};this.#t.unshift(t);let n=this.#p(`gog-1456460669`);n.status=`mounted`,n.required_volume_id=e,this.#f({type:`volume_mounted`,volume:Xo(t)}),this.#f({type:`toast`,i18nKey:`toasts.volumeMountedSingle`,tone:`info`,params:{label:t.label,count:1}}),this.#f({type:`catalog_updated`})}else if(e===`mount_retail_ps3`){if(!this.#t.some(e=>e.volume_id===`b820d411-903a-5f20-a11c-9120e4a90202`)){let e=Ko()[1];e.mounted_at=new Date().toISOString(),this.#t.unshift(e);let t=this.#p(`gog-1807117822`);t.status=`mounted`,this.#f({type:`volume_mounted`,volume:Xo(e)}),this.#f({type:`toast`,i18nKey:`toasts.volumeMountedSingle`,tone:`info`,params:{label:e.label,count:1}}),this.#f({type:`catalog_updated`})}}else if(e===`mount_supplement_cd`){let e=`d111a099-5c4b-5e2a-a101-7f3a11009911`;this.#t=this.#t.filter(t=>t.volume_id!==e);let t={volume_id:e,set_id:`supp-cp2077-cd1`,label:`CP2077_PATCH_2_3_CD1`,media_class:`optical_cd`,transport:`optical`,disc_number:1,disc_total:1,drive_id:`/dev/sr0`,mounted_at:new Date().toISOString(),kind:`supplement`,entry_ids:[`gog-1274966284`],target_entry_id:`gog-1274966284`,par2_coverage_percent:12.5};this.#t.unshift(t);let n=this.#p(`gog-1274966284`);n.pending_supplement||(n.pending_supplement={entry_id:`gog-1274966284--supp-2.3`,title:{en:`Patch 2.3 Preservation Delta`,"es-ES":`Parche 2.3 Delta de Preservación`},target_version:`2.3.0`,bfs_chain:[`2.2.1 -> 2.3.0`],volume_id:e,volume_label:t.label,staging_bytes:18e8,workspace_bytes:26e8,delta_installed_bytes:95e7},n.installed_version=`2.2.1`),this.#f({type:`volume_mounted`,volume:Xo(t)}),this.#f({type:`toast`,i18nKey:`toasts.volumeMountedSingle`,tone:`info`,params:{label:t.label,count:1}}),this.#f({type:`catalog_updated`})}else if(e===`mount_mod_pack_dvd`){let e=`modpack-cp2077-dvd1`;this.#t=this.#t.filter(t=>t.volume_id!==e);let t={volume_id:e,set_id:`modpack-set-dvd1`,label:`CP2077_MODPACK_DVD1`,media_class:`optical_dvd_sl`,transport:`optical`,disc_number:1,disc_total:1,drive_id:`/dev/sr0`,mounted_at:new Date().toISOString(),kind:`mod_pack`,entry_ids:[`gog-1274966284`],target_entry_id:`gog-1274966284`,par2_coverage_percent:15};this.#t.unshift(t),this.#s=Jo(),this.#f({type:`volume_mounted`,volume:Xo(t)}),this.#f({type:`toast`,i18nKey:`toasts.volumeMountedSingle`,tone:`info`,params:{label:t.label,count:1}}),this.#f({type:`catalog_updated`})}else if(e===`ingest_sector_skip`||e===`ingest_queued_set_repair`||e===`ingest_repairing_set`){this.#m();let t=this.#e.find(e=>e.entry_id===`gog-1456460669`)??this.#e[0],n=this.#n.find(e=>e.is_default)??this.#n[0],r=e===`ingest_sector_skip`,i=e===`ingest_queued_set_repair`,a={job_id:`mock-set-${e}`,mode:`install`,entry_id:t.entry_id,game_title:t.title,volume_label:r||i?`BG3_GOG_BD1OF3`:`BG3_GOG_BD3OF3`,set_id:t.set_id??`c44019aa-210f-5b31-9c22-4110e8a10002`,phase:r?`staging`:i?`awaiting_disc`:`repairing`,target_library_id:n.id,staging_bytes:t.staging_bytes+8*Yo,installed_bytes:t.estimated_size_bytes,safety_margin_bytes:this.#i.safety_margin_bytes,overall_progress:r?.34:i?.52:.88,file_progress:r?.62:1,current_file:r||i?`windows/installers/setup_chrono-1.bin`:`_integrity/par2/set.par2`,par2_status:r||i?`queued_for_set_repair`:`repairing_set`,par2_scope:`set`,par2_policy:`shielded`,skipped_sectors:14,damaged_bytes:28672,pending_set_repairs:1,current_disc:i||r?1:2,total_discs:2,is_virtual_chain:!1,uses_optical_drive:!0};this.#o=a,this.#c=`/dev/sr0`,this.#f({type:`ingest_updated`,job:Xo(a)}),this.#f({type:`catalog_updated`})}}};function Zo(e){if(!(e instanceof HTMLElement))return!1;let t=e.tagName.toLowerCase();return t===`input`||t===`textarea`||t===`select`||e.isContentEditable}function Qo(e){let t=e.toLowerCase();return t.includes(`054c`)||t.includes(`dualsense`)||t.includes(`dualshock`)||t.includes(`sony`)?`dualsense`:`xbox`}var $o=new class{#e=new Set;#t=new Set;#n=`keyboard`;#r=null;#i=null;#a={};#o=!1;start(){let e=e=>{if(e.key===`F9`||e.key===`ColorF0Red`){e.preventDefault(),this.#s(`keyboard`),this.emitIntent(`ToggleDevTools`);return}let t=Zo(e.target);if(e.key===`Escape`||e.key===`BrowserBack`||e.key===`GoBack`||e.key===`XF86Back`||e.keyCode===10009||e.keyCode===461){e.preventDefault(),this.#s(`keyboard`),this.emitIntent(`Cancel`);return}if(t){e.key;return}let n=null;switch(e.key){case`ArrowUp`:case`w`:case`W`:n=`Up`;break;case`ArrowDown`:case`s`:case`S`:n=`Down`;break;case`ArrowLeft`:case`a`:case`A`:n=`Left`;break;case`ArrowRight`:case`d`:case`D`:n=`Right`;break;case`Enter`:case` `:case`Select`:case`OK`:n=`Confirm`;break;case`Backspace`:n=`Cancel`;break;case`o`:case`O`:case`ContextMenu`:case`Menu`:case`Info`:n=`Options`;break;case`e`:case`E`:n=`Eject`;break;case`q`:case`Q`:case`[`:case`ChannelDown`:case`PageUp`:n=`PrevTab`;break;case`r`:case`R`:case`]`:case`ChannelUp`:case`PageDown`:n=`NextTab`;break;case`m`:case`M`:case`AudioVolumeMute`:n=`ToggleMute`;break;case`c`:case`C`:case`Subtitle`:case`ClosedCaptionToggle`:n=`ToggleSubtitles`}n&&(e.preventDefault(),this.#s(`keyboard`),this.emitIntent(n))},t=e=>{let n=typeof navigator<`u`&&navigator.getGamepads?navigator.getGamepads():[];for(let t of n){if(!t)continue;let n=e=>!!t.buttons[e]?.pressed,r=n(4)&&n(5)&&n(8);if(r&&!this.#o){this.#o=!0,this.#s(Qo(t.id)),this.emitIntent(`ToggleDevTools`);continue}r||(this.#o=!1);let i=t.axes[0]??0,a=t.axes[1]??0,o=[[`Up`,n(12)||a<-.5,190],[`Down`,n(13)||a>.5,190],[`Left`,n(14)||i<-.5,190],[`Right`,n(15)||i>.5,190],[`Confirm`,n(0),260],[`Cancel`,n(1),260],[`Eject`,n(2),300],[`Options`,n(3)||n(9),280],[`PrevTab`,n(4),240],[`NextTab`,n(5),240]];for(let[n,r,i]of o)r?e-(this.#a[n]??0)>=i&&(this.#a[n]=e,this.#s(Qo(t.id)),this.emitIntent(n)):this.#a[n]=0}this.#i=requestAnimationFrame(t)};return window.addEventListener(`keydown`,e),this.#i=requestAnimationFrame(t),()=>{window.removeEventListener(`keydown`,e),this.#i!==null&&(cancelAnimationFrame(this.#i),this.#i=null)}}#s(e){if(this.#n!==e){this.#n=e;for(let t of this.#t)t(e)}}subscribe(e){return this.#e.add(e),()=>{this.#e.delete(e)}}subscribeGlyph(e){return this.#t.add(e),()=>{this.#t.delete(e)}}getActiveGlyph(){return this.#n}getLastIntent(){return this.#r}emitIntent(e){this.#r=e;for(let t of this.#e)t(e)}},es={II:`2`,III:`3`,IV:`4`,V:`5`,VI:`6`,VII:`7`,VIII:`8`,IX:`9`,X:`10`,XI:`11`,XII:`12`,XIII:`13`,XIV:`14`,XV:`15`,XVI:`16`,XVII:`17`,XVIII:`18`,XIX:`19`,XX:`20`},ts=/(?:\s*[-–—:]\s*|\s+)(?:game of the year|master crafted|director'?s cut|collector'?s|anniversary|definitive|remastered|hd remaster|ultimate|complete|enhanced|standard|special|deluxe|royal|gold|goty)(?:\s+edition)?\s*$/i;function ns(e){let t=e.replace(/[™®©]/g,``).trim(),n=``;for(;t!==n;)n=t,t=t.replace(ts,``).trim();return t=t.replace(/^the\s+(?=\S)/i,``),t=t.replace(/\b(XX|XIX|XVIII|XVII|XVI|XV|XIV|XIII|XII|XI|X|IX|VIII|VII|VI|V|IV|III|II)\b/g,e=>es[e]??e),t.replace(/[:–—-]+/g,` `).replace(/\s+/g,` `).trim().toLowerCase()}function rs(e,t){let n=ns(e),r=ns(t),i=n.localeCompare(r,void 0,{numeric:!0,sensitivity:`base`});return i===0?e.localeCompare(t,void 0,{numeric:!0,sensitivity:`base`}):i}function is(e,t){return t?e===`Left`?1:-1:e===`Right`?1:-1}var $=new class{#e=N(rn(Q.getSnapshot()));get snapshot(){return V(this.#e)}set snapshot(e){P(this.#e,e,!0)}#t=N(rn(Z.getState()));get audioState(){return V(this.#t)}set audioState(e){P(this.#t,e,!0)}#n=N(rn($o.getActiveGlyph()));get activeGlyph(){return V(this.#n)}set activeGlyph(e){P(this.#n,e,!0)}#r=N(rn($o.getLastIntent()));get lastIntent(){return V(this.#r)}set lastIntent(e){P(this.#r,e,!0)}#i=N(`home`);get activeSurface(){return V(this.#i)}set activeSurface(e){P(this.#i,e,!0)}#a=N(0);get homeIndex(){return V(this.#a)}set homeIndex(e){P(this.#a,e,!0)}#o=N(0);get libraryIndex(){return V(this.#o)}set libraryIndex(e){P(this.#o,e,!0)}#s=N(``);get searchQuery(){return V(this.#s)}set searchQuery(e){P(this.#s,e,!0)}#c=N(`all`);get platformFilter(){return V(this.#c)}set platformFilter(e){P(this.#c,e,!0)}#l=N(`all`);get statusFilter(){return V(this.#l)}set statusFilter(e){P(this.#l,e,!0)}#u=N(!1);get favoritesOnly(){return V(this.#u)}set favoritesOnly(e){P(this.#u,e,!0)}#d=N(null);get volumeFilterId(){return V(this.#d)}set volumeFilterId(e){P(this.#d,e,!0)}#f=N(`recent`);get sortBy(){return V(this.#f)}set sortBy(e){P(this.#f,e,!0)}#p=N(!1);get libraryInspectorOpen(){return V(this.#p)}set libraryInspectorOpen(e){P(this.#p,e,!0)}#m=N(null);get sheetEntryId(){return V(this.#m)}set sheetEntryId(e){P(this.#m,e,!0)}#h=N(`details`);get sheetTab(){return V(this.#h)}set sheetTab(e){P(this.#h,e,!0)}#g=N(null);get mediaViewer(){return V(this.#g)}set mediaViewer(e){P(this.#g,e,!0)}#_=N(null);get activeConflict(){return V(this.#_)}set activeConflict(e){P(this.#_,e,!0)}#v=N(null);get modPackTargetEntryId(){return V(this.#v)}set modPackTargetEntryId(e){P(this.#v,e,!0)}#y=N(null);get modPackManifest(){return V(this.#y)}set modPackManifest(e){P(this.#y,e,!0)}#b=N(!1);get showSettings(){return V(this.#b)}set showSettings(e){P(this.#b,e,!0)}#x=N(`libraries`);get settingsSection(){return V(this.#x)}set settingsSection(e){P(this.#x,e,!0)}#S=N(!1);get showRemotes(){return V(this.#S)}set showRemotes(e){P(this.#S,e,!0)}#C=N(!1);get showDevTools(){return V(this.#C)}set showDevTools(e){P(this.#C,e,!0)}#w=N(`auto`);get aspectPreview(){return V(this.#w)}set aspectPreview(e){P(this.#w,e,!0)}#T=N(!0);get showPreviewBadge(){return V(this.#T)}set showPreviewBadge(e){P(this.#T,e,!0)}#E=N(!0);get bgVideoEnabled(){return V(this.#E)}set bgVideoEnabled(e){P(this.#E,e,!0)}#D=N(!1);get bgVideoMuted(){return V(this.#D)}set bgVideoMuted(e){P(this.#D,e,!0)}#O=N(.65);get bgVideoVolume(){return V(this.#O)}set bgVideoVolume(e){P(this.#O,e,!0)}#k=N(.18);get bgVideoDimOpacity(){return V(this.#k)}set bgVideoDimOpacity(e){P(this.#k,e,!0)}#A=N(700);get bgVideoDwellMs(){return V(this.#A)}set bgVideoDwellMs(e){P(this.#A,e,!0)}#j=N(`auto`);get bgVideoSourceMode(){return V(this.#j)}set bgVideoSourceMode(e){P(this.#j,e,!0)}#M=N(null);get pinnedBackdropUrl(){return V(this.#M)}set pinnedBackdropUrl(e){P(this.#M,e,!0)}#N=N(!1);get captureVideoOverride(){return V(this.#N)}set captureVideoOverride(e){P(this.#N,e,!0)}#P=N(!1);get oledIdle(){return V(this.#P)}set oledIdle(e){P(this.#P,e,!0)}#F=N(!1);get mockSessionReady(){return V(this.#F)}set mockSessionReady(e){P(this.#F,e,!0)}#I=N(null);get activeMockScenario(){return V(this.#I)}set activeMockScenario(e){P(this.#I,e,!0)}#L=N(rn([]));get toasts(){return V(this.#L)}set toasts(e){P(this.#L,e,!0)}#R=new Map;#z=j(()=>this.favoritesOnly?`pinned`:this.statusFilter===`installed`?`installed`:this.statusFilter===`mounted`?`mounted`:`all`);get libraryActiveTab(){return V(this.#z)}set libraryActiveTab(e){P(this.#z,e)}setLibraryView(e){this.volumeFilterId=null,e===`pinned`?(this.statusFilter=`all`,this.favoritesOnly=!0):(this.favoritesOnly=!1,this.statusFilter=e),this.libraryIndex=0,Z.playSfx(`focus`)}cycleLibraryView(e){let t=[`all`,`installed`,`mounted`,`pinned`],n=t[(t.indexOf(this.libraryActiveTab)+e+t.length)%t.length];this.setLibraryView(n)}cycleLibraryPlatform(){let e=[`all`,...Array.from(new Set(this.snapshot.titles.map(e=>e.platform)))],t=e.indexOf(this.platformFilter);this.platformFilter=e[(t+1)%e.length],this.libraryIndex=0,Z.playSfx(`focus`)}cycleLibrarySort(){let e=[`recent`,`title`,`playtime`,`platform`],t=e.indexOf(this.sortBy);this.sortBy=e[(t+1)%e.length],this.libraryIndex=0,Z.playSfx(`focus`)}#B=j(()=>this.snapshot.volumes);get mountedVolumes(){return V(this.#B)}set mountedVolumes(e){P(this.#B,e)}#V=j(()=>this.snapshot.activeIngest);get activeIngest(){return V(this.#V)}set activeIngest(e){P(this.#V,e)}#H=j(()=>{let e=[],t=new Set;for(let n of this.snapshot.volumes){let r=n.entry_ids.map(e=>this.snapshot.titles.find(t=>t.entry_id===e)).filter(e=>!!e);if(r.length>=4)e.push({kind:`compilation`,id:`comp:${n.volume_id}`,volume:n,titles:r});else for(let i of r)t.has(i.entry_id)||(t.add(i.entry_id),e.push({kind:`title`,id:i.entry_id,title:i,mountedVolume:n}))}let n=this.snapshot.titles.filter(e=>!t.has(e.entry_id)&&(e.status===`installed`||e.status===`mounted`||e.pinned)).sort((e,t)=>{if(e.pinned!==t.pinned)return e.pinned?-1:1;let n=e.last_played_at?Date.parse(e.last_played_at):0;return(t.last_played_at?Date.parse(t.last_played_at):0)-n});for(let t of n){if(e.length>=20)break;e.push({kind:`title`,id:t.entry_id,title:t})}return e.push({kind:`library`,id:`library-tile`}),e});get homeTiles(){return V(this.#H)}set homeTiles(e){P(this.#H,e)}#U=j(()=>{let e=this.searchQuery.trim().toLowerCase(),t=this.volumeFilterId?this.snapshot.volumes.find(e=>e.volume_id===this.volumeFilterId):void 0;return this.snapshot.titles.filter(n=>{if(t&&!t.entry_ids.includes(n.entry_id)||this.platformFilter!==`all`&&n.platform!==this.platformFilter||this.statusFilter!==`all`&&n.status!==this.statusFilter||this.favoritesOnly&&!n.pinned)return!1;if(e){let t=(n.details?.developers??[]).join(` `).toLowerCase();if(!`${n.title.toLowerCase()} ${n.entry_id.toLowerCase()} ${t}`.includes(e))return!1}return!0}).sort((e,t)=>{if(this.sortBy===`title`)return rs(e.title,t.title);if(this.sortBy===`playtime`)return t.playtime_seconds-e.playtime_seconds;if(this.sortBy===`platform`){let n=e.platform.localeCompare(t.platform);return n===0?rs(e.title,t.title):n}let n=e.last_played_at?Date.parse(e.last_played_at):0,r=t.last_played_at?Date.parse(t.last_played_at):0;return n===r?rs(e.title,t.title):r-n})});get filteredLibraryTitles(){return V(this.#U)}set filteredLibraryTitles(e){P(this.#U,e)}#W=j(()=>this.sheetEntryId?this.snapshot.titles.find(e=>e.entry_id===this.sheetEntryId)??null:null);get sheetTitle(){return V(this.#W)}set sheetTitle(e){P(this.#W,e)}#G=j(()=>this.homeTiles[Math.min(this.homeIndex,Math.max(0,this.homeTiles.length-1))]);get activeHomeTile(){return V(this.#G)}set activeHomeTile(e){P(this.#G,e)}#K=j(()=>this.snapshot.titles.some(e=>e.save_vault.status===`conflict`));get hasAnySyncConflict(){return V(this.#K)}set hasAnySyncConflict(e){P(this.#K,e)}isOpticalLockedForTitle=e=>{let t=this.snapshot.activeOpticalStagingDrive;return t?!!this.snapshot.volumes.find(n=>n.volume_id===e.required_volume_id&&n.drive_id===t)||e.entry_id===`ps3-BLUS-30443`:!1};async init(){this.snapshot=await Q.initialize(),this.syncSettingsToEnvironment(this.snapshot.settings);let e=Q.subscribe(e=>{this.snapshot=Q.getSnapshot(),this.syncSettingsToEnvironment(this.snapshot.settings),e.type===`save_conflict`?this.activeConflict=e.conflict:e.type===`toast`&&this.pushToast({id:`toast-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,tone:e.tone,text:X.t(e.i18nKey,e.params),action:e.actionVolumeId?{label:X.t(`home.openInLibrary`),volumeId:e.actionVolumeId}:void 0}),this.clampIndexes(),this.syncActiveBgm()});await this.restoreMockSessionOrDeepLink(),this.mockSessionReady=!0,this.syncActiveBgm();let t=Z.subscribe(e=>{this.audioState=e}),n=$o.subscribeGlyph(e=>{this.activeGlyph=e}),r=$o.subscribe(e=>{this.lastIntent=e,this.dispatchIntent(e)}),i=$o.start();return()=>{i(),r(),n(),t(),e()}}registerModalHandler(e,t){return this.#R.set(e,t),()=>{this.#R.delete(e)}}clampIndexes(){this.homeIndex>=this.homeTiles.length&&(this.homeIndex=Math.max(0,this.homeTiles.length-1)),this.libraryIndex>=this.filteredLibraryTitles.length&&(this.libraryIndex=Math.max(0,this.filteredLibraryTitles.length-1))}syncSettingsToEnvironment(e){if(X.setLocaleSetting(e.locale),Z.setBgmVolume(e.bgm_volume),Z.setSfxVolume(e.sfx_volume),typeof document<`u`){let t=document.documentElement;t.dataset.textScale=e.text_scale,t.dataset.highContrast=String(e.high_contrast),t.dataset.reducedMotion=String(e.reduced_motion)}}get activeBackdropTitle(){if(this.sheetTitle)return this.sheetTitle;if(this.activeSurface===`library`){let e=this.filteredLibraryTitles;return e[this.libraryIndex]??e[0]??null}let e=this.activeHomeTile;return e?.kind===`title`?e.title:e?.kind===`compilation`?e.titles[0]??null:null}get activeBackdropUrl(){if(this.activeSurface===`home`&&this.pinnedBackdropUrl&&!this.captureVideoOverride)return this.pinnedBackdropUrl;let e=this.activeBackdropTitle;return e?.media?.background?e.media.background:e?.media?.blurred_background?e.media.blurred_background:e?.media?.galaxy_background?e.media.galaxy_background:null}clearPinnedCapture(){this.pinnedBackdropUrl=null,this.captureVideoOverride=!1}toggleCaptureSpotlight(e){this.pinnedBackdropUrl===e?this.captureVideoOverride=!this.captureVideoOverride:(this.pinnedBackdropUrl=e,this.captureVideoOverride=!1),this.syncActiveBgm()}hasConfiguredBgVideo(e,t=!1){if(!e?.media||!this.bgVideoEnabled||this.snapshot.settings.reduced_motion)return!1;let n=this.bgVideoSourceMode,r=!!(e.media.ambient_video&&e.media.ambient_video_has_local&&!t);return!!((n===`local`||n===`auto`)&&r||n!==`local`&&e.media.ambient_youtube_id)}syncActiveBgm(e=!1){let t=this.sheetTitle??this.activeBackdropTitle,n=this.activeSurface===`home`&&!this.sheetTitle&&!(!this.pinnedBackdropUrl||this.captureVideoOverride);if(!this.sheetTitle&&!n&&this.hasConfiguredBgVideo(t,e)){Z.setBgmSuppressed(!0,`bg_video_playback`),Z.stopBgm();return}if(Z.setBgmSuppressed(!1,`bg_video_playback`),this.sheetTitle){let e=this.sheetTitle.media?.bgm??`demo_${this.sheetTitle.entry_id}`;Z.playBgm(e,this.sheetTitle.title);return}let r=this.activeHomeTile;if(r?.kind===`title`){let e=r.title.media?.bgm??`demo_${r.title.entry_id}`;Z.playBgm(e,r.title.title)}else if(r?.kind===`compilation`&&r.titles[0]){let e=r.titles[0].media?.bgm??`demo_${r.titles[0].entry_id}`;Z.playBgm(e,r.volume.label)}else Z.playBgm(`gvm_ambient_vault`,`Game Vault Mission`)}pushToast(e){this.toasts=[e,...this.toasts].slice(0,4),setTimeout(()=>{this.dismissToast(e.id)},5200)}dismissToast(e){this.toasts=this.toasts.filter(t=>t.id!==e)}openGameSheet(e,t=`details`){Z.playSfx(`confirm`),this.sheetEntryId=e,this.sheetTab=t,this.syncActiveBgm()}closeGameSheet(){Z.playSfx(`cancel`),this.sheetEntryId=null,this.syncActiveBgm()}openLibrary(e=null){Z.playSfx(`confirm`),this.clearPinnedCapture(),this.volumeFilterId=e,this.libraryIndex=0,this.libraryInspectorOpen=!1,this.activeSurface=`library`}openMediaViewer(e,t=0){let n=[...(e.media?.trailers??[]).map(e=>({kind:`trailer`,item:e})),...(e.media?.screenshots??[]).map(e=>({kind:`screenshot`,item:e}))];n.length!==0&&(Z.playSfx(`confirm`),this.mediaViewer={entryId:e.entry_id,gameTitle:e.title,items:n,index:Math.max(0,Math.min(t,n.length-1)),revealedSpoilers:[],opticalLocked:this.isOpticalLockedForTitle(e)})}closeMediaViewer(){Z.setBgmSuppressed(!1,`trailer_playback`),Z.playSfx(`cancel`),this.mediaViewer=null}async triggerPrimaryAction(e){if(e.save_vault.status===`conflict`&&e.save_vault.conflict)Z.playSfx(`confirm`),this.activeConflict=ze(e.save_vault.conflict);else if(e.pending_supplement&&e.status===`installed`){let t=this.snapshot.libraries.find(e=>e.is_default)??this.snapshot.libraries[0];await Q.startSupplement(e.entry_id,t.id)}else if(e.status===`installed`||e.platform===`sony-ps3`){Z.playSfx(`confirm`);let t=await Q.launchTitle(e.entry_id);!t.launched&&t.conflict?this.activeConflict=t.conflict:this.pushToast({id:`launch-${Date.now()}`,tone:`success`,text:`${e.title} — ${X.t(`home.playNow`)}`})}else if(e.status===`mounted`){let t=this.snapshot.libraries.find(e=>e.is_default)??this.snapshot.libraries[0],n=this.snapshot.volumes.find(t=>t.entry_ids.includes(e.entry_id));await Q.startInstall(e.entry_id,t.id,!!n?.has_virtual_chain)}else this.openGameSheet(e.entry_id,`details`)}async openModPack(e){let t=await Q.openModPackForTitle(e);t&&(Z.playSfx(`confirm`),this.modPackTargetEntryId=e,this.modPackManifest=t)}async runScenario(e){await Q.triggerMockScenario(e),this.activeMockScenario=e===`reset_sandbox`?null:e,e===`mount_four_plus_compilation`||e===`mount_virtual_volumes_set`?(Z.playSfx(`mount`),this.homeIndex=0):e===`ingest_sector_skip`||e===`ingest_queued_set_repair`||e===`ingest_repairing_set`?this.showDevTools=!1:e===`reset_sandbox`&&this.resetMockSessionStateOnly()}resetMockSessionStateOnly(){if(this.sheetEntryId=null,this.mediaViewer=null,this.activeConflict=null,this.modPackTargetEntryId=null,this.modPackManifest=null,this.showSettings=!1,this.showRemotes=!1,this.activeSurface=`home`,this.homeIndex=0,this.libraryIndex=0,this.volumeFilterId=null,this.searchQuery=``,this.platformFilter=`all`,this.statusFilter=`all`,this.favoritesOnly=!1,this.sortBy=`recent`,this.aspectPreview=`auto`,this.activeMockScenario=null,typeof window<`u`){try{window.sessionStorage.removeItem(`gvm_launcher_mock_session_v1`)}catch{}if(window.location.search){let e=new URL(window.location.href);e.search=``,window.history.replaceState({},``,e.toString())}}}async resetMockSession(){await this.runScenario(`reset_sandbox`)}persistMockSession(){if(this.mockSessionReady&&typeof window<`u`)try{let e={activeSurface:this.activeSurface,homeIndex:this.homeIndex,libraryIndex:this.libraryIndex,searchQuery:this.searchQuery,platformFilter:this.platformFilter,statusFilter:this.statusFilter,favoritesOnly:this.favoritesOnly,volumeFilterId:this.volumeFilterId,sortBy:this.sortBy,sheetEntryId:this.sheetEntryId,sheetTab:this.sheetTab,showSettings:this.showSettings,settingsSection:this.settingsSection,showRemotes:this.showRemotes,aspectPreview:this.aspectPreview,showPreviewBadge:this.showPreviewBadge,activeMockScenario:this.activeMockScenario,locale:this.snapshot.settings.locale};window.sessionStorage.setItem(`gvm_launcher_mock_session_v1`,JSON.stringify(e))}catch{}}buildMockDeepLink(){if(typeof window>`u`)return``;let e=new URL(window.location.href);return e.search=``,this.activeMockScenario?e.searchParams.set(`scenario`,this.activeMockScenario):this.sheetEntryId?(e.searchParams.set(`game`,this.sheetEntryId),e.searchParams.set(`tab`,this.sheetTab)):this.showSettings?(e.searchParams.set(`modal`,`settings`),e.searchParams.set(`section`,this.settingsSection)):this.showRemotes?e.searchParams.set(`modal`,`remotes`):e.searchParams.set(`surface`,this.activeSurface),this.aspectPreview!==`auto`&&e.searchParams.set(`aspect`,this.aspectPreview),e.searchParams.set(`lang`,X.effectiveLocale),e.toString()}async restoreMockSessionOrDeepLink(){if(typeof window>`u`)return;let e=new URLSearchParams(window.location.search);if(e.has(`surface`)||e.has(`game`)||e.has(`modal`)||e.has(`scenario`)||e.has(`lang`)||e.has(`aspect`)){let t=e.get(`lang`);t&&await Q.updateSettings({locale:t});let n=e.get(`aspect`);(n===`auto`||n===`16:9`||n===`16:10`||n===`21:9`)&&(this.aspectPreview=n);let r=e.get(`surface`);(r===`home`||r===`library`)&&(this.activeSurface=r);let i=e.get(`game`);if(i){let t=this.snapshot.titles.find(e=>e.entry_id===i||e.title.toLowerCase().includes(i.toLowerCase()));if(t){this.sheetEntryId=t.entry_id;let n=e.get(`tab`);(n===`details`||n===`capabilities`||n===`languages`||n===`accessibility`||n===`manage`)&&(this.sheetTab=n)}}let a=e.get(`modal`);if(a===`settings`){this.showSettings=!0;let t=e.get(`section`);(t===`libraries`||t===`language`||t===`audioMedia`||t===`updates`||t===`accessibility`||t===`saves`||t===`diagnostics`)&&(this.settingsSection=t)}else a===`remotes`&&(this.showRemotes=!0);let o=e.get(`scenario`);o&&[`mount_four_plus_compilation`,`mount_virtual_volumes_set`,`mount_retail_ps3`,`mount_supplement_cd`,`mount_mod_pack_dvd`,`toggle_optical_staging_lock`,`ingest_sector_skip`,`ingest_queued_set_repair`,`ingest_repairing_set`].includes(o)&&await this.runScenario(o),this.clampIndexes()}else try{let e=window.sessionStorage.getItem(`gvm_launcher_mock_session_v1`);if(!e)return;let t=JSON.parse(e);typeof t.locale==`string`&&t.locale!==this.snapshot.settings.locale&&await Q.updateSettings({locale:t.locale}),(t.activeSurface===`home`||t.activeSurface===`library`)&&(this.activeSurface=t.activeSurface),typeof t.homeIndex==`number`&&(this.homeIndex=t.homeIndex),typeof t.libraryIndex==`number`&&(this.libraryIndex=t.libraryIndex),typeof t.searchQuery==`string`&&(this.searchQuery=t.searchQuery),typeof t.platformFilter==`string`&&(this.platformFilter=t.platformFilter),(t.statusFilter===`all`||t.statusFilter===`installed`||t.statusFilter===`mounted`||t.statusFilter===`archived`)&&(this.statusFilter=t.statusFilter),typeof t.favoritesOnly==`boolean`&&(this.favoritesOnly=t.favoritesOnly),(typeof t.volumeFilterId==`string`||t.volumeFilterId===null)&&(this.volumeFilterId=t.volumeFilterId),(t.sortBy===`recent`||t.sortBy===`title`||t.sortBy===`playtime`||t.sortBy===`platform`)&&(this.sortBy=t.sortBy),typeof t.sheetEntryId==`string`&&(this.sheetEntryId=t.sheetEntryId),(t.sheetTab===`details`||t.sheetTab===`capabilities`||t.sheetTab===`languages`||t.sheetTab===`accessibility`||t.sheetTab===`manage`)&&(this.sheetTab=t.sheetTab),typeof t.showSettings==`boolean`&&(this.showSettings=t.showSettings),(t.settingsSection===`libraries`||t.settingsSection===`language`||t.settingsSection===`audioMedia`||t.settingsSection===`updates`||t.settingsSection===`accessibility`||t.settingsSection===`saves`||t.settingsSection===`diagnostics`)&&(this.settingsSection=t.settingsSection),typeof t.showRemotes==`boolean`&&(this.showRemotes=t.showRemotes),(t.aspectPreview===`auto`||t.aspectPreview===`16:9`||t.aspectPreview===`16:10`||t.aspectPreview===`21:9`)&&(this.aspectPreview=t.aspectPreview),typeof t.showPreviewBadge==`boolean`&&(this.showPreviewBadge=t.showPreviewBadge),(t.activeMockScenario===`ingest_sector_skip`||t.activeMockScenario===`ingest_queued_set_repair`||t.activeMockScenario===`ingest_repairing_set`)&&await this.runScenario(t.activeMockScenario),this.clampIndexes()}catch{}}dispatchIntent(e){if(e===`ToggleDevTools`)this.showDevTools=!this.showDevTools,Z.playSfx(this.showDevTools?`confirm`:`cancel`);else{for(let t of[`devtools`,`media-viewer`,`remotes`,`save-conflict`,`mod-pack`,`ingest`,`settings`,`game-sheet`]){let n=this.#R.get(t);if(n&&n(e))return}this.activeSurface===`home`?this.#q(e):this.#J(e)}}#q(e){if(e===`Left`||e===`Right`){let t=this.homeTiles.length;if(t>1){let n=is(e,X.isRtl);this.homeIndex=(this.homeIndex+n+t)%t,this.clearPinnedCapture(),Z.playSfx(`focus`),this.syncActiveBgm()}}else if(e===`Up`)this.showSettings=!0,Z.playSfx(`confirm`);else if(e===`Down`){let e=this.activeHomeTile;e?.kind===`title`&&this.openGameSheet(e.title.entry_id,`details`)}else if(e===`Confirm`){let e=this.activeHomeTile;if(!e)return;e.kind===`library`?this.openLibrary(null):e.kind===`compilation`?this.openLibrary(e.volume.volume_id):this.triggerPrimaryAction(e.title)}else if(e===`Options`){let e=this.activeHomeTile;e?.kind===`title`?this.openGameSheet(e.title.entry_id,`manage`):this.showSettings=!0}else if(e===`Eject`){let e=this.activeHomeTile;e?.kind===`title`&&e.mountedVolume?(Z.playSfx(`eject`),Q.ejectVolume(e.mountedVolume.volume_id)):e?.kind===`compilation`&&(Z.playSfx(`eject`),Q.ejectVolume(e.volume.volume_id))}}#J(e){let t=this.filteredLibraryTitles.length;if(e===`Cancel`){if(this.libraryInspectorOpen){this.libraryInspectorOpen=!1,Z.playSfx(`cancel`);return}Z.playSfx(`cancel`),this.activeSurface=`home`,this.volumeFilterId=null;return}if(e===`PrevTab`||e===`NextTab`){this.cycleLibraryView(e===`NextTab`?1:-1);return}if(t===0)return;if(e===`Left`||e===`Right`){let n=is(e,X.isRtl);this.libraryIndex=(this.libraryIndex+n+t)%t,Z.playSfx(`focus`);return}if(e===`Up`||e===`Down`){let n=this.libraryInspectorOpen?4:6,r=e===`Down`?n:-n,i=Math.max(0,Math.min(t-1,this.libraryIndex+r));i!==this.libraryIndex&&(this.libraryIndex=i,Z.playSfx(`focus`));return}let n=this.filteredLibraryTitles[this.libraryIndex];if(n){if(e===`Confirm`)this.triggerPrimaryAction(n);else if(e===`Options`)this.openGameSheet(n.entry_id,`details`);else if(e===`Eject`){let e=this.snapshot.volumes.find(e=>e.entry_ids.includes(n.entry_id));e&&(Z.playSfx(`eject`),Q.ejectVolume(e.volume_id))}}}},as=Yi(`<svg class="ps-sym svelte-92t6in" viewBox="0 0 16 16" aria-hidden="true"><path d="M4.3 4.3L11.7 11.7M11.7 4.3L4.3 11.7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path></svg>`),os=Yi(`<svg class="ps-sym svelte-92t6in" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="4.6" fill="none" stroke="currentColor" stroke-width="1.8"></circle></svg>`),ss=Yi(`<svg class="ps-sym svelte-92t6in" viewBox="0 0 16 16" aria-hidden="true"><polygon points="8,3.2 12.8,11.6 3.2,11.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"></polygon></svg>`),cs=Yi(`<svg class="ps-sym svelte-92t6in" viewBox="0 0 16 16" aria-hidden="true"><rect x="4.1" y="4.1" width="7.8" height="7.8" rx="0.8" fill="none" stroke="currentColor" stroke-width="1.8"></rect></svg>`),ls=U(`<kbd><!></kbd>`);function us(e,t){let n=uo(t,`glyph`,3,`keyboard`),r=j(()=>n()===`dualsense`?t.action===`confirm`?`cross`:t.action===`cancel`?`circle`:t.action===`sheet`?`triangle`:t.action===`eject`?`square`:null:null),i=j(()=>{if(n()===`dualsense`)switch(t.action){case`dpad`:return`D-Pad`;case`confirm`:return`✕`;case`cancel`:return`◯`;case`options`:return`≡`;case`sheet`:return`△`;case`eject`:return`□`;case`prevTab`:return`L1`;case`nextTab`:return`R1`;case`search`:return`L2`;case`info`:return`R2`;case`system`:return`L3`;case`sort`:return`R3`;case`mute`:return`M`;case`subtitles`:return`CC`;case`devtools`:return`L1+R1`}if(n()===`xbox`)switch(t.action){case`dpad`:return`D-Pad`;case`confirm`:return`A`;case`cancel`:return`B`;case`options`:return`Menu`;case`sheet`:return`Y`;case`eject`:return`X`;case`prevTab`:return`LB`;case`nextTab`:return`RB`;case`search`:return`LT`;case`info`:return`RT`;case`system`:return`L3`;case`sort`:return`R3`;case`mute`:return`M`;case`subtitles`:return`CC`;case`devtools`:return`LB+RB`}switch(t.action){case`dpad`:return`← ↑ ↓ →`;case`confirm`:return`Enter`;case`cancel`:return`Esc`;case`options`:return`O`;case`sheet`:return`G`;case`eject`:return`E`;case`prevTab`:return`[`;case`nextTab`:return`]`;case`search`:return`/`;case`info`:return`I`;case`system`:return`S`;case`sort`:return`O`;case`mute`:return`M`;case`subtitles`:return`C`;case`devtools`:return`F9`}}),a=j(()=>!!V(r)||n()!==`keyboard`&&(t.action===`confirm`||t.action===`cancel`||t.action===`sheet`||t.action===`eject`)),o=j(()=>!V(a)&&V(i).length>1);var s=ls();let c;var l=F(s),u=e=>{W(e,as())},d=e=>{W(e,os())},f=e=>{W(e,ss())},p=e=>{W(e,cs())},m=e=>{var t=Xi();R(()=>G(t,V(i))),W(e,t)};K(l,e=>{V(r)===`cross`?e(u):V(r)===`circle`?e(d,1):V(r)===`triangle`?e(f,2):V(r)===`square`?e(p,3):e(m,-1)}),A(s),R(()=>c=J(s,1,`glyph-cap svelte-92t6in`,null,c,{"is-circle":V(a),"is-wide":V(o)})),W(e,s)}var ds=U(`<span class="hint-item svelte-f56b5w"><!> <span> </span></span>`),fs=U(`<span class="gvm-pill gvm-pill-info" data-testid="bgm-ducked-pill"> </span>`),ps=U(`<footer class="hintbar svelte-f56b5w"><div class="hint-list svelte-f56b5w"></div> <!></footer>`);function ms(e,t){Xe(t,!0);let n=j(()=>$.mediaViewer?[{action:`dpad`,text:X.t(`nav.hints.navigate`)},{action:`mute`,text:X.t(`nav.hints.mute`)},{action:`subtitles`,text:X.t(`nav.hints.subtitles`)},{action:`cancel`,text:X.t(`nav.hints.back`)}]:$.sheetEntryId?[{action:`prevTab`,text:X.t(`nav.hints.tabs`)},{action:`nextTab`,text:X.t(`nav.hints.tabs`)},{action:`confirm`,text:X.t(`nav.hints.select`)},{action:`cancel`,text:X.t(`nav.hints.back`)}]:[{action:`dpad`,text:X.t(`nav.hints.navigate`)},{action:`confirm`,text:X.t(`nav.hints.select`)},{action:`options`,text:X.t(`nav.hints.options`)},...$.activeSurface===`home`?[{action:`eject`,text:X.t(`nav.eject`)}]:[{action:`cancel`,text:X.t(`nav.hints.back`)}]]);var r=ps(),i=F(r);q(i,21,()=>V(n),e=>e.action+e.text,(e,t)=>{var n=ds(),r=F(n);us(r,{get action(){return V(t).action},get glyph(){return $.activeGlyph}});var i=I(L(r,2),!0);A(n),R(()=>G(i,V(t).text)),W(e,n)}),A(i);var a=L(i,2),o=e=>{var t=fs(),n=I(t,!0);R(e=>G(n,e),[()=>X.t(`mediaViewer.bgmDuckedBadge`)]),W(e,t)};K(a,e=>{$.audioState.isSuppressed&&e(o)}),A(r),R(e=>Y(r,`aria-label`,e),[()=>X.t(`nav.hints.navigate`)]),W(e,r),Ze()}var hs=`button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex="0"]`;function gs(e){return e?Array.from(e.querySelectorAll(hs)).filter(e=>e.offsetParent!==null||e.getClientRects().length>0):[]}function _s(e){let t=gs(e);t.length>0&&e&&!e.contains(document.activeElement)&&t[0].focus()}function vs(e,t){let n=gs(e);if(n.length===0)return!1;let r=document.activeElement instanceof HTMLElement?document.activeElement:null,i=r?n.indexOf(r):-1,a=n[i===-1?t>0?0:n.length-1:(i+t+n.length)%n.length];return a.focus(),a.scrollIntoView({block:`nearest`,inline:`nearest`}),Z.playSfx(`focus`),!0}function ys(e,t){let n=document.activeElement;if(n instanceof HTMLInputElement&&n.type===`range`){let e=Number(n.min||0),r=Number(n.max||1),i=Number(n.step||.05),a=Number(n.value||0),o=Math.max(e,Math.min(r,Number((a+i*t).toFixed(4))));return n.value=String(o),n.dispatchEvent(new Event(`input`,{bubbles:!0})),Z.playSfx(`focus`),!0}return vs(e,t)}function bs(e){let t=document.activeElement;if(!(t instanceof HTMLElement)||!e?.contains(t)){let t=gs(e);return t.length>0&&(t[0].focus(),t[0].click(),Z.playSfx(`confirm`),!0)}return t instanceof HTMLSelectElement?(t.selectedIndex=(t.selectedIndex+1)%t.options.length,t.dispatchEvent(new Event(`change`,{bubbles:!0})),Z.playSfx(`confirm`),!0):(t.click(),Z.playSfx(`confirm`),!0)}function xs(e){let t=0x811c9dc5;for(let n=0;n<e.length;n+=1)t^=e.charCodeAt(n),t=Math.imul(t,16777619)>>>0;return t}function Ss(e,t,n){let r=e.length;for(let i=-1;i<=7;i+=1)for(let a=-1;a<=7;a+=1){let o=t+i,s=n+a;o<0||o>=r||s<0||s>=r||(i===-1||i===7||a===-1||a===7?e[o][s]=!1:i===0||i===6||a===0||a===6||i>=2&&i<=4&&a>=2&&a<=4?e[o][s]=!0:e[o][s]=!1)}}function Cs(e,t,n){for(let r=-2;r<=2;r+=1)for(let i=-2;i<=2;i+=1){let a=Math.max(Math.abs(r),Math.abs(i));e[t+r][n+i]=a===2||a===0}}function ws(e){let t=Array.from({length:25},()=>Array.from({length:25},()=>null));Ss(t,0,0),Ss(t,0,18),Ss(t,18,0),Cs(t,18,18);for(let e=8;e<17;e+=1){let n=e%2==0;t[6][e]===null&&(t[6][e]=n),t[e][6]===null&&(t[e][6]=n)}t[17][8]=!0;let n=xs(`${e.length}:${e}`),r=()=>(n^=n<<13,n^=n>>>17,n^=n<<5,(n>>>0)%2==0);for(let e=0;e<25;e+=1)for(let n=0;n<25;n+=1)t[e][n]===null&&(t[e][n]=r());return{size:25,modules:t.map(e=>e.map(e=>!!e))}}var Ts=Yi(`<rect width="1" height="1" fill="#060912"></rect>`),Es=Yi(`<svg class="qr-svg svelte-1t1nt6u" role="img"><rect rx="2" fill="#f8fafc"></rect><!></svg>`);function Ds(e,t){Xe(t,!0);let n=uo(t,`size`,3,132),r=uo(t,`label`,3,`QR Code`),i=j(()=>ws(t.value)),a=j(()=>V(i).size+4);var o=Es(),s=F(o);q(L(s),17,()=>V(i).modules,ma,(e,t,n)=>{var r=Zi();q(gn(r),17,()=>V(t),ma,(e,t,r)=>{var i=Zi(),a=gn(i),o=e=>{var t=Ts();Y(t,`x`,r+2),Y(t,`y`,n+2),W(e,t)};K(a,e=>{V(t)&&e(o)}),W(e,i)}),W(e,r)}),A(o),R(()=>{Y(o,`width`,n()),Y(o,`height`,n()),Y(o,`viewBox`,`0 0 ${V(a)} ${V(a)}`),Y(o,`aria-label`,r()),Y(s,`width`,V(a)),Y(s,`height`,V(a))}),W(e,o),Ze()}var Os=[{group:`players`,ids:[`single_player`,`local_coop`,`online_coop`,`lan_coop`,`local_multiplayer`,`online_multiplayer`,`lan_multiplayer`,`split_or_shared_screen`,`cross_platform_coop`,`cross_platform_multiplayer`,`offline_playable`]},{group:`video`,ids:[`4k_ultra_hd`,`ultrawide`,`hdr10`,`dolby_vision`,`vrr`,`ray_tracing`,`60_fps_plus`,`120_fps_plus`,`unlocked_fps`]},{group:`audio`,ids:[`surround_5_1`,`surround_7_1`,`spatial_sound`,`dolby_atmos`,`dts_x`]},{group:`input`,ids:[`controller_full`,`controller_partial`,`keyboard_mouse`,`dualsense_adaptive_triggers`,`dualsense_haptics`,`vibration`,`cloud_save_supported`,`cross_save`,`drm_free`]}],ks=[{group:`gameplay`,ids:[`difficulty_levels`,`save_anytime`,`accessibility_on_launch`,`on_demand_tutorials`,`pausable`]},{group:`auditory`,ids:[`multiple_volume_controls`,`mono_sound`,`stereo_sound`,`surround_sound`,`narrated_menus`]},{group:`visual`,ids:[`clear_text`,`large_text`,`large_and_clear_subtitles`,`color_alternatives`,`camera_comfort`]},{group:`input`,ids:[`basic_input_remapping`,`full_input_remapping`,`stick_inversion`,`playable_without_button_holds`,`playable_without_rapid_button_presses`,`playable_with_buttons_only`,`playable_with_keyboard_only`,`playable_with_mouse_only`,`playable_with_touch_only`,`playable_without_motion_controls`,`playable_without_touch_controls`,`chat_speech_to_text_and_text_to_speech`,`adjustable_input_sensitivity`,`single_stick_gameplay`]}];function As(e){let t=new Map;for(let n of e.capabilities??[])t.set(n.id,n);let n=new Map;for(let t of e.languages??[])n.set(t.locale.toLowerCase(),t);let r=new Map;for(let t of e.accessibility?.features??[])r.set(t.id,t);let i=[...e.supplement_additions??[],...(e.installed_mods??[]).filter(e=>e.enabled&&e.metadata_additions).map(e=>e.metadata_additions)];for(let e of i){let i={sourceType:e.sourceType,sourceName:e.sourceName};for(let n of e.capabilities??[])t.has(n.id)||t.set(n.id,{...n,addedBy:i});for(let t of e.languages??[]){let e=t.locale.toLowerCase(),r=n.get(e);r?n.set(e,{...r,interface:r.interface||t.interface,audio:r.audio||t.audio,subtitles:r.subtitles||t.subtitles,addedBy:i}):n.set(e,{...t,addedBy:i})}for(let t of e.accessibility??[])r.has(t)||r.set(t,{id:t,addedBy:i})}return{capabilities:Array.from(t.values()),languages:Array.from(n.values()),accessibilityFeatures:Array.from(r.values())}}var js=U(`<p class="empty-msg svelte-1r5ij5y"> </p>`),Ms=U(`<span class="gvm-pill gvm-pill-success"> </span>`),Ns=U(`<li class="a11y-item svelte-1r5ij5y"><span> </span> <!></li>`),Ps=U(`<section class="a11y-card svelte-1r5ij5y"><h3 class="svelte-1r5ij5y"> </h3> <ul class="a11y-list svelte-1r5ij5y"></ul></section>`),Fs=U(`<div class="qr-box svelte-1r5ij5y"><!> <div><h4 class="svelte-1r5ij5y"> </h4> <p class="qr-url svelte-1r5ij5y"> </p></div></div>`),Is=U(`<div class="notes-box svelte-1r5ij5y"><h4 class="svelte-1r5ij5y"> </h4> <p class="svelte-1r5ij5y"> </p></div>`),Ls=U(`<aside class="a11y-aside svelte-1r5ij5y"><!> <!></aside>`),Rs=U(`<div class="a11y-layout svelte-1r5ij5y"><div class="a11y-groups svelte-1r5ij5y"></div> <!></div>`),zs=U(`<div class="a11y-root" data-testid="sheet-tab-accessibility"><!></div>`);function Bs(e,t){Xe(t,!0);let n=j(()=>As(t.title)),r=j(()=>X.resolveLocalized(t.title.accessibility?.notes)),i=j(()=>ks.map(e=>({group:e.group,items:V(n).accessibilityFeatures.filter(t=>e.ids.includes(t.id))})).filter(e=>e.items.length>0));var a=zs(),o=F(a),s=e=>{var t=js(),n=I(t,!0);R(e=>G(n,e),[()=>X.t(`gameSheet.accessibility.empty`)]),W(e,t)},c=e=>{var n=Rs(),a=F(n);q(a,21,()=>V(i),e=>e.group,(e,t)=>{var n=Ps(),r=F(n),i=I(r,!0),a=L(r,2);q(a,21,()=>V(t).items,e=>e.id,(e,t)=>{var n=Ns(),r=F(n),i=I(r,!0),a=L(r,2),o=e=>{var n=Ms(),r=I(n,!0);R(e=>G(r,e),[()=>X.t(`gameSheet.common.addedByMod`,{name:V(t).addedBy.sourceName})]),W(e,n)};K(a,e=>{V(t).addedBy&&e(o)}),A(n),R(e=>{Y(n,`data-testid`,`a11y-${V(t).id}`),G(i,e)},[()=>X.t(`gameSheet.accessibility.items.${V(t).id}`)]),W(e,n)}),A(a),A(n),R(e=>G(i,e),[()=>X.t(`gameSheet.accessibility.groups.${V(t).group}`)]),W(e,n)}),A(a);var o=L(a,2),s=e=>{var n=Ls(),i=F(n),a=e=>{var n=Fs(),r=F(n);{let e=j(()=>X.t(`gameSheet.accessibility.moreInfoQr`));Ds(r,{get value(){return t.title.accessibility.info_url},size:136,get label(){return V(e)}})}var i=L(r,2),a=F(i),o=I(a,!0),s=I(L(a,2),!0);A(i),A(n),R(e=>{G(o,e),G(s,t.title.accessibility.info_url)},[()=>X.t(`gameSheet.accessibility.moreInfoQr`)]),W(e,n)};K(i,e=>{t.title.accessibility?.info_url&&e(a)});var o=L(i,2),s=e=>{var t=Is(),n=F(t),i=I(n,!0),a=I(L(n,2),!0);A(t),R(e=>{G(i,e),G(a,V(r))},[()=>X.t(`gameSheet.accessibility.notesHeading`)]),W(e,t)};K(o,e=>{V(r)&&e(s)}),A(n),W(e,n)};K(o,e=>{(t.title.accessibility?.info_url||V(r))&&e(s)}),A(n),W(e,n)};K(o,e=>{V(i).length===0&&!t.title.accessibility?.info_url&&!V(r)?e(s):e(c,-1)}),A(a),W(e,a),Ze()}var Vs=U(`<p class="empty-msg svelte-1qnmutm"> </p>`),Hs=U(`<span class="gvm-pill gvm-pill-accent"> </span>`),Us=U(`<span class="gvm-pill"> </span>`),Ws=U(`<span class="gvm-pill gvm-pill-success"> </span>`),Gs=U(`<div class="cap-meta svelte-1qnmutm"><!> <!></div>`),Ks=U(`<li class="cap-card svelte-1qnmutm"><div class="cap-head svelte-1qnmutm"><span class="cap-title svelte-1qnmutm"> </span> <!></div> <!></li>`),qs=U(`<section class="cap-group svelte-1qnmutm"><h3 class="svelte-1qnmutm"> </h3> <ul class="cap-list svelte-1qnmutm"></ul></section>`),Js=U(`<div class="groups-grid svelte-1qnmutm"></div>`),Ys=U(`<div class="caps-root" data-testid="sheet-tab-capabilities"><!></div>`);function Xs(e,t){Xe(t,!0);let n=j(()=>As(t.title)),r=j(()=>{let e=new Set,t=Os.map(t=>{for(let n of t.ids)e.add(n);let r=V(n).capabilities.filter(e=>t.ids.includes(e.id));return{group:t.group,entries:r}}).filter(e=>e.entries.length>0),r=V(n).capabilities.filter(t=>!e.has(t.id));if(r.length>0){let e=t.find(e=>e.group===`input`);e?e.entries=[...e.entries,...r]:t.push({group:`input`,entries:r})}return t});function i(e){if(e.min_players===void 0&&e.max_players===void 0)return null;let t=e.min_players??e.max_players??1,n=e.max_players??t;return t===n?X.t(`gameSheet.capabilities.playersSingle`,{count:t}):X.t(`gameSheet.capabilities.playersRange`,{min:t,max:n})}function a(e){let t=`gameSheet.capabilities.items.${e.id}`,n=X.t(t);return n===t?e.label?X.resolveLocalized(e.label,e.id):e.id:n}var o=Ys(),s=F(o),c=e=>{var t=Vs(),n=I(t,!0);R(e=>G(n,e),[()=>X.t(`gameSheet.capabilities.empty`)]),W(e,t)},l=e=>{var t=Js();q(t,21,()=>V(r),e=>e.group,(e,t)=>{var n=qs(),r=F(n),o=I(r,!0),s=L(r,2);q(s,21,()=>V(t).entries,e=>e.id,(e,t)=>{let n=j(()=>i(V(t)));var r=Ks(),o=F(r),s=F(o),c=I(s,!0),l=L(s,2),u=e=>{var t=Hs(),r=I(t,!0);R(()=>G(r,V(n))),W(e,t)};K(l,e=>{V(n)&&e(u)}),A(o);var d=L(o,2),f=e=>{var n=Gs(),r=F(n),i=e=>{var n=Us(),r=I(n,!0);R(e=>G(r,e),[()=>V(t).platforms.map(e=>X.t(`platforms.${e}`)).join(`, `)]),W(e,n)};K(r,e=>{V(t).platforms?.length&&e(i)});var a=L(r,2),o=e=>{var n=Ws(),r=I(n,!0);R(e=>G(r,e),[()=>V(t).addedBy.sourceType===`mod_pack`?X.t(`gameSheet.common.addedByMod`,{name:V(t).addedBy.sourceName}):X.t(`gameSheet.common.addedBySupplement`,{name:V(t).addedBy.sourceName})]),W(e,n)};K(a,e=>{V(t).addedBy&&e(o)}),A(n),W(e,n)};K(d,e=>{(V(t).platforms?.length||V(t).addedBy)&&e(f)}),A(r),R(e=>{Y(r,`data-testid`,`cap-${V(t).id}`),G(c,e)},[()=>a(V(t))]),W(e,r)}),A(s),A(n),R(e=>G(o,e),[()=>X.t(`gameSheet.capabilities.groups.${V(t).group}`)]),W(e,n)}),A(t),W(e,t)};K(s,e=>{V(r).length===0?e(c):e(l,-1)}),A(o),W(e,o),Ze()}function Zs(e,t=1){if(!Number.isFinite(e)||e<=0)return new Intl.NumberFormat(X.effectiveLocale).format(0)+` B`;let n=[`B`,`KiB`,`MiB`,`GiB`,`TiB`],r=Math.min(Math.floor(Math.log(e)/Math.log(1024)),n.length-1),i=e/1024**r;return`${new Intl.NumberFormat(X.effectiveLocale,{maximumFractionDigits:r===0?0:t,minimumFractionDigits:r>=3?t:0}).format(i)} ${n[r]}`}function Qs(e){return new Intl.NumberFormat(X.effectiveLocale,{style:`percent`,maximumFractionDigits:0}).format(Math.max(0,Math.min(1,e)))}function $s(e){if(!e)return X.t(`common.unknown`);let t=new Date(e);return Number.isNaN(t.getTime())?e:new Intl.DateTimeFormat(X.effectiveLocale,{year:`numeric`,month:`short`,day:`numeric`}).format(t)}function ec(e){if(!e)return X.t(`home.neverPlayed`);let t=new Date(e);return Number.isNaN(t.getTime())?e:new Intl.DateTimeFormat(X.effectiveLocale,{year:`numeric`,month:`short`,day:`numeric`,hour:`2-digit`,minute:`2-digit`}).format(t)}function tc(e){if(e<=0)return X.t(`home.neverPlayed`);let t=Math.max(1,Math.round(e/60)),n=Math.floor(t/60),r=t%60;return n>0?X.t(`home.hoursShort`,{hours:n,minutes:r}):X.t(`home.minutesShort`,{minutes:r})}function nc(e){try{return new Intl.DisplayNames([X.effectiveLocale],{type:`language`}).of(e)??e}catch{return e}}function rc(e,t){let n=e.toLowerCase().replace(/_/g,`-`),r=t.toLowerCase();return n===r||n.split(`-`)[0]===r.split(`-`)[0]}function ic(e,t){if(!e?.length)return;let n={"es-ES":`pegi`,"fr-FR":`pegi`,"de-DE":`pegi`,"it-IT":`pegi`,en:`esrb`,"pt-BR":`esrb`,"ja-JP":`cero`,"zh-Hans":`cero`,ar:`pegi`}[t];return e.find(e=>e.system===n)??e[0]}var ac=U(`<p class="lead-summary svelte-1ph31lo"> </p>`),oc=U(`<p> </p>`),sc=U(`<div class="prose-block svelte-1ph31lo"></div>`),cc=U(`<p class="muted-empty svelte-1ph31lo"> </p>`),lc=U(`<span class="gvm-pill gvm-pill-warning" data-testid="optical-lock-notice"> </span>`),uc=U(`<img class="svelte-1ph31lo"/>`),dc=U(`<div class="thumb-fallback svelte-1ph31lo"> </div>`),fc=U(`<button type="button" class="media-thumb svelte-1ph31lo"><!> <span class="thumb-badge gvm-pill gvm-pill-accent svelte-1ph31lo"><!></span> <span class="thumb-caption svelte-1ph31lo"> </span></button>`),pc=U(`<span class="thumb-badge gvm-pill gvm-pill-warning svelte-1ph31lo"> </span>`),mc=U(`<button type="button" class="media-thumb svelte-1ph31lo"><img/> <!> <span class="thumb-caption svelte-1ph31lo"> </span></button>`),hc=U(`<section class="gallery-section svelte-1ph31lo"><div class="section-head svelte-1ph31lo"><h3 class="svelte-1ph31lo"> </h3> <!></div> <div class="media-strip gvm-scroll svelte-1ph31lo"><!> <!></div></section>`),gc=U(`<span class="gvm-pill"> </span>`),_c=U(`<div class="descriptor-list svelte-1ph31lo"></div>`),vc=U(`<div class="rating-row svelte-1ph31lo"><div class="rating-badge svelte-1ph31lo"><span class="rating-sys svelte-1ph31lo"> </span> <span class="rating-val svelte-1ph31lo"> </span></div> <!></div>`),yc=U(`<div><dt class="svelte-1ph31lo"> </dt> <dd class="svelte-1ph31lo"> </dd></div>`),bc=U(`<div class="details-layout svelte-1ph31lo" data-testid="sheet-tab-details"><div class="details-main svelte-1ph31lo"><div class="derived-pills svelte-1ph31lo"><span class="gvm-pill gvm-pill-accent"> </span> <span class="gvm-pill"> </span> <span class="gvm-pill"> </span> <span class="gvm-pill"> </span></div> <!> <!> <!></div> <aside class="details-aside svelte-1ph31lo"><div class="rating-card" data-testid="age-rating-card"><span class="aside-label svelte-1ph31lo"> </span> <!></div> <dl class="fact-list svelte-1ph31lo"><div><dt class="svelte-1ph31lo"> </dt> <dd class="svelte-1ph31lo"> </dd></div> <!> <!> <!> <!></dl></aside></div>`);function xc(e,t){Xe(t,!0);let n=j(()=>ic(t.title.details?.age_ratings,X.effectiveLocale)),r=j(()=>X.resolveLocalizedParagraphs(t.title.details?.description)),i=j(()=>X.resolveLocalized(t.title.details?.summary)),a=j(()=>$.isOpticalLockedForTitle(t.title)),o=j(()=>t.title.media?.trailers??[]),s=j(()=>t.title.media?.screenshots??[]);var c=bc(),l=F(c),u=F(l),d=F(u),f=I(d),p=L(d,2),m=I(p),h=L(p,2),g=I(h,!0),_=I(L(h,2),!0);A(u);var v=L(u,2),y=e=>{var t=ac(),n=I(t,!0);R(()=>G(n,V(i))),W(e,t)};K(v,e=>{V(i)&&e(y)});var b=L(v,2),x=e=>{var t=sc();q(t,21,()=>V(r),ma,(e,t)=>{var n=oc(),r=I(n,!0);R(()=>G(r,V(t))),W(e,n)}),A(t),W(e,t)},S=e=>{var t=cc(),n=I(t,!0);R(e=>G(n,e),[()=>X.t(`gameSheet.common.noDescription`)]),W(e,t)};K(b,e=>{V(r).length>0?e(x):e(S,-1)});var C=L(b,2),w=e=>{var n=hc(),r=F(n),i=F(r),c=I(i,!0),l=L(i,2),u=e=>{var t=lc(),n=I(t,!0);R(e=>G(n,e),[()=>X.t(`gameSheet.common.opticalLockNotice`)]),W(e,t)},d=j(()=>V(a)&&V(o).some(e=>e.from_optical));K(l,e=>{V(d)&&e(u)}),A(r);var f=L(r,2),p=F(f);q(p,19,()=>V(o),e=>e.id,(e,n,r)=>{let i=j(()=>V(a)&&!!V(n).from_optical);var o=fc(),s=F(o),c=e=>{var t=uc();R(e=>{Y(t,`src`,V(n).poster_rel_path),Y(t,`alt`,e)},[()=>X.resolveLocalized(V(n).title)]),W(e,t)},l=e=>{var t=dc(),n=I(t,!0);R(e=>G(n,e),[()=>X.t(`gameSheet.common.playTrailer`)]),W(e,t)};K(s,e=>{V(n).poster_rel_path?e(c):e(l,-1)});var u=L(s,2),d=F(u),f=e=>{var t=Xi();R(e=>G(t,e),[()=>X.t(`gameSheet.common.trailerFallback`)]),W(e,t)},p=e=>{var t=Xi();R(e=>G(t,e),[()=>X.t(`gameSheet.common.trailerFallback`)]),W(e,t)},m=e=>{var t=Xi();R(e=>G(t,e),[()=>X.t(`gameSheet.common.playTrailer`)]),W(e,t)};K(d,e=>{V(i)?e(f):V(n).codec_supported===!1?e(p,1):e(m,-1)}),A(u);var h=I(L(u,2),!0);A(o),R(e=>{Y(o,`data-testid`,`gallery-trailer-${V(n).id}`),G(h,e)},[()=>X.resolveLocalized(V(n).title,t.title.title)]),H(`click`,o,()=>$.openMediaViewer(t.title,V(r))),W(e,o)}),q(L(p,2),19,()=>V(s),e=>e.id,(e,n,r)=>{var i=mc(),a=F(i);let s;var c=L(a,2),l=e=>{var t=pc(),n=I(t,!0);R(e=>G(n,e),[()=>X.t(`gameSheet.common.spoilerWarning`)]),W(e,t)};K(c,e=>{V(n).spoiler&&e(l)});var u=I(L(c,2),!0);A(i),R((e,t,r)=>{Y(i,`data-testid`,`gallery-shot-${V(n).id}`),Y(a,`src`,V(n).thumb_rel_path??V(n).rel_path),Y(a,`alt`,e),s=J(a,1,`svelte-1ph31lo`,null,s,{"is-spoiler":t}),G(u,r)},[()=>X.resolveLocalized(V(n).caption,t.title.title),()=>!!V(n).spoiler,()=>X.resolveLocalized(V(n).caption,t.title.title)]),H(`click`,i,()=>$.openMediaViewer(t.title,V(o).length+V(r))),W(e,i)}),A(f),A(n),R((e,t)=>{Y(n,`aria-label`,e),G(c,t)},[()=>X.t(`gameSheet.common.mediaGallery`),()=>X.t(`gameSheet.common.mediaGallery`)]),W(e,n)};K(C,e=>{(V(o).length>0||V(s).length>0)&&e(w)}),A(l);var T=L(l,2),E=F(T),ee=F(E),te=I(ee,!0),D=L(ee,2),ne=e=>{var t=vc(),r=F(t),i=F(r),a=I(i,!0),o=I(L(i,2),!0);A(r);var s=L(r,2),c=e=>{var t=_c();q(t,20,()=>V(n).descriptors,e=>e,(e,t)=>{var n=gc(),r=I(n,!0);R(e=>G(r,e),[()=>X.t(`gameSheet.ratings.descriptors.${t}`)]),W(e,n)}),A(t),W(e,t)};K(s,e=>{V(n).descriptors?.length&&e(c)}),A(t),R(e=>{Y(r,`data-system`,V(n).system),G(a,e),G(o,V(n).rating)},[()=>X.t(`gameSheet.ratings.${V(n).system}`)]),W(e,t)},re=e=>{var t=cc(),n=I(t,!0);R(e=>G(n,e),[()=>X.t(`gameSheet.common.noAgeRating`)]),W(e,t)};K(D,e=>{V(n)?e(ne):e(re,-1)}),A(E);var ie=L(E,2),ae=F(ie),oe=F(ae),se=I(oe,!0),ce=I(L(oe,2),!0);A(ae);var le=L(ae,2),ue=e=>{var n=yc(),r=F(n),i=I(r,!0),a=I(L(r,2),!0);A(n),R((e,t)=>{G(i,e),G(a,t)},[()=>X.t(`gameSheet.common.developers`),()=>t.title.details.developers.join(`, `)]),W(e,n)};K(le,e=>{t.title.details?.developers?.length&&e(ue)});var de=L(le,2),fe=e=>{var n=yc(),r=F(n),i=I(r,!0),a=I(L(r,2),!0);A(n),R((e,t)=>{G(i,e),G(a,t)},[()=>X.t(`gameSheet.common.publishers`),()=>t.title.details.publishers.join(`, `)]),W(e,n)};K(de,e=>{t.title.details?.publishers?.length&&e(fe)});var pe=L(de,2),me=e=>{var n=yc(),r=F(n),i=I(r,!0),a=I(L(r,2),!0);A(n),R(e=>{G(i,e),G(a,t.title.details.series)},[()=>X.t(`gameSheet.common.series`)]),W(e,n)};K(pe,e=>{t.title.details?.series&&e(me)});var he=L(pe,2),ge=e=>{var n=yc(),r=F(n),i=I(r,!0),a=I(L(r,2),!0);A(n),R((e,t)=>{G(i,e),G(a,t)},[()=>X.t(`gameSheet.common.genres`),()=>t.title.details.genres.join(` · `)]),W(e,n)};K(he,e=>{t.title.details?.genres?.length&&e(ge)}),A(ie),A(T),A(c),R((e,n,r,i,a,o,s,c)=>{G(f,`${e??``}:
        ${n??``}`),G(m,`${r??``}: ${i??``}`),G(g,a),G(_,t.title.entry_id),G(te,o),G(se,s),G(ce,c)},[()=>X.t(`gameSheet.common.availableOn`),()=>t.title.available_platforms.map(e=>X.t(`platforms.${e}`)).join(` · `),()=>X.t(`gameSheet.common.installSize`),()=>Zs(t.title.estimated_size_bytes),()=>t.title.disc_count>1?X.t(`gameSheet.common.discCount`,{count:t.title.disc_count}):X.t(`gameSheet.common.singleDisc`),()=>X.t(`gameSheet.common.ageRating`),()=>X.t(`gameSheet.common.releaseDate`),()=>$s(t.title.details?.release_date)]),W(e,c),Ze()}Ri([`click`]);var Sc=U(`<p class="empty-msg svelte-1puks7b"> </p>`),Cc=U(`<span class="gvm-pill gvm-pill-accent"> </span>`),wc=U(`<span class="gvm-pill gvm-pill-success"> </span>`),Tc=U(`<tr><td class="svelte-1puks7b"><div class="lang-name-cell svelte-1puks7b"><strong> </strong> <span class="locale-code svelte-1puks7b"> </span> <!></div></td><td class="svelte-1puks7b"><span> </span></td><td class="svelte-1puks7b"><span> </span></td><td class="svelte-1puks7b"><span> </span></td><td class="notes-cell svelte-1puks7b"><!></td></tr>`),Ec=U(`<div class="table-wrap svelte-1puks7b"><table class="lang-table svelte-1puks7b"><thead><tr><th class="svelte-1puks7b"> </th><th class="svelte-1puks7b"> </th><th class="svelte-1puks7b"> </th><th class="svelte-1puks7b"> </th><th class="svelte-1puks7b"> </th></tr></thead><tbody class="svelte-1puks7b"></tbody></table></div>`),Dc=U(`<div class="lang-root" data-testid="sheet-tab-languages"><!></div>`);function Oc(e,t){Xe(t,!0);let n=j(()=>As(t.title)),r=j(()=>{let e=X.effectiveLocale;return[...V(n).languages].sort((t,n)=>{let r=rc(t.locale,e);return r===rc(n.locale,e)?nc(t.locale).localeCompare(nc(n.locale),X.effectiveLocale):r?-1:1})});var i=Dc(),a=F(i),o=e=>{var t=Sc(),n=I(t,!0);R(e=>G(n,e),[()=>X.t(`gameSheet.languages.empty`)]),W(e,t)},s=e=>{var t=Ec(),n=F(t),i=F(n),a=F(i),o=F(a),s=I(o,!0),c=L(o),l=I(c,!0),u=L(c),d=I(u,!0),f=L(u),p=I(f,!0),m=I(L(f),!0);A(a),A(i);var h=L(i);q(h,21,()=>V(r),e=>e.locale,(e,t)=>{let n=j(()=>rc(V(t).locale,X.effectiveLocale));var r=Tc();let i;var a=F(r),o=F(a),s=F(o),c=I(s,!0),l=L(s,2),u=I(l,!0),d=L(l,2),f=e=>{var t=Cc(),n=I(t,!0);R(e=>G(n,e),[()=>X.t(`gameSheet.languages.activeLocalePin`)]),W(e,t)};K(d,e=>{V(n)&&e(f)}),A(o),A(a);var p=L(a),m=F(p);let h;var g=I(m,!0);A(p);var _=L(p),v=F(_);let y;var b=I(v,!0);A(_);var x=L(_),S=F(x);let C;var w=I(S,!0);A(x);var T=L(x),E=F(T),ee=e=>{var n=wc(),r=I(n,!0);R(e=>G(r,e),[()=>X.t(`gameSheet.common.addedByMod`,{name:V(t).addedBy.sourceName})]),W(e,n)},te=e=>{var n=Xi();R(e=>G(n,e),[()=>X.resolveLocalized(V(t).notes)]),W(e,n)},D=e=>{W(e,Xi(`—`))};K(E,e=>{V(t).addedBy?e(ee):V(t).notes?e(te,1):e(D,-1)}),A(T),A(r),R((e,a,o,s)=>{Y(r,`data-testid`,`lang-row-${V(t).locale}`),i=J(r,1,`svelte-1puks7b`,null,i,{"is-active-locale":V(n)}),G(c,e),G(u,V(t).locale),h=J(m,1,`support-mark svelte-1puks7b`,null,h,{"is-yes":V(t).interface}),Y(m,`aria-label`,a),G(g,V(t).interface?`✓`:`—`),y=J(v,1,`support-mark svelte-1puks7b`,null,y,{"is-yes":V(t).audio}),Y(v,`aria-label`,o),G(b,V(t).audio?`✓`:`—`),C=J(S,1,`support-mark svelte-1puks7b`,null,C,{"is-yes":V(t).subtitles}),Y(S,`aria-label`,s),G(w,V(t).subtitles?`✓`:`—`)},[()=>nc(V(t).locale),()=>V(t).interface?X.t(`gameSheet.languages.supported`):X.t(`gameSheet.languages.notSupported`),()=>V(t).audio?X.t(`gameSheet.languages.supported`):X.t(`gameSheet.languages.notSupported`),()=>V(t).subtitles?X.t(`gameSheet.languages.supported`):X.t(`gameSheet.languages.notSupported`)]),W(e,r)}),A(h),A(n),A(t),R((e,t,n,r,i)=>{G(s,e),G(l,t),G(d,n),G(p,r),G(m,i)},[()=>X.t(`gameSheet.languages.language`),()=>X.t(`gameSheet.languages.interface`),()=>X.t(`gameSheet.languages.audio`),()=>X.t(`gameSheet.languages.subtitles`),()=>X.t(`gameSheet.languages.notes`)]),W(e,t)};K(a,e=>{V(r).length===0?e(o):e(s,-1)}),A(i),W(e,i),Ze()}var kc=U(`<button type="button" class="gvm-btn gvm-btn-primary" data-testid="manage-install-btn"> </button>`),Ac=U(`<div class="highlight-box svelte-1aa2pln"><div><strong> </strong> <p class="muted svelte-1aa2pln"> </p></div> <button type="button" class="gvm-btn gvm-btn-primary" data-testid="apply-supplement-btn"> </button></div>`),jc=U(`<li class="list-item svelte-1aa2pln"><span> </span> <span class="gvm-pill gvm-pill-success"> </span></li>`),Mc=U(`<ul class="stack-list svelte-1aa2pln"></ul>`),Nc=U(`<p class="muted svelte-1aa2pln"> </p>`),Pc=U(`<div class="panel-card svelte-1aa2pln"><div class="panel-row svelte-1aa2pln"><div><h3> </h3> <p class="muted svelte-1aa2pln"> </p></div> <!></div> <!> <div><h4> </h4> <!></div></div>`),Fc=U(`<li class="list-item svelte-1aa2pln"><div><strong> </strong> <span class="muted svelte-1aa2pln"> </span></div> <span class="gvm-pill gvm-pill-success"> </span></li>`),Ic=U(`<div class="panel-card svelte-1aa2pln"><!></div>`),Lc=U(`<span class="gvm-pill gvm-pill-success"> </span>`),Rc=U(`<button type="button" class="gvm-btn gvm-btn-primary" data-testid="open-modpack-btn"> </button>`),zc=U(`<button type="button" class="gvm-btn gvm-btn-danger" data-testid="restore-vanilla-btn"> </button>`),Bc=U(`<li class="list-item svelte-1aa2pln"><div><strong> </strong> <span class="muted svelte-1aa2pln"> </span></div> <div class="btn-group svelte-1aa2pln"><span> </span> <button type="button" class="gvm-btn small-btn svelte-1aa2pln"> </button> <button type="button" class="gvm-btn small-btn svelte-1aa2pln"> </button></div></li>`),Vc=U(`<div class="panel-card svelte-1aa2pln"><div class="panel-row svelte-1aa2pln"><div><p class="muted svelte-1aa2pln"> </p> <!></div> <div class="btn-group svelte-1aa2pln"><!> <!></div></div> <!></div>`),Hc=U(`<li class="list-item svelte-1aa2pln"><strong> </strong> <span class="gvm-pill"> </span></li>`),Uc=U(`<p class="warning-note svelte-1aa2pln" data-testid="snapshot-500mb-warning"> </p>`),Wc=U(`<span class="gvm-pill gvm-pill-accent"> </span>`),Gc=U(`<li class="list-item svelte-1aa2pln"><div><strong> </strong> <span class="muted svelte-1aa2pln"> </span> <!></div> <div class="btn-group svelte-1aa2pln"><!> <button type="button" class="gvm-btn small-btn svelte-1aa2pln"> </button></div></li>`),Kc=U(`<div class="panel-card svelte-1aa2pln"><div class="panel-row svelte-1aa2pln"><button type="button" class="gvm-btn gvm-btn-primary"> </button> <button type="button" class="gvm-btn" data-testid="toggle-autosync-exclusion"> </button></div> <!></div>`),qc=U(`<div class="manage-root svelte-1aa2pln" data-testid="sheet-tab-manage"><div class="subtab-bar svelte-1aa2pln"><button type="button"> </button> <button type="button"> </button> <button type="button" data-testid="manage-mods-subtab"> </button> <button type="button"> </button> <button type="button" data-testid="manage-saves-subtab"> </button></div> <!></div>`);function Jc(e,t){Xe(t,!0);let n=N(`base`),r=j(()=>$.snapshot.libraries.find(e=>e.id===t.title.installed_library_id)??$.snapshot.libraries.find(e=>e.is_default)??$.snapshot.libraries[0]);var i=qc(),a=F(i),o=F(a);let s;var c=I(o,!0),l=L(o,2);let u;var d=I(l,!0),f=L(l,2);let p;var m=I(f,!0),h=L(f,2);let g;var _=I(h,!0),v=L(h,2);let y;var b=I(v,!0);A(a);var x=L(a,2),S=e=>{var n=Pc(),i=F(n),a=F(i),o=F(a),s=I(o,!0),c=I(L(o,2),!0);A(a);var l=L(a,2),u=e=>{var n=kc(),i=I(n,!0);R(e=>G(i,e),[()=>X.t(`home.installNow`)]),H(`click`,n,()=>void Q.startInstall(t.title.entry_id,V(r).id)),W(e,n)};K(l,e=>{t.title.status!==`installed`&&e(u)}),A(i);var d=L(i,2),f=e=>{var n=Ac(),i=F(n),a=F(i),o=I(a,!0),s=I(L(a,2),!0);A(i);var c=L(i,2),l=I(c,!0);A(n),R((e,t,n)=>{G(o,e),G(s,t),G(l,n)},[()=>X.t(`gameSheet.manage.pendingSupplement`,{target:t.title.pending_supplement.target_version,label:t.title.pending_supplement.volume_label}),()=>X.t(`gameSheet.manage.bfsChain`,{chain:t.title.pending_supplement.bfs_chain.join(` → `)}),()=>t.title.status===`archived`?X.t(`ingest.preloadPatch`):X.t(`ingest.applyUpdateNow`)]),H(`click`,c,()=>void Q.startSupplement(t.title.entry_id,V(r).id)),W(e,n)};K(d,e=>{t.title.pending_supplement&&e(f)});var p=L(d,2),m=F(p),h=I(m,!0),g=L(m,2),_=e=>{var n=Mc();q(n,21,()=>t.title.applied_supplements,e=>e.entry_id,(e,t)=>{var n=jc(),r=F(n),i=I(r),a=I(L(r,2),!0);A(n),R(e=>{G(i,`${e??``} (${V(t).from_version??``} → ${V(t).to_version??``})`),G(a,V(t).volume_label)},[()=>X.resolveLocalized(V(t).title)]),W(e,n)}),A(n),W(e,n)},v=e=>{var t=Nc(),n=I(t,!0);R(e=>G(n,e),[()=>X.t(`gameSheet.manage.noSupplements`)]),W(e,t)};K(g,e=>{t.title.applied_supplements?.length?e(_):e(v,-1)}),A(p),A(n),R((e,n)=>{G(s,t.title.title),G(c,e),G(h,n)},[()=>X.t(`gameSheet.manage.versionInstalled`,{version:t.title.installed_version??`1.0.0`}),()=>X.t(`gameSheet.manage.appliedSupplements`)]),W(e,n)},C=e=>{var n=Ic(),r=F(n),i=e=>{var n=Mc();q(n,21,()=>t.title.dlcs,e=>e.id,(e,t)=>{var n=Fc(),r=F(n),i=F(r),a=I(i,!0),o=I(L(i,2));A(r);var s=I(L(r,2),!0);A(n),R((e,n,r)=>{G(a,e),G(o,`· v${V(t).version??``} · ${n??``}`),G(s,r)},[()=>X.resolveLocalized(V(t).title),()=>Zs(V(t).size_bytes),()=>X.t(`library.statusInstalled`)]),W(e,n)}),A(n),W(e,n)},a=e=>{var t=Nc(),n=I(t,!0);R(e=>G(n,e),[()=>X.t(`gameSheet.manage.noDlcs`)]),W(e,t)};K(r,e=>{t.title.dlcs?.length?e(i):e(a,-1)}),A(n),W(e,n)},w=e=>{var n=Vc(),i=F(n),a=F(i),o=F(a),s=I(o,!0),c=L(o,2),l=e=>{var t=Lc(),n=I(t,!0);R(e=>G(n,e),[()=>X.t(`gameSheet.manage.vanillaBackupReady`)]),W(e,t)};K(c,e=>{t.title.vanilla_backup_verified&&e(l)}),A(a);var u=L(a,2),d=F(u),f=e=>{var n=Rc(),r=I(n,!0);R(e=>G(r,e),[()=>X.t(`gameSheet.common.openModPacks`)]),H(`click`,n,()=>void $.openModPack(t.title.entry_id)),W(e,n)};K(d,e=>{t.title.entry_id===`gog-1274966284`&&e(f)});var p=L(d,2),m=e=>{var n=zc(),r=I(n,!0);R(e=>G(r,e),[()=>X.t(`gameSheet.manage.restoreVanilla`)]),H(`click`,n,()=>void Q.restoreVanillaGame(t.title.entry_id)),W(e,n)};K(p,e=>{t.title.installed_mods?.length&&e(m)}),A(u),A(i);var h=L(i,2),g=e=>{var n=Mc();q(n,21,()=>t.title.installed_mods,e=>e.mod_id,(e,n)=>{var r=Bc(),i=F(r),a=F(i),o=I(a,!0),s=I(L(a,2));A(i);var c=L(i,2),l=F(c);let u;var d=I(l,!0),f=L(l,2),p=I(f,!0),m=L(f,2),h=I(m,!0);A(c),A(r),R((e,t,i,a)=>{Y(r,`data-testid`,`installed-mod-${V(n).mod_id}`),G(o,e),G(s,`· v${V(n).version??``} · ${V(n).deploy_strategy??``}`),u=J(l,1,`gvm-pill`,null,u,{"gvm-pill-success":V(n).enabled}),G(d,t),G(p,i),G(h,a)},[()=>X.resolveLocalized(V(n).name),()=>V(n).enabled?X.t(`gameSheet.manage.modActive`):X.t(`gameSheet.manage.modDisabled`),()=>V(n).enabled?X.t(`gameSheet.manage.disableMod`):X.t(`gameSheet.manage.enableMod`),()=>X.t(`gameSheet.manage.uninstallMod`)]),H(`click`,f,()=>void Q.toggleModEnabled(t.title.entry_id,V(n).mod_id)),H(`click`,m,()=>void Q.uninstallMod(t.title.entry_id,V(n).mod_id)),W(e,r)}),A(n),W(e,n)},_=e=>{var t=Nc(),n=I(t,!0);R(e=>G(n,e),[()=>X.t(`gameSheet.manage.noModsInstalled`)]),W(e,t)};K(h,e=>{t.title.installed_mods?.length?e(g):e(_,-1)}),A(n),R(e=>G(s,e),[()=>X.t(`gameSheet.manage.modsStorePath`,{path:V(r).mod_store_path})]),W(e,n)},T=e=>{var n=Ic(),r=F(n),i=e=>{var n=Mc();q(n,21,()=>t.title.extras,e=>e.id,(e,t)=>{var n=Hc(),r=F(n),i=I(r,!0),a=I(L(r,2));A(n),R((e,n)=>{G(i,e),G(a,`${V(t).format??``} · ${n??``}`)},[()=>X.resolveLocalized(V(t).title),()=>Zs(V(t).size_bytes)]),W(e,n)}),A(n),W(e,n)},a=e=>{var t=Nc(),n=I(t,!0);R(e=>G(n,e),[()=>X.t(`gameSheet.manage.noExtras`)]),W(e,t)};K(r,e=>{t.title.extras?.length?e(i):e(a,-1)}),A(n),W(e,n)},E=e=>{var n=Kc(),r=F(n),i=F(r),a=I(i,!0),o=L(i,2),s=I(o,!0);A(r);var c=L(r,2),l=e=>{var n=Mc();q(n,21,()=>t.title.save_vault.snapshots,e=>e.snapshot_id,(e,n)=>{var r=Gc(),i=F(r),a=F(i),o=I(a,!0),s=L(a,2),c=I(s),l=L(s,2),u=e=>{var t=Uc(),r=I(t,!0);R(e=>G(r,e),[()=>X.t(`gameSheet.manage.snapshotWarning`,{size:Zs(V(n).size_bytes)})]),W(e,t)};K(l,e=>{V(n).exceeds_500mb&&e(u)}),A(i);var d=L(i,2),f=F(d),p=e=>{var t=Wc(),n=I(t,!0);R(e=>G(n,e),[()=>X.t(`gameSheet.manage.pinnedBadge`)]),W(e,t)};K(f,e=>{V(n).pinned&&e(p)});var m=L(f,2),h=I(m,!0);A(d),A(r),R((e,t,i,a)=>{Y(r,`data-testid`,`snapshot-${V(n).snapshot_id}`),G(o,e),G(c,`· ${V(n).device_id??``} · ${t??``} ·
                  ${i??``}: ${V(n).file_count??``}`),G(h,a)},[()=>ec(V(n).created_at),()=>Zs(V(n).size_bytes),()=>X.t(`saveConflict.fileCount`),()=>V(n).pinned?X.t(`gameSheet.manage.unpinSnapshot`):X.t(`gameSheet.manage.pinSnapshot`)]),H(`click`,m,()=>void Q.toggleSnapshotPin(t.title.entry_id,V(n).snapshot_id)),W(e,r)}),A(n),W(e,n)},u=e=>{var t=Nc(),n=I(t,!0);R(e=>G(n,e),[()=>X.t(`gameSheet.manage.noSnapshots`)]),W(e,t)};K(c,e=>{t.title.save_vault.snapshots.length>0?e(l):e(u,-1)}),A(n),R((e,t)=>{G(a,e),G(s,t)},[()=>X.t(`gameSheet.manage.createSnapshot`),()=>t.title.save_vault.auto_sync_excluded?X.t(`gameSheet.manage.includeAutoSync`):X.t(`gameSheet.manage.excludeAutoSync`)]),H(`click`,i,()=>void Q.createLocalSnapshot(t.title.entry_id)),H(`click`,o,()=>void Q.toggleAutoSyncExclusion(t.title.entry_id)),W(e,n)};K(x,e=>{V(n)===`base`?e(S):V(n)===`dlcs`?e(C,1):V(n)===`mods`?e(w,2):V(n)===`extras`?e(T,3):e(E,-1)}),A(i),R((e,t,r,i,a)=>{s=J(o,1,`gvm-btn subtab-btn svelte-1aa2pln`,null,s,{"is-focused":V(n)===`base`}),G(c,e),u=J(l,1,`gvm-btn subtab-btn svelte-1aa2pln`,null,u,{"is-focused":V(n)===`dlcs`}),G(d,t),p=J(f,1,`gvm-btn subtab-btn svelte-1aa2pln`,null,p,{"is-focused":V(n)===`mods`}),G(m,r),g=J(h,1,`gvm-btn subtab-btn svelte-1aa2pln`,null,g,{"is-focused":V(n)===`extras`}),G(_,i),y=J(v,1,`gvm-btn subtab-btn svelte-1aa2pln`,null,y,{"is-focused":V(n)===`saves`}),G(b,a)},[()=>X.t(`gameSheet.manage.baseAndUpdates`),()=>X.t(`gameSheet.manage.dlcs`),()=>X.t(`gameSheet.manage.mods`),()=>X.t(`gameSheet.manage.extras`),()=>X.t(`gameSheet.manage.saveHistory`)]),H(`click`,o,()=>P(n,`base`)),H(`click`,l,()=>P(n,`dlcs`)),H(`click`,f,()=>P(n,`mods`)),H(`click`,h,()=>P(n,`extras`)),H(`click`,v,()=>P(n,`saves`)),W(e,i),Ze()}Ri([`click`]);var Yc=U(`<img class="sheet-icon svelte-1490i4a"/>`),Xc=U(`<span class="gvm-pill gvm-pill-archive"> </span>`),Zc=U(`<option> </option>`),Qc=U(`<select class="profile-select svelte-1490i4a"></select>`),$c=U(`<button type="button" class="gvm-btn"> </button>`),el=U(`<button type="button" role="tab"> </button>`),tl=U(`<div class="sheet-backdrop svelte-1490i4a" data-testid="game-sheet-modal" role="dialog" aria-modal="true"><div class="sheet-panel svelte-1490i4a"><header class="sheet-header svelte-1490i4a"><div class="sheet-identity svelte-1490i4a"><!> <div><div class="sheet-pills svelte-1490i4a"><span class="gvm-pill gvm-pill-accent"> </span> <!></div> <h2 class="sheet-title svelte-1490i4a"> </h2></div></div> <div class="sheet-actions svelte-1490i4a"><button type="button" class="gvm-btn gvm-btn-primary" data-testid="sheet-primary-action"> </button> <!> <button type="button" class="gvm-btn"> </button> <button type="button" class="gvm-btn"> </button> <!> <button type="button" class="gvm-btn" data-testid="close-game-sheet"> </button></div></header> <div class="tab-bar svelte-1490i4a" role="tablist"></div> <div class="sheet-body gvm-scroll svelte-1490i4a"><!></div></div></div>`);function nl(e,t){Xe(t,!0);let n=[`details`,`capabilities`,`languages`,`accessibility`,`manage`],r=N(null);rr(()=>{if($.sheetEntryId)return queueMicrotask(()=>_s(V(r))),$.registerModalHandler(`game-sheet`,e=>{if(e===`Cancel`)return $.closeGameSheet(),!0;if(e===`PrevTab`||e===`NextTab`){let t=(n.indexOf($.sheetTab)+(e===`NextTab`?1:-1)+n.length)%n.length;return $.sheetTab=n[t],Z.playSfx(`focus`),!0}if(e===`Up`||e===`Down`)return vs(V(r),e===`Down`?1:-1);if(e===`Left`||e===`Right`){let t=is(e,X.isRtl),i=document.activeElement;if(i&&i.getAttribute(`role`)===`tab`){let e=n.indexOf($.sheetTab),r=Math.max(0,Math.min(n.length-1,e+t));return r!==e&&($.sheetTab=n[r],Z.playSfx(`focus`)),!0}return vs(V(r),t)}return e!==`Confirm`||bs(V(r))})});let i=j(()=>$.sheetTitle),a=j(()=>V(i)?$.snapshot.volumes.find(e=>e.volume_id===V(i).required_volume_id):void 0);var o=Zi(),s=gn(o),c=e=>{var t=tl(),o=F(t),s=F(o),c=F(s),l=F(c),u=e=>{var t=Yc();R(()=>{Y(t,`src`,V(i).media.icon),Y(t,`alt`,V(i).title)}),W(e,t)};K(l,e=>{V(i).media?.icon&&e(u)});var d=L(l,2),f=F(d),p=F(f),m=I(p,!0),h=L(p,2),g=e=>{var t=Xc(),n=I(t,!0);R(e=>G(n,e),[()=>X.t(`library.inArchiveBadge`)]),W(e,t)};K(h,e=>{V(i).status===`archived`&&e(g)}),A(f);var _=I(L(f,2),!0);A(d),A(c);var v=L(c,2),y=F(v),b=I(y,!0),x=L(y,2),S=e=>{var t=Qc();q(t,21,()=>V(i).launch_profiles,e=>e.id,(e,t)=>{var n=Zc(),r=I(n,!0),i={};R(e=>{G(r,e),i!==(i=V(t).id)&&(n.value=(n.__value=i)??``)},[()=>X.resolveLocalized(V(t).label)]),W(e,n)}),A(t);var n;Ua(t),R(e=>{Y(t,`aria-label`,e),n!==(n=V(i).active_profile_id??V(i).launch_profiles[0].id)&&(t.value=(t.__value=n)??``,Ha(t,n))},[()=>X.t(`gameSheet.common.launchProfile`)]),H(`change`,t,e=>void Q.setActiveLaunchProfile(V(i).entry_id,e.currentTarget.value)),W(e,t)};K(x,e=>{V(i).launch_profiles.length>1&&e(S)});var C=L(x,2),w=I(C,!0),T=L(C,2),E=I(T,!0),ee=L(T,2),te=e=>{var t=$c(),n=I(t,!0);R(e=>G(n,e),[()=>X.t(`gameSheet.common.ejectVolume`)]),H(`click`,t,()=>void Q.ejectVolume(V(a).volume_id)),W(e,t)};K(ee,e=>{V(a)&&e(te)});var D=L(ee,2),ne=I(D,!0);A(v),A(s);var re=L(s,2);q(re,20,()=>n,e=>e,(e,t)=>{var n=el();let r;var i=I(n,!0);R(e=>{r=J(n,1,`tab-btn svelte-1490i4a`,null,r,{"is-active":$.sheetTab===t}),Y(n,`aria-selected`,$.sheetTab===t),Y(n,`data-testid`,`sheet-tab-btn-${t}`),G(i,e)},[()=>X.t(`gameSheet.tabs.${t}`)]),H(`click`,n,()=>{$.sheetTab=t,Z.playSfx(`focus`)}),W(e,n)}),A(re);var ie=L(re,2),ae=F(ie),oe=e=>{xc(e,{get title(){return V(i)}})},se=e=>{Xs(e,{get title(){return V(i)}})},ce=e=>{Oc(e,{get title(){return V(i)}})},le=e=>{Bs(e,{get title(){return V(i)}})},ue=e=>{Jc(e,{get title(){return V(i)}})};K(ae,e=>{$.sheetTab===`details`?e(oe):$.sheetTab===`capabilities`?e(se,1):$.sheetTab===`languages`?e(ce,2):$.sheetTab===`accessibility`?e(le,3):e(ue,-1)}),A(ie),A(o),A(t),so(t,e=>P(r,e),()=>V(r)),R((e,n,r,a,o)=>{Y(t,`aria-label`,V(i).title),G(m,e),G(_,V(i).title),G(b,n),G(w,r),G(E,a),G(ne,o)},[()=>X.t(`platforms.${V(i).platform}`),()=>V(i).status===`installed`?X.t(`home.playNow`):V(i).status===`mounted`?X.t(`home.installNow`):X.t(`home.viewArchive`),()=>V(i).pinned?X.t(`gameSheet.common.unpinFavorite`):X.t(`gameSheet.common.pinFavorite`),()=>X.t(`gameSheet.common.verifyIntegrity`),()=>X.t(`common.close`)]),H(`click`,y,()=>void $.triggerPrimaryAction(V(i))),H(`click`,C,()=>void Q.togglePin(V(i).entry_id)),H(`click`,T,()=>void Q.verifyVolumeIntegrity(V(i).entry_id)),H(`click`,D,()=>$.closeGameSheet()),W(e,t)};K(s,e=>{V(i)&&e(c)}),W(e,o),Ze()}Ri([`click`,`change`]);function rl(e,t){return e===`optical_bd_sl`||e===`optical_bd_dl`||e===`optical_bd_xl`?`bluray`:e===`optical_dvd_sl`||e===`optical_dvd_dl`?`dvd`:e===`optical_cd`?`cd`:t===`optical`?`bluray`:`storage`}var il=Yi(`<svg viewBox="0 0 24 24"><defs><linearGradient x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#7dd3fc"></stop><stop offset="50%" stop-color="#2563eb"></stop><stop offset="100%" stop-color="#1d4ed8"></stop></linearGradient></defs><circle cx="12" cy="12" r="9.5" stroke="#bae6fd" stroke-width="1.2"></circle><path d="M12 2.5A9.5 9.5 0 0 1 21.5 12h-5.8A3.7 3.7 0 0 0 12 8.3V2.5Z" fill="#ffffff" fill-opacity="0.24"></path><circle cx="12" cy="12" r="3" fill="#060a14" stroke="#bae6fd" stroke-width="1"></circle></svg>`),al=Yi(`<svg viewBox="0 0 24 24"><defs><linearGradient x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fef08a"></stop><stop offset="50%" stop-color="#eab308"></stop><stop offset="100%" stop-color="#a16207"></stop></linearGradient></defs><circle cx="12" cy="12" r="9.5" stroke="#fde68a" stroke-width="1.2"></circle><path d="M12 2.5A9.5 9.5 0 0 1 21.5 12h-5.8A3.7 3.7 0 0 0 12 8.3V2.5Z" fill="#ffffff" fill-opacity="0.26"></path><circle cx="12" cy="12" r="3" fill="#060a14" stroke="#fde68a" stroke-width="1"></circle></svg>`),ol=Yi(`<svg viewBox="0 0 24 24"><defs><linearGradient x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f8fafc"></stop><stop offset="50%" stop-color="#cbd5e1"></stop><stop offset="100%" stop-color="#64748b"></stop></linearGradient></defs><circle cx="12" cy="12" r="9.5" stroke="#e2e8f0" stroke-width="1.2"></circle><path d="M12 2.5A9.5 9.5 0 0 1 21.5 12h-5.8A3.7 3.7 0 0 0 12 8.3V2.5Z" fill="#ffffff" fill-opacity="0.32"></path><circle cx="12" cy="12" r="3" fill="#060a14" stroke="#e2e8f0" stroke-width="1"></circle></svg>`),sl=Yi(`<svg viewBox="0 0 24 24"><defs><linearGradient x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f1f5f9"></stop><stop offset="50%" stop-color="#94a3b8"></stop><stop offset="100%" stop-color="#475569"></stop></linearGradient></defs><path d="M5.2 4.4h13.6a1.8 1.8 0 0 1 1.7 1.3l1.7 6.8H1.8l1.7-6.8a1.8 1.8 0 0 1 1.7-1.3Z" stroke="#e2e8f0" stroke-width="1.15" stroke-linejoin="round"></path><path d="M12 4.4h6.8a1.8 1.8 0 0 1 1.7 1.3l1.7 6.8H12V4.4Z" fill="#ffffff" fill-opacity="0.26"></path><rect x="1.8" y="12.5" width="20.4" height="7" rx="2.2" fill="#091020" stroke="#cbd5e1" stroke-width="1.15"></rect><line x1="5.2" y1="16" x2="13.2" y2="16" stroke="#94a3b8" stroke-width="1.4" stroke-linecap="round"></line><circle cx="18.2" cy="16" r="1.5" fill="#38bdf8"></circle></svg>`);function cl(e,t){let n=Qi(),r=uo(t,`label`,3,``),i=uo(t,`class`,3,``);var a=Zi(),o=gn(a),s=e=>{var t=il(),a=F(t),o=I(a),s=L(a);xe(2),A(t),R(()=>{J(t,0,`gvm-media-icon disc-svg ${i()}`,`svelte-14rkfqf`),Y(t,`aria-label`,r()||void 0),Y(t,`aria-hidden`,r()?void 0:`true`),Y(o,`id`,`${n}-bd`),Y(s,`fill`,`url(#${n}-bd)`)}),W(e,t)},c=e=>{var t=al(),a=F(t),o=I(a),s=L(a);xe(2),A(t),R(()=>{J(t,0,`gvm-media-icon disc-svg ${i()}`,`svelte-14rkfqf`),Y(t,`aria-label`,r()||void 0),Y(t,`aria-hidden`,r()?void 0:`true`),Y(o,`id`,`${n}-dvd`),Y(s,`fill`,`url(#${n}-dvd)`)}),W(e,t)},l=e=>{var t=ol(),a=F(t),o=I(a),s=L(a);xe(2),A(t),R(()=>{J(t,0,`gvm-media-icon disc-svg ${i()}`,`svelte-14rkfqf`),Y(t,`aria-label`,r()||void 0),Y(t,`aria-hidden`,r()?void 0:`true`),Y(o,`id`,`${n}-cd`),Y(s,`fill`,`url(#${n}-cd)`)}),W(e,t)},u=e=>{var t=sl(),a=F(t),o=I(a),s=L(a);xe(4),A(t),R(()=>{J(t,0,`gvm-media-icon ico-svg ${i()}`,`svelte-14rkfqf`),Y(t,`aria-label`,r()||void 0),Y(t,`aria-hidden`,r()?void 0:`true`),Y(o,`id`,`${n}-hdd-top`),Y(s,`fill`,`url(#${n}-hdd-top)`)}),W(e,t)};K(o,e=>{t.kind===`bluray`?e(s):t.kind===`dvd`?e(c,1):t.kind===`cd`?e(l,2):e(u,-1)}),W(e,a)}var ll=U(`<img class="hero-logo svelte-oxdkf2"/>`),ul=U(`<h1 class="hero-heading svelte-oxdkf2"> </h1>`),dl=U(`<div class="vol-badge-solid-tag svelte-oxdkf2"><!> <span> </span></div>`),fl=U(`<span class="tv-chip svelte-oxdkf2"> </span>`),pl=U(`<span class="tv-chip chip-warn svelte-oxdkf2"> </span>`),ml=U(`<button type="button" class="tv-chip chip-live svelte-oxdkf2"> </button>`),hl=U(`<p class="hero-summary svelte-oxdkf2"> </p>`),gl=U(`<button type="button"><img alt="" class="svelte-oxdkf2"/></button>`),_l=U(`<div class="captures-shell svelte-oxdkf2"><div><div class="captures-track svelte-oxdkf2"></div></div></div>`),vl=U(`<button type="button" class="tv-btn tv-btn-glass svelte-oxdkf2"><!> <span> </span></button>`),yl=U(`<!> <div class="master-card svelte-oxdkf2"><!> <div class="meta-row svelte-oxdkf2"><span class="tv-chip svelte-oxdkf2"> </span> <!> <span class="tv-chip svelte-oxdkf2"> </span> <!> <!> <!> <!></div> <!> <!> <div class="btn-row svelte-oxdkf2"><button type="button" class="tv-btn tv-btn-primary svelte-oxdkf2" data-testid="home-primary-action"><!> <span> </span></button> <button type="button" class="tv-btn tv-btn-glass svelte-oxdkf2" data-testid="open-game-sheet-btn"><!> <span> </span></button> <!></div></div>`,1),bl=U(`<img class="comp-mini-logo svelte-oxdkf2"/>`),xl=U(`<span class="comp-mini-title svelte-oxdkf2"> </span>`),Sl=U(`<span class="comp-logo-more svelte-oxdkf2"> </span>`),Cl=U(`<div class="comp-logo-mosaic svelte-oxdkf2"><!> <!></div> <div class="master-card svelte-oxdkf2"><div class="vol-badge-solid-tag svelte-oxdkf2"><!> <span> </span></div> <div class="meta-row svelte-oxdkf2"><span class="tv-chip svelte-oxdkf2"> </span> <span class="tv-chip svelte-oxdkf2"> </span> <span class="tv-chip svelte-oxdkf2"> </span></div> <p class="hero-summary svelte-oxdkf2"> </p> <!> <div class="btn-row svelte-oxdkf2"><button type="button" class="tv-btn tv-btn-primary svelte-oxdkf2" data-testid="open-compilation-library-btn"><!> <span> </span></button> <button type="button" class="tv-btn tv-btn-glass svelte-oxdkf2"><!> <span> </span></button></div></div>`,1),wl=U(`<button type="button" class="tv-btn tv-btn-glass svelte-oxdkf2" data-testid="home-scan-volumes-btn"><span> </span></button>`),Tl=U(`<h1 class="hero-heading svelte-oxdkf2"> </h1> <div class="master-card svelte-oxdkf2"><div class="meta-row svelte-oxdkf2"><span class="tv-chip svelte-oxdkf2"> </span> <span class="tv-chip svelte-oxdkf2"> </span></div> <p class="hero-summary svelte-oxdkf2"> </p> <div class="btn-row svelte-oxdkf2"><button type="button" class="tv-btn tv-btn-primary svelte-oxdkf2"><!> <span> </span></button> <!></div></div>`,1),El=U(`<div class="lib-card-face svelte-oxdkf2"><svg viewBox="0 0 24 24" class="lib-grid-glyph svelte-oxdkf2" aria-hidden="true"><path fill="currentColor" d="M4 4h7v7H4V4Zm9 0h7v7h-7V4ZM4 13h7v7H4v-7Zm9 0h7v7h-7v-7Z"></path></svg> <strong class="svelte-oxdkf2"> </strong> <small class="svelte-oxdkf2"> </small></div>`),Dl=U(`<img class="svelte-oxdkf2"/>`),Ol=U(`<div class="comp-fallback svelte-oxdkf2"> </div>`),kl=U(`<div class="comp-more-cell svelte-oxdkf2"><strong class="svelte-oxdkf2"> </strong> <span class="svelte-oxdkf2"> </span></div>`),Al=U(`<div class="comp-mosaic-4 svelte-oxdkf2"><!> <!></div> <span class="fan-media-badge svelte-oxdkf2"><!></span>`,1),jl=U(`<img class="card-cover svelte-oxdkf2"/>`),Ml=U(`<div class="card-fallback svelte-oxdkf2"><span> </span></div>`),Nl=U(`<span class="fan-media-badge svelte-oxdkf2"><!></span>`),Pl=U(`<!> <!>`,1),Fl=U(`<button type="button" role="option"><!></button>`),Il=U(`<button type="button"></button>`),Ll=U(`<section class="home-shell svelte-oxdkf2" data-testid="home-view"><div class="home-stage svelte-oxdkf2"><div class="left-stack svelte-oxdkf2"><!></div> <div class="fan-stage-wrap svelte-oxdkf2" data-testid="home-rail-section"><div class="fan-stage svelte-oxdkf2" data-testid="home-tile-rail" role="listbox"></div></div> <nav class="wave-bottom-nav svelte-oxdkf2"><div class="wave-rail svelte-oxdkf2"></div></nav></div></section>`);function Rl(e,t){Xe(t,!0);let n=null,r=N(0);function i(e){$.homeIndex=e,$.clearPinnedCapture(),P(r,0),$.syncActiveBgm()}function a(e){n&&clearTimeout(n),$.homeIndex!==e&&(n=setTimeout(()=>{i(e)},180))}function o(){n&&clearTimeout(n),n=null}rr(()=>{$.homeIndex,P(r,0)}),rr(()=>()=>o());function s(e){return e.save_vault.status===`conflict`?X.t(`home.resolveConflict`):e.pending_supplement&&e.status===`installed`?X.t(`home.applyUpdate`,{version:e.pending_supplement.target_version}):e.status===`installed`?e.has_retained_staging?X.t(`home.resumeInstall`):X.t(`home.playNow`):e.status===`mounted`?e.platform===`sony-ps3`?X.t(`home.launchDisc`):X.t(`home.installNow`):X.t(`home.viewArchive`)}function c(e){return(e.languages??[]).some(e=>rc(e.locale,X.effectiveLocale))}function l(e){return e.media?.box_art??e.media?.icon??e.media?.background}function u(e){switch(e){case`optical_bd_xl`:return`BD-XL`;case`optical_bd_dl`:return`BD-DL`;case`optical_bd_sl`:return`Blu-ray`;case`optical_dvd_dl`:return`DVD-DL`;case`optical_dvd_sl`:return`DVD`;case`optical_cd`:return`CD`;case`removable_ssd`:return`USB SSD`;case`removable_hdd`:return`USB HDD`;case`flash_sd`:return`SD`;case`virtual_dir`:case`virtual_iso`:return`Virtual`;default:return e}}function d(e){return e.kind===`compilation`||e.kind===`title`&&!!e.mountedVolume}function f(e,t,n,r){let i=(e-t+n)%n;i>n/2&&(i-=n);let a=Math.abs(i),o=i>=-2&&i<=3,s=r?-1:1,c=i*3.85*s,l=a*1.35,u=i===0?3.5:-a*2.5,d=-i*7*s,f=i*8.5*s,p=i===0?1.06:Math.max(.74,1-a*.08),m=o?i===0?1:Math.max(.28,.9-a*.2):0,h=i===0?40:30-a;return`opacity:${m};pointer-events:${o?`auto`:`none`};transform:translate3d(${c}rem,${l}rem,${u}rem) rotateY(${d}deg) rotateZ(${f}deg) scale(${p});z-index:${h};`}let p=j(()=>$.activeHomeTile),m=j(()=>{if(V(p)?.kind===`title`)return(V(p).title.media?.screenshots??[]).filter(e=>!e.spoiler).map(e=>e.thumb_rel_path||e.rel_path).slice(0,5);if(V(p)?.kind===`compilation`){let e=[];for(let t of V(p).titles){let n=t.media?.screenshots?.[0]?.rel_path??t.media?.background;if(n&&!e.includes(n)&&e.push(n),e.length>=5)break}return e}return[]}),h=j(()=>{if(V(p)?.kind===`title`){let e=V(p).title.media;return!!(e?.ambient_video&&e?.ambient_video_has_local||e?.ambient_youtube_id)}return!1}),g=j(()=>!(!$.pinnedBackdropUrl||$.captureVideoOverride)),_=j(()=>$.snapshot.titles.filter(e=>e.status===`installed`).length),v=j(()=>$.snapshot.titles.filter(e=>e.status===`archived`).length);var y=Ll(),b=F(y),x=F(b),S=F(x),C=e=>{let t=j(()=>V(p).title);var n=yl(),i=gn(n),a=e=>{var n=ll();R(()=>{Y(n,`src`,V(t).media.logo),Y(n,`alt`,V(t).title)}),W(e,n)},o=e=>{var n=ul(),r=I(n,!0);R(()=>G(r,V(t).title)),W(e,n)};K(i,e=>{V(t).media?.logo?e(a):e(o,-1)});var l=L(i,2),u=F(l),d=e=>{var t=dl(),n=F(t);{let e=j(()=>rl(V(p).mountedVolume.media_class,V(p).mountedVolume.transport));cl(n,{get kind(){return V(e)},class:`badge-ico`})}var r=I(L(n,2),!0);A(t),R(()=>G(r,V(p).mountedVolume.label)),W(e,t)};K(u,e=>{V(p).mountedVolume&&e(d)});var f=L(u,2),_=F(f),v=I(_,!0),y=L(_,2),b=e=>{var n=fl(),r=I(n,!0);R(()=>G(r,V(t).details.developers[0])),W(e,n)};K(y,e=>{V(t).details?.developers?.[0]&&e(b)});var x=L(y,2),S=I(x,!0),C=L(x,2),w=e=>{var t=fl(),n=I(t,!0);R(e=>G(n,e),[()=>X.t(`home.pinnedBadge`)]),W(e,t)};K(C,e=>{V(t).pinned&&e(w)});var T=L(C,2),E=e=>{var t=fl(),n=I(t,!0);R(()=>G(n,X.effectiveLocale)),W(e,t)},ee=j(()=>c(V(t)));K(T,e=>{V(ee)&&e(E)});var te=L(T,2),D=e=>{var t=pl(),n=I(t,!0);R(e=>G(n,e),[()=>X.t(`nav.syncWarning`)]),W(e,t)};K(te,e=>{V(t).save_vault.status===`conflict`&&e(D)});var ne=L(te,2),re=e=>{var t=ml(),n=I(t);R(e=>G(n,`▶ ${e??``}`),[()=>X.t(`home.backToVideo`)]),H(`click`,t,()=>$.captureVideoOverride=!0),W(e,t)};K(ne,e=>{V(g)&&V(h)&&e(re)}),A(f);var ie=L(f,2),ae=e=>{var n=hl(),r=I(n,!0);R(e=>G(r,e),[()=>X.resolveLocalized(V(t).details.summary)]),W(e,n)};K(ie,e=>{V(t).details?.summary&&e(ae)});var oe=L(ie,2),se=e=>{let t=j(()=>Math.max(0,V(m).length-2)),n=j(()=>Math.min(V(r),V(t))),i=j(()=>V(m).length>2&&V(n)<V(t)),a=j(()=>V(n)>0);var o=_l(),s=F(o);let c;var l=F(s);let u;q(l,22,()=>V(m),e=>e,(e,n,i)=>{let a=j(()=>V(g)&&$.pinnedBackdropUrl===n);var o=gl();let s;var c=I(o);R(()=>{s=J(o,1,`shot-btn svelte-oxdkf2`,null,s,{"is-pinned":V(a)}),Y(c,`src`,n)}),H(`click`,o,()=>{P(r,Math.min(V(i),V(t)),!0),$.toggleCaptureSpotlight(n)}),W(e,o)}),A(l),A(s),A(o),R(()=>{c=J(s,1,`captures-viewport svelte-oxdkf2`,null,c,{"has-more-right":V(i)&&!V(a),"has-more-both":V(a)&&V(i)}),u=za(l,``,u,{transform:`translateX(${(X.isRtl?1:-1)*V(n)*44.3}%)`})}),W(e,o)};K(oe,e=>{V(m).length>0&&e(se)});var ce=L(oe,2),le=F(ce),ue=F(le);us(ue,{action:`confirm`,get glyph(){return $.activeGlyph}});var de=I(L(ue,2),!0);A(le);var fe=L(le,2),pe=F(fe);us(pe,{action:`options`,get glyph(){return $.activeGlyph}});var me=I(L(pe,2),!0);A(fe);var he=L(fe,2),ge=e=>{var t=vl(),n=F(t);us(n,{action:`eject`,get glyph(){return $.activeGlyph}});var r=I(L(n,2),!0);A(t),R(e=>G(r,e),[()=>X.t(`nav.eject`)]),H(`click`,t,()=>void Q.ejectVolume(V(p).mountedVolume.volume_id)),W(e,t)};K(he,e=>{V(p).mountedVolume&&e(ge)}),A(ce),A(l),R((e,t,n,r)=>{G(v,e),G(S,t),G(de,n),G(me,r)},[()=>X.t(`platforms.${V(t).platform}`),()=>tc(V(t).playtime_seconds),()=>s(V(t)),()=>X.t(`nav.hints.gameSheet`)]),H(`click`,le,()=>void $.triggerPrimaryAction(V(t))),H(`click`,fe,()=>$.openGameSheet(V(t).entry_id,`details`)),W(e,n)},w=e=>{let t=j(()=>V(p).titles.length),n=j(()=>V(t)>4?V(p).titles.slice(0,3):V(p).titles.slice(0,4)),i=j(()=>V(t)>4?V(t)-3:0);var a=Cl(),o=gn(a),s=F(o);q(s,17,()=>V(n),e=>e.entry_id,(e,t)=>{var n=Zi(),r=gn(n),i=e=>{var n=bl();R(()=>{Y(n,`src`,V(t).media.logo),Y(n,`alt`,V(t).title)}),W(e,n)},a=e=>{var n=xl(),r=I(n,!0);R(()=>G(r,V(t).title)),W(e,n)};K(r,e=>{V(t).media?.logo?e(i):e(a,-1)}),W(e,n)});var c=L(s,2),l=e=>{var t=Sl(),n=I(t);R(e=>G(n,`+${V(i)??``} ${e??``}`),[()=>X.t(`home.moreShort`)]),W(e,t)};K(c,e=>{V(i)>0&&e(l)}),A(o);var d=L(o,2),f=F(d),h=F(f);{let e=j(()=>rl(V(p).volume.media_class,V(p).volume.transport));cl(h,{get kind(){return V(e)},class:`badge-ico`})}var _=I(L(h,2),!0);A(f);var v=L(f,2),y=F(v),b=I(y,!0),x=L(y,2),S=I(x,!0),C=I(L(x,2));A(v);var w=L(v,2),T=I(w,!0),E=L(w,2),ee=e=>{let t=j(()=>Math.max(0,V(m).length-2)),n=j(()=>Math.min(V(r),V(t))),i=j(()=>V(m).length>2&&V(n)<V(t));var a=_l(),o=F(a);let s;var c=F(o);let l;q(c,22,()=>V(m),e=>e,(e,n,i)=>{let a=j(()=>V(g)&&$.pinnedBackdropUrl===n);var o=gl();let s;var c=I(o);R(()=>{s=J(o,1,`shot-btn svelte-oxdkf2`,null,s,{"is-pinned":V(a)}),Y(c,`src`,n)}),H(`click`,o,()=>{P(r,Math.min(V(i),V(t)),!0),$.toggleCaptureSpotlight(n)}),W(e,o)}),A(c),A(o),A(a),R(()=>{s=J(o,1,`captures-viewport svelte-oxdkf2`,null,s,{"has-more-right":V(i)}),l=za(c,``,l,{transform:`translateX(${(X.isRtl?1:-1)*V(n)*44.3}%)`})}),W(e,a)};K(E,e=>{V(m).length>0&&e(ee)});var te=L(E,2),D=F(te),ne=F(D);us(ne,{action:`confirm`,get glyph(){return $.activeGlyph}});var re=I(L(ne,2),!0);A(D);var ie=L(D,2),ae=F(ie);us(ae,{action:`eject`,get glyph(){return $.activeGlyph}});var oe=I(L(ae,2),!0);A(ie),A(te),A(d),R((e,t,n,r,i)=>{Y(o,`aria-label`,V(p).volume.label),G(_,V(p).volume.label),G(b,e),G(S,t),G(C,`PAR2 ${V(p).volume.par2_coverage_percent??``}%`),G(T,n),G(re,r),G(oe,i)},[()=>X.t(`home.compilationBadge`,{count:V(t)}),()=>u(V(p).volume.media_class),()=>X.t(`home.compilationSummary`,{volume:V(p).volume.label,count:V(p).titles.length}),()=>X.t(`home.openInLibrary`),()=>X.t(`nav.eject`)]),H(`click`,D,()=>$.openLibrary(V(p).volume.volume_id)),H(`click`,ie,()=>void Q.ejectVolume(V(p).volume.volume_id)),W(e,a)},T=e=>{var t=Tl(),n=gn(t),r=I(n,!0),i=L(n,2),a=F(i),o=F(a),s=I(o,!0),c=I(L(o,2),!0);A(a);var l=L(a,2),u=I(l,!0),d=L(l,2),f=F(d),p=F(f);us(p,{action:`confirm`,get glyph(){return $.activeGlyph}});var m=I(L(p,2),!0);A(f);var h=L(f,2),g=e=>{var t=wl(),n=I(F(t),!0);A(t),R(e=>G(n,e),[()=>X.t(`settings.libraries.scanVolumesBtn`)]),H(`click`,t,()=>void Q.pickAndScanVolumeFolder?.()),W(e,t)};K(h,e=>{Q.pickAndScanVolumeFolder&&e(g)}),A(d),A(i),R((e,t,n,i)=>{G(r,e),G(s,t),G(c,$.snapshot.titles.length),G(u,n),G(m,i)},[()=>X.t(`home.libraryTileTitle`),()=>X.t(`nav.library`),()=>X.t(`home.libraryTileSubtitle`,{total:$.snapshot.titles.length,installed:V(_),archived:V(v)}),()=>X.t(`nav.library`)]),H(`click`,f,()=>$.openLibrary(null)),W(e,t)};K(S,e=>{V(p)?.kind===`title`?e(C):V(p)?.kind===`compilation`?e(w,1):e(T,-1)}),A(x);var E=L(x,2),ee=F(E);q(ee,23,()=>$.homeTiles,e=>e.id,(e,t,n)=>{let r=j(()=>$.homeIndex===V(n));var s=Fl();let c;var u=F(s),d=e=>{var t=El(),n=L(F(t),2),r=I(n,!0),i=I(L(n,2),!0);A(t),R(e=>{G(r,$.snapshot.titles.length),G(i,e)},[()=>X.t(`home.allGamesLabel`)]),W(e,t)},p=e=>{let n=j(()=>V(t).titles.length),r=j(()=>V(n)>4?V(t).titles.slice(0,3):V(t).titles.slice(0,4)),i=j(()=>V(n)>4?V(n)-3:0);var a=Al(),o=gn(a),s=F(o);q(s,17,()=>V(r),e=>e.entry_id,(e,t)=>{let n=j(()=>l(V(t)));var r=Zi(),i=gn(r),a=e=>{var r=Dl();R(()=>{Y(r,`src`,V(n)),Y(r,`alt`,V(t).title)}),W(e,r)},o=e=>{var n=Ol(),r=I(n,!0);R(e=>G(r,e),[()=>V(t).title.slice(0,2).toUpperCase()]),W(e,n)};K(i,e=>{V(n)?e(a):e(o,-1)}),W(e,r)});var c=L(s,2),u=e=>{var t=kl(),n=F(t),r=I(n),a=I(L(n,2),!0);A(t),R(e=>{G(r,`+${V(i)??``}`),G(a,e)},[()=>X.t(`home.moreShort`)]),W(e,t)};K(c,e=>{V(i)>0&&e(u)}),A(o);var d=L(o,2),f=F(d);{let e=j(()=>rl(V(t).volume.media_class,V(t).volume.transport));cl(f,{get kind(){return V(e)},class:`corner-ico`})}A(d),R(()=>Y(d,`title`,V(t).volume.label)),W(e,a)},m=e=>{let n=j(()=>l(V(t).title));var r=Pl(),i=gn(r),a=e=>{var r=jl();R(()=>{Y(r,`src`,V(n)),Y(r,`alt`,V(t).title.title)}),W(e,r)},o=e=>{var n=Ml(),r=I(F(n),!0);A(n),R(e=>G(r,e),[()=>V(t).title.title.slice(0,2).toUpperCase()]),W(e,n)};K(i,e=>{V(n)?e(a):e(o,-1)});var s=L(i,2),c=e=>{var n=Nl(),r=F(n);{let e=j(()=>rl(V(t).mountedVolume.media_class,V(t).mountedVolume.transport));cl(r,{get kind(){return V(e)},class:`corner-ico`})}A(n),R(()=>Y(n,`title`,V(t).mountedVolume.label)),W(e,n)};K(s,e=>{V(t).mountedVolume&&e(c)}),W(e,r)};K(u,e=>{V(t).kind===`library`?e(d):V(t).kind===`compilation`?e(p,1):e(m,-1)}),A(s),R(e=>{c=J(s,1,`fan-card svelte-oxdkf2`,null,c,{"is-focused":V(r),"is-library":V(t).kind===`library`}),Y(s,`data-testid`,`home-tile-${V(t).id}`),za(s,e),Y(s,`aria-selected`,V(r))},[()=>f(V(n),$.homeIndex,$.homeTiles.length,X.isRtl)]),H(`mousemove`,s,()=>a(V(n))),Li(`mouseleave`,s,o),H(`click`,s,()=>{o(),$.homeIndex===V(n)?V(t).kind===`library`?$.openLibrary(null):V(t).kind===`compilation`?$.openLibrary(V(t).volume.volume_id):$.triggerPrimaryAction(V(t).title):i(V(n))}),W(e,s)}),A(ee),A(E);var te=L(E,2),D=F(te);q(D,23,()=>$.homeTiles,e=>e.id,(e,t,n)=>{let r=j(()=>Math.abs(V(n)-$.homeIndex)),a=j(()=>d(V(t))||V(t).kind===`library`);var o=Il();let s;R(e=>{s=J(o,1,`wave-bar svelte-oxdkf2`,null,s,{"is-accent":V(a),active:V(r)===0,"near-1":V(r)===1,"near-2":V(r)===2}),Y(o,`data-testid`,`wave-bar-${V(t).id}`),Y(o,`title`,e)},[()=>V(t).kind===`library`?X.t(`home.allGamesLabel`):V(t).kind===`compilation`?V(t).volume.label:V(t).title.title]),H(`click`,o,()=>i(V(n))),W(e,o)}),A(D),A(te),A(b),A(y),R((e,t,n)=>{Y(y,`aria-label`,e),Y(ee,`aria-label`,t),Y(te,`aria-label`,n)},[()=>X.t(`nav.home`),()=>X.t(`home.recentLabel`),()=>X.t(`home.recentLabel`)]),W(e,y),Ze()}Ri([`click`,`mousemove`]);var zl=U(`<option> </option>`),Bl=U(`<div class="alert-box alert-danger svelte-1wa7z2h" data-testid="ingest-space-error"> </div>`),Vl=U(`<div class="space-summary svelte-1wa7z2h"><div><span class="svelte-1wa7z2h"> </span> <strong class="svelte-1wa7z2h"> </strong></div> <div><span class="svelte-1wa7z2h"> </span> <strong class="svelte-1wa7z2h"> </strong></div> <div><span class="svelte-1wa7z2h"> </span> <strong class="svelte-1wa7z2h"> </strong></div></div> <!>`,1),Hl=U(`<div class="alert-box alert-info svelte-1wa7z2h" data-testid="virtual-chain-notice"> </div>`),Ul=U(`<div class="alert-box alert-info svelte-1wa7z2h"> </div>`),Wl=U(`<span class="gvm-pill gvm-pill-info" data-testid="set-wide-par2-badge"> </span>`),Gl=U(`<span class="gvm-pill gvm-pill-accent" data-testid="par2-policy-badge"> </span>`),Kl=U(`<div class="alert-box alert-warning svelte-1wa7z2h" data-testid="sector-skip-notice"> </div>`),ql=U(`<div class="alert-box alert-info svelte-1wa7z2h" data-testid="deferred-set-repair-notice"> </div>`),Jl=U(`<div class="alert-box alert-danger svelte-1wa7z2h" data-testid="disc-mismatch-error"> </div>`),Yl=U(`<section class="disc-swap-box svelte-1wa7z2h" data-testid="disc-swap-panel"><h3> </h3> <p> </p> <p class="muted svelte-1wa7z2h"> </p> <!> <div class="swap-actions svelte-1wa7z2h"><button type="button" class="gvm-btn gvm-btn-primary" data-testid="simulate-valid-disc-btn"> </button> <button type="button" class="gvm-btn gvm-btn-danger" data-testid="simulate-wrong-disc-btn"> </button></div></section>`),Xl=U(`<button type="button" class="gvm-btn gvm-btn-danger" data-testid="cancel-retain-ingest-btn"> </button>`),Zl=U(`<button type="button" class="gvm-btn gvm-btn-primary"> </button>`),Ql=U(`<!> <button type="button" class="gvm-btn gvm-btn-primary" data-testid="close-ingest-btn"> </button>`,1),$l=U(`<div class="modal-backdrop svelte-1wa7z2h" data-testid="ingest-modal" role="dialog" aria-modal="true"><div class="modal-card svelte-1wa7z2h"><header class="modal-head svelte-1wa7z2h"><div><span class="gvm-pill gvm-pill-accent"> </span> <h2 class="svelte-1wa7z2h"> </h2> <p class="sub-line svelte-1wa7z2h"> </p></div> <span class="gvm-pill gvm-pill-info" data-testid="ingest-phase-badge"> </span></header> <div class="modal-body gvm-scroll svelte-1wa7z2h"><div class="library-row svelte-1wa7z2h"><label for="ingest-lib-select"> </label> <select id="ingest-lib-select" class="lib-select svelte-1wa7z2h" data-testid="ingest-library-select"></select></div> <!> <!> <!> <div class="progress-stack svelte-1wa7z2h"><div class="prog-row"><div class="prog-labels svelte-1wa7z2h"><span> </span> <span> </span></div> <div class="prog-track svelte-1wa7z2h"><div class="prog-fill svelte-1wa7z2h"></div></div></div> <div class="prog-row"><div class="prog-labels svelte-1wa7z2h"><span> <code class="svelte-1wa7z2h"> </code></span> <span> </span></div> <div class="prog-track svelte-1wa7z2h"><div class="prog-fill prog-fill-soft svelte-1wa7z2h"></div></div></div></div> <div class="status-row svelte-1wa7z2h"><span> </span> <span data-testid="par2-status-pill"> </span> <!> <!></div> <!> <!> <!> <p class="muted svelte-1wa7z2h"> </p></div> <footer class="modal-foot svelte-1wa7z2h"><!></footer></div></div>`);function eu(e,t){Xe(t,!0);let n=N(null),r=j(()=>$.activeIngest),i=j(()=>V(r)?$.snapshot.libraries.find(e=>e.id===V(r).target_library_id)??$.snapshot.libraries[0]:void 0),a=j(()=>V(r)?V(r).staging_bytes+V(r).installed_bytes+V(r).safety_margin_bytes:0);rr(()=>{if(V(r))return queueMicrotask(()=>_s(V(n))),$.registerModalHandler(`ingest`,e=>e===`Cancel`?(V(r).phase===`completed`||V(r).phase===`canceled`||V(r).phase===`failed`?Q.closeIngest():Q.cancelIngestAndRetain(),!0):e===`Up`||e===`Down`?vs(V(n),e===`Down`?1:-1):e===`Left`||e===`Right`?vs(V(n),is(e,X.isRtl)):e!==`Confirm`||bs(V(n)))});var o=Zi(),s=gn(o),c=e=>{var t=$l(),o=F(t),s=F(o),c=F(s),l=F(c),u=I(l,!0),d=L(l,2),f=I(d,!0),p=I(L(d,2),!0);A(c);var m=I(L(c,2),!0);A(s);var h=L(s,2),g=F(h),_=F(g),v=I(_,!0),y=L(_,2);q(y,21,()=>$.snapshot.libraries,e=>e.id,(e,t)=>{var n=zl(),r=I(n),i={};R(e=>{G(r,`${V(t).name??``} (${e??``})`),i!==(i=V(t).id)&&(n.value=(n.__value=i)??``)},[()=>X.t(`settings.libraries.freeSpace`,{free:Zs(V(t).free_bytes),total:Zs(V(t).total_bytes)})]),W(e,n)}),A(y);var b;Ua(y),A(g);var x=L(g,2),S=e=>{var t=Vl(),n=gn(t),o=F(n),s=F(o),c=I(s,!0),l=I(L(s,2),!0);A(o);var u=L(o,2),d=F(u),f=I(d,!0),p=I(L(d,2),!0);A(u);var m=L(u,2),h=F(m),g=I(h,!0),_=I(L(h,2),!0);A(m),A(n);var v=L(n,2),y=e=>{var t=Bl(),n=I(t,!0);R(e=>G(n,e),[()=>X.t(`ingest.insufficientSpace`)]),W(e,t)};K(v,e=>{V(i).free_bytes<V(a)&&e(y)}),R((e,t,n,r,i,a)=>{G(c,e),G(l,t),G(f,n),G(p,r),G(g,i),G(_,a)},[()=>X.t(`ingest.requiredSpace`),()=>Zs(V(a)),()=>X.t(`ingest.freeSpace`),()=>Zs(V(i).free_bytes),()=>X.t(`ingest.safetyMargin`),()=>Zs(V(r).safety_margin_bytes)]),W(e,t)};K(x,e=>{V(i)&&e(S)});var C=L(x,2),w=e=>{var t=Hl(),n=I(t,!0);R(e=>G(n,e),[()=>X.t(`ingest.virtualChainingNotice`)]),W(e,t)};K(C,e=>{V(r).is_virtual_chain&&e(w)});var T=L(C,2),E=e=>{var t=Ul(),n=I(t,!0);R(e=>G(n,e),[()=>X.t(`gameSheet.manage.bfsChain`,{chain:V(r).bfs_chain.join(` → `)})]),W(e,t)};K(T,e=>{V(r).bfs_chain?.length&&e(E)});var ee=L(T,2),te=F(ee),D=F(te),ne=F(D),re=I(ne,!0),ie=I(L(ne,2),!0);A(D);var ae=I(L(D,2));A(te);var oe=L(te,2),se=F(oe),ce=F(se),le=F(ce),ue=I(L(le),!0);A(ce);var de=I(L(ce,2),!0);A(se);var fe=I(L(se,2));A(oe),A(ee);var pe=L(ee,2),me=F(pe),he=I(me),ge=L(me,2);let _e;var O=I(ge,!0),ve=L(ge,2),k=e=>{var t=Wl(),n=I(t,!0);R(e=>G(n,e),[()=>X.t(`ingest.par2ScopeSetBadge`)]),W(e,t)};K(ve,e=>{V(r).par2_scope===`set`&&e(k)});var ye=L(ve,2),be=e=>{var t=Gl(),n=I(t,!0);R(e=>G(n,e),[()=>V(r).par2_policy===`shielded`?X.t(`ingest.par2PolicyShieldedBadge`):X.t(`ingest.par2PolicyCompactBadge`)]),W(e,t)};K(ye,e=>{V(r).par2_policy&&e(be)}),A(pe);var xe=L(pe,2),Se=e=>{var t=Kl(),n=I(t,!0);R(e=>G(n,e),[()=>X.t(`ingest.sectorSkipNotice`,{sectors:V(r).skipped_sectors??0,bytes:Zs(V(r).damaged_bytes??0)})]),W(e,t)};K(xe,e=>{(V(r).skipped_sectors??0)>0&&e(Se)});var Ce=L(xe,2),we=e=>{var t=ql(),n=I(t,!0);R(e=>G(n,e),[()=>X.t(`ingest.deferredSetRepairNotice`,{count:Math.max(1,V(r).pending_set_repairs??1)})]),W(e,t)};K(Ce,e=>{(V(r).par2_status===`queued_for_set_repair`||V(r).par2_status===`repairing_set`)&&e(we)});var Te=L(Ce,2),Ee=e=>{var t=Yl(),n=F(t),i=I(n,!0),a=L(n,2),o=I(a,!0),s=L(a,2),c=I(s,!0),l=L(s,2),u=e=>{var t=Jl(),n=I(t,!0);R(e=>G(n,e),[()=>X.t(`ingest.mismatchError`,{actualSet:V(r).mismatch_error.actual_set,actualDisc:V(r).mismatch_error.actual_disc,expectedSet:V(r).mismatch_error.expected_set,expectedDisc:V(r).mismatch_error.expected_disc})]),W(e,t)};K(l,e=>{V(r).mismatch_error&&e(u)});var d=L(l,2),f=F(d),p=I(f,!0),m=L(f,2),h=I(m,!0);A(d),A(t),R((e,t,n,r,a)=>{G(i,e),G(o,t),G(c,n),G(p,r),G(h,a)},[()=>X.t(`ingest.discSwapTitle`),()=>X.t(`ingest.expectedDisc`,{disc:V(r).current_disc+1,total:V(r).total_discs,setId:V(r).set_id}),()=>X.t(`ingest.discSwapManualTray`),()=>X.t(`ingest.insertValidDisc`,{disc:V(r).current_disc+1}),()=>X.t(`ingest.insertWrongDisc`)]),H(`click`,f,()=>void Q.simulateDiscInsert(!0)),H(`click`,m,()=>void Q.simulateDiscInsert(!1)),W(e,t)};K(Te,e=>{V(r).phase===`awaiting_disc`&&e(Ee)});var De=I(L(Te,2),!0);A(h);var Oe=L(h,2),ke=F(Oe),Ae=e=>{var t=Xl(),n=I(t,!0);R(e=>G(n,e),[()=>X.t(`ingest.cancelAndRetain`)]),H(`click`,t,()=>void Q.cancelIngestAndRetain()),W(e,t)},je=e=>{var t=Ql(),n=gn(t),o=e=>{var t=Zl(),n=I(t,!0);R(e=>G(n,e),[()=>X.t(`ingest.startInstall`)]),H(`click`,t,()=>void Q.startInstall(V(r).entry_id,V(i).id)),W(e,t)};K(n,e=>{V(r).phase===`failed`&&V(i)&&V(i).free_bytes>=V(a)&&e(o)});var s=L(n,2),c=I(s,!0);R(e=>G(c,e),[()=>X.t(`ingest.close`)]),H(`click`,s,()=>void Q.closeIngest()),W(e,t)};K(ke,e=>{V(r).phase!==`completed`&&V(r).phase!==`canceled`&&V(r).phase!==`failed`?e(Ae):e(je,-1)}),A(Oe),A(o),A(t),so(t,e=>P(n,e),()=>V(n)),R((e,n,i,a,o,s,c,l,d,h,g,_)=>{Y(t,`aria-label`,V(r).game_title),G(u,e),G(f,V(r).game_title),G(p,V(r).volume_label),G(m,n),G(v,i),b!==(b=V(r).target_library_id)&&(y.value=(y.__value=b)??``,Ha(y,b)),G(re,a),G(ie,o),za(ae,s),G(le,`${c??``}: `),G(ue,V(r).current_file),G(de,l),za(fe,d),G(he,`${h??``}:`),_e=J(ge,1,`gvm-pill`,null,_e,{"gvm-pill-success":V(r).par2_status===`healthy`||V(r).par2_status===`repaired`,"gvm-pill-warning":V(r).par2_status===`repairing`||V(r).par2_status===`queued_for_set_repair`||V(r).par2_status===`repairing_set`}),G(O,g),G(De,_)},[()=>V(r).mode===`supplement`?X.t(`ingest.titleSupplement`):X.t(`ingest.titleInstall`),()=>X.t(`ingest.phases.${V(r).phase}`),()=>X.t(`ingest.targetLibrary`),()=>X.t(`ingest.overallProgress`),()=>Qs(V(r).overall_progress),()=>`inline-size: ${Math.round(V(r).overall_progress*100)}%`,()=>X.t(`ingest.currentFileProgress`),()=>Qs(V(r).file_progress),()=>`inline-size: ${Math.round(V(r).file_progress*100)}%`,()=>X.t(`ingest.par2Status`),()=>V(r).par2_status===`healthy`?X.t(`ingest.par2Healthy`):V(r).par2_status===`queued_for_set_repair`?X.t(`ingest.par2QueuedForSetRepair`):V(r).par2_status===`repairing_set`?X.t(`ingest.par2RepairingSet`):V(r).par2_status===`repairing`?X.t(`ingest.par2Repairing`):X.t(`ingest.par2Repaired`),()=>X.t(`ingest.stagingRetainedNotice`)]),H(`change`,y,e=>void Q.selectIngestLibrary(e.currentTarget.value)),W(e,t)};K(s,e=>{V(r)&&e(c)}),W(e,o),Ze()}Ri([`change`,`click`]);var tu=U(`<button type="button" role="tab"> </button>`),nu=U(`<button type="button" class="vol-filter-pill svelte-1t3j1ty" data-testid="library-volume-chip"><!> <span> </span></button>`),ru=U(`<div class="empty-state smoked-panel svelte-1t3j1ty"><h2> </h2> <p> </p></div>`),iu=U(`<img class="svelte-1t3j1ty"/>`),au=U(`<div class="poster-fallback svelte-1t3j1ty"><span> </span></div>`),ou=U(`<span class="lib-corner-ear svelte-1t3j1ty"><!></span>`),su=U(`<button type="button"><!> <!></button>`),cu=U(`<div role="grid"></div>`),lu=U(`<img class="i-banner svelte-1t3j1ty" alt=""/>`),uu=U(`<div class="vol-badge-solid svelte-1t3j1ty"><!> <span> </span></div>`),du=U(`<img class="i-logo svelte-1t3j1ty"/>`),fu=U(`<h2 class="i-title svelte-1t3j1ty"> </h2>`),pu=U(`<p class="i-sum svelte-1t3j1ty"> </p>`),mu=U(`<img class="sd-logo svelte-1t3j1ty"/>`),hu=U(`<strong class="sd-title svelte-1t3j1ty"> </strong>`),gu=U(`<span class="vol-badge-solid dock-vol-badge svelte-1t3j1ty"><!> <span> </span></span>`),_u=U(`<button type="button" class="tv-btn tv-btn-glass svelte-1t3j1ty" data-testid="library-dock-eject"><!> <span> </span></button>`),vu=U(`<aside class="right-insp smoked-panel svelte-1t3j1ty" data-testid="library-inspector"><button type="button" class="insp-close svelte-1t3j1ty" data-testid="library-inspector-close"><!> <span> </span></button> <!> <!> <!> <!> <div class="i-stats svelte-1t3j1ty"><div class="svelte-1t3j1ty"><span class="svelte-1t3j1ty"> </span> <strong> </strong></div> <div class="svelte-1t3j1ty"><span class="svelte-1t3j1ty"> </span> <strong> </strong></div> <div class="svelte-1t3j1ty"><span class="svelte-1t3j1ty"> </span> <strong> </strong></div> <div class="svelte-1t3j1ty"><span class="svelte-1t3j1ty"> </span> <strong> </strong></div></div> <div class="i-act svelte-1t3j1ty"><button type="button" class="tv-btn tv-btn-primary svelte-1t3j1ty"><!> <span> </span></button> <button type="button" class="tv-btn tv-btn-glass svelte-1t3j1ty"><!> <span> </span></button></div></aside> <div class="lib-slim-dock smoked-panel svelte-1t3j1ty" data-testid="library-slim-dock"><div class="sd-l svelte-1t3j1ty"><!> <!> <span class="sd-meta svelte-1t3j1ty"> </span></div> <div class="sd-r svelte-1t3j1ty"><button type="button" class="tv-btn tv-btn-primary svelte-1t3j1ty" data-testid="library-dock-primary"><!> <span> </span></button> <button type="button" class="tv-btn tv-btn-glass svelte-1t3j1ty" data-testid="library-dock-sheet"><!> <span> </span></button> <!> <button type="button" class="tv-btn tv-btn-glass svelte-1t3j1ty" data-testid="library-dock-info"><!> <span> </span></button></div></div>`,1),yu=U(`<section class="lib-workspace svelte-1t3j1ty" data-testid="library-view"><div class="lib-bumper-bar svelte-1t3j1ty"><div class="bumper-strip svelte-1t3j1ty"><button type="button" class="bumper-trigger svelte-1t3j1ty" data-testid="library-prev-tab"><!></button> <div class="bmp-tabs svelte-1t3j1ty" role="tablist"></div> <button type="button" class="bumper-trigger svelte-1t3j1ty" data-testid="library-next-tab"><!></button> <!> <span class="sr-count svelte-1t3j1ty" data-testid="library-count"> </span></div> <div class="ghost-tools svelte-1t3j1ty"><button type="button" data-testid="library-platform-cycle"><!> <span class="fixed-lbl svelte-1t3j1ty"> </span></button> <button type="button" data-testid="library-sort-cycle"><!> <span class="fixed-lbl svelte-1t3j1ty"> </span></button> <div><button type="button" class="search-ico-btn svelte-1t3j1ty"><!> <svg class="search-lens-ico svelte-1t3j1ty" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.8-3.8"></path></svg></button> <input type="search" data-testid="library-search" class="svelte-1t3j1ty"/></div></div></div> <div><!> <!></div></section>`);function bu(e,t){Xe(t,!0);let n=[{id:`all`,labelKey:`library.viewAll`},{id:`installed`,labelKey:`library.statusInstalled`},{id:`mounted`,labelKey:`library.statusMounted`},{id:`pinned`,labelKey:`library.viewPinned`}],r=N(null),i=N(null),a=N(null),o=N(!1),s=N(!1),c=j(()=>$.filteredLibraryTitles),l=j(()=>V(c)[Math.min($.libraryIndex,Math.max(0,V(c).length-1))]),u=j(()=>$.volumeFilterId?$.snapshot.volumes.find(e=>e.volume_id===$.volumeFilterId):void 0);function d(e){return $.snapshot.volumes.find(t=>t.entry_ids.includes(e.entry_id))}let f=j(()=>V(l)?d(V(l)):void 0),p=j(()=>{switch($.sortBy){case`title`:return X.t(`library.sortTitle`);case`playtime`:return X.t(`library.sortPlaytime`);case`platform`:return X.t(`library.sortPlatform`);default:return X.t(`library.sortRecent`)}}),m=j(()=>$.platformFilter===`all`?X.t(`library.allPlatforms`):X.t(`platforms.${$.platformFilter}`));function h(e){return e.save_vault.status===`conflict`?X.t(`home.resolveConflict`):e.pending_supplement&&e.status===`installed`?X.t(`home.applyUpdate`,{version:e.pending_supplement.target_version}):e.status===`installed`?X.t(`home.playNow`):e.status===`mounted`?X.t(`home.installNow`):X.t(`home.viewArchive`)}function g(e){return X.resolveLocalized(e.details?.summary,``)}function _(e){if(!V(r))return;let t=V(r).querySelector(`[data-lib-index="${e}"]`);if(!t)return;let n=$.libraryInspectorOpen?28:(V(i)?.offsetHeight||72)+34,a=t.getBoundingClientRect(),o=V(r).getBoundingClientRect(),s=0;a.top<o.top+28?s=a.top-(o.top+28):a.bottom>o.bottom-n&&(s=a.bottom-(o.bottom-n)),Math.abs(s)>1&&V(r).scrollBy({top:s,behavior:`smooth`})}rr(()=>{let e=$.libraryIndex;V(c).length,$.libraryInspectorOpen;let t=requestAnimationFrame(()=>_(e));return()=>cancelAnimationFrame(t)});function v(){P(o,!0),requestAnimationFrame(()=>V(a)?.focus())}function y(){$.searchQuery.trim()||P(o,!1)}function b(){V(r)&&P(s,V(r).scrollTop>8)}function x(){$.libraryInspectorOpen=!$.libraryInspectorOpen,Z.playSfx($.libraryInspectorOpen?`confirm`:`cancel`),setTimeout(()=>_($.libraryIndex),280)}function S(){V(f)&&(Z.playSfx(`eject`),Q.ejectVolume(V(f).volume_id))}rr(()=>{let e=e=>{$.activeSurface!==`library`||$.sheetEntryId||$.showSettings||$.showRemotes||$.mediaViewer||$.activeIngest||$.modPackManifest||$.activeConflict||(document.activeElement===V(a)?e.key===`Escape`&&V(a)?.blur():e.key===`/`?(e.preventDefault(),v()):e.key===`[`?(e.preventDefault(),$.cycleLibraryView(-1)):e.key===`]`?(e.preventDefault(),$.cycleLibraryView(1)):e.key===`s`||e.key===`S`?(e.preventDefault(),$.cycleLibraryPlatform()):e.key===`o`||e.key===`O`?(e.preventDefault(),$.cycleLibrarySort()):e.key===`i`||e.key===`I`?(e.preventDefault(),x()):(e.key===`g`||e.key===`G`)&&V(l)&&(e.preventDefault(),$.openGameSheet(V(l).entry_id,`details`)))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)});var C=yu(),w=F(C),T=F(w),E=F(T);us(F(E),{action:`prevTab`,get glyph(){return $.activeGlyph}}),A(E);var ee=L(E,2);q(ee,21,()=>n,e=>e.id,(e,t)=>{var n=tu();let r;var i=I(n,!0);R(e=>{r=J(n,1,`bmp-tab svelte-1t3j1ty`,null,r,{active:!V(u)&&$.libraryActiveTab===V(t).id}),Y(n,`aria-selected`,!V(u)&&$.libraryActiveTab===V(t).id),Y(n,`data-testid`,`library-tab-${V(t).id}`),G(i,e)},[()=>X.t(V(t).labelKey)]),H(`click`,n,()=>$.setLibraryView(V(t).id)),W(e,n)}),A(ee);var te=L(ee,2);us(F(te),{action:`nextTab`,get glyph(){return $.activeGlyph}}),A(te);var D=L(te,2),ne=e=>{var t=nu(),n=F(t);{let e=j(()=>rl(V(u).media_class,V(u).transport));cl(n,{get kind(){return V(e)}})}var r=I(L(n,2));A(t),R(e=>G(r,`${e??``} ×`),[()=>X.t(`library.volumeFilter`,{label:V(u).label})]),H(`click`,t,()=>$.volumeFilterId=null),W(e,t)};K(D,e=>{V(u)&&e(ne)});var re=I(L(D,2),!0);A(T);var ie=L(T,2),ae=F(ie);let oe;var se=F(ae);us(se,{action:`system`,get glyph(){return $.activeGlyph}});var ce=I(L(se,2),!0);A(ae);var le=L(ae,2);let ue;var de=F(le);us(de,{action:`sort`,get glyph(){return $.activeGlyph}});var fe=I(L(de,2));A(le);var pe=L(le,2);let me;var he=F(pe);us(F(he),{action:`search`,get glyph(){return $.activeGlyph}}),xe(2),A(he);var ge=L(he,2);Xa(ge),so(ge,e=>P(a,e),()=>V(a)),A(pe),A(ie),A(w);var _e=L(w,2);let O;var ve=F(_e),k=e=>{var t=ru(),n=F(t),r=I(n,!0),i=I(L(n,2),!0);A(t),R((e,t)=>{G(r,e),G(i,t)},[()=>X.t(`library.emptyTitle`),()=>X.t(`library.emptyDesc`)]),W(e,t)},ye=e=>{var t=cu();let n;q(t,23,()=>V(c),e=>e.entry_id,(e,t,n)=>{let r=j(()=>$.libraryIndex===V(n)),i=j(()=>d(V(t))),a=j(()=>V(t).media?.box_art??V(t).media?.background??V(t).media?.icon);var o=su();let s;var c=F(o),l=e=>{var n=iu();R(()=>{Y(n,`src`,V(a)),Y(n,`alt`,V(t).title)}),W(e,n)},u=e=>{var n=au(),r=I(F(n),!0);A(n),R(()=>G(r,V(t).title)),W(e,n)};K(c,e=>{V(a)?e(l):e(u,-1)});var f=L(c,2),p=e=>{var t=ou(),n=F(t);{let e=j(()=>rl(V(i).media_class,V(i).transport));cl(n,{get kind(){return V(e)}})}A(t),R(()=>Y(t,`title`,V(i).label)),W(e,t)};K(f,e=>{V(i)&&e(p)}),A(o),R(()=>{s=J(o,1,`poster-card svelte-1t3j1ty`,null,s,{active:V(r),"is-archived":V(t).status===`archived`}),Y(o,`data-lib-index`,V(n)),Y(o,`data-testid`,`library-card-${V(t).entry_id}`)}),Li(`mouseenter`,o,()=>{$.libraryIndex===V(n)?_(V(n)):$.libraryIndex=V(n)}),H(`click`,o,()=>{$.libraryIndex=V(n),$.openGameSheet(V(t).entry_id,`details`)}),W(e,o)}),A(t),so(t,e=>P(r,e),()=>V(r)),R(()=>n=J(t,1,`grid-area no-scroll svelte-1t3j1ty`,null,n,{"has-top-scroll":V(s)})),Li(`scroll`,t,b),W(e,t)};K(ve,e=>{V(c).length===0?e(k):e(ye,-1)});var be=L(ve,2),Se=e=>{var t=vu(),n=gn(t),r=F(n),a=F(r);us(a,{action:`info`,get glyph(){return $.activeGlyph}});var o=I(L(a,2),!0);A(r);var s=L(r,2),c=e=>{var t=lu();R(()=>Y(t,`src`,V(l).media?.screenshots?.[0]?.rel_path??V(l).media?.background)),W(e,t)};K(s,e=>{(V(l).media?.screenshots?.[0]?.rel_path||V(l).media?.background)&&e(c)});var u=L(s,2),d=e=>{var t=uu(),n=F(t);{let e=j(()=>rl(V(f).media_class,V(f).transport));cl(n,{get kind(){return V(e)}})}var r=I(L(n,2),!0);A(t),R(()=>G(r,V(f).label)),W(e,t)};K(u,e=>{V(f)&&e(d)});var p=L(u,2),m=e=>{var t=du();R(()=>{Y(t,`src`,V(l).media.logo),Y(t,`alt`,V(l).title)}),W(e,t)},_=e=>{var t=fu(),n=I(t,!0);R(()=>G(n,V(l).title)),W(e,t)};K(p,e=>{V(l).media?.logo?e(m):e(_,-1)});var v=L(p,2),y=e=>{var t=pu(),n=I(t,!0);R(e=>G(n,e),[()=>g(V(l))]),W(e,t)},b=j(()=>g(V(l)));K(v,e=>{V(b)&&e(y)});var C=L(v,2),w=F(C),T=F(w),E=I(T,!0),ee=I(L(T,2),!0);A(w);var te=L(w,2),D=F(te),ne=I(D,!0),re=I(L(D,2),!0);A(te);var ie=L(te,2),ae=F(ie),oe=I(ae,!0),se=I(L(ae,2),!0);A(ie);var ce=L(ie,2),le=F(ce),ue=I(le,!0),de=I(L(le,2),!0);A(ce),A(C);var fe=L(C,2),pe=F(fe),me=F(pe);us(me,{action:`confirm`,get glyph(){return $.activeGlyph}});var he=I(L(me,2),!0);A(pe);var ge=L(pe,2),_e=F(ge);us(_e,{action:`sheet`,get glyph(){return $.activeGlyph}});var O=I(L(_e,2),!0);A(ge),A(fe),A(n);var ve=L(n,2),k=F(ve),ye=F(k),be=e=>{var t=mu();R(()=>{Y(t,`src`,V(l).media.logo),Y(t,`alt`,V(l).title)}),W(e,t)},xe=e=>{var t=hu(),n=I(t,!0);R(()=>G(n,V(l).title)),W(e,t)};K(ye,e=>{V(l).media?.logo?e(be):e(xe,-1)});var Se=L(ye,2),Ce=e=>{var t=gu(),n=F(t);{let e=j(()=>rl(V(f).media_class,V(f).transport));cl(n,{get kind(){return V(e)}})}var r=I(L(n,2),!0);A(t),R(()=>G(r,V(f).label)),W(e,t)};K(Se,e=>{V(f)&&e(Ce)});var we=I(L(Se,2));A(k);var Te=L(k,2),Ee=F(Te),De=F(Ee);us(De,{action:`confirm`,get glyph(){return $.activeGlyph}});var Oe=I(L(De,2),!0);A(Ee);var ke=L(Ee,2),Ae=F(ke);us(Ae,{action:`sheet`,get glyph(){return $.activeGlyph}});var je=I(L(Ae,2),!0);A(ke);var Me=L(ke,2),Ne=e=>{var t=_u(),n=F(t);us(n,{action:`eject`,get glyph(){return $.activeGlyph}});var r=I(L(n,2),!0);A(t),R(e=>G(r,e),[()=>X.t(`library.ejectBtn`)]),H(`click`,t,S),W(e,t)};K(Me,e=>{V(f)&&e(Ne)});var Pe=L(Me,2),Fe=F(Pe);us(Fe,{action:`info`,get glyph(){return $.activeGlyph}});var Ie=I(L(Fe,2),!0);A(Pe),A(Te),A(ve),so(ve,e=>P(i,e),()=>V(i)),R((e,t,r,i,a,s,c,l,u,d,f,p,m,h,g,_,v)=>{Y(n,`aria-hidden`,!$.libraryInspectorOpen),G(o,e),G(E,t),G(ee,r),G(ne,i),G(re,a),G(oe,s),G(se,c),G(ue,l),G(de,u),G(he,d),G(O,f),G(we,`${p??``} · ${m??``} · ${h??``}`),G(Oe,g),G(je,_),G(Ie,v)},[()=>X.t(`library.closeInspector`),()=>X.t(`library.platformLabel`),()=>X.t(`platforms.${V(l).platform}`),()=>X.t(`library.storageLabel`),()=>Zs(V(l).estimated_size_bytes),()=>X.t(`library.preservationLabel`),()=>V(f)?`PAR2 ${V(f).par2_coverage_percent}%`:X.t(`library.verifiedLabel`),()=>X.t(`library.saveVaultLabel`),()=>V(l).save_vault.status===`conflict`?X.t(`library.saveConflict`):X.t(`library.saveSynced`),()=>h(V(l)),()=>X.t(`library.sheetBtn`),()=>X.t(`platforms.${V(l).platform}`),()=>tc(V(l).playtime_seconds),()=>Zs(V(l).estimated_size_bytes),()=>h(V(l)),()=>X.t(`library.sheetBtn`),()=>X.t(`library.infoBtn`)]),H(`click`,r,()=>$.libraryInspectorOpen=!1),H(`click`,pe,()=>void $.triggerPrimaryAction(V(l))),H(`click`,ge,()=>$.openGameSheet(V(l).entry_id,`details`)),H(`click`,Ee,()=>void $.triggerPrimaryAction(V(l))),H(`click`,ke,()=>$.openGameSheet(V(l).entry_id,`details`)),H(`click`,Pe,x),W(e,t)};K(be,e=>{V(l)&&e(Se)}),A(_e),A(C),R((e,t,n,r,i,a,o,s)=>{Y(C,`aria-label`,e),Y(E,`aria-label`,t),Y(ee,`aria-label`,n),Y(te,`aria-label`,r),G(re,i),oe=J(ae,1,`ghost-btn system-btn svelte-1t3j1ty`,null,oe,{active:$.platformFilter!==`all`}),G(ce,V(m)),ue=J(le,1,`ghost-btn sort-btn svelte-1t3j1ty`,null,ue,{active:$.sortBy!==`recent`}),G(fe,`⇅ ${V(p)??``}`),me=J(pe,1,`search-trigger svelte-1t3j1ty`,null,me,{open:a}),Y(he,`aria-label`,o),Y(ge,`placeholder`,s),O=J(_e,1,`body-flex svelte-1t3j1ty`,null,O,{"right-open":$.libraryInspectorOpen})},[()=>X.t(`library.title`),()=>X.t(`library.viewAll`),()=>X.t(`library.title`),()=>X.t(`library.viewPinned`),()=>X.t(`library.resultsCount`,{count:V(c).length}),()=>V(o)||!!$.searchQuery,()=>X.t(`library.searchPlaceholder`),()=>X.t(`library.searchPlaceholder`)]),H(`click`,E,()=>$.cycleLibraryView(-1)),H(`click`,te,()=>$.cycleLibraryView(1)),H(`click`,ae,()=>$.cycleLibraryPlatform()),H(`click`,le,()=>$.cycleLibrarySort()),H(`click`,he,v),Li(`focus`,ge,()=>P(o,!0)),H(`input`,ge,()=>$.libraryIndex=0),Li(`blur`,ge,y),no(ge,()=>$.searchQuery,e=>$.searchQuery=e),W(e,C),Ze()}Ri([`click`,`input`]);var xu=U(`<img class="svelte-1wf7eh5"/>`),Su=U(`<div class="fallback-frame svelte-1wf7eh5"><!> <div class="fallback-banner gvm-pill gvm-pill-warning svelte-1wf7eh5" data-testid="trailer-fallback-notice"> </div></div>`),Cu=U(`<div class="vtt-overlay svelte-1wf7eh5" data-testid="vtt-subtitle-overlay"> </div>`),wu=U(`<option> </option>`),Tu=U(`<select class="sub-select svelte-1wf7eh5"></select>`),Eu=U(`<div class="video-frame svelte-1wf7eh5"><video loop="" playsinline="" class="svelte-1wf7eh5"></video> <!> <div class="video-controls svelte-1wf7eh5"><button type="button" class="gvm-btn gvm-btn-primary" data-testid="trailer-play-toggle"> </button> <button type="button" class="gvm-btn" data-testid="trailer-mute-toggle"> </button> <button type="button" class="gvm-btn" data-testid="trailer-subtitles-toggle"> </button> <!></div></div>`),Du=U(`<div class="spoiler-curtain svelte-1wf7eh5"><h3> </h3> <p> </p> <button type="button" class="gvm-btn gvm-btn-primary" data-testid="reveal-spoiler-btn"> </button></div>`),Ou=U(`<p class="shot-caption svelte-1wf7eh5"> </p>`),ku=U(`<div class="shot-frame svelte-1wf7eh5"><img/> <!></div>`),Au=U(`<div class="viewer-backdrop svelte-1wf7eh5" data-testid="media-viewer-modal" role="dialog" aria-modal="true"><div class="viewer-bar svelte-1wf7eh5"><div><strong> </strong> <span class="viewer-counter svelte-1wf7eh5"> </span></div> <div class="viewer-bar-actions svelte-1wf7eh5"><button type="button" class="gvm-btn"> </button> <button type="button" class="gvm-btn"> </button> <button type="button" class="gvm-btn" data-testid="close-media-viewer"> </button></div></div> <div class="viewer-stage svelte-1wf7eh5"><!></div></div>`);function ju(e,t){Xe(t,!0);let n=N(null),r=N(!1),i=N(!0),a=N(!0),o=N(`en`),s=N(rn([])),c=N(0),l=j(()=>$.mediaViewer),u=j(()=>V(l)?V(l).items[V(l).index]:null);function d(e){let t=e.trim().split(`:`);return t.length===3?Number(t[0])*3600+Number(t[1])*60+Number(t[2].replace(`,`,`.`)):t.length===2?Number(t[0])*60+Number(t[1].replace(`,`,`.`)):0}function f(e){let t=e.replace(/\r\n/g,`
`).split(`

`),n=[];for(let e of t){let t=e.trim().split(`
`),r=t.findIndex(e=>e.includes(`-->`));if(r===-1)continue;let[i,a]=t[r].split(`-->`),o=t.slice(r+1).join(`
`).trim();o&&n.push({start:d(i),end:d(a),text:o})}return n}let p=j(()=>!V(a)||V(s).length===0?``:V(s).find(e=>V(c)>=e.start&&V(c)<=e.end)?.text??``);rr(()=>{if(!V(u)||V(u).kind!==`trailer`){P(s,[],!0);return}let e=V(u).item.subtitles??[];if(e.length===0){P(s,[],!0);return}let t=e.find(e=>e.locale===V(o))??e.find(e=>e.locale===X.effectiveLocale)??e[0];P(o,t.locale,!0);let n=!1;return fetch(t.rel_path).then(e=>e.ok?e.text():``).then(e=>{!n&&e&&P(s,f(e),!0)}).catch(()=>{n||P(s,[],!0)}),()=>{n=!0}}),rr(()=>{if(!V(l)||!V(u))Z.setBgmSuppressed(!1,`trailer_playback`);else if(V(u).kind===`trailer`){let e=V(u).item.codec_supported!==!1&&!(V(l).opticalLocked&&V(u).item.from_optical),t=$.snapshot.settings.reduced_motion?`off`:$.snapshot.settings.trailer_autoplay;P(i,t!==`with_audio`),e&&t!==`off`?(P(r,!0),Z.setBgmSuppressed(!0,`trailer_playback`)):(P(r,!1),Z.setBgmSuppressed(!1,`trailer_playback`))}else P(r,!1),Z.setBgmSuppressed(!1,`trailer_playback`)}),rr(()=>{V(n)&&(V(n).muted=V(i),V(r)?V(n).play().catch(()=>{}):V(n).pause())});function m(e){if(!$.mediaViewer)return;let t=$.mediaViewer.items.length;$.mediaViewer={...$.mediaViewer,index:($.mediaViewer.index+e+t)%t},Z.playSfx(`focus`)}function h(){P(r,!V(r)),Z.setBgmSuppressed(V(r),`trailer_playback`)}function g(e){$.mediaViewer&&={...$.mediaViewer,revealedSpoilers:[...$.mediaViewer.revealedSpoilers,e]}}rr(()=>{if($.mediaViewer)return $.registerModalHandler(`media-viewer`,e=>e===`Cancel`?($.closeMediaViewer(),!0):e===`Left`||e===`Right`?(m(is(e,X.isRtl)),!0):e===`ToggleMute`?(P(i,!V(i)),!0):e===`ToggleSubtitles`?(P(a,!V(a)),!0):(e===`Confirm`&&V(u)?.kind===`trailer`&&h(),!0))});var _=Zi(),v=gn(_),y=e=>{var t=Au(),s=F(t),d=F(s),f=F(d),_=I(f,!0),v=I(L(f,2));A(d);var y=L(d,2),b=F(y),x=I(b,!0),S=L(b,2),C=I(S,!0),w=L(S,2),T=I(w,!0);A(y),A(s);var E=L(s,2),ee=F(E),te=e=>{let t=j(()=>V(u).item),s=j(()=>V(l).opticalLocked&&!!V(t).from_optical),d=j(()=>V(t).codec_supported===!1);var f=Zi(),m=gn(f),g=e=>{var n=Su(),r=F(n),i=e=>{var n=xu();R(e=>{Y(n,`src`,V(t).poster_rel_path),Y(n,`alt`,e)},[()=>X.resolveLocalized(V(t).title)]),W(e,n)};K(r,e=>{V(t).poster_rel_path&&e(i)});var a=I(L(r,2),!0);A(n),R(e=>G(a,e),[()=>V(s)?X.t(`mediaViewer.opticalStagingLocked`):X.t(`mediaViewer.codecFallbackNotice`)]),W(e,n)},_=e=>{var s=Eu(),l=F(s);so(l,e=>P(n,e),()=>V(n));var u=L(l,2),d=e=>{var t=Cu(),n=I(t,!0);R(()=>G(n,V(p))),W(e,t)};K(u,e=>{V(p)&&e(d)});var f=L(u,2),m=F(f),g=I(m,!0),_=L(m,2),v=I(_,!0),y=L(_,2),b=I(y,!0),x=L(y,2),S=e=>{var n=Tu();q(n,21,()=>V(t).subtitles,e=>e.locale,(e,t)=>{var n=wu(),r=I(n,!0),i={};R(()=>{G(r,V(t).label??V(t).locale),i!==(i=V(t).locale)&&(n.value=(n.__value=i)??``)}),W(e,n)}),A(n),Ua(n),R(e=>Y(n,`aria-label`,e),[()=>X.t(`mediaViewer.subtitlesOn`)]),Wa(n,()=>V(o),e=>P(o,e)),W(e,n)};K(x,e=>{V(t).subtitles?.length&&e(S)}),A(f),A(s),R((e,n,r)=>{Y(l,`src`,V(t).rel_path),Y(l,`poster`,V(t).poster_rel_path),l.muted=V(i),G(g,e),G(v,n),G(b,r)},[()=>V(r)?X.t(`mediaViewer.pause`):X.t(`mediaViewer.play`),()=>V(i)?X.t(`mediaViewer.unmute`):X.t(`mediaViewer.mute`),()=>V(a)?X.t(`mediaViewer.subtitlesOn`):X.t(`mediaViewer.subtitlesOff`)]),Li(`timeupdate`,l,e=>P(c,e.currentTarget.currentTime,!0)),H(`click`,m,h),H(`click`,_,()=>P(i,!V(i))),H(`click`,y,()=>P(a,!V(a))),W(e,s)};K(m,e=>{V(s)||V(d)?e(g):e(_,-1)}),W(e,f)},D=e=>{let t=j(()=>V(u).item),n=j(()=>!V(t).spoiler||V(l).revealedSpoilers.includes(V(t).id));var r=ku(),i=F(r);let a;var o=L(i,2),s=e=>{var n=Du(),r=F(n),i=I(r,!0),a=L(r,2),o=I(a,!0),s=L(a,2),c=I(s,!0);A(n),R((e,t,n)=>{G(i,e),G(o,t),G(c,n)},[()=>X.t(`mediaViewer.spoilerTitle`),()=>X.t(`mediaViewer.spoilerDesc`),()=>X.t(`mediaViewer.revealSpoiler`)]),H(`click`,s,()=>g(V(t).id)),W(e,n)},c=e=>{var n=Ou(),r=I(n,!0);R(e=>G(r,e),[()=>X.resolveLocalized(V(t).caption)]),W(e,n)};K(o,e=>{V(n)?V(t).caption&&e(c,1):e(s)}),A(r),R(e=>{Y(i,`src`,V(t).rel_path),Y(i,`alt`,e),a=J(i,1,`svelte-1wf7eh5`,null,a,{"spoiler-blurred":!V(n)})},[()=>X.resolveLocalized(V(t).caption,V(l).gameTitle)]),W(e,r)};K(ee,e=>{V(u).kind===`trailer`?e(te):e(D,-1)}),A(E),A(t),R((e,n,r)=>{Y(t,`aria-label`,V(l).gameTitle),G(_,V(l).gameTitle),G(v,`${V(l).index+1} / ${V(l).items.length??``}`),G(x,e),G(C,n),G(T,r)},[()=>X.t(`mediaViewer.previous`),()=>X.t(`mediaViewer.next`),()=>X.t(`mediaViewer.close`)]),H(`click`,b,()=>m(-1)),H(`click`,S,()=>m(1)),H(`click`,w,()=>$.closeMediaViewer()),W(e,t)};K(v,e=>{V(l)&&V(u)&&e(y)}),W(e,_),Ze()}Ri([`click`]);var Mu=U(`<span class="gvm-pill gvm-pill-warning"> </span>`),Nu=U(`<div role="presentation"><label class="mod-check-label svelte-1lzokyq"><input type="checkbox"/> <span> </span></label> <div class="mod-badges svelte-1lzokyq"><span> </span> <!></div></div>`),Pu=U(`<div><dt class="svelte-1lzokyq"> </dt></div>`),Fu=U(`<li class="mono svelte-1lzokyq"> </li>`),Iu=U(`<span class="gvm-pill gvm-pill-success"> </span>`),Lu=U(`<div class="ops-block svelte-1lzokyq"><strong> </strong> <div class="add-pills svelte-1lzokyq"><!> <!> <!></div></div>`),Ru=U(`<h3> </h3> <p class="desc-text svelte-1lzokyq"> </p> <dl class="meta-dl svelte-1lzokyq"><div><dt class="svelte-1lzokyq"> </dt> <dd> </dd></div> <div><dt class="svelte-1lzokyq"> </dt> <dd class="mono svelte-1lzokyq"> </dd></div> <!> <!></dl> <div class="ops-block svelte-1lzokyq"><strong> </strong> <ul></ul></div> <!>`,1),zu=U(`<div class="mismatch-banner svelte-1lzokyq" data-testid="modpack-version-mismatch"><div><strong> </strong> <p> </p></div> <label class="force-label svelte-1lzokyq"><input type="checkbox" data-testid="modpack-force-checkbox"/> <span> </span></label></div>`),Bu=U(`<div class="modal-backdrop svelte-1lzokyq" data-testid="modpack-modal" role="dialog" aria-modal="true"><div class="modal-card svelte-1lzokyq"><header class="modal-head svelte-1lzokyq"><div><span class="gvm-pill gvm-pill-accent"> </span> <h2 class="svelte-1lzokyq"> </h2></div> <div class="version-pills svelte-1lzokyq"><span class="gvm-pill"> </span> <span class="gvm-pill"> </span></div></header> <div class="two-col svelte-1lzokyq"><div class="mod-list gvm-scroll svelte-1lzokyq"></div> <aside class="mod-inspector gvm-scroll svelte-1lzokyq"><!></aside></div> <!> <footer class="modal-foot svelte-1lzokyq"><button type="button" class="gvm-btn svelte-1lzokyq"> </button> <button type="button" class="gvm-btn gvm-btn-primary svelte-1lzokyq" data-testid="modpack-apply-btn"> </button></footer></div></div>`);function Vu(e,t){Xe(t,!0);let n=N(null),r=j(()=>$.modPackManifest),i=j(()=>$.modPackTargetEntryId?$.snapshot.titles.find(e=>e.entry_id===$.modPackTargetEntryId)??null:null),a=N(rn([])),o=N(null),s=N(!1);rr(()=>{V(r)&&(P(a,V(r).mods.filter(e=>e.tier===`required`||e.tier===`recommended`).map(e=>e.mod_id),!0),P(o,V(r).mods[0]?.mod_id??null,!0),P(s,!1))});let c=j(()=>V(i)?.installed_version??`1.0.0`),l=j(()=>V(c)!==`1.1.0`),u=j(()=>V(r)?.mods.find(e=>e.mod_id===V(o))??V(r)?.mods[0]??null);function d(e){if(e.tier===`required`)return;if(V(a).includes(e.mod_id)){P(a,V(a).filter(t=>t!==e.mod_id),!0);return}let t=[...V(a)];if(e.exclusive_group&&V(r)){let n=V(r).mods.filter(t=>t.exclusive_group===e.exclusive_group).map(e=>e.mod_id);t=t.filter(e=>!n.includes(e))}for(let n of e.requires??[])t.includes(n)||t.push(n);t.push(e.mod_id),P(a,t,!0)}function f(){$.modPackTargetEntryId=null,$.modPackManifest=null}rr(()=>{if(V(r))return queueMicrotask(()=>_s(V(n))),$.registerModalHandler(`mod-pack`,e=>e===`Cancel`?(f(),!0):e===`Up`||e===`Down`?vs(V(n),e===`Down`?1:-1):e===`Left`||e===`Right`?vs(V(n),is(e,X.isRtl)):e!==`Confirm`||bs(V(n)))});async function p(){V(r)&&V(i)&&(!V(l)||V(s))&&(await Q.deployModPack(V(i).entry_id,V(a),V(s)),f())}var m=Zi(),h=gn(m),g=e=>{var t=Bu(),i=F(t),m=F(i),h=F(m),g=F(h),_=I(g,!0),v=I(L(g,2),!0);A(h);var y=L(h,2),b=F(y),x=I(b,!0),S=I(L(b,2),!0);A(y),A(m);var C=L(m,2),w=F(C);q(w,21,()=>V(r).mods,e=>e.mod_id,(e,t)=>{let n=j(()=>V(a).includes(V(t).mod_id)),r=j(()=>V(u)?.mod_id===V(t).mod_id);var i=Nu();let s;var c=F(i),l=F(c);Xa(l);var f=I(L(l,2),!0);A(c);var p=L(c,2),m=F(p);let h;var g=I(m,!0),_=L(m,2),v=e=>{var t=Mu(),n=I(t,!0);R(e=>G(n,e),[()=>X.t(`modPack.saveImpact`)]),W(e,t)};K(_,e=>{V(t).save_impact&&e(v)}),A(p),A(i),R((e,a)=>{s=J(i,1,`mod-row svelte-1lzokyq`,null,s,{"is-inspected":V(r)}),Y(i,`data-testid`,`modpack-item-${V(t).mod_id}`),Qa(l,V(n)),l.disabled=V(t).tier===`required`,Y(l,`data-testid`,`modpack-check-${V(t).mod_id}`),G(f,e),h=J(m,1,`gvm-pill`,null,h,{"gvm-pill-accent":V(t).tier===`required`,"gvm-pill-success":V(t).tier===`recommended`}),G(g,a)},[()=>X.resolveLocalized(V(t).name),()=>X.t(`modPack.tiers.${V(t).tier}`)]),H(`click`,i,()=>P(o,V(t).mod_id,!0)),H(`focusin`,i,()=>P(o,V(t).mod_id,!0)),H(`change`,l,()=>d(V(t))),W(e,i)}),A(w);var T=L(w,2),E=F(T),ee=e=>{var t=Ru(),n=gn(t),r=I(n,!0),i=L(n,2),a=I(i,!0),o=L(i,2),s=F(o),c=F(s),l=I(c,!0),d=I(L(c,2),!0);A(s);var f=L(s,2),p=F(f),m=I(p,!0),h=I(L(p,2),!0);A(f);var g=L(f,2),_=e=>{var t=Pu(),n=I(F(t),!0);A(t),R(e=>G(n,e),[()=>X.t(`modPack.exclusiveGroup`,{group:V(u).exclusive_group})]),W(e,t)};K(g,e=>{V(u).exclusive_group&&e(_)});var v=L(g,2),y=e=>{var t=Pu(),n=I(F(t),!0);A(t),R(e=>G(n,e),[()=>X.t(`modPack.requiresMod`,{mod:V(u).requires.join(`, `)})]),W(e,t)};K(v,e=>{V(u).requires?.length&&e(y)}),A(o);var b=L(o,2),x=F(b),S=I(x,!0),C=L(x,2);q(C,20,()=>V(u).operations_summary,e=>e,(e,t)=>{var n=Fu(),r=I(n,!0);R(()=>G(r,t)),W(e,n)}),A(C),A(b);var w=L(b,2),T=e=>{var t=Lu(),n=F(t),r=I(n,!0),i=L(n,2),a=F(i);q(a,17,()=>V(u).metadata_additions.capabilities??[],e=>e.id,(e,t)=>{var n=Iu(),r=I(n,!0);R(e=>G(r,e),[()=>X.t(`gameSheet.capabilities.items.${V(t).id}`)]),W(e,n)});var o=L(a,2);q(o,17,()=>V(u).metadata_additions.languages??[],e=>e.locale,(e,t)=>{var n=Iu(),r=I(n,!0);R(()=>G(r,V(t).locale)),W(e,n)}),q(L(o,2),16,()=>V(u).metadata_additions.accessibility??[],e=>e,(e,t)=>{var n=Iu(),r=I(n,!0);R(e=>G(r,e),[()=>X.t(`gameSheet.accessibility.items.${t}`)]),W(e,n)}),A(i),A(t),R(e=>G(r,e),[()=>X.t(`modPack.metadataAdditions`)]),W(e,t)};K(w,e=>{V(u).metadata_additions&&e(T)}),R((e,t,n,i,o)=>{G(r,e),G(a,t),G(l,n),G(d,V(u).author),G(m,i),G(h,V(u).source_url),G(S,o)},[()=>X.resolveLocalized(V(u).name),()=>X.resolveLocalized(V(u).description),()=>X.t(`modPack.author`),()=>X.t(`modPack.sourceUrl`),()=>X.t(`modPack.operations`)]),W(e,t)};K(E,e=>{V(u)&&e(ee)}),A(T),A(C);var te=L(C,2),D=e=>{var t=zu(),n=F(t),i=F(n),a=I(i,!0),o=I(L(i,2),!0);A(n);var l=L(n,2),u=F(l);Xa(u);var d=I(L(u,2),!0);A(l),A(t),R((e,t,n)=>{G(a,e),G(o,t),G(d,n)},[()=>X.t(`modPack.versionMismatchTitle`),()=>X.t(`modPack.versionMismatchDesc`,{constraint:V(r).game_version_constraint,installed:V(c)}),()=>X.t(`modPack.forceApplyLabel`)]),ro(u,()=>V(s),e=>P(s,e)),W(e,t)};K(te,e=>{V(l)&&e(D)});var ne=L(te,2),re=F(ne),ie=I(re,!0),ae=L(re,2),oe=I(ae,!0);A(ne),A(i),A(t),so(t,e=>P(n,e),()=>V(n)),R((e,n,i,a,o,c)=>{Y(t,`aria-label`,e),G(_,V(r).volume_label),G(v,n),G(x,i),G(S,a),G(ie,o),ae.disabled=V(l)&&!V(s),G(oe,c)},[()=>X.t(`modPack.title`),()=>X.resolveLocalized(V(r).title),()=>X.t(`modPack.installedVersion`,{version:V(c)}),()=>X.t(`modPack.requiredVersion`,{constraint:V(r).game_version_constraint}),()=>X.t(`modPack.cancel`),()=>X.t(`modPack.applySelected`)]),H(`click`,re,f),H(`click`,ae,()=>void p()),W(e,t)};K(h,e=>{V(r)&&V(i)&&e(g)}),W(e,m),Ze()}Ri([`click`,`focusin`,`change`]);var Hu=U(`<div class="qr-panel svelte-e63ss3"><!> <div><strong> </strong> <p class="mono svelte-e63ss3">gvm://pair/192.168.1.42:49120?token=ephemeral</p></div></div>`),Uu=U(`<button type="button" class="gvm-btn"> </button>`),Wu=U(`<div class="qr-panel svelte-e63ss3"><!> <div><strong> </strong> <p class="mono svelte-e63ss3"> </p></div></div>`),Gu=U(`<section class="remote-card svelte-e63ss3"><div class="remote-head svelte-e63ss3"><div><div class="pill-row svelte-e63ss3"><span class="gvm-pill gvm-pill-accent"> </span> <span class="gvm-pill"> </span> <span> </span></div> <h3> </h3> <p class="mono svelte-e63ss3"> </p></div> <div class="remote-controls svelte-e63ss3"><label class="switch-label svelte-e63ss3"><input type="checkbox"/> <span> </span></label> <!></div></div> <p class="hint svelte-e63ss3"> </p> <!></section>`),Ku=U(`<div class="modal-backdrop svelte-e63ss3" data-testid="remotes-modal" role="dialog" aria-modal="true"><div class="modal-card svelte-e63ss3"><header class="modal-head svelte-e63ss3"><div><h2 class="svelte-e63ss3"> </h2> <p class="subtitle svelte-e63ss3"> </p></div> <div class="head-actions svelte-e63ss3"><button type="button" class="gvm-btn"> </button> <button type="button" class="gvm-btn" data-testid="close-remotes-btn"> </button></div></header> <div class="modal-body gvm-scroll svelte-e63ss3"><!> <div class="remotes-list svelte-e63ss3"></div></div></div></div>`);function qu(e,t){Xe(t,!0);let n=N(null),r=N(null),i=N(!1);rr(()=>{if($.showRemotes)return queueMicrotask(()=>_s(V(n))),$.registerModalHandler(`remotes`,e=>e===`Cancel`?($.showRemotes=!1,!0):e===`Up`||e===`Down`?vs(V(n),e===`Down`?1:-1):e===`Left`||e===`Right`?vs(V(n),is(e,X.isRtl)):e!==`Confirm`||bs(V(n)))});let a=j(()=>$.snapshot.remotes.find(e=>e.id===V(r))??null);var o=Zi(),s=gn(o),c=e=>{var t=Ku(),o=F(t),s=F(o),c=F(s),l=F(c),u=I(l,!0),d=I(L(l,2),!0);A(c);var f=L(c,2),p=F(f),m=I(p,!0),h=L(p,2),g=I(h,!0);A(f),A(s);var _=L(s,2),v=F(_),y=e=>{var t=Hu(),n=F(t);{let e=j(()=>X.t(`remotes.lanOnboarding`));Ds(n,{value:`gvm://pair/192.168.1.42:49120?token=ephemeral-phase0`,size:140,get label(){return V(e)}})}var r=L(n,2),i=I(F(r),!0);xe(2),A(r),A(t),R(e=>G(i,e),[()=>X.t(`remotes.lanOnboarding`)]),W(e,t)};K(v,e=>{V(i)&&e(y)});var b=L(v,2);q(b,21,()=>$.snapshot.remotes,e=>e.id,(e,t)=>{var n=Gu(),i=F(n),o=F(i),s=F(o),c=F(s),l=I(c,!0),u=L(c,2),d=I(u,!0),f=L(u,2);let p;var m=I(f,!0);A(s);var h=L(s,2),g=I(h,!0),_=I(L(h,2),!0);A(o);var v=L(o,2),y=F(v),b=F(y);Xa(b);var x=I(L(b,2),!0);A(y);var S=L(y,2),C=e=>{var n=Uu(),i=I(n,!0);R(e=>{Y(n,`data-testid`,`show-recovery-qr-${V(t).id}`),G(i,e)},[()=>X.t(`remotes.showRecoveryQr`)]),H(`click`,n,()=>P(r,V(r)===V(t).id?null:V(t).id,!0)),W(e,n)};K(S,e=>{V(t).encrypted&&e(C)}),A(v),A(i);var w=L(i,2),T=I(w,!0),E=L(w,2),ee=e=>{var n=Wu(),r=F(n);{let e=j(()=>`gvm-e2ee://recover/${V(t).id}/${V(t).recovery_key_fingerprint}`),n=j(()=>X.t(`remotes.recoveryTitle`,{name:V(t).name}));Ds(r,{get value(){return V(e)},size:136,get label(){return V(n)}})}var i=L(r,2),a=F(i),o=I(a,!0),s=I(L(a,2),!0);A(i),A(n),R(e=>{Y(n,`data-testid`,`recovery-qr-panel-${V(t).id}`),G(o,e),G(s,V(t).recovery_key_fingerprint)},[()=>X.t(`remotes.recoveryTitle`,{name:V(t).name})]),W(e,n)};K(E,e=>{V(t).encrypted&&V(a)?.id===V(t).id&&e(ee)}),A(n),R((e,r,i,a,o)=>{Y(n,`data-testid`,`remote-card-${V(t).id}`),G(l,e),G(d,r),p=J(f,1,`gvm-pill`,null,p,{"gvm-pill-success":V(t).status===`connected`,"gvm-pill-warning":V(t).status===`retry_queued`}),G(m,i),G(g,V(t).name),G(_,V(t).endpoint),Qa(b,V(t).encrypted),Y(b,`data-testid`,`remote-encrypt-toggle-${V(t).id}`),G(x,a),G(T,o)},[()=>X.t(`remotes.roles.${V(t).role}`),()=>V(t).provider.toUpperCase(),()=>V(t).status===`connected`?X.t(`remotes.statusConnected`):V(t).status===`retry_queued`?X.t(`remotes.statusRetry`):X.t(`remotes.statusDisabled`),()=>X.t(`remotes.encryption`),()=>V(t).encrypted?X.t(`remotes.encryptionOnHint`):X.t(`remotes.encryptionOffHint`)]),H(`change`,b,()=>void Q.toggleRemoteEncryption(V(t).id)),W(e,n)}),A(b),A(_),A(o),A(t),so(t,e=>P(n,e),()=>V(n)),R((e,n,r,i,a)=>{Y(t,`aria-label`,e),G(u,n),G(d,r),G(m,i),G(g,a)},[()=>X.t(`remotes.title`),()=>X.t(`remotes.title`),()=>X.t(`remotes.subtitle`),()=>X.t(`remotes.lanOnboarding`),()=>X.t(`remotes.close`)]),H(`click`,p,()=>P(i,!V(i))),H(`click`,h,()=>$.showRemotes=!1),W(e,t)};K(s,e=>{$.showRemotes&&e(c)}),W(e,o),Ze()}Ri([`click`,`change`]);var Ju=U(`<div class="modal-backdrop svelte-14ocgg4" data-testid="save-conflict-modal" role="dialog" aria-modal="true"><div class="modal-card svelte-14ocgg4"><header class="modal-head svelte-14ocgg4"><span class="gvm-pill gvm-pill-warning"> </span> <h2 class="svelte-14ocgg4"> </h2> <p class="subtitle svelte-14ocgg4"> </p></header> <div class="compare-grid svelte-14ocgg4"><section class="copy-card svelte-14ocgg4"><h3 class="svelte-14ocgg4"> </h3> <dl class="svelte-14ocgg4"><div><dt class="svelte-14ocgg4"> </dt> <dd class="svelte-14ocgg4"> </dd></div> <div><dt class="svelte-14ocgg4"> </dt> <dd class="svelte-14ocgg4"> </dd></div> <div><dt class="svelte-14ocgg4"> </dt> <dd class="svelte-14ocgg4"> </dd></div> <div><dt class="svelte-14ocgg4"> </dt> <dd class="svelte-14ocgg4"> </dd></div></dl> <button type="button" class="gvm-btn gvm-btn-primary" data-testid="conflict-use-local-btn"> </button></section> <section class="copy-card svelte-14ocgg4"><h3 class="svelte-14ocgg4"> </h3> <dl class="svelte-14ocgg4"><div><dt class="svelte-14ocgg4"> </dt> <dd class="svelte-14ocgg4"> </dd></div> <div><dt class="svelte-14ocgg4"> </dt> <dd class="svelte-14ocgg4"> </dd></div> <div><dt class="svelte-14ocgg4"> </dt> <dd class="svelte-14ocgg4"> </dd></div> <div><dt class="svelte-14ocgg4"> </dt> <dd class="svelte-14ocgg4"> </dd></div></dl> <button type="button" class="gvm-btn gvm-btn-primary" data-testid="conflict-use-cloud-btn"> </button></section></div> <footer class="modal-foot svelte-14ocgg4"><p class="archive-note svelte-14ocgg4"> </p> <button type="button" class="gvm-btn"> </button></footer></div></div>`);function Yu(e,t){Xe(t,!0);let n=N(null),r=j(()=>$.activeConflict);rr(()=>{if(V(r))return queueMicrotask(()=>_s(V(n))),$.registerModalHandler(`save-conflict`,e=>e===`Cancel`?($.activeConflict=null,!0):e===`Up`||e===`Down`?vs(V(n),e===`Down`?1:-1):e===`Left`||e===`Right`?vs(V(n),is(e,X.isRtl)):e!==`Confirm`||bs(V(n)))});async function i(e){V(r)&&(await Q.resolveSaveConflict(V(r).entry_id,e),$.activeConflict=null)}var a=Zi(),o=gn(a),s=e=>{var t=Ju(),a=F(t),o=F(a),s=F(o),c=I(s,!0),l=L(s,2),u=I(l,!0),d=I(L(l,2),!0);A(o);var f=L(o,2),p=F(f),m=F(p),h=I(m,!0),g=L(m,2),_=F(g),v=F(_),y=I(v,!0),b=I(L(v,2),!0);A(_);var x=L(_,2),S=F(x),C=I(S,!0),w=I(L(S,2),!0);A(x);var T=L(x,2),E=F(T),ee=I(E,!0),te=I(L(E,2),!0);A(T);var D=L(T,2),ne=F(D),re=I(ne,!0),ie=I(L(ne,2),!0);A(D),A(g);var ae=L(g,2),oe=I(ae,!0);A(p);var se=L(p,2),ce=F(se),le=I(ce,!0),ue=L(ce,2),de=F(ue),fe=F(de),pe=I(fe,!0),me=I(L(fe,2),!0);A(de);var he=L(de,2),ge=F(he),_e=I(ge,!0),O=I(L(ge,2),!0);A(he);var ve=L(he,2),k=F(ve),ye=I(k,!0),be=I(L(k,2),!0);A(ve);var xe=L(ve,2),Se=F(xe),Ce=I(Se,!0),we=I(L(Se,2),!0);A(xe),A(ue);var Te=L(ue,2),Ee=I(Te,!0);A(se),A(f);var De=L(f,2),Oe=F(De),ke=I(Oe,!0),Ae=L(Oe,2),je=I(Ae,!0);A(De),A(a),A(t),so(t,e=>P(n,e),()=>V(n)),R((e,n,i,a,o,s,l,f,p,m,g,_,v,x,S,T,E,D,ne,ae,se,ce)=>{Y(t,`aria-label`,e),G(c,n),G(u,i),G(d,a),G(h,o),G(y,s),G(b,l),G(C,f),G(w,V(r).local.device_id),G(ee,p),G(te,m),G(re,g),G(ie,V(r).local.file_count),G(oe,_),G(le,v),G(pe,x),G(me,S),G(_e,T),G(O,V(r).cloud.device_id),G(ye,E),G(be,D),G(Ce,ne),G(we,V(r).cloud.file_count),G(Ee,ae),G(ke,se),G(je,ce)},[()=>X.t(`saveConflict.title`),()=>X.t(`nav.syncWarning`),()=>X.t(`saveConflict.title`),()=>X.t(`saveConflict.subtitle`,{remote:V(r).remote_name,game:V(r).game_title}),()=>X.t(`saveConflict.localCopy`),()=>X.t(`saveConflict.timestamp`),()=>ec(V(r).local.timestamp),()=>X.t(`saveConflict.deviceId`),()=>X.t(`saveConflict.size`),()=>Zs(V(r).local.size_bytes),()=>X.t(`saveConflict.fileCount`),()=>X.t(`saveConflict.useLocal`),()=>X.t(`saveConflict.cloudCopy`,{remote:V(r).remote_name}),()=>X.t(`saveConflict.timestamp`),()=>ec(V(r).cloud.timestamp),()=>X.t(`saveConflict.deviceId`),()=>X.t(`saveConflict.size`),()=>Zs(V(r).cloud.size_bytes),()=>X.t(`saveConflict.fileCount`),()=>X.t(`saveConflict.useCloud`),()=>X.t(`saveConflict.archiveNotice`),()=>X.t(`saveConflict.cancel`)]),H(`click`,ae,()=>void i(`local`)),H(`click`,Te,()=>void i(`cloud`)),H(`click`,Ae,()=>$.activeConflict=null),W(e,t)};K(o,e=>{V(r)&&e(s)}),W(e,a),Ze()}Ri([`click`]);var Xu=U(`<button type="button"> </button>`),Zu=U(`<span class="gvm-pill gvm-pill-accent"> </span>`),Qu=U(`<button type="button" class="gvm-btn"> </button>`),$u=U(`<button type="button" class="gvm-btn gvm-btn-danger"> </button>`),ed=U(`<section class="setting-card svelte-fs0tlv"><div class="card-row svelte-fs0tlv"><div><div class="title-line svelte-fs0tlv"><strong> </strong> <!></div> <p class="mono svelte-fs0tlv"> </p> <p class="muted svelte-fs0tlv"> </p> <p class="muted svelte-fs0tlv"> </p></div> <div class="card-actions svelte-fs0tlv"><!> <!></div></div></section>`),td=U(`<div class="card-row svelte-fs0tlv"><span class="mono svelte-fs0tlv"> </span> <!></div>`),nd=U(`<div class="sec-stack svelte-fs0tlv"></div>`),rd=U(`<section class="setting-card svelte-fs0tlv" data-testid="volume-scan-folders-card"><div class="card-row svelte-fs0tlv"><div><strong> </strong> <p class="muted svelte-fs0tlv"> </p></div> <div class="card-actions svelte-fs0tlv"><button type="button" class="gvm-btn gvm-btn-primary" data-testid="settings-scan-volumes-btn"> </button></div></div> <!></section>`),id=U(`<div class="sec-stack svelte-fs0tlv"><span class="gvm-pill"> </span> <!> <!></div>`),ad=U(`<option> </option>`),od=U(`<span class="gvm-pill gvm-pill-success" data-testid="rtl-active-badge"> </span>`),sd=U(`<div class="sec-stack svelte-fs0tlv"><div class="setting-card svelte-fs0tlv"><label class="field-col svelte-fs0tlv" for="locale-select"><strong> </strong> <select id="locale-select" class="ctrl-select svelte-fs0tlv" data-testid="locale-selector"><option> </option><!></select></label> <div class="pill-line svelte-fs0tlv"><span class="gvm-pill gvm-pill-accent"> </span> <!></div></div></div>`),cd=U(`<span class="gvm-pill gvm-pill-info"> </span>`),ld=U(`<p class="warning-text svelte-fs0tlv" data-testid="reduced-motion-autoplay-lock"> </p>`),ud=U(`<div class="sec-stack svelte-fs0tlv"><div class="setting-card svelte-fs0tlv"><label class="slider-row svelte-fs0tlv"><div class="slider-head svelte-fs0tlv"><strong> </strong> <span> </span></div> <input type="range" min="0" max="1" step="0.05"/></label> <label class="slider-row svelte-fs0tlv"><div class="slider-head svelte-fs0tlv"><strong> </strong> <span> </span></div> <input type="range" min="0" max="1" step="0.05"/></label> <!></div> <div class="setting-card svelte-fs0tlv"><label class="field-col svelte-fs0tlv" for="autoplay-select"><strong> </strong> <select id="autoplay-select" class="ctrl-select svelte-fs0tlv" data-testid="trailer-autoplay-select"><option> </option><option> </option><option> </option></select></label> <!> <p class="muted svelte-fs0tlv"> </p></div></div>`),dd=U(`<div class="sec-stack svelte-fs0tlv"><div class="setting-card svelte-fs0tlv"><label class="check-row svelte-fs0tlv"><div><strong> </strong> <p class="muted svelte-fs0tlv"> </p></div> <input type="checkbox"/></label></div> <div class="setting-card svelte-fs0tlv"><strong> </strong> <p class="muted svelte-fs0tlv"> </p></div></div>`),fd=U(`<div class="sec-stack svelte-fs0tlv"><div class="setting-card svelte-fs0tlv"><label class="field-col svelte-fs0tlv" for="text-scale-select"><strong> </strong> <select id="text-scale-select" class="ctrl-select svelte-fs0tlv"><option> </option><option> </option><option> </option></select></label> <label class="check-row svelte-fs0tlv"><strong> </strong> <input type="checkbox" data-testid="high-contrast-toggle"/></label> <label class="check-row svelte-fs0tlv"><strong> </strong> <input type="checkbox" data-testid="reduced-motion-toggle"/></label></div></div>`),pd=U(`<div class="sec-stack svelte-fs0tlv"><div class="setting-card svelte-fs0tlv"><strong> </strong> <p class="mono svelte-fs0tlv"> </p> <strong> </strong> <p class="muted svelte-fs0tlv"> </p> <button type="button" class="gvm-btn gvm-btn-primary" data-testid="open-remotes-wizard-btn"> </button></div></div>`),md=U(`<li class="mono svelte-fs0tlv"> </li>`),hd=U(`<span class="gvm-pill gvm-pill-success"> </span>`),gd=U(`<pre class="diag-preview svelte-fs0tlv" data-testid="diagnostics-preview"> </pre>`),_d=U(`<div class="sec-stack svelte-fs0tlv"><div class="setting-card svelte-fs0tlv"><strong> </strong> <p class="muted svelte-fs0tlv"> </p> <strong> </strong> <ul class="diag-list svelte-fs0tlv"></ul> <strong> </strong> <div class="pill-line svelte-fs0tlv"></div> <button type="button" class="gvm-btn gvm-btn-primary" data-testid="export-diagnostics-btn"> </button> <p class="muted svelte-fs0tlv"> </p> <p class="muted svelte-fs0tlv"> </p> <!></div></div>`),vd=U(`<div class="settings-backdrop svelte-fs0tlv" data-testid="settings-overlay" role="dialog" aria-modal="true"><div class="settings-panel svelte-fs0tlv"><header class="settings-head svelte-fs0tlv"><h2 class="svelte-fs0tlv"> </h2> <button type="button" class="gvm-btn" data-testid="close-settings-btn"> </button></header> <div class="settings-grid svelte-fs0tlv"><nav class="settings-sidebar svelte-fs0tlv"></nav> <div class="settings-body gvm-scroll svelte-fs0tlv"><!></div></div></div></div>`);function yd(e,t){Xe(t,!0);let n=[`libraries`,`language`,`audioMedia`,`updates`,`accessibility`,`saves`,`diagnostics`],r=N(null),i=N(null);rr(()=>{if($.showSettings)return queueMicrotask(()=>_s(V(r))),$.registerModalHandler(`settings`,e=>{if(e===`Cancel`)return $.showSettings=!1,!0;if(e===`PrevTab`||e===`NextTab`){let t=n.indexOf($.settingsSection);return $.settingsSection=n[(t+(e===`NextTab`?1:-1)+n.length)%n.length],Z.playSfx(`focus`),!0}return e===`Up`||e===`Down`?vs(V(r),e===`Down`?1:-1):e===`Left`||e===`Right`?ys(V(r),is(e,X.isRtl)):e!==`Confirm`||bs(V(r))})});let a=j(()=>$.snapshot.settings);var o=Zi(),s=gn(o),c=e=>{var t=vd(),o=F(t),s=F(o),c=F(s),l=I(c,!0),u=L(c,2),d=I(u,!0);A(s);var f=L(s,2),p=F(f);q(p,20,()=>n,e=>e,(e,t)=>{var n=Xu();let r;var i=I(n,!0);R(e=>{r=J(n,1,`side-item svelte-fs0tlv`,null,r,{"is-active":$.settingsSection===t}),Y(n,`data-testid`,`settings-nav-${t}`),G(i,e)},[()=>X.t(`settings.sections.${t}`)]),H(`click`,n,()=>$.settingsSection=t),W(e,n)}),A(p);var m=L(p,2),h=F(m),g=e=>{var t=id(),n=F(t),r=I(n,!0),i=L(n,2);q(i,17,()=>$.snapshot.libraries,e=>e.id,(e,t)=>{var n=ed(),r=F(n),i=F(r),a=F(i),o=F(a),s=I(o,!0),c=L(o,2),l=e=>{var t=Zu(),n=I(t,!0);R(e=>G(n,e),[()=>X.t(`settings.libraries.defaultBadge`)]),W(e,t)};K(c,e=>{V(t).is_default&&e(l)}),A(a);var u=L(a,2),d=I(u,!0),f=L(u,2),p=I(f,!0),m=I(L(f,2),!0);A(i);var h=L(i,2),g=F(h),_=e=>{var n=Qu(),r=I(n,!0);R(e=>G(r,e),[()=>X.t(`settings.libraries.setDefault`)]),H(`click`,n,()=>void Q.setDefaultLibrary(V(t).id)),W(e,n)};K(g,e=>{V(t).is_default||e(_)});var v=L(g,2),y=e=>{var n=$u(),r=I(n);R((e,i)=>{Y(n,`data-testid`,`clear-staging-${V(t).id}`),G(r,`${e??``}
                          (${i??``})`)},[()=>X.t(`settings.libraries.clearStaging`),()=>Zs(V(t).retained_staging_bytes)]),H(`click`,n,()=>void Q.clearLibraryStaging(V(t).id)),W(e,n)};K(v,e=>{V(t).retained_staging_bytes>0&&e(y)}),A(h),A(r),A(n),R((e,r)=>{Y(n,`data-testid`,`library-loc-${V(t).id}`),G(s,V(t).name),G(d,V(t).path),G(p,e),G(m,r)},[()=>X.t(`settings.libraries.freeSpace`,{free:Zs(V(t).free_bytes),total:Zs(V(t).total_bytes)}),()=>X.t(`settings.libraries.modStore`,{path:V(t).mod_store_path})]),W(e,n)});var o=L(i,2),s=e=>{var t=rd(),n=F(t),r=F(n),i=F(r),o=I(i,!0),s=I(L(i,2),!0);A(r);var c=L(r,2),l=F(c),u=I(l,!0);A(c),A(n);var d=L(n,2),f=e=>{var t=nd();q(t,20,()=>V(a).scan_paths??[],e=>e,(e,t)=>{var n=td(),r=F(n),i=I(r,!0),a=L(r,2),o=e=>{var n=Qu(),r=I(n,!0);R(e=>G(r,e),[()=>X.t(`settings.libraries.removeScanPath`)]),H(`click`,n,()=>void Q.removeScanPath?.(t)),W(e,n)};K(a,e=>{Q.removeScanPath&&e(o)}),A(n),R(()=>G(i,t)),W(e,n)}),A(t),W(e,t)};K(d,e=>{(V(a).scan_paths??[]).length>0&&e(f)}),A(t),R((e,t,n)=>{G(o,e),G(s,t),G(u,n)},[()=>X.t(`settings.libraries.volumeFoldersTitle`),()=>X.t(`settings.libraries.volumeFoldersHint`),()=>X.t(`settings.libraries.scanVolumesBtn`)]),H(`click`,l,()=>void Q.pickAndScanVolumeFolder?.()),W(e,t)};K(o,e=>{Q.pickAndScanVolumeFolder&&e(s)}),A(t),R(e=>G(r,e),[()=>X.t(`settings.libraries.safetyMargin`,{size:Zs(V(a).safety_margin_bytes,0)})]),W(e,t)},_=e=>{var t=sd(),n=F(t),r=F(n),i=F(r),o=I(i,!0),s=L(i,2),c=F(s),l=I(c,!0);c.value=c.__value=`auto`,q(L(c),17,()=>Co,e=>e.code,(e,t)=>{var n=ad(),r=I(n),i={};R(()=>{G(r,`${V(t).endonym??``} (${V(t).code??``})`),i!==(i=V(t).code)&&(n.value=(n.__value=i)??``)}),W(e,n)}),A(s);var u;Ua(s),A(r);var d=L(r,2),f=F(d),p=I(f,!0),m=L(f,2),h=e=>{var t=od(),n=I(t,!0);R(e=>G(n,e),[()=>X.t(`settings.language.rtlActive`)]),W(e,t)};K(m,e=>{X.isRtl&&e(h)}),A(d),A(n),A(t),R((e,t,n)=>{G(o,e),G(l,t),u!==(u=V(a).locale)&&(s.value=(s.__value=u)??``,Ha(s,u)),G(p,n)},[()=>X.t(`settings.language.selectorLabel`),()=>X.t(`settings.language.autoSystem`),()=>X.t(`settings.language.currentEffective`,{locale:X.effectiveLocale})]),H(`change`,s,e=>void Q.updateSettings({locale:e.currentTarget.value})),W(e,t)},v=e=>{var t=ud(),n=F(t),r=F(n),i=F(r),o=F(i),s=I(o,!0),c=I(L(o,2),!0);A(i);var l=L(i,2);Xa(l),A(r);var u=L(r,2),d=F(u),f=F(d),p=I(f,!0),m=I(L(f,2),!0);A(d);var h=L(d,2);Xa(h),A(u);var g=L(u,2),_=e=>{var t=cd(),n=I(t,!0);R(e=>G(n,e),[()=>X.t(`settings.audioMedia.bgmSuppressed`,{reason:$.audioState.suppressedReasons.join(`, `)})]),W(e,t)};K(g,e=>{$.audioState.isSuppressed&&e(_)}),A(n);var v=L(n,2),y=F(v),b=F(y),x=I(b,!0),S=L(b,2),C=F(S),w=I(C,!0);C.value=C.__value=`off`;var T=L(C),E=I(T,!0);T.value=T.__value=`muted`;var ee=L(T),te=I(ee,!0);ee.value=ee.__value=`with_audio`,A(S);var D;Ua(S),A(y);var ne=L(y,2),re=e=>{var t=ld(),n=I(t,!0);R(e=>G(n,e),[()=>X.t(`settings.audioMedia.reducedMotionLock`)]),W(e,t)};K(ne,e=>{V(a).reduced_motion&&e(re)});var ie=I(L(ne,2));A(v),A(t),R((e,t,n,r,i,o,u,d,f,g)=>{G(s,e),G(c,t),Za(l,V(a).bgm_volume),G(p,n),G(m,r),Za(h,V(a).sfx_volume),G(x,i),S.disabled=V(a).reduced_motion,G(w,o),G(E,u),G(te,d),D!==(D=V(a).trailer_autoplay)&&(S.value=(S.__value=D)??``,Ha(S,D)),G(ie,`${f??``}:
                  ${g??``}`)},[()=>X.t(`settings.audioMedia.bgmVolume`),()=>Qs(V(a).bgm_volume),()=>X.t(`settings.audioMedia.sfxVolume`),()=>Qs(V(a).sfx_volume),()=>X.t(`settings.audioMedia.trailerAutoplay`),()=>X.t(`settings.audioMedia.autoplayOff`),()=>X.t(`settings.audioMedia.autoplayMuted`),()=>X.t(`settings.audioMedia.autoplayAudio`),()=>X.t(`settings.audioMedia.galleryLruCap`),()=>Zs(V(a).gallery_lru_budget_bytes,0)]),H(`input`,l,e=>void Q.updateSettings({bgm_volume:Number(e.currentTarget.value)})),H(`input`,h,e=>void Q.updateSettings({sfx_volume:Number(e.currentTarget.value)})),H(`change`,S,e=>void Q.updateSettings({trailer_autoplay:e.currentTarget.value})),W(e,t)},y=e=>{var t=dd(),n=F(t),r=F(n),i=F(r),o=F(i),s=I(o,!0),c=I(L(o,2),!0);A(i);var l=L(i,2);Xa(l),A(r),A(n);var u=L(n,2),d=F(u),f=I(d,!0),p=I(L(d,2),!0);A(u),A(t),R((e,t,n,r)=>{G(s,e),G(c,t),Qa(l,V(a).unattended_supplements),G(f,n),G(p,r)},[()=>X.t(`settings.updates.unattended`),()=>X.t(`settings.updates.unattendedDesc`),()=>X.t(`settings.updates.appUpdates`),()=>X.t(`settings.updates.appUpdatesDesc`)]),H(`change`,l,e=>void Q.updateSettings({unattended_supplements:e.currentTarget.checked})),W(e,t)},b=e=>{var t=fd(),n=F(t),r=F(n),i=F(r),o=I(i,!0),s=L(i,2),c=F(s),l=I(c,!0);c.value=c.__value=`normal`;var u=L(c),d=I(u,!0);u.value=u.__value=`large`;var f=L(u),p=I(f,!0);f.value=f.__value=`xlarge`,A(s);var m;Ua(s),A(r);var h=L(r,2),g=F(h),_=I(g,!0),v=L(g,2);Xa(v),A(h);var y=L(h,2),b=F(y),x=I(b,!0),S=L(b,2);Xa(S),A(y),A(n),A(t),R((e,t,n,r,i,c)=>{G(o,e),G(l,t),G(d,n),G(p,r),m!==(m=V(a).text_scale)&&(s.value=(s.__value=m)??``,Ha(s,m)),G(_,i),Qa(v,V(a).high_contrast),G(x,c),Qa(S,V(a).reduced_motion)},[()=>X.t(`settings.accessibility.textScale`),()=>X.t(`settings.accessibility.scaleNormal`),()=>X.t(`settings.accessibility.scaleLarge`),()=>X.t(`settings.accessibility.scaleXlarge`),()=>X.t(`settings.accessibility.highContrast`),()=>X.t(`settings.accessibility.reducedMotion`)]),H(`change`,s,e=>void Q.updateSettings({text_scale:e.currentTarget.value})),H(`change`,v,e=>void Q.updateSettings({high_contrast:e.currentTarget.checked})),H(`change`,S,e=>void Q.updateSettings({reduced_motion:e.currentTarget.checked})),W(e,t)},x=e=>{var t=pd(),n=F(t),r=F(n),i=I(r,!0),o=L(r,2),s=I(o,!0),c=L(o,2),l=I(c,!0),u=L(c,2),d=I(u,!0),f=L(u,2),p=I(f,!0);A(n),A(t),R((e,t,n,r)=>{G(i,e),G(s,V(a).save_vault_root),G(l,t),G(d,n),G(p,r)},[()=>X.t(`settings.saves.vaultRoot`),()=>X.t(`settings.saves.sizeWarning`),()=>X.t(`settings.saves.sizeWarningDesc`),()=>X.t(`settings.saves.openRemotes`)]),H(`click`,f,()=>$.showRemotes=!0),W(e,t)},S=e=>{var t=_d(),n=F(t),r=F(n),o=I(r,!0),s=L(r,2),c=I(s,!0),l=L(s,2),u=I(l,!0),d=L(l,2);q(d,21,()=>$.snapshot.diagnostics.optical_drives,e=>e.id,(e,t)=>{var n=md(),r=I(n);R(()=>G(r,`${V(t).id??``} — ${V(t).model??``} (${V(t).bus??``})`)),W(e,n)}),A(d);var f=L(d,2),p=I(f,!0),m=L(f,2);q(m,21,()=>$.snapshot.diagnostics.sidecars,e=>e.name,(e,t)=>{var n=hd(),r=I(n);R(()=>G(r,`${V(t).name??``} ${V(t).version??``} (${V(t).license??``})`)),W(e,n)}),A(m);var h=L(m,2),g=I(h,!0),_=L(h,2),v=I(_,!0),y=L(_,2),b=I(y,!0),x=L(y,2),S=e=>{var t=gd(),n=I(t);R(()=>G(n,`${V(i).filename??``}
${V(i).contentPreview??``}`)),W(e,t)};K(x,e=>{V(i)&&e(S)}),A(n),A(t),R((e,t,n,r,i,a,s)=>{G(o,e),G(c,t),G(u,n),G(p,r),G(g,i),G(v,a),G(b,s)},[()=>X.t(`settings.diagnostics.portableMode`),()=>V(a).portable_mode?X.t(`settings.diagnostics.portableActive`):X.t(`settings.diagnostics.portableInactive`),()=>X.t(`settings.diagnostics.opticalDrives`),()=>X.t(`settings.diagnostics.sidecars`),()=>X.t(`settings.diagnostics.exportBtn`),()=>X.t(`settings.diagnostics.redactionNote`),()=>X.t(`settings.diagnostics.byoNotice`)]),H(`click`,h,async()=>{P(i,await Q.exportDiagnosticBundle(),!0)}),W(e,t)};K(h,e=>{$.settingsSection===`libraries`?e(g):$.settingsSection===`language`?e(_,1):$.settingsSection===`audioMedia`?e(v,2):$.settingsSection===`updates`?e(y,3):$.settingsSection===`accessibility`?e(b,4):$.settingsSection===`saves`?e(x,5):e(S,-1)}),A(m),A(f),A(o),A(t),so(t,e=>P(r,e),()=>V(r)),R((e,n,r,i)=>{Y(t,`aria-label`,e),G(l,n),G(d,r),Y(p,`aria-label`,i)},[()=>X.t(`settings.title`),()=>X.t(`settings.title`),()=>X.t(`common.close`),()=>X.t(`settings.title`)]),H(`click`,u,()=>$.showSettings=!1),W(e,t)};K(s,e=>{$.showSettings&&e(c)}),W(e,o),Ze()}Ri([`click`,`change`,`input`]);var bd=U(`<button type="button" class="gvm-btn toast-btn svelte-1km14sj"> </button>`),xd=U(`<div data-testid="toast-item"><span class="toast-text svelte-1km14sj"> </span> <!></div>`),Sd=U(`<aside class="toast-stack svelte-1km14sj" aria-live="polite"></aside>`);function Cd(e,t){Xe(t,!0);var n=Zi(),r=gn(n),i=e=>{var t=Sd();q(t,21,()=>$.toasts,e=>e.id,(e,t)=>{var n=xd(),r=F(n),i=I(r,!0),a=L(r,2),o=e=>{var n=bd(),r=I(n,!0);R(()=>G(r,V(t).action.label)),H(`click`,n,()=>{$.openLibrary(V(t).action?.volumeId??null),$.dismissToast(V(t).id)}),W(e,n)};K(a,e=>{V(t).action?.volumeId&&e(o)}),A(n),R(()=>{J(n,1,`toast-card tone-${V(t).tone}`,`svelte-1km14sj`),G(i,V(t).text)}),W(e,n)}),A(t),W(e,t)};K(r,e=>{$.toasts.length>0&&e(i)}),W(e,n),Ze()}Ri([`click`]);var wd=U(`<span class="dev-sep svelte-1h259us" aria-hidden="true">·</span>`),Td=U(`<span class="svelte-1h259us"> </span>`),Ed=U(`<!> <span class="dev-item svelte-1h259us"><!> <!></span>`,1),Dd=U(`<span class="devices-cluster svelte-1h259us" data-testid="mounted-count-pill"></span>`),Od=U(`<button type="button" class="save-sync-pill is-warning svelte-1h259us"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="svelte-1h259us"><path d="M5 4h11l3 3v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"></path><path d="M8 4v5h7V4"></path><line x1="12" y1="12" x2="12" y2="15.5"></line><circle cx="12" cy="18" r="0.8" fill="currentColor"></circle></svg> <span> </span></button>`),kd=U(`<span class="save-sync-pill is-offline svelte-1h259us"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="svelte-1h259us"><path d="M5 4h11l3 3v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"></path><path d="M8 4v5h7V4"></path><line x1="9" y1="15.5" x2="15" y2="15.5"></line></svg> <span> </span></span>`),Ad=U(`<span class="save-sync-pill svelte-1h259us"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="svelte-1h259us"><path d="M5 4h11l3 3v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"></path><path d="M8 4v5h7V4"></path><path d="m9 15.2 2 2 4.2-4.2"></path></svg> <span> </span></span>`),jd=U(`<button type="button" class="devtools-btn svelte-1h259us" data-testid="devtools-trigger"><!></button>`),Md=U(`<header class="topbar svelte-1h259us"><div class="topbar-start svelte-1h259us"><nav class="os-tabs svelte-1h259us"><div class="os-tab-indicator svelte-1h259us" aria-hidden="true"></div> <button type="button"> </button> <button type="button"> <span class="cnt svelte-1h259us" aria-hidden="true"> </span></button></nav></div> <div class="topbar-end svelte-1h259us"><!> <!> <!> <button type="button" class="os-gear-btn svelte-1h259us" data-testid="settings-trigger"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true" class="svelte-1h259us"><rect x="4" y="4" width="6.5" height="6.5" rx="2"></rect><rect x="13.5" y="4" width="6.5" height="6.5" rx="2"></rect><rect x="4" y="13.5" width="6.5" height="6.5" rx="2"></rect><circle cx="16.75" cy="16.75" r="3.25"></circle></svg></button> <time class="os-clock svelte-1h259us"> </time></div></header>`);function Nd(e,t){Xe(t,!0);let n=N(``),r=N(void 0),i=N(void 0),a=N(0),o=N(0),s=j(()=>{let e={bluray:0,dvd:0,cd:0,storage:0};for(let t of $.mountedVolumes)e[rl(t.media_class,t.transport)]+=1;return[`bluray`,`dvd`,`cd`,`storage`].filter(t=>e[t]>0).map(t=>({kind:t,count:e[t]}))});function c(e){return e===`bluray`?X.t(`nav.mediaBluray`):e===`dvd`?X.t(`nav.mediaDvd`):e===`cd`?X.t(`nav.mediaCd`):X.t(`nav.mediaStorage`)}function l(){let e=$.activeSurface===`home`?V(r):V(i);e&&(P(a,e.offsetLeft,!0),P(o,e.offsetWidth,!0))}rr(()=>{$.activeSurface,X.effectiveLocale,$.snapshot.titles.length;let e=requestAnimationFrame(l);return window.addEventListener(`resize`,l),()=>{cancelAnimationFrame(e),window.removeEventListener(`resize`,l)}}),rr(()=>{let e=()=>{P(n,new Intl.DateTimeFormat(X.effectiveLocale,{hour:`2-digit`,minute:`2-digit`}).format(new Date),!0)};e();let t=setInterval(e,15e3);return()=>clearInterval(t)});var u=Md(),d=F(u),f=F(d),p=F(f);let m;var h=L(p,2);let g;var _=I(h,!0);so(h,e=>P(r,e),()=>V(r));var v=L(h,2);let y;var b=F(v),x=I(L(b),!0);A(v),so(v,e=>P(i,e),()=>V(i)),A(f),A(d);var S=L(d,2),C=F(S),w=e=>{var t=Dd();q(t,23,()=>V(s),e=>e.kind,(e,t,n)=>{var r=Ed(),i=gn(r),a=e=>{W(e,wd())};K(i,e=>{V(n)>0&&e(a)});var o=L(i,2),s=F(o),l=e=>{var n=Td(),r=I(n,!0);R(()=>G(r,V(t).count)),W(e,n)};K(s,e=>{V(t).count>1&&e(l)});var u=L(s,2);{let e=j(()=>c(V(t).kind));cl(u,{get kind(){return V(t).kind},get label(){return V(e)},class:`top-dev-ico`})}A(o),R(e=>Y(o,`title`,e),[()=>`${V(t).count} ${c(V(t).kind)}`]),W(e,r)}),A(t),R(e=>Y(t,`title`,e),[()=>X.t(`nav.mountedCount`,{count:$.mountedVolumes.length})]),W(e,t)};K(C,e=>{V(s).length>0&&e(w)});var T=L(C,2),E=e=>{var t=Od(),n=I(L(F(t),2),!0);A(t),R(e=>G(n,e),[()=>X.t(`nav.syncWarning`)]),H(`click`,t,()=>{let e=$.snapshot.titles.find(e=>e.save_vault.conflict);e?.save_vault.conflict&&($.activeConflict=ze(e.save_vault.conflict))}),W(e,t)},ee=e=>{var t=kd(),n=I(L(F(t),2),!0);A(t),R(e=>G(n,e),[()=>X.t(`nav.syncOffline`)]),W(e,t)},te=e=>{var t=Ad(),n=I(L(F(t),2),!0);A(t),R(e=>G(n,e),[()=>X.t(`nav.syncReady`)]),W(e,t)};K(T,e=>{$.hasAnySyncConflict?e(E):$.snapshot.offlineMode?e(ee,1):e(te,-1)});var D=L(T,2),ne=e=>{var t=jd();us(F(t),{action:`devtools`,get glyph(){return $.activeGlyph}}),A(t),R((e,n)=>{Y(t,`aria-label`,e),Y(t,`title`,n)},[()=>X.t(`nav.devtools`),()=>X.t(`nav.devtools`)]),H(`click`,t,()=>$.showDevTools=!$.showDevTools),W(e,t)};K(D,e=>{e(ne)});var re=L(D,2),ie=I(L(re,2),!0);A(S),A(u),R((e,t,r,i,s)=>{Y(f,`aria-label`,e),m=za(p,``,m,{"inline-size":`${V(o)}px`,transform:`translateX(${V(a)}px)`}),g=J(h,1,`os-tab svelte-1h259us`,null,g,{active:$.activeSurface===`home`}),G(_,t),y=J(v,1,`os-tab svelte-1h259us`,null,y,{active:$.activeSurface===`library`}),G(b,`${r??``} `),G(x,$.snapshot.titles.length),Y(re,`aria-label`,i),Y(re,`title`,s),G(ie,V(n))},[()=>X.t(`app.title`),()=>X.t(`nav.home`),()=>X.t(`nav.library`),()=>X.t(`nav.settings`),()=>X.t(`nav.settings`)]),H(`click`,h,()=>{$.clearPinnedCapture(),$.activeSurface=`home`}),H(`click`,v,()=>$.openLibrary($.volumeFilterId)),H(`click`,re,()=>$.showSettings=!0),W(e,u),Ze()}Ri([`click`]);var Pd=`modulepreload`,Fd=function(e){return`/gvm-preview/issue-33/launcher/`+e},Id={},Ld={},Rd=function(e){return e.pathname.endsWith(`.css`)},zd=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},Bd=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Fd(t,n);let r=s(t),i=Rd(r);return zd(Id,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?Ld[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:Pd,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete Ld[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(Ld[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Vd=U(`<div class="app-backdrop-img svelte-1n46o8q"></div>`),Hd=U(`<video class="app-backdrop-video svelte-1n46o8q" autoplay="" loop="" playsinline=""></video>`),Ud=U(`<iframe class="app-backdrop-yt svelte-1n46o8q" title="Background video preview" frameborder="0" allow="autoplay; encrypted-media" tabindex="-1"></iframe>`),Wd=U(`<button type="button" class="preview-build-badge svelte-1n46o8q" data-testid="preview-build-badge"><span class="preview-dot svelte-1n46o8q" aria-hidden="true"></span> <span> </span></button>`),Gd=U(`<main data-testid="launcher-root"><div class="app-backdrop svelte-1n46o8q" data-testid="app-backdrop" aria-hidden="true"><div class="app-backdrop-fallback svelte-1n46o8q"></div> <!> <!> <div class="app-backdrop-scrim svelte-1n46o8q"></div></div> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!></main>`);function Kd(e,t){Xe(t,!0);let n=N(null),r=j(()=>$.activeBackdropUrl),i=j(()=>$.activeBackdropTitle),a=j(()=>$.snapshot.settings.reduced_motion?0:420),o=N(null),s=N(!1),c=N(null),l=N(null);function u(e){e.volume=Math.min(1,Math.max(0,$.bgVideoVolume)),e.muted=$.bgVideoMuted,!$.bgVideoMuted&&e.paused&&e.play().catch(()=>{})}function d(){if(!V(l)?.contentWindow)return;let e=Math.round(Math.min(1,Math.max(0,$.bgVideoVolume))*100);V(l).contentWindow.postMessage(JSON.stringify({event:`command`,func:`setVolume`,args:[e]}),`*`),V(l).contentWindow.postMessage(JSON.stringify({event:`command`,func:$.bgVideoMuted?`mute`:`unMute`,args:[]}),`*`)}rr(()=>{let e=V(c);e&&u(e)}),rr(()=>{$.bgVideoVolume,$.bgVideoMuted,d()}),rr(()=>{let e=()=>{V(c)&&!$.bgVideoMuted&&u(V(c)),V(l)&&!$.bgVideoMuted&&d()};return window.addEventListener(`pointerdown`,e,{passive:!0}),window.addEventListener(`keydown`,e,{passive:!0}),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,e)}});let f=j(()=>!!($.mediaViewer||$.activeIngest||$.modPackManifest||$.activeConflict||$.showSettings||$.showRemotes));rr(()=>{let e=V(i)?.entry_id??null,t=$.bgVideoEnabled&&!$.snapshot.settings.reduced_motion&&!V(f),n=$.bgVideoDwellMs;if(P(o,null),P(s,!1),!t||!e)return;let r=window.setTimeout(()=>{P(o,e,!0)},n);return()=>window.clearTimeout(r)});let p=j(()=>{if($.activeSurface===`home`&&$.pinnedBackdropUrl&&!$.captureVideoOverride||!V(i)||V(o)!==V(i).entry_id)return null;let e=V(i).media;if(!e)return null;let t=$.bgVideoSourceMode,n=!!(e.ambient_video&&e.ambient_video_has_local&&!V(s));if((t===`local`||t===`auto`)&&n&&e.ambient_video)return{kind:`local`,src:e.ambient_video};if(t!==`local`&&e.ambient_youtube_id){let t=e.ambient_youtube_id;return{kind:`youtube`,src:`https://www.youtube.com/embed/${t}?autoplay=1&mute=${$.bgVideoMuted?`1`:`0`}&controls=0&loop=1&playlist=${t}&modestbranding=1&playsinline=1&rel=0&iv_load_policy=3&disablekb=1&enablejsapi=1`}}return null});rr(()=>(V(i)?.entry_id,$.bgVideoEnabled,$.bgVideoSourceMode,$.snapshot.settings.reduced_motion,$.pinnedBackdropUrl,$.captureVideoOverride,V(f),$.syncActiveBgm(V(s)),()=>{Z.setBgmSuppressed(!1,`bg_video_playback`)})),rr(()=>{let e;return $.init().then(t=>{e=t}),()=>e?.()}),rr(()=>{V(n)||Bd(()=>import(`./DevToolsDrawer-B6XMVdJA.js`).then(e=>{P(n,e.default,!0)}),__vite__mapDeps([0,1]))}),rr(()=>{$.mockSessionReady&&$.persistMockSession()}),rr(()=>{let e=null,t=()=>{$.oledIdle=!1,e&&clearTimeout(e),e=setTimeout(()=>{document.activeElement?.tagName!==`INPUT`&&!V(f)&&!$.sheetEntryId&&($.oledIdle=!0)},3e3)};return window.addEventListener(`keydown`,t,{passive:!0}),window.addEventListener(`pointermove`,t,{passive:!0}),window.addEventListener(`pointerdown`,t,{passive:!0}),t(),()=>{e&&clearTimeout(e),window.removeEventListener(`keydown`,t),window.removeEventListener(`pointermove`,t),window.removeEventListener(`pointerdown`,t)}});var m=Gd();let h;var g=F(m),_=L(F(g),2);q(_,16,()=>V(r)?[V(r)]:[],e=>e,(e,t)=>{var n=Vd();let r;R(()=>r=za(n,``,r,{"background-image":`url("${t}")`})),Ia(1,n,()=>po,()=>({duration:V(a)})),Ia(2,n,()=>po,()=>({duration:V(a)})),W(e,n)});var v=L(_,2),y=e=>{var t=Zi();ca(gn(t),()=>V(p).src,e=>{var t=Hd();so(t,e=>P(c,e),()=>V(c)),R(()=>{Y(t,`src`,V(p).src),t.muted=$.bgVideoMuted}),Li(`loadedmetadata`,t,e=>u(e.currentTarget)),Li(`error`,t,()=>{P(s,!0)}),Ia(1,t,()=>po,()=>({duration:V(a)})),Ia(2,t,()=>po,()=>({duration:V(a)})),W(e,t)}),W(e,t)},b=e=>{var t=Zi();ca(gn(t),()=>V(p).src,e=>{var t=Ud();so(t,e=>P(l,e),()=>V(l)),R(()=>Y(t,`src`,V(p).src)),Li(`load`,t,d),Fi(t),Ia(1,t,()=>po,()=>({duration:V(a)})),Ia(2,t,()=>po,()=>({duration:V(a)})),W(e,t)}),W(e,t)};K(v,e=>{V(p)?.kind===`local`?e(y):V(p)?.kind===`youtube`&&e(b,1)});var x=L(v,2);let S;A(g);var C=L(g,2);Nd(C,{});var w=L(C,2),T=e=>{Rl(e,{})},E=e=>{bu(e,{})};K(w,e=>{$.activeSurface===`home`?e(T):e(E,-1)});var ee=L(w,2),te=e=>{ms(e,{})},D=j(()=>V(f)||!!$.sheetEntryId);K(ee,e=>{V(D)&&e(te)});var ne=L(ee,2);nl(ne,{});var re=L(ne,2);ju(re,{});var ie=L(re,2);eu(ie,{});var ae=L(ie,2);Vu(ae,{});var oe=L(ae,2);Yu(oe,{});var se=L(oe,2);yd(se,{});var ce=L(se,2);qu(ce,{});var le=L(ce,2);Cd(le,{});var ue=L(le,2),de=e=>{var t=Zi();Da(gn(t),()=>V(n),(e,t)=>{t(e,{})}),W(e,t)};K(ue,e=>{V(n)&&e(de)});var fe=L(ue,2),pe=e=>{var t=Wd(),n=I(L(F(t),2));A(t),R(e=>{Y(t,`title`,e),G(n,`issue-33 · 2384dab`)},[()=>X.t(`devtools.title`)]),H(`click`,t,()=>$.showDevTools=!$.showDevTools),W(e,t)};K(fe,e=>{$.showPreviewBadge&&e(pe)}),A(m),R(e=>{h=J(m,1,`launcher-root svelte-1n46o8q`,null,h,{"oled-idle":$.oledIdle&&!V(f)&&!$.sheetEntryId,"frame-16-9":$.aspectPreview===`16:9`,"frame-16-10":$.aspectPreview===`16:10`,"frame-21-9":$.aspectPreview===`21:9`}),Y(m,`data-active-bgm`,$.audioState.activeTrackId??``),Y(m,`aria-label`,e),Y(g,`data-bg`,V(r)??``),Y(g,`data-bg-video`,V(p)?.kind??`none`),S=za(x,``,S,{"--bg-video-dim":V(p)?$.bgVideoDimOpacity:0})},[()=>X.t(`app.title`)]),W(e,m),Ze()}Ri([`click`]);var qd=document.getElementById(`app`);if(!qd)throw Error(`Root mount element #app not found`);na(Kd,{target:qd});export{gn as A,A as B,U as C,R as D,V as E,N as F,j as I,Ze as L,L as M,rn as N,rr as O,P,Xe as R,Zi as S,H as T,h as V,q as _,$ as a,G as b,X as c,no as d,Xa as f,J as g,Ua as h,vs as i,I as j,F as k,so as l,Wa as m,bs as n,is as o,Y as p,_s as r,Q as s,Qs as t,ro as u,ma as v,Ri as w,W as x,K as y,ze as z};
//# sourceMappingURL=index-D5r2P1BD.js.map