var e=Object.defineProperty,t=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var n=Array.isArray,r=Array.prototype.indexOf,i=Array.prototype.includes,a=Array.from,o=Object.defineProperty,s=Object.getOwnPropertyDescriptor,c=Object.getOwnPropertyDescriptors,l=Object.prototype,u=Array.prototype,d=Object.getPrototypeOf,f=Object.isExtensible,p=()=>{};function m(e){for(var t=0;t<e.length;t++)e[t]()}function h(){var e,t;return{promise:new Promise((n,r)=>{e=n,t=r}),resolve:e,reject:t}}var g=1024,_=2048,v=4096,y=8192,b=16384,x=32768,S=1<<25,ee=65536,te=1<<19,ne=1<<25,re=1<<21,ie=1<<22,ae=1<<23,oe=1<<26,se=Symbol(`$state`),ce=Symbol(`component`),le=Symbol(`attributes`),ue=Symbol(`class`),de=Symbol(`style`),fe=Symbol(`text`),pe=Symbol(`form reset`);new class extends Error{name=`StaleReactionError`;message="The reaction that called `getAbortSignal()` was re-run or destroyed"};var me=!!globalThis.document?.contentType&&globalThis.document.contentType.includes(`xml`),C={},he=Symbol(`uninitialized`);function ge(){console.warn(`https://svelte.dev/e/derived_inert`)}function _e(e){console.warn(`https://svelte.dev/e/hydration_mismatch`)}function ve(){console.warn(`https://svelte.dev/e/select_multiple_invalid_value`)}function w(){console.warn(`https://svelte.dev/e/svelte_boundary_reset_noop`)}var T=!1;function E(e){T=e}var D;function O(e){if(e===null)throw _e(),C;return D=e}function ye(){return O(dn(D))}function k(e){if(T){if(dn(D)!==null)throw _e(),C;D=e}}function be(e=1){if(T){for(var t=e,n=D;t--;)n=dn(n);D=n}}function xe(e=!0){for(var t=0,n=D;;){if(xn(n)===8){var r=An(n)??``;if(r===`]`){if(t===0)return n;--t}else(r===`[`||r===`[!`||r.startsWith(`[?`)||r[0]===`[`&&!isNaN(Number(r.slice(1))))&&(t+=1)}var i=dn(n);e&&Dn(n),n=i}}function Se(e){if(!e||xn(e)!==8)throw _e(),C;return An(e)??``}function Ce(e){return e===this.v}function we(e,t){return e==e?e!==t||typeof e==`object`&&!!e||typeof e==`function`:t==t}function Te(e){return!we(e,this.v)}function Ee(e){throw Error(`https://svelte.dev/e/lifecycle_outside_component`)}function De(e,t,n){throw Error(`https://svelte.dev/e/each_key_duplicate`)}function Oe(e){throw Error(`https://svelte.dev/e/effect_in_teardown`)}function ke(){throw Error(`https://svelte.dev/e/effect_in_unowned_derived`)}function Ae(e){throw Error(`https://svelte.dev/e/effect_orphan`)}function je(){throw Error(`https://svelte.dev/e/effect_update_depth_exceeded`)}function Me(){throw Error(`https://svelte.dev/e/invalid_bundler_config`)}function Ne(){throw Error(`https://svelte.dev/e/state_descriptors_fixed`)}function Pe(){throw Error(`https://svelte.dev/e/state_prototype_fixed`)}function Fe(){throw Error(`https://svelte.dev/e/state_unsafe_mutation`)}function Ie(){throw Error(`https://svelte.dev/e/svelte_boundary_reset_onerror`)}var Le=[];function Re(){var e=Le;Le=[],m(e)}function ze(e){if(Le.length===0&&!vt){var t=Le;queueMicrotask(()=>{t===Le&&Re()})}Le.push(e)}function Be(){for(;Le.length>0;)Re()}var Ve=~(_|v|g);function He(e,t){e.f=e.f&Ve|t}function Ue(e){e.f&512||e.edges===null?He(e,g):He(e,v)}var We=null;function Ge(e){We=e}function Ke(e,t=!1,n){We={p:We,i:!1,c:null,e:null,s:e,x:null,r:Or,l:null}}function qe(e){var t=We,n=t.e;if(n!==null){t.e=null;for(var r of n)Zn(r)}return e!==void 0&&(t.x=e),t.i=!0,We=t.p,Je(e)}function Je(e={}){return o(e,ce,{value:!0}),e}function Ye(){return!0}var Xe=null;function Ze(e,t,n,r){r(t.map(Ye()?$e:tt))}function Qe(e){for(;e.merged!==null;)e=e.merged;return e}function $e(e){var t=2|_;return Or!==null&&(Or.f|=te),{ctx:We,deps:null,dv:null,edges:null,effects:null,equals:Ce,f:t,fn:e,reactions:null,rv:0,v:he,wv:0,parent:Or,ac:null}}var et=Symbol(`obsolete`);function A(e){let t=$e(e);return jr(t),t}function tt(e){let t=$e(e);return t.equals=Te,t}function j(e){var t=e.effects;if(t!==null){e.effects=null;for(var n=0;n<t.length;n+=1)cr(t[n])}}function nt(e){var t=Or,n=e.parent;if(!Sr&&n!==null&&e.v!==he&&n.f&24576)return ge(),Ue(e),e.v;kr(n);try{return j(e),ai(e)}finally{kr(t)}}function rt(e){var t=e;if($r(t)){var n=ht?.records,r=n?.get(t);r!==void 0&&Xr(r.deps,r.dv)?(n.delete(t),fi(t,r)):nt(t)}}function it(e){var t=mt,n=t.get(e);if(n!==void 0||Hr!==null&&!(e.f&512)&&(n=Kr(e),n!==void 0))return n;var r=Ur,i=ht,a=N.get(e),o=a??e,s=a===void 0?(e.f&oe)!==0:a.assigned,c=i.get_record(e);return s&&!Zr((c??e).deps,o.wv)?n=o:c!==void 0&&Xr(c.deps,c.dv)?n=c:a===void 0&&!s&&e.dv!==null&&Xr(e.deps,e.dv)?n=e:(nt(e),n=i.records?.get(e)??e),e.f&512?t.set(e,n):Hr!==null&&qr(e,n,r),n}function at(e){if(e.effects!==null)for(let t of e.effects)(t.teardown||t.f&0x8000000)&&(t.teardown?.(),t.fn!==null&&(t.teardown=p),_i(t),ar(t))}function ot(e){if(e.effects!==null)for(let t of e.effects)t.teardown&&t.fn!==null&&vi(t)}var st=null,ct=null,M=null,lt=null,ut=null;function dt(e){ut=e}function ft(e){var t=ut={reverted_values:new Map(ut?.reverted_values),derived_cache:new Map,parent:ut};for(let[n,r]of e??[])t.reverted_values.set(n,r);return t}function pt(e){for(var t=ut;t!==null;t=t.parent)t.reverted_values.delete(e),t.derived_cache.clear()}var N=null,mt=null,ht=null,gt=null,_t=new Set,vt=!1,yt=null,bt=null,xt=0,St=null,Ct=0,wt=1,Tt=null,Et=0,Dt=[],Ot=[];function kt(e){for(let t=Ot.length-1;t>=0;t--)e.wv>=Ot[t]&&Dt[t].push(e)}var P=class e{id=wt++;started=!1;linked=!0;prev=null;next=null;async_deriveds=new Map;current=new Map;previous=new Map;records=null;folded=[];#e=null;#t=null;#n=new Map;#r=[];#i=null;#a=new Map;#o=[];#s=new Set;#c=new Set;is_fork=!1;merged=null;merge_requests=new Set;#l=!1;constructor(){ct===null?st=ct=this:(ct.next=this,this.prev=ct),ct=this}#u(){return!1}#d(e){return this.#s.has(e)||!!(e.f&33554432)&&!this.#c.has(e)}is_skipped(e){for(var t=e;t!==null;t=t.parent)if(this.#d(t))return!0;return!1}is_blocked_by(e,t=null){return!1}is_boundary_ready(e){return!0}skip_effect(e){this.#s.add(e),this.#c.delete(e)}unskip_effect(e){(this.#s.delete(e)||!this.#c.has(e)&&(e.f&33554432||this.folded.some(t=>t.#s.has(e))))&&this.revalidate_branch(e),this.#c.add(e)}get has_skipped_branches(){return this.#s.size>0}unskip_new_effect(e){this.#c.add(e)}revalidate_branch(e){for(var t=e.first;t!==null;t=t.next){var n=t.f;!(n&24576)&&!this.#d(t)&&(!(n&131168)&&t.fn!==null&&this.schedule(t,v),this.revalidate_branch(t))}}#f(e){var t=[];for(let i of this.#o)if(!(i.f&24576||!(i.f&6144))){for(var n=i,r=!1;n.parent!==null;)if(n=n.parent,n.f&96){if(n.wv===e){r=!0;break}n.wv=e}r||t.push(n)}return this.#o=[],t}#p(){for(var e=this;e!==null;)e=e.#m()}#m(){if(M=lt=this,this.#r.length>0){for(let e of this.#r){var t=this.#n.get(e)??0;t<=1?this.#n.delete(e):this.#n.set(e,t-1)}this.#r.length=0}if(ut?.derived_cache.clear(),this.started=!0,Tt=this.id,this.#a.size>0){for(let[e,t]of this.#a)this.#S(e,t);this.#a.clear()}this.activate();for(var n=yt=[],r=[],i=bt=[],a=Et+1;this.#o.length>0;){xt++>1e3&&(this.#w(),I());var o=++Et,s=this.#f(o);Dt.push(s),Ot.push(o);try{for(let e=0;e<s.length;e++){var c=s[e];c.f&16384||this.#h(c,n,r,o)}}catch(e){let t=this.#u();if(t)this.#b(r),this.#b(n),this.#b(this.#o),this.#b(i);else{for(let e of this.#o)He(e,g);for(let e of i)He(e,g)}this.#o=[];for(let e of s)Bt(e,0);throw t||this.discard(),e}finally{Dt.pop(),Ot.pop()}if(this.#o.length>0){for(let e of r)this.#o.push(e);for(let e of n)this.#o.push(e);r.length=0,n.length=0}}if(M=null,i.length>0){var l=e.ensure();for(let e of i)e.f&1024||l.schedule(e,v)}if(yt=null,bt=null,this.merge_requests.size>0){let e=Array.from(this.merge_requests,Qe).filter(e=>e!==this&&e.linked&&!e.is_fork).sort((e,t)=>e.id-t.id);if(this.merge_requests.clear(),e.length>0){this.#b(r),this.#b(n);for(var u=this,d=e.length;d--;){var f=e[d];f!==u&&(f.#v(u),u=f)}return u}}if(this.#u()){this.#b(r),this.#b(n);for(let e of this.#s)Bt(e,a);return i.length>0?M:null}let p=this.#g();if(p)return this.#b(r),this.#b(n),p.#v(this),p;this.#C(!0),this.#x(this.#e);var m=jt,h=Mt;try{jt=!0,It(n,It(r))}finally{jt=m,Mt=h}this.#i?.resolve();var _=M;if(this.#n.size===0&&(this.#o.length===0||_!==null)&&this.#w(),_!==null&&ut!==null)for(let[e,t]of ut.reverted_values)_.previous.get(e)?.wv!==t.wv&&ut.reverted_values.delete(e);return _}#h(e,t,n,r){e.wv=r-1;for(var i=e.first;i!==null;){var a=i.f,o=!!(a&96);if(!(o&&i.wv<r||a&139264||this.#d(i))&&i.fn!==null){o?a&64&&(i.wv=r-1):a&4?t.push(i):$r(i)&&vi(i);var s=i.first;if(s!==null){i=s;continue}}for(;i!==null;){var c=i.next;if(c!==null){i=c;break}i=i.parent}}}#g(){for(var e=this.prev;e!==null;e=e.prev)if(!e.is_fork&&this.#_(e))return e;return null}#_(e){for(let t of this.current.keys())if(e.current.has(t))return!0;return!1}#v(e){for(let t of e.merge_requests)this.merge_requests.add(t);e.merge_requests.clear();for(let[t,n]of e.current){if(!this.previous.has(t)){let n=e.previous.get(t);n&&this.previous.set(t,n)}this.current.set(t,n)}for(let[t,n]of e.async_deriveds){let e=this.async_deriveds.get(t);e&&e!==n&&n.promise.then(e.resolve,e.reject),this.async_deriveds.set(t,n)}for(let[t,n]of e.records??[])t.f&16||(this.records?.get(t),(this.records??=new Map).set(t,n),e.records?.delete(t));if(e.async_deriveds.clear(),e.#n.size>0){for(let[t,n]of e.#n)this.#n.set(t,(this.#n.get(t)??0)+n);e.#n.clear()}if(e.#r.length>0){for(let t of e.#r)this.#r.push(t);e.#r.length=0}if(e.#a.size>0){for(let[t,n]of e.#a)this.#y(t,n);e.#a.clear()}let t=()=>e.discard();this.oncommit(t),this.ondiscard(t),e.merged=this,e.#w()}#y(e,t){(t===2048||this.#a.get(e)!==2048)&&this.#a.set(e,t)}#b(e){for(var t=0;t<e.length;t+=1){var n=e[t],r=n.f&(_|v);r!==0&&(this.#y(n,n.dv===null?v:r),He(n,g))}}capture(e,t,n,r=!1,i=null){var a=this.previous.get(e),o=Lt(this,e);a===void 0&&(a=o?.previous.get(e),a!==void 0||e.v===he&&e.f&4194306||(a={v:e.v,wv:e.wv,e:(e.f&ae)!==0,assigned:(e.f&oe)!==0}),a!==void 0&&this.previous.set(e,a)),Sr?pt(e):a!==void 0&&(ut?.reverted_values.set(e,a),ut?.derived_cache.clear());var s={v:t,wv:n?e.wv:Jr(),e:r,assigned:!!(e.f&2),async:(e.f&ie)!==0};this.current.set(e,s),jt&&(Mt??=new Set).add(e),N?.set(e,s),n&&Wr(),mt?.delete(e),!this.is_fork&&o!==null&&o.previous.set(e,s),!this.is_fork&&!n&&o===null&&Rt(e,s),n||(St=null,Ct=0,this.mark(e,_,i),St=null,Qn&&Vt.size>0&&Ht===0&&Jt())}deactivate(){M=lt=N=mt=ht=null}flush(){var e=ft(this.previous);try{if(this.#p(),_t.size>0)for(let e of _t)_t.delete(e),e.linked&&!e.#l&&e.#p()}finally{xt=0,gt=null,yt=null,bt=null,ut=e.parent,this.deactivate()}}discard(){this.#x(this.#t);for(let e of this.async_deriveds.values())e.reject(et);this.#w(),this.#i?.resolve()}commit_writes(){}increment(e){}decrement(e){}oncommit(e){(this.#e??=new Map).set(e,Pt?.size?Pt:null)}ondiscard(e){(this.#t??=new Map).set(e,Pt?.size?Pt:null)}#x(e){e!==null&&e.size!==0&&(wi(()=>{for(let[n,r]of e)if(r===null)n(this);else{var t=ft();for(let[e,n]of r)t.reverted_values.has(e)&&t.reverted_values.set(e,n);try{n(this)}finally{ut=t.parent}}}),e.clear())}settled(){return(this.#i??=h()).promise}static ensure(){if(M===null){let t=M=new e;lt===null&&!vt&&ze(()=>{t.started||t.flush()})}return M}activate(){M=this,ht=this,Tt!==this.id&&(Tt=null),N=mt=null}get_record(e){for(var t=this.records?.get(e),n=this.folded.length;t===void 0&&n--;)t=this.folded[n].records?.get(e);return t}mark(e,t,n=null){var r=e.reactions;if(r!==null){var i=Ye(),a=r.length;if(Ct+=a,Ct>1e5&&St===null&&(St=new Set),St!==null){if(St.has(e))return;St.add(e)}for(var o=0;o<a;o++){var s=r[o],c=s.f;if(i||s!==Or){var l=(c&_)===0;if(Qn&&c&131072)this.is_fork||(l&&He(s,t),Vt.add(s));else if(c&2){l&&He(s,t);var u=s;mt?.delete(u),this.mark(u,v,n)}else if(l){var d=s;c&16&&Nt!==null&&(He(d,t),Nt.add(d)),n===null?this.schedule(d,t):(He(d,t),n.push(d))}}}}}schedule(e,t){gt=e,lt===this||!this.started&&!this.is_fork&&e===W||!this.started&&!this.is_fork&&this.prev===null&&this.next===null&&ht===null?this.#S(e,t):(e.f&2097152||(t=v),this.#y(e,t))}#S(e,t){e.f&2048||He(e,t),this.#o.push(e)}#C(e=!1){var t=this.records;if(t!==null){this.records=null;for(let[r,i]of t)if(!(r.f&16386)){var n=!!(r.f&4194304)&&ni(i)&&!ni(r);if(e&&!n&&(fi(r,i),r.f&4194304))for(let e=st;e!==null;e=e.next)e!==this&&!e.records?.has(r)&&e.async_deriveds.get(r)?.reject(et);mi(r)}}}#w(){if(this.linked){var e=this.prev,t=this.next;e===null?st=t:e.next=t,t===null?ct=e:t.prev=e,this.linked=!1,this.#C()}}};function F(e){return At(e)}function At(e){var t=vt,n=ht===M?null:ht;vt=!0;try{var r;for(e&&(At(),r=e());;){if(Be(),M===null)return r;M.flush()}}finally{vt=t,ht=n}}function I(){try{je()}catch(e){Wn(e,gt)}}var jt=!1,Mt=null,Nt=null,Pt=null;function Ft(e){if((e.f&32772)!=4)return!1;for(var t=e.b;t!==null;t=t.parent)if(t.is_pending)return t.defer_effect(e),!0;return!1}function It(e,t=null){var n=e.length;if(n===0)return t;for(var r=0;r<n;){var i=e[r++];if(!(i.f&24576)&&!M?.is_skipped(i)&&!Ft(i)&&$r(i)){Nt=new Set;var a=Lr;if(vi(i),i.edges===null&&i.first===null&&i.nodes===null&&i.teardown===null&&i.ac===null&&ur(i),Nt?.size>0){var o=ut;t!==null&&ft(t);var s=Pt;Pt=new Map(t);try{for(let e of Nt){if(e.f&24576||M?.is_skipped(e))continue;let t=[e],n=e.parent;for(;n!==null;)Nt.has(n)&&(Nt.delete(n),t.push(n)),n=n.parent;for(let e=t.length-1;e>=0;e--){let n=t[e];n.f&24576||M?.is_skipped(n)||vi(n)}}}finally{Pt=s,Nt?.clear(),ut=o}}if(Lr!==a&&M!==null&&Mt!==null)for(let e of Mt){var c=M.current.get(e);c!==void 0&&c.wv>a&&(t??=new Map).set(e,c)}}Mt?.clear()}return Nt=null,t}function Lt(e,t){for(var n=e.next;n!==null&&(n.is_fork||!n.current.has(t));)n=n.next;return n}function Rt(e,t){Wr(),e.v=t.v,e.wv=t.wv,e.f=t.e?e.f|ae:e.f&~ae,e.f&2&&(e.f|=oe,Ue(e))}function zt(e){var t=N,n=mt,r=ht;N=mt=ht=null;try{return e()}finally{N=t,mt=n,ht=r}}function Bt(e,t){if(!(t!==0&&e.f&32&&e.wv<t)){He(e,g);for(var n=e.first;n!==null;)Bt(n,t),n=n.next}}var Vt=new Set,Ht=0;function Ut(e,t){return{f:0,v:e,reactions:null,equals:Ce,rv:0,wv:0}}function L(e,t){let n=Ut(e,t);return jr(n),n}function Wt(e,t=!1,n=!0){let r=Ut(e);return t||(r.equals=Te),r}function Gt(e){W!==null&&(!Er||W.f&131072)&&Ye()&&W.f&4325394&&(Ar===null||!Ar.has(e))&&Fe()}function R(e,t,n=!1){return Gt(e),Kt(e,t,n)}function Kt(e,t,n=!1){return qt(e,n?$t(t):t,bt)}function qt(e,t,n=null){var r=e.equals(t)&&!(e.f&8388608),i=N?.get(e);if(!r||i!==void 0&&(i.e||!e.equals.call(i,t))){var a=P.ensure();(e.f&67110914)==2050&&nt(e),a.capture(e,t,r,!1,n),Ye()&&Or!==null&&Or.f&1024&&!(Or.f&96)&&(Fr===null?Ir([e]):Fr.push(e))}else Sr&&pt(e);return t}function Jt(){zt(Yt)}function Yt(){for(let e of Vt){e.f&1024&&He(e,v);let t;try{t=$r(e)}catch{t=!0}t&&vi(e)}Vt.clear()}function Xt(e){Kt(e,e.v+1)}function Zt(e){return(N?.get(e)??e).v}function Qt(e){return((Sr&&e.wv<=Cr?ut?.reverted_values.get(e):void 0)??N?.get(e)??e).v}function $t(e){if(typeof e!=`object`||!e||se in e||ce in e)return e;let t=d(e);if(t!==l&&t!==u)return e;var r=new Map,i=n(e),a=L(0),o=null,c=zr,f=e=>{if(zr===c)return e();var t=W,n=zr;Dr(null),Br(c);var r=e();return Dr(t),Br(n),r};i&&r.set(`length`,L(e.length,o));var p=(e,t)=>f(()=>{var e=t?.writable?t.value:he,n=L(e,o);try{n.v=$t(e)}catch{}return n});return new Proxy(e,{defineProperty(e,t,n){`value`in n&&n.configurable!==!1&&n.enumerable!==!1&&n.writable!==!1||Ne(),Gt(a);var i=r.get(t);return i===void 0?f(()=>{var e=L(n.value,o);return r.set(t,e),e}):Kt(i,n.value,!0),!0},deleteProperty(e,t){Gt(a);var n=r.get(t);return n===void 0&&t in e&&(n=p(t,s(e,t)),r.set(t,n)),n!==void 0&&(Kt(n,he),Xt(a)),!0},get(t,n,i){if(n===se)return e;var a=r.get(n),c=n in t;if(a===void 0&&(!c||s(t,n)?.writable)&&(a=f(()=>L($t(c?t[n]:he),o)),r.set(n,a)),a!==void 0){var l=G(a);return l===he?void 0:l}return Reflect.get(t,n,i)},getOwnPropertyDescriptor(e,t){this.has?.(e,t);var n=Reflect.getOwnPropertyDescriptor(e,t),i=r.get(t);if(i!==void 0){var a=G(i);if(a===he)return;if(n&&`value`in n)n.value=a;else return{enumerable:!0,configurable:!0,value:a,writable:!0}}return n},has(e,t){if(t===se)return!0;var n=r.get(t),i=n===void 0&&Reflect.has(e,t);return n!==void 0||(Or!==null||W!==null)&&(!i||s(e,t)?.writable)?(n===void 0&&(n=f(()=>L(i?$t(e[t]):he,o)),r.set(t,n)),G(n)!==he):i},set(e,t,n,o){Gt(a);var c=r.get(t),l=t in e;if(i&&t===`length`)for(var u=n;u<Zt(c);u+=1){var d=r.get(u+``);d===void 0&&u in e&&(d=p(u+``,s(e,u)),r.set(u+``,d)),d!==void 0&&Kt(d,he)}var m=s(e,t);if(c===void 0)(!l||m?.writable)&&(c=p(t,m),Kt(c,$t(n)),r.set(t,c));else{l=Zt(c)!==he;var h=f(()=>$t(n));Kt(c,h)}if(m?.set&&m.set.call(o,n),!l){if(i&&typeof t==`string`){var g=r.get(`length`),_=Number(t);Number.isInteger(_)&&_>=Zt(g)&&Kt(g,_+1)}Xt(a)}return!0},ownKeys(e){G(a);var t=Reflect.ownKeys(e).filter(e=>{var t=r.get(e);return t===void 0||Qt(t)!==he});for(var[n,i]of r)Qt(i)!==he&&!(n in e)&&t.push(n);return t},setPrototypeOf(){Pe()}})}function en(e){try{if(typeof e==`object`&&e&&se in e)return e[se]}catch{}return e}function tn(e,t){return Object.is(en(e),en(t))}var nn,rn=Me,an=Me;function on(){if(nn===void 0){nn=window;var e=Element.prototype,t=Node.prototype,n=Text.prototype;rn=s(t,`firstChild`).get,an=s(t,`nextSibling`).get,f(e)&&(e[ue]=void 0,e[le]=null,e[de]=void 0,e.__e=void 0),f(n)&&(n[fe]=void 0)}}function sn(e){return document.createTextNode(e)}function cn(){return document.createTextNode(``)}function ln(){return document.createTextNode(``)}function un(e){return rn.call(e)}function dn(e){return an.call(e)}function z(e,t){if(!T)return un(e);var n=un(D);if(n===null)n=Tn(D,cn());else if(t&&xn(n)!==3){var r=cn();return En(n,r),O(r),r}return t&&yn(n),O(n),n}function fn(e,t=!1){if(!T){var n=un(e);return bn(n)&&An(n)===``?dn(n):n}if(t){if(xn(D)!==3){var r=cn();return D&&En(D,r),O(r),r}yn(D)}return D}function B(e,t=!1){if(!T)return un(e);var n=z(e,t);return k(e),n}function V(e,t=1,n=!1){let r=T?D:e;for(var i;t--;)i=r,r=dn(r);if(!T)return r;if(n){if(xn(r)!==3){var a=cn();return r===null?i&&H(i,a):En(r,a),O(a),a}yn(r)}return O(r),r}function pn(e){e.textContent=``}function mn(){return Pt!==null&&(Or.f&x)!==0}function hn(e,t,n){return t==null||t===`http://www.w3.org/1999/xhtml`?n?document.createElement(e,{is:n}):document.createElement(e):n?document.createElementNS(t,e,{is:n}):document.createElementNS(t,e)}function gn(){return document.createDocumentFragment()}function _n(e=``){return document.createComment(e)}function vn(e,t,n=``){if(t.startsWith(`xlink:`))e.setAttributeNS(`http://www.w3.org/1999/xlink`,t,n);else return e.setAttribute(t,n)}function yn(e){if(e.nodeValue.length<65536)return;let t=e.nextSibling;for(;t!==null&&xn(t)===3;)t.remove(),e.nodeValue+=t.nodeValue,t=e.nextSibling}function bn(e){return e instanceof Comment}function xn(e){if(e!=null)return e.nodeType}function Sn(e){return e.nodeName}function Cn(e){return e.lastChild}function wn(e){return e.parentNode}function Tn(e,t){return e.appendChild(t)}function En(e,t){e.before(t)}function H(e,t){e.after(t)}function Dn(e){e.remove()}function On(e,t){return e.removeChild(t)}function kn(e,t){e.nodeValue=t}function An(e){return e.nodeValue}function jn(e,t){e.checked=t}function Mn(e,t){return e.getAttribute(t)}function Nn(e,t){e.removeAttribute(t)}function Pn(e,t){return e.hasAttribute(t)}function Fn(e,t){e.innerHTML=t}function In(e,t){return document.importNode(e,t)}function Ln(e,t,n,r){e.addEventListener(t,n,r)}function Rn(e,t,n,r){e.removeEventListener(t,n,r)}function zn(e,t,n,r){e.style.setProperty(t,n,r)}function Bn(e,t){e.style.removeProperty(t)}function Vn(e,t){e.style.cssText=t}function Hn(e,t,n){e.classList.toggle(t,n)}function Un(e){var t=Or;if(t===null)return e;if(!(t.f&32768)&&!(t.f&4))throw e;Wn(e,t)}function Wn(e,t){if(e===C)throw e;if(!(t!==null&&t.f&16384)){for(;t!==null;){if(t.f&128&&!(t.f&33570816)){if(!(t.f&32768))throw e;try{t.b.error(e);return}catch(t){e=t}}t=t.parent}throw e}}function Gn(e){Or===null&&(W===null&&Ae(e),ke()),Sr&&Oe(e)}function Kn(e,t){var n=t.last;n===null?t.last=t.first=e:(n.next=e,e.prev=n,t.last=e)}function qn(e,t){var n=Or;n!==null&&n.f&8192&&(e|=y);var r={ctx:We,deps:null,dv:null,edges:null,nodes:null,f:e|_|512,first:null,fn:t,last:null,next:null,parent:n,b:n&&n.b,prev:null,teardown:null,wv:0,ac:null,r:Xe},i=r;if(e&4)yt===null?P.ensure().schedule(r,_):yt.push(r);else if(t!==null){try{vi(r)}catch(e){throw cr(r),e}i.edges===null&&i.teardown===null&&i.nodes===null&&i.first===i.last&&!(i.f&524288)&&(i=i.first,e&16&&e&65536&&i!==null&&(i.f|=ee))}if(i!==null&&(i.parent=n,n!==null&&Kn(i,n),W!==null&&W.f&2&&!(e&64))){var a=W;(a.effects??=[]).push(i)}return r}function Jn(){return W!==null&&!Er}function Yn(e){let t=qn(8,null);return He(t,g),t.teardown=e,t}function Xn(e){Gn(`$effect`);var t=Or.f;if(!W&&t&32&&We!==null&&!We.i){var n=We;(n.e??=[]).push(e)}else return Zn(e)}function Zn(e){return qn(4,e)}var Qn=!1;function $n(e){P.ensure();let t=qn(64|te,e);return(e={})=>new Promise(n=>{e.outro?dr(t,()=>{cr(t),n(void 0)}):(cr(t),n(void 0))})}function er(e){return qn(4,e)}function tr(e,t=0){return qn(8|t,e)}function U(e,t=[],n=[],r=[]){Ze(r,t,n,t=>{qn(8,()=>{e(...t.map(G))})})}function nr(e,t=0){return qn(16|t,e)}function rr(e){return qn(32|te,e)}function ir(e){var t=e.teardown;if(t!==null){e.teardown=null;let n=Sr,r=Cr,i=ut,a=W;wr(!0),Dr(null);try{t.call(null)}catch(t){Wn(t,e.parent)}finally{wr(n,r),dt(i),Dr(a)}}}function ar(e,t=!1){var n=e.first;for(e.first=e.last=null;n!==null;){var r=n.next;n.f&64?sr(n):cr(n,t),n=r}}function or(e){for(var t=e.first;t!==null;){var n=t.next;t.f&64?(ur(t),sr(t)):t.f&32||cr(t),t=n}}function sr(e){e.parent=e.prev=e.next=null,kt(e)}function cr(e,t=!0){var n=!1;try{(t||e.f&262144)&&e.nodes!==null&&e.nodes.end!==null&&(lr(e.nodes.start,e.nodes.end),n=!0),e.f|=S,ar(e,t&&!n),_i(e);var r=e.nodes&&e.nodes.t;if(r!==null)for(let e of r)e.stop();ir(e)}finally{}e.f^=S,e.f|=b;var i=e.parent;i!==null&&i.first!==null&&ur(e),e.next=e.prev=e.teardown=e.ctx=e.deps=e.dv=e.edges=e.fn=e.nodes=e.ac=e.b=e.r=null}function lr(e,t){for(;e!==null;){var n=e===t?null:dn(e);Dn(e),e=n}}function ur(e){var t=e.parent,n=e.prev,r=e.next;n!==null&&(n.next=r),r!==null&&(r.prev=n),t!==null&&(t.first===e&&(t.first=r),t.last===e&&(t.last=n))}function dr(e,t,n=!0){var r=[];e.f|=256,fr(e,r,!0);var i=()=>{n&&cr(e),t&&t()},a=r.length;if(a>0){var o=ut,s=()=>{if(!--a){var e=ut;try{o&&(o.derived_cache.clear(),dt(o)),i()}finally{o&&dt(e)}}};for(var c of r)c.out(s)}else i()}function fr(e,t,n){if(!(e.f&8192)){e.f^=y;var r=e.nodes&&e.nodes.t;if(r!==null)for(let e of r)(e.is_global||n)&&t.push(e);for(var i=e.first;i!==null;){var a=i.next;if(!(i.f&64)){var o=!!(i.f&65536)||!!(i.f&32)&&!!(e.f&16);fr(i,t,o?n:!1)}i=a}}}function pr(e){e.f&=-257,mr(e,!0)}function mr(e,t){if(!(e.f&256)&&e.f&8192){e.f^=y,e.f&1024||P.ensure().schedule(e,v);for(var n=e.first;n!==null;){var r=n.next,i=!!(n.f&65536)||!!(n.f&32);mr(n,i?t:!1),n=r}var a=e.nodes&&e.nodes.t;if(a!==null)for(let e of a)(e.is_global||t)&&e.in()}}function hr(e,t){if(e.nodes)try{for(var n=e.nodes.start,r=e.nodes.end;n!==null;){var i=n===r?null:dn(n);Tn(t,n),n=i}}finally{}}var gr=null;function _r(e){T&&un(e)!==null&&pn(e)}var vr=!1;function yr(){vr||(vr=!0,Ln(document,`reset`,e=>{Promise.resolve().then(()=>{if(!e.defaultPrevented)for(let t of e.target.elements)t[pe]?.()})},{capture:!0}))}function br(e){var t=W,n=Or;Dr(null),kr(null);try{return e()}finally{Dr(t),kr(n)}}function xr(e,t,n,r=n){e.addEventListener(t,()=>br(n));let i=e[pe];e[pe]=i?()=>{i(),r(!0)}:()=>r(!0),yr()}var Sr=!1,Cr=0;function wr(e,t=Lr){Sr=e,Cr=t}var Tr={v:void 0,wv:0,e:!1,assigned:!1},W=null,Er=!1;function Dr(e){W=e}var Or=null;function kr(e){Or=e}var Ar=null;function jr(e){W!==null&&(W.f&2097152||W.f&2)&&(Ar??=new Set).add(e)}var Mr=null,Nr=0,Pr=null,Fr=null;function Ir(e){Fr=e}var Lr=1,Rr=0,zr=Rr;function Br(e){zr=e}var Vr=0,Hr=null,Ur=0;function Wr(){Vr!==0&&(Hr?.clear(),Ur++)}function Gr(){Vr=0,Hr=null}function Kr(e){if(Hr!==null){var t=Hr.get(e);if(t&&t.entry.wv===t.wv)return t.entry}}function qr(e,t,n){Hr!==null&&n===Ur&&Hr.set(e,{entry:t,wv:t.wv})}function Jr(e=!1){return e||Wr(),++Lr}function Yr(e){return N===null?(rt(e),e.wv):e.f&2?it(e).wv:(N.get(e)??e).wv}function Xr(e,t){if(e!==null){Vr!==0&&N!==null&&(Vr+=t.length,Vr>1e5&&(Hr??=new Map));for(var n=0;n<t.length;n++)if(Yr(e[n])!==t[n])return!1}return!0}function Zr(e,t,n=null){if(e!==null)for(var r=0;r<e.length;r++){var i=e[r];if(i.f&2){var a=i;if(N===null?rt(i):a=it(i),a.wv>t){if(a===i?i.f&67108864:!(`dv`in a))return!0;if(n===null)n=new Set;else if(n.has(a))continue;if(Zr(a.deps,t,n))return!0;n.add(a)}}else if(Yr(i)>t)return!0}return!1}function Qr(e){return!!(e.f&4194320)&&ht?.get_record(e)||e}function $r(e){var t=e.f;if(!(t&6144))return!1;if(t&67108864){if(Zr(e.deps,e.wv))return!0}else if(t&2048)return!0;else{var n=Qr(e),r=n.deps,i=n.dv;if(i===null)return!0;if(N===null){var a=Vr!==0,o=Ur;if(a&&(Vr+=i.length,Vr>1e5&&(Hr??=new Map,!(t&512)&&Hr.get(e)===null)))return!1;for(var s=0,c=i.length;s<c;s++){var l=r[s];if(rt(l),l.wv!==i[s])return!0}a&&(t&514)==2&&o===Ur&&Hr?.set(e,null)}else if(!Xr(r,i))return!0}return t&512&&He(e,g),!1}function ei(e,t,n){var r=e.reactions;if(r!==null&&!(Ar!==null&&Ar.has(e)))for(var i=n===void 0?_:v,a=0;a<r.length;a++){var o=r[a];if(o.f&2){var s=o;if(n??=new Set,n.has(s))continue;n.add(s),ei(s,t,n)}else t===o&&P.ensure().schedule(t,i)}}var ti=null;function ni({deps:e,dv:t}){return t===null||t.some((t,n)=>e[n].wv!==t)}function ri(e,t){return e!==null&&!e.is_fork&&!t.is_fork&&t.id<e.id&&(N===null||t.previous.size===0||e.folded.includes(t))}function ii(e){return!(e&4194304)&&(e&32784)!=32784?!1:ht!==null&&ht===M}function ai(e){var t=Mr,n=Nr,r=Pr,i=Fr,a=W,o=Ar,s=We,c=Er,l=zr,u=e.f;Mr=null,Nr=0,Pr=null,Fr=null,W=u&96?null:e,Ar=null,Ge(e.ctx),Er=!1,zr=++Rr;var d=ti;ti=null;try{e.f|=re;var f=(0,e.fn)();if(e.f|=x,oi(e,u,f,!1),Ye()&&Fr!==null&&!Er&&(Mr!==null||Nr>0)&&!(e.f&6146))for(var p=0;p<Fr.length;p++)ei(Fr[p],e);if(a!==null&&a!==e){if(Rr++,a.deps!==null)for(let e=0;e<n;e+=1)a.deps[e].rv=Rr;if(t!==null)for(let e of t)e.rv=Rr;Fr!==null&&(i===null?i=Fr:i.push(...Fr))}return f}catch(t){var m=t;try{m=Un(t)}finally{oi(e,u,m,m===t)}return m}finally{ti?.signal,e.f^=re,Mr=t,Nr=n,Pr=r,Fr=i,W=a,Ar=o,Ge(s),Er=c,zr=l,ti=d}}function oi(e,t,n,r){var i=e.deps,a=Nr+(Mr===null?0:Mr.length),o=e.dv;if(!(e.f&16384)){if(t&2&&Sr){for(var s=0,c=0;c<a;c++){var l=c<Nr?i[c]:Mr[c-Nr];s=Math.max(s,Ci(l))}Tr={v:n,wv:s,e:r,assigned:(t&oe)!==0}}else if(t&2&&N===null&&st!==null&&st.next!==null&&li(e,t),Mr===null&&N===null&&o!==null&&a===i?.length&&e.edges===i&&!(t&4194320)){for(var u=0;u<a;u++)o[u]=i[u].wv;o.length!==a&&(o.length=a),t&2&&si(e,n,r)}else ci(e,t,a,n,r)}}function si(e,t,n){var r=e.f&~oe;(n||r&8388608||!e.equals(t))&&(e.v=t,e.wv=Jr(!0),r=n?r|ae:r&~ae),e.f=r,Ue(e)}function ci(e,t,n,r,a){var o=ii(t);if(N!==null&&t&2){var s=N.get(e);s!==void 0&&s.wv!==e.wv&&(o=!0)}var c=e.deps,l=c;(Mr!==null||Nr!==c?.length)&&(l=Nr===0?Mr:c.slice(0,Nr).concat(Mr??[]));for(var u=!o&&N===null&&e.dv!==null?e.dv:[],d=0;d<n;d++){var f=l[d];u[d]=ui(f),N!==null&&t&2&&(u[d]!==f.wv||(f.f&1026)==2)&&(o=!0)}u.length!==n&&(u.length=n),!o&&N!==null&&t&2&&li(e,t);var p=o||pi(e),m=Jn()&&!!(e.f&512),h=e.edges;if(o&&h!==null){if(Mr!==null){e.edges=h=h.slice();for(f of Mr)i.call(h,f)||(h.push(f),m&&(f.reactions??=[]).push(e))}}else if(!p&&h===c){if(h!==null)for(d=Nr;d<h.length;d++)gi(e,h[d]);if(m&&Mr!==null)for(f of Mr)(f.reactions??=[]).push(e);e.edges=l}else{var g=new Set(l);if(p)for(var _=st;_!==null;_=_.next)for(f of _.records?.get(e)?.deps??[])g.add(f);var v=p?Array.from(g):l;for(f of h??[])g.delete(f)||gi(e,f);if(m)for(f of g)(f.reactions??=[]).push(e);e.edges=v}if(o){var y=ht;(y.records??=new Map).set(e,t&2?{deps:l,dv:u,v:r,e:a,wv:di(e,y,r,a),ac:ti}:{deps:l,dv:u,ac:ti})}else e.deps=l,e.dv=u,t&2&&(si(e,r,a),ht?.records?.delete(e))}function li(e,t){var n=e.dv;if(!(n===null||n.length===0||t&67108864)){for(var r,i=null,a=i!==null&&M!==null&&M.is_fork&&!i.signal.aborted,o=st;o!==null;o=o.next)o!==ht&&!o.records?.has(e)&&(i===null||a||ri(M,o))&&(r??={deps:e.deps,dv:n.slice(),v:e.v,wv:e.wv,e:(t&ae)!==0},(o.records??=new Map).set(e,r));a&&r!==void 0&&(r.ac=i,e.ac=null)}}function ui(e){if(N===null)return e.wv;if(e.f&2){var t=mt.get(e);return t===void 0?Pr?.get(e)??-1:t.wv}return(N.get(e)??e).wv}function di(e,t,n,r){if(!r){var i=t.get_record(e);if(i!==void 0&&!i.e&&e.equals.call(i,n))return i.wv;if(!(e.f&8388608)&&e.equals(n))return e.wv}return Jr(!0)}function fi(e,t){if(e.deps=t.deps,e.dv=e.f&2?t.dv.slice():t.dv,e.f&2){var n=e;n.v=t.v,n.wv=t.wv,n.f=(t.e?n.f|ae:n.f&~ae)&~oe,Ue(n)}e.ac=t.ac??null,t.ac=null}function pi(e){for(var t=st;t!==null;t=t.next)if(t.records?.has(e))return!0;return!1}function mi(e){var t=e.edges,n=e.deps;if(!(t===n||pi(e))){for(var r of t)n!==null&&i.call(n,r)||gi(e,r);e.edges=n}}function hi(e,t){var n=e.reactions??=[];i.call(n,t)||n.push(t)}function gi(e,t){let n=t.reactions;if(n!==null){var a=r.call(n,e);if(a!==-1){var o=n.length-1;o===0?n=t.reactions=null:(n[a]=n[o],n.pop())}}if(n===null&&t.f&2&&(Mr===null||!i.call(Mr,t))){var s=t;s.f&512&&(s.f^=512,mt?.delete(s)),s.v!==he&&Ue(s),at(s),_i(s)}}function _i(e){var t=e.edges;if(t!==null)for(var n=0;n<t.length;n++)gi(e,t[n])}function vi(e){var t=e.f;if(!(t&16384)){He(e,g);var n=Or;Or=e;try{if(t&16777232?or(e):ar(e),ir(e),e.f&16384)return;var r=ai(e);e.teardown=typeof r==`function`?r:null,t&96||(e.wv=Lr)}finally{Or=n}}}async function yi(){await Promise.resolve(),F()}function G(e){var t=e.f,n=!!(t&2),r=!1;gr?.add(e);var a=null;if(W!==null&&!Er&&!(Or!==null&&Or.f&16384)&&(Ar===null||!Ar.has(e))){r=n&&!(e.f&512)&&!!(W.f&512);var o=W.deps;if(W.f&2097152)e.rv<Rr&&(e.rv=Rr,Mr===null&&o!==null&&o[Nr]===e?Nr++:Mr===null?Mr=[e]:Mr.push(e));else{a=W;var s=W.edges;s!==null&&i.call(s,e)||(W.edges=s===null?[e]:[...s,e]),hi(e,W)}}if(Sr){var c=Si(e);if(c!==void 0){if(c.e)throw c.v;return c.v}}var l;if(n){var u=e,d=(u.f&x)===0;if(r&&(u.f|=512),!(t&512)&&!d&&Vr===0){Vr=1;try{N===null?rt(u):l=it(u)}finally{Gr()}}else N===null?rt(u):l=it(u);if(l!==void 0&&!(u.f&512)&&W!==null&&!Er&&W.f&2097152){var f=(Pr??=new Map).get(u);Pr.set(u,f===void 0||f===l.wv?l.wv:-1)}r&&!d&&(ot(u),xi(u))}else N!==null&&(l=N.get(e));if(a!==null&&bi(a,e,l===void 0?e.wv:l.wv),l!==void 0&&l!==e){if(l.e)throw l.v;return l.v}if(e.f&8388608)throw e.v;return e.v}function bi(e,t,n){var r=Qr(e),a=r.deps;r.dv===null||a!==null&&i.call(a,t)||(r.deps=a===null?[t]:[...a,t],r.dv.push(n))}function xi(e){if(e.f|=512,e.edges!==null)for(let t of e.edges)hi(t,e),t.f&2&&!(t.f&512)&&(ot(t),xi(t))}function Si(e){var t=e.wv>Cr?void 0:ut?.reverted_values.get(e);if(!(e.f&2))return t;var n=e,r=(ut??ft()).derived_cache,i=r.get(n);if(i!==void 0)return i;var a=t??N?.get(n),o=a===void 0?(n.f&oe)!==0:a.assigned,s=a===void 0&&!o?n.dv:null,c=n.deps??[],l=o||s!==null,u=s?.length??c.length;a??={v:n.v,wv:n.wv,e:(n.f&ae)!==0,assigned:(n.f&oe)!==0};for(var d=0;l&&d<u;d++){var f=Ci(c[d]);l=s===null?f<=a.wv:f===s[d]}return l?i=a:(nt(n),i=Tr,a.wv<i.wv&&!a.e&&!i.e&&n.equals.call(a,i.v)&&(i.wv=a.wv)),r.set(n,i),i}function Ci(e){return(Si(e)??N?.get(e)??e).wv}function wi(e){var t=Er;try{return Er=!0,e()}finally{Er=t}}[...`allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback`.split(`.`)];var Ti=[`touchstart`,`touchmove`];function Ei(e){return Ti.includes(e)}var Di=Symbol(`events`),Oi=Symbol(`propagation stopped at`),ki=new Set,Ai=new Set;function ji(e,t,n,r={}){var i=Xe!=null;function a(...e){if(i)return br(()=>n?.apply(this,e));var a=e[0];if(r.capture||Ri.call(t,a),r.capture||a[Oi]!==t)return br(()=>n?.call(this,a))}return Ln(t,e,a,r),a}function Mi(e,t,n,r,i){var a={capture:r,passive:i},o=ji(e,t,n,a);Xe==null&&(t===document.body||t===window||t===document||t instanceof HTMLMediaElement)&&Yn(()=>{Rn(t,e,o,a)})}function K(e,t,n){(t[Di]??={})[e]=n}function Ni(e){for(var t=0;t<e.length;t++)ki.add(e[t]);for(var n of Ai)n(e)}var Pi=new Map;function Fi(e){var t=new Set,n=n=>{for(var r=0;r<n.length;r++){var i=n[r];if(!t.has(i)){t.add(i);var a=Ei(i);for(let t of[e,document]){var o=Pi.get(t);o===void 0&&(o=new Map,Pi.set(t,o));var s=o.get(i);s===void 0?(t.addEventListener(i,Ri,{passive:a}),o.set(i,1)):o.set(i,s+1)}}}};return n(a(ki)),Ai.add(n),()=>{for(var r of t)for(let t of[e,document]){var i=Pi.get(t),a=i.get(r);--a==0?(t.removeEventListener(r,Ri),i.delete(r),i.size===0&&Pi.delete(t)):i.set(r,a)}Ai.delete(n)}}var Ii=null,Li=!1;function Ri(e){var t=this,n=e.cancelBubble;if(!(n&&e[Oi]===t)){n||delete e[Oi];var r=t.ownerDocument,i=e.type,a=e.composedPath?.()||[],s=a[0]||e.target;Ii=e,Li||(Li=!0,setTimeout(()=>{Li=!1,Ii=null}));var c=0,l=Ii===e&&e[Di];if(l){var u=a.indexOf(l);if(u!==-1&&(t===document||t===window)){e[Di]=t;return}var d=a.indexOf(t);if(d===-1)return;u<=d&&(c=u)}if(s=a[c]||e.target,s!==t){o(e,`currentTarget`,{configurable:!0,get(){return s||r}});var f=W,p=Or;Dr(null),kr(null);try{for(var m,h=[];s!==null&&s!==t;){try{var g=s[Di]?.[i];g==null||s.disabled&&e.target!==s||g.call(s,e)}catch(e){m?h.push(e):m=e}if(e.cancelBubble){n||(e[Oi]=t);break}c++,s=c<a.length?a[c]:null}if(m){for(let e of h)queueMicrotask(()=>{throw e});throw m}}finally{s=null,e[Di]=t,delete e.currentTarget,Dr(f),kr(p)}}}}var zi=globalThis?.window?.trustedTypes&&globalThis.window.trustedTypes.createPolicy(`svelte-trusted-html`,{createHTML:e=>e});function Bi(e){return zi?.createHTML(e)??e}function Vi(e){var t=hn(`template`);return Fn(t,Bi(e.replaceAll(`<!>`,`<!---->`))),t.content}function Hi(e,t){var n=Or;n.nodes===null&&(n.nodes={start:e,end:t,a:null,t:null})}function q(e,t){var n=!!(t&1),r,i=!e.startsWith(`<!>`);return()=>{if(T)return Hi(D,null),D;r===void 0&&(r=Vi(i?e:`<!>`+e),n||(r=un(r)));var t=In(r,!0);return n?Hi(un(t),Cn(t)):Hi(t,t),t}}function Ui(e=``){if(!T){var t=sn(e+``);return Hi(t,t),t}var n=D;return xn(n)===3?yn(n):(En(n,n=cn()),O(n)),Hi(n,n),n}function Wi(){if(T)return Hi(D,null),D;var e=gn(),t=_n(``),n=ln();return Tn(e,t),Tn(e,n),Hi(t,n),e}function J(e,t){if(T){var n=Or;n.f&32768&&n.nodes.end!==null||(n.nodes.end=D),ye()}else e!==null&&En(e,t)}var Gi=ee|te,Ki=class{parent;is_pending=!1;transform_error;#e;#t=T?D:null;#n;#r;#i;#a=null;#o=null;#s=null;#c=null;local_pending_count=0;#l=[];effect_pending=null;effect_pending_subscriber=null;constructor(e,t,n,r){this.#e=e,this.#n=t,this.#r=e=>{var t=Or;t.b=this,t.f|=128,n(e)},this.parent=Or.b,this.transform_error=r??this.parent?.transform_error??(e=>e),this.#i=nr(()=>{if(T){let e=Se(this.#t);if(ye(),e.startsWith(`[?`)){let t=JSON.parse(e.slice(2));this.#d(t)}else this.#u()}else this.#m()},Gi),T&&(this.#e=D)}#u(){var e=T;try{this.#a=rr(()=>this.#r(this.#e))}catch(t){e&&E(!0),this.error(t)}}#d(e){let t=this.#n.failed,{reset:n,invoke_onerror:r}=this.#f(e);ze(r),t&&(this.#s=rr(()=>{t(this.#e,()=>e,()=>n)}))}#f(e){var t=!1,n=!1;let r=()=>{this.#p()||(t?w():(t=!0,n&&Ie(),this.#s!==null&&dr(this.#s,()=>{this.#s=null}),this.#h(()=>{this.#m()})))};return{reset:r,invoke_onerror:()=>{if(!this.#p())try{n=!0,this.#n.onerror?.(e,r),n=!1}catch(e){Wn(e,this.#i&&this.#i.parent)}}}}#p(){return(this.#i.f&(b|S))!==0}#m(){try{this.local_pending_count=0,this.#a=rr(()=>{this.#r(this.#e)}),P.ensure()}catch(e){this.error(e)}}defer_effect(e){this.#l.push(e)}#h(e){var t=Or,n=W,r=We;kr(this.#i),Dr(this.#i),Ge(this.#i.ctx);try{return P.ensure(),e()}finally{kr(t),Dr(n),Ge(r)}}is_ready(e){return e.is_boundary_ready(this.#a)}reveal(){if(this.is_pending=!1,this.#o&&dr(this.#o,()=>{this.#o=null}),this.#c)try{En(this.#e,this.#c),this.#c=null}finally{}}queue_effects(e){for(let t of this.#l)He(t,_),e.push(t);this.#l.length=0}update_effect_pending(e){}error(e){throw e}};function Y(e,t){var n=t==null?``:typeof t==`object`?`${t}`:t;n!==(e[fe]??=An(e))&&(e[fe]=n,kn(e,`${n}`))}function qi(e,t){return Ji(e,t)}function Ji(e,t){return Yi(e,t)}function Yi(e,{target:t,anchor:n,props:r={},events:i,context:a,intro:o=!0,transformError:s,renderer:c}){var l=void 0,u=$n(()=>{var o=n??Tn(t,ln());new Ki(o,{pending:()=>{}},t=>{Ke({});var n=We;if(a&&(n.c=a),i&&(r.$$events=i),T&&Hi(t,null),l=e(t,r)||Je(),T&&(Or.nodes.end=D,D===null||xn(D)!==8||An(D)!==`]`))throw _e(),C;qe()},s);var u=c?null:Fi(t);return()=>{if(u?.(),o!==n){var e=wn(o);e&&On(e,o)}}});return Xi.set(l,u),l}var Xi=new WeakMap,Zi=class{anchor;#e=new Map;#t=new Map;#n=new Map;#r=new Set;#i=!0;#a=null;constructor(e,t=!0){this.anchor=e,this.#i=t,this.#a=Xe}#o=e=>{if(this.#e.has(e))try{var t=this.#e.get(e),n=this.#t.get(t);if(n)pr(n),this.#r.delete(t);else{var r=this.#n.get(t);r&&(pr(r.effect),this.#t.set(t,r.effect),this.#n.delete(t),Dn(Cn(r.fragment)),En(this.anchor,r.fragment),n=r.effect,n.f&=~ne)}this.#s(e);for(let[e,r]of this.#t){if(e===t||this.#r.has(e))continue;let i=()=>{if(Array.from(this.#e.values()).includes(e)){var t=gn();hr(r,t),Tn(t,ln()),this.#n.set(e,{effect:r,fragment:t})}else cr(r);this.#r.delete(e),this.#t.delete(e)};this.#i||!n?(this.#r.add(e),dr(r,i,!1)):i()}}finally{}};#s=e=>{for(let t of this.#e.keys())t!==e&&t.linked||this.#e.delete(t);let t=Array.from(this.#e.values());for(let[e,n]of this.#n)t.includes(e)||(cr(n.effect),this.#n.delete(e))};ensure(e,t){var n=M,r=mn();if(t&&!this.#t.has(e)&&!this.#n.has(e)){if(r){var i=gn(),a=ln();Tn(i,a);var o=rr(()=>t(a));o.f|=ne,n.unskip_new_effect(o),this.#n.set(e,{effect:o,fragment:i})}else this.#t.set(e,rr(()=>t(this.anchor)))}if(this.#e.set(n,e),r){for(let[t,r]of this.#t)t===e?n.unskip_effect(r):n.skip_effect(r);for(let[t,r]of this.#n)t===e?n.unskip_effect(r.effect):n.skip_effect(r.effect);n.oncommit(this.#o),n.ondiscard(this.#s)}else if(T&&(this.anchor=D),this.#o(n),n!==null&&n.has_skipped_branches){var s=this.#t.get(e);s!==void 0&&n.unskip_effect(s)}}};function X(e,t,n=!1){var r;T&&(r=D,ye());var i=new Zi(e),a=n?ee:0;function o(e,t){if(T){var n=Se(r);if(e!==parseInt(n.substring(1))){var a=xe();O(a),i.anchor=a,E(!1),i.ensure(e,t),E(!0);return}}i.ensure(e,t)}nr(()=>{var e=!1;t((t,n=0)=>{e=!0,o(n,t)}),e||o(-1,null)},a)}function Qi(e){var t,n,r=``;if(typeof e==`string`||typeof e==`number`)r+=e;else if(typeof e==`object`){if(Array.isArray(e)){var i=e.length;for(t=0;t<i;t++)e[t]&&(n=Qi(e[t]))&&(r&&(r+=` `),r+=n)}else for(n in e)e[n]&&(r&&(r+=` `),r+=n)}return r}function $i(){for(var e,t,n=0,r=``,i=arguments.length;n<i;n++)(e=arguments[n])&&(t=Qi(e))&&(r&&(r+=` `),r+=t);return r}function ea(e){return typeof e==`object`?$i(e):e??``}var ta=[...` 	
\r\f\xA0\v﻿`];function na(e,t,n){var r=e==null?``:``+e;if(t&&(r=r?r+` `+t:t),n){for(var i of Object.keys(n))if(n[i])r=r?r+` `+i:i;else if(r.length)for(var a=i.length,o=0;(o=r.indexOf(i,o))>=0;){var s=o+a;(o===0||ta.includes(r[o-1]))&&(s===r.length||ta.includes(r[s]))?r=(o===0?``:r.substring(0,o))+r.substring(s+1):o=s}}return r===``?null:r}function ra(e,t=!1){var n=t?` !important;`:`;`,r=``;for(var i of Object.keys(e)){var a=e[i];a!=null&&a!==``&&(r+=` `+i+`: `+a+n)}return r}function ia(e){return e[0]!==`-`||e[1]!==`-`?e.toLowerCase():e}function aa(e,t){if(t){var n=``,r,i;if(Array.isArray(t)?(r=t[0],i=t[1]):r=t,e){e=String(e).replaceAll(/\/\*.*?\*\//g,``).trim();var a=!1,o=0,s=!1,c=[];r&&c.push(...Object.keys(r).map(ia)),i&&c.push(...Object.keys(i).map(ia));var l=0,u=-1;let t=e.length;for(var d=0;d<t;d++){var f=e[d];if(s?f===`/`&&e[d-1]===`*`&&(s=!1):a?a===f&&(a=!1):f===`/`&&e[d+1]===`*`?s=!0:f===`"`||f===`'`?a=f:f===`(`?o++:f===`)`&&o--,!s&&a===!1&&o===0){if(f===`:`&&u===-1)u=d;else if(f===`;`||d===t-1){if(u!==-1){var p=ia(e.substring(l,u).trim());if(!c.includes(p)){f!==`;`&&d++;var m=e.substring(l,d).trim();n+=` `+m+`;`}}l=d+1,u=-1}}}}return r&&(n+=ra(r)),i&&(n+=ra(i,!0)),n=n.trim(),n===``?null:n}return e==null?null:String(e)}function oa(e,t){return t}function sa(e,t,n){for(var r=[],i=t.length,o,s=0;s<i;s++){let n=t[s];dr(n,()=>{if(o){if(o.pending.delete(n),o.done.add(n),o.pending.size===0){var t=e.outrogroups;la(e,a(o.done)),t.delete(o),t.size===0&&(e.outrogroups=null)}}else r.push(n)},!1)}if(r.length===i){var c=n!==null&&e.pending.size===0;if(c){var l=n,u=wn(l);pn(u),Tn(u,l),e.items.clear()}la(e,t,!c)}else{o={pending:new Set(t),done:new Set(r)};for(let e of r)o.pending.delete(e);(e.outrogroups??=new Set).add(o)}}function ca(e){var t=new Set;for(let n of e.pending.values())for(let r of n)t.add(e.items.get(r).e);return t}function la(e,t,n=!0){for(var r=e.pending.size>0?ca(e):void 0,i=0;i<t.length;i++){var a=t[i];r?.has(a)?(a.f|=ne,hr(a,gn()),a!==e.effect.last&&(ya(e,a.prev,a.next),ya(e,e.effect.last,a),ya(e,a,null))):cr(t[i],n)}}function ua(e,t){if(e.outrogroups!==null){for(let n of e.outrogroups)if(n.pending.has(t)||n.done.has(t))return!0}return!1}var da=new WeakMap,fa={};function pa(){var e=da.get(Xe??fa);if(e)return e;var t=ln();return da.set(Xe??fa,t),t}function ma(e,t,r,i,o,s=null){var c=e,l=new Map;if(t&4){var u=e;c=T?O(un(u)):Tn(u,ln())}T&&ye();var d=null,f=tt(()=>{var e=r();return n(e)?e:e==null?[]:a(e)}),p=new Map,m=!0;function h(e){if(!(v.effect.f&16384)){try{v.pending.delete(e);var n=G(f);v.fallback=d,ga(v,n,c,t,i),d!==null&&(n.length===0?d.f&33554432?(d.f^=ne,va(d,null,c)):pr(d):dr(d,()=>{d=null}))}finally{}_()}}function g(e){v.pending.delete(e),v.effect.f&16384||_()}function _(){for(var e,t=v.effect.last;t!==null;){var n=t.prev;if(t.f&32&&t!==d){if(!(t.f&33554432))break;e??=ca(v),!e.has(t)&&!ua(v,t)&&cr(t)}t=n}}var v={effect:nr(()=>{var e=G(f),n=e.length;let a=!1;T&&Se(c)===`[!`!=(n===0)&&(c=xe(),O(c),E(!1),a=!0);for(var u=new Set,_=M,v=mn(),y=0;y<n;y+=1){T&&xn(D)===8&&An(D)===`]`&&(c=D,a=!0,E(!1));var b=e[y],x=i(b,y),S=m?null:l.get(x);S?(S.v&&qt(S.v,b),S.i&&qt(S.i,y),v&&_.unskip_effect(S.e)):(S=_a(l,m?c:pa(),b,x,y,o,t,r),m||(S.e.f|=ne,v&&_.unskip_new_effect(S.e)),l.set(x,S)),u.add(x)}if(n===0&&s&&!d&&(m?d=rr(()=>s(c)):(d=rr(()=>s(pa())),d.f|=ne,v&&_.unskip_new_effect(d))),v&&d!==null&&(n===0?_.unskip_effect(d):_.skip_effect(d)),n>u.size&&De(``,``,``),T&&n>0&&O(xe()),!m){if(p.set(_,u),v){for(let[e,t]of l)u.has(e)||_.skip_effect(t.e);_.oncommit(h),_.ondiscard(g)}else if(h(_),_!==null&&_.has_skipped_branches){for(let e of u){var ee=l.get(e);ee!==void 0&&_.unskip_effect(ee.e)}n===0&&d!==null&&_.unskip_effect(d)}}a&&E(!0),G(f)}),flags:t,items:l,pending:p,outrogroups:null,fallback:d};m=!1,T&&(c=D)}function ha(e){for(;e!==null&&!(e.f&32);)e=e.next;return e}function ga(e,t,n,r,i){var o=!!(r&8),s=t.length,c=e.items,l=ha(e.effect.first),u,d=null,f,p=[],m=[],h,g,_,v;if(o)for(v=0;v<s;v+=1)h=t[v],g=i(h,v),_=c.get(g).e,_.f&33554432||(_.nodes?.a?.measure(),(f??=new Set).add(_));for(v=0;v<s;v+=1){if(h=t[v],g=i(h,v),_=c.get(g).e,e.outrogroups!==null)for(let t of e.outrogroups)t.pending.delete(_),t.done.delete(_);if(_.f&8192&&(pr(_),o&&(_.nodes?.a?.unfix(),(f??=new Set).delete(_))),_.f&33554432){if(_.f^=ne,_===l)va(_,null,n);else{var y=d?d.next:l;_===e.effect.last&&(e.effect.last=_.prev),_.prev&&(_.prev.next=_.next),_.next&&(_.next.prev=_.prev),ya(e,d,_),ya(e,_,y),va(_,y,n),d=_,p=[],m=[],l=ha(d.next);continue}}if(_!==l){if(u!==void 0&&u.has(_)){if(p.length<m.length){var b=m[0],x;d=b.prev;var S=p[0],ee=p[p.length-1];for(x=0;x<p.length;x+=1)va(p[x],b,n);for(x=0;x<m.length;x+=1)u.delete(m[x]);ya(e,S.prev,ee.next),ya(e,d,S),ya(e,ee,b),l=b,d=ee,--v,p=[],m=[]}else u.delete(_),va(_,l,n),ya(e,_.prev,_.next),ya(e,_,d===null?e.effect.first:d.next),ya(e,d,_),d=_;continue}for(p=[],m=[];l!==null&&l!==_;)(u??=new Set).add(l),m.push(l),l=ha(l.next);if(l===null)continue}_.f&33554432||p.push(_),d=_,l=ha(_.next)}if(e.outrogroups!==null){for(let t of e.outrogroups)t.pending.size===0&&(la(e,a(t.done)),e.outrogroups?.delete(t));e.outrogroups.size===0&&(e.outrogroups=null)}if(l!==null||u!==void 0){var te=[];if(u!==void 0)for(_ of u)_.f&8192||te.push(_);for(;l!==null;)!(l.f&8192)&&l!==e.fallback&&te.push(l),l=ha(l.next);var re=te.length;if(re>0){var ie=r&4&&s===0?n:null;if(o){for(v=0;v<re;v+=1){var ae=te[v].nodes?.a;ae?.measure(),ae?.capture_size()}for(v=0;v<re;v+=1)te[v].nodes?.a?.set_position();for(v=0;v<re;v+=1)te[v].nodes?.a?.set_transform()}sa(e,te,ie)}}o&&ze(()=>{if(f!==void 0)for(_ of f)_.nodes?.a?.apply()})}function _a(e,t,n,r,i,a,o,s){var c=o&1?o&16?Ut(n):Wt(n,!1,!1):null,l=o&2?Ut(i):null;return{v:c,i:l,e:rr(()=>(a(t,c??n,l??i,s),()=>{e.delete(r)}))}}function va(e,t,n){if(e.nodes)for(var r=e.nodes.start,i=e.nodes.end,a=t&&!(t.f&33554432)?t.nodes.start:n;r!==null;){var o=dn(r);if(En(a,r),r===i)return;r=o}}function ya(e,t,n){t===null?e.effect.first=n:t.next=n,n===null?e.effect.last=t:n.prev=t}function Z(e,t,n,r,i,a){var o=e[ue];if(T||o!==n||o===void 0){var s=na(n,r,a);T&&s===Mn(e,`class`)||(s==null?Nn(e,`class`):t?e.className=s:vn(e,`class`,s)),e[ue]=n}else if(a&&i!==a)for(var c in a){var l=!!a[c];(i==null||l!==!!i[c])&&Hn(e,c,l)}return a}function ba(e,t={},n,r){for(var i in n){var a=n[i];t[i]!==a&&(n[i]==null?Bn(e,i):zn(e,i,a,r))}}function xa(e,t,n,r){var i=e[de];if(T||i!==t){var a=aa(t,r);T&&a===Mn(e,`style`)||(a==null?Nn(e,`style`):Vn(e,a)),e[de]=t}else r&&(Array.isArray(r)?(ba(e,n?.[0],r[0]),ba(e,n?.[1],r[1],`important`)):ba(e,n,r));return r}function Sa(e,t){t?Pn(e,`selected`)||vn(e,`selected`,``):Nn(e,`selected`)}function Ca(e,t){var r=e.__defaultValue,i=e.multiple,a=i?r??[]:null;if(!i||n(a)){var o=e.selectedIndex,s=t&&i?new Set(e.selectedOptions):null;for(var c of e.options){var l=Da(c);Sa(c,i?a.includes(l):tn(l,r))}if(t){if(s!==null)for(c of e.options){var u=s.has(c);c.selected!==u&&(c.selected=u)}else e.selectedIndex!==o&&(e.selectedIndex=o)}}}function wa(e,t,r=!1){if(e.multiple){if(t==null)return;if(!n(t))return ve();for(var i of e.options)i.selected=t.includes(Da(i))}else{for(i of e.options)if(tn(Da(i),t)){i.selected=!0;return}r&&t===void 0||(e.selectedIndex=-1)}}function Ta(e){var t=new MutationObserver(t=>{t.every(Oa)||(`__defaultValue`in e&&Ca(e,!1),`__value`in e&&wa(e,e.__value))});t.observe(e,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[`value`]}),Yn(()=>{t.disconnect()})}function Ea(e,t,n=t){var r=new WeakSet,i=!0;xr(e,`change`,t=>{var i=t?`[selected]`:`:checked`,a;if(e.multiple)a=[].map.call(e.querySelectorAll(i),Da);else{var o=e.querySelector(i)??e.querySelector(`option:not([disabled])`);a=o&&Da(o)}n(a),e.__value=a,M!==null&&r.add(M)}),er(()=>{var a=t();if(!(e===document.activeElement&&r.has(ht))){if(wa(e,a,i),i&&a===void 0){var o=e.querySelector(`:checked`);o!==null&&(a=Da(o),n(a))}e.__value=a,i=!1}})}function Da(e){return`__value`in e?e.__value:e.value}function Oa(e){if(e.target.closest(`selectedcontent`)!==null)return!0;if(e.type===`childList`){var t=[...e.addedNodes,...e.removedNodes];return t.length>0&&t.every(e=>e.nodeName===`SELECTEDCONTENT`)}return!1}var ka=Symbol(`is custom element`),Aa=Symbol(`is html`),ja=me?`link`:`LINK`;function Q(e){if(T){var t=!1,n=()=>{if(!t){if(t=!0,Pn(e,`value`)){var n=e.value;$(e,`value`,null),e.value=n}if(Pn(e,`checked`)){var r=e.checked;$(e,`checked`,null),e.checked=r}}};e[pe]=n,ze(n),yr()}}function Ma(e,t){var n=Na(e);n.checked!==(n.checked=t??void 0)&&jn(e,t)}function $(e,t,n,r){var i=Na(e);if(!(T&&(i[t]=Mn(e,t),t===`src`||t===`srcset`||t===`href`&&Sn(e)===ja))){var a=i[t];a!==(i[t]=n)&&(n==null?Nn(e,t):typeof n!=`string`&&Fa(e).has(t)?e[t]=n:(!T||typeof n!=`number`&&typeof n!=`boolean`||a!==String(n))&&vn(e,t,n))}}function Na(e){return e[le]??={[ka]:Sn(e).includes(`-`),[Aa]:Xe==null&&e.namespaceURI===`http://www.w3.org/1999/xhtml`}}var Pa=new Map;function Fa(e){var t=Mn(e,`is`),n=t||Sn(e),r=Pa.get(n);if(r)return r;r=new Set,customElements&&(t||n.includes(`-`))&&!customElements.get(t||n.toLowerCase())||Pa.set(n,r);for(var i,a=e,o=Element.prototype;o!==a;){for(var s in i=c(a))i[s].set&&s!==`innerHTML`&&s!==`textContent`&&s!==`innerText`&&r.add(s);a=d(a)}return r}function Ia(e,t,n=t){var r=new WeakSet;xr(e,`input`,async i=>{var a=i?e.defaultValue:e.value;if(a=Ra(e)?za(a):a,n(a),M!==null&&r.add(M),await yi(),a!==(a=t())){var o=e.selectionStart,s=e.selectionEnd,c=e.value.length;if(e.value=a??``,s!==null){var l=e.value.length;o===s&&s===c&&l>c?(e.selectionStart=l,e.selectionEnd=l):(e.selectionStart=o,e.selectionEnd=Math.min(s,l))}}}),(T&&e.defaultValue!==e.value||wi(t)==null&&e.value)&&(n(Ra(e)?za(e.value):e.value),M!==null&&r.add(M)),tr(()=>{var n=t();e===document.activeElement&&r.has(ht)||Ra(e)&&n===za(e.value)||(e.type!==`date`||n||e.value)&&n!==e.value&&(e.value=n??``)})}function La(e,t,n=t){xr(e,`change`,t=>{n(t?e.defaultChecked:e.checked)}),(T&&e.defaultChecked!==e.checked||wi(t)==null)&&n(e.checked),tr(()=>{e.checked=!!t()})}function Ra(e){var t=e.type;return t===`number`||t===`range`}function za(e){return e===``?null:+e}function Ba(e,t){return e===t||e?.[se]===t}function Va(e=Je(),t,n,r){var i=We.r,a=Or;return er(()=>{var o,s;return tr(()=>{o=s,s=r?.()||[],wi(()=>{Ba(n(...s),e)||(t(e,...s),o&&Ba(n(...o),e)&&t(null,...o))})}),()=>{let r=a;for(;r!==i&&r.parent!==null&&r.parent.f&33554432;)r=r.parent;let o=()=>{s&&Ba(n(...s),e)&&t(null,...s)},c=r.teardown;r.teardown=()=>{o(),c?.()}}}),e}function Ha(e){We===null&&Ee(`onMount`),Xn(()=>{let t=wi(e);if(typeof t==`function`)return t})}on(),typeof window<`u`&&((globalThis.__svelte??={}).v??=new Set).add(`5`);var Ua=q(`<div data-testid="builder-splash" role="status"><div class="gvm-splash-bg svelte-1jhhqnw" aria-hidden="true"></div> <div class="gvm-splash-core svelte-1jhhqnw"><div class="icon-stage anim-b-glitch svelte-1jhhqnw"><svg class="icon-layer svelte-1jhhqnw" viewBox="0 0 240 240" aria-hidden="true"><path class="pulse-ring svelte-1jhhqnw" fill="none" stroke="#00F0FF" stroke-linejoin="round"></path></svg> <svg class="icon-layer ghost-c svelte-1jhhqnw" viewBox="0 0 240 240" aria-hidden="true"><path fill="none" stroke="#00F0FF" stroke-width="11.5" stroke-linejoin="round" class="svelte-1jhhqnw"></path></svg> <svg class="icon-layer ghost-r svelte-1jhhqnw" viewBox="0 0 240 240" aria-hidden="true"><path fill="none" stroke="#FF2A6D" stroke-width="11.5" stroke-linejoin="round" class="svelte-1jhhqnw"></path></svg> <svg class="icon-layer slice-layer svelte-1jhhqnw" viewBox="0 0 240 240" aria-hidden="true"><path fill="#0C1421" stroke="#00F0FF" stroke-width="11.5" stroke-linejoin="round" class="svelte-1jhhqnw"></path></svg> <svg class="icon-layer icon-main svelte-1jhhqnw" viewBox="0 0 240 240" role="img"><path class="hex-bg svelte-1jhhqnw" fill="#0C1421"></path><path class="hex-border svelte-1jhhqnw" fill="none" stroke="#1FB4F8" stroke-width="11.5" stroke-linejoin="round"></path><g class="cube-pieces svelte-1jhhqnw"><path class="p1 svelte-1jhhqnw" d="M 94.45 62.75 L 111.34 53 Q 120 48 128.66 53 L 178.60 81.84 L 153.05 96.59 Z" fill="#6264F5"></path><path class="p2 svelte-1jhhqnw" d="M 61.40 81.84 L 86.95 67.08 L 145.55 100.92 L 120 115.67 Z" fill="#22B8FA"></path><path class="p3 svelte-1jhhqnw" d="M 57.65 88.33 L 83.20 103.08 L 83.20 170.75 L 66.31 161 Q 57.65 156 57.65 146 Z" fill="#6264F5"></path><path class="p4 svelte-1jhhqnw" d="M 90.70 107.41 L 116.25 122.16 L 116.25 189.83 L 90.70 175.08 Z" fill="#22B8FA"></path><path class="p5 svelte-1jhhqnw" d="M 123.75 122.16 L 182.35 88.33 L 182.35 117.84 L 123.75 151.67 Z" fill="#7AD8FD"></path><path class="p6 svelte-1jhhqnw" d="M 123.75 160.33 L 182.35 126.50 L 182.35 146 Q 182.35 156 173.69 161 L 123.75 189.83 Z" fill="#1D58E8"></path></g></svg></div> <div class="splash-app-name svelte-1jhhqnw"> </div> <div class="splash-loader-track svelte-1jhhqnw" aria-hidden="true"><div class="splash-loader-fill svelte-1jhhqnw"></div></div></div></div>`);function Wa(e,t){Ke(t,!0);let n=`M 106.14 24 Q 120 16 133.86 24 L 196.21 60 Q 210.07 68 210.07 84 L 210.07 156 Q 210.07 172 196.21 180 L 133.86 216 Q 120 224 106.14 216 L 43.79 180 Q 29.93 172 29.93 156 L 29.93 84 Q 29.93 68 43.79 60 Z`;function r(){if(typeof window>`u`)return!1;let e=new URLSearchParams(window.location.search);return e.get(`nosplash`)===`1`?!1:e.get(`splash`)===`1`||!(navigator.webdriver||window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches)}let i=L($t(r())),a=L(!1),o,s;function c(){G(i)&&!G(a)&&(R(a,!0),window.clearTimeout(o),s=window.setTimeout(()=>{R(i,!1)},340))}Ha(()=>{if(!G(i))return;o=window.setTimeout(c,1520);let e=e=>{(e.key===`Escape`||e.key===`Enter`||e.key===` `)&&(e.preventDefault(),c())};return window.addEventListener(`keydown`,e),()=>{window.clearTimeout(o),window.clearTimeout(s),window.removeEventListener(`keydown`,e)}});var l=Wi(),u=fn(l),d=e=>{var r=Ua();let i;var o=V(z(r),2),s=z(o),l=z(s);$(z(l),`d`,n),k(l);var u=V(l,2);$(z(u),`d`,n),k(u);var d=V(u,2);$(z(d),`d`,n),k(d);var f=V(d,2);$(z(f),`d`,n),k(f);var p=V(f,2),m=z(p);$(m,`d`,n),$(V(m),`d`,n),be(),k(p),k(s);var h=B(V(s,2),!0);be(2),k(o),k(r),U(()=>{i=Z(r,1,`gvm-splash svelte-1jhhqnw`,null,i,{"is-exiting":G(a)}),$(r,`aria-label`,t.appTitle),$(p,`aria-label`,t.appTitle),Y(h,t.appTitle)}),K(`click`,r,c),J(e,r)};X(u,e=>{G(i)&&e(d)}),J(e,l),qe()}Ni([`click`]);function Ga(e,t=!1){return window.__TAURI_INTERNALS__.transformCallback(e,t)}async function Ka(e,t={},n){return window.__TAURI_INTERNALS__.invoke(e,t,n)}function qa(e,t=`asset`){return window.__TAURI_INTERNALS__.convertFileSrc(e,t)}var Ja;(function(e){e.WINDOW_RESIZED=`tauri://resize`,e.WINDOW_MOVED=`tauri://move`,e.WINDOW_CLOSE_REQUESTED=`tauri://close-requested`,e.WINDOW_DESTROYED=`tauri://destroyed`,e.WINDOW_FOCUS=`tauri://focus`,e.WINDOW_BLUR=`tauri://blur`,e.WINDOW_SCALE_FACTOR_CHANGED=`tauri://scale-change`,e.WINDOW_THEME_CHANGED=`tauri://theme-changed`,e.WINDOW_CREATED=`tauri://window-created`,e.WINDOW_SUSPENDED=`tauri://suspended`,e.WINDOW_RESUMED=`tauri://resumed`,e.WEBVIEW_CREATED=`tauri://webview-created`,e.DRAG_ENTER=`tauri://drag-enter`,e.DRAG_OVER=`tauri://drag-over`,e.DRAG_DROP=`tauri://drag-drop`,e.DRAG_LEAVE=`tauri://drag-leave`})(Ja||={});async function Ya(e,t){window.__TAURI_EVENT_PLUGIN_INTERNALS__.unregisterListener(e,t),await Ka(`plugin:event|unlisten`,{event:e,eventId:t})}async function Xa(e,t,n){return Ka(`plugin:event|listen`,{event:e,target:typeof n?.target==`string`?{kind:`AnyLabel`,label:n.target}:n?.target??{kind:`Any`},handler:Ga(t)}).then(t=>async()=>Ya(e,t))}async function Za(e={}){return typeof e==`object`&&Object.freeze(e),await Ka(`plugin:dialog|open`,{options:e})}async function Qa(e={}){return typeof e==`object`&&Object.freeze(e),await Ka(`plugin:dialog|save`,{options:e})}var $a=t({executeModpack:()=>co,executeSupplement:()=>lo});function eo(){return!1}function to(e,t){if(!e)return null;if(e.startsWith(`http://`)||e.startsWith(`https://`)||e.startsWith(`data:`))return e;let n=eo()?qa(e):e;return t&&t>0?`${n}${n.includes(`?`)?`&`:`?`}v=${t}`:n}async function no(e){if(!eo())return`/home/juanmi/Descargas/Narita Boy`;let t=await Za({directory:!0,multiple:!1,title:e});return typeof t==`string`?t:null}async function ro(e,t){if(!eo())return null;let n=await Za({directory:!1,multiple:!1,title:e,filters:[{name:e,extensions:t}]});return typeof n==`string`?n:null}async function io(e,t){if(!eo())return[];let n=await Za({directory:!1,multiple:!0,title:e,filters:[{name:e,extensions:t}]});return Array.isArray(n)?n:typeof n==`string`?[n]:[]}async function ao(e){return eo()?Qa({defaultPath:e,filters:[{name:`JSON`,extensions:[`json`]}]}):null}async function oo(e=null){return eo()?Ka(`cmd_check_toolchain`,{toolsDir:e}):{par2:{name:`par2`,available:!0,path:`/usr/bin/par2`,required_for:`Optical disc PAR2 recovery blocks`},innoextract:{name:`innoextract`,available:!0,path:`/usr/bin/innoextract`,required_for:`Automatic GOG official game ID extraction`},iso_tool:{name:`xorriso`,available:!1,path:null,required_for:`Optional UDF 2.50 .iso export`},ffmpeg:{name:`ffmpeg`,available:!0,path:`/usr/bin/ffmpeg`,required_for:`Optional trailer/audio transcoding`},archive_tool:{name:`7z`,available:!0,path:`/usr/bin/7z`,required_for:`Optional .7z/.rar modpack extraction`}}}async function so(e,t=null){return eo()?Ka(`cmd_inspect_source`,{sourcePath:e,toolsDir:t}):{source_path:e,payload_files:[{rel_path:`setup_narita_boy_nb_release.v1.0.1.61_(85497).exe`,size_bytes:0x581a2f10}],total_payload_bytes:0x581a2f10,suggested_title:`Narita Boy`,suggested_slug:`narita_boy`,suggested_label:`NARITABOY`,suggested_platform:`pc-windows`,suggested_kind:`pc_installer`,detected_entry_id:`gog-1458643195`,detected_version:`1.0.1.61`,id_source:`innoextract`,detected_media:{icon_path:null,box_art_path:null,logo_path:null,background_path:null,galaxy_background_path:null,bgm_path:null,screenshots:[],trailers:[]},detected_extras:[]}}async function co(e){return eo()?Ka(`cmd_execute_modpack`,{request:e}):`Mock mod pack '${e.label}' built cleanly.`}async function lo(e){return eo()?Ka(`cmd_execute_supplement`,{request:e}):`Mock supplement '${e.label}' built cleanly (${e.to_version}).`}async function uo(e){if(!eo()){let t=e.media!==`usb_ssd`,n=e.media===`cd`?68e7:e.media===`dvd5`?46e8:e.media===`dvd9`?84e8:e.media===`bd25`?0x5accccccc:e.media===`bd_re_25`?0x58ccccccc:e.media===`bd_re_50`?0xb20000000:e.media===`bd100`?98784247808:0xb73333333,r=0x581a2f10,i=0x581a2f10,a=t?e.par2_policy===`shielded`?0xbe4d097f:73905550:e.usb_par2_percent?Math.ceil(r*(e.usb_par2_percent/100)):0,o=t?Math.max(0,Math.min(r,n-r)):a,s=o>0?Math.max(4,Math.ceil(o/262144e3)):0;if(t&&e.par2_policy===`shielded`&&r+a>n){let t=Math.ceil(s/2);return{entry_id:e.entry_id||`gog-1458643195`,set_id:`mock-uuidv5-set`,par2_scope:`set`,par2_policy:`shielded`,largest_file_bytes:i,required_par2_bytes:a,total_par2_bytes:o,total_slice_count:s,par2_set_redundancy_percent:100,discs:[{disc_number:1,label:`${e.label||`NARITABOY`}_D1OF2`,media_class:`optical_bd_dl`,budget_bytes:n,payload_bytes:r,par2_bytes:Math.floor(o/2),par2_redundancy_percent:50,estimated_slice_count:t,files:[`windows/installers/setup_${e.slug}.exe`]},{disc_number:2,label:`${e.label||`NARITABOY`}_D2OF2`,media_class:`optical_bd_dl`,budget_bytes:n,payload_bytes:0,par2_bytes:Math.ceil(o/2),par2_redundancy_percent:100,estimated_slice_count:Math.max(1,s-t),files:[]}]}}return{entry_id:e.entry_id||`gog-1458643195`,set_id:`mock-uuidv5-set`,par2_scope:`volume`,par2_policy:t?e.par2_policy:null,largest_file_bytes:i,required_par2_bytes:a,total_par2_bytes:o,total_slice_count:s,par2_set_redundancy_percent:null,discs:[{disc_number:1,label:e.label||`NARITABOY`,media_class:t?`optical_bd_dl`:`removable_ssd`,budget_bytes:n,payload_bytes:r,par2_bytes:o,par2_redundancy_percent:t?100:e.usb_par2_percent??0,estimated_slice_count:s,files:[`windows/installers/setup_${e.slug}.exe`]}]}}return Ka(`cmd_simulate_build`,{request:e})}async function fo(e){if(!eo()){let t=e.media!==`usb_ssd`,n=e.media===`cd`?68e7:e.media===`dvd5`?46e8:e.media===`bd25`?0x5accccccc:e.media===`bd_re_25`?0x58ccccccc:e.media===`bd_re_50`?0xb20000000:0xb73333333,r=12e8,i=t?40:e.usb_par2_percent??0,a=Math.round(i/100*r),o=a>0?Math.max(4,Math.ceil(a/262144e3)):0;return{batch_label:e.batch_label||`GVM_BATCH`,media_class:t?`optical_bd_sl`:`removable_ssd`,budget_bytes:n,total_payload_bytes:r*e.games.length,par2_policy:t?e.par2_policy:null,total_par2_bytes:a*e.games.length,total_slice_count:o*e.games.length,par2_redundancy_percent:i,games:e.games.map(n=>({title:n.title,label:n.label,payload_bytes:r,largest_file_bytes:r,required_par2_bytes:t&&e.par2_policy===`shielded`?2592e6:6e7,par2_bytes:a,par2_redundancy_percent:i,estimated_slice_count:o,file_count:1}))}}return Ka(`cmd_simulate_batch_build`,{request:e})}async function po(e,t){if(!eo())return t({phase:`planning`,percent:10,message:`Planning multi-game disc…`}),await new Promise(e=>setTimeout(e,300)),t({phase:`completed`,percent:100,message:`Built multi-game disc cleanly.`}),{batch_dir:`${e.out}/${e.batch_label}`,iso_path:e.generate_iso?`${e.out}/${e.batch_label}.iso`:null,game_dirs:e.games.map(t=>`${e.out}/${e.batch_label}/${t.label}`),verified:e.verify_after_build,verify_summary:e.verify_after_build?`Verified ${e.games.length} preservation volume(s) cleanly`:null};let n=null;try{return n=await Xa(`gvm-builder://progress`,e=>{t(e.payload)}),await Ka(`cmd_execute_batch_build`,{request:e})}finally{n&&n()}}async function mo(e,t){if(!eo())return t({phase:`hashing`,percent:35,message:`Computing streaming SHA-256 digests…`}),await new Promise(e=>setTimeout(e,350)),t({phase:`materializing`,percent:75,message:`Generating PAR2 recovery blocks…`}),await new Promise(e=>setTimeout(e,350)),t({phase:`completed`,percent:100,message:`Built 1 preservation volume cleanly.`}),{entry_id:e.entry_id||`gog-1458643195`,set_id:`0995ba95-6917-5e67-bec6-4b59cd7b52ce`,created_dirs:[`${e.out}/${e.label}`],verified:e.verify_after_build,verify_summary:e.verify_after_build?`Verified 1 preservation volume(s) cleanly`:null};let n=null;try{return n=await Xa(`gvm-builder://progress`,e=>{t(e.payload)}),await Ka(`cmd_execute_build`,{request:e})}finally{n&&n()}}async function ho(e,t,n,r=null){if(!eo())return n?.({overall_percent:50,message:`Verifying SHA256SUMS...`,volume_index:0,volume_total:1,volume_label:`Mock Volume`,volume_percent:50,par2_scope:`volume`,par2_policy:`compact`,par2_slice_count:4,disc_number:1,disc_total:1,is_partial_set:!1}),await new Promise(e=>setTimeout(e,250)),n?.({overall_percent:100,message:`Verified 1 volume cleanly.`,volume_index:0,volume_total:1,volume_label:`Mock Volume`,volume_percent:100,par2_scope:`volume`,par2_policy:`compact`,par2_slice_count:4,disc_number:1,disc_total:1,is_partial_set:!1}),`Verified 1 preservation volume(s) cleanly under ${e}`;let i=null;try{return n&&(i=await Xa(`gvm-builder://verify-progress`,e=>{n(e.payload)})),await Ka(`cmd_verify_volume`,{path:e,verifyPar2:t,toolsDir:r})}finally{i&&i()}}async function go(e,t,n=null){if(!eo())return t({phase:`testing_installer`,percent:45,message:`Testing setup_narita_boy.exe...`}),await new Promise(e=>setTimeout(e,300)),t({phase:`completed`,percent:100,message:`GOG installer verified cleanly.`}),`GOG installer verified cleanly: 1 installer(s), 42 archived file(s) passed checksums.`;let r=null;try{return r=await Xa(`gvm-builder://installer-test-progress`,e=>{t(e.payload)}),await Ka(`cmd_test_gog_installer`,{sourcePath:e,toolsDir:n})}finally{r&&r()}}async function _o(e){return eo()?Ka(`cmd_search_online`,{query:e}):[{provider:`gog`,provider_id:`1458643195`,title:e||`Narita Boy`,release_year:2021,thumbnail_url:null,genres:[`Action`,`Adventure`,`Indie`]}]}async function vo(e,t){return eo()?Ka(`cmd_fetch_online_details`,{provider:e,providerId:t}):{provider:e,provider_id:t,entry_id_suggestion:e===`gog`?`gog-${t}`:null,title:`Narita Boy`,synopsis:`Become symphonic in Narita Boy! A radical action-adventure as a legendary pixel hero trapped as a mere echo within the Digital Kingdom.`,developer:`Studio Koba`,publisher:`Team17`,release_year:2021,release_date:`2021-03-30`,pegi_rating:`12`,genres:[`Action`,`Adventure`,`Indie`],capabilities:[{id:`single_player`,min_players:1,max_players:1},{id:`controller_full`},{id:`drm_free`},{id:`offline_playable`}],languages:[{locale:`en`,interface:!0,audio:!0,subtitles:!0},{locale:`es`,interface:!0,audio:!1,subtitles:!0}],gog_id:e===`gog`?t:null,steam_id:e===`steam`?t:null,icon_url:null,box_art_url:null,logo_url:null,background_url:null,galaxy_background_url:null,screenshot_urls:[],trailer_urls:[]}}async function yo(e,t,n=null,r=null){return eo()?Ka(`cmd_download_trailer`,{url:e,slug:t,projectDir:n,toolsDir:r}):{path:`${n??`/tmp/gvm-builder-cache`}/assets/${t}/trailers/trailer_mock.mp4`,source_url:e}}async function bo(e,t,n,r=null,i=null){if(!eo())return n?.({url:e,percent:50,phase:`downloading`}),await new Promise(e=>setTimeout(e,250)),n?.({url:e,percent:100,phase:`completed`}),{path:`${r??`/tmp/gvm-builder-cache`}/assets/${t}/bgm.ogg`,source_url:e};let a=null;try{return n&&(a=await Xa(`gvm-builder://bgm-progress`,e=>{n(e.payload)})),await Ka(`cmd_download_bgm`,{url:e,slug:t,projectDir:r,toolsDir:i})}finally{a&&a()}}async function xo(e){return eo()?Xa(`gvm-builder://trailer-progress`,t=>{e(t.payload)}):null}async function So(e){return eo()?Ka(`cmd_download_online_media`,{request:e}):{cache_dir:`/tmp/gvm-builder-cache/narita_boy`,icon_path:e.icon_url,box_art_path:e.box_art_url??null,logo_path:e.logo_url,background_path:e.background_url,galaxy_background_path:e.galaxy_background_url??null,screenshots:e.screenshot_urls}}async function Co(e){return Ka(`cmd_load_metadata_draft`,{path:e})}async function wo(e,t){return Ka(`cmd_save_metadata_draft`,{path:e,draft:t})}async function To(e,t){return eo()?Ka(`cmd_create_project`,{projectDir:e,initialState:t}):{project_dir:e,project_name:e.split(`/`).filter(Boolean).pop()??`MockProject`,project_file:`${e}/gvm_project.json`}}async function Eo(e){return eo()?Ka(`cmd_load_project`,{projectDir:e}):{project_dir:e,project_name:e.split(`/`).filter(Boolean).pop()??`MockProject`,project_file:`${e}/gvm_project.json`,state:{step:1}}}async function Do(e,t){if(eo())return Ka(`cmd_save_project`,{projectDir:e,state:t})}async function Oo(e,t,n,r){return eo()?Ka(`cmd_import_project_asset`,{projectDir:e,slug:t,slot:n,sourcePath:r}):r}async function ko(e){if(!eo())window.open(e,`_blank`,`noopener,noreferrer`);else return Ka(`cmd_open_external_url`,{url:e})}async function Ao(e){if(eo())return Ka(`cmd_open_in_file_manager`,{path:e})}async function jo(e){return eo()?Xa(`tauri://drag-drop`,t=>{t.payload?.paths&&t.payload.paths.length>0&&e(t.payload.paths)}):null}var Mo={es:{appTitle:`GVM Volume Builder`,appSubtitle:`Estudio visual de empaquetado y preservación`,tabBuild:`Empaquetar Juego`,tabSupplement:`Suplemento (Parche/DLC)`,tabModpack:`Mod Pack`,tabVerify:`Verificar Volumen`,modpackTitle:`Construir Volumen Mod Pack Curado`,modpackHint:`Empaqueta mods declarativos (.zip, .7z, .rar, .tar.gz, .tar.zst o carpetas) a partir de una receta JSON con validación DAG y atribución.`,modpackBuildBtn:`Construir Mod Pack`,supplementTitle:`Construir Volumen Suplementario (Parche / DLC)`,supplementHint:`Apunta a un gvm_index.json base para heredar automáticamente target_entry_id, plataforma y arte esencial.`,supplementBuildBtn:`Construir Suplemento`,step1:`1. Origen e Identidad`,step2:`2. Arte, Online y Ficha`,step3:`3. Soporte y Discos`,step4:`4. Construir y Verificar`,next:`Siguiente`,back:`Anterior`,sourceFolder:`Carpeta de origen del juego`,chooseFolder:`Elegir carpeta…`,dropHint:`Arrastra aquí la carpeta con el instalador o los archivos del juego, o haz clic para seleccionarla.`,inspecting:`Analizando archivos…`,filesFound:`archivos detectados`,totalSize:`Tamaño total`,identitySection:`Identidad y clasificación`,title:`Título`,slug:`Slug (carpeta interna)`,label:`Etiqueta del volumen (máx. 24 caracteres)`,platform:`Plataforma`,kind:`Tipo de entrada`,version:`Versión (opcional)`,entryId:`ID oficial de entrada (opcional)`,entryIdAuto:`Se calculará automáticamente (GOG / consola / SHA-256)`,detectedBadge:`Detectado automáticamente`,onlineTitle:`Autocompletado online (GOG + Steam)`,onlineHint:`Busca el juego por nombre para importar sinopsis, estudio, géneros, carátula, logo, fondo y capturas a tu disco local (el volumen final sigue siendo 100 % offline).`,searchPlaceholder:`Buscar por título del juego…`,searchBtn:`Buscar online`,searching:`Buscando…`,importBtn:`Importar ficha y arte`,importing:`Descargando arte en local…`,noResults:`No se encontraron resultados. Prueba otro término.`,tvPreview:`Vista previa en TV (GVM Launcher)`,mediaSlots:`Recursos multimedia locales`,pickFile:`Elegir archivo`,clear:`Quitar`,iconSlot:`Icono (icon.png)`,boxArtSlot:`Carátula vertical HD (box_art.jpg)`,logoSlot:`Logo transparente (logo.png)`,bgSlot:`Fondo 16:9 (background.jpg)`,galaxyBgSlot:`Fondo ficha (galaxy_background.jpg)`,bgmSlot:`Música de fondo (bgm.ogg)`,shotsSlot:`Capturas de pantalla`,trailersSlot:`Tráileres de vídeo`,addFiles:`Añadir archivos…`,metadataSection:`Ficha y metadatos`,synopsis:`Sinopsis`,developer:`Desarrollador`,publisher:`Editor`,releaseYear:`Año de lanzamiento`,genres:`Géneros (separados por comas)`,ageRating:`Clasificación PEGI`,importJson:`Importar metadata.json`,exportJson:`Exportar metadata.json`,mediaTarget:`Soporte de destino`,bdReSpareAreaHint:`BD-RE (Spare Area seguro): reserva ~768 MiB (25 GB) o ~1,5 GiB (50 GB) para el área de repuesto por defecto de los discos regrabables, evitando tener que reformatearlos sin Spare Area antes de grabar.`,tailFit:`Ajuste inteligente del último disco (Tail-Fit)`,tailFitHelp:`Reduce automáticamente el tamaño del último disco si los datos restantes caben en un formato óptico menor (p. ej., 3× BD-50 + 1× BD-25).`,volumesLayout:`Usar estructura volumes/<slug>/<etiqueta> (lista para USB/NAS)`,volumesLayoutHelp:`Coloca cada disco dentro de volumes/ para migrarlo tal cual a USB o NAS sin regenerar gvm_index.json, SHA256SUMS ni PAR2.`,generateIso:`Generar también imagen .iso UDF 2.50`,generateIsoHelp:`Exporta además un archivo .iso en formato UDF 2.50 listo para grabar directamente en CD/DVD/Blu-ray (requiere xorriso / mkisofs).`,usbPar2Enable:`Generar bloques de recuperación PAR2 en USB / SSD`,usbPar2Help:`Añade redundancia PAR2 (porciones uniformes de ~250 MiB) para proteger los archivos frente a corrupción silenciosa (bit-rot) en discos externos o SSD.`,par2PolicyTitle:`Política de protección PAR2 (óptico)`,par2PolicyCompactTitle:`Compacto (por defecto)`,par2PolicyCompactDesc:`Prioriza 1 disco cumpliendo el mínimo obligatorio del 5 % de PAR2 y rellenando el espacio libre restante con porciones uniformes de ~250 MiB.`,par2PolicyShieldedTitle:`Blindado`,par2PolicyShieldedDesc:`Garantiza al menos max(5 %, 2 × archivo mayor + 8 %) en porciones uniformes de ~250 MiB. Si un juego individual no cabe en 1 disco, se amplía automáticamente a 2 discos con paridad entre discos.`,par2PolicyShieldedBatchDesc:`En lotes multi-juego, cada juego sigue siendo autocontenido y garantiza al menos max(5 %, 2 × su archivo mayor + 8 %) de PAR2 en su propia carpeta.`,par2SetWideBanner:`PAR2 de set entre discos activo: las porciones uniformes de ~250 MiB se reparten proporcionalmente al espacio libre real de cada disco sin superar nunca su capacidad.`,par2PoliciesEquivalentNotice:`El espacio libre total del set ya cubre con creces el requisito del modo Blindado (2 × archivo mayor + 8 %), por lo que Compacto y Blindado generan el mismo reparto óptimo.`,tailFitSuggestionNotice:`Consejo: el último disco tiene menos del 45 % de datos. Puedes activar "Ajuste automático del último disco (Tail-Fit)" o elegir una secuencia personalizada (p. ej. DVD-9 para el último disco) para aprovechar mejor los soportes.`,par2AutoExpandedNotice:`El modo Blindado ha ampliado automáticamente este juego a 2 discos para asegurar la capacidad de recuperación mínima con porciones repartidas entre ambos.`,par2ScopeVolume:`Por disco`,par2ScopeSet:`Set entre discos`,par2BadgeCompact:`Compacto`,par2BadgeShielded:`Blindado`,simLargestFile:`Archivo mayor`,simMinRecovery:`Recuperación mín.`,simTotalPar2:`PAR2 total`,simSlicesUnit:`porciones (~250 MiB)`,simSlicesShort:`porciones .par2`,simScopeLabel:`Alcance PAR2`,verifyScopeVolume:`Alcance: volumen`,verifyScopeSet:`Alcance: set`,verifyPolicyCompact:`Política: compacto`,verifyPolicyShielded:`Política: blindado`,verifyDiscLabel:`Disco`,verifySlicesLabel:`porciones .par2`,verifyPartialSetTitle:`Verificación local completada (set incompleto)`,verifyPartialSetBody:`Los hashes SHA-256 locales y los archivos .par2 presentes han pasado la comprobación. Para ejecutar la validación Reed-Solomon completa entre discos, selecciona la carpeta padre que contenga todos los discos del set.`,customDiscs:`Secuencia manual de discos (opcional)`,customDiscsHelp:`Añade discos ópticos en el orden exacto que quieras grabar y arrastra las etiquetas para reordenarlos.`,customDiscsEmpty:`Sin secuencia manual: se calculará automáticamente usando el soporte seleccionado arriba.`,clearSequence:`Limpiar secuencia`,simulatorTitle:`Simulación de discos y redundancia PAR2 en vivo`,simulating:`Calculando distribución…`,payloadLabel:`Datos del juego`,par2Label:`Recuperación PAR2`,disc:`Disco`,filesCount:`archivos`,outputFolder:`Carpeta de salida`,verifyAfter:`Verificar SHA-256 y PAR2 automáticamente al terminar`,preflightTitle:`Comprobación de herramientas`,par2MissingWarn:"Falta `par2` en tu sistema. Instálalo (ej. `sudo apt install par2`) o cambia el soporte a USB / SSD.",buildBtn:`Construir volumen de preservación`,building:`Construyendo volumen…`,buildDone:`¡Volumen construido correctamente!`,openFolder:`Abrir carpeta resultante`,verifyNow:`Verificar integridad ahora`,verifyPath:`Carpeta del volumen o carpeta con varios juegos`,verifyOverallLabel:`Progreso general`,verifyLogTitle:`Registro de verificación`,verifyPar2Check:`Comprobar también bloques de recuperación PAR2`,verifyBtn:`Ejecutar verificación`,verifying:`Verificando…`,summaryCard:`Resumen del proyecto`,notSelected:`Sin seleccionar`,clickToPreview:`Haz clic para ampliar`,closePreview:`Cerrar vista previa`,removeItem:`Quitar archivo`,trailerUrlPlaceholder:`Pega una URL de YouTube o vídeo directo (ej.: https://www.youtube.com/watch?v=...)`,downloadTrailerBtn:`Descargar`,downloadingTrailer:`Descargando tráiler…`,detectedTrailers:`Tráileres detectados en la ficha (descarga directa ≥1080p):`,customTrailerLabel:`O descarga cualquier tráiler desde una URL de YouTube / MP4:`,trailerDownloadedBadge:`Descargado`,redownloadTrailerBtn:`Volver a descargar`,openInBrowser:`Ver en navegador`,openInPlayer:`Abrir en reproductor del sistema`,youtubePopupHint:`Para evitar bloqueos de WebKitGTK/GStreamer, los tráileres de YouTube se abren en tu navegador o se descargan en local.`,testInstallerBtn:`Comprobar integridad del instalador GOG (innoextract --test)`,testingInstaller:`Comprobando instalador GOG…`,buildLogTitle:`Registro de construcción`,autoScrollOn:`Auto-scroll: activado`,autoScrollOff:`Auto-scroll: pausado`,bgmUrlPlaceholder:`URL de YouTube para extraer bgm.ogg…`,extractBgmBtn:`Extraer bgm.ogg`,searchBgmYoutubeBtn:`Buscar en YouTube`,pageOf:`Página`,resultsCount:`resultados`,missingTrailersTitle:`No has descargado ningún tráiler`,missingTrailersBody:`Se han detectado tráileres disponibles para este juego en la ficha online, pero todavía no se ha añadido ninguno al paquete. ¿Qué prefieres hacer?`,missingBgmTitle:`No has añadido música de fondo (bgm.ogg)`,missingBgmBody:`No se ha configurado ninguna música de fondo (bgm.ogg) para la presentación en GVM Launcher. Puedes añadir un archivo o extraerla desde YouTube, o continuar sin ella.`,missingMediaTitle:`Faltan tráileres y música de fondo`,missingMediaBody:`Hay tráileres disponibles en la ficha online sin descargar y todavía no has añadido música de fondo (bgm.ogg). ¿Qué prefieres hacer?`,downloadAllTrailersBtn:`Descargar todos los tráileres`,chooseTrailersBtn:`Volver y elegir manualmente`,continueWithoutTrailersBtn:`Continuar igualmente`,simFileTooLarge:`no cabe en el soporte seleccionado dejando el mínimo obligatorio del 5 % de recuperación PAR2. Elige un soporte de mayor capacidad (por ejemplo DVD-9, Blu-ray o USB / SSD).`,simPayloadTooLarge:`El tamaño total del juego supera la capacidad del soporte seleccionado con el mínimo obligatorio del 5 % de PAR2. Elige un soporte de mayor capacidad o añade más discos a la secuencia.`,detectedExtrasTitle:`Extras detectados (se desempaquetarán automáticamente para vista previa en GVM Launcher)`,detectedDlcsTitle:`DLCs y actualizaciones detectados (se organizarán en dlcs/ y updates/)`,catInstaller:`Instalador`,catDlc:`DLC`,catUpdate:`Actualización`,catMod:`Mod`,catGallery:`Galería`,discFilesToggle:`Ver archivos de este disco`,extraKindArtbook:`Artbook`,extraKindSoundtrack:`Banda sonora`,extraKindManual:`Manual`,extraKindDocument:`Documentos`,extraKindWallpaper:`Fondos`,extraKindVideo:`Vídeo`,extraKindOther:`Extra`,batchQueueTitle:`Lote en este disco`,addAnotherGameBtn:`+ Añadir otro juego a este disco`,saveGameEditBtn:`Guardar cambios del juego`,editQueuedGame:`Editar`,batchLabelField:`Etiqueta del disco multi-juego (máx. 24 caracteres)`,batchSingleDiscHint:`Modo multi-juego: todos los juegos del lote se empaquetarán como carpetas autocontenidas independientes en 1 único disco, repartiendo el PAR2 proporcionalmente.`,batchTooLargeError:`La suma de los juegos del lote supera la capacidad de 1 único disco con el mínimo obligatorio del 5 % de PAR2. Elige un soporte mayor o quita algún juego del lote.`,batchGamesCount:`juegos en el disco`,batchBuildBtn:`Construir disco multi-juego`,batchBuildDone:`¡Disco multi-juego construido correctamente!`,batchIncludeGamesTitle:`Juegos incluidos en este disco (marca o desmarca para simular)`,batchExcludedBadge:`Excluido`,batchNoneIncludedError:`Marca al menos un juego del lote para calcular el disco.`,welcomeTitle:`Proyectos de preservación`,welcomeSubtitle:`Crea una carpeta de proyecto para guardar todo tu arte, tráileres, música y configuración de disco de forma organizada, o retoma un proyecto guardado.`,createProjectTitle:`Crear nuevo proyecto`,createProjectDesc:`Elige o crea una nueva carpeta donde se guardarán el archivo gvm_project.json y todos los recursos descargados.`,createProjectBtn:`Crear proyecto…`,loadProjectTitle:`Cargar proyecto existente`,loadProjectDesc:`Selecciona una carpeta que contenga gvm_project.json para continuar exactamente donde lo dejaste.`,loadProjectBtn:`Abrir proyecto…`,pickNewProjectFolder:`Elige o crea la carpeta del nuevo proyecto`,pickExistingProjectFolder:`Selecciona la carpeta del proyecto (gvm_project.json)`,saveProjectBtn:`Guardar proyecto`,savingProject:`Guardando…`,projectSavedNotice:`Proyecto guardado correctamente.`,unsavedIndicator:`Sin guardar`,closeProjectBtn:`Cerrar proyecto`,closeProjectTitle:`Hay cambios sin guardar`,closeProjectBody:`El proyecto actual tiene cambios que aún no se han guardado en gvm_project.json. ¿Qué quieres hacer antes de cerrarlo?`,saveAndCloseBtn:`Guardar y cerrar`,closeWithoutSavingBtn:`Cerrar sin guardar`,cancelBtn:`Cancelar`,uxStudioTitle:`UX Studio (Mock · F9)`,uxStudioHint:`Salta al instante a cualquier paso o estado sin compilar ISOs reales. El estado se conserva en sessionStorage.`,uxStudioOpenBtn:`UX Studio (F9)`,uxStudioResetBtn:`Reiniciar sesión mock`,uxStudioCopyLinkBtn:`Copiar enlace directo`,uxStudioLinkCopied:`Enlace directo copiado al portapapeles.`,uxStudioShowBadge:`Mostrar badge de preview`,uxScenario_welcome:`Bienvenida (Proyectos)`,uxScenario_step1_inspected:`Paso 1 · Inspeccionado (GOG + Extras + DLC)`,uxScenario_step2_media_ready:`Paso 2 · Ficha online + Arte TV 16:9`,uxScenario_step3_compact:`Paso 3 · BD-50 Compacto (1 disco)`,uxScenario_step3_shielded_autospill:`Paso 3 · BD-50 Blindado (auto-expansión 2 discos)`,uxScenario_step3_batch:`Paso 3 · Lote multi-juego Blindado`,uxScenario_step3_usb:`Paso 3 · USB / SSD (10 % PAR2 uniforme)`,uxScenario_step4_building:`Paso 4 · Construcción en curso (68 %)`,uxScenario_step4_completed:`Paso 4 · Construcción + ISO completada`,uxScenario_verify_partial_set:`Verificar · Set incompleto (Disco 1/2)`,uxScenario_verify_full_set:`Verificar · Set completo (2/2 OK)`},en:{appTitle:`GVM Volume Builder`,appSubtitle:`Visual preservation packaging studio`,tabBuild:`Package Game`,tabSupplement:`Supplement (Patch/DLC)`,tabModpack:`Mod Pack`,tabVerify:`Verify Volume`,modpackTitle:`Build Curated Mod Pack Volume`,modpackHint:`Package declarative mods (.zip, .7z, .rar, .tar.gz, .tar.zst or folders) from a recipe JSON with DAG validation and attribution.`,modpackBuildBtn:`Build Mod Pack Volume`,supplementTitle:`Build Supplementary Volume (Patch / DLC)`,supplementHint:`Point to a base gvm_index.json to auto-inherit target_entry_id, platform, and essential artwork.`,supplementBuildBtn:`Build Supplement Volume`,step1:`1. Source & Identity`,step2:`2. Artwork, Online & Details`,step3:`3. Media & Disc Plan`,step4:`4. Build & Verify`,next:`Next`,back:`Back`,sourceFolder:`Game source folder`,chooseFolder:`Choose folder…`,dropHint:`Drag and drop the folder containing your game installer or dump here, or click to browse.`,inspecting:`Inspecting files…`,filesFound:`files detected`,totalSize:`Total size`,identitySection:`Identity & classification`,title:`Title`,slug:`Slug (internal folder)`,label:`Volume label (max 24 chars)`,platform:`Platform`,kind:`Entry kind`,version:`Version (optional)`,entryId:`Official Entry ID (optional)`,entryIdAuto:`Computed automatically (GOG / console / SHA-256)`,detectedBadge:`Auto-detected`,onlineTitle:`Online autocomplete (GOG + Steam)`,onlineHint:`Search by title to import synopsis, studio, genres, icon, logo, background, and screenshots locally (the final volume remains 100% offline).`,searchPlaceholder:`Search by game title…`,searchBtn:`Search online`,searching:`Searching…`,importBtn:`Import details & art`,importing:`Downloading artwork locally…`,noResults:`No matching games found. Try another query.`,tvPreview:`TV Preview (GVM Launcher)`,mediaSlots:`Local media assets`,pickFile:`Choose file`,clear:`Clear`,iconSlot:`Icon (icon.png)`,boxArtSlot:`HD Box Art Cover (box_art.jpg)`,logoSlot:`Transparent Logo (logo.png)`,bgSlot:`16:9 Background (background.jpg)`,galaxyBgSlot:`Sheet Background (galaxy_background.jpg)`,bgmSlot:`Background Music (bgm.ogg)`,shotsSlot:`Screenshots`,trailersSlot:`Video Trailers`,addFiles:`Add files…`,metadataSection:`Metadata & details`,synopsis:`Synopsis`,developer:`Developer`,publisher:`Publisher`,releaseYear:`Release year`,genres:`Genres (comma-separated)`,ageRating:`PEGI rating`,importJson:`Import metadata.json`,exportJson:`Export metadata.json`,mediaTarget:`Target preservation media`,bdReSpareAreaHint:`BD-RE (Spare-Area safe): reserves ~768 MiB (25 GB) or ~1.5 GiB (50 GB) for default rewritable Defect Management Spare Area so ISOs burn cleanly without a full zero-spare reformat.`,tailFit:`Smart last-disc sizing (Tail-Fit)`,tailFitHelp:`Automatically downsizes the final disc if remaining data fits on a smaller optical format (e.g. 3× BD-50 + 1× BD-25).`,volumesLayout:`Use volumes/<slug>/<label> layout (ready for USB/NAS)`,volumesLayoutHelp:`Places each disc inside volumes/ for verbatim migration to USB/NAS with zero JSON, SHA256SUMS, or PAR2 regeneration.`,generateIso:`Also export UDF 2.50 .iso disc image`,generateIsoHelp:`Also writes a burn-ready UDF 2.50 .iso image alongside the volume folder (requires xorriso / mkisofs).`,usbPar2Enable:`Generate PAR2 recovery blocks on USB / SSD`,usbPar2Help:`Adds uniform PAR2 redundancy (~250 MiB slices) to protect archived files against silent corruption (bit-rot) on external USB drives or SSDs.`,par2PolicyTitle:`PAR2 protection policy (optical)`,par2PolicyCompactTitle:`Compact (default)`,par2PolicyCompactDesc:`Packs onto 1 disc enforcing the mandatory 5% PAR2 floor and filling remaining free space with ~250 MiB uniform slices.`,par2PolicyShieldedTitle:`Shielded`,par2PolicyShieldedDesc:`Guarantees at least max(5%, 2 × largest file + 8%) in ~250 MiB uniform slices. Single-disc games automatically expand to 2 discs with cross-disc parity if needed.`,par2PolicyShieldedBatchDesc:`In multi-game batches, each game stays self-contained and guarantees at least max(5%, 2 × its largest file + 8%) of PAR2 inside its own folder.`,par2SetWideBanner:`Set-Wide Cross-Disc PAR2 active: ~250 MiB uniform slices are distributed proportionally to each disc’s real free space without ever exceeding any disc’s capacity.`,par2PoliciesEquivalentNotice:`Available free space across the set already exceeds the Shielded requirement (2 × largest file + 8%), so Compact and Shielded produce the same optimal layout.`,tailFitSuggestionNotice:`Tip: the final disc carries under 45% payload. Enable "Auto-shrink final disc (Tail-Fit)" or set a custom disc sequence (e.g., DVD-9 for the last disc) to avoid wasting optical capacity.`,par2AutoExpandedNotice:`Shielded mode automatically expanded this game to 2 discs to guarantee the minimum recovery budget with slices distributed across both discs.`,par2ScopeVolume:`Per-Disc`,par2ScopeSet:`Set-Wide Cross-Disc`,par2BadgeCompact:`Compact`,par2BadgeShielded:`Shielded`,simLargestFile:`Largest file`,simMinRecovery:`Min. recovery`,simTotalPar2:`Total PAR2`,simSlicesUnit:`slices (~250 MiB)`,simSlicesShort:`.par2 slices`,simScopeLabel:`PAR2 scope`,verifyScopeVolume:`Scope: volume`,verifyScopeSet:`Scope: set`,verifyPolicyCompact:`Policy: compact`,verifyPolicyShielded:`Policy: shielded`,verifyDiscLabel:`Disc`,verifySlicesLabel:`.par2 slices`,verifyPartialSetTitle:`Local verification passed (partial set)`,verifyPartialSetBody:`Local SHA-256 checksums and present .par2 files passed validation. To run full cross-disc Reed-Solomon verification, select the parent folder containing every disc in the set.`,customDiscs:`Custom disc sequence (optional)`,customDiscsHelp:`Add optical discs in the exact order you want to burn and drag tags to reorder them.`,customDiscsEmpty:`No custom sequence: discs are planned automatically using the target media selected above.`,clearSequence:`Clear sequence`,simulatorTitle:`Live disc & PAR2 redundancy simulator`,simulating:`Calculating packing plan…`,payloadLabel:`Game payload`,par2Label:`PAR2 recovery`,disc:`Disc`,filesCount:`files`,outputFolder:`Output folder`,verifyAfter:`Automatically verify SHA-256 and PAR2 after build`,preflightTitle:`Toolchain preflight check`,par2MissingWarn:"`par2` is missing on this machine. Install it (e.g. `sudo apt install par2`) or switch target to USB / SSD.",buildBtn:`Build preservation volume`,building:`Building volume…`,buildDone:`Preservation volume built cleanly!`,openFolder:`Open output folder`,verifyNow:`Verify integrity now`,verifyPath:`Volume folder or multi-game folder`,verifyOverallLabel:`Overall progress`,verifyLogTitle:`Verification log`,verifyPar2Check:`Also verify PAR2 recovery blocks`,verifyBtn:`Run verification`,verifying:`Verifying…`,summaryCard:`Project summary`,notSelected:`Not selected`,clickToPreview:`Click to enlarge`,closePreview:`Close preview`,removeItem:`Remove file`,trailerUrlPlaceholder:`Paste a YouTube or direct video URL (e.g. https://www.youtube.com/watch?v=...)`,downloadTrailerBtn:`Download`,downloadingTrailer:`Downloading trailer…`,detectedTrailers:`Trailers detected on store page (1-click ≥1080p download):`,customTrailerLabel:`Or download any trailer from a YouTube / MP4 URL:`,trailerDownloadedBadge:`Downloaded`,redownloadTrailerBtn:`Re-download`,openInBrowser:`Watch in browser`,openInPlayer:`Open in system player`,youtubePopupHint:`To avoid WebKitGTK/GStreamer freezes, YouTube trailers open in your browser or download locally as MP4.`,testInstallerBtn:`Verify GOG installer integrity (innoextract --test)`,testingInstaller:`Testing GOG installer…`,buildLogTitle:`Build log`,autoScrollOn:`Auto-scroll: ON`,autoScrollOff:`Auto-scroll: paused`,bgmUrlPlaceholder:`YouTube URL to extract bgm.ogg…`,extractBgmBtn:`Extract bgm.ogg`,searchBgmYoutubeBtn:`Search on YouTube`,pageOf:`Page`,resultsCount:`results`,missingTrailersTitle:`No trailers downloaded yet`,missingTrailersBody:`Trailers were detected for this game on the store page, but none have been added to the volume yet. What would you like to do?`,missingBgmTitle:`No background music (bgm.ogg) added`,missingBgmBody:`No background music (bgm.ogg) is set for the GVM Launcher presentation. You can pick a file or extract one from YouTube, or continue without it.`,missingMediaTitle:`Missing trailers and background music`,missingMediaBody:`Store trailers are available without being downloaded and no background music (bgm.ogg) has been added yet. What would you like to do?`,downloadAllTrailersBtn:`Download all trailers`,chooseTrailersBtn:`Go back and choose manually`,continueWithoutTrailersBtn:`Continue anyway`,simFileTooLarge:`does not fit on the selected disc while keeping the mandatory 5% PAR2 recovery floor. Choose a larger capacity target (e.g. DVD-9, Blu-ray, or USB / SSD).`,simPayloadTooLarge:`The game exceeds the capacity of the selected disc target with the mandatory 5% PAR2 recovery floor. Choose a larger target or add more discs to the sequence.`,detectedExtrasTitle:`Detected extras (auto-unpacked for direct preview in GVM Launcher)`,detectedDlcsTitle:`Detected DLCs & updates (routed to dlcs/ and updates/)`,catInstaller:`Installer`,catDlc:`DLC`,catUpdate:`Update`,catMod:`Mod`,catGallery:`Gallery`,discFilesToggle:`Show files on this disc`,extraKindArtbook:`Artbook`,extraKindSoundtrack:`Soundtrack`,extraKindManual:`Manual`,extraKindDocument:`Documents`,extraKindWallpaper:`Wallpapers`,extraKindVideo:`Video`,extraKindOther:`Extra`,batchQueueTitle:`Games on this disc`,addAnotherGameBtn:`+ Add another game to this disc`,saveGameEditBtn:`Save game changes`,editQueuedGame:`Edit`,batchLabelField:`Multi-game disc label (max 24 chars)`,batchSingleDiscHint:`Multi-game mode: all queued games are packaged as independent self-contained folders onto 1 single disc, sharing remaining space proportionally for uniform PAR2.`,batchTooLargeError:`The combined size of the queued games exceeds 1 single disc with the mandatory 5% PAR2 floor. Choose a larger target or remove a game from the batch.`,batchGamesCount:`games on disc`,batchBuildBtn:`Build multi-game disc`,batchBuildDone:`Multi-game disc built cleanly!`,batchIncludeGamesTitle:`Games included on this disc (toggle to preview impact)`,batchExcludedBadge:`Excluded`,batchNoneIncludedError:`Select at least one game in the batch to simulate the disc.`,welcomeTitle:`Preservation Projects`,welcomeSubtitle:`Create a project folder to keep all downloaded artwork, trailers, BGM, and disc settings organized, or reopen an existing project right where you left off.`,createProjectTitle:`Create New Project`,createProjectDesc:`Choose or create a new folder where gvm_project.json and all downloaded/imported assets will be stored.`,createProjectBtn:`Create project…`,loadProjectTitle:`Load Existing Project`,loadProjectDesc:`Select a project folder containing gvm_project.json to restore your exact step, games, and assets.`,loadProjectBtn:`Open project…`,pickNewProjectFolder:`Choose or create the new project folder`,pickExistingProjectFolder:`Select existing project folder (gvm_project.json)`,saveProjectBtn:`Save project`,savingProject:`Saving…`,projectSavedNotice:`Project saved cleanly.`,unsavedIndicator:`Unsaved`,closeProjectBtn:`Close project`,closeProjectTitle:`Unsaved changes`,closeProjectBody:`The current project has unsaved changes not yet written to gvm_project.json. What would you like to do before closing?`,saveAndCloseBtn:`Save & close`,closeWithoutSavingBtn:`Close without saving`,cancelBtn:`Cancel`,uxStudioTitle:`UX Studio (Mock · F9)`,uxStudioHint:`Jump instantaneously to any wizard step or Verify state without real ISOs. State persists in sessionStorage.`,uxStudioOpenBtn:`UX Studio (F9)`,uxStudioResetBtn:`Reset Mock State`,uxStudioCopyLinkBtn:`Copy deep-link`,uxStudioLinkCopied:`Deep-link copied to clipboard.`,uxStudioShowBadge:`Show preview badge`,uxScenario_welcome:`Welcome (Projects)`,uxScenario_step1_inspected:`Step 1 · Inspected (GOG + Extras + DLC)`,uxScenario_step2_media_ready:`Step 2 · Online details + 16:9 TV art`,uxScenario_step3_compact:`Step 3 · BD-50 Compact (1 disc)`,uxScenario_step3_shielded_autospill:`Step 3 · BD-50 Shielded (auto-spill 2 discs)`,uxScenario_step3_batch:`Step 3 · Multi-game batch (Shielded)`,uxScenario_step3_usb:`Step 3 · USB / SSD (10% uniform PAR2)`,uxScenario_step4_building:`Step 4 · Build in progress (68%)`,uxScenario_step4_completed:`Step 4 · Build + ISO completed`,uxScenario_verify_partial_set:`Verify · Partial set (Disc 1/2)`,uxScenario_verify_full_set:`Verify · Full set (2/2 OK)`}},No={schemaVersion:1,generatedAt:`2026-12-24T15:52:10.703Z`,gameCount:18,games:[{id:`gog-1274966284`,gogId:`1274966284`,slug:`cyberpunk_2077_ultimate_edition`,title:`Cyberpunk 2077: Ultimate Edition`,releaseDate:`2023-09-26T00:50:00+0200`,developers:[`CD PROJEKT RED`],publishers:[`CD PROJEKT RED`],descriptionLead:`Cyberpunk 2077 is an open-world, action-adventure RPG set in Night City, a megalopolis obsessed with power, glamour, and body modification. Play as V, a cyberpunk mercenary, and take on the most powerful forces of the city in a fight for glory and survival. Legends will be made here. What will yours be?`,descriptionFull:`Cyberpunk 2077 is an open-world, action-adventure RPG set in Night City, a megalopolis obsessed with power, glamour, and body modification. Play as V, a cyberpunk mercenary, and take on the most powerful forces of the city in a fight for glory and survival. Legends will be made here. What will yours be? 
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

Divinity: Original Sin 2 is out of Early Access (14 September 2017)`,storeUrl:`https://www.gog.com/en/game/divinity_original_sin_2`,assets:{icon:{localPath:`mock-media/gog/1584823040/images/icon.png`,remoteUrl:`https://images.gog-statics.com/ff7dfc7949e6819604aeb1d8c12bf15ae18d3d1642030c13fc3e21004c87fef9.png`},icon_square:{localPath:`mock-media/gog/1584823040/images/icon_square.png`,remoteUrl:`https://images.gog-statics.com/74a22463f11e13bb2e9b8c0de1ee746332bf5db99aab1d3f48047845a963fa71.png`},sidebar_icon:{localPath:`mock-media/gog/1584823040/images/sidebar_icon.png`,remoteUrl:`https://images-2.gog-statics.com/ff7dfc7949e6819604aeb1d8c12bf15ae18d3d1642030c13fc3e21004c87fef9_sbicon.png`},sidebar_icon_2x:{localPath:`mock-media/gog/1584823040/images/sidebar_icon_2x.png`,remoteUrl:`https://images-2.gog-statics.com/ff7dfc7949e6819604aeb1d8c12bf15ae18d3d1642030c13fc3e21004c87fef9_sbicon_2x.png`},notification_av:{localPath:`mock-media/gog/1584823040/images/notification_av.png`,remoteUrl:`https://images-2.gog-statics.com/ff7dfc7949e6819604aeb1d8c12bf15ae18d3d1642030c13fc3e21004c87fef9_menu_notification_av.png`},notification_av_2x:{localPath:`mock-media/gog/1584823040/images/notification_av_2x.png`,remoteUrl:`https://images-1.gog-statics.com/ff7dfc7949e6819604aeb1d8c12bf15ae18d3d1642030c13fc3e21004c87fef9_menu_notification_av2.png`},logo:{localPath:`mock-media/gog/1584823040/images/logo.png`,remoteUrl:`https://images.gog-statics.com/a12253819426d17583f6d2afd23bcbfb7febdd5ee2f9e4c43c49fcb7c5c43e0c.png`},glx_logo:{localPath:`mock-media/gog/1584823040/images/glx_logo.jpg`,remoteUrl:`https://images-3.gog-statics.com/8b875b32d64740d89f040de98b3be41148b1fcf16702e2c97c9bb5434efffea5_glx_logo.jpg`},glx_logo_2x:{localPath:`mock-media/gog/1584823040/images/glx_logo_2x.jpg`,remoteUrl:`https://images-4.gog-statics.com/8b875b32d64740d89f040de98b3be41148b1fcf16702e2c97c9bb5434efffea5_glx_logo_2x.jpg`},box_art:{localPath:`mock-media/gog/1584823040/images/box_art.jpg`,remoteUrl:`https://images.gog-statics.com/67f47fd304abe5ad7bd7f4a4f624037d3b7d96c4da9006eaf767aeb01dd14a75.jpg`},product_card:{localPath:`mock-media/gog/1584823040/images/product_card.png`,remoteUrl:`https://images.gog-statics.com/8b875b32d64740d89f040de98b3be41148b1fcf16702e2c97c9bb5434efffea5_product_630_2x.png`},background:{localPath:`mock-media/gog/1584823040/images/background.jpg`,remoteUrl:`https://images.gog-statics.com/1d6297ef8372d921b5e7f3a10174f2d2260a9263682f6e4c56120a55071c1d49.jpg`},galaxy_background:{localPath:`mock-media/gog/1584823040/images/galaxy_background.jpg`,remoteUrl:`https://images.gog-statics.com/ffd365ad459049353acf12763a238e502638ff3e60a7d4888556132da1e527b7.jpg`}},screenshots:[{index:1,localPath:`mock-media/gog/1584823040/screenshots/01.jpg`,remoteUrl:`https://images.gog-statics.com/9a42e6d25c65a6e930ae879435586f74c82e623d96f34ba62a1f365e7155e723_1600.jpg`},{index:2,localPath:`mock-media/gog/1584823040/screenshots/02.jpg`,remoteUrl:`https://images.gog-statics.com/5e01024dc95a0c219c6e069ebb785584768c08e332410d7e1ef86a54c3532b82_1600.jpg`},{index:3,localPath:`mock-media/gog/1584823040/screenshots/03.jpg`,remoteUrl:`https://images.gog-statics.com/5b61c05ad0268996bd024ff471c8984620b5a82337ef22afd103b1a940493726_1600.jpg`},{index:4,localPath:`mock-media/gog/1584823040/screenshots/04.jpg`,remoteUrl:`https://images.gog-statics.com/2e7f4890037702bb7ca17553db3a778876ca6060133aa40bd65ee81d3ea07957_1600.jpg`},{index:5,localPath:`mock-media/gog/1584823040/screenshots/05.jpg`,remoteUrl:`https://images.gog-statics.com/08201ed4045b8f9bcc01575f524862a7a47b74a45add06eac69502656d575490_1600.jpg`},{index:6,localPath:`mock-media/gog/1584823040/screenshots/06.jpg`,remoteUrl:`https://images.gog-statics.com/21dcf9374608cbb35142f8416c1098318664df23b4c62b812604d1193158453a_1600.jpg`},{index:7,localPath:`mock-media/gog/1584823040/screenshots/07.jpg`,remoteUrl:`https://images.gog-statics.com/e0c1eabe59d05172d1e17ce556012958e3c7c2a489dc255f342c287fba57dd18_1600.jpg`},{index:8,localPath:`mock-media/gog/1584823040/screenshots/08.jpg`,remoteUrl:`https://images.gog-statics.com/cb53082132305c9b3718cb016c8457e30e840d719a822cf9ba0ec650f42897b1_1600.jpg`},{index:9,localPath:`mock-media/gog/1584823040/screenshots/09.jpg`,remoteUrl:`https://images.gog-statics.com/915cd55455bfc3a21e3abfdd9e857142c37aa70abd4910366f7fd6836f8d4811_1600.jpg`},{index:10,localPath:`mock-media/gog/1584823040/screenshots/10.jpg`,remoteUrl:`https://images.gog-statics.com/02b6991ffa74660fe9e5f794291d6569096f82f4d0e0661401899eb1770149ba_1600.jpg`},{index:11,localPath:`mock-media/gog/1584823040/screenshots/11.jpg`,remoteUrl:`https://images.gog-statics.com/77ac1a414235936c9faa48f77988d621827269f895ce304d872c24d1da669f49_1600.jpg`},{index:12,localPath:`mock-media/gog/1584823040/screenshots/12.jpg`,remoteUrl:`https://images.gog-statics.com/e9666d4b4992d0838d4276222f4c0769beea3f4e88979d3f380992a61155d47c_1600.jpg`}],videos:[{index:1,provider:`youtube`,videoId:`KOWor0Oqc9o`,watchUrl:`https://www.youtube.com/watch?v=KOWor0Oqc9o`,embedUrl:`https://www.youtube.com/embed/KOWor0Oqc9o?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1584823040/videos/thumb_01.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/KOWor0Oqc9o/hqdefault.jpg`},{index:2,provider:`youtube`,videoId:`5ga2b2FTpMk`,watchUrl:`https://www.youtube.com/watch?v=5ga2b2FTpMk`,embedUrl:`https://www.youtube.com/embed/5ga2b2FTpMk?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1584823040/videos/thumb_02.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/5ga2b2FTpMk/hqdefault.jpg`},{index:3,provider:`youtube`,videoId:`R15Z2hTcpjA`,watchUrl:`https://www.youtube.com/watch?v=R15Z2hTcpjA`,embedUrl:`https://www.youtube.com/embed/R15Z2hTcpjA?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1584823040/videos/thumb_03.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/R15Z2hTcpjA/hqdefault.jpg`},{index:4,provider:`youtube`,videoId:`sE6kYSj0E-0`,watchUrl:`https://www.youtube.com/watch?v=sE6kYSj0E-0`,embedUrl:`https://www.youtube.com/embed/sE6kYSj0E-0?rel=0&modestbranding=1`,thumbnailLocalPath:`mock-media/gog/1584823040/videos/thumb_04.jpg`,thumbnailRemoteUrl:`https://img.youtube.com/vi/sE6kYSj0E-0/hqdefault.jpg`}],ambientVideo:{localPath:`mock-media/gog/1584823040/videos/ambient_30s.mp4`,youtubeId:`KOWor0Oqc9o`,embedUrl:`https://www.youtube.com/embed/KOWor0Oqc9o?rel=0&modestbranding=1`,hasLocalFile:!0,clipSeconds:30}}]},Po=[`welcome`,`step1_inspected`,`step2_media_ready`,`step3_compact`,`step3_shielded_autospill`,`step3_batch`,`step3_usb`,`step4_building`,`step4_completed`,`verify_partial_set`,`verify_full_set`],Fo=`gvm_builder_ux_studio_session_v1`;function Io(){return!0}function Lo(){return{label:`main`,sha:`d3f48d5`}}function Ro(){if(!Io()||typeof window>`u`)return null;try{let e=window.sessionStorage.getItem(Fo);return e?JSON.parse(e):null}catch{return null}}function zo(e){if(Io()&&typeof window<`u`)try{window.sessionStorage.setItem(Fo,JSON.stringify(e))}catch{}}function Bo(){if(typeof window<`u`)try{window.sessionStorage.removeItem(Fo)}catch{}}function Vo(){if(!Io()||typeof window>`u`)return null;let e=new URLSearchParams(window.location.search),t={},n=!1,r=e.get(`scenario`);r&&Po.includes(r)&&(t.scenario=r,n=!0);let i=e.get(`mode`);(i===`build`||i===`verify`)&&(t.mode=i,n=!0);let a=Number(e.get(`step`));a>=1&&a<=4&&(t.step=a,n=!0);let o=e.get(`lang`);(o===`es`||o===`en`)&&(t.lang=o,n=!0);let s=e.get(`policy`);(s===`compact`||s===`shielded`)&&(t.policy=s,n=!0);let c=e.get(`media`);return c&&[`bd50`,`bd_re_50`,`bd25`,`bd_re_25`,`bd100`,`dvd9`,`dvd5`,`cd`,`usb_ssd`].includes(c)&&(t.media=c,n=!0),n?t:null}function Ho(e,t,n,r){if(typeof window>`u`)return``;let i=new URL(window.location.href);return i.search=``,e?i.searchParams.set(`scenario`,e):(i.searchParams.set(`mode`,t),t===`build`&&i.searchParams.set(`step`,String(n))),i.searchParams.set(`lang`,r),i.toString()}var Uo=No.games,Wo=Uo.find(e=>e.id===`gog-1274966284`)??Uo[0],Go=!0;function Ko(e){return e?Go?`/gvm-preview/main/builder/${e.localPath.replace(/^\/+/,``)}`:e.remoteUrl:``}function qo(e){return e?Go?`/gvm-preview/main/builder/${e.localPath.replace(/^\/+/,``)}`:e.remoteUrl:``}var Jo=Ko(Wo?.assets.icon_square)||Ko(Wo?.assets.box_art)||Ko(Wo?.assets.icon),Yo=Ko(Wo?.assets.logo)||Ko(Wo?.assets.glx_logo_2x),Xo=Ko(Wo?.assets.background)||Ko(Wo?.assets.galaxy_background),Zo=(Wo?.screenshots??[]).slice(0,4).map(e=>qo(e)).filter(Boolean),Qo=Zo[0]??Xo,$o={project_dir:`/home/juanmi/GVM-Projects/cyberpunk_2077_ultimate`,project_name:`${Wo?.slug??`cyberpunk_2077`} (UX Studio)`,project_file:`/home/juanmi/GVM-Projects/cyberpunk_2077_ultimate/gvm_project.json`},es={source_path:`/home/juanmi/Descargas/Cyberpunk 2077 Ultimate Edition`,payload_files:[{rel_path:`setup_cyberpunk_2077_2.2.1_(78421).exe`,size_bytes:18874368,category:`installer`},{rel_path:`setup_cyberpunk_2077_2.2.1_(78421)-1.bin`,size_bytes:4294967296,category:`installer`},{rel_path:`setup_cyberpunk_2077_phantom_liberty_dlc.exe`,size_bytes:314572800,category:`dlc`}],total_payload_bytes:4628414464,suggested_title:Wo?.title??`Cyberpunk 2077: Ultimate Edition`,suggested_slug:Wo?.slug??`cyberpunk_2077_ultimate_edition`,suggested_label:`CP2077_ULT`,suggested_platform:`pc-windows`,suggested_kind:`pc_installer`,detected_entry_id:Wo?.id??`gog-1274966284`,detected_version:`2.2.1`,id_source:`innoextract`,detected_media:{icon_path:Jo,box_art_path:null,logo_path:Yo,background_path:Xo,galaxy_background_path:null,bgm_path:null,screenshots:Zo.length>0?Zo:[Qo],trailers:[]},detected_extras:[{kind:`artbook`,title:`Cyberpunk 2077 Digital Artbook & Sourcebook`,source_rel:`extras/cyberpunk_2077_artbook.zip`,target_dir:`extras/artbook`,format:`pdf`,file_count:1,uncompressed_bytes:48234496},{kind:`soundtrack`,title:`Original Synthwave Soundtrack`,source_rel:`extras/narita_boy_ost.zip`,target_dir:`extras/soundtrack`,format:`flac`,file_count:18,uncompressed_bytes:29512e4}]};function ts(e){return e?{icon_path:Jo,box_art_path:null,logo_path:Yo,background_path:Xo,galaxy_background_path:null,bgm_path:`/home/juanmi/GVM-Projects/narita_boy/assets/narita_boy/bgm.ogg`,screenshots:[Qo],trailers:[`/home/juanmi/GVM-Projects/narita_boy/assets/narita_boy/trailers/launch_trailer.mp4`]}:{icon_path:null,box_art_path:null,logo_path:null,background_path:null,galaxy_background_path:null,bgm_path:null,screenshots:[],trailers:[]}}function ns(e={}){return{schema_version:1,step:1,activeDraft:{sourcePath:es.source_path,inspection:es,title:`Narita Boy`,slug:`narita_boy`,label:`NARITABOY`,platform:`pc-windows`,kind:`pc_installer`,version:`1.0.1.61`,entryId:`gog-1458643195`,onlineQuery:`Narita Boy`,onlineTrailerUrls:[`https://www.youtube.com/watch?v=mock_narita_boy`],downloadedTrailerMap:{"https://www.youtube.com/watch?v=mock_narita_boy":`/home/juanmi/GVM-Projects/narita_boy/assets/narita_boy/trailers/launch_trailer.mp4`},mediaOverrides:ts(!0),synopsis:`Become symphonic in Narita Boy! A radical action-adventure as a legendary pixel hero trapped as a mere echo within the Digital Kingdom.`,developer:`Studio Koba`,publisher:`Team17`,releaseYear:`2021`,genresText:`Action, Adventure, Indie`,pegiRating:`12`,steamExternalId:`1069530`},queuedGames:[],editingQueueId:null,batchLabel:`INDIE_VAULT_01`,mediaPreset:`bd50`,customDiscTags:[],tailFit:!0,generateIso:!0,par2_policy:`compact`,usbPar2Enabled:!1,usbPar2Percent:10,outPath:`/home/juanmi/GVM-Output`,verifyAfterBuild:!0,...e}}function rs(e){let t={mode:`build`,step:1,activeScenario:e,activeProject:$o,projectState:ns(),simulation:null,batchSimulation:null,simulationError:null,buildProgress:null,buildLog:[],buildResult:null,batchBuildResult:null,verifyPath:`/home/juanmi/GVM-Output/NARITABOY_D1OF2`,verifyPar2:!0,verifyProgress:null,verifyVolumes:[],verifyLog:[],verifyOutput:null};switch(e){case`welcome`:return{...t,activeProject:null,projectState:ns({step:1})};case`step1_inspected`:return{...t,step:1,projectState:ns({step:1})};case`step2_media_ready`:return{...t,step:2,projectState:ns({step:2})};case`step3_compact`:return{...t,step:3,projectState:ns({step:3,mediaPreset:`bd50`,par2_policy:`compact`}),simulation:{entry_id:`gog-1458643195`,set_id:`0995ba95-6917-5e67-bec6-4b59cd7b52ce`,par2_scope:`volume`,par2_policy:`compact`,largest_file_bytes:4294967296,required_par2_bytes:0x80000000,total_par2_bytes:5368709120,total_slice_count:21,par2_set_redundancy_percent:null,discs:[{disc_number:1,label:`NARITABOY`,media_class:`optical_bd_dl`,budget_bytes:49e9,payload_bytes:0xa00000000,par2_bytes:5368709120,par2_redundancy_percent:12.5,estimated_slice_count:21,files:[`windows/installers/setup_narita_boy.exe`,`windows/installers/setup_narita_boy-1.bin`,`windows/dlcs/setup_narita_boy_soundtrack_dlc.exe`,`media/icon.png`,`media/background.jpg`]}]}};case`step3_shielded_autospill`:return{...t,step:3,projectState:ns({step:3,mediaPreset:`bd50`,par2_policy:`shielded`,tailFit:!0}),simulation:{entry_id:`gog-1458643195`,set_id:`0995ba95-6917-5e67-bec6-4b59cd7b52ce`,par2_scope:`set`,par2_policy:`shielded`,largest_file_bytes:4294967296,required_par2_bytes:9277129360,total_par2_bytes:0x300000000,total_slice_count:50,par2_set_redundancy_percent:30,discs:[{disc_number:1,label:`NARITABOY_D1OF2`,media_class:`optical_bd_dl`,budget_bytes:49e9,payload_bytes:0x900000000,par2_bytes:6442450944,par2_redundancy_percent:16.7,estimated_slice_count:25,files:[`windows/installers/setup_narita_boy.exe`,`windows/installers/setup_narita_boy-1.bin`,`windows/installers/setup_narita_boy-2.bin`,`media/icon.png`]},{disc_number:2,label:`NARITABOY_D2OF2`,media_class:`optical_bd_sl`,budget_bytes:245e8,payload_bytes:4294967296,par2_bytes:6442450944,par2_redundancy_percent:100,estimated_slice_count:25,files:[`windows/installers/setup_narita_boy-10.bin`,`windows/dlcs/setup_narita_boy_soundtrack_dlc.exe`,`media/icon.png`]}]}};case`step3_batch`:{let e=[{id:1,sourcePath:`/home/juanmi/Descargas/Narita Boy`,inspection:es,title:`Narita Boy`,slug:`narita_boy`,label:`NARITABOY`,platform:`pc-windows`,kind:`pc_installer`,version:`1.0.1.61`,entryId:`gog-1458643195`,mediaOverrides:ts(!0),synopsis:``,developer:`Studio Koba`,publisher:`Team17`,releaseYear:`2021`,genresText:`Action, Indie`,pegiRating:`12`,steamExternalId:`1069530`,totalBytes:4622123008,included:!0},{id:2,sourcePath:`/home/juanmi/Descargas/Hollow Knight`,inspection:es,title:`Hollow Knight`,slug:`hollow_knight`,label:`HOLLOWKNIGHT`,platform:`pc-windows`,kind:`pc_installer`,version:`1.5.78`,entryId:`gog-1308320804`,mediaOverrides:ts(!0),synopsis:``,developer:`Team Cherry`,publisher:`Team Cherry`,releaseYear:`2017`,genresText:`Metroidvania`,pegiRating:`7`,steamExternalId:`367520`,totalBytes:78e8,included:!0}];return{...t,step:3,projectState:ns({step:3,mediaPreset:`bd50`,par2_policy:`shielded`,queuedGames:e,activeDraft:{...ns().activeDraft||{},sourcePath:``}}),batchSimulation:{batch_label:`INDIE_VAULT_01`,media_class:`optical_bd_dl`,budget_bytes:49e9,total_payload_bytes:0x2e46a8e00,par2_policy:`shielded`,total_par2_bytes:0x4569fd500,total_slice_count:72,par2_redundancy_percent:100,games:[{title:`Narita Boy`,label:`NARITABOY`,payload_bytes:4622123008,largest_file_bytes:4294967296,required_par2_bytes:9277129360,par2_bytes:9316592256,par2_redundancy_percent:100,estimated_slice_count:36,file_count:8},{title:`Hollow Knight`,label:`HOLLOWKNIGHT`,payload_bytes:78e8,largest_file_bytes:4294967296,required_par2_bytes:9277129360,par2_bytes:9316592256,par2_redundancy_percent:100,estimated_slice_count:36,file_count:11}]}}}case`step3_usb`:return{...t,step:3,projectState:ns({step:3,mediaPreset:`usb_ssd`,usbPar2Enabled:!0,usbPar2Percent:10}),simulation:{entry_id:`gog-1458643195`,set_id:`0995ba95-6917-5e67-bec6-4b59cd7b52ce`,par2_scope:`volume`,par2_policy:null,largest_file_bytes:4294967296,required_par2_bytes:462212301,total_par2_bytes:462212301,total_slice_count:4,par2_set_redundancy_percent:null,discs:[{disc_number:1,label:`NARITABOY`,media_class:`removable_ssd`,budget_bytes:0,payload_bytes:4622123008,par2_bytes:462212301,par2_redundancy_percent:10,estimated_slice_count:4,files:[`windows/installers/setup_narita_boy.exe`,`windows/installers/setup_narita_boy-1.bin`]}]}};case`step4_building`:return{...t,step:4,projectState:ns({step:4,par2_policy:`shielded`}),buildProgress:{phase:`par2`,percent:68,message:`Generating uniform ~250 MiB set-wide PAR2 slices (34/50)...`},buildLog:[`[10%] Planning 2-disc optical set (Shielded, par2_scope=set)...`,`[28%] Streaming SHA-256 checksums for Disc 1/2 (NARITABOY_D1OF2)...`,`[46%] Streaming SHA-256 checksums for Disc 2/2 (NARITABOY_D2OF2)...`,`[68%] Generating uniform ~250 MiB set-wide PAR2 slices (34/50)...`]};case`step4_completed`:return{...t,step:4,projectState:ns({step:4,par2_policy:`shielded`,generateIso:!0}),buildProgress:{phase:`completed`,percent:100,message:`Built 2 preservation volumes + UDF 2.50 ISOs cleanly.`},buildLog:[`[10%] Planning 2-disc optical set (Shielded, par2_scope=set)...`,`[52%] Writing gvm_index.json and SHA256SUMS for 2 discs...`,`[84%] Distributed 50 uniform PAR2 slices round-robin: [25, 25]`,`[94%] Mastered NARITABOY_D1OF2.iso & NARITABOY_D2OF2.iso (UDF 2.50)`,`[100%] Verified 2 preservation volume(s) cleanly (PAR2 SET OK: 2 discs, 50 slice(s))`],buildResult:{entry_id:`gog-1458643195`,set_id:`0995ba95-6917-5e67-bec6-4b59cd7b52ce`,created_dirs:[`/home/juanmi/GVM-Output/NARITABOY_D1OF2`,`/home/juanmi/GVM-Output/NARITABOY_D2OF2`],verified:!0,verify_summary:`Verified 2 preservation volume(s) cleanly under /home/juanmi/GVM-Output`}};case`verify_partial_set`:return{...t,mode:`verify`,verifyPath:`/home/juanmi/GVM-Output/NARITABOY_D1OF2`,verifyPar2:!0,verifyProgress:{phase:`verifying`,percent:100,message:`PAR2 SET (partial): verified 1/2 disc(s) locally (25 slice(s) present); full cross-disc Reed-Solomon check requires all 2 discs`},verifyVolumes:[{index:0,label:`Narita Boy (NARITABOY_D1OF2)`,percent:100,message:`OK [1/1] Narita Boy (NARITABOY_D1OF2)`,par2_scope:`set`,par2_policy:`shielded`,par2_slice_count:25,disc_number:1,disc_total:2,is_partial_set:!0}],verifyLog:[`[0%] Queued [1/1] Narita Boy (NARITABOY_D1OF2)`,`[75%] SHA256 [4/4] setup_narita_boy-2.bin (36.0 GiB / 36.0 GiB)`,`[78%] Index OK: 4 files verified against gvm_index.json`,`[90%] PAR2 SET: queued for cross-disc check (25 local slice(s) present)`,`[100%] PAR2 SET (partial): verified 1/2 disc(s) locally (25 slice(s) present)`],verifyOutput:`Verified 1 preservation volume(s) under /home/juanmi/GVM-Output/NARITABOY_D1OF2 (set 0995ba95: verified 1/2 disc(s) locally)`};case`verify_full_set`:return{...t,mode:`verify`,verifyPath:`/home/juanmi/GVM-Output`,verifyPar2:!0,verifyProgress:{phase:`verifying`,percent:100,message:`PAR2 SET OK: full cross-disc recovery set verified (2 discs, 50 slice(s))`},verifyVolumes:[{index:0,label:`Narita Boy (NARITABOY_D1OF2)`,percent:100,message:`OK [1/2] Narita Boy (NARITABOY_D1OF2)`,par2_scope:`set`,par2_policy:`shielded`,par2_slice_count:25,disc_number:1,disc_total:2,is_partial_set:!1},{index:1,label:`Narita Boy (NARITABOY_D2OF2)`,percent:100,message:`OK [2/2] Narita Boy (NARITABOY_D2OF2)`,par2_scope:`set`,par2_policy:`shielded`,par2_slice_count:25,disc_number:2,disc_total:2,is_partial_set:!1}],verifyLog:[`[0%] Queued [1/2] Narita Boy (NARITABOY_D1OF2)`,`[0%] Queued [2/2] Narita Boy (NARITABOY_D2OF2)`,`[50%] OK [1/2] Narita Boy (NARITABOY_D1OF2)`,`[95%] OK [2/2] Narita Boy (NARITABOY_D2OF2)`,`[100%] PAR2 SET OK: full cross-disc recovery set verified (2 discs, 50 slice(s))`],verifyOutput:`Verified 2 preservation volume(s) cleanly under /home/juanmi/GVM-Output`}}}var is=`modulepreload`,as=function(e){return`/gvm-preview/main/builder/`+e},os={},ss={},cs=function(e){return e.pathname.endsWith(`.css`)},ls=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},us=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=as(t,n);let r=s(t),i=cs(r);return ls(os,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?ss[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:is,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete ss[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(ss[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},ds=q(`<span class="unsaved-dot svelte-1n46o8q">●</span>`),fs=q(`<div class="project-bar svelte-1n46o8q"><span class="project-pill svelte-1n46o8q">📁 <strong> </strong> <!></span> <button type="button"> </button> <button type="button" class="ghost small svelte-1n46o8q"> </button></div>`),ps=q(`<div class="tool-pills svelte-1n46o8q"><span>par2</span> <span>innoextract</span> <span>iso</span></div>`),ms=q(`<div class="banner error svelte-1n46o8q" role="alert"><span> </span> <button class="ghost small svelte-1n46o8q">✕</button></div>`),hs=q(`<div class="banner info svelte-1n46o8q" role="status"><span> </span> <button class="ghost small svelte-1n46o8q">✕</button></div>`),gs=q(`<div class="banner-stack svelte-1n46o8q"><!> <!></div>`),_s=q(`<main class="welcome-shell svelte-1n46o8q"><div class="welcome-head svelte-1n46o8q"><h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p></div> <div class="welcome-grid svelte-1n46o8q"><section class="welcome-card svelte-1n46o8q"><div class="welcome-icon svelte-1n46o8q" aria-hidden="true">＋</div> <h3 class="svelte-1n46o8q"> </h3> <p class="svelte-1n46o8q"> </p> <button type="button" class="primary large svelte-1n46o8q"> </button></section> <section class="welcome-card svelte-1n46o8q"><div class="welcome-icon svelte-1n46o8q" aria-hidden="true">📂</div> <h3 class="svelte-1n46o8q"> </h3> <p class="svelte-1n46o8q"> </p> <button type="button" class="secondary large svelte-1n46o8q"> </button></section></div></main>`),vs=q(`<img class="batch-queue-logo svelte-1n46o8q"/>`),ys=q(`<strong class="batch-queue-title svelte-1n46o8q"> </strong>`),bs=q(`<li><div class="batch-queue-row svelte-1n46o8q"><label class="batch-queue-check svelte-1n46o8q"><input type="checkbox" class="svelte-1n46o8q"/> <!></label> <div class="batch-queue-actions svelte-1n46o8q"><button type="button" class="ghost small svelte-1n46o8q"> </button> <button type="button" class="ghost small svelte-1n46o8q">✕</button></div></div></li>`),xs=q(`<section class="summary-card batch-queue-card svelte-1n46o8q"><h3 class="svelte-1n46o8q"> </h3> <ul class="batch-queue-list svelte-1n46o8q"></ul></section>`),Ss=q(`<span class="badge ok svelte-1n46o8q"> </span>`),Cs=q(`<li class="extras-detected-item svelte-1n46o8q"><span class="badge dlc-kind svelte-1n46o8q"> </span> <span class="extra-title svelte-1n46o8q"> </span> <span class="extra-meta svelte-1n46o8q"><code class="svelte-1n46o8q"> </code> </span></li>`),ws=q(`<div class="dlcs-detected-box svelte-1n46o8q"><p class="dlcs-detected-title svelte-1n46o8q"> </p> <ul class="extras-detected-list svelte-1n46o8q"></ul></div>`),Ts=q(`<li class="extras-detected-item svelte-1n46o8q"><span class="badge extra-kind svelte-1n46o8q"> </span> <span class="extra-title svelte-1n46o8q"> </span> <span class="extra-meta svelte-1n46o8q"><code class="svelte-1n46o8q"> </code> </span></li>`),Es=q(`<div class="extras-detected-box svelte-1n46o8q"><p class="extras-detected-title svelte-1n46o8q"> </p> <ul class="extras-detected-list svelte-1n46o8q"></ul></div>`),Ds=q(`<div class="progress-box compact svelte-1n46o8q"><div class="progress-head svelte-1n46o8q"><span> </span> <strong> </strong></div> <div class="progress-track svelte-1n46o8q"><div class="progress-fill svelte-1n46o8q"></div></div></div>`),Os=q(`<div class="inline-feedback ok svelte-1n46o8q" role="status"><span> </span></div>`),ks=q(`<div class="inline-feedback error svelte-1n46o8q" role="alert"><span> </span></div>`),As=q(`<div class="installer-test-box svelte-1n46o8q"><div class="row compact svelte-1n46o8q"><button type="button" class="secondary small svelte-1n46o8q"> </button></div> <!> <!> <!></div>`),js=q(`<div class="inspect-summary svelte-1n46o8q"><span><strong> </strong> </span> <span> <strong> </strong></span> <!></div> <!> <!> <!>`,1),Ms=q(`<option class="svelte-1n46o8q"> </option>`),Ns=q(`<section class="panel svelte-1n46o8q"><h2 class="svelte-1n46o8q"> </h2> <div class="dropzone svelte-1n46o8q"><p class="svelte-1n46o8q"> </p> <div class="row svelte-1n46o8q"><input type="text" placeholder="/path/to/game" class="svelte-1n46o8q"/> <button class="primary svelte-1n46o8q"> </button></div> <!></div> <h3 class="svelte-1n46o8q"> </h3> <div class="form-grid svelte-1n46o8q"><label class="svelte-1n46o8q"><span> </span> <input type="text" class="svelte-1n46o8q"/></label> <label class="svelte-1n46o8q"><span> </span> <input type="text" class="svelte-1n46o8q"/></label> <label class="svelte-1n46o8q"><span> </span> <input type="text" maxlength="24" class="svelte-1n46o8q"/></label> <label class="svelte-1n46o8q"><span> </span> <select class="svelte-1n46o8q"></select></label> <label class="svelte-1n46o8q"><span> </span> <select class="svelte-1n46o8q"></select></label> <label class="svelte-1n46o8q"><span> </span> <input type="text" placeholder="1.0.1" class="svelte-1n46o8q"/></label> <label class="span-2 svelte-1n46o8q"><span> </span> <input type="text" class="svelte-1n46o8q"/></label></div></section>`),Ps=q(`<img class="svelte-1n46o8q"/>`),Fs=q(`<div class="thumb-placeholder svelte-1n46o8q"> </div>`),Is=q(`<article class="result-row svelte-1n46o8q"><!> <div class="result-info svelte-1n46o8q"><strong class="result-title svelte-1n46o8q"> </strong> <small class="result-meta svelte-1n46o8q"> <!></small></div> <span> </span> <button class="secondary small result-import-btn svelte-1n46o8q"> </button></article>`),Ls=q(`<div class="pagination-bar svelte-1n46o8q"><button type="button" class="secondary small svelte-1n46o8q"> </button> <span class="pagination-info svelte-1n46o8q"> <strong> </strong> </span> <button type="button" class="secondary small svelte-1n46o8q"> </button></div>`),Rs=q(`<div class="search-results-list svelte-1n46o8q"></div> <!>`,1),zs=q(`<p class="hint svelte-1n46o8q"> </p>`),Bs=q(`<img class="tv-title-icon svelte-1n46o8q" alt="icon"/>`),Vs=q(`<span> </span>`),Hs=q(`<span class="badge svelte-1n46o8q"> </span>`),Us=q(`<span class="svelte-1n46o8q"> </span>`),Ws=q(`<div class="tv-chips svelte-1n46o8q"></div>`),Gs=q(`<img class="tv-logo svelte-1n46o8q"/>`),Ks=q(`<button type="button" class="secondary small svelte-1n46o8q"> </button>`),qs=q(`<button class="ghost small svelte-1n46o8q"> </button>`),Js=q(`<div class="mini-progress-track svelte-1n46o8q"><div class="mini-progress-fill svelte-1n46o8q"></div></div>`),Ys=q(`<div class="inline-feedback error svelte-1n46o8q" role="alert"><span> </span> <button class="ghost small svelte-1n46o8q">✕</button></div>`),Xs=q(`<div class="slot-header-row svelte-1n46o8q"><div class="bgm-title-group svelte-1n46o8q"><strong> </strong> <small class="path-trim svelte-1n46o8q"> </small></div> <div class="slot-actions svelte-1n46o8q"><button type="button" class="secondary small svelte-1n46o8q"> </button> <!> <button class="secondary small svelte-1n46o8q"> </button> <!></div></div> <div class="bgm-url-box svelte-1n46o8q"><div class="trailer-download-row svelte-1n46o8q"><input type="text" class="svelte-1n46o8q"/> <button type="button" class="primary small svelte-1n46o8q"> </button></div> <!> <!></div>`,1),Zs=q(`<button type="button" class="media-thumb-btn svelte-1n46o8q"><img/> <span class="thumb-zoom-hint svelte-1n46o8q"> </span></button>`),Qs=q(`<strong> </strong> <!> <small class="path-trim svelte-1n46o8q"> </small> <div class="slot-actions svelte-1n46o8q"><button class="secondary small svelte-1n46o8q"> </button> <!></div>`,1),$s=q(`<div><!></div>`),ec=q(`<img class="media-thumb-img svelte-1n46o8q"/>`),tc=q(`<div class="gallery-thumb-item svelte-1n46o8q"><button type="button" class="media-thumb-btn compact svelte-1n46o8q"><!></button> <button type="button" class="thumb-remove-btn svelte-1n46o8q">✕</button></div>`),nc=q(`<div class="gallery-thumbs svelte-1n46o8q"></div>`),rc=q(`<div class="slot-actions svelte-1n46o8q"><button class="ghost small svelte-1n46o8q"> </button></div>`),ic=q(`<img class="online-trailer-thumb svelte-1n46o8q"/>`),ac=q(`<div class="online-trailer-thumb fallback svelte-1n46o8q">▶</div>`),oc=q(`<span class="downloaded-corner-badge svelte-1n46o8q"> </span>`),sc=q(`<div class="online-trailer-card svelte-1n46o8q"><button type="button" class="online-trailer-thumb-btn svelte-1n46o8q"><!> <!> <span class="play-badge svelte-1n46o8q" aria-hidden="true">▶</span></button> <!> <div class="online-trailer-foot svelte-1n46o8q"><span> </span> <button type="button"><!></button></div></div>`),cc=q(`<div class="detected-trailers-block svelte-1n46o8q"><small class="trailer-sub-label svelte-1n46o8q"> </small> <div class="detected-trailer-grid svelte-1n46o8q"></div></div>`),lc=q(`<div class="inline-feedback info svelte-1n46o8q" role="status"><span> </span> <button class="ghost small svelte-1n46o8q">✕</button></div>`),uc=q(`<div class="trailer-chip svelte-1n46o8q"><button type="button" class="trailer-preview-btn svelte-1n46o8q"><span class="trailer-icon svelte-1n46o8q">▶</span> <span class="path-trim svelte-1n46o8q"> </span></button> <button type="button" class="ghost small svelte-1n46o8q">✕</button></div>`),dc=q(`<div class="trailer-list svelte-1n46o8q"></div>`),fc=q(`<section class="panel svelte-1n46o8q"><h2 class="svelte-1n46o8q"> </h2> <p class="hint svelte-1n46o8q"> </p> <div class="row svelte-1n46o8q"><input type="text" class="svelte-1n46o8q"/> <button class="primary svelte-1n46o8q"> </button></div> <!></section> <section class="panel svelte-1n46o8q"><h2 class="svelte-1n46o8q"> </h2> <div class="tv-preview svelte-1n46o8q"><div class="tv-overlay svelte-1n46o8q"><div><div class="tv-title-row svelte-1n46o8q"><!> <div class="tv-title svelte-1n46o8q"> </div></div> <div class="tv-meta svelte-1n46o8q"><span> </span> <!> <!> <!></div> <!> <p class="tv-synopsis svelte-1n46o8q"> </p></div></div> <!></div> <h3 class="svelte-1n46o8q"> </h3> <div class="media-grid svelte-1n46o8q"><!> <div class="media-slot media-slot-wide svelte-1n46o8q"><div class="slot-header-row svelte-1n46o8q"><strong> </strong> <div class="slot-actions svelte-1n46o8q"><button class="secondary small svelte-1n46o8q"> </button> <!></div></div> <!></div> <div class="media-slot media-slot-wide svelte-1n46o8q"><div class="slot-header-row svelte-1n46o8q"><strong> </strong> <!></div> <!> <div class="custom-trailer-block svelte-1n46o8q"><small class="trailer-sub-label svelte-1n46o8q"> </small> <div class="trailer-download-row svelte-1n46o8q"><input type="text" class="svelte-1n46o8q"/> <button type="button"><!></button></div> <!></div> <!> <!> <!></div></div> <div class="section-head svelte-1n46o8q"><h3 class="svelte-1n46o8q"> </h3> <div class="row compact svelte-1n46o8q"><button class="ghost small svelte-1n46o8q"> </button> <button class="ghost small svelte-1n46o8q"> </button></div></div> <div class="form-grid svelte-1n46o8q"><label class="span-2 svelte-1n46o8q"><span> </span> <textarea rows="3" class="svelte-1n46o8q"></textarea></label> <label class="svelte-1n46o8q"><span> </span> <input type="text" class="svelte-1n46o8q"/></label> <label class="svelte-1n46o8q"><span> </span> <input type="text" class="svelte-1n46o8q"/></label> <label class="svelte-1n46o8q"><span> </span> <input type="number" class="svelte-1n46o8q"/></label> <label class="svelte-1n46o8q"><span> </span> <input type="text" class="svelte-1n46o8q"/></label> <label class="span-2 svelte-1n46o8q"><span> </span> <input type="text" class="svelte-1n46o8q"/></label></div></section>`,1),pc=q(`<label><input type="checkbox"/> <span class="batch-include-name svelte-1n46o8q"> </span> <code class="svelte-1n46o8q"> </code> <small class="svelte-1n46o8q"> </small></label>`),mc=q(`<div class="batch-include-panel svelte-1n46o8q"><strong class="batch-include-title svelte-1n46o8q"> </strong> <div class="batch-include-grid svelte-1n46o8q"></div></div>`),hc=q(`<div class="inline-feedback info svelte-1n46o8q"><span> </span></div> <label class="full svelte-1n46o8q"><span> </span> <input type="text" maxlength="24" class="svelte-1n46o8q"/></label>`,1),gc=q(`<button><strong> </strong> <span class="svelte-1n46o8q"> </span></button>`),_c=q(`<div class="inline-feedback info svelte-1n46o8q"><span> </span></div>`),vc=q(`<div class="par2-policy-section svelte-1n46o8q"><strong class="disc-seq-title svelte-1n46o8q"> </strong> <div class="par2-policy-grid svelte-1n46o8q" role="radiogroup"><button type="button" role="radio"><div class="policy-card-head svelte-1n46o8q"><span></span> <strong> </strong></div> <small class="svelte-1n46o8q"> </small></button> <button type="button" role="radio"><div class="policy-card-head svelte-1n46o8q"><span></span> <strong> </strong></div> <small class="svelte-1n46o8q"> </small></button></div></div>`),yc=q(`<div class="toggle-item svelte-1n46o8q"><label class="checkbox svelte-1n46o8q"><input type="checkbox"/> <span> </span></label> <small class="toggle-help svelte-1n46o8q"> </small></div>`),bc=q(`<!> <div class="toggle-item svelte-1n46o8q"><label class="checkbox svelte-1n46o8q"><input type="checkbox"/> <span> </span></label> <small class="toggle-help svelte-1n46o8q"> </small></div>`,1),xc=q(`<select class="usb-par2-select svelte-1n46o8q"><option class="svelte-1n46o8q">5%</option><option class="svelte-1n46o8q">10%</option><option class="svelte-1n46o8q">15%</option><option class="svelte-1n46o8q">20%</option></select>`),Sc=q(`<div class="toggle-item svelte-1n46o8q"><div class="usb-par2-row svelte-1n46o8q"><label class="checkbox svelte-1n46o8q"><input type="checkbox"/> <span> </span></label> <!></div> <small class="toggle-help svelte-1n46o8q"> </small></div>`),Cc=q(`<button type="button" class="ghost small svelte-1n46o8q"> </button>`),wc=q(`<div role="listitem" draggable="true"><span class="drag-grip svelte-1n46o8q" aria-hidden="true">⋮⋮</span> <span class="disc-tag-index svelte-1n46o8q"> </span> <strong> </strong> <small class="svelte-1n46o8q"> </small> <button type="button" class="disc-tag-remove svelte-1n46o8q">✕</button></div>`),Tc=q(`<div class="disc-tags-strip svelte-1n46o8q" role="list"></div>`),Ec=q(`<div class="disc-seq-builder svelte-1n46o8q"><div class="slot-header-row svelte-1n46o8q"><div><strong class="disc-seq-title svelte-1n46o8q"> </strong> <small class="toggle-help svelte-1n46o8q"> </small></div> <!></div> <div class="disc-picker-row svelte-1n46o8q"></div> <!></div>`),Dc=q(`<div class="banner error svelte-1n46o8q"> </div>`),Oc=q(`<span class="sim-metric svelte-1n46o8q"> <strong class="svelte-1n46o8q"> </strong> </span>`),kc=q(` <strong> </strong> `,1),Ac=q(` <strong> </strong> ·`,1),jc=q(`<strong> </strong> ·`,1),Mc=q(`<div class="bar-par2 svelte-1n46o8q"></div>`),Nc=q(`<span><i class="dot par2 svelte-1n46o8q"></i> </span>`),Pc=q(`<li class="svelte-1n46o8q"><strong> </strong> <code class="svelte-1n46o8q"> </code> <span> </span></li>`),Fc=q(`<div class="sim-metrics-strip svelte-1n46o8q"><span class="sim-badge scope-volume svelte-1n46o8q"> </span> <!> <span class="sim-metric svelte-1n46o8q"> <strong class="svelte-1n46o8q"> </strong></span> <span class="sim-metric svelte-1n46o8q"> <strong class="svelte-1n46o8q"> </strong></span> <!></div> <div class="disc-list svelte-1n46o8q"><div class="disc-card svelte-1n46o8q"><div class="disc-head svelte-1n46o8q"><strong> </strong> <span><!> <strong> </strong> </span></div> <div class="capacity-bar svelte-1n46o8q"><div class="bar-payload svelte-1n46o8q"></div> <!></div> <div class="legend svelte-1n46o8q"><span><i class="dot payload svelte-1n46o8q"></i> </span> <!></div> <ul class="batch-sim-games svelte-1n46o8q"></ul></div></div>`,1),Ic=q(`<div class="inline-feedback warn svelte-1n46o8q"><span> </span></div>`),Lc=q(`<div class="inline-feedback info svelte-1n46o8q"><span> </span></div> <!>`,1),Rc=q(`<div class="bar-payload svelte-1n46o8q"></div>`),zc=q(`<div class="disc-content-badges svelte-1n46o8q"></div>`),Bc=q(`<li><code class="svelte-1n46o8q"> </code></li>`),Vc=q(`<div class="disc-card svelte-1n46o8q"><div class="disc-head svelte-1n46o8q"><strong> </strong> <span><!> <strong> </strong> · <!> </span></div> <div class="capacity-bar svelte-1n46o8q"><!> <!></div> <div class="legend svelte-1n46o8q"><span><i class="dot payload svelte-1n46o8q"></i> </span> <!></div> <!> <details class="disc-files-details svelte-1n46o8q"><summary class="svelte-1n46o8q"> </summary> <ul class="disc-files-list svelte-1n46o8q"></ul></details></div>`),Hc=q(`<!> <!> <!> <div class="sim-metrics-strip svelte-1n46o8q"><span> </span> <!> <span class="sim-metric svelte-1n46o8q"> <strong class="svelte-1n46o8q"> </strong></span> <span class="sim-metric svelte-1n46o8q"> <strong class="svelte-1n46o8q"> </strong></span> <!></div> <div class="disc-list svelte-1n46o8q"></div>`,1),Uc=q(`<section class="panel svelte-1n46o8q"><h2 class="svelte-1n46o8q"> </h2> <!> <!> <div class="media-presets svelte-1n46o8q"></div> <!> <!> <div class="toggles svelte-1n46o8q"><!></div> <!> <h3 class="svelte-1n46o8q"> </h3> <!></section>`),Wc=q(`<div class="progress-box svelte-1n46o8q"><div class="progress-head svelte-1n46o8q"><span> </span> <strong> </strong></div> <div class="progress-track svelte-1n46o8q"><div class="progress-fill svelte-1n46o8q"></div></div></div>`),Gc=q(`<div class="log-section svelte-1n46o8q"><div class="log-toolbar svelte-1n46o8q"><strong> </strong> <button type="button"> </button></div> <pre class="log-box svelte-1n46o8q"> </pre></div>`),Kc=q(`<p class="svelte-1n46o8q"><strong>ISO:</strong> <code> </code></p>`),qc=q(`<p class="ok-text svelte-1n46o8q"> </p>`),Jc=q(`<div class="result-success svelte-1n46o8q"><h3 class="svelte-1n46o8q"> </h3> <p class="svelte-1n46o8q"><strong> </strong> </p> <!> <!> <div class="row compact svelte-1n46o8q"><button class="primary svelte-1n46o8q"> </button></div></div>`),Yc=q(`<button class="primary svelte-1n46o8q"> </button>`),Xc=q(`<div class="result-success svelte-1n46o8q"><h3 class="svelte-1n46o8q"> </h3> <p class="svelte-1n46o8q"><strong>Entry ID:</strong> <code> </code></p> <p class="svelte-1n46o8q"><strong>Set UUIDv5:</strong> <code> </code></p> <!> <div class="row compact svelte-1n46o8q"><!></div></div>`),Zc=q(`<section class="panel panel-fill svelte-1n46o8q"><h2 class="svelte-1n46o8q"> </h2> <label class="full svelte-1n46o8q"><span> </span> <div class="row svelte-1n46o8q"><input type="text" placeholder="/path/to/output" class="svelte-1n46o8q"/> <button class="secondary svelte-1n46o8q"> </button></div></label> <label class="checkbox svelte-1n46o8q"><input type="checkbox"/> <span> </span></label> <!> <div class="build-cta svelte-1n46o8q"><button class="primary large svelte-1n46o8q"> </button></div> <!> <!> <!></section>`),Qc=q(`<button type="button" class="secondary svelte-1n46o8q"> </button>`),$c=q(`<div class="workspace svelte-1n46o8q"><aside class="sidebar svelte-1n46o8q"><ol class="stepper svelte-1n46o8q"><li><button> </button></li> <li><button> </button></li> <li><button> </button></li> <li><button> </button></li></ol> <section class="summary-card svelte-1n46o8q"><h3 class="svelte-1n46o8q"> </h3> <dl class="svelte-1n46o8q"><dt class="svelte-1n46o8q"> </dt> <dd class="svelte-1n46o8q"><!></dd> <dt class="svelte-1n46o8q"> </dt> <dd class="svelte-1n46o8q"> </dd> <dt class="svelte-1n46o8q"> </dt> <dd class="svelte-1n46o8q"> </dd> <dt class="svelte-1n46o8q"> </dt> <dd class="svelte-1n46o8q"><!></dd></dl></section> <!></aside> <main class="content svelte-1n46o8q"><!> <footer class="wizard-nav svelte-1n46o8q"><button class="secondary svelte-1n46o8q"> </button> <div class="row compact svelte-1n46o8q"><!> <!></div></footer></main></div>`),el=q(`<span class="sim-badge neutral svelte-1n46o8q"> </span>`),tl=q(`<div class="verify-meta-badges svelte-1n46o8q"><!> <!> <!> <!></div>`),nl=q(`<div class="progress-box compact svelte-1n46o8q"><div class="progress-head svelte-1n46o8q"><span><!> </span> <strong> </strong></div> <!> <div class="progress-track svelte-1n46o8q"><div></div></div></div>`),rl=q(`<div class="verify-volumes-list svelte-1n46o8q"></div>`),il=q(`<div class="progress-box svelte-1n46o8q"><div class="progress-head svelte-1n46o8q"><span><strong> </strong> </span> <strong> </strong></div> <div class="progress-track svelte-1n46o8q"><div class="progress-fill svelte-1n46o8q"></div></div></div> <!>`,1),al=q(`<div class="inline-feedback info partial-set-notice svelte-1n46o8q"><div><strong> </strong> <p class="svelte-1n46o8q"> </p></div></div>`),ol=q(`<div class="result-success svelte-1n46o8q"><p class="ok-text svelte-1n46o8q"> </p></div>`),sl=q(`<main class="verify-container svelte-1n46o8q"><section class="panel svelte-1n46o8q"><h2 class="svelte-1n46o8q"> </h2> <label class="full svelte-1n46o8q"><span> </span> <div class="row svelte-1n46o8q"><input type="text" placeholder="/path/to/volume" class="svelte-1n46o8q"/> <button class="secondary svelte-1n46o8q"> </button></div></label> <label class="checkbox svelte-1n46o8q"><input type="checkbox"/> <span> </span></label> <button class="primary svelte-1n46o8q"> </button> <!> <!> <!> <!></section></main>`),cl=q(`<main class="verify-shell"><section class="panel-card"><h2> </h2> <p class="hint svelte-1n46o8q"> </p> <div class="form-grid svelte-1n46o8q"><label class="full svelte-1n46o8q"><span>Base gvm_index.json</span> <input type="text" placeholder="/path/to/base/gvm_index.json" class="svelte-1n46o8q"/></label> <label class="full svelte-1n46o8q"><span>Patch / DLC Source Folder</span> <input type="text" placeholder="/path/to/patch-files" class="svelte-1n46o8q"/></label> <label class="full svelte-1n46o8q"><span>Output Folder</span> <input type="text" placeholder="/path/to/output" class="svelte-1n46o8q"/></label> <label class="svelte-1n46o8q"><span>Title</span> <input type="text" class="svelte-1n46o8q"/></label> <label class="svelte-1n46o8q"><span>Subtype</span> <select class="svelte-1n46o8q"><option class="svelte-1n46o8q">official_patch</option><option class="svelte-1n46o8q">official_dlc</option><option class="svelte-1n46o8q">console_update</option><option class="svelte-1n46o8q">console_dlc</option><option class="svelte-1n46o8q">image_patch</option><option class="svelte-1n46o8q">installed_tree_delta</option></select></label> <label class="svelte-1n46o8q"><span>From Versions (CSV)</span> <input type="text" class="svelte-1n46o8q"/></label> <label class="svelte-1n46o8q"><span>To Version</span> <input type="text" class="svelte-1n46o8q"/></label> <label class="svelte-1n46o8q"><span>Suffix</span> <input type="text" class="svelte-1n46o8q"/></label> <label class="svelte-1n46o8q"><span>Volume Label</span> <input type="text" maxlength="24" class="svelte-1n46o8q"/></label> <label class="svelte-1n46o8q"><span>Target Media</span> <select class="svelte-1n46o8q"></select></label> <label class="check-row svelte-1n46o8q"><input type="checkbox"/> <span> </span></label></div> <div class="step-actions"><button class="primary-btn svelte-1n46o8q"> </button></div> <!></section></main>`),ll=q(`<main class="verify-shell"><section class="panel-card"><h2> </h2> <p class="hint svelte-1n46o8q"> </p> <div class="form-grid svelte-1n46o8q"><label class="full svelte-1n46o8q"><span>Mod Pack Recipe JSON</span> <input type="text" placeholder="/path/to/modpack_recipe.json" class="svelte-1n46o8q"/></label> <label class="full svelte-1n46o8q"><span>Mod Sources (one path per line: folder, .zip, .7z, .rar, .tar.gz, .tar.zst)</span> <textarea rows="3" placeholder="/path/to/mod_a.zip" class="svelte-1n46o8q"></textarea></label> <label class="full svelte-1n46o8q"><span>Base Media Dir (optional)</span> <input type="text" placeholder="/path/to/base/media" class="svelte-1n46o8q"/></label> <label class="full svelte-1n46o8q"><span>Output Folder</span> <input type="text" placeholder="/path/to/output" class="svelte-1n46o8q"/></label> <label class="svelte-1n46o8q"><span>Volume Label</span> <input type="text" maxlength="24" class="svelte-1n46o8q"/></label> <label class="svelte-1n46o8q"><span>Target Media</span> <select class="svelte-1n46o8q"></select></label> <label class="check-row svelte-1n46o8q"><input type="checkbox"/> <span> </span></label></div> <div class="step-actions"><button class="primary-btn svelte-1n46o8q"> </button></div> <!></section></main>`),ul=q(`<div class="lightbox-backdrop svelte-1n46o8q" role="dialog" tabindex="-1" aria-modal="true"><div class="confirm-dialog-card svelte-1n46o8q"><div class="lightbox-header svelte-1n46o8q"><strong> </strong> <button type="button" class="lightbox-close-btn svelte-1n46o8q">✕</button></div> <div class="confirm-dialog-body svelte-1n46o8q"><p class="svelte-1n46o8q"> </p> <div class="confirm-dialog-actions svelte-1n46o8q"><button type="button" class="primary svelte-1n46o8q"> </button> <button type="button" class="secondary svelte-1n46o8q"> </button> <button type="button" class="ghost svelte-1n46o8q"> </button></div></div></div></div>`),dl=q(`<button type="button" class="primary svelte-1n46o8q"> </button>`),fl=q(`<div class="lightbox-backdrop svelte-1n46o8q" role="dialog" tabindex="-1" aria-modal="true"><div class="confirm-dialog-card svelte-1n46o8q"><div class="lightbox-header svelte-1n46o8q"><strong> </strong> <button type="button" class="lightbox-close-btn svelte-1n46o8q">✕</button></div> <div class="confirm-dialog-body svelte-1n46o8q"><p class="svelte-1n46o8q"> </p> <div class="confirm-dialog-actions svelte-1n46o8q"><!> <button type="button" class="secondary svelte-1n46o8q"> </button> <button type="button" class="ghost svelte-1n46o8q"> </button></div></div></div></div>`),pl=q(`<div class="lightbox-backdrop svelte-1n46o8q" role="dialog" tabindex="-1" aria-modal="true"><div class="lightbox-card svelte-1n46o8q"><div class="lightbox-header svelte-1n46o8q"><div class="lightbox-title-wrap svelte-1n46o8q"><strong> </strong> <small class="path-trim svelte-1n46o8q"> </small></div> <button type="button" class="lightbox-close-btn svelte-1n46o8q">✕</button></div> <div class="lightbox-body svelte-1n46o8q"><img class="lightbox-image svelte-1n46o8q"/></div></div></div>`),ml=q(`<button type="button" class="ux-studio-fab svelte-1n46o8q"><span class="ux-fab-dot svelte-1n46o8q" aria-hidden="true"></span> <span> </span></button>`),hl=q(`<button type="button"> </button>`),gl=q(`<aside class="ux-studio-drawer svelte-1n46o8q"><div class="ux-drawer-head svelte-1n46o8q"><div><strong class="svelte-1n46o8q"> </strong> <small class="svelte-1n46o8q"> </small></div> <button type="button" class="lightbox-close-btn svelte-1n46o8q">✕</button></div> <div class="ux-drawer-actions svelte-1n46o8q"><button type="button" class="secondary small svelte-1n46o8q"> </button> <button type="button" class="ghost small svelte-1n46o8q"> </button></div> <label class="checkbox ux-badge-toggle svelte-1n46o8q"><input type="checkbox"/> <span> </span></label> <div class="ux-scenario-list svelte-1n46o8q"></div></aside>`),_l=q(`<!> <!>`,1),vl=q(`<!> <div class="studio-shell svelte-1n46o8q"><header class="topbar svelte-1n46o8q"><div class="brand svelte-1n46o8q"><div class="brand-badge svelte-1n46o8q" aria-hidden="true"><svg viewBox="0 0 240 240" width="38" height="38"><path d="M 106.14 24 Q 120 16 133.86 24 L 196.21 60 Q 210.07 68 210.07 84 L 210.07 156 Q 210.07 172 196.21 180 L 133.86 216 Q 120 224 106.14 216 L 43.79 180 Q 29.93 172 29.93 156 L 29.93 84 Q 29.93 68 43.79 60 Z" fill="#0C1421" stroke="#1FB4F8" stroke-width="11.5" stroke-linejoin="round"></path><path d="M 94.45 62.75 L 111.34 53 Q 120 48 128.66 53 L 178.60 81.84 L 153.05 96.59 Z" fill="#6264F5"></path><path d="M 61.40 81.84 L 86.95 67.08 L 145.55 100.92 L 120 115.67 Z" fill="#22B8FA"></path><path d="M 57.65 88.33 L 83.20 103.08 L 83.20 170.75 L 66.31 161 Q 57.65 156 57.65 146 Z" fill="#6264F5"></path><path d="M 90.70 107.41 L 116.25 122.16 L 116.25 189.83 L 90.70 175.08 Z" fill="#22B8FA"></path><path d="M 123.75 122.16 L 182.35 88.33 L 182.35 117.84 L 123.75 151.67 Z" fill="#7AD8FD"></path><path d="M 123.75 160.33 L 182.35 126.50 L 182.35 146 Q 182.35 156 173.69 161 L 123.75 189.83 Z" fill="#1D58E8"></path></svg></div> <div><h1 class="svelte-1n46o8q"> </h1> <p class="subtitle svelte-1n46o8q"> </p></div></div> <nav class="mode-tabs svelte-1n46o8q" aria-label="Mode"><button data-testid="tab-build"> </button> <button data-testid="tab-supplement"> </button> <button data-testid="tab-modpack"> </button> <button data-testid="tab-verify"> </button></nav> <div class="topbar-right svelte-1n46o8q"><!> <!> <div class="lang-toggle svelte-1n46o8q"><button>ES</button> <button>EN</button></div></div></header> <!> <!> <!> <!> <!> <!></div>`,1);function yl(e,t){Ke(t,!0);let n=Io(),r=Lo(),i=L(!1),a=L(null),o=L(!0),s=L(!1),c=L(!1),l=!1,u=L(`es`),d=A(()=>Mo[G(u)]),f=L(`build`),p=L(1),m=L(``),h=L(``),g=L(``),_=L(``),v=L(`GVM_MODPACK`),y=L(`dvd5`),b=L(!1),x=L(!1),S=L(null);async function ee(){R(x,!0),R(w,null),R(S,null);try{let{executeModpack:e}=await us(async()=>{let{executeModpack:e}=await Promise.resolve().then(()=>$a);return{executeModpack:e}},void 0);R(S,await e({recipe_path:G(m).trim(),output_dir:G(_).trim(),label:G(v).trim()||`GVM_MODPACK`,media:G(y),mod_sources:G(h).split(`
`).map(e=>e.trim()).filter(Boolean),base_media_dir:G(g).trim()||null,generate_iso:G(b),tools_dir:null}),!0)}catch(e){R(w,String(e),!0)}finally{R(x,!1)}}let te=L(``),ne=L(``),re=L(``),ie=L(``),ae=L(`patch-1-1`),oe=L(`official_patch`),se=L(`1.0`),ce=L(`1.1`),le=L(`GVM_PATCH`),ue=L(`cd`),de=L(!1),fe=L(!1),pe=L(null);async function me(){R(fe,!0),R(w,null),R(pe,null);try{let{executeSupplement:e}=await us(async()=>{let{executeSupplement:e}=await Promise.resolve().then(()=>$a);return{executeSupplement:e}},void 0);R(pe,await e({source_dir:G(ne),output_dir:G(re),base_index_path:G(te).trim()||null,target_entry_id:null,suffix:G(ae).trim()||`patch`,title:G(ie).trim()||`Supplement`,subtype:G(oe),from_versions:G(se).split(`,`).map(e=>e.trim()).filter(Boolean),to_version:G(ce).trim()||`1.1`,label:G(le).trim()||`GVM_PATCH`,media:G(ue),generate_iso:G(de),tools_dir:null}),!0)}catch(e){R(w,String(e),!0)}finally{R(fe,!1)}}let C=L(null),he=L(!1),ge=L(``),_e=L(!1),ve=L(null),w=L(null),T=L(null),E=L(``),D=L(!1),O=L(null),ye=L(!1),xe=L($t({})),Se=A(()=>G(E).trim()?G(xe)[G(E).trim()]??null:null),Ce=A(()=>G(Se)?.progress??null),we=A(()=>G(Se)?.result??null),Te=A(()=>G(Se)?.error??null),Ee=L(``),De=L(``),Oe=L(``),ke=L(`pc-windows`),Ae=L(`pc_installer`),je=L(``),Me=L(``),Ne=L(``),Pe=L(!1),Fe=L($t([])),Ie=L(1),Le=L(null),Re=L(!1),ze=L($t([])),Be=L(``),Ve=L($t({})),He=L($t({})),Ue=L(null),We=L(null),Ge=L(``),Je=L(null),Ye=L(null),Xe=L(!1),Ze=L(null),Qe=L(null);function $e(e){let t=e.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{6,})/);return t?t[1]:null}function et(e){let t=$e(e);return t?`https://img.youtube.com/vi/${t}/hqdefault.jpg`:null}function tt(e){let t=G(He)[e];t?Ao(t).catch(e=>{R(Ue,String(e),!0)}):ko(e).catch(e=>{R(Ue,String(e),!0)})}let j=L($t({icon_path:null,box_art_path:null,logo_path:null,background_path:null,galaxy_background_path:null,bgm_path:null,screenshots:[],trailers:[]})),nt=L(0),rt=L(null);function it(e){let t=Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t>=0?e.slice(t+1):e}function at(e,t){let n=to(e,G(nt));e&&n&&R(rt,{kind:`image`,url:n,title:t,path:e},!0)}function ot(){R(rt,null)}function st(e,t){let n=G(j)[e][t];if(R(j,{...G(j),[e]:G(j)[e].filter((e,n)=>n!==t)},!0),e===`trailers`&&n){let e={};for(let[t,r]of Object.entries(G(He)))r!==n&&(e[t]=r);R(He,e,!0)}}let ct=L(``),M=L(``),lt=L(``),ut=L(``),dt=L(``),ft=L(``),pt=L(``),N=L(``),mt=L(``),ht=L($t([])),gt=L($t([])),_t=L(null),vt=L(`bd50`),yt=L($t([])),bt=1,xt=L(null),St=L(null),Ct=A(()=>G(yt).map(e=>e.preset).join(`,`)),wt=L(!1),Tt=L(!1),Et=L(!1),Dt=L(5),Ot=L(`compact`),kt=L(!1),P=L(null),F=L(null),At=L(null),I=L($t([])),jt=1,Mt=L(null),Nt=L(`GVM_COMPILATION`),Pt=L(``),Ft=L(!0),It=L(!1),Lt=L(null),Rt=L($t([])),zt=L(null),Bt=L(null),Vt=L(!0),Ht=L(null),Ut=L(``),Wt=L(!0),Gt=L(!1),Kt=L(null),qt=L($t([])),Jt=L($t([])),Yt=L(!0),Xt=L(null),Zt=L(null),Qt=[{id:`bd50`,name:`Blu-ray DL`,cap:`50 GB`,optical:!0},{id:`bd_re_50`,name:`BD-RE DL`,cap:`50 GB · Spare-Area`,optical:!0},{id:`bd25`,name:`Blu-ray SL`,cap:`25 GB`,optical:!0},{id:`bd_re_25`,name:`BD-RE SL`,cap:`25 GB · Spare-Area`,optical:!0},{id:`bd100`,name:`Blu-ray XL`,cap:`100 GB`,optical:!0},{id:`dvd9`,name:`DVD-9 DL`,cap:`8.5 GB`,optical:!0},{id:`dvd5`,name:`DVD-5 SL`,cap:`4.7 GB`,optical:!0},{id:`cd`,name:`CD-R`,cap:`700 MB`,optical:!0},{id:`usb_ssd`,name:`USB / SSD`,cap:`Sin límite`,optical:!1}],en=Qt.filter(e=>e.optical);function tn(e){R(yt,[...G(yt),{id:bt++,preset:e}],!0)}function rn(e){R(yt,G(yt).filter((t,n)=>n!==e),!0)}function an(e,t){if(e===t||e<0||t<0)return;let n=[...G(yt)],[r]=n.splice(e,1);r&&(n.splice(t,0,r),R(yt,n,!0))}function on(e){return Qt.find(t=>t.id===e)??{id:e,name:e.toUpperCase(),cap:``,optical:!0}}let sn=[`pc-windows`,`pc-linux`,`ps1`,`ps2`,`ps3`,`psp`,`gc`,`wii`,`xbox360`,`switch`],cn=[`pc_installer`,`pc_portable`,`console_image`,`console_extracted`,`recomp_bundle`],ln=A(()=>G(vt)!==`usb_ssd`),un=A(()=>Object.keys(G(Ve)).length>0||G(Je)!==null||G(Le)!==null),dn=A(()=>G(ze).length>0&&G(j).trailers.length===0),pn=A(()=>!G(j).bgm_path),mn=A(()=>G(dn)&&G(pn)?G(d).missingMediaTitle:G(dn)?G(d).missingTrailersTitle:G(d).missingBgmTitle),hn=A(()=>G(dn)&&G(pn)?G(d).missingMediaBody:G(dn)?G(d).missingTrailersBody:G(d).missingBgmBody),gn=A(()=>Math.max(1,Math.ceil(G(Fe).length/5))),_n=A(()=>G(Fe).slice((G(Ie)-1)*5,G(Ie)*5)),vn=A(()=>!!G(O)?.payload_files.some(e=>e.rel_path.toLowerCase().endsWith(`.exe`))),yn=A(()=>G(pt).split(`,`).map(e=>e.trim()).filter(Boolean)),bn=A(()=>to(G(j).background_path,G(nt))),xn=A(()=>to(G(j).icon_path,G(nt))),Sn=A(()=>to(G(j).logo_path,G(nt))),Cn=A(()=>G(Be).trim()),wn=A(()=>G(Cn)?G(Ve)[G(Cn)]:void 0),Tn=A(()=>G(wn)!==void 0),En=A(()=>G(Cn)?!!G(He)[G(Cn)]:!1);function H(e){if(!e||e<=0)return`0 B`;let t=[`B`,`KB`,`MB`,`GB`,`TB`],n=Math.min(Math.floor(Math.log(e)/Math.log(1024)),t.length-1);return`${(e/1024**n).toFixed(n>=2?2:0)} ${t[n]}`}function Dn(e){let t=e.trim();if(!t)return[];let n=t.split(/\n{2,}/).map(e=>e.trim()).filter(Boolean);return n.length>1?n:[t]}function On(){let e={},t=G(ct).trim();t&&(e.summary={en:t,es:t});let n=G(M).trim()||t;if(n){let t=Dn(n);t.length>0&&(e.description={en:t,es:t})}G(lt).trim()&&(e.developers=[G(lt).trim()]),G(ut).trim()&&(e.publishers=[G(ut).trim()]);let r=Number.parseInt(G(dt),10),i=!Number.isNaN(r)&&r>=1970&&r<=2100,a=G(ft).trim();a&&(!i||a.startsWith(String(r)))?e.release_date=a:i&&(e.release_date=String(r)),G(yn).length>0&&(e.genres=G(yn)),G(N).trim()&&(e.age_ratings=[{system:`pegi`,rating:G(N).trim()}]);let o={};G(mt).trim()&&(o.steam=G(mt).trim());let s=Object.keys(e).length>0,c=Object.keys(o).length>0,l=G(ht).length>0,u=G(gt).length>0,d=!!(G(_t)&&G(_t).features.length>0);return!s&&!c&&!l&&!u&&!d?null:{...c?{external_ids:o}:{},...s?{details:e}:{},...l?{capabilities:G(ht)}:{},...u?{languages:G(gt)}:{},...d&&G(_t)?{accessibility:G(_t)}:{}}}function kn(e){let t={},n=e.synopsis.trim();n&&(t.summary={en:n,es:n});let r=(e.descriptionFull??``).trim()||n;if(r){let e=Dn(r);e.length>0&&(t.description={en:e,es:e})}e.developer.trim()&&(t.developers=[e.developer.trim()]),e.publisher.trim()&&(t.publishers=[e.publisher.trim()]);let i=Number.parseInt(e.releaseYear,10),a=!Number.isNaN(i)&&i>=1970&&i<=2100,o=(e.releaseDate??``).trim();o&&(!a||o.startsWith(String(i)))?t.release_date=o:a&&(t.release_date=String(i));let s=e.genresText.split(`,`).map(e=>e.trim()).filter(Boolean);s.length>0&&(t.genres=s),e.pegiRating.trim()&&(t.age_ratings=[{system:`pegi`,rating:e.pegiRating.trim()}]);let c={};e.steamExternalId.trim()&&(c.steam=e.steamExternalId.trim());let l=Object.keys(t).length>0,u=Object.keys(c).length>0,d=(e.capabilities?.length??0)>0,f=(e.languages?.length??0)>0,p=!!e.accessibility?.features.length,m=l||u||d||f||p?{...u?{external_ids:c}:{},...l?{details:t}:{},...d?{capabilities:e.capabilities}:{},...f?{languages:e.languages}:{},...p&&e.accessibility?{accessibility:e.accessibility}:{}}:null;return{source:e.sourcePath.trim(),out:G(Pt).trim(),title:e.title.trim()||`Untitled Game`,slug:e.slug.trim()||`untitled_game`,platform:e.platform,kind:e.kind,label:(e.label.trim()||`GVM_VOL`).toUpperCase(),entry_id:e.entryId.trim()||null,version:e.version.trim()||null,media:G(vt),discs:null,tail_fit:!1,volumes_layout:!1,generate_iso:!1,verify_after_build:!1,min_par2:5,par2_policy:G(Ot),usb_par2_percent:!G(ln)&&G(Et)?Number(G(Dt)):null,installed_bytes_estimate:null,tools_dir:null,media_overrides:e.mediaOverrides,metadata:m}}function An(e){return{id:e,sourcePath:G(E).trim(),inspection:G(O),title:G(Ee).trim()||`Untitled Game`,slug:G(De).trim()||`untitled_game`,label:(G(Oe).trim()||`GVM_VOL`).toUpperCase(),platform:G(ke),kind:G(Ae),version:G(je),entryId:G(Me),mediaOverrides:{icon_path:G(j).icon_path,box_art_path:G(j).box_art_path,logo_path:G(j).logo_path,background_path:G(j).background_path,galaxy_background_path:G(j).galaxy_background_path,bgm_path:G(j).bgm_path,screenshots:[...G(j).screenshots],trailers:[...G(j).trailers]},synopsis:G(ct),descriptionFull:G(M),developer:G(lt),publisher:G(ut),releaseYear:G(dt),releaseDate:G(ft),genresText:G(pt),pegiRating:G(N),steamExternalId:G(mt),capabilities:[...G(ht)],languages:[...G(gt)],accessibility:G(_t),totalBytes:G(O)?.total_payload_bytes??0,included:!0}}function jn(){R(E,``),R(O,null),R(Ee,``),R(De,``),R(Oe,``),R(ke,`pc-windows`),R(Ae,`pc_installer`),R(je,``),R(Me,``),R(Ne,``),R(Fe,[],!0),R(Re,!1),R(ze,[],!0),R(Be,``),R(He,{},!0),R(Ue,null),R(We,null),R(Ge,``),R(Ye,null),R(j,{icon_path:null,box_art_path:null,logo_path:null,background_path:null,galaxy_background_path:null,bgm_path:null,screenshots:[],trailers:[]},!0),R(ct,``),R(M,``),R(lt,``),R(ut,``),R(dt,``),R(ft,``),R(pt,``),R(N,``),R(mt,``),R(ht,[],!0),R(gt,[],!0),R(_t,null),R(Mt,null),R(nt,G(nt)+1)}function Mn(e=!0){if(G(E).trim()){if(G(Mt)!==null){let e=G(I).find(e=>e.id===G(Mt)),t={...An(G(Mt)),included:e?.included??!0};R(I,G(I).map(e=>e.id===G(Mt)?t:e),!0)}else{let e=An(jt++);R(I,[...G(I),e],!0)}jn(),e&&(R(p,1),R(T,G(u)===`es`?`Juego añadido al lote del disco (${G(I).length} en cola). Selecciona el siguiente juego o pulsa Siguiente.`:`Game added to disc batch (${G(I).length} queued). Pick the next game or continue to Step 3.`,!0))}}function Nn(e){R(I,G(I).map(t=>t.id===e?{...t,included:!t.included}:t),!0)}function Pn(){G(I).length>0&&G(E).trim()&&Mn(!1),R(p,3)}function Fn(e){let t=G(I).find(t=>t.id===e);if(t){if(G(E).trim()&&G(Mt)===null)R(I,[...G(I),An(jt++)],!0);else if(G(E).trim()&&G(Mt)!==null&&G(Mt)!==e){let e=An(G(Mt));R(I,G(I).map(t=>t.id===G(Mt)?e:t),!0)}R(Mt,t.id,!0),R(Fe,[],!0),R(Re,!1),R(Ue,null),R(We,null),R(Ye,null),R(E,t.sourcePath,!0),R(O,t.inspection,!0),R(Ee,t.title,!0),R(De,t.slug,!0),R(Oe,t.label,!0),R(ke,t.platform,!0),R(Ae,t.kind,!0),R(je,t.version,!0),R(Me,t.entryId,!0),R(Ne,t.title,!0),R(j,{icon_path:t.mediaOverrides.icon_path,box_art_path:t.mediaOverrides.box_art_path??null,logo_path:t.mediaOverrides.logo_path,background_path:t.mediaOverrides.background_path,galaxy_background_path:t.mediaOverrides.galaxy_background_path??null,bgm_path:t.mediaOverrides.bgm_path,screenshots:[...t.mediaOverrides.screenshots],trailers:[...t.mediaOverrides.trailers]},!0),R(ct,t.synopsis,!0),R(M,t.descriptionFull??``,!0),R(lt,t.developer,!0),R(ut,t.publisher,!0),R(dt,t.releaseYear,!0),R(ft,t.releaseDate??``,!0),R(pt,t.genresText,!0),R(N,t.pegiRating,!0),R(mt,t.steamExternalId,!0),R(ht,[...t.capabilities??[]],!0),R(gt,[...t.languages??[]],!0),R(_t,t.accessibility??null,!0),R(nt,G(nt)+1),R(p,1)}}function In(e){R(I,G(I).filter(t=>t.id!==e),!0),G(Mt)===e&&jn()}let Ln=A(()=>{let e=[];for(let t of G(I))t.included&&(G(Mt)===t.id&&G(E).trim()?e.push(Vn()):e.push(kn(t)));return G(Mt)===null&&G(E).trim()&&e.push(Vn()),e}),Rn=A(()=>G(Ln).length>1),zn=A(()=>{let e=0;for(let t of G(I))t.included&&(G(Mt)===t.id?e+=G(O)?.total_payload_bytes??0:e+=t.totalBytes);return G(Mt)===null&&G(E).trim()&&(e+=G(O)?.total_payload_bytes??0),e});function Bn(){return{batch_label:(G(Nt).trim()||`GVM_COMPILATION`).toUpperCase(),out:G(Pt).trim(),media:G(vt),generate_iso:G(Tt),verify_after_build:G(Ft),min_par2:5,par2_policy:G(Ot),usb_par2_percent:!G(ln)&&G(Et)?Number(G(Dt)):null,tools_dir:null,games:G(Ln)}}function Vn(){return{source:G(E).trim(),out:G(Pt).trim(),title:G(Ee).trim()||`Untitled Game`,slug:G(De).trim()||`untitled_game`,platform:G(ke),kind:G(Ae),label:(G(Oe).trim()||`GVM_VOL`).toUpperCase(),entry_id:G(Me).trim()||null,version:G(je).trim()||null,media:G(vt),discs:G(Ct).trim()||null,tail_fit:G(wt),volumes_layout:!1,generate_iso:G(Tt),verify_after_build:G(Ft),min_par2:5,par2_policy:G(Ot),usb_par2_percent:!G(ln)&&G(Et)?Number(G(Dt)):null,installed_bytes_estimate:null,tools_dir:null,media_overrides:G(j),metadata:On()}}async function Hn(e){if(e.trim()){R(w,null),R(D,!0);try{let t=await so(e.trim());if(R(O,t,!0),R(E,t.source_path,!0),R(Ee,t.suggested_title,!0),R(De,t.suggested_slug,!0),R(Oe,t.suggested_label,!0),R(ke,t.suggested_platform,!0),R(Ae,t.suggested_kind,!0),R(je,t.detected_version??``,!0),R(Me,t.detected_entry_id??``,!0),R(Ne,t.suggested_title,!0),R(j,{icon_path:t.detected_media.icon_path,box_art_path:t.detected_media.box_art_path??null,logo_path:t.detected_media.logo_path,background_path:t.detected_media.background_path,galaxy_background_path:t.detected_media.galaxy_background_path??null,bgm_path:t.detected_media.bgm_path,screenshots:[...t.detected_media.screenshots],trailers:[...t.detected_media.trailers]},!0),!G(Pt)){let t=Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));t>0&&R(Pt,e.slice(0,t),!0)}}catch(e){R(w,String(e),!0)}finally{R(D,!1)}}}async function Un(){let e=await no(G(d).sourceFolder);e&&await Hn(e)}async function Wn(){let e=await no(G(d).outputFolder);e&&R(Pt,e,!0)}async function Gn(){let e=G(Ne).trim()||G(Ee).trim();if(e){R(w,null),R(Pe,!0),R(Re,!0),R(Ie,1);try{R(Fe,await _o(e),!0)}catch(e){R(w,String(e),!0)}finally{R(Pe,!1)}}}async function Kn(e){R(w,null),R(T,null),R(Le,`${e.provider}:${e.provider_id}`);try{let t=await vo(e.provider,e.provider_id);t.title&&R(Ee,t.title,!0),t.synopsis&&R(ct,t.synopsis,!0),t.description_full&&R(M,t.description_full,!0),t.developer&&R(lt,t.developer,!0),t.publisher&&R(ut,t.publisher,!0),t.release_year&&R(dt,String(t.release_year),!0),t.release_date&&R(ft,t.release_date,!0),t.pegi_rating&&R(N,t.pegi_rating,!0),t.genres.length>0&&R(pt,t.genres.join(`, `),!0),t.capabilities&&t.capabilities.length>0&&R(ht,t.capabilities,!0),t.languages&&t.languages.length>0&&R(gt,t.languages,!0),t.steam_id&&R(mt,t.steam_id,!0),t.entry_id_suggestion&&!G(Me).trim()&&R(Me,t.entry_id_suggestion,!0),R(ze,t.trailer_urls??[],!0),R(Ue,null),R(We,null),G(ze).length>0&&!G(Be).trim()&&R(Be,G(ze)[0],!0);let n=await So({slug:G(De)||`game`,project_dir:G(C)?.project_dir??null,icon_url:t.icon_url,box_art_url:t.box_art_url??null,logo_url:t.logo_url,background_url:t.background_url,galaxy_background_url:t.galaxy_background_url??null,screenshot_urls:t.screenshot_urls});R(j,{...G(j),icon_path:n.icon_path??G(j).icon_path,box_art_path:n.box_art_path??G(j).box_art_path,logo_path:n.logo_path??G(j).logo_path,background_path:n.background_path??G(j).background_path,galaxy_background_path:n.galaxy_background_path??G(j).galaxy_background_path,screenshots:n.screenshots.length>0?n.screenshots:G(j).screenshots},!0),R(nt,G(nt)+1),R(T,G(u)===`es`?`Ficha y arte descargados localmente desde ${e.provider.toUpperCase()}.`:`Details and artwork downloaded locally from ${e.provider.toUpperCase()}.`,!0)}catch(e){R(w,String(e),!0)}finally{R(Le,null)}}async function qn(e){let t=await ro(e,e===`bgm_path`?[`ogg`,`mp3`,`wav`,`flac`]:[`png`,`jpg`,`jpeg`,`webp`]);if(t){let n=t;if(G(C))try{n=await Oo(G(C).project_dir,G(De)||`game`,e,t)}catch(e){R(w,String(e),!0);return}R(j,{...G(j),[e]:n},!0),R(nt,G(nt)+1)}}async function Jn(e){let t=await io(e,e===`screenshots`?[`png`,`jpg`,`jpeg`,`webp`]:[`mp4`,`webm`,`mkv`]);if(t.length>0){let n=[];for(let r of t)if(G(C))try{n.push(await Oo(G(C).project_dir,G(De)||`game`,e,r))}catch(e){R(w,String(e),!0)}else n.push(r);n.length>0&&R(j,{...G(j),[e]:[...G(j)[e],...n]},!0)}}function Yn(){G(p)===1&&!G(E).trim()&&G(I).length>0?Pn():G(p)===2&&G(un)||(G(p)!==3||!G(kt)&&!G(At)&&(G(P)||G(F)))&&(G(p)===2&&G(E).trim()&&(G(dn)||G(pn))?R(Xe,!0):G(p)===2?Pn():R(p,G(p)+1))}function Zn(){R(Xe,!1),G(Ze)?.scrollIntoView({behavior:`smooth`,block:`center`});for(let e of G(ze))nr(e)}function Qn(){R(Xe,!1),(G(pn)&&!G(dn)?G(Qe):G(Ze))?.scrollIntoView({behavior:`smooth`,block:`center`})}function $n(){R(Xe,!1),Pn()}function er(){let e=G(Ee).trim()||G(Ne).trim();e&&ko(`https://www.youtube.com/results?search_query=${encodeURIComponent(`"${e}" videogame original soundtrack main title`)}`).catch(e=>{R(Ye,String(e),!0)})}async function tr(){let e=G(Ge).trim();if(e&&G(Je)===null){R(Ye,null),R(Je,2);try{let t=await bo(e,G(De)||`game`,e=>{R(Je,e.percent,!0)},G(C)?.project_dir??null);R(j,{...G(j),bgm_path:t.path},!0),R(nt,G(nt)+1),R(T,G(u)===`es`?`Música de fondo extraída en local: ${it(t.path)}`:`Background music extracted locally: ${it(t.path)}`,!0)}catch(e){R(Ye,String(e),!0)}finally{R(Je,null)}}}async function nr(e){let t=(e??G(Be)).trim();if(!(!t||t in G(Ve))){R(Ue,null),R(We,null),R(Ve,{...G(Ve),[t]:2},!0);try{let e=await yo(t,G(De)||`game`,G(C)?.project_dir??null),n={...G(He),[t]:e.path};R(He,n,!0);let r=[];for(let e of G(ze)){let t=n[e];t&&!r.includes(t)&&r.push(t)}let i=G(j).trailers.filter(t=>!r.includes(t)&&t!==e.path),a=G(ze).includes(t)?[...r,...i]:[...r,...i,e.path];R(j,{...G(j),trailers:a},!0),R(We,G(u)===`es`?`Tráiler guardado en local: ${it(e.path)}`:`Trailer saved locally: ${it(e.path)}`,!0)}catch(e){R(Ue,String(e),!0)}finally{let e={...G(Ve)};delete e[t],R(Ve,e,!0)}}}async function rr(){let e=await ro(G(d).importJson,[`json`]);if(e)try{let t=await Co(e);if(t.details?.summary?R(ct,t.details.summary.es||t.details.summary.en||``,!0):t.details?.synopsis&&R(ct,t.details.synopsis.es||t.details.synopsis.en||``,!0),t.details?.description){let e=t.details.description.es||t.details.description.en||[];R(M,e.join(`

`),!0)}t.details?.developers?.length?R(lt,t.details.developers.join(`, `),!0):t.details?.developer&&R(lt,t.details.developer,!0),t.details?.publishers?.length?R(ut,t.details.publishers.join(`, `),!0):t.details?.publisher&&R(ut,t.details.publisher,!0),t.details?.release_date?(R(ft,t.details.release_date,!0),R(dt,t.details.release_date.slice(0,4),!0)):t.details?.release_year&&R(dt,String(t.details.release_year),!0),t.details?.genres&&R(pt,t.details.genres.join(`, `),!0),t.capabilities&&R(ht,t.capabilities,!0),t.languages&&R(gt,t.languages,!0),t.accessibility&&R(_t,t.accessibility,!0),t.external_ids?.steam&&R(mt,t.external_ids.steam,!0),R(T,`metadata.json cargado desde ${e}`)}catch(e){R(w,String(e),!0)}}async function ir(){let e=On();if(!e)return;let t=await ao(`${G(De)||`game`}_metadata.json`);if(t)try{await wo(t,e),R(T,`metadata.json guardado en ${t}`)}catch(e){R(w,String(e),!0)}}function ar(e){if(e.includes(`Par2BelowMinimumFloor`)){let t=e.match(/file '([^']+)' \((\d+) bytes\)/);if(t){let e=it(t[1]),n=Number.parseInt(t[2],10),r=Number.isFinite(n)?` (${H(n)})`:``;return G(u)===`es`?`El archivo «${e}»${r} ${G(d).simFileTooLarge}`:`File "${e}"${r} ${G(d).simFileTooLarge}`}return G(d).simPayloadTooLarge}return e.replace(/^\[[A-Za-z0-9_]+\]\s*/,``)}async function or(){let e=G(Ln);if(e.length===0)R(P,null),R(F,null),R(At,G(I).length>0?G(d).batchNoneIncludedError:null,!0);else{R(kt,!0),R(At,null);try{e.length>1?(R(P,null),R(F,await fo(Bn()),!0)):(R(F,null),R(P,await uo(e[0]),!0))}catch(t){R(P,null),R(F,null);let n=String(t);R(At,e.length>1&&n.includes(`Par2BelowMinimumFloor`)?G(d).batchTooLargeError:ar(n),!0)}finally{R(kt,!1)}}}async function sr(){R(w,null),R(zt,null),R(Bt,null),R(Rt,[],!0),R(It,!0),R(Lt,{phase:`starting`,percent:5,message:G(d).building},!0);let e=e=>{R(Lt,e,!0);let t=`[${e.percent}%] ${e.message}`,n=e.message.split(` (`)[0],r=G(Rt)[G(Rt).length-1];r&&r.includes(n)?R(Rt,[...G(Rt).slice(0,-1),t],!0):R(Rt,[...G(Rt),t],!0)};try{G(Ln).length>1?R(Bt,await po(Bn(),e),!0):G(Ln).length===1&&R(zt,await mo(G(Ln)[0],e),!0)}catch(e){R(w,String(e),!0)}finally{R(It,!1)}}async function cr(){let e=G(E).trim();if(e&&!G(ye)){R(ye,!0),R(xe,{...G(xe),[e]:{progress:{phase:`testing_installer`,percent:2,message:G(d).testingInstaller},result:null,error:null}},!0);try{let t=await go(e,t=>{let n=G(xe)[e]??{progress:null,result:null,error:null};R(xe,{...G(xe),[e]:{...n,progress:t}},!0)}),n=G(xe)[e]??{progress:null,result:null,error:null};R(xe,{...G(xe),[e]:{...n,result:t}},!0)}catch(t){let n=G(xe)[e]??{progress:null,result:null,error:null};R(xe,{...G(xe),[e]:{...n,error:String(t)}},!0)}finally{R(ye,!1)}}}function lr(e){switch(e){case`artbook`:return G(d).extraKindArtbook;case`soundtrack`:return G(d).extraKindSoundtrack;case`manual`:return G(d).extraKindManual;case`document`:return G(d).extraKindDocument;case`wallpaper`:return G(d).extraKindWallpaper;case`video`:return G(d).extraKindVideo;default:return G(d).extraKindOther}}let ur=A(()=>(G(O)?.payload_files??[]).filter(e=>e.category===`dlc`||e.category===`update`));function dr(e){return e.replace(/^setup_/i,``).replace(/-\d+\.bin$/i,``).replace(/\.(exe|bin)$/i,``).replace(/_\(\d+\)$/,``).replace(/_+\d+(?:\.\d+)+.*$/,``).replace(/[_-]+/g,` `).trim()}function fr(e){let t=0,n=0,r=0,i=0,a=new Set,o=0,s=new Set;for(let c of e){let e=c.toLowerCase();if(e.includes(`/installers/`)||e.startsWith(`installers/`)||e.startsWith(`images/`))t+=1;else if(e.includes(`/dlcs/`)||e.startsWith(`dlcs/`)){o+=1;let e=dr(it(c));e&&a.add(e)}else if(e.includes(`/updates/`)||e.startsWith(`updates/`)||e.includes(`/patches/`))n+=1;else if(e.includes(`/mods/`)||e.startsWith(`mods/`))r+=1;else if(e.startsWith(`extras/`)){let t=e.split(`/`);t[1]===`artbooks`?s.add(`Extra: ${G(d).extraKindArtbook}`):t[1]===`soundtrack`?s.add(t[2]?`Extra: ${G(d).extraKindSoundtrack} (${t[2].toUpperCase()})`:`Extra: ${G(d).extraKindSoundtrack}`):t[1]===`manuals`?s.add(`Extra: ${G(d).extraKindManual}`):t[1]===`documents`?s.add(`Extra: ${G(d).extraKindDocument}`):t[1]===`wallpapers`?s.add(`Extra: ${G(d).extraKindWallpaper}`):t[1]===`videos`?s.add(`Extra: ${G(d).extraKindVideo}`):s.add(`Extra: ${G(d).extraKindOther}`)}else(e.startsWith(`media/screenshots/`)||e.startsWith(`media/trailers/`))&&(i+=1)}let c=[];if(t>0&&c.push({kind:`installer`,label:`${G(d).catInstaller} (${t})`}),o>0){if(a.size>0&&a.size<=3)for(let e of a)c.push({kind:`dlc`,label:`${G(d).catDlc}: ${e}`});else c.push({kind:`dlc`,label:`${G(d).catDlc} (${o})`})}n>0&&c.push({kind:`update`,label:`${G(d).catUpdate} (${n})`}),r>0&&c.push({kind:`mod`,label:`${G(d).catMod} (${r})`});for(let e of s)c.push({kind:`extra`,label:e});return i>0&&c.push({kind:`gallery`,label:`${G(d).catGallery} (${i})`}),c}async function pr(){if(G(Ut).trim()){R(w,null),R(Zt,null),R(qt,[],!0),R(Jt,[],!0),R(Kt,{phase:`verifying`,percent:0,message:G(d).verifying},!0),R(Gt,!0);try{R(Zt,await ho(G(Ut).trim(),G(Wt),e=>{let t=Math.max(G(Kt)?.percent??0,e.overall_percent);R(Kt,{phase:`verifying`,percent:t,message:e.message},!0);let n=`[${t}%] ${e.message}`,r=e.message.lastIndexOf(` (`),i=e.message.startsWith(`SHA256 [`)&&r>0?e.message.slice(0,r):null,a=G(Jt)[G(Jt).length-1];i&&a&&a.includes(i)?R(Jt,[...G(Jt).slice(0,-1),n],!0):R(Jt,[...G(Jt),n],!0);let o=G(qt).findIndex(t=>t.index===e.volume_index);if(o>=0){let t=G(qt)[o],n={index:e.volume_index,label:e.volume_label,percent:Math.max(t.percent,e.volume_percent),message:e.message,par2_scope:e.par2_scope??t.par2_scope??null,par2_policy:e.par2_policy??t.par2_policy??null,par2_slice_count:e.par2_slice_count??t.par2_slice_count??null,disc_number:e.disc_number??t.disc_number??null,disc_total:e.disc_total??t.disc_total??null,is_partial_set:!!(t.is_partial_set||e.is_partial_set)};R(qt,G(qt).map((e,t)=>t===o?n:e),!0)}else R(qt,[...G(qt),{index:e.volume_index,label:e.volume_label,percent:e.volume_percent,message:e.message,par2_scope:e.par2_scope??null,par2_policy:e.par2_policy??null,par2_slice_count:e.par2_slice_count??null,disc_number:e.disc_number??null,disc_total:e.disc_total??null,is_partial_set:!!e.is_partial_set}].sort((e,t)=>e.index-t.index),!0)}),!0)}catch(e){R(w,String(e),!0)}finally{R(Gt,!1)}}}let mr=A(()=>G(qt).some(e=>!!e.is_partial_set));Xn(()=>{G(Vt)&&G(Ht)&&G(Rt).length>0&&(G(Ht).scrollTop=G(Ht).scrollHeight)}),Xn(()=>{G(Yt)&&G(Xt)&&G(Jt).length>0&&(G(Xt).scrollTop=G(Xt).scrollHeight)}),Xn(()=>{if(G(p)===3&&(G(Ln).length>0||G(I).length>0)){if(G(vt),G(Ct),G(wt),G(Ot),G(Et),G(Dt),G(Nt),G(Ln),l){l=!1;return}or()}});function hr(){return{schema_version:1,step:G(p),activeDraft:{sourcePath:G(E),inspection:G(O),title:G(Ee),slug:G(De),label:G(Oe),platform:G(ke),kind:G(Ae),version:G(je),entryId:G(Me),onlineQuery:G(Ne),onlineTrailerUrls:G(ze),downloadedTrailerMap:G(He),mediaOverrides:G(j),synopsis:G(ct),descriptionFull:G(M),developer:G(lt),publisher:G(ut),releaseYear:G(dt),releaseDate:G(ft),genresText:G(pt),pegiRating:G(N),steamExternalId:G(mt),capabilities:G(ht),languages:G(gt),accessibility:G(_t)},queuedGames:G(I),editingQueueId:G(Mt),batchLabel:G(Nt),mediaPreset:G(vt),customDiscTags:G(yt),tailFit:G(wt),generateIso:G(Tt),par2_policy:G(Ot),usbPar2Enabled:G(Et),usbPar2Percent:G(Dt),outPath:G(Pt),verifyAfterBuild:G(Ft)}}let gr=A(()=>G(C)!==null&&JSON.stringify(hr())!==G(ge));function vr(){jn(),R(xe,{},!0),R(I,[],!0),jt=1,R(Mt,null),R(Nt,`GVM_COMPILATION`),R(vt,`bd50`),R(yt,[],!0),bt=1,R(wt,!1),R(Tt,!1),R(Ot,`compact`),R(Et,!1),R(Dt,5),R(P,null),R(F,null),R(At,null),R(Pt,``),R(Ft,!0),R(Lt,null),R(Rt,[],!0),R(zt,null),R(Bt,null),R(p,1),R(w,null),R(T,null)}function yr(e){let t=Number(e.step);R(p,t>=1&&t<=4?t:1,!0);let n=e.activeDraft??{};R(E,typeof n.sourcePath==`string`?n.sourcePath:``,!0),R(O,n.inspection??null,!0),R(Ee,typeof n.title==`string`?n.title:``,!0),R(De,typeof n.slug==`string`?n.slug:``,!0),R(Oe,typeof n.label==`string`?n.label:``,!0),R(ke,typeof n.platform==`string`?n.platform:`pc-windows`,!0),R(Ae,typeof n.kind==`string`?n.kind:`pc_installer`,!0),R(je,typeof n.version==`string`?n.version:``,!0),R(Me,typeof n.entryId==`string`?n.entryId:``,!0),R(Ne,typeof n.onlineQuery==`string`?n.onlineQuery:G(Ee),!0),R(ze,Array.isArray(n.onlineTrailerUrls)?n.onlineTrailerUrls:[],!0),R(He,n.downloadedTrailerMap&&typeof n.downloadedTrailerMap==`object`?n.downloadedTrailerMap:{},!0);let r=n.mediaOverrides??{};R(j,{icon_path:r.icon_path??null,box_art_path:r.box_art_path??null,logo_path:r.logo_path??null,background_path:r.background_path??null,galaxy_background_path:r.galaxy_background_path??null,bgm_path:r.bgm_path??null,screenshots:Array.isArray(r.screenshots)?[...r.screenshots]:[],trailers:Array.isArray(r.trailers)?[...r.trailers]:[]},!0),R(ct,typeof n.synopsis==`string`?n.synopsis:``,!0),R(M,typeof n.descriptionFull==`string`?n.descriptionFull:``,!0),R(lt,typeof n.developer==`string`?n.developer:``,!0),R(ut,typeof n.publisher==`string`?n.publisher:``,!0),R(dt,typeof n.releaseYear==`string`?n.releaseYear:``,!0),R(ft,typeof n.releaseDate==`string`?n.releaseDate:``,!0),R(pt,typeof n.genresText==`string`?n.genresText:``,!0),R(N,typeof n.pegiRating==`string`?n.pegiRating:``,!0),R(mt,typeof n.steamExternalId==`string`?n.steamExternalId:``,!0),R(ht,Array.isArray(n.capabilities)?n.capabilities:[],!0),R(gt,Array.isArray(n.languages)?n.languages:[],!0),R(_t,n.accessibility&&typeof n.accessibility==`object`?n.accessibility:null,!0),Array.isArray(e.queuedGames)&&(R(I,e.queuedGames.map((e,t)=>({...e,id:typeof e.id==`number`?e.id:t+1,included:typeof e.included!=`boolean`||e.included})),!0),jt=G(I).reduce((e,t)=>Math.max(e,t.id),0)+1),R(Mt,typeof e.editingQueueId==`number`?e.editingQueueId:null,!0),R(Nt,typeof e.batchLabel==`string`?e.batchLabel:`GVM_COMPILATION`,!0),R(vt,typeof e.mediaPreset==`string`?e.mediaPreset:`bd50`,!0),Array.isArray(e.customDiscTags)&&(R(yt,e.customDiscTags,!0),bt=G(yt).reduce((e,t)=>Math.max(e,t.id),0)+1),R(wt,!!e.tailFit,!0),R(Tt,!!e.generateIso,!0);let i=typeof e.par2_policy==`string`?e.par2_policy:typeof e.par2Policy==`string`?e.par2Policy:`compact`;R(Ot,i.toLowerCase()===`shielded`?`shielded`:`compact`,!0),R(Et,!!e.usbPar2Enabled,!0),R(Dt,typeof e.usbPar2Percent==`number`?e.usbPar2Percent:5,!0),R(Pt,typeof e.outPath==`string`?e.outPath:``,!0),R(Ft,typeof e.verifyAfterBuild!=`boolean`||e.verifyAfterBuild,!0),R(nt,G(nt)+1)}async function br(){R(w,null);let e=await no(G(d).pickNewProjectFolder);if(e)try{vr();let t=await To(e,hr());R(C,t,!0),R(ge,JSON.stringify(hr()),!0),R(f,`build`)}catch(e){R(w,String(e),!0)}}async function xr(){R(w,null);let e=await no(G(d).pickExistingProjectFolder);if(e)try{let t=await Eo(e);vr(),yr(t.state),R(C,{project_dir:t.project_dir,project_name:t.project_name,project_file:t.project_file},!0),R(ge,JSON.stringify(hr()),!0),R(f,`build`)}catch(e){R(w,String(e),!0)}}async function Sr(){if(!G(C)||G(he))return!1;R(w,null),R(he,!0);try{let e=hr();return await Do(G(C).project_dir,e),R(ge,JSON.stringify(e),!0),R(T,G(d).projectSavedNotice,!0),!0}catch(e){return R(w,String(e),!0),!1}finally{R(he,!1)}}function Cr(){G(C)&&(G(gr)?R(_e,!0):wr())}function wr(){R(_e,!1),vr(),R(C,null),R(ge,``)}async function Tr(){await Sr()&&wr()}function W(e){vr(),(e.simulation||e.batchSimulation)&&(l=!0),yr(e.projectState??{}),R(C,e.activeProject,!0),R(f,e.mode,!0),R(p,e.step,!0),(e.lang===`es`||e.lang===`en`)&&R(u,e.lang,!0),R(P,e.simulation,!0),R(F,e.batchSimulation,!0),R(At,e.simulationError,!0),R(Lt,e.buildProgress,!0),R(Rt,[...e.buildLog??[]],!0),R(zt,e.buildResult,!0),R(Bt,e.batchBuildResult,!0),R(Ut,e.verifyPath??``,!0),R(Wt,typeof e.verifyPar2!=`boolean`||e.verifyPar2,!0),R(Kt,e.verifyProgress,!0),R(qt,[...e.verifyVolumes??[]],!0),R(Jt,[...e.verifyLog??[]],!0),R(Zt,e.verifyOutput,!0),R(a,e.activeScenario,!0),typeof e.showPreviewBadge==`boolean`&&R(o,e.showPreviewBadge,!0),R(ge,G(C)?JSON.stringify(hr()):``,!0)}function Er(e){let t=rs(e);t.lang=G(u),t.showPreviewBadge=G(o),W(t)}function Dr(){if(Bo(),R(a,null),wr(),R(f,`build`),R(Ut,``),R(Kt,null),R(qt,[],!0),R(Jt,[],!0),R(Zt,null),typeof window<`u`&&window.location.search){let e=new URL(window.location.href);e.search=``,window.history.replaceState({},``,e.toString())}}function Or(){let e=Ho(G(a),G(f)===`verify`?`verify`:`build`,G(p),G(u));e&&typeof navigator<`u`&&navigator.clipboard&&(navigator.clipboard.writeText(e).catch(()=>{}),R(c,!0),setTimeout(()=>{R(c,!1)},2200))}Xn(()=>{n&&G(s)&&zo({mode:G(f)===`verify`?`verify`:`build`,step:G(p),lang:G(u),activeScenario:G(a),activeProject:G(C),projectState:hr(),simulation:G(P),batchSimulation:G(F),simulationError:G(At),buildProgress:G(Lt),buildLog:G(Rt),buildResult:G(zt),batchBuildResult:G(Bt),verifyPath:G(Ut),verifyPar2:G(Wt),verifyProgress:G(Kt),verifyVolumes:G(qt),verifyLog:G(Jt),verifyOutput:G(Zt),showPreviewBadge:G(o)})}),Ha(()=>{if(oo().then(e=>{R(ve,e,!0)}),n){let e=Vo();if(e){if(e.lang&&R(u,e.lang,!0),e.scenario)Er(e.scenario);else{let t=rs(`step1_inspected`);e.mode&&(t.mode=e.mode),e.step&&(t.step=e.step),e.lang&&(t.lang=e.lang),W(t)}e.policy&&R(Ot,e.policy,!0),e.media&&R(vt,e.media,!0)}else{let e=Ro();e&&W(e)}R(s,!0)}let e=e=>{n&&e.key===`F9`?(e.preventDefault(),R(i,!G(i))):(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`s`&&G(C)&&(e.preventDefault(),Sr())};window.addEventListener(`keydown`,e);let t=null,r=null;return jo(e=>{G(f)===`build`&&G(C)&&G(p)===1&&e[0]?Hn(e[0]):G(f)===`verify`&&e[0]&&R(Ut,e[0],!0)}).then(e=>{t=e}),xo(e=>{e.url in G(Ve)&&R(Ve,{...G(Ve),[e.url]:e.percent},!0)}).then(e=>{r=e}),()=>{window.removeEventListener(`keydown`,e),t&&t(),r&&r()}});var kr=vl();Mi(`keydown`,nn,e=>{e.key===`Escape`&&(G(i)?R(i,!1):G(rt)?ot():G(Xe)&&R(Xe,!1))});var Ar=fn(kr);Wa(Ar,{get appTitle(){return G(d).appTitle}});var jr=V(Ar,2),Mr=z(jr),Nr=z(Mr),Pr=V(z(Nr),2),Fr=z(Pr),Ir=B(Fr,!0),Lr=B(V(Fr,2),!0);k(Pr),k(Nr);var Rr=V(Nr,2),zr=z(Rr);let Br;var Vr=B(zr,!0),Hr=V(zr,2);let Ur;var Wr=B(Hr,!0),Gr=V(Hr,2);let Kr;var qr=B(Gr,!0),Jr=V(Gr,2);let Yr;var Xr=B(Jr,!0);k(Rr);var Zr=V(Rr,2),Qr=z(Zr),$r=e=>{var t=fs(),n=z(t),r=V(z(n)),i=B(r,!0),a=V(r,2),o=e=>{var t=ds();U(()=>$(t,`title`,G(d).unsavedIndicator)),J(e,t)};X(a,e=>{G(gr)&&e(o)}),k(n);var s=V(n,2),c=B(s,!0),l=V(s,2),u=B(l,!0);k(t),U(()=>{$(t,`title`,G(C).project_dir),Y(i,G(C).project_name),Z(s,1,ea(G(gr)?`primary small`:`secondary small`),`svelte-1n46o8q`),s.disabled=G(he),Y(c,G(he)?G(d).savingProject:G(d).saveProjectBtn),Y(u,G(d).closeProjectBtn)}),K(`click`,s,()=>void Sr()),K(`click`,l,Cr),J(e,t)};X(Qr,e=>{G(C)&&e($r)});var ei=V(Qr,2),ti=e=>{var t=ps(),n=z(t);let r;var i=V(n,2);let a;var o=V(i,2);let s;k(t),U(()=>{$(t,`title`,G(d).preflightTitle),r=Z(n,1,`pill svelte-1n46o8q`,null,r,{ok:G(ve).par2.available,warn:!G(ve).par2.available}),a=Z(i,1,`pill svelte-1n46o8q`,null,a,{ok:G(ve).innoextract.available,muted:!G(ve).innoextract.available}),s=Z(o,1,`pill svelte-1n46o8q`,null,s,{ok:G(ve).iso_tool.available,muted:!G(ve).iso_tool.available})}),J(e,t)};X(ei,e=>{G(ve)&&e(ti)});var ni=V(ei,2),ri=z(ni);let ii;var ai=V(ri,2);let oi;k(ni),k(Zr),k(Mr);var si=V(Mr,2),ci=e=>{var t=gs(),n=z(t),r=e=>{var t=ms(),n=z(t),r=B(n,!0),i=V(n,2);k(t),U(()=>Y(r,G(w))),K(`click`,i,()=>R(w,null)),J(e,t)};X(n,e=>{G(w)&&e(r)});var i=V(n,2),a=e=>{var t=hs(),n=z(t),r=B(n,!0),i=V(n,2);k(t),U(()=>Y(r,G(T))),K(`click`,i,()=>R(T,null)),J(e,t)};X(i,e=>{G(T)&&e(a)}),k(t),J(e,t)};X(si,e=>{(G(w)||G(T))&&e(ci)});var li=V(si,2),ui=e=>{var t=Wi(),n=fn(t),r=e=>{var t=_s(),n=z(t),r=z(n),i=B(r,!0),a=B(V(r,2),!0);k(n);var o=V(n,2),s=z(o),c=V(z(s),2),l=B(c,!0),u=V(c,2),f=B(u,!0),p=V(u,2),m=B(p,!0);k(s);var h=V(s,2),g=V(z(h),2),_=B(g,!0),v=V(g,2),y=B(v,!0),b=V(v,2),x=B(b,!0);k(h),k(o),k(t),U(()=>{Y(i,G(d).welcomeTitle),Y(a,G(d).welcomeSubtitle),Y(l,G(d).createProjectTitle),Y(f,G(d).createProjectDesc),Y(m,G(d).createProjectBtn),Y(_,G(d).loadProjectTitle),Y(y,G(d).loadProjectDesc),Y(x,G(d).loadProjectBtn)}),K(`click`,p,()=>void br()),K(`click`,b,()=>void xr()),J(e,t)},i=e=>{var t=$c(),n=z(t),r=z(n),i=z(r),a=z(i);let o;var s=B(a,!0);k(i);var c=V(i,2),l=z(c);let u;var f=B(l,!0);k(c);var m=V(c,2),h=z(m);let g;var _=B(h,!0);k(m);var v=V(m,2),y=z(v);let b;var x=B(y,!0);k(v),k(r);var S=V(r,2),ee=z(S),te=B(ee,!0),ne=V(ee,2),re=z(ne),ie=B(re,!0),ae=V(re,2),oe=z(ae),se=e=>{var t=Ui();U(()=>Y(t,`${G(Ln).length??``} ${G(d).batchGamesCount??``}`)),J(e,t)},ce=e=>{var t=Ui();U(()=>Y(t,G(Ee)||G(I)[0]?.title||G(d).notSelected)),J(e,t)};X(oe,e=>{G(Rn)?e(se):e(ce,-1)}),k(ae);var le=V(ae,2),ue=B(le,!0),de=V(le,2),fe=B(de,!0),pe=V(de,2),me=B(pe,!0),C=V(pe,2),he=B(C,!0),ge=V(C,2),_e=B(ge,!0),w=V(ge,2),T=z(w),xe=e=>{var t=Ui();U(e=>Y(t,`1 (${e??``}% PAR2)`),[()=>G(F).par2_redundancy_percent.toFixed(0)]),J(e,t)},Se=e=>{var t=Ui();U(()=>Y(t,`${G(P).discs.length??``} (${G(P).discs[0]?.par2_redundancy_percent??0??``}% PAR2)`)),J(e,t)},Ke=e=>{J(e,Ui(`—`))};X(T,e=>{G(F)?e(xe):G(P)?e(Se,1):e(Ke,-1)}),k(w),k(ne),k(S);var qe=V(S,2),Xe=e=>{var t=xs(),n=z(t),r=B(n),i=V(n,2);ma(i,21,()=>G(I),e=>e.id,(e,t)=>{let n=A(()=>to(G(t).mediaOverrides.logo_path,G(nt)));var r=bs();let i;var a=z(r),o=z(a),s=z(o);Q(s);var c=V(s,2),l=e=>{var r=vs();U(()=>{$(r,`src`,G(n)),$(r,`alt`,G(t).title)}),J(e,r)},u=e=>{var n=ys(),r=B(n,!0);U(()=>Y(r,G(t).title)),J(e,n)};X(c,e=>{G(n)?e(l):e(u,-1)}),k(o);var f=V(o,2),p=z(f),m=B(p,!0),h=V(p,2);k(f),k(a),k(r),U(e=>{i=Z(r,1,`svelte-1n46o8q`,null,i,{editing:G(Mt)===G(t).id,excluded:!G(t).included}),$(o,`title`,e),Ma(s,G(t).included),Y(m,G(d).editQueuedGame),$(h,`aria-label`,G(d).removeItem)},[()=>`${G(t).title} (${H(G(t).totalBytes)})`]),K(`change`,s,()=>Nn(G(t).id)),K(`click`,p,()=>Fn(G(t).id)),K(`click`,h,()=>In(G(t).id)),J(e,r)}),k(i),k(t),U(e=>Y(r,`${G(d).batchQueueTitle??``} (${e??``}/${G(I).length??``})`),[()=>G(I).filter(e=>e.included).length]),J(e,t)};X(qe,e=>{G(I).length>0&&e(Xe)}),k(n);var $e=V(n,2),rt=z($e),ot=e=>{var t=Ns(),n=z(t),r=B(n,!0),i=V(n,2),a=z(i),o=B(a,!0),s=V(a,2),c=z(s);Q(c);var l=V(c,2),u=B(l,!0);k(s);var f=V(s,2),p=e=>{var t=js(),n=fn(t),r=z(n),i=z(r),a=B(i,!0),o=V(i);k(r);var s=V(r,2),c=z(s),l=B(V(c),!0);k(s);var u=V(s,2),f=e=>{var t=Ss(),n=B(t);U(()=>Y(n,`${G(d).detectedBadge??``}: ${G(O).detected_entry_id??``} (${G(O).id_source??``})`)),J(e,t)};X(u,e=>{G(O).detected_entry_id&&e(f)}),k(n);var p=V(n,2),m=e=>{var t=ws(),n=z(t),r=B(n,!0),i=V(n,2);ma(i,21,()=>G(ur),oa,(e,t)=>{var n=Cs(),r=z(n),i=B(r,!0),a=V(r,2),o=B(a,!0),s=V(a,2),c=z(s),l=B(c,!0),u=V(c);k(s),k(n),U((e,n)=>{Y(i,G(t).category===`update`?G(d).catUpdate:G(d).catDlc),Y(o,e),Y(l,G(t).category===`update`?`updates/`:`dlcs/`),Y(u,` · ${n??``}`)},[()=>it(G(t).rel_path),()=>H(G(t).size_bytes)]),J(e,n)}),k(i),k(t),U(()=>Y(r,G(d).detectedDlcsTitle)),J(e,t)};X(p,e=>{G(ur).length>0&&e(m)});var h=V(p,2),g=e=>{var t=Es(),n=z(t),r=B(n,!0),i=V(n,2);ma(i,21,()=>G(O).detected_extras,oa,(e,t)=>{var n=Ts(),r=z(n),i=B(r,!0),a=V(r,2),o=B(a,!0),s=V(a,2),c=z(s),l=B(c),u=V(c);k(s),k(n),U((e,n)=>{Y(i,e),Y(o,G(t).title),Y(l,`${G(t).target_dir??``}/`),Y(u,` · ${G(t).file_count??``} ${G(d).filesCount??``} · ${n??``}`)},[()=>lr(G(t).kind),()=>H(G(t).uncompressed_bytes)]),J(e,n)}),k(i),k(t),U(()=>Y(r,G(d).detectedExtrasTitle)),J(e,t)};X(h,e=>{G(O).detected_extras&&G(O).detected_extras.length>0&&e(g)});var _=V(h,2),v=e=>{var t=As(),n=z(t),r=z(n),i=B(r,!0);k(n);var a=V(n,2),o=e=>{var t=Ds(),n=z(t),r=z(n),i=B(r,!0),a=B(V(r,2));k(n);var o=V(n,2),s=z(o);let c;k(o),k(t),U(()=>{Y(i,G(Ce).message),Y(a,`${G(Ce).percent??``}%`),c=xa(s,``,c,{width:`${G(Ce).percent}%`})}),J(e,t)};X(a,e=>{G(Ce)&&e(o)});var s=V(a,2),c=e=>{var t=Os(),n=B(z(t));k(t),U(()=>Y(n,`✓ ${G(we)??``}`)),J(e,t)};X(s,e=>{G(we)&&e(c)});var l=V(s,2),u=e=>{var t=ks(),n=B(z(t),!0);k(t),U(()=>Y(n,G(Te))),J(e,t)};X(l,e=>{G(Te)&&e(u)}),k(t),U(()=>{r.disabled=G(ye),Y(i,G(ye)?G(d).testingInstaller:G(d).testInstallerBtn)}),K(`click`,r,cr),J(e,t)};X(_,e=>{G(vn)&&G(ve)?.innoextract.available&&e(v)}),U(e=>{Y(a,G(O).payload_files.length),Y(o,` ${G(d).filesFound??``}`),Y(c,`${G(d).totalSize??``}: `),Y(l,e)},[()=>H(G(O).total_payload_bytes)]),J(e,t)};X(f,e=>{G(O)&&e(p)}),k(i);var m=V(i,2),h=B(m,!0),g=V(m,2),_=z(g),v=z(_),y=B(v,!0),b=V(v,2);Q(b),k(_);var x=V(_,2),S=z(x),ee=B(S,!0),te=V(S,2);Q(te),k(x);var ne=V(x,2),re=z(ne),ie=B(re,!0),ae=V(re,2);Q(ae),k(ne);var oe=V(ne,2),se=z(oe),ce=B(se,!0),le=V(se,2);ma(le,21,()=>sn,oa,(e,t)=>{var n=Ms(),r=B(n,!0),i={};U(()=>{Y(r,G(t)),i!==(i=G(t))&&(n.value=(n.__value=i)??``)}),J(e,n)}),k(le),Ta(le),k(oe);var ue=V(oe,2),de=z(ue),fe=B(de,!0),pe=V(de,2);ma(pe,21,()=>cn,oa,(e,t)=>{var n=Ms(),r=B(n,!0),i={};U(()=>{Y(r,G(t)),i!==(i=G(t))&&(n.value=(n.__value=i)??``)}),J(e,n)}),k(pe),Ta(pe),k(ue);var me=V(ue,2),C=z(me),he=B(C,!0),ge=V(C,2);Q(ge),k(me);var _e=V(me,2),w=z(_e),T=B(w,!0),be=V(w,2);Q(be),k(_e),k(g),k(t),U(()=>{Y(r,G(d).step1),Y(o,G(d).dropHint),l.disabled=G(D),Y(u,G(D)?G(d).inspecting:G(d).chooseFolder),Y(h,G(d).identitySection),Y(y,G(d).title),Y(ee,G(d).slug),Y(ie,G(d).label),Y(ce,G(d).platform),Y(fe,G(d).kind),Y(he,G(d).version),Y(T,G(d).entryId),$(be,`placeholder`,G(d).entryIdAuto)}),K(`change`,c,()=>Hn(G(E))),Ia(c,()=>G(E),e=>R(E,e)),K(`click`,l,Un),Ia(b,()=>G(Ee),e=>R(Ee,e)),Ia(te,()=>G(De),e=>R(De,e)),Ia(ae,()=>G(Oe),e=>R(Oe,e)),Ea(le,()=>G(ke),e=>R(ke,e)),Ea(pe,()=>G(Ae),e=>R(Ae,e)),Ia(ge,()=>G(je),e=>R(je,e)),Ia(be,()=>G(Me),e=>R(Me,e)),J(e,t)},M=e=>{var t=fc(),n=fn(t),r=z(n),i=B(r,!0),a=V(r,2),o=B(a,!0),s=V(a,2),c=z(s);Q(c);var l=V(c,2),u=B(l,!0);k(s);var f=V(s,2),p=e=>{var t=Rs(),n=fn(t);ma(n,21,()=>G(_n),oa,(e,t)=>{var n=Is(),r=z(n),i=e=>{var n=Ps();U(()=>{$(n,`src`,G(t).thumbnail_url),$(n,`alt`,G(t).title)}),J(e,n)},a=e=>{var n=Fs(),r=B(n,!0);U(e=>Y(r,e),[()=>G(t).provider.toUpperCase()]),J(e,n)};X(r,e=>{G(t).thumbnail_url?e(i):e(a,-1)});var o=V(r,2),s=z(o),c=B(s,!0),l=V(s,2),u=z(l),f=V(u),p=e=>{var n=Ui();U(e=>Y(n,`· ${e??``}`),[()=>G(t).genres.slice(0,3).join(`, `)]),J(e,n)};X(f,e=>{G(t).genres.length>0&&e(p)}),k(l),k(o);var m=V(o,2);let h;var g=B(m,!0),_=V(m,2),v=B(_,!0);k(n),U((e,n)=>{$(s,`title`,G(t).title),Y(c,G(t).title),$(l,`title`,e),Y(u,`${G(t).release_year??`—`??``} `),h=Z(m,1,`provider-badge svelte-1n46o8q`,null,h,{steam:G(t).provider===`steam`,gog:G(t).provider===`gog`}),Y(g,n),_.disabled=G(Le)!==null,Y(v,G(Le)===`${G(t).provider}:${G(t).provider_id}`?G(d).importing:G(d).importBtn)},[()=>G(t).genres.join(`, `),()=>G(t).provider.toUpperCase()]),K(`click`,_,()=>Kn(G(t))),J(e,n)}),k(n);var r=V(n,2),i=e=>{var t=Ls(),n=z(t),r=B(n),i=V(n,2),a=z(i),o=V(a),s=B(o,!0),c=V(o);k(i);var l=V(i,2),u=B(l);k(t),U(()=>{n.disabled=G(Ie)<=1,Y(r,`← ${G(d).back??``}`),Y(a,`${G(d).pageOf??``} `),Y(s,G(Ie)),Y(c,` / ${G(gn)??``} (${G(Fe).length??``} ${G(d).resultsCount??``})`),l.disabled=G(Ie)>=G(gn),Y(u,`${G(d).next??``} →`)}),K(`click`,n,()=>R(Ie,Math.max(1,G(Ie)-1),!0)),K(`click`,l,()=>R(Ie,Math.min(G(gn),G(Ie)+1),!0)),J(e,t)};X(r,e=>{G(gn)>1&&e(i)}),J(e,t)},m=e=>{var t=zs(),n=B(t,!0);U(()=>Y(n,G(d).noResults)),J(e,t)};X(f,e=>{G(Fe).length>0?e(p):G(Re)&&!G(Pe)&&e(m,1)}),k(n);var h=V(n,2),g=z(h),_=B(g,!0),v=V(g,2);let y;var b=z(v),x=z(b);let S;var ee=z(x),te=z(ee),ne=e=>{var t=Bs();U(()=>$(t,`src`,G(xn))),J(e,t)};X(te,e=>{G(xn)&&e(ne)});var re=B(V(te,2),!0);k(ee);var ie=V(ee,2),ae=z(ie),oe=B(ae,!0),se=V(ae,2),ce=e=>{var t=Vs(),n=B(t);U(()=>Y(n,`· ${G(dt)??``}`)),J(e,t)};X(se,e=>{G(dt)&&e(ce)});var le=V(se,2),ue=e=>{var t=Vs(),n=B(t);U(()=>Y(n,`· ${G(lt)??``}`)),J(e,t)};X(le,e=>{G(lt)&&e(ue)});var de=V(le,2),fe=e=>{var t=Hs(),n=B(t);U(()=>Y(n,`PEGI ${G(N)??``}`)),J(e,t)};X(de,e=>{G(N)&&e(fe)}),k(ie);var pe=V(ie,2),me=e=>{var t=Ws();ma(t,21,()=>G(yn).slice(0,4),oa,(e,t)=>{var n=Us(),r=B(n,!0);U(()=>Y(r,G(t))),J(e,n)}),k(t),J(e,t)};X(pe,e=>{G(yn).length>0&&e(me)});var C=B(V(pe,2),!0);k(x),k(b);var he=V(b,2),ge=e=>{var t=Gs();U(()=>{$(t,`src`,G(Sn)),$(t,`alt`,G(Ee))}),J(e,t)};X(he,e=>{G(Sn)&&e(ge)}),k(v);var _e=V(v,2),ve=B(_e,!0),w=V(_e,2),T=z(w);ma(T,17,()=>[{key:`box_art_path`,label:G(d).boxArtSlot,isImage:!0},{key:`icon_path`,label:G(d).iconSlot,isImage:!0},{key:`logo_path`,label:G(d).logoSlot,isImage:!0},{key:`background_path`,label:G(d).bgSlot,isImage:!0},{key:`galaxy_background_path`,label:G(d).galaxyBgSlot,isImage:!0},{key:`bgm_path`,label:G(d).bgmSlot,isImage:!1}],oa,(e,t)=>{let n=A(()=>G(j)[G(t).key]),r=A(()=>to(G(n),G(nt)));var i=$s();let a;var o=z(i),s=e=>{var r=Xs(),i=fn(r),a=z(i),o=z(a),s=B(o,!0),c=V(o,2),l=B(c,!0);k(a);var u=V(a,2),f=z(u),p=B(f),m=V(f,2),h=e=>{var t=Ks(),r=B(t);U(()=>Y(r,`▶ ${G(d).openInPlayer??``}`)),K(`click`,t,()=>Ao(G(n))),J(e,t)};X(m,e=>{G(n)&&e(h)});var g=V(m,2),_=B(g,!0),v=V(g,2),y=e=>{var n=qs(),r=B(n,!0);U(()=>Y(r,G(d).clear)),K(`click`,n,()=>R(j,{...G(j),[G(t).key]:null},!0)),J(e,n)};X(v,e=>{G(n)&&e(y)}),k(u),k(i),Va(i,e=>R(Qe,e),()=>G(Qe));var b=V(i,2),x=z(b),S=z(x);Q(S);var ee=V(S,2),te=B(ee,!0);k(x);var ne=V(x,2),re=e=>{var t=Js(),n=z(t);let r;k(t),U(e=>{$(t,`aria-label`,`${G(Je)}%`),r=xa(n,``,r,{width:e})},[()=>`${Math.max(4,G(Je))}%`]),J(e,t)};X(ne,e=>{G(Je)!==null&&e(re)});var ie=V(ne,2),ae=e=>{var t=Ys(),n=z(t),r=B(n,!0),i=V(n,2);k(t),U(()=>Y(r,G(Ye))),K(`click`,i,()=>R(Ye,null)),J(e,t)};X(ie,e=>{G(Ye)&&e(ae)}),k(b),U((e,r,i)=>{Y(s,G(t).label),$(c,`title`,G(n)??``),Y(l,e),f.disabled=r,Y(p,`🔎 ${G(d).searchBgmYoutubeBtn??``}`),Y(_,G(d).pickFile),$(S,`placeholder`,G(d).bgmUrlPlaceholder),S.disabled=G(Je)!==null,ee.disabled=i,Y(te,G(Je)===null?G(d).extractBgmBtn:`${G(Je)}%`)},[()=>G(n)?it(G(n)):`—`,()=>!G(Ee).trim()&&!G(Ne).trim(),()=>G(Je)!==null||!G(Ge).trim()]),K(`click`,f,er),K(`click`,g,()=>qn(G(t).key)),K(`keydown`,S,e=>{e.key===`Enter`&&tr()}),Ia(S,()=>G(Ge),e=>R(Ge,e)),K(`click`,ee,tr),J(e,r)},c=e=>{var i=Qs(),a=fn(i),o=B(a,!0),s=V(a,2),c=e=>{var i=Zs(),a=z(i);let o;var s=B(V(a,2),!0);k(i),U(()=>{$(i,`title`,G(d).clickToPreview),o=Z(a,1,`media-thumb-img svelte-1n46o8q`,null,o,{contain:G(t).key===`logo_path`||G(t).key===`icon_path`}),$(a,`src`,G(r)),$(a,`alt`,G(t).label),Y(s,G(d).clickToPreview)}),K(`click`,i,()=>at(G(n),G(t).label)),J(e,i)};X(s,e=>{G(n)&&G(r)&&e(c)});var l=V(s,2),u=B(l,!0),f=V(l,2),p=z(f),m=B(p,!0),h=V(p,2),g=e=>{var n=qs(),r=B(n,!0);U(()=>Y(r,G(d).clear)),K(`click`,n,()=>R(j,{...G(j),[G(t).key]:null},!0)),J(e,n)};X(h,e=>{G(n)&&e(g)}),k(f),U(e=>{Y(o,G(t).label),$(l,`title`,G(n)??``),Y(u,e),Y(m,G(d).pickFile)},[()=>G(n)?it(G(n)):`—`]),K(`click`,p,()=>qn(G(t).key)),J(e,i)};X(o,e=>{G(t).key===`bgm_path`?e(s):e(c,-1)}),k(i),U(()=>a=Z(i,1,`media-slot svelte-1n46o8q`,null,a,{"media-slot-wide":G(t).key===`bgm_path`})),J(e,i)});var E=V(T,2),D=z(E),O=z(D),ye=B(O),xe=V(O,2),Se=z(xe),Ce=B(Se,!0),we=V(Se,2),Te=e=>{var t=qs(),n=B(t,!0);U(()=>Y(n,G(d).clear)),K(`click`,t,()=>R(j,{...G(j),screenshots:[]},!0)),J(e,t)};X(we,e=>{G(j).screenshots.length>0&&e(Te)}),k(xe),k(D);var De=V(D,2),Oe=e=>{var t=nc();ma(t,21,()=>G(j).screenshots,oa,(e,t,n)=>{let r=A(()=>to(G(t),G(nt)));var i=tc(),a=z(i),o=z(a),s=e=>{var t=ec();U(()=>{$(t,`src`,G(r)),$(t,`alt`,`${G(d).shotsSlot} ${n+1}`)}),J(e,t)};X(o,e=>{G(r)&&e(s)}),k(a);var c=V(a,2);k(i),U(e=>{$(a,`title`,e),$(c,`title`,G(d).removeItem),$(c,`aria-label`,G(d).removeItem)},[()=>`${it(G(t))} — ${G(d).clickToPreview}`]),K(`click`,a,()=>at(G(t),`${G(d).shotsSlot} #${n+1}`)),K(`click`,c,()=>st(`screenshots`,n)),J(e,i)}),k(t),J(e,t)};X(De,e=>{G(j).screenshots.length>0&&e(Oe)}),k(E);var Ae=V(E,2),je=z(Ae),Me=z(je),Ke=B(Me),qe=V(Me,2),Xe=e=>{var t=rc(),n=z(t),r=B(n,!0);k(t),U(()=>Y(r,G(d).clear)),K(`click`,n,()=>{R(j,{...G(j),trailers:[]},!0),R(He,{},!0)}),J(e,t)};X(qe,e=>{G(j).trailers.length>0&&e(Xe)}),k(je);var $e=V(je,2),rt=e=>{var t=cc(),n=z(t),r=B(n,!0),i=V(n,2);ma(i,21,()=>G(ze),oa,(e,t,n)=>{let r=A(()=>et(G(t))),i=A(()=>G(Ve)[G(t)]),a=A(()=>G(i)!==void 0),o=A(()=>!!G(He)[G(t)]);var s=sc(),c=z(s),l=z(c),u=e=>{var t=ic();$(t,`alt`,`Trailer ${n+1}`),U(()=>$(t,`src`,G(r))),J(e,t)},f=e=>{J(e,ac())};X(l,e=>{G(r)?e(u):e(f,-1)});var p=V(l,2),m=e=>{var t=oc(),n=B(t);U(()=>{$(t,`title`,G(d).trailerDownloadedBadge),Y(n,`✓ ${G(d).trailerDownloadedBadge??``}`)}),J(e,t)};X(p,e=>{G(o)&&e(m)}),be(2),k(c);var h=V(c,2),g=e=>{var t=Js(),n=z(t);let r;k(t),U(e=>{$(t,`aria-label`,`${G(i)}%`),r=xa(n,``,r,{width:e})},[()=>`${Math.max(4,G(i))}%`]),J(e,t)};X(h,e=>{G(a)&&e(g)});var _=V(h,2),v=z(_),y=B(v),b=V(v,2),x=z(b),S=e=>{var t=Ui();U(()=>Y(t,`${G(i)??``}%`)),J(e,t)},ee=e=>{var t=Ui();U(()=>Y(t,G(d).redownloadTrailerBtn)),J(e,t)},te=e=>{var t=Ui();U(()=>Y(t,G(d).downloadTrailerBtn)),J(e,t)};X(x,e=>{G(a)?e(S):G(o)?e(ee,1):e(te,-1)}),k(b),k(_),k(s),U(e=>{$(c,`title`,G(o)?G(d).openInPlayer:G(d).openInBrowser),Y(y,`#${n+1} ${e??``}`),Z(b,1,ea(G(o)?`secondary small`:`primary small`),`svelte-1n46o8q`),b.disabled=G(a)},[()=>G(t).includes(`youtube.com`)?`YouTube`:`Video`]),K(`click`,c,()=>tt(G(t))),K(`click`,b,()=>nr(G(t))),J(e,s)}),k(i),k(t),U(()=>Y(r,G(d).detectedTrailers)),J(e,t)};X($e,e=>{G(ze).length>0&&e(rt)});var ot=V($e,2),M=z(ot),ft=B(M,!0),mt=V(M,2),ht=z(mt);Q(ht);var gt=V(ht,2),_t=z(gt),vt=e=>{var t=Ui();U(()=>Y(t,`${G(wn)??``}%`)),J(e,t)},yt=e=>{var t=Ui();U(()=>Y(t,G(d).redownloadTrailerBtn)),J(e,t)},bt=e=>{var t=Ui();U(()=>Y(t,G(d).downloadTrailerBtn)),J(e,t)};X(_t,e=>{G(Tn)?e(vt):G(En)?e(yt,1):e(bt,-1)}),k(gt),k(mt);var xt=V(mt,2),St=e=>{var t=Js(),n=z(t);let r;k(t),U(e=>{$(t,`aria-label`,`${G(wn)}%`),r=xa(n,``,r,{width:e})},[()=>`${Math.max(4,G(wn)??4)}%`]),J(e,t)};X(xt,e=>{G(Tn)&&e(St)}),k(ot);var Ct=V(ot,2),wt=e=>{var t=Ys(),n=z(t),r=B(n,!0),i=V(n,2);k(t),U(()=>Y(r,G(Ue))),K(`click`,i,()=>R(Ue,null)),J(e,t)};X(Ct,e=>{G(Ue)&&e(wt)});var Tt=V(Ct,2),Et=e=>{var t=lc(),n=z(t),r=B(n,!0),i=V(n,2);k(t),U(()=>Y(r,G(We))),K(`click`,i,()=>R(We,null)),J(e,t)};X(Tt,e=>{G(We)&&e(Et)});var Dt=V(Tt,2),Ot=e=>{var t=dc();ma(t,21,()=>G(j).trailers,oa,(e,t,n)=>{var r=uc(),i=z(r),a=B(V(z(i),2),!0);k(i);var o=V(i,2);k(r),U(e=>{$(i,`title`,G(d).openInPlayer),Y(a,e),$(o,`title`,G(d).removeItem),$(o,`aria-label`,G(d).removeItem)},[()=>it(G(t))]),K(`click`,i,()=>Ao(G(t))),K(`click`,o,()=>st(`trailers`,n)),J(e,r)}),k(t),J(e,t)};X(Dt,e=>{G(j).trailers.length>0&&e(Ot)}),k(Ae),Va(Ae,e=>R(Ze,e),()=>G(Ze)),k(w);var kt=V(w,2),P=z(kt),F=B(P,!0),At=V(P,2),I=z(At),jt=B(I,!0),Mt=V(I,2),Nt=B(Mt,!0);k(At),k(kt);var Pt=V(kt,2),Ft=z(Pt),It=z(Ft),Lt=B(It,!0),Rt=V(It,2);_r(Rt),k(Ft);var zt=V(Ft,2),Bt=z(zt),Vt=B(Bt,!0),Ht=V(Bt,2);Q(Ht),k(zt);var Ut=V(zt,2),L=z(Ut),Wt=B(L,!0),Gt=V(L,2);Q(Gt),k(Ut);var Kt=V(Ut,2),qt=z(Kt),Jt=B(qt,!0),Yt=V(qt,2);Q(Yt),k(Kt);var Xt=V(Kt,2),Zt=z(Xt),Qt=B(Zt,!0),$t=V(Zt,2);Q($t),k(Xt);var en=V(Xt,2),tn=z(en),nn=B(tn,!0),rn=V(tn,2);Q(rn),k(en),k(Pt),k(h),U(e=>{Y(i,G(d).onlineTitle),Y(o,G(d).onlineHint),$(c,`placeholder`,G(d).searchPlaceholder),l.disabled=G(Pe),Y(u,G(Pe)?G(d).searching:G(d).searchBtn),Y(_,G(d).tvPreview),y=xa(v,``,y,{"background-image":G(bn)?`linear-gradient(90deg, rgba(10,14,26,0.92) 0%, rgba(10,14,26,0.55) 55%, rgba(10,14,26,0.25) 100%), url("${G(bn)}")`:void 0}),S=Z(x,1,`tv-left svelte-1n46o8q`,null,S,{"has-logo":e}),Y(re,G(Ee)||`Game Title`),Y(oe,G(ke)),Y(C,G(ct)||`La sinopsis del juego aparecerá aquí en el lanzador de TV.`),Y(ve,G(d).mediaSlots),Y(ye,`${G(d).shotsSlot??``} (${G(j).screenshots.length??``})`),Y(Ce,G(d).addFiles),Y(Ke,`${G(d).trailersSlot??``} (${G(j).trailers.length??``})`),Y(ft,G(d).customTrailerLabel),$(ht,`placeholder`,G(d).trailerUrlPlaceholder),Z(gt,1,ea(G(En)?`secondary small`:`primary small`),`svelte-1n46o8q`),gt.disabled=G(Tn)||!G(Cn),Y(F,G(d).metadataSection),Y(jt,G(d).importJson),Y(Nt,G(d).exportJson),Y(Lt,G(d).synopsis),Y(Vt,G(d).developer),Y(Wt,G(d).publisher),Y(Jt,G(d).releaseYear),Y(Qt,G(d).ageRating),Y(nn,G(d).genres)},[()=>!!G(Sn)]),K(`keydown`,c,e=>{e.key===`Enter`&&Gn()}),Ia(c,()=>G(Ne),e=>R(Ne,e)),K(`click`,l,Gn),K(`click`,Se,()=>Jn(`screenshots`)),K(`keydown`,ht,e=>{e.key===`Enter`&&nr()}),Ia(ht,()=>G(Be),e=>R(Be,e)),K(`click`,gt,()=>nr()),K(`click`,I,rr),K(`click`,Mt,ir),Ia(Rt,()=>G(ct),e=>R(ct,e)),Ia(Ht,()=>G(lt),e=>R(lt,e)),Ia(Gt,()=>G(ut),e=>R(ut,e)),Ia(Yt,()=>G(dt),e=>R(dt,e)),Ia($t,()=>G(N),e=>R(N,e)),Ia(rn,()=>G(pt),e=>R(pt,e)),J(e,t)},ft=e=>{var t=Uc(),n=z(t),r=B(n,!0),i=V(n,2),a=e=>{var t=mc(),n=z(t),r=B(n,!0),i=V(n,2);ma(i,21,()=>G(I),e=>e.id,(e,t)=>{var n=pc();let r;var i=z(n);Q(i);var a=V(i,2),o=B(a,!0),s=V(a,2),c=B(s),l=B(V(s,2),!0);k(n),U(e=>{r=Z(n,1,`batch-include-item svelte-1n46o8q`,null,r,{excluded:!G(t).included}),Ma(i,G(t).included),Y(o,G(t).title),Y(c,`${G(t).label??``}/`),Y(l,e)},[()=>H(G(t).totalBytes)]),K(`change`,i,()=>Nn(G(t).id)),J(e,n)}),k(i),k(t),U(()=>Y(r,G(d).batchIncludeGamesTitle)),J(e,t)};X(i,e=>{G(I).length>1&&e(a)});var o=V(i,2),s=e=>{var t=hc(),n=fn(t),r=B(z(n),!0);k(n);var i=V(n,2),a=z(i),o=B(a,!0),s=V(a,2);Q(s),k(i),U(()=>{Y(r,G(d).batchSingleDiscHint),Y(o,G(d).batchLabelField)}),Ia(s,()=>G(Nt),e=>R(Nt,e)),J(e,t)};X(o,e=>{G(Rn)&&e(s)});var c=V(o,2);ma(c,21,()=>Qt,oa,(e,t)=>{var n=gc();let r;var i=z(n),a=B(i,!0),o=B(V(i,2),!0);k(n),U(()=>{r=Z(n,1,`preset-card svelte-1n46o8q`,null,r,{selected:G(vt)===G(t).id}),$(n,`title`,G(t).id===`bd_re_25`||G(t).id===`bd_re_50`?G(d).bdReSpareAreaHint:void 0),Y(a,G(t).name),Y(o,G(t).cap)}),K(`click`,n,()=>R(vt,G(t).id,!0)),J(e,n)}),k(c);var l=V(c,2),u=e=>{var t=_c(),n=B(z(t),!0);k(t),U(()=>Y(n,G(d).bdReSpareAreaHint)),J(e,t)};X(l,e=>{(G(vt)===`bd_re_25`||G(vt)===`bd_re_50`)&&e(u)});var f=V(l,2),p=e=>{var t=vc(),n=z(t),r=B(n,!0),i=V(n,2),a=z(i);let o;var s=z(a),c=z(s);let l;var u=B(V(c,2),!0);k(s);var f=B(V(s,2),!0);k(a);var p=V(a,2);let m;var h=z(p),g=z(h);let _;var v=B(V(g,2),!0);k(h);var y=B(V(h,2),!0);k(p),k(i),k(t),U(()=>{Y(r,G(d).par2PolicyTitle),$(i,`aria-label`,G(d).par2PolicyTitle),$(a,`aria-checked`,G(Ot)===`compact`),o=Z(a,1,`policy-card svelte-1n46o8q`,null,o,{selected:G(Ot)===`compact`}),l=Z(c,1,`policy-radio svelte-1n46o8q`,null,l,{checked:G(Ot)===`compact`}),Y(u,G(d).par2PolicyCompactTitle),Y(f,G(d).par2PolicyCompactDesc),$(p,`aria-checked`,G(Ot)===`shielded`),m=Z(p,1,`policy-card svelte-1n46o8q`,null,m,{selected:G(Ot)===`shielded`}),_=Z(g,1,`policy-radio svelte-1n46o8q`,null,_,{checked:G(Ot)===`shielded`}),Y(v,G(d).par2PolicyShieldedTitle),Y(y,G(Rn)?G(d).par2PolicyShieldedBatchDesc:G(d).par2PolicyShieldedDesc)}),K(`click`,a,()=>R(Ot,`compact`)),K(`click`,p,()=>R(Ot,`shielded`)),J(e,t)};X(f,e=>{G(ln)&&e(p)});var m=V(f,2),h=z(m),g=e=>{var t=bc(),n=fn(t),r=e=>{var t=yc(),n=z(t),r=z(n);Q(r);var i=B(V(r,2),!0);k(n);var a=B(V(n,2),!0);k(t),U(()=>{Y(i,G(d).tailFit),Y(a,G(d).tailFitHelp)}),La(r,()=>G(wt),e=>R(wt,e)),J(e,t)};X(n,e=>{G(Rn)||e(r)});var i=V(n,2),a=z(i),o=z(a);Q(o);var s=B(V(o,2),!0);k(a);var c=B(V(a,2),!0);k(i),U(()=>{o.disabled=!G(ve)?.iso_tool.available,Y(s,G(d).generateIso),Y(c,G(d).generateIsoHelp)}),La(o,()=>G(Tt),e=>R(Tt,e)),J(e,t)},_=e=>{var t=Sc(),n=z(t),r=z(n),i=z(r);Q(i);var a=B(V(i,2),!0);k(r);var o=V(r,2),s=e=>{var t=xc(),n=z(t);n.value=n.__value=5;var r=V(n);r.value=r.__value=10;var i=V(r);i.value=i.__value=15;var a=V(i);a.value=a.__value=20,k(t),Ta(t),Ea(t,()=>G(Dt),e=>R(Dt,e)),J(e,t)};X(o,e=>{G(Et)&&e(s)}),k(n);var c=B(V(n,2),!0);k(t),U(()=>{i.disabled=!G(ve)?.par2.available,Y(a,G(d).usbPar2Enable),Y(c,G(d).usbPar2Help)}),La(i,()=>G(Et),e=>R(Et,e)),J(e,t)};X(h,e=>{G(ln)?e(g):e(_,-1)}),k(m);var v=V(m,2),y=e=>{var t=Ec(),n=z(t),r=z(n),i=z(r),a=B(i,!0),o=B(V(i,2),!0);k(r);var s=V(r,2),c=e=>{var t=Cc(),n=B(t,!0);U(()=>Y(n,G(d).clearSequence)),K(`click`,t,()=>R(yt,[],!0)),J(e,t)};X(s,e=>{G(yt).length>0&&e(c)}),k(n);var l=V(n,2);ma(l,21,()=>en,oa,(e,t)=>{var n=Ks(),r=B(n);U(()=>Y(r,`+ ${G(t).name??``} (${G(t).cap??``})`)),K(`click`,n,()=>tn(G(t).id)),J(e,n)}),k(l);var u=V(l,2),f=e=>{var t=Tc();ma(t,23,()=>G(yt),e=>e.id,(e,t,n)=>{let r=A(()=>on(G(t).preset));var i=wc();let a;var o=V(z(i),2),s=B(o),c=V(o,2),l=B(c,!0),u=V(c,2),f=B(u,!0),p=V(u,2);k(i),U(()=>{a=Z(i,1,`disc-tag svelte-1n46o8q`,null,a,{dragging:G(xt)===G(n),"drag-over":G(St)===G(n)&&G(xt)!==G(n)}),Y(s,`#${G(n)+1}`),Y(l,G(r).name),Y(f,G(r).cap),$(p,`aria-label`,G(d).removeItem)}),Mi(`dragstart`,i,e=>{R(xt,G(n),!0),e.dataTransfer&&(e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,String(G(n))))}),Mi(`dragover`,i,e=>{e.preventDefault(),R(St,G(n),!0)}),Mi(`dragleave`,i,()=>{G(St)===G(n)&&R(St,null)}),Mi(`drop`,i,e=>{e.preventDefault(),G(xt)!==null&&an(G(xt),G(n)),R(xt,null),R(St,null)}),Mi(`dragend`,i,()=>{R(xt,null),R(St,null)}),K(`click`,p,()=>rn(G(n))),J(e,i)}),k(t),J(e,t)},p=e=>{var t=zs(),n=B(t,!0);U(()=>Y(n,G(d).customDiscsEmpty)),J(e,t)};X(u,e=>{G(yt).length>0?e(f):e(p,-1)}),k(t),U(()=>{Y(a,G(d).customDiscs),Y(o,G(d).customDiscsHelp)}),J(e,t)};X(v,e=>{G(ln)&&!G(Rn)&&e(y)});var b=V(v,2),x=B(b,!0),S=V(b,2),ee=e=>{var t=zs(),n=B(t,!0);U(()=>Y(n,G(d).simulating)),J(e,t)},te=e=>{var t=Dc(),n=B(t,!0);U(()=>Y(n,G(At))),J(e,t)},ne=e=>{let t=A(()=>G(F).media_class.startsWith(`optical_`)),n=A(()=>G(F).total_par2_bytes),r=A(()=>G(F).total_payload_bytes+G(n)),i=A(()=>G(F).games.reduce((e,t)=>Math.max(e,t.largest_file_bytes),0)),a=A(()=>G(F).games.reduce((e,t)=>e+t.required_par2_bytes,0)),o=A(()=>G(t)?G(F).budget_bytes>0?Math.min(100,G(F).total_payload_bytes/G(F).budget_bytes*100):0:G(r)>0?G(F).total_payload_bytes/G(r)*100:100),s=A(()=>G(t)?G(F).budget_bytes>0&&G(n)>0?Math.min(100-G(o),G(n)/G(F).budget_bytes*100):0:G(n)>0&&G(r)>0?G(n)/G(r)*100:0);var c=Fc(),l=fn(c),u=z(l),f=B(u),p=V(u,2),m=e=>{var t=Vs(),n=B(t,!0);U(()=>{Z(t,1,`sim-badge policy-${G(F).par2_policy}`,`svelte-1n46o8q`),Y(n,G(F).par2_policy===`shielded`?G(d).par2BadgeShielded:G(d).par2BadgeCompact)}),J(e,t)};X(p,e=>{G(F).par2_policy&&e(m)});var h=V(p,2),g=z(h),_=B(V(g),!0);k(h);var v=V(h,2),y=z(v),b=B(V(y),!0);k(v);var x=V(v,2),S=e=>{var t=Oc(),r=z(t),i=V(r),a=B(i,!0),o=V(i);k(t),U(e=>{Y(r,`${G(d).simTotalPar2??``}: `),Y(a,e),Y(o,` (${G(F).total_slice_count??``} ${G(d).simSlicesUnit??``})`)},[()=>H(G(n))]),J(e,t)};X(x,e=>{G(n)>0&&e(S)}),k(l);var ee=V(l,2),te=z(ee),ne=z(te),re=z(ne),ie=B(re),ae=V(re,2),oe=z(ae),se=e=>{var t=kc(),i=fn(t),a=V(i),o=B(a,!0),s=V(a);U((e,t,n,r)=>{Y(i,`${e??``} + ${t??``} PAR2 = `),Y(o,n),Y(s,` / ${r??``} ·`)},[()=>H(G(F).total_payload_bytes),()=>H(G(n)),()=>H(G(r)),()=>H(G(F).budget_bytes)]),J(e,t)},ce=e=>{var t=Ac(),i=fn(t),a=B(V(i),!0);be(),U((e,t,n)=>{Y(i,`${e??``} + ${t??``} PAR2 = `),Y(a,n)},[()=>H(G(F).total_payload_bytes),()=>H(G(n)),()=>H(G(r))]),J(e,t)},le=e=>{var t=jc(),n=B(fn(t),!0);be(),U(e=>Y(n,e),[()=>H(G(F).total_payload_bytes)]),J(e,t)};X(oe,e=>{G(t)?e(se):G(n)>0?e(ce,1):e(le,-1)});var ue=V(oe,2),de=B(ue),fe=V(ue);k(ae),k(ne);var pe=V(ne,2),me=z(pe);let C;var he=V(me,2),ge=e=>{var t=Mc();let n;U(()=>n=xa(t,``,n,{width:`${G(s)}%`})),J(e,t)};X(he,e=>{G(s)>0&&e(ge)}),k(pe);var _e=V(pe,2),ve=z(_e),w=V(z(ve));k(ve);var T=V(ve,2),E=e=>{var t=Nc(),r=V(z(t));k(t),U((e,t)=>Y(r,` ${G(d).par2Label??``} (${e??``}% · ~${t??``} · ${G(F).total_slice_count??``} ${G(d).simSlicesShort??``})`),[()=>G(F).par2_redundancy_percent.toFixed(0),()=>H(G(n))]),J(e,t)};X(T,e=>{G(n)>0&&e(E)}),k(_e);var D=V(_e,2);ma(D,21,()=>G(F).games,oa,(e,t)=>{var n=Pc(),r=z(n),i=B(r,!0),a=V(r,2),o=B(a),s=B(V(a,2));k(n),U((e,n,r)=>{Y(i,G(t).title),Y(o,`${G(t).label??``}/`),Y(s,`${e??``} · ${G(d).simLargestFile??``}: ${n??``} · ${G(t).file_count??``} ${G(d).filesCount??``} · ${r??``}% PAR2 (${G(t).estimated_slice_count??``} ${G(d).simSlicesShort??``})`)},[()=>H(G(t).payload_bytes),()=>H(G(t).largest_file_bytes),()=>G(t).par2_redundancy_percent.toFixed(0)]),J(e,n)}),k(D),k(te),k(ee),U((e,t,n,r,i)=>{Y(f,`${G(d).simScopeLabel??``}: ${G(d).par2ScopeVolume??``}`),Y(g,`${G(d).simLargestFile??``}: `),Y(_,e),Y(y,`${G(d).simMinRecovery??``}: `),Y(b,t),Y(ie,`${G(d).disc??``} 1: ${G(F).batch_label??``}`),Y(de,`${n??``}% PAR2`),Y(fe,` ·
                      ${G(F).games.length??``} ${G(d).batchGamesCount??``}`),C=xa(me,``,C,{width:r}),Y(w,` ${G(d).payloadLabel??``} (${i??``})`)},[()=>H(G(i)),()=>H(G(a)),()=>G(F).par2_redundancy_percent.toFixed(0),()=>`${Math.max(G(o),2)}%`,()=>H(G(F).total_payload_bytes)]),J(e,c)},re=e=>{let t=A(()=>G(P).par2_scope===`set`),n=A(()=>G(P).discs.reduce((e,t)=>e+t.payload_bytes,0)),r=A(()=>Math.max(G(n)*.05,G(P).largest_file_bytes*2*1.08)),i=A(()=>G(ln)&&G(P).largest_file_bytes>0&&G(P).total_par2_bytes>=G(r)),a=A(()=>G(P).discs[G(P).discs.length-1]),o=A(()=>G(ln)&&!G(wt)&&G(yt).length===0&&G(P).discs.length>=2&&!!G(a)&&G(a).budget_bytes>0&&G(a).payload_bytes/G(a).budget_bytes<.45);var s=Hc(),c=fn(s),l=e=>{var t=Lc(),n=fn(t),r=B(z(n),!0);k(n);var i=V(n,2),a=e=>{var t=Ic(),n=B(z(t),!0);k(t),U(()=>Y(n,G(d).par2AutoExpandedNotice)),J(e,t)};X(i,e=>{G(P).par2_policy===`shielded`&&G(P).discs.length===2&&G(yt).length===0&&e(a)}),U(()=>Y(r,G(d).par2SetWideBanner)),J(e,t)};X(c,e=>{G(t)&&e(l)});var u=V(c,2),f=e=>{var t=_c(),n=B(z(t),!0);k(t),U(()=>Y(n,G(d).par2PoliciesEquivalentNotice)),J(e,t)};X(u,e=>{G(i)&&e(f)});var p=V(u,2),m=e=>{var t=Ic(),n=B(z(t),!0);k(t),U(()=>Y(n,G(d).tailFitSuggestionNotice)),J(e,t)};X(p,e=>{G(o)&&e(m)});var h=V(p,2),g=z(h),_=B(g),v=V(g,2),y=e=>{var t=Vs(),n=B(t,!0);U(()=>{Z(t,1,`sim-badge policy-${G(P).par2_policy}`,`svelte-1n46o8q`),Y(n,G(P).par2_policy===`shielded`?G(d).par2BadgeShielded:G(d).par2BadgeCompact)}),J(e,t)};X(v,e=>{G(P).par2_policy&&e(y)});var b=V(v,2),x=z(b),S=B(V(x),!0);k(b);var ee=V(b,2),te=z(ee),ne=B(V(te),!0);k(ee);var re=V(ee,2),ie=e=>{var t=Oc(),n=z(t),r=V(n),i=B(r,!0),a=V(r);k(t),U(e=>{Y(n,`${G(d).simTotalPar2??``}: `),Y(i,e),Y(a,` (${G(P).total_slice_count??``} ${G(d).simSlicesUnit??``})`)},[()=>H(G(P).total_par2_bytes)]),J(e,t)};X(re,e=>{G(P).total_par2_bytes>0&&e(ie)}),k(h);var ae=V(h,2);ma(ae,21,()=>G(P).discs,oa,(e,t)=>{let n=A(()=>fr(G(t).files)),r=A(()=>G(t).media_class.startsWith(`optical_`)),i=A(()=>G(r)?Math.min(Math.max(0,G(t).budget_bytes-G(t).payload_bytes),G(t).par2_bytes):G(t).par2_bytes),a=A(()=>G(t).payload_bytes+G(i)),o=A(()=>G(r)?G(t).budget_bytes>0?Math.min(100,G(t).payload_bytes/G(t).budget_bytes*100):0:G(a)>0?G(t).payload_bytes/G(a)*100:100),s=A(()=>G(r)?G(t).budget_bytes>0&&G(i)>0?Math.min(100-G(o),G(i)/G(t).budget_bytes*100):0:G(i)>0&&G(a)>0?G(i)/G(a)*100:0);var c=Vc(),l=z(c),u=z(l),f=B(u),p=V(u,2),m=z(p),h=e=>{var n=kc(),r=fn(n),o=V(r),s=B(o,!0),c=V(o);U((e,t,n,i)=>{Y(r,`${e??``} + ${t??``} PAR2 = `),Y(s,n),Y(c,` / ${i??``} ·`)},[()=>H(G(t).payload_bytes),()=>H(G(i)),()=>H(G(a)),()=>H(G(t).budget_bytes)]),J(e,n)},g=e=>{var n=Ac(),r=fn(n),o=B(V(r),!0);be(),U((e,t,n)=>{Y(r,`${e??``} + ${t??``} PAR2 = `),Y(o,n)},[()=>H(G(t).payload_bytes),()=>H(G(i)),()=>H(G(a))]),J(e,n)},_=e=>{var n=jc(),r=B(fn(n),!0);be(),U(e=>Y(r,e),[()=>H(G(t).payload_bytes)]),J(e,n)};X(m,e=>{G(r)?e(h):G(i)>0?e(g,1):e(_,-1)});var v=V(m,2),y=B(v),b=V(v,2),x=e=>{var n=Ui();U(()=>Y(n,`${G(t).estimated_slice_count??``} ${G(d).simSlicesShort??``} ·`)),J(e,n)};X(b,e=>{G(t).estimated_slice_count>0&&e(x)});var S=V(b);k(p),k(l);var ee=V(l,2),te=z(ee),ne=e=>{var t=Rc();let n;U(e=>n=xa(t,``,n,{width:e}),[()=>`${Math.max(G(o),2)}%`]),J(e,t)};X(te,e=>{G(t).payload_bytes>0&&e(ne)});var re=V(te,2),ie=e=>{var t=Mc();let n;U(()=>n=xa(t,``,n,{width:`${G(s)}%`})),J(e,t)};X(re,e=>{G(s)>0&&e(ie)}),k(ee);var ae=V(ee,2),oe=z(ae),se=V(z(oe));k(oe);var ce=V(oe,2),le=e=>{var n=Nc(),r=V(z(n));k(n),U((e,n)=>Y(r,` ${G(d).par2Label??``} (${e??``}% · ~${n??``} · ${G(t).estimated_slice_count??``} ${G(d).simSlicesShort??``})`),[()=>G(t).par2_redundancy_percent.toFixed(0),()=>H(G(i))]),J(e,n)};X(ce,e=>{G(i)>0&&e(le)}),k(ae);var ue=V(ae,2),de=e=>{var t=zc();ma(t,21,()=>G(n),oa,(e,t)=>{var n=Vs(),r=B(n,!0);U(()=>{Z(n,1,`disc-badge ${G(t).kind}`,`svelte-1n46o8q`),Y(r,G(t).label)}),J(e,n)}),k(t),J(e,t)};X(ue,e=>{G(n).length>0&&e(de)});var fe=V(ue,2),pe=z(fe),me=B(pe),C=V(pe,2);ma(C,21,()=>G(t).files,oa,(e,t)=>{var n=Bc(),r=B(z(n),!0);k(n),U(()=>Y(r,G(t))),J(e,n)}),k(C),k(fe),k(c),U((e,n)=>{Y(f,`${G(d).disc??``} ${G(t).disc_number??``}: ${G(t).label??``}`),Y(y,`${e??``}% PAR2`),Y(S,` ${G(t).files.length??``} ${G(d).filesCount??``}`),Y(se,` ${G(d).payloadLabel??``} (${n??``})`),Y(me,`${G(d).discFilesToggle??``} (${G(t).files.length??``})`)},[()=>G(t).par2_redundancy_percent.toFixed(0),()=>H(G(t).payload_bytes)]),J(e,c)}),k(ae),U((e,n)=>{Z(g,1,`sim-badge ${G(t)?`scope-set`:`scope-volume`}`,`svelte-1n46o8q`),Y(_,`${G(d).simScopeLabel??``}: ${(G(t)?G(d).par2ScopeSet:G(d).par2ScopeVolume)??``}`),Y(x,`${G(d).simLargestFile??``}: `),Y(S,e),Y(te,`${G(d).simMinRecovery??``}: `),Y(ne,n)},[()=>H(G(P).largest_file_bytes),()=>H(G(P).required_par2_bytes)]),J(e,s)};X(S,e=>{G(kt)?e(ee):G(At)?e(te,1):G(F)?e(ne,2):G(P)&&e(re,3)}),k(t),U(()=>{Y(r,G(d).mediaTarget),Y(x,G(d).simulatorTitle)}),J(e,t)},mt=e=>{var t=Zc(),n=z(t),r=B(n,!0),i=V(n,2),a=z(i),o=B(a,!0),s=V(a,2),c=z(s);Q(c);var l=V(c,2),u=B(l,!0);k(s),k(i);var f=V(i,2),p=z(f);Q(p);var m=B(V(p,2),!0);k(f);var h=V(f,2),g=e=>{var t=Dc(),n=B(t,!0);U(()=>Y(n,G(d).par2MissingWarn)),J(e,t)};X(h,e=>{G(ln)&&G(ve)&&!G(ve).par2.available&&e(g)});var _=V(h,2),v=z(_),y=B(v,!0);k(_);var b=V(_,2),x=e=>{var t=Wc(),n=z(t),r=z(n),i=B(r,!0),a=B(V(r,2));k(n);var o=V(n,2),s=z(o);let c;k(o),k(t),U(()=>{Y(i,G(Lt).message),Y(a,`${G(Lt).percent??``}%`),c=xa(s,``,c,{width:`${G(Lt).percent}%`})}),J(e,t)};X(b,e=>{G(Lt)&&e(x)});var S=V(b,2),ee=e=>{var t=Gc(),n=z(t),r=z(n),i=B(r),a=V(r,2),o=B(a,!0);k(n);var s=V(n,2),c=B(s,!0);Va(s,e=>R(Ht,e),()=>G(Ht)),k(t),U(e=>{Y(i,`${G(d).buildLogTitle??``} (${G(Rt).length??``})`),Z(a,1,ea(G(Vt)?`secondary small`:`ghost small`),`svelte-1n46o8q`),Y(o,G(Vt)?G(d).autoScrollOn:G(d).autoScrollOff),Y(c,e)},[()=>G(Rt).join(`
`)]),K(`click`,a,()=>R(Vt,!G(Vt))),J(e,t)};X(S,e=>{G(Rt).length>0&&e(ee)});var te=V(S,2),ne=e=>{var t=Jc(),n=z(t),r=B(n,!0),i=V(n,2),a=z(i),o=B(a),s=V(a);k(i);var c=V(i,2),l=e=>{var t=Kc(),n=B(V(z(t),2),!0);k(t),U(()=>Y(n,G(Bt).iso_path)),J(e,t)};X(c,e=>{G(Bt).iso_path&&e(l)});var u=V(c,2),f=e=>{var t=qc(),n=B(t,!0);U(()=>Y(n,G(Bt).verify_summary)),J(e,t)};X(u,e=>{G(Bt).verify_summary&&e(f)});var p=V(u,2),m=z(p),h=B(m,!0);k(p),k(t),U(()=>{Y(r,G(d).batchBuildDone),Y(o,`${G(d).batchQueueTitle??``}:`),Y(s,` ${G(Bt).game_dirs.length??``} ${G(d).batchGamesCount??``}`),Y(h,G(d).openFolder)}),K(`click`,m,()=>Ao(G(Bt).batch_dir)),J(e,t)},re=e=>{var t=Xc(),n=z(t),r=B(n,!0),i=V(n,2),a=B(V(z(i),2),!0);k(i);var o=V(i,2),s=B(V(z(o),2),!0);k(o);var c=V(o,2),l=e=>{var t=qc(),n=B(t,!0);U(()=>Y(n,G(zt).verify_summary)),J(e,t)};X(c,e=>{G(zt).verify_summary&&e(l)});var u=V(c,2),f=z(u),p=e=>{var t=Yc(),n=B(t,!0);U(()=>Y(n,G(d).openFolder)),K(`click`,t,()=>Ao(G(zt).created_dirs[0])),J(e,t)};X(f,e=>{G(zt).created_dirs[0]&&e(p)}),k(u),k(t),U(()=>{Y(r,G(d).buildDone),Y(a,G(zt).entry_id),Y(s,G(zt).set_id)}),J(e,t)};X(te,e=>{G(Bt)?e(ne):G(zt)&&e(re,1)}),k(t),U(e=>{Y(r,G(d).step4),Y(o,G(d).outputFolder),Y(u,G(d).chooseFolder),Y(m,G(d).verifyAfter),v.disabled=e,Y(y,G(It)?G(d).building:G(Rn)?G(d).batchBuildBtn:G(d).buildBtn)},[()=>G(It)||G(Ln).length===0||!G(Pt).trim()]),Ia(c,()=>G(Pt),e=>R(Pt,e)),K(`click`,l,Wn),La(p,()=>G(Ft),e=>R(Ft,e)),K(`click`,v,sr),J(e,t)};X(rt,e=>{G(p)===1?e(ot):G(p)===2?e(M,1):G(p)===3?e(ft,2):G(p)===4&&e(mt,3)});var ht=V(rt,2),gt=z(ht),_t=B(gt),bt=V(gt,2),Ct=z(bt),jt=e=>{var t=Qc(),n=B(t,!0);U(()=>{t.disabled=G(un),Y(n,G(Mt)===null?G(d).addAnotherGameBtn:G(d).saveGameEditBtn)}),K(`click`,t,()=>Mn(!0)),J(e,t)},Ut=A(()=>G(p)===2&&G(E).trim());X(Ct,e=>{G(Ut)&&e(jt)});var L=V(Ct,2),Wt=e=>{var t=Yc(),n=B(t);U(e=>{t.disabled=e,Y(n,`${G(d).next??``} →`)},[()=>G(p)===1&&G(Ln).length===0||G(p)===2&&G(un)||G(p)===3&&(G(kt)||!!G(At)||!G(P)&&!G(F))]),K(`click`,t,Yn),J(e,t)};X(L,e=>{G(p)<4&&e(Wt)}),k(bt),k(ht),k($e),k(t),U((e,t,n)=>{o=Z(a,1,`svelte-1n46o8q`,null,o,{active:G(p)===1,done:!!G(E)}),Y(s,G(d).step1),u=Z(l,1,`svelte-1n46o8q`,null,u,{active:G(p)===2,done:!!G(j).background_path||!!G(ct)}),Y(f,G(d).step2),h.disabled=G(p)===2&&G(un),g=Z(h,1,`svelte-1n46o8q`,null,g,{active:G(p)===3,done:!!G(P)||!!G(F)}),Y(_,G(d).step3),y.disabled=e,b=Z(y,1,`svelte-1n46o8q`,null,b,{active:G(p)===4,done:!!G(zt)||!!G(Bt)}),Y(x,G(d).step4),Y(te,G(d).summaryCard),Y(ie,G(d).title),Y(ue,G(d).totalSize),Y(fe,t),Y(me,G(d).mediaTarget),Y(he,n),Y(_e,G(d).disc),gt.disabled=G(p)===1,Y(_t,`← ${G(d).back??``}`)},[()=>G(p)===2&&G(un)||G(p)===3&&(G(kt)||!!G(At)||!G(P)&&!G(F)),()=>G(zn)>0?H(G(zn)):`—`,()=>G(vt).toUpperCase()]),K(`click`,a,()=>R(p,1)),K(`click`,l,()=>R(p,2)),K(`click`,h,()=>Pn()),K(`click`,y,()=>R(p,4)),K(`click`,gt,()=>R(p,G(p)-1)),J(e,t)};X(n,e=>{G(C)?e(i,-1):e(r)}),J(e,t)},di=e=>{var t=sl(),n=z(t),r=z(n),i=B(r,!0),a=V(r,2),o=z(a),s=B(o,!0),c=V(o,2),l=z(c);Q(l);var u=V(l,2),f=B(u,!0);k(c),k(a);var p=V(a,2),m=z(p);Q(m);var h=B(V(m,2),!0);k(p);var g=V(p,2),_=B(g,!0),v=V(g,2),y=e=>{var t=il(),n=fn(t),r=z(n),i=z(r),a=z(i),o=B(a,!0),s=V(a);k(i);var c=B(V(i,2));k(r);var l=V(r,2),u=z(l);let f;k(l),k(n);var p=V(n,2),m=e=>{var t=rl();ma(t,21,()=>G(qt),e=>e.index,(e,t)=>{var n=nl(),r=z(n),i=z(r),a=z(i),o=e=>{J(e,Ui(`✓`))};X(a,e=>{G(t).percent>=100&&e(o)});var s=V(a,1,!0);k(i);var c=B(V(i,2));k(r);var l=V(r,2),u=e=>{var n=tl(),r=z(n),i=e=>{var n=el(),r=B(n);U(()=>Y(r,`${G(d).verifyDiscLabel??``} ${G(t).disc_number??``}/${G(t).disc_total??``}`)),J(e,n)};X(r,e=>{G(t).disc_number&&G(t).disc_total&&G(t).disc_total>1&&e(i)});var a=V(r,2),o=e=>{var n=Vs(),r=B(n,!0);U(()=>{Z(n,1,`sim-badge ${G(t).par2_scope===`set`?`scope-set`:`scope-volume`}`,`svelte-1n46o8q`),Y(r,G(t).par2_scope===`set`?G(d).verifyScopeSet:G(d).verifyScopeVolume)}),J(e,n)};X(a,e=>{G(t).par2_scope&&e(o)});var s=V(a,2),c=e=>{var n=Vs(),r=B(n,!0);U(()=>{Z(n,1,`sim-badge policy-${G(t).par2_policy}`,`svelte-1n46o8q`),Y(r,G(t).par2_policy===`shielded`?G(d).verifyPolicyShielded:G(d).verifyPolicyCompact)}),J(e,n)};X(s,e=>{G(t).par2_policy&&e(c)});var l=V(s,2),u=e=>{var n=el(),r=B(n);U(()=>Y(r,`${G(t).par2_slice_count??``} ${G(d).verifySlicesLabel??``}`)),J(e,n)};X(l,e=>{G(t).par2_slice_count!==null&&G(t).par2_slice_count!==void 0&&e(u)}),k(n),J(e,n)};X(l,e=>{(G(t).par2_scope||G(t).par2_policy||G(t).par2_slice_count!==null&&G(t).par2_slice_count!==void 0||G(t).disc_total&&G(t).disc_total>1)&&e(u)});var f=V(l,2),p=z(f);let m,h;k(f),k(n),U(()=>{Y(s,G(t).label),Y(c,`${G(t).percent??``}%`),m=Z(p,1,`progress-fill svelte-1n46o8q`,null,m,{done:G(t).percent>=100}),h=xa(p,``,h,{width:`${G(t).percent}%`})}),J(e,n)}),k(t),J(e,t)};X(p,e=>{G(qt).length>0&&e(m)}),U(()=>{Y(o,G(d).verifyOverallLabel),Y(s,` — ${G(Kt).message??``}`),Y(c,`${G(Kt).percent??``}%`),f=xa(u,``,f,{width:`${G(Kt).percent}%`})}),J(e,t)};X(v,e=>{G(Kt)&&(G(Gt)||G(Zt))&&e(y)});var b=V(v,2),x=e=>{var t=al(),n=z(t),r=z(n),i=B(r,!0),a=B(V(r,2),!0);k(n),k(t),U(()=>{Y(i,G(d).verifyPartialSetTitle),Y(a,G(d).verifyPartialSetBody)}),J(e,t)};X(b,e=>{G(mr)&&e(x)});var S=V(b,2),ee=e=>{var t=Gc(),n=z(t),r=z(n),i=B(r),a=V(r,2),o=B(a,!0);k(n);var s=V(n,2),c=B(s,!0);Va(s,e=>R(Xt,e),()=>G(Xt)),k(t),U(e=>{Y(i,`${G(d).verifyLogTitle??``} (${G(Jt).length??``})`),Z(a,1,ea(G(Yt)?`secondary small`:`ghost small`),`svelte-1n46o8q`),Y(o,G(Yt)?G(d).autoScrollOn:G(d).autoScrollOff),Y(c,e)},[()=>G(Jt).join(`
`)]),K(`click`,a,()=>R(Yt,!G(Yt))),J(e,t)};X(S,e=>{G(Jt).length>0&&e(ee)});var te=V(S,2),ne=e=>{var t=ol(),n=B(z(t),!0);k(t),U(()=>Y(n,G(Zt))),J(e,t)};X(te,e=>{G(Zt)&&e(ne)}),k(n),k(t),U(e=>{Y(i,G(d).tabVerify),Y(s,G(d).verifyPath),Y(f,G(d).chooseFolder),Y(h,G(d).verifyPar2Check),g.disabled=e,Y(_,G(Gt)?G(d).verifying:G(d).verifyBtn)},[()=>G(Gt)||!G(Ut).trim()]),Ia(l,()=>G(Ut),e=>R(Ut,e)),K(`click`,u,async()=>{let e=await no(G(d).verifyPath);e&&R(Ut,e,!0)}),La(m,()=>G(Wt),e=>R(Wt,e)),K(`click`,g,pr),J(e,t)},fi=e=>{var t=cl(),n=z(t),r=z(n),i=B(r,!0),a=V(r,2),o=B(a,!0),s=V(a,2),c=z(s),l=V(z(c),2);Q(l),k(c);var u=V(c,2),f=V(z(u),2);Q(f),k(u);var p=V(u,2),m=V(z(p),2);Q(m),k(p);var h=V(p,2),g=V(z(h),2);Q(g),k(h);var _=V(h,2),v=V(z(_),2),y=z(v);y.value=y.__value=`official_patch`;var b=V(y);b.value=b.__value=`official_dlc`;var x=V(b);x.value=x.__value=`console_update`;var S=V(x);S.value=S.__value=`console_dlc`;var ee=V(S);ee.value=ee.__value=`image_patch`;var C=V(ee);C.value=C.__value=`installed_tree_delta`,k(v),Ta(v),k(_);var he=V(_,2),ge=V(z(he),2);Q(ge),k(he);var _e=V(he,2),ve=V(z(_e),2);Q(ve),k(_e);var w=V(_e,2),T=V(z(w),2);Q(T),k(w);var E=V(w,2),D=V(z(E),2);Q(D),k(E);var O=V(E,2),ye=V(z(O),2);ma(ye,21,()=>Qt,oa,(e,t)=>{var n=Ms(),r=B(n),i={};U(()=>{Y(r,`${G(t).name??``} (${G(t).cap??``})`),i!==(i=G(t).id)&&(n.value=(n.__value=i)??``)}),J(e,n)}),k(ye),Ta(ye),k(O);var be=V(O,2),xe=z(be);Q(xe);var Se=B(V(xe,2),!0);k(be),k(s);var Ce=V(s,2),we=z(Ce),Te=B(we,!0);k(Ce);var Ee=V(Ce,2),De=e=>{var t=ol(),n=B(z(t),!0);k(t),U(()=>Y(n,G(pe))),J(e,t)};X(Ee,e=>{G(pe)&&e(De)}),k(n),k(t),U(e=>{Y(i,G(d).supplementTitle),Y(o,G(d).supplementHint),Y(Se,G(d).generateIso),we.disabled=e,Y(Te,G(d).supplementBuildBtn)},[()=>G(fe)||!G(ne).trim()||!G(re).trim()]),Ia(l,()=>G(te),e=>R(te,e)),Ia(f,()=>G(ne),e=>R(ne,e)),Ia(m,()=>G(re),e=>R(re,e)),Ia(g,()=>G(ie),e=>R(ie,e)),Ea(v,()=>G(oe),e=>R(oe,e)),Ia(ge,()=>G(se),e=>R(se,e)),Ia(ve,()=>G(ce),e=>R(ce,e)),Ia(T,()=>G(ae),e=>R(ae,e)),Ia(D,()=>G(le),e=>R(le,e)),Ea(ye,()=>G(ue),e=>R(ue,e)),La(xe,()=>G(de),e=>R(de,e)),K(`click`,we,()=>void me()),J(e,t)},pi=e=>{var t=ll(),n=z(t),r=z(n),i=B(r,!0),a=V(r,2),o=B(a,!0),s=V(a,2),c=z(s),l=V(z(c),2);Q(l),k(c);var u=V(c,2),f=V(z(u),2);_r(f),k(u);var p=V(u,2),te=V(z(p),2);Q(te),k(p);var ne=V(p,2),re=V(z(ne),2);Q(re),k(ne);var ie=V(ne,2),ae=V(z(ie),2);Q(ae),k(ie);var oe=V(ie,2),se=V(z(oe),2);ma(se,21,()=>Qt,oa,(e,t)=>{var n=Ms(),r=B(n),i={};U(()=>{Y(r,`${G(t).name??``} (${G(t).cap??``})`),i!==(i=G(t).id)&&(n.value=(n.__value=i)??``)}),J(e,n)}),k(se),Ta(se),k(oe);var ce=V(oe,2),le=z(ce);Q(le);var ue=B(V(le,2),!0);k(ce),k(s);var de=V(s,2),fe=z(de),pe=B(fe,!0);k(de);var me=V(de,2),C=e=>{var t=ol(),n=B(z(t),!0);k(t),U(()=>Y(n,G(S))),J(e,t)};X(me,e=>{G(S)&&e(C)}),k(n),k(t),U(e=>{Y(i,G(d).modpackTitle),Y(o,G(d).modpackHint),Y(ue,G(d).generateIso),fe.disabled=e,Y(pe,G(d).modpackBuildBtn)},[()=>G(x)||!G(m).trim()||!G(_).trim()]),Ia(l,()=>G(m),e=>R(m,e)),Ia(f,()=>G(h),e=>R(h,e)),Ia(te,()=>G(g),e=>R(g,e)),Ia(re,()=>G(_),e=>R(_,e)),Ia(ae,()=>G(v),e=>R(v,e)),Ea(se,()=>G(y),e=>R(y,e)),La(le,()=>G(b),e=>R(b,e)),K(`click`,fe,()=>void ee()),J(e,t)};X(li,e=>{G(f)===`build`?e(ui):G(f)===`verify`?e(di,1):G(f)===`supplement`?e(fi,2):G(f)===`modpack`&&e(pi,3)});var mi=V(li,2),hi=e=>{var t=ul(),n=z(t),r=z(n),i=z(r),a=B(i,!0),o=V(i,2);k(r);var s=V(r,2),c=z(s),l=B(c,!0),u=V(c,2),f=z(u),p=B(f,!0),m=V(f,2),h=B(m,!0),g=V(m,2),_=B(g,!0);k(u),k(s),k(n),k(t),U(()=>{$(t,`aria-label`,G(d).closeProjectTitle),Y(a,G(d).closeProjectTitle),$(o,`aria-label`,G(d).closePreview),Y(l,G(d).closeProjectBody),f.disabled=G(he),Y(p,G(d).saveAndCloseBtn),Y(h,G(d).closeWithoutSavingBtn),Y(_,G(d).cancelBtn)}),K(`click`,t,e=>{e.target===e.currentTarget&&R(_e,!1)}),K(`click`,o,()=>R(_e,!1)),K(`click`,f,()=>void Tr()),K(`click`,m,wr),K(`click`,g,()=>R(_e,!1)),J(e,t)};X(mi,e=>{G(_e)&&e(hi)});var gi=V(mi,2),_i=e=>{var t=fl(),n=z(t),r=z(n),i=z(r),a=B(i,!0),o=V(i,2);k(r);var s=V(r,2),c=z(s),l=B(c,!0),u=V(c,2),f=z(u),p=e=>{var t=dl(),n=B(t);U(()=>Y(n,`${G(d).downloadAllTrailersBtn??``} (${G(ze).length??``})`)),K(`click`,t,Zn),J(e,t)};X(f,e=>{G(dn)&&e(p)});var m=V(f,2),h=B(m,!0),g=V(m,2),_=B(g);k(u),k(s),k(n),k(t),U(()=>{$(t,`aria-label`,G(mn)),Y(a,G(mn)),$(o,`aria-label`,G(d).closePreview),Y(l,G(hn)),Y(h,G(d).chooseTrailersBtn),Y(_,`${G(d).continueWithoutTrailersBtn??``} →`)}),K(`click`,t,e=>{e.target===e.currentTarget&&R(Xe,!1)}),K(`click`,o,()=>R(Xe,!1)),K(`click`,m,Qn),K(`click`,g,$n),J(e,t)};X(gi,e=>{G(Xe)&&e(_i)});var vi=V(gi,2),yi=e=>{var t=pl(),n=z(t),r=z(n),i=z(r),a=z(i),o=B(a,!0),s=V(a,2),c=B(s,!0);k(i);var l=V(i,2);k(r);var u=B(V(r,2));k(n),k(t),U(()=>{$(t,`aria-label`,G(rt).title),Y(o,G(rt).title),$(s,`title`,G(rt).path),Y(c,G(rt).path),$(l,`aria-label`,G(d).closePreview),$(l,`title`,G(d).closePreview),$(u,`src`,G(rt).url),$(u,`alt`,G(rt).title)}),K(`click`,t,e=>{e.target===e.currentTarget&&ot()}),K(`click`,l,ot),J(e,t)};X(vi,e=>{G(rt)&&e(yi)});var bi=V(vi,2),xi=e=>{var t=_l(),n=fn(t),s=e=>{var t=ml(),n=B(V(z(t),2),!0);k(t),U(()=>{$(t,`title`,G(d).uxStudioTitle),Y(n,r?`${r.label}${r.sha?` · ${r.sha}`:``}`:G(d).uxStudioOpenBtn)}),K(`click`,t,()=>R(i,!G(i))),J(e,t)};X(n,e=>{G(o)&&e(s)});var l=V(n,2),u=e=>{var t=gl(),n=z(t),r=z(n),s=z(r),l=B(s,!0),u=B(V(s,2),!0);k(r);var f=V(r,2);k(n);var p=V(n,2),m=z(p),h=B(m,!0),g=V(m,2),_=B(g,!0);k(p);var v=V(p,2),y=z(v);Q(y);var b=B(V(y,2),!0);k(v);var x=V(v,2);ma(x,21,()=>Po,oa,(e,t)=>{var n=hl();let r;var i=B(n,!0);U(()=>{r=Z(n,1,`ux-scenario-btn svelte-1n46o8q`,null,r,{active:G(a)===G(t)}),Y(i,G(d)[`uxScenario_${G(t)}`]??G(t))}),K(`click`,n,()=>Er(G(t))),J(e,n)}),k(x),k(t),U(()=>{$(t,`aria-label`,G(d).uxStudioTitle),Y(l,G(d).uxStudioTitle),Y(u,G(d).uxStudioHint),$(f,`aria-label`,G(d).closePreview),Y(h,G(c)?G(d).uxStudioLinkCopied:G(d).uxStudioCopyLinkBtn),Y(_,G(d).uxStudioResetBtn),Y(b,G(d).uxStudioShowBadge)}),K(`click`,f,()=>R(i,!1)),K(`click`,m,Or),K(`click`,g,Dr),La(y,()=>G(o),e=>R(o,e)),J(e,t)};X(l,e=>{G(i)&&e(u)}),J(e,t)};X(bi,e=>{n&&e(xi)}),k(jr),U(()=>{Y(Ir,G(d).appTitle),Y(Lr,G(d).appSubtitle),Br=Z(zr,1,`svelte-1n46o8q`,null,Br,{active:G(f)===`build`}),Y(Vr,G(d).tabBuild),Ur=Z(Hr,1,`svelte-1n46o8q`,null,Ur,{active:G(f)===`supplement`}),Y(Wr,G(d).tabSupplement),Kr=Z(Gr,1,`svelte-1n46o8q`,null,Kr,{active:G(f)===`modpack`}),Y(qr,G(d).tabModpack),Yr=Z(Jr,1,`svelte-1n46o8q`,null,Yr,{active:G(f)===`verify`}),Y(Xr,G(d).tabVerify),ii=Z(ri,1,`svelte-1n46o8q`,null,ii,{active:G(u)===`es`}),oi=Z(ai,1,`svelte-1n46o8q`,null,oi,{active:G(u)===`en`})}),K(`click`,zr,()=>{R(f,`build`),R(w,null)}),K(`click`,Hr,()=>{R(f,`supplement`),R(w,null)}),K(`click`,Gr,()=>{R(f,`modpack`),R(w,null)}),K(`click`,Jr,()=>{R(f,`verify`),R(w,null)}),K(`click`,ri,()=>R(u,`es`)),K(`click`,ai,()=>R(u,`en`)),J(e,kr),qe()}Ni([`click`,`change`,`keydown`]);var bl=document.getElementById(`app`);bl&&qi(yl,{target:bl});