var Le=globalThis,Re=Le.ShadowRoot&&(Le.ShadyCSS===void 0||Le.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,bi=Symbol(),bs=new WeakMap,ce=class{constructor(l,t,e){if(this._$cssResult$=!0,e!==bi)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=l,this.t=t}get styleSheet(){let l=this.o,t=this.t;if(Re&&l===void 0){let e=t!==void 0&&t.length===1;e&&(l=bs.get(t)),l===void 0&&((this.o=l=new CSSStyleSheet).replaceSync(this.cssText),e&&bs.set(t,l))}return l}toString(){return this.cssText}},xs=c=>new ce(typeof c=="string"?c:c+"",void 0,bi),V=(c,...l)=>{let t=c.length===1?c[0]:l.reduce((e,i,s)=>e+(n=>{if(n._$cssResult$===!0)return n.cssText;if(typeof n=="number")return n;throw Error("Value passed to 'css' function must be a 'css' function result: "+n+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+c[s+1],c[0]);return new ce(t,c,bi)},ys=(c,l)=>{if(Re)c.adoptedStyleSheets=l.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of l){let e=document.createElement("style"),i=Le.litNonce;i!==void 0&&e.setAttribute("nonce",i),e.textContent=t.cssText,c.appendChild(e)}},xi=Re?c=>c:c=>c instanceof CSSStyleSheet?(l=>{let t="";for(let e of l.cssRules)t+=e.cssText;return xs(t)})(c):c;var{is:Yn,defineProperty:Zn,getOwnPropertyDescriptor:Kn,getOwnPropertyNames:Jn,getOwnPropertySymbols:Qn,getPrototypeOf:Xn}=Object,He=globalThis,vs=He.trustedTypes,ta=vs?vs.emptyScript:"",ea=He.reactiveElementPolyfillSupport,he=(c,l)=>c,yi={toAttribute(c,l){switch(l){case Boolean:c=c?ta:null;break;case Object:case Array:c=c==null?c:JSON.stringify(c)}return c},fromAttribute(c,l){let t=c;switch(l){case Boolean:t=c!==null;break;case Number:t=c===null?null:Number(c);break;case Object:case Array:try{t=JSON.parse(c)}catch{t=null}}return t}},ks=(c,l)=>!Yn(c,l),ws={attribute:!0,type:String,converter:yi,reflect:!1,useDefault:!1,hasChanged:ks};Symbol.metadata??=Symbol("metadata"),He.litPropertyMetadata??=new WeakMap;var lt=class extends HTMLElement{static addInitializer(l){this._$Ei(),(this.l??=[]).push(l)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(l,t=ws){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(l)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(l,t),!t.noAccessor){let e=Symbol(),i=this.getPropertyDescriptor(l,e,t);i!==void 0&&Zn(this.prototype,l,i)}}static getPropertyDescriptor(l,t,e){let{get:i,set:s}=Kn(this.prototype,l)??{get(){return this[t]},set(n){this[t]=n}};return{get:i,set(n){let a=i?.call(this);s?.call(this,n),this.requestUpdate(l,a,e)},configurable:!0,enumerable:!0}}static getPropertyOptions(l){return this.elementProperties.get(l)??ws}static _$Ei(){if(this.hasOwnProperty(he("elementProperties")))return;let l=Xn(this);l.finalize(),l.l!==void 0&&(this.l=[...l.l]),this.elementProperties=new Map(l.elementProperties)}static finalize(){if(this.hasOwnProperty(he("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(he("properties"))){let t=this.properties,e=[...Jn(t),...Qn(t)];for(let i of e)this.createProperty(i,t[i])}let l=this[Symbol.metadata];if(l!==null){let t=litPropertyMetadata.get(l);if(t!==void 0)for(let[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(let[t,e]of this.elementProperties){let i=this._$Eu(t,e);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(l){let t=[];if(Array.isArray(l)){let e=new Set(l.flat(1/0).reverse());for(let i of e)t.unshift(xi(i))}else l!==void 0&&t.push(xi(l));return t}static _$Eu(l,t){let e=t.attribute;return e===!1?void 0:typeof e=="string"?e:typeof l=="string"?l.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(l=>this.enableUpdating=l),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(l=>l(this))}addController(l){(this._$EO??=new Set).add(l),this.renderRoot!==void 0&&this.isConnected&&l.hostConnected?.()}removeController(l){this._$EO?.delete(l)}_$E_(){let l=new Map,t=this.constructor.elementProperties;for(let e of t.keys())this.hasOwnProperty(e)&&(l.set(e,this[e]),delete this[e]);l.size>0&&(this._$Ep=l)}createRenderRoot(){let l=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ys(l,this.constructor.elementStyles),l}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(l=>l.hostConnected?.())}enableUpdating(l){}disconnectedCallback(){this._$EO?.forEach(l=>l.hostDisconnected?.())}attributeChangedCallback(l,t,e){this._$AK(l,e)}_$ET(l,t){let e=this.constructor.elementProperties.get(l),i=this.constructor._$Eu(l,e);if(i!==void 0&&e.reflect===!0){let s=(e.converter?.toAttribute!==void 0?e.converter:yi).toAttribute(t,e.type);this._$Em=l,s==null?this.removeAttribute(i):this.setAttribute(i,s),this._$Em=null}}_$AK(l,t){let e=this.constructor,i=e._$Eh.get(l);if(i!==void 0&&this._$Em!==i){let s=e.getPropertyOptions(i),n=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:yi;this._$Em=i;let a=n.fromAttribute(t,s.type);this[i]=a??this._$Ej?.get(i)??a,this._$Em=null}}requestUpdate(l,t,e,i=!1,s){if(l!==void 0){let n=this.constructor;if(i===!1&&(s=this[l]),e??=n.getPropertyOptions(l),!((e.hasChanged??ks)(s,t)||e.useDefault&&e.reflect&&s===this._$Ej?.get(l)&&!this.hasAttribute(n._$Eu(l,e))))return;this.C(l,t,e)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(l,t,{useDefault:e,reflect:i,wrapped:s},n){e&&!(this._$Ej??=new Map).has(l)&&(this._$Ej.set(l,n??t??this[l]),s!==!0||n!==void 0)||(this._$AL.has(l)||(this.hasUpdated||e||(t=void 0),this._$AL.set(l,t)),i===!0&&this._$Em!==l&&(this._$Eq??=new Set).add(l))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let l=this.scheduleUpdate();return l!=null&&await l,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,s]of this._$Ep)this[i]=s;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[i,s]of e){let{wrapped:n}=s,a=this[i];n!==!0||this._$AL.has(i)||a===void 0||this.C(i,void 0,s,a)}}let l=!1,t=this._$AL;try{l=this.shouldUpdate(t),l?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(e){throw l=!1,this._$EM(),e}l&&this._$AE(t)}willUpdate(l){}_$AE(l){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(l)),this.updated(l)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(l){return!0}update(l){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(l){}firstUpdated(l){}};lt.elementStyles=[],lt.shadowRootOptions={mode:"open"},lt[he("elementProperties")]=new Map,lt[he("finalized")]=new Map,ea?.({ReactiveElement:lt}),(He.reactiveElementVersions??=[]).push("2.1.2");var wi=globalThis,$s=c=>c,Ne=wi.trustedTypes,_s=Ne?Ne.createPolicy("lit-html",{createHTML:c=>c}):void 0,ki="$lit$",dt=`lit$${Math.random().toFixed(9).slice(2)}$`,$i="?"+dt,ia=`<${$i}>`,Bt=document,ge=()=>Bt.createComment(""),me=c=>c===null||typeof c!="object"&&typeof c!="function",_i=Array.isArray,Es=c=>_i(c)||typeof c?.[Symbol.iterator]=="function",vi=`[ 	
\f\r]`,ue=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Cs=/-->/g,Fs=/>/g,Tt=RegExp(`>|${vi}(?:([^\\s"'>=/]+)(${vi}*=${vi}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ss=/'/g,As=/"/g,Ms=/^(?:script|style|textarea|title)$/i,Ci=c=>(l,...t)=>({_$litType$:c,strings:l,values:t}),p=Ci(1),A=Ci(2),br=Ci(3),et=Symbol.for("lit-noChange"),m=Symbol.for("lit-nothing"),Ds=new WeakMap,zt=Bt.createTreeWalker(Bt,129);function Ts(c,l){if(!_i(c)||!c.hasOwnProperty("raw"))throw Error("invalid template strings array");return _s!==void 0?_s.createHTML(l):l}var zs=(c,l)=>{let t=c.length-1,e=[],i,s=l===2?"<svg>":l===3?"<math>":"",n=ue;for(let a=0;a<t;a++){let r=c[a],d,o,h=-1,g=0;for(;g<r.length&&(n.lastIndex=g,o=n.exec(r),o!==null);)g=n.lastIndex,n===ue?o[1]==="!--"?n=Cs:o[1]!==void 0?n=Fs:o[2]!==void 0?(Ms.test(o[2])&&(i=RegExp("</"+o[2],"g")),n=Tt):o[3]!==void 0&&(n=Tt):n===Tt?o[0]===">"?(n=i??ue,h=-1):o[1]===void 0?h=-2:(h=n.lastIndex-o[2].length,d=o[1],n=o[3]===void 0?Tt:o[3]==='"'?As:Ss):n===As||n===Ss?n=Tt:n===Cs||n===Fs?n=ue:(n=Tt,i=void 0);let u=n===Tt&&c[a+1].startsWith("/>")?" ":"";s+=n===ue?r+ia:h>=0?(e.push(d),r.slice(0,h)+ki+r.slice(h)+dt+u):r+dt+(h===-2?a:u)}return[Ts(c,s+(c[t]||"<?>")+(l===2?"</svg>":l===3?"</math>":"")),e]},fe=class c{constructor({strings:l,_$litType$:t},e){let i;this.parts=[];let s=0,n=0,a=l.length-1,r=this.parts,[d,o]=zs(l,t);if(this.el=c.createElement(d,e),zt.currentNode=this.el.content,t===2||t===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(i=zt.nextNode())!==null&&r.length<a;){if(i.nodeType===1){if(i.hasAttributes())for(let h of i.getAttributeNames())if(h.endsWith(ki)){let g=o[n++],u=i.getAttribute(h).split(dt),f=/([.?@])?(.*)/.exec(g);r.push({type:1,index:s,name:f[2],strings:u,ctor:f[1]==="."?Oe:f[1]==="?"?je:f[1]==="@"?We:Lt}),i.removeAttribute(h)}else h.startsWith(dt)&&(r.push({type:6,index:s}),i.removeAttribute(h));if(Ms.test(i.tagName)){let h=i.textContent.split(dt),g=h.length-1;if(g>0){i.textContent=Ne?Ne.emptyScript:"";for(let u=0;u<g;u++)i.append(h[u],ge()),zt.nextNode(),r.push({type:2,index:++s});i.append(h[g],ge())}}}else if(i.nodeType===8)if(i.data===$i)r.push({type:2,index:s});else{let h=-1;for(;(h=i.data.indexOf(dt,h+1))!==-1;)r.push({type:7,index:s}),h+=dt.length-1}s++}}static createElement(l,t){let e=Bt.createElement("template");return e.innerHTML=l,e}};function Pt(c,l,t=c,e){if(l===et)return l;let i=e!==void 0?t._$Co?.[e]:t._$Cl,s=me(l)?void 0:l._$litDirective$;return i?.constructor!==s&&(i?._$AO?.(!1),s===void 0?i=void 0:(i=new s(c),i._$AT(c,t,e)),e!==void 0?(t._$Co??=[])[e]=i:t._$Cl=i),i!==void 0&&(l=Pt(c,i._$AS(c,l.values),i,e)),l}var Ie=class{constructor(l,t){this._$AV=[],this._$AN=void 0,this._$AD=l,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(l){let{el:{content:t},parts:e}=this._$AD,i=(l?.creationScope??Bt).importNode(t,!0);zt.currentNode=i;let s=zt.nextNode(),n=0,a=0,r=e[0];for(;r!==void 0;){if(n===r.index){let d;r.type===2?d=new Jt(s,s.nextSibling,this,l):r.type===1?d=new r.ctor(s,r.name,r.strings,this,l):r.type===6&&(d=new qe(s,this,l)),this._$AV.push(d),r=e[++a]}n!==r?.index&&(s=zt.nextNode(),n++)}return zt.currentNode=Bt,i}p(l){let t=0;for(let e of this._$AV)e!==void 0&&(e.strings!==void 0?(e._$AI(l,e,t),t+=e.strings.length-2):e._$AI(l[t])),t++}},Jt=class c{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(l,t,e,i){this.type=2,this._$AH=m,this._$AN=void 0,this._$AA=l,this._$AB=t,this._$AM=e,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let l=this._$AA.parentNode,t=this._$AM;return t!==void 0&&l?.nodeType===11&&(l=t.parentNode),l}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(l,t=this){l=Pt(this,l,t),me(l)?l===m||l==null||l===""?(this._$AH!==m&&this._$AR(),this._$AH=m):l!==this._$AH&&l!==et&&this._(l):l._$litType$!==void 0?this.$(l):l.nodeType!==void 0?this.T(l):Es(l)?this.k(l):this._(l)}O(l){return this._$AA.parentNode.insertBefore(l,this._$AB)}T(l){this._$AH!==l&&(this._$AR(),this._$AH=this.O(l))}_(l){this._$AH!==m&&me(this._$AH)?this._$AA.nextSibling.data=l:this.T(Bt.createTextNode(l)),this._$AH=l}$(l){let{values:t,_$litType$:e}=l,i=typeof e=="number"?this._$AC(l):(e.el===void 0&&(e.el=fe.createElement(Ts(e.h,e.h[0]),this.options)),e);if(this._$AH?._$AD===i)this._$AH.p(t);else{let s=new Ie(i,this),n=s.u(this.options);s.p(t),this.T(n),this._$AH=s}}_$AC(l){let t=Ds.get(l.strings);return t===void 0&&Ds.set(l.strings,t=new fe(l)),t}k(l){_i(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,e,i=0;for(let s of l)i===t.length?t.push(e=new c(this.O(ge()),this.O(ge()),this,this.options)):e=t[i],e._$AI(s),i++;i<t.length&&(this._$AR(e&&e._$AB.nextSibling,i),t.length=i)}_$AR(l=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);l!==this._$AB;){let e=$s(l).nextSibling;$s(l).remove(),l=e}}setConnected(l){this._$AM===void 0&&(this._$Cv=l,this._$AP?.(l))}},Lt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(l,t,e,i,s){this.type=1,this._$AH=m,this._$AN=void 0,this.element=l,this.name=t,this._$AM=i,this.options=s,e.length>2||e[0]!==""||e[1]!==""?(this._$AH=Array(e.length-1).fill(new String),this.strings=e):this._$AH=m}_$AI(l,t=this,e,i){let s=this.strings,n=!1;if(s===void 0)l=Pt(this,l,t,0),n=!me(l)||l!==this._$AH&&l!==et,n&&(this._$AH=l);else{let a=l,r,d;for(l=s[0],r=0;r<s.length-1;r++)d=Pt(this,a[e+r],t,r),d===et&&(d=this._$AH[r]),n||=!me(d)||d!==this._$AH[r],d===m?l=m:l!==m&&(l+=(d??"")+s[r+1]),this._$AH[r]=d}n&&!i&&this.j(l)}j(l){l===m?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,l??"")}},Oe=class extends Lt{constructor(){super(...arguments),this.type=3}j(l){this.element[this.name]=l===m?void 0:l}},je=class extends Lt{constructor(){super(...arguments),this.type=4}j(l){this.element.toggleAttribute(this.name,!!l&&l!==m)}},We=class extends Lt{constructor(l,t,e,i,s){super(l,t,e,i,s),this.type=5}_$AI(l,t=this){if((l=Pt(this,l,t,0)??m)===et)return;let e=this._$AH,i=l===m&&e!==m||l.capture!==e.capture||l.once!==e.once||l.passive!==e.passive,s=l!==m&&(e===m||i);i&&this.element.removeEventListener(this.name,this,e),s&&this.element.addEventListener(this.name,this,l),this._$AH=l}handleEvent(l){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,l):this._$AH.handleEvent(l)}},qe=class{constructor(l,t,e){this.element=l,this.type=6,this._$AN=void 0,this._$AM=t,this.options=e}get _$AU(){return this._$AM._$AU}_$AI(l){Pt(this,l)}},Bs={M:ki,P:dt,A:$i,C:1,L:zs,R:Ie,D:Es,V:Pt,I:Jt,H:Lt,N:je,U:We,B:Oe,F:qe},sa=wi.litHtmlPolyfillSupport;sa?.(fe,Jt),(wi.litHtmlVersions??=[]).push("3.3.3");var Ps=(c,l,t)=>{let e=t?.renderBefore??l,i=e._$litPart$;if(i===void 0){let s=t?.renderBefore??null;e._$litPart$=i=new Jt(l.insertBefore(ge(),s),s,void 0,t??{})}return i._$AI(c),i};var Fi=globalThis,j=class extends lt{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let l=super.createRenderRoot();return this.renderOptions.renderBefore??=l.firstChild,l}update(l){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(l),this._$Do=Ps(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return et}};j._$litElement$=!0,j.finalized=!0,Fi.litElementHydrateSupport?.({LitElement:j});var na=Fi.litElementPolyfillSupport;na?.({LitElement:j});(Fi.litElementVersions??=[]).push("4.2.2");var Ge={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},wt=c=>(...l)=>({_$litDirective$:c,values:l}),vt=class{constructor(l){}get _$AU(){return this._$AM._$AU}_$AT(l,t,e){this._$Ct=l,this._$AM=t,this._$Ci=e}_$AS(l,t){return this.update(l,t)}update(l,t){return this.render(...t)}};var{I:aa}=Bs,Ls=c=>c;var Rs=()=>document.createComment(""),Qt=(c,l,t)=>{let e=c._$AA.parentNode,i=l===void 0?c._$AB:l._$AA;if(t===void 0){let s=e.insertBefore(Rs(),i),n=e.insertBefore(Rs(),i);t=new aa(s,n,c,c.options)}else{let s=t._$AB.nextSibling,n=t._$AM,a=n!==c;if(a){let r;t._$AQ?.(c),t._$AM=c,t._$AP!==void 0&&(r=c._$AU)!==n._$AU&&t._$AP(r)}if(s!==i||a){let r=t._$AA;for(;r!==s;){let d=Ls(r).nextSibling;Ls(e).insertBefore(r,i),r=d}}}return t},kt=(c,l,t=c)=>(c._$AI(l,t),c),ra={},Ue=(c,l=ra)=>c._$AH=l,Hs=c=>c._$AH,Ve=c=>{c._$AR(),c._$AA.remove()};var Ns=(c,l,t)=>{let e=new Map;for(let i=l;i<=t;i++)e.set(c[i],i);return e},Rt=wt(class extends vt{constructor(c){if(super(c),c.type!==Ge.CHILD)throw Error("repeat() can only be used in text expressions")}dt(c,l,t){let e;t===void 0?t=l:l!==void 0&&(e=l);let i=[],s=[],n=0;for(let a of c)i[n]=e?e(a,n):n,s[n]=t(a,n),n++;return{values:s,keys:i}}render(c,l,t){return this.dt(c,l,t).values}update(c,[l,t,e]){let i=Hs(c),{values:s,keys:n}=this.dt(l,t,e);if(!Array.isArray(i))return this.ut=n,s;let a=this.ut??=[],r=[],d,o,h=0,g=i.length-1,u=0,f=s.length-1;for(;h<=g&&u<=f;)if(i[h]===null)h++;else if(i[g]===null)g--;else if(a[h]===n[u])r[u]=kt(i[h],s[u]),h++,u++;else if(a[g]===n[f])r[f]=kt(i[g],s[f]),g--,f--;else if(a[h]===n[f])r[f]=kt(i[h],s[f]),Qt(c,r[f+1],i[h]),h++,f--;else if(a[g]===n[u])r[u]=kt(i[g],s[u]),Qt(c,i[h],i[g]),g--,u++;else if(d===void 0&&(d=Ns(n,u,f),o=Ns(a,h,g)),d.has(a[h]))if(d.has(a[g])){let b=o.get(n[u]),k=b!==void 0?i[b]:null;if(k===null){let y=Qt(c,i[h]);kt(y,s[u]),r[u]=y}else r[u]=kt(k,s[u]),Qt(c,i[h],k),i[b]=null;u++}else Ve(i[g]),g--;else Ve(i[h]),h++;for(;u<=f;){let b=Qt(c,r[f+1]);kt(b,s[u]),r[u++]=b}for(;h<=g;){let b=i[h++];b!==null&&Ve(b)}return this.ut=n,Ue(c,r),et}});var Ye=wt(class extends vt{constructor(){super(...arguments),this.key=m}render(c,l){return this.key=c,l}update(c,[l,t]){return l!==this.key&&(Ue(c),this.key=l),t}});var Is=V`
.app{--bg:#F3ECE0;--glow:#FCF7EE;--ink:#2A2019;--muted:#7A6B5A;--card:#FFFBF4;--line:#E2D5C1;--soft:#EDE3D3;--btn:#2A2019;--btnInk:#FBF6EE;--urg:#C2452F;--urgBg:#FFF0EA;
  position:relative;width:1280px;height:800px;overflow:hidden;font-family:'DM Sans',system-ui,sans-serif;color:var(--ink);background:radial-gradient(ellipse at 22% 38%,var(--glow) 0%,var(--bg) 58%);transition:background .6s,color .6s}
.app.dark{--bg:#12181C;--glow:#232C2C;--ink:#F1E8DA;--muted:#A3988A;--card:#1D2529;--line:#2F3A3F;--soft:#243035;--btn:#F1E8DA;--btnInk:#1A1F22;--urg:#FF8F6B;--urgBg:#2C1F1C}
.serif{font-family:'Instrument Serif',Georgia,serif;font-weight:400}
.eb{font:700 11px 'DM Sans',system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}
/* top strip */
.top{position:absolute;left:44px;right:44px;top:26px;height:64px;display:flex;align-items:center;gap:28px}
.clock{font:400 58px/1 'Instrument Serif',Georgia,serif;letter-spacing:-.01em}
.clock span{font:600 18px 'DM Sans',system-ui,sans-serif;color:var(--muted);margin-left:6px}
.date{font:500 16px 'DM Sans',system-ui,sans-serif;color:var(--muted);line-height:1.3}
.sep{width:1px;height:40px;background:var(--line)}
.wx{display:flex;align-items:baseline;gap:8px;font:500 16px 'DM Sans',system-ui,sans-serif;color:var(--muted)}
.wx b{font:400 34px 'Instrument Serif',Georgia,serif;color:var(--ink)}
.airok{color:#5E8A5A}.dark .airok{color:#ADDFB9}
.demo{margin-left:auto;display:flex;gap:8px}
.upc{margin-left:auto;min-width:0;max-width:470px;display:flex;flex-direction:column;align-items:flex-end;gap:3px;text-align:right}
.upc .eb{margin-bottom:1px}
.upc .ul{font:500 15px/1.3 'DM Sans',system-ui,sans-serif;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.upc .ul b{font-weight:700}
.upc .ul i{font-style:normal;color:var(--muted)}
.upc.ph .ul{color:var(--muted);white-space:normal;font-size:14px;max-width:330px}
.dbtn{height:44px;padding:0 14px;border-radius:22px;border:1px dashed var(--line);background:transparent;color:var(--muted);font:600 13px 'DM Sans',system-ui,sans-serif;cursor:pointer;white-space:nowrap}
.dbtn.on{border-style:solid;border-color:var(--ink);color:var(--ink)}
.ghost{height:44px;padding:0 14px;border-radius:22px;border:1px dashed var(--line);background:transparent;color:var(--muted);font:600 13px 'DM Sans',system-ui,sans-serif;cursor:pointer;white-space:nowrap}
.ghost.on{border-style:solid;border-color:var(--ink);color:var(--ink)}
/* stage */
.stage{position:absolute;left:44px;right:44px;top:118px;height:452px;display:flex;align-items:center;gap:34px}
.pikcol{width:300px;flex-shrink:0;display:flex;flex-direction:column;align-items:center}
.pikbtn{width:280px;height:280px;transition:width .4s,height .4s;padding:0;border:none;background:transparent;cursor:pointer;border-radius:50%}
.pikbtn:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
.pikname{display:flex;align-items:center;gap:10px;margin-top:4px}
.pikname b{font:400 34px 'Instrument Serif',Georgia,serif}
.pill{display:inline-block;border:1px solid var(--line);border-radius:100px;padding:5px 11px;font:700 10px 'DM Sans',system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);background:var(--card)}
.pill.alert{color:var(--urg);border-color:var(--urg)}
.mic{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;padding:0;border-radius:22px;border:1px solid var(--line);background:var(--card);color:var(--ink);font:600 14px 'DM Sans',system-ui,sans-serif;cursor:pointer}
.mic.off{border-color:var(--urg);color:var(--urg)}
.bubble{position:relative;flex:1;min-width:0;height:420px;box-sizing:border-box;padding:30px 36px 28px;border-radius:34px;background:var(--card);border:1px solid var(--line);box-shadow:0 30px 60px -30px rgba(80,55,30,.35);display:flex;flex-direction:column;transition:background .4s,border-color .4s}
.dark .bubble{box-shadow:0 30px 60px -30px rgba(0,0,0,.7)}
.bubble::before{content:"";position:absolute;left:-13px;top:150px;width:24px;height:24px;background:var(--card);border-left:1px solid var(--line);border-bottom:1px solid var(--line);transform:rotate(45deg);transition:background .4s,border-color .4s}
.bubble.urgent{background:var(--urgBg);border-color:var(--urg)}
.bubble.urgent::before{background:var(--urgBg);border-color:var(--urg)}
.btop{display:flex;align-items:center;gap:12px}
.pdots{display:flex;gap:6px;margin-left:4px}
.pdots i{width:7px;height:7px;border-radius:50%;background:var(--line);display:block}
.pdots i.on{background:var(--ink)}
.nav{margin-left:auto;display:flex;gap:8px}
.nbtn{width:44px;height:44px;border-radius:50%;border:1px solid var(--line);background:transparent;color:var(--ink);cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}
.nbtn.dim{opacity:.3;cursor:default}
.cat{display:flex;align-items:center;gap:8px;margin-top:26px}
.cd{width:10px;height:10px;border-radius:50%;display:block;background:#B7A58C}
.cd.plant{background:#6E9A68}.cd.weather{background:#5F94C4}.cd.bill{background:#D8953F}.cd.home{background:#8B76C9}.cd.package{background:#D07B5E}.cd.energy{background:#E0A93E}.cd.door{background:var(--urg)}.cd.air{background:#8D9C96}.cd.light{background:#E0A93E}.cd.water{background:#4F9BC4}
.utag{color:var(--urg)}
.btitle{font:400 46px/1.05 'Instrument Serif',Georgia,serif;letter-spacing:-.01em;margin:12px 0 0}
.bdetail{font:400 19px/1.5 'DM Sans',system-ui,sans-serif;color:var(--muted);margin:14px 0 0;max-width:640px}
.acts{display:flex;gap:12px;margin-top:auto}
.pbtn{height:56px;padding:0 26px;border-radius:28px;border:none;background:var(--btn);color:var(--btnInk);font:700 16px 'DM Sans',system-ui,sans-serif;cursor:pointer}
.urgent .pbtn{background:var(--urg);color:#fff}
.sbtn{height:56px;padding:0 24px;border-radius:28px;border:1px solid var(--line);background:transparent;color:var(--ink);font:600 16px 'DM Sans',system-ui,sans-serif;cursor:pointer}
.peek{margin-left:auto;max-width:340px;min-width:0;display:flex;align-items:center;gap:10px;height:56px;padding:0 20px;border-radius:28px;border:1px solid var(--line);background:transparent;color:var(--muted);font:500 15px 'DM Sans',system-ui,sans-serif;cursor:pointer;white-space:nowrap}
.peek .pt{overflow:hidden;text-overflow:ellipsis;color:var(--ink)}
.peek:hover{border-color:var(--muted)}
.urgent .peek{display:none}
.q{font:italic 400 30px/1.2 'Instrument Serif',Georgia,serif;color:var(--muted);margin:26px 0 0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;flex:none}
.ans{font:400 40px/1.15 'Instrument Serif',Georgia,serif;margin:18px 0 0;min-height:0;overflow-y:auto;overflow-wrap:anywhere}
.ans.s2{font-size:33px}
.ans.s3{font-size:27px;line-height:1.2}
.ans.s4{font-size:23px;line-height:1.25}
.wait{font:600 13px 'DM Sans',system-ui,sans-serif;color:var(--muted)}
/* pebbles */
.pebs{position:absolute;left:44px;right:44px;top:598px;height:166px;display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:14px}
.peb{min-width:0}
.pebs.five .pv{font-size:44px}
.pebs.six{gap:10px}.pebs.six .peb{padding:16px 16px}.pebs.six .pv{font-size:38px}.pebs.six .ps{font-size:13px}
.peb.outab{cursor:default}.peb.outab.map{cursor:pointer;border-color:var(--muted)}.peb.outab .pv{font-size:40px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.peb .ps{overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.peb{box-sizing:border-box;padding:18px 20px;border-radius:28px;border:1px solid var(--line);background:var(--soft);color:var(--ink);text-align:left;cursor:pointer;font-family:inherit;display:flex;flex-direction:column;transition:background .4s,border-color .4s}
.peb:hover{border-color:var(--muted)}
.peb.out{border-color:var(--urg);background:var(--urgBg)}
.pv{font:400 50px/1 'Instrument Serif',Georgia,serif;margin-top:10px}
.pv small{font:500 15px 'DM Sans',system-ui,sans-serif;color:var(--muted);margin-left:6px}
.pv.dry{color:var(--urg)}
.ps{font:500 14px/1.35 'DM Sans',system-ui,sans-serif;color:var(--muted);margin-top:auto}
.mini{display:flex;align-items:center;gap:6px;margin-top:10px}
.mini b{width:8px;height:8px;border-radius:50%;display:block}
.dots{flex:1;display:flex;justify-content:space-between;padding:0 3px}
.dots i{width:4px;height:4px;border-radius:50%;background:var(--line);display:block}
.dots.on i{background:var(--w);animation:dot 1.2s ease-in-out infinite}
.dots.on i:nth-child(2){animation-delay:.2s}.dots.on i:nth-child(3){animation-delay:.4s}
.dots.on.rev i:nth-child(1){animation-delay:.4s}.dots.on.rev i:nth-child(3){animation-delay:0s}
@keyframes dot{0%,100%{opacity:.25;transform:scale(.8)}40%{opacity:1;transform:scale(1.4)}}

.pikbtn svg{transition:width .4s,height .4s}
.tmode .pikbtn{width:214px;height:214px}
.tmode .pikbtn svg{width:214px;height:214px}
.timers{display:flex;flex-direction:column;gap:10px;margin-top:12px;width:100%}
.tchip{display:flex;align-items:center;gap:12px;padding:8px 10px 8px 8px;border-radius:40px;background:var(--card);border:1px solid var(--line)}
.tchip svg{flex-shrink:0;transform:rotate(-90deg)}
.tr-bg{fill:none;stroke:var(--soft);stroke-width:6}
.tr-fg{fill:none;stroke:#E0A93E;stroke-width:6;stroke-linecap:round;stroke-dasharray:163.4;transition:stroke-dashoffset 1s linear}
.tt{flex:1;min-width:0;line-height:1}
.tt b{display:block;font:400 34px 'Instrument Serif',Georgia,serif;font-variant-numeric:tabular-nums}
.tt span{display:block;font:600 12px 'DM Sans',system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);margin-top:4px}
.tx{height:44px;min-width:44px;padding:0 14px;border-radius:22px;border:1px solid var(--line);background:transparent;color:var(--ink);font:700 14px 'DM Sans',system-ui,sans-serif;cursor:pointer}
.tchip.tdone{border-color:var(--urg);background:var(--urgBg);animation:tpulse 1s ease-in-out infinite}
.tchip.tdone .tr-fg{stroke:var(--urg)}
.tchip.tdone .tt b{color:var(--urg)}
.tchip.tdone .tx{background:var(--urg);border-color:var(--urg);color:#fff}
@keyframes tpulse{0%,100%{box-shadow:0 0 0 0 rgba(194,69,47,.0)}50%{box-shadow:0 0 0 8px rgba(194,69,47,.18)}}
.np{cursor:default;background:var(--card)}
.nphead{display:flex;align-items:center;gap:8px}
.eq{display:inline-flex;align-items:flex-end;gap:2px;height:12px}
.eq i{width:3px;height:4px;border-radius:1px;background:#E0A93E;display:block}
.eq.on i{animation:eq .9s ease-in-out infinite}
.eq.on i:nth-child(2){animation-delay:.2s}.eq.on i:nth-child(3){animation-delay:.45s}
@keyframes eq{0%,100%{height:4px}50%{height:12px}}
.npt{font:400 32px/1.05 'Instrument Serif',Georgia,serif;margin-top:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.npc{display:flex;gap:6px;margin-top:auto}
.nc{width:44px;height:44px;border-radius:22px;border:1px solid var(--line);background:transparent;color:var(--ink);font:600 18px/1 'DM Sans',system-ui,sans-serif;cursor:pointer;padding:0;display:flex;align-items:center;justify-content:center}
.nc.main{background:var(--btn);color:var(--btnInk);border-color:var(--btn)}
.cd.reminder{background:#C98A3A}
@media (prefers-reduced-motion: reduce){.eq i,.tchip.tdone{animation:none!important}}
.bbar{position:relative;display:block;height:8px;border-radius:8px;background:var(--line);overflow:hidden;margin-top:16px}
.bfill{position:absolute;left:0;top:0;bottom:0;border-radius:8px;background-color:#6E9A68;transition:width .6s}
.bfill.chg,.bfill.dis{background-image:linear-gradient(90deg,rgba(255,255,255,0) 0,rgba(255,255,255,.6) 50%,rgba(255,255,255,0) 100%);background-size:60px 100%;background-repeat:no-repeat;animation:shim 1.8s linear infinite}
.bfill.dis{animation-direction:reverse}
.bfill.out{background-color:var(--urg)}
@keyframes shim{from{background-position:-60px 0}to{background-position:calc(100% + 60px) 0}}
.gd{display:flex;gap:7px;margin-top:12px}
.gd i{width:16px;height:16px;border-radius:50%;display:block;background:#9BC096}
.dark .gd i{background:#3E5A44}
.gd i.dry{background:var(--urg)}
.gd i.wet{background:#8EC3CF}
.dark .gd i.wet{background:#2E4F4C}
/* sheets */
.scrim{position:absolute;inset:0;background:rgba(30,22,15,.38);z-index:20;animation:fade .3s ease-out;border:0;padding:0;cursor:pointer}
.dark .scrim{background:rgba(0,0,0,.55)}
.sheet{position:absolute;left:24px;right:24px;bottom:0;height:612px;z-index:21;box-sizing:border-box;padding:14px 36px 30px;border-radius:34px 34px 0 0;background:var(--card);border:1px solid var(--line);border-bottom:0;box-shadow:0 -20px 60px rgba(0,0,0,.25);display:flex;flex-direction:column;animation:up .38s cubic-bezier(.2,.8,.25,1)}
@keyframes up{0%{transform:translateY(100%)}100%{transform:none}}
@keyframes fade{0%{opacity:0}100%{opacity:1}}
.handle{width:56px;height:5px;border-radius:5px;background:var(--line);margin:0 auto 10px}
.shead{display:flex;align-items:center;gap:16px}
.stitle{font:400 44px/1 'Instrument Serif',Georgia,serif;margin:0}
.done{margin-left:auto;height:48px;padding:0 24px;border-radius:24px;border:none;background:var(--btn);color:var(--btnInk);font:700 15px 'DM Sans',system-ui,sans-serif;cursor:pointer}
.sbody{flex:1;min-height:0;display:grid;gap:22px;margin-top:22px}
/* energy sheet */
.esb{grid-template-columns:1fr 340px}
.ewin{border-radius:26px;background:#1C221E;display:flex;align-items:center;justify-content:center;overflow:hidden}
.ewin.out{box-shadow:inset 0 0 0 1.5px #C46A50}
.nlbl{fill:#CDBDA6;font:700 10.5px 'DM Sans',system-ui,sans-serif;letter-spacing:.1em}
.nval{fill:#FAEDD8;font:700 16px 'DM Sans',system-ui,sans-serif}
.hval{fill:#FFE1AA;font:700 19px 'DM Sans',system-ui,sans-serif}
.flow .wire{fill:none;stroke:#A59986;stroke-width:2;opacity:.3;stroke-dasharray:2 7;stroke-linecap:round}
.flow .pk{fill:none;stroke-linecap:round;stroke-width:5;stroke-dasharray:1 15;display:none}
.flow.on .wire{stroke:var(--w);opacity:.55;stroke-dasharray:none;stroke-width:2.4}
.flow.on .pk{display:inline;stroke:var(--w);animation:pkt 1.6s linear infinite;filter:drop-shadow(0 0 3px var(--w))}
.flow.on.rev .pk{animation-direction:reverse}
.w-sun{--w:#FFC580}.w-grid{--w:#A8C9D9}.w-bat{--w:#ADDFB9}
@keyframes pkt{to{stroke-dashoffset:-32}}
.moon,.cut{display:none}
.dark .sunic{display:none}.dark .moon{display:inline}
.out .cut{display:inline}
.out .gridnode{stroke:#FAA192;fill:#352A22}
.win{fill:#6B5240}
.dark .win{fill:#FFD28D;filter:drop-shadow(0 0 4px #FFC580)}
.stats{display:flex;flex-direction:column;gap:10px}
.lead{font:400 30px/1.12 'Instrument Serif',Georgia,serif}
.leadsub{font:400 15px/1.45 'DM Sans',system-ui,sans-serif;color:var(--muted);margin-top:4px}
.stat{display:flex;justify-content:space-between;align-items:center;padding:13px 0;border-bottom:1px solid var(--line);font:500 15px 'DM Sans',system-ui,sans-serif;color:var(--muted)}
.stat b{font:700 17px 'DM Sans',system-ui,sans-serif;color:var(--ink)}
.bigbtn{height:56px;border-radius:28px;border:none;background:var(--urg);color:#fff;font:700 16px 'DM Sans',system-ui,sans-serif;cursor:pointer;margin-top:6px}
.bigbtn.ink{background:var(--btn);color:var(--btnInk)}
/* plants sheet */
.psb{grid-template-columns:1fr 330px}
.plist{display:flex;flex-direction:column}
.prow{flex:1;display:grid;grid-template-columns:34px 1fr 210px 52px 76px 104px;align-items:center;gap:14px;border-bottom:1px solid var(--line)}
.prow:last-child{border-bottom:0}
.stopn{width:28px;height:28px;border-radius:50%;background:var(--urg);color:#fff;font:700 13px/28px 'DM Sans',system-ui,sans-serif;text-align:center}
.okdot{width:12px;height:12px;border-radius:50%;background:#9BC096;margin-left:8px}
.dark .okdot{background:#5E8A5A}
.wet .okdot{background:#8EC3CF}
.pname b{display:block;font:600 18px 'DM Sans',system-ui,sans-serif}
.pname span{display:block;font:400 13px 'DM Sans',system-ui,sans-serif;color:var(--muted);margin-top:2px}
.meter{position:relative;height:8px;border-radius:8px;background:var(--soft);overflow:hidden}
.mfill{position:absolute;left:0;top:0;bottom:0;border-radius:8px;background:#7FAE79;transition:width .6s}
.mtick{position:absolute;top:0;bottom:0;width:2px;background:var(--ink);opacity:.5}
.dry .mfill{background:var(--urg)}.wet .mfill{background:#6FB0C2}
.ppct{font:700 18px 'DM Sans',system-ui,sans-serif;text-align:right}
.pst{font:600 13px 'DM Sans',system-ui,sans-serif;color:var(--muted)}
.dry .ppct,.dry .pst{color:var(--urg)}
.wbtn{height:44px;border-radius:22px;border:none;background:var(--btn);color:var(--btnInk);font:700 14px 'DM Sans',system-ui,sans-serif;cursor:pointer}
.rcol{display:flex;flex-direction:column;gap:10px;padding:22px;border-radius:26px;background:var(--soft)}
.rstop{display:flex;align-items:center;gap:12px;font:600 16px 'DM Sans',system-ui,sans-serif}
.rstop .rp{margin-left:auto;font:500 14px 'DM Sans',system-ui,sans-serif;color:var(--muted)}
.note{font:400 13px/1.5 'DM Sans',system-ui,sans-serif;color:var(--muted);margin-top:auto}
/* home sheet */
.hsb{grid-template-columns:1.1fr 1.3fr 1fr}
.hpanel{padding:22px 24px;border-radius:26px;background:var(--soft);display:flex;flex-direction:column}
.thermo{display:flex;align-items:center;justify-content:center;gap:22px;margin:auto 0}
.tbtn{width:64px;height:64px;border-radius:50%;border:1px solid var(--line);background:var(--card);color:var(--ink);font:400 30px/1 'DM Sans',system-ui,sans-serif;cursor:pointer;padding:0}
.tset{font:400 96px/1 'Instrument Serif',Georgia,serif}
.csub{font:500 14px 'DM Sans',system-ui,sans-serif;color:var(--muted);text-align:center}
.lights{display:flex;flex-direction:column;gap:10px;margin-top:16px}
.lp{height:64px;border-radius:20px;border:1px solid var(--line);background:var(--card);color:var(--ink);font:600 17px 'DM Sans',system-ui,sans-serif;cursor:pointer;display:flex;align-items:center;gap:12px;padding:0 18px}
.lp i{width:14px;height:14px;border-radius:50%;background:var(--line);display:block}
.lp small{margin-left:auto;font:600 13px 'DM Sans',system-ui,sans-serif;color:var(--muted)}
.lights.many{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.lights.many .lp{height:50px;font-size:15px;padding:0 12px;gap:8px;border-radius:16px}
.lights.many .lp i{width:11px;height:11px;flex:none}
.lights.many .lp small{font-size:12px;white-space:nowrap}
.lp.on{border-color:#D8953F}
.lp.on i{background:#F0A54E;box-shadow:0 0 12px #F0A54E}
.zone{padding:12px 0;border-bottom:1px solid var(--line)}
.zone b{display:block;font:600 17px 'DM Sans',system-ui,sans-serif}
.zone span{display:block;font:400 14px 'DM Sans',system-ui,sans-serif;color:var(--muted);margin-top:3px}
.zbtn{margin-top:10px;height:44px;padding:0 18px;border-radius:22px;border:1px solid var(--line);background:var(--card);color:var(--ink);font:600 14px 'DM Sans',system-ui,sans-serif;cursor:pointer}
.cam{margin-top:auto;height:56px;border-radius:28px;border:none;background:var(--btn);color:var(--btnInk);font:700 15px 'DM Sans',system-ui,sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:10px}
.toast{position:absolute;left:50%;top:34px;transform:translateX(-50%);z-index:30;padding:13px 22px;border-radius:24px;background:var(--btn);color:var(--btnInk);font:600 14px 'DM Sans',system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.25);animation:toastin .35s ease-out;white-space:nowrap}
@keyframes toastin{0%{opacity:0;transform:translate(-50%,-10px)}100%{opacity:1;transform:translate(-50%,0)}}
.app.night{--bg:#0B0F12;--glow:#141B1E}
.night .pebs{opacity:.3}
.night .top{opacity:.55}
.night .pikbtn{transform:scale(.84)}
.pikbtn{transition:transform .6s}
.night .bubble:not(.urgent){opacity:.72}
.night .top .clock{color:var(--muted)}
.night .pik{filter:brightness(.8)}
@media (prefers-reduced-motion: reduce){.flow .pk,.dots i,.sheet,.scrim{animation:none!important}}
/* Pik */
.pik svg{display:block;overflow:visible}
.pik .ring{fill:none;stroke:#A99070;stroke-width:1.45;opacity:.58;transform-origin:128px 128px;transition:stroke .4s,opacity .4s,stroke-width .4s}
.pik .hs{stop-color:#A99070;transition:stop-color .5s}
.pik .mute,.pik .badge2{opacity:0;transition:opacity .4s}
.pik .light{transition:opacity .4s}
.pik .f{opacity:0;transition:opacity .28s}
.pik .body{transform-origin:128px 128px}
.pik .mouth{transform-origin:135px 145px}
.p-rest .f-rest,.p-listen .f-listen,.p-think .f-think,.p-speak .f-speak,.p-muted .f-muted,.p-alert .f-alert{opacity:1}
.p-listen .ring{stroke:#ADDFB9;stroke-width:2.4;opacity:.96;animation:pkPulse 1.8s ease-in-out infinite}
.p-listen .hs{stop-color:#ADDFB9}
.p-think .ring{stroke:#C1AFF6;opacity:.96;stroke-dasharray:1 9;stroke-linecap:round;animation:pkSpin 8s linear infinite}
.p-think .hs{stop-color:#C1AFF6}
.p-speak .ring{stroke:#FFD28D;stroke-width:2.4;opacity:.96}
.p-speak .hs{stop-color:#FFD28D}
.p-speak .body{animation:pkBob 1.6s ease-in-out infinite}
.p-speak .mouth{animation:pkTalk .34s ease-in-out infinite alternate}
.p-muted .ring{stroke:#A9AAA1;opacity:.96;stroke-dasharray:4 8}
.p-muted .hs{stop-color:#A9AAA1}
.p-muted .mute,.p-muted .badge2{opacity:1}
.p-muted .light{opacity:.4}
.p-alert .ring{stroke:#FF8F6B;stroke-width:2.8;opacity:1;animation:pkPulse 1.1s ease-in-out infinite}
.p-alert .hs{stop-color:#FF8F6B}
@keyframes pkPulse{0%,100%{transform:scale(1);opacity:.96}50%{transform:scale(1.045);opacity:.5}}
@keyframes pkSpin{to{transform:rotate(360deg)}}
@keyframes pkBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-2.5px)}}
@keyframes pkTalk{from{transform:scaleY(.35)}to{transform:scaleY(1.1)}}
@media (prefers-reduced-motion: reduce){.pik *{animation:none!important}}
`,Os=V`
:host{display:block;position:relative;z-index:0;isolation:isolate;width:1280px;height:800px;font-size:16px;font-weight:400;font-style:normal;line-height:normal;letter-spacing:normal;text-transform:none;text-align:start;white-space:normal}
`,js=V`
/* Phone layouts ("flow"): the same parts stacked so they fit a narrower screen.
   mid = an unfolded Galaxy Z Fold or a small tablet; narrow = a phone, or the Fold's cover screen. */
:host([flow]){width:100%;height:auto}
.app.flow{width:100%;height:auto;min-height:calc(100vh - 64px);box-sizing:border-box;padding:18px 18px 28px;display:flex;flex-direction:column;gap:18px;overflow:visible}
.flow .top{position:static;height:auto;flex-wrap:wrap;gap:8px 18px;pointer-events:auto}
.flow .clock{font-size:46px}
.flow .wx b{font-size:28px}
.flow .upc{margin-left:0;width:100%;align-items:flex-start;text-align:left;max-width:none}
.flow .upc.ph .ul{max-width:none}
.flow .stage{position:static;height:auto;gap:18px}
.flow .bubble{min-width:0;height:auto;min-height:280px;padding:22px 24px 22px}
.flow .btitle{font-size:36px}
.flow .bdetail{font-size:17px}
.flow .acts{flex-wrap:wrap;margin-top:22px}
.flow .peek{display:none}
.flow .pebs{position:static;height:auto;grid-auto-flow:row;grid-auto-columns:auto;grid-template-columns:repeat(3,minmax(0,1fr))}
.flow .peb{min-height:140px;min-width:0;overflow:hidden}
.flow .npc{flex-wrap:wrap}
.flow .pv{font-size:42px}
.flow .scrim{position:fixed}
.flow .sheet{position:fixed;left:0;right:0;bottom:0;height:auto;max-height:90vh;overflow-y:auto;padding:12px 18px 28px;border-radius:26px 26px 0 0}
.flow .stitle{font-size:34px}
.flow .sbody{grid-template-columns:1fr}
.flow .emap{width:100%;height:auto}
.flow .ewin{padding:10px}
.flow .prow{padding:10px 0;grid-template-columns:30px 1fr 120px 52px 92px;column-gap:10px}
.flow .prow .pst{display:none}
.flow .rcol .note{margin-top:12px}
.flow .thermo{margin:18px 0}
.flow .lights.many .lp{height:54px}
.flow .cam{margin-top:16px}
.flow .toast{position:fixed;top:18px;white-space:normal;max-width:86vw;text-align:center}
/* mid: Pik beside the bubble, three tiles across */
.mid .pikcol{width:200px}
.mid .pikbtn,.mid .tmode .pikbtn{width:180px;height:180px}
.mid .pikbtn svg,.mid .tmode .pikbtn svg{width:180px;height:180px}
.mid .hsb{grid-template-columns:1fr 1fr}
.mid .hsb .hpanel:last-child{grid-column:1 / -1}
/* narrow: one column, Pik small beside its name, two tiles across */
.narrow .stage{flex-direction:column;align-items:stretch}
.narrow .pikcol{width:auto;flex-direction:row;flex-wrap:wrap;align-items:center;gap:10px 14px}
.narrow .pikbtn,.narrow .tmode .pikbtn{width:92px;height:92px}
.narrow .pikbtn svg,.narrow .tmode .pikbtn svg{width:92px;height:92px}
.narrow .pikname{margin-top:0}
.narrow .timers{margin-top:0;flex:1 1 100%}
.narrow .bubble::before{display:none}
.narrow .bubble{min-height:240px;padding:20px}
.narrow .btitle{font-size:32px}
.narrow .nav .nbtn{width:40px;height:40px}
.narrow .pbtn,.narrow .sbtn{height:52px;padding:0 20px}
.narrow .pebs{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.narrow .np{grid-column:1 / -1}
.narrow .peb{min-height:124px;padding:14px 16px}
.narrow .pv{font-size:36px}
.narrow .clock{font-size:40px}
.narrow .sep{display:none}
.narrow .prow{grid-template-columns:28px 1fr 44px 84px}
.narrow .prow .meter{display:none}
.narrow .lights.many{grid-template-columns:1fr}

.scrim,.dark .scrim{background:transparent;animation:none}
.top{z-index:22;pointer-events:none}
.top .demo{pointer-events:auto}
@media (prefers-reduced-motion: reduce){.bfill{animation:none!important}}
`,Ws=V`
.pik svg{display:block;overflow:visible}
.pik .ring{fill:none;stroke:#A99070;stroke-width:1.45;opacity:.58;transform-origin:128px 128px;transition:stroke .4s,opacity .4s,stroke-width .4s}
.pik .hs{stop-color:#A99070;transition:stop-color .5s}
.pik .mute,.pik .badge2{opacity:0;transition:opacity .4s}
.pik .light{transition:opacity .4s}
.pik .f{opacity:0;transition:opacity .28s}
.pik .body{transform-origin:128px 128px}
.pik .mouth{transform-origin:135px 145px}
.p-rest .f-rest,.p-listen .f-listen,.p-think .f-think,.p-speak .f-speak,.p-muted .f-muted,.p-alert .f-alert{opacity:1}
.p-listen .ring{stroke:#ADDFB9;stroke-width:2.4;opacity:.96;animation:pkPulse 1.8s ease-in-out infinite}
.p-listen .hs{stop-color:#ADDFB9}
.p-think .ring{stroke:#C1AFF6;opacity:.96;stroke-dasharray:1 9;stroke-linecap:round;animation:pkSpin 8s linear infinite}
.p-think .hs{stop-color:#C1AFF6}
.p-speak .ring{stroke:#FFD28D;stroke-width:2.4;opacity:.96}
.p-speak .hs{stop-color:#FFD28D}
.p-speak .body{animation:pkBob 1.6s ease-in-out infinite}
.p-speak .mouth{animation:pkTalk .34s ease-in-out infinite alternate}
.p-muted .ring{stroke:#A9AAA1;opacity:.96;stroke-dasharray:4 8}
.p-muted .hs{stop-color:#A9AAA1}
.p-muted .mute,.p-muted .badge2{opacity:1}
.p-muted .light{opacity:.4}
.p-alert .ring{stroke:#FF8F6B;stroke-width:2.8;opacity:1;animation:pkPulse 1.1s ease-in-out infinite}
.p-alert .hs{stop-color:#FF8F6B}
@keyframes pkPulse{0%,100%{transform:scale(1);opacity:.96}50%{transform:scale(1.045);opacity:.5}}
@keyframes pkSpin{to{transform:rotate(360deg)}}
@keyframes pkBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-2.5px)}}
@keyframes pkTalk{from{transform:scaleY(.35)}to{transform:scaleY(1.1)}}
@media (prefers-reduced-motion: reduce){.pik *{animation:none!important}}
`;var Ht=class extends vt{constructor(l){if(super(l),this.it=m,l.type!==Ge.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(l){if(l===m||l==null)return this._t=void 0,this.it=l;if(l===et)return l;if(typeof l!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(l===this.it)return this._t;this.it=l;let t=[l];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};Ht.directiveName="unsafeHTML",Ht.resultType=1;var Q=wt(Ht);var be=class extends Ht{};be.directiveName="unsafeSVG",be.resultType=2;var qs=wt(be);var Gs=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" role="img" aria-label="Pik: Resting">
  <defs>
    <radialGradient id="restinghalo"><stop stop-color="#A99070" stop-opacity=".25"/><stop offset="1" stop-color="#A99070" stop-opacity="0"/></radialGradient>
    <linearGradient id="restingclay" x1=".14" y1=".03" x2=".79" y2=".95" gradientUnits="objectBoundingBox"><stop stop-color="#FFDF9B"/><stop offset=".52" stop-color="#F0AF64"/><stop offset="1" stop-color="#BD6A42"/></linearGradient>
    <linearGradient id="restingmutedglow" x1=".14" y1=".03" x2=".79" y2=".95"><stop stop-color="#CDC1A4"/><stop offset="1" stop-color="#9E846D"/></linearGradient>
    <radialGradient id="restinglight" cx=".28" cy=".15" r=".77"><stop stop-color="#FFF3C3" stop-opacity=".64"/><stop offset="1" stop-color="#FFF3C3" stop-opacity="0"/></radialGradient>
  </defs>
  <circle cx="128" cy="130" r="124" fill="url(#restinghalo)"/>
  <circle cx="128" cy="128" r="98" stroke="#A99070" stroke-width="1.45" opacity="0.58" fill="none" />
  <ellipse cx="129" cy="196" rx="52" ry="8" fill="#20160C" opacity=".28"/>
  <path d="M57 139C55 110 67 70 98 59c25-9 67-7 82 13 20 25 27 72 13 96-12 20-36 27-69 26-41 0-65-17-67-55Z" fill="url(#restingclay)" stroke="#FFDC9C" stroke-opacity=".53" stroke-width="1.2"/>
  <path d="M57 139C55 110 67 70 98 59c25-9 67-7 82 13 20 25 27 72 13 96-12 20-36 27-69 26-41 0-65-17-67-55Z" fill="url(#restinglight)" opacity="1"/>
  <path d="M82 99q11-24 30-27" fill="none" stroke="#FFF3C8" opacity=".58" stroke-width="3.2" stroke-linecap="round"/>
  <path d="M89 154l8 1m76-7 7-2" fill="none" stroke="#8B452E" stroke-opacity=".31" stroke-width="2" stroke-linecap="round"/>
  <g fill="none" stroke="#3B291C" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M101 135q11-10 22 0m23-2q11-10 22 0m-37 14q5 4 10-1"/></g>
  
</svg>`;var Us=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" role="img" aria-label="Pik: Listening">
  <defs>
    <radialGradient id="listeninghalo"><stop stop-color="#ADDFB9" stop-opacity=".25"/><stop offset="1" stop-color="#ADDFB9" stop-opacity="0"/></radialGradient>
    <linearGradient id="listeningclay" x1=".14" y1=".03" x2=".79" y2=".95" gradientUnits="objectBoundingBox"><stop stop-color="#FFDF9B"/><stop offset=".52" stop-color="#F0AF64"/><stop offset="1" stop-color="#BD6A42"/></linearGradient>
    <linearGradient id="listeningmutedglow" x1=".14" y1=".03" x2=".79" y2=".95"><stop stop-color="#CDC1A4"/><stop offset="1" stop-color="#9E846D"/></linearGradient>
    <radialGradient id="listeninglight" cx=".28" cy=".15" r=".77"><stop stop-color="#FFF3C3" stop-opacity=".64"/><stop offset="1" stop-color="#FFF3C3" stop-opacity="0"/></radialGradient>
  </defs>
  <circle cx="128" cy="130" r="124" fill="url(#listeninghalo)"/>
  <circle cx="128" cy="128" r="98" stroke="#ADDFB9" stroke-width="2.4" opacity="0.96" fill="none" />
  <ellipse cx="129" cy="196" rx="52" ry="8" fill="#20160C" opacity=".28"/>
  <path d="M57 139C55 110 67 70 98 59c25-9 67-7 82 13 20 25 27 72 13 96-12 20-36 27-69 26-41 0-65-17-67-55Z" fill="url(#listeningclay)" stroke="#FFDC9C" stroke-opacity=".53" stroke-width="1.2"/>
  <path d="M57 139C55 110 67 70 98 59c25-9 67-7 82 13 20 25 27 72 13 96-12 20-36 27-69 26-41 0-65-17-67-55Z" fill="url(#listeninglight)" opacity="1"/>
  <path d="M82 99q11-24 30-27" fill="none" stroke="#FFF3C8" opacity=".58" stroke-width="3.2" stroke-linecap="round"/>
  <path d="M89 154l8 1m76-7 7-2" fill="none" stroke="#8B452E" stroke-opacity=".31" stroke-width="2" stroke-linecap="round"/>
  <g fill="none" stroke="#3B291C" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="111" cy="130" rx="5" ry="9" fill="#3B291C" stroke="none"/><ellipse cx="155" cy="125" rx="5" ry="9" fill="#3B291C" stroke="none"/><path d="M131 144q6 5 12-1"/></g>
  
</svg>`;var Vs=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" role="img" aria-label="Pik: Thinking">
  <defs>
    <radialGradient id="thinkinghalo"><stop stop-color="#C1AFF6" stop-opacity=".25"/><stop offset="1" stop-color="#C1AFF6" stop-opacity="0"/></radialGradient>
    <linearGradient id="thinkingclay" x1=".14" y1=".03" x2=".79" y2=".95" gradientUnits="objectBoundingBox"><stop stop-color="#FFDF9B"/><stop offset=".52" stop-color="#F0AF64"/><stop offset="1" stop-color="#BD6A42"/></linearGradient>
    <linearGradient id="thinkingmutedglow" x1=".14" y1=".03" x2=".79" y2=".95"><stop stop-color="#CDC1A4"/><stop offset="1" stop-color="#9E846D"/></linearGradient>
    <radialGradient id="thinkinglight" cx=".28" cy=".15" r=".77"><stop stop-color="#FFF3C3" stop-opacity=".64"/><stop offset="1" stop-color="#FFF3C3" stop-opacity="0"/></radialGradient>
  </defs>
  <circle cx="128" cy="130" r="124" fill="url(#thinkinghalo)"/>
  <circle cx="128" cy="128" r="98" stroke="#C1AFF6" stroke-width="1.45" opacity="0.96" fill="none" stroke-dasharray="1 9" stroke-linecap="round"/>
  <ellipse cx="129" cy="196" rx="52" ry="8" fill="#20160C" opacity=".28"/>
  <path d="M57 139C55 110 67 70 98 59c25-9 67-7 82 13 20 25 27 72 13 96-12 20-36 27-69 26-41 0-65-17-67-55Z" fill="url(#thinkingclay)" stroke="#FFDC9C" stroke-opacity=".53" stroke-width="1.2"/>
  <path d="M57 139C55 110 67 70 98 59c25-9 67-7 82 13 20 25 27 72 13 96-12 20-36 27-69 26-41 0-65-17-67-55Z" fill="url(#thinkinglight)" opacity="1"/>
  <path d="M82 99q11-24 30-27" fill="none" stroke="#FFF3C8" opacity=".58" stroke-width="3.2" stroke-linecap="round"/>
  <path d="M89 154l8 1m76-7 7-2" fill="none" stroke="#8B452E" stroke-opacity=".31" stroke-width="2" stroke-linecap="round"/>
  <g fill="none" stroke="#3B291C" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="117" cy="125" rx="4.5" ry="7" fill="#3B291C" stroke="none"/><ellipse cx="160" cy="120" rx="4.5" ry="7" fill="#3B291C" stroke="none"/><path d="M135 146l9-1"/></g>
  
</svg>`;var Ys=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" role="img" aria-label="Pik: Speaking">
  <defs>
    <radialGradient id="speakinghalo"><stop stop-color="#FFD28D" stop-opacity=".25"/><stop offset="1" stop-color="#FFD28D" stop-opacity="0"/></radialGradient>
    <linearGradient id="speakingclay" x1=".14" y1=".03" x2=".79" y2=".95" gradientUnits="objectBoundingBox"><stop stop-color="#FFDF9B"/><stop offset=".52" stop-color="#F0AF64"/><stop offset="1" stop-color="#BD6A42"/></linearGradient>
    <linearGradient id="speakingmutedglow" x1=".14" y1=".03" x2=".79" y2=".95"><stop stop-color="#CDC1A4"/><stop offset="1" stop-color="#9E846D"/></linearGradient>
    <radialGradient id="speakinglight" cx=".28" cy=".15" r=".77"><stop stop-color="#FFF3C3" stop-opacity=".64"/><stop offset="1" stop-color="#FFF3C3" stop-opacity="0"/></radialGradient>
  </defs>
  <circle cx="128" cy="130" r="124" fill="url(#speakinghalo)"/>
  <circle cx="128" cy="128" r="98" stroke="#FFD28D" stroke-width="2.4" opacity="0.96" fill="none" />
  <ellipse cx="129" cy="196" rx="52" ry="8" fill="#20160C" opacity=".28"/>
  <path d="M57 139C55 110 67 70 98 59c25-9 67-7 82 13 20 25 27 72 13 96-12 20-36 27-69 26-41 0-65-17-67-55Z" fill="url(#speakingclay)" stroke="#FFDC9C" stroke-opacity=".53" stroke-width="1.2"/>
  <path d="M57 139C55 110 67 70 98 59c25-9 67-7 82 13 20 25 27 72 13 96-12 20-36 27-69 26-41 0-65-17-67-55Z" fill="url(#speakinglight)" opacity="1"/>
  <path d="M82 99q11-24 30-27" fill="none" stroke="#FFF3C8" opacity=".58" stroke-width="3.2" stroke-linecap="round"/>
  <path d="M89 154l8 1m76-7 7-2" fill="none" stroke="#8B452E" stroke-opacity=".31" stroke-width="2" stroke-linecap="round"/>
  <g fill="none" stroke="#3B291C" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M101 130q10-10 20 0m26-4q10-10 20 0"/><ellipse cx="135" cy="145" rx="8" ry="6" fill="#3B291C" stroke="none"/></g>
  
</svg>`;var Si=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" role="img" aria-label="Pik: Mic off">
  <defs>
    <radialGradient id="mutedhalo"><stop stop-color="#A9AAA1" stop-opacity=".25"/><stop offset="1" stop-color="#A9AAA1" stop-opacity="0"/></radialGradient>
    <linearGradient id="mutedclay" x1=".14" y1=".03" x2=".79" y2=".95" gradientUnits="objectBoundingBox"><stop stop-color="#FFDF9B"/><stop offset=".52" stop-color="#F0AF64"/><stop offset="1" stop-color="#BD6A42"/></linearGradient>
    <linearGradient id="mutedmutedglow" x1=".14" y1=".03" x2=".79" y2=".95"><stop stop-color="#CDC1A4"/><stop offset="1" stop-color="#9E846D"/></linearGradient>
    <radialGradient id="mutedlight" cx=".28" cy=".15" r=".77"><stop stop-color="#FFF3C3" stop-opacity=".64"/><stop offset="1" stop-color="#FFF3C3" stop-opacity="0"/></radialGradient>
  </defs>
  <circle cx="128" cy="130" r="124" fill="url(#mutedhalo)"/>
  <circle cx="128" cy="128" r="98" stroke="#A9AAA1" stroke-width="1.45" opacity="0.96" fill="none" stroke-dasharray="4 8"/>
  <ellipse cx="129" cy="196" rx="52" ry="8" fill="#20160C" opacity=".28"/>
  <path d="M57 139C55 110 67 70 98 59c25-9 67-7 82 13 20 25 27 72 13 96-12 20-36 27-69 26-41 0-65-17-67-55Z" fill="url(#mutedmutedglow)" stroke="#FFDC9C" stroke-opacity=".53" stroke-width="1.2"/>
  <path d="M57 139C55 110 67 70 98 59c25-9 67-7 82 13 20 25 27 72 13 96-12 20-36 27-69 26-41 0-65-17-67-55Z" fill="url(#mutedlight)" opacity="0.4"/>
  <path d="M82 99q11-24 30-27" fill="none" stroke="#FFF3C8" opacity=".58" stroke-width="3.2" stroke-linecap="round"/>
  <path d="M89 154l8 1m76-7 7-2" fill="none" stroke="#8B452E" stroke-opacity=".31" stroke-width="2" stroke-linecap="round"/>
  <g fill="none" stroke="#3B291C" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M103 134l17-2m28-2 17-2m-34 18 9-1"/></g>
  <g transform="translate(203 187)"><circle r="22" fill="#242925" stroke="#A9AAA1"/><path d="M-10-10 10 10M-4-5v-3a4 4 0 0 1 8 0v7M-8-1v1a8 8 0 0 0 14 5M0 8v4" fill="none" stroke="#F0E8D9" stroke-width="2" stroke-linecap="round"/></g>
</svg>`;function xe(c,l){let t=c.match(/<g fill="none" stroke="#3B291C"[^>]*>([\s\S]*?)<\/g>/);if(!t)throw new Error(`pik-house-card: couldn't find the face in ${l}.svg`);return t[1]}function ha(c){let l=c.match(/<g transform="translate\(203 187\)">([\s\S]*?)<\/g>/);if(!l)throw new Error("pik-house-card: couldn't find the mic-off badge in muted.svg");return l[1]}var ua=xe(Ys,"speaking").replace("<ellipse ",'<ellipse class="mouth" '),ga='<ellipse cx="111" cy="129" rx="6" ry="10.5" fill="#3B291C" stroke="none"></ellipse><ellipse cx="155" cy="124" rx="6" ry="10.5" fill="#3B291C" stroke="none"></ellipse><path d="M103 111q8-5 15-2m30-5q8-3 15 2" stroke-width="3.5"></path><ellipse cx="134" cy="148" rx="4.5" ry="5.5" fill="#3B291C" stroke="none"></ellipse>',Ai="M57 139C55 110 67 70 98 59c25-9 67-7 82 13 20 25 27 72 13 96-12 20-36 27-69 26-41 0-65-17-67-55Z",ma=`<defs>
<radialGradient id="pkHalo"><stop class="hs" offset="0" stop-opacity=".25"></stop><stop class="hs" offset="1" stop-opacity="0"></stop></radialGradient>
<linearGradient id="pkClay" x1=".14" y1=".03" x2=".79" y2=".95"><stop offset="0" stop-color="#FFDF9B"></stop><stop offset=".52" stop-color="#F0AF64"></stop><stop offset="1" stop-color="#BD6A42"></stop></linearGradient>
<linearGradient id="pkMute" x1=".14" y1=".03" x2=".79" y2=".95"><stop offset="0" stop-color="#CDC1A4"></stop><stop offset="1" stop-color="#9E846D"></stop></linearGradient>
<radialGradient id="pkLight" cx=".28" cy=".15" r=".77"><stop offset="0" stop-color="#FFF3C3" stop-opacity=".64"></stop><stop offset="1" stop-color="#FFF3C3" stop-opacity="0"></stop></radialGradient>
</defs>
<circle cx="128" cy="130" r="124" fill="url(#pkHalo)"></circle>
<circle class="ring" cx="128" cy="128" r="98"></circle>
<ellipse class="pkshadow" cx="129" cy="196" rx="52" ry="8" fill="#20160C" opacity=".28"></ellipse>
<g class="pkme">
<g class="body">
<path d="${Ai}" fill="url(#pkClay)" stroke="#FFDC9C" stroke-opacity=".53" stroke-width="1.2"></path>
<path class="mute" d="${Ai}" fill="url(#pkMute)"></path>
<path class="light" d="${Ai}" fill="url(#pkLight)"></path>
<path d="M82 99q11-24 30-27" fill="none" stroke="#FFF3C8" opacity=".58" stroke-width="3.2" stroke-linecap="round"></path>
<path d="M89 154l8 1m76-7 7-2" fill="none" stroke="#8B452E" stroke-opacity=".31" stroke-width="2" stroke-linecap="round"></path>
<g fill="none" stroke="#3B291C" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
<g class="f f-rest">${xe(Gs,"resting")}</g>
<g class="f f-listen">${xe(Us,"listening")}</g>
<g class="f f-think">${xe(Vs,"thinking")}</g>
<g class="f f-speak">${ua}</g>
<g class="f f-muted">${xe(Si,"muted")}</g>
<g class="f f-alert">${ga}</g>
</g>
</g>
</g>
<g class="badge2" transform="translate(203 187)">${ha(Si)}</g>`;function at(c){return p`<svg viewBox="0 0 256 256" width="280" height="280" role="img" aria-label=${c}>${qs(ma)}</svg>`}var Zs=V`
:host{--bg:#F3ECE0;--glow:#FCF7EE;--ink:#2A2019;--muted:#7A6B5A;--card:#FFFBF4;--line:#E2D5C1;--soft:#EDE3D3;--btn:#2A2019;--btnInk:#FBF6EE;
--urg:#C2452F;--chk:#C98A3A;--chkBg:#FBF0DD;--done:#4F7A4A;--doneBg:#E4EEDD;--temp:#B5452F;--tempBg:#FBE7E1;
--smoker:#8C5A3C;--oven:#C2452F;--stove:#C98A3A;--prep:#5F7F96;--fridge:#4E8FB0}
*{box-sizing:border-box}
:host{display:block;height:calc(100vh - var(--header-height, 0px));overflow:hidden;position:relative;margin:0;background:radial-gradient(ellipse at 20% 0%,var(--glow) 0%,var(--bg) 60%) fixed;color:var(--ink);font-family:'DM Sans',system-ui,sans-serif}
button{font:inherit;color:inherit}
.serif{font-family:'Instrument Serif',Georgia,serif;font-weight:400}
.eb{font:700 11px/1.2 'DM Sans',system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
header{position:sticky;top:0;z-index:20;background:rgba(243,236,224,.92);backdrop-filter:blur(8px);border-bottom:1px solid var(--line)}
.hrow{display:flex;align-items:center;gap:22px;padding:14px 28px 10px;max-width:1280px;margin:0 auto}
.clock{font:400 44px/1 'Instrument Serif',Georgia,serif}
.clock small{font:500 15px 'DM Sans',sans-serif;color:var(--muted);margin-left:4px}
.title{display:flex;flex-direction:column;gap:2px}
.title b{font:600 17px 'DM Sans',sans-serif}
.count{margin-left:auto;text-align:right}
.count .big{font:400 30px/1 'Instrument Serif',Georgia,serif}
nav{display:flex;gap:6px;padding:0 28px 12px;max-width:1280px;margin:0 auto;overflow-x:auto}
nav button{height:40px;padding:0 18px;border-radius:20px;border:1px solid var(--line);background:var(--card);font-weight:600;font-size:14px;cursor:pointer;white-space:nowrap}
nav button.on{background:var(--btn);color:var(--btnInk);border-color:var(--btn)}
nav .badge{display:inline-block;min-width:20px;height:20px;line-height:20px;margin-left:6px;border-radius:10px;background:var(--urg);color:#fff;font-size:11px;text-align:center;padding:0 5px}
main{max-width:1280px;margin:0 auto;padding:22px 28px 140px}
.card{background:var(--card);border:1px solid var(--line);border-radius:26px;padding:22px 24px}
.grid2{display:grid;grid-template-columns:1.35fr 1fr;gap:20px}
.grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
h1,h2,h3{margin:0}
h2.serif{font-size:34px;line-height:1.1;margin:6px 0 14px}
h3{font:700 16px 'DM Sans',sans-serif;margin-bottom:8px}
p{line-height:1.5;margin:0 0 10px}
.muted{color:var(--muted)}
.pill{display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 10px;border-radius:12px;font:700 11px 'DM Sans',sans-serif;letter-spacing:.04em;background:var(--soft);color:var(--muted);white-space:nowrap}
.pill.a{background:#EBE3F4;color:#5E4D86}.pill.b{background:#E4ECDD;color:#4F6B45}.pill.ab{background:#F3E6CF;color:#8A6427}
.lane{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:6px;vertical-align:middle}
.l-smoker{background:var(--smoker)}.l-oven{background:var(--oven)}.l-stove{background:var(--stove)}.l-prep{background:var(--prep)}.l-fridge{background:var(--fridge)}
.btn{height:44px;padding:0 18px;border-radius:22px;border:1px solid var(--line);background:var(--card);font-weight:700;font-size:14px;cursor:pointer}
.btn.ink{background:var(--btn);color:var(--btnInk);border-color:var(--btn)}
.btn.sm{height:34px;padding:0 13px;font-size:13px;border-radius:17px}
.btn.chk{border-color:var(--chk);color:#8A5A1C;background:var(--chkBg)}
.btn.dn{border-color:var(--done);color:var(--done);background:var(--doneBg)}
.btn.tp{border-color:var(--temp);color:var(--temp);background:var(--tempBg)}
.flag{display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border-radius:14px;background:#FFF3E8;border:1px solid #F1D2B3;font-size:14px;line-height:1.4;margin-bottom:8px}
.flag b{color:#9A4E1A}
.flag.conf{background:#EEF3FA;border-color:#C9D8EA}.flag.conf b{color:#3A5F86}
.flag.safe{background:#FBEDEA;border-color:#EFC7BE}.flag.safe b{color:var(--urg)}
.task{display:grid;grid-template-columns:78px 1fr auto;gap:14px;align-items:start;padding:14px 0;border-bottom:1px solid var(--line)}
.task:last-child{border-bottom:0}
.task .t{font:700 15px 'DM Sans',sans-serif;font-variant-numeric:tabular-nums;padding-top:2px}
.task .w{font-size:16px;line-height:1.4}
.task .w small{display:block;color:var(--muted);font-size:13px;margin-top:4px}
.task .acts{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;max-width:300px}
.task.done .w{color:var(--muted);text-decoration:line-through;text-decoration-color:var(--line)}
.task.now{background:linear-gradient(90deg,#FFF6E6,transparent);margin:0 -12px;padding:14px 12px;border-radius:14px}
.tick{width:30px;height:30px;border-radius:50%;border:2px solid var(--line);background:var(--card);cursor:pointer;flex-shrink:0;display:grid;place-items:center;font-size:15px;color:#fff}
.tick.on{background:var(--done);border-color:var(--done)}
/* plan grid */
.daybar{display:flex;gap:8px;margin-bottom:16px;flex-wrap:wrap;align-items:center}
.planhead,.planrow{display:grid;grid-template-columns:70px repeat(4,1fr);gap:10px}
.planhead{position:sticky;top:-18px;z-index:5;background:var(--bg);padding:8px 0;border-bottom:1px solid var(--line)}
.planrow{padding:8px 0;border-bottom:1px dashed var(--line)}
.planrow .t{font:700 14px 'DM Sans',sans-serif;padding-top:8px;font-variant-numeric:tabular-nums}
.cell{display:flex;flex-direction:column;gap:6px}
.blk{border-radius:14px;padding:9px 11px;font-size:13.5px;line-height:1.35;background:var(--card);border:1px solid var(--line);border-left:5px solid var(--line);cursor:pointer}
.blk.done{opacity:.45;text-decoration:line-through}
.blk .who{float:right;margin-left:6px}
.blk.smoker{border-left-color:var(--smoker)}.blk.oven{border-left-color:var(--oven)}.blk.stove{border-left-color:var(--stove)}.blk.prep{border-left-color:var(--prep)}.blk.fridge{border-left-color:var(--fridge)}
.oventrack{display:flex;gap:0;margin:0 0 18px;border-radius:14px;overflow:hidden;border:1px solid var(--line)}
.oventrack div{padding:9px 10px;font-size:12.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;border-right:1px solid rgba(255,255,255,.6)}
/* recipes */
.rgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.rcard{text-align:left;cursor:pointer;background:var(--card);border:1px solid var(--line);border-radius:22px;padding:16px 16px 14px;display:flex;flex-direction:column;gap:8px;min-height:168px}
.rcard:hover{border-color:var(--ink)}
.rcard .n{font:400 30px/1 'Instrument Serif',Georgia,serif;color:var(--muted)}
.rcard .nm{font:600 16px/1.3 'DM Sans',sans-serif}
.rcard .tags{display:flex;gap:5px;flex-wrap:wrap;margin-top:auto}
.sheet{position:fixed;inset:0;z-index:40;background:rgba(42,32,25,.35);display:none}
.sheet.open{display:block}
.sheet .panel{position:absolute;left:50%;top:18px;bottom:0;transform:translateX(-50%);width:min(1240px,calc(100% - 24px));background:var(--card);border-radius:30px 30px 0 0;border:1px solid var(--line);overflow:auto;padding:24px 30px 120px}
.sheet .x{position:sticky;top:0;float:right;z-index:2}
.rdet{display:grid;grid-template-columns:380px 1fr;gap:26px}
.ing{list-style:none;margin:0;padding:0}
.ing li{display:grid;grid-template-columns:92px 1fr;gap:10px;padding:7px 0;border-bottom:1px solid var(--line);font-size:14.5px;line-height:1.35}
.ing li b{font-weight:700}
.ing li i{display:block;color:var(--muted);font-style:normal;font-size:12.5px}
.meta{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0}
.meta div{background:var(--soft);border-radius:14px;padding:10px 12px;font-size:13px}
.meta div b{display:block;font-size:15px;margin-top:2px}
.steps{list-style:none;margin:0;padding:0;counter-reset:s}
.steps li{display:grid;grid-template-columns:34px 1fr auto;gap:12px;padding:12px 0;border-bottom:1px solid var(--line);align-items:start}
.steps li .num{width:30px;height:30px;border-radius:50%;background:var(--soft);display:grid;place-items:center;font:700 13px 'DM Sans',sans-serif}
.steps li .tx{font-size:15.5px;line-height:1.45}
.steps li .tx small{display:block;color:var(--muted);font-size:12.5px;margin-top:3px}
.dayhd{margin:18px 0 4px}
/* cook mode */
.cook{display:grid;grid-template-columns:300px 1fr;gap:24px;min-height:520px}
.clist{display:flex;flex-direction:column;gap:4px;max-height:640px;overflow:auto}
.cstep{display:grid;grid-template-columns:28px 1fr;gap:10px;align-items:center;padding:8px 10px;border-radius:14px;background:none;border:0;text-align:left;cursor:pointer;color:var(--muted);font-size:14px}
.cstep .cn{width:26px;height:26px;border-radius:50%;border:1.5px solid var(--line);display:grid;place-items:center;font:700 12px 'DM Sans',sans-serif}
.cstep.now{background:var(--soft);color:var(--ink);font-weight:700}
.cstep.now .cn{background:var(--btn);border-color:var(--btn);color:var(--btnInk)}
.cstep.past{text-decoration:line-through;text-decoration-color:var(--line)}
.cnow{background:var(--soft);border-radius:26px;padding:28px 32px;display:flex;flex-direction:column;gap:16px}
.cbig{font:400 40px/1.12 'Instrument Serif',Georgia,serif;margin:0}
.cnav{display:flex;gap:12px;margin-top:auto}
.cnav .btn{height:56px;font-size:16px;flex:1}
.cnav .btn:first-child{flex:0 0 140px}
/* timers */
#timerbar{position:fixed;right:18px;bottom:18px;z-index:50;display:flex;flex-direction:column;gap:10px;align-items:flex-end;max-width:440px}
.tm{display:flex;align-items:center;gap:12px;padding:10px 10px 10px 16px;border-radius:22px;background:var(--card);border:2px solid var(--line);box-shadow:0 14px 34px -16px rgba(60,40,20,.45);min-width:320px}
.tm .k{font:800 10.5px 'DM Sans',sans-serif;letter-spacing:.1em;padding:4px 8px;border-radius:8px}
.tm.check{border-color:var(--chk)}.tm.check .k{background:var(--chkBg);color:#8A5A1C}
.tm.done{border-color:var(--done)}.tm.done .k{background:var(--doneBg);color:var(--done)}
.tm.temp{border-color:var(--temp)}.tm.temp .k{background:var(--tempBg);color:var(--temp)}
.tm .tl{font:700 24px 'DM Sans',sans-serif;font-variant-numeric:tabular-nums;min-width:74px}
.tm .lb{flex:1;font-size:13.5px;line-height:1.3;font-weight:600}
.tm.ring{animation:ring 1s ease-in-out infinite}
.tm.ring .tl{color:var(--urg)}
@keyframes ring{0%,100%{transform:translateX(0)}25%{transform:translateX(-3px)}75%{transform:translateX(3px)}}
.alert{position:fixed;left:50%;top:22px;transform:translateX(-50%);z-index:60;background:var(--btn);color:var(--btnInk);padding:16px 22px;border-radius:22px;display:none;align-items:center;gap:16px;box-shadow:0 20px 50px -20px rgba(0,0,0,.6);width:min(860px,calc(100vw - 40px))}
.alert.show{display:flex}
.alert ul{flex:1;margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:6px;font-size:16px;line-height:1.35}
.alert li{display:grid;grid-template-columns:72px 1fr auto;gap:12px;align-items:start}
.alert li b{font-variant-numeric:tabular-nums}
.alert li .btn{white-space:nowrap;margin-top:-4px}
.alert #alertOk{white-space:nowrap;align-self:flex-start;padding:10px 18px}
.alert li.k-task b{color:#F3D9A8}.alert li.k-temp b{color:#F2B8A8}.alert li.k-done b{color:#BFE3C4}
.sound{position:fixed;left:18px;bottom:18px;z-index:55;background:var(--card);border:2px solid var(--chk);border-radius:18px;padding:10px 14px;font-size:14px;font-weight:600;display:none;align-items:center;gap:10px;box-shadow:0 14px 34px -16px rgba(60,40,20,.45)}
.sound.show{display:flex}
.alert .btn{background:var(--btnInk);color:var(--ink)}
/* turkey */
.tstat{display:flex;align-items:center;gap:18px}
.tdot{width:64px;height:64px;border-radius:50%;display:grid;place-items:center;font:400 30px 'Instrument Serif',Georgia,serif;color:#fff;background:var(--muted);flex-shrink:0}
.tdot.ok{background:var(--done)}.tdot.warn{background:var(--chk)}.tdot.hot{background:var(--temp)}
.probe{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:14px 0}
.probe label{background:var(--soft);border-radius:18px;padding:12px 14px;font-size:13px;font-weight:600;color:var(--muted);display:flex;flex-direction:column;gap:6px}
.probe input{height:46px;border-radius:12px;border:1px solid var(--line);background:var(--card);font:700 22px 'DM Sans',sans-serif;padding:0 12px;width:100%}
.probe .last{font-size:12px;font-weight:500}
table{width:100%;border-collapse:collapse;font-size:14px}
th{text-align:left;font:700 11px 'DM Sans',sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);padding:8px 10px;border-bottom:1px solid var(--line)}
td{padding:9px 10px;border-bottom:1px solid var(--line);vertical-align:top;line-height:1.4}
.st{display:inline-block;padding:3px 9px;border-radius:9px;font:700 11px 'DM Sans',sans-serif;white-space:nowrap}
.st.ok{background:var(--doneBg);color:var(--done)}.st.chk{background:var(--chkBg);color:#8A5A1C}.st.miss{background:var(--tempBg);color:var(--urg)}.st.jc{background:#EEF3FA;color:#3A5F86}.st.no{background:var(--soft);color:var(--muted)}
.fh{display:flex;gap:14px;align-items:flex-start;padding:12px 0;border-bottom:1px solid var(--line)}
.fh .t{font:700 15px 'DM Sans',sans-serif;width:54px;flex-shrink:0;padding-top:4px;font-variant-numeric:tabular-nums}
.fh .w{flex:1;font-size:15.5px;line-height:1.4}
.fh.on .w{color:var(--muted);text-decoration:line-through}
.kv{display:grid;grid-template-columns:auto 1fr;gap:6px 14px;font-size:14px}
.kv b{white-space:nowrap}
.note{font-size:13px;color:var(--muted);line-height:1.45}
.brine td,.brine th{text-align:center}
@media (max-width:1000px){.grid2,.rdet,.cook{grid-template-columns:1fr}.rgrid{grid-template-columns:repeat(2,1fr)}.planhead,.planrow{grid-template-columns:56px repeat(4,1fr)}}
.toast{position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:70;background:var(--btn);color:var(--btnInk);padding:12px 20px;border-radius:18px;font-weight:600;box-shadow:0 14px 34px -16px rgba(0,0,0,.5)}
.wrap{min-height:100%}
.btick{display:block;margin-top:7px;height:26px;padding:0 10px;border-radius:13px;border:1px solid var(--line);background:var(--card);font:600 12px 'DM Sans',sans-serif;cursor:pointer}
.btick.on{background:var(--doneBg);border-color:var(--done);color:var(--done)}
.blk.done .btick{text-decoration:none}
/* ---------- one page (v3 design) ---------- */
.op{position:relative;height:100%;display:flex;flex-direction:column;overflow:hidden}
.op header{position:relative;flex:none}
.hd{height:74px;display:flex;align-items:center;gap:14px;padding:0 22px;border-bottom:1px solid var(--line);background:rgba(243,236,224,.95)}
.hd .clock{white-space:nowrap}
.ttl{display:flex;flex-direction:column;gap:3px;min-width:0;flex:1}
.ttl b{font:600 16px 'DM Sans',sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ttl span{font-size:13px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ringbar{flex:1;min-width:0;display:flex;align-items:center;gap:12px;background:var(--btn);color:var(--btnInk);border-radius:18px;padding:7px 8px 7px 16px;animation:rgp 1.2s ease-in-out infinite}
.ringbar b{color:#F3D9A8;font-variant-numeric:tabular-nums;white-space:nowrap}
.ringbar span{flex:1;font-size:14.5px;line-height:1.3;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.ringbar small{color:#E2CFB0;white-space:nowrap;font-size:12.5px}
.ringbar button{height:40px;padding:0 18px;border-radius:20px;border:0;background:var(--btnInk);color:var(--ink);font-weight:700;font-size:14px;white-space:nowrap;cursor:pointer}
@keyframes rgp{0%,100%{box-shadow:0 0 0 0 rgba(201,138,58,0)}50%{box-shadow:0 0 0 5px rgba(201,138,58,.45)}}
.tkb{display:flex;align-items:center;gap:10px;height:50px;padding:0 14px 0 8px;border-radius:25px;background:var(--card);border:1px solid var(--line);white-space:nowrap;cursor:pointer}
.tkb .dot{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;color:#fff;font:700 12px 'DM Sans',sans-serif}
.dot.hot{background:var(--temp)}.dot.warn{background:var(--chk)}.dot.ok{background:var(--done)}.dot.off{background:#9C8B78}
.tkb .t{display:flex;flex-direction:column;line-height:1.2;text-align:left}.tkb .t b{font-size:14px}.tkb .t span{font-size:12px;color:var(--muted)}
.ico{width:46px;height:46px;border-radius:23px;border:1px solid var(--line);background:var(--card);display:grid;place-items:center;font-size:18px;cursor:pointer;flex:none}
.ico.off{background:var(--soft);color:#9C8B78}
.ibtn{height:46px;padding:0 18px;border-radius:23px;border:1px solid var(--btn);background:var(--btn);color:var(--btnInk);font-weight:600;font-size:14px;white-space:nowrap;cursor:pointer;flex:none}
.cdn{text-align:right;white-space:nowrap}.cdn .big{font:400 30px/1 'Instrument Serif',Georgia,serif}
.stn{min-height:100px;display:grid;grid-template-columns:200px 250px 1fr;gap:10px;padding:10px 22px;flex:none;border-bottom:1px solid var(--line)}
.sn{border-radius:16px;background:var(--card);border:1px solid var(--line);border-left:5px solid var(--line);padding:9px 12px;display:flex;flex-direction:column;gap:3px;min-width:0;text-align:left}
.sn.smoker{border-left-color:var(--smoker)}.sn.oven{border-left-color:var(--oven)}
.sn.idle{opacity:.6;border-left-color:var(--line)}
.sn b{font-size:14.5px;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sn i{font-style:normal;font-size:12px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tp{font:700 12px 'DM Sans',sans-serif;color:var(--oven);letter-spacing:0;text-transform:none}
.stovebox{border-radius:16px;background:var(--card);border:1px solid var(--line);border-left:5px solid var(--stove);padding:8px 10px 8px 12px;display:flex;flex-direction:column;gap:5px;min-width:0}
.burners{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;flex:1}
.bn{display:flex;gap:7px;align-items:flex-start;border-radius:11px;padding:5px 7px;background:#F6EEE2;min-width:0}
.bn.free{background:transparent;border:1px dashed var(--line)}
.bn div{display:flex;flex-direction:column;min-width:0}
.bn b{font-size:13px;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bn i{font-style:normal;font-size:11px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bdy{flex:1;display:grid;grid-template-columns:1fr 330px;gap:18px;padding:14px 22px 10px;min-height:0}
.lc{display:flex;flex-direction:column;min-height:0;gap:8px}
.rc{display:flex;flex-direction:column;min-height:0;gap:12px}
.nowh{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.nowh h2{font-size:34px;margin:0;line-height:1;white-space:nowrap}
.prev{font-size:13px;color:var(--muted)}
.tlist{display:flex;flex-direction:column;gap:8px;overflow:auto;min-height:0;flex:1;padding-bottom:4px}
.tc{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:11px 12px 11px 14px;display:grid;grid-template-columns:76px 1fr auto;gap:12px;align-items:start}
.tc.due{background:linear-gradient(90deg,#FFF3DF,var(--card) 60%);border-color:#EBCB98}
.tc.ringing{border:2px solid var(--chk);animation:rgp 1.2s ease-in-out infinite}
.tc.done{opacity:.72;padding-top:6px;padding-bottom:6px;align-items:center}.tc.done .x{text-decoration:line-through;font-size:14.5px}.tc.done .meta{display:none}
/* time cells: .tt (the page's old .tm is the timer pill) */
.tc .tt{font:700 16px 'DM Sans',sans-serif;font-variant-numeric:tabular-nums;padding-top:2px}
.tc .x{font-size:17px;line-height:1.35}
.tc .meta{margin-top:6px;font-size:12.5px;color:var(--muted)}
.tc .acts{display:flex;gap:6px;align-items:center;flex-wrap:nowrap;max-width:none}
.sb{height:38px;padding:0 13px;border-radius:19px;border:1px solid var(--line);background:var(--card);font-weight:600;font-size:13px;white-space:nowrap;font-variant-numeric:tabular-nums;cursor:pointer}
.sb.chk{border-color:var(--chk);color:#8A5A1C;background:var(--chkBg)}.sb.dn{border-color:var(--done);color:var(--done);background:var(--doneBg)}.sb.tp{border-color:var(--temp);color:var(--temp);background:var(--tempBg)}
.sb.run{background:var(--btn);color:var(--btnInk);border-color:var(--btn)}
.sb.rang{background:var(--urg);color:#fff;border-color:var(--urg)}
.sb.ink{background:var(--btn);color:var(--btnInk);border-color:var(--btn)}
.tc .tick{width:38px;height:38px}
.tc.done .tick{width:30px;height:30px}
.how{grid-column:2 / 4;border-top:1px dashed var(--line);padding-top:10px;margin-top:2px;display:grid;grid-template-columns:1fr 260px;gap:18px}
.how p{margin:4px 0 0;font-size:15.5px;line-height:1.45}
.snav{display:flex;align-items:center;gap:8px;margin-top:10px;flex-wrap:wrap}
.pips{display:flex;gap:4px;margin-left:4px}.pips i{width:8px;height:8px;border-radius:50%;background:var(--line)}.pips i.on{background:var(--ink)}.pips i.past{background:#B8A58C}
.hing{max-height:190px;overflow:auto;border-left:1px solid var(--line);padding-left:14px}
.hing .ig{display:grid;grid-template-columns:auto 1fr;gap:3px 10px;font-size:13px;margin-top:5px}
.hing .ig b{white-space:nowrap;font-variant-numeric:tabular-nums}
.hing .ig .sec{grid-column:1 / 3;font:700 10px 'DM Sans',sans-serif;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);margin-top:4px}
.how .lnk{font-weight:700;font-size:13px;text-decoration:underline;cursor:pointer;display:inline-block;margin-top:8px;background:none;border:0;padding:0}
.nextbox{flex:none;border-top:1px solid var(--line);padding-top:6px}
.nx{display:grid;grid-template-columns:112px 1fr;gap:12px;align-items:center;padding:5px 14px;font-size:15px}
.nx .tt{font:700 14px 'DM Sans',sans-serif;color:var(--muted);font-variant-numeric:tabular-nums}
.nx span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.earl summary{font-size:13px;color:var(--muted);cursor:pointer;padding:0 2px}
.rcard2{background:var(--card);border:1px solid var(--line);border-radius:22px;padding:13px 16px}
.tgrid{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px}
.tnone{margin:6px 0 0;font:500 13px 'DM Sans',sans-serif;color:var(--muted)}
.tg{display:grid;grid-template-columns:1fr auto;gap:2px 6px;align-items:center;padding:6px 8px 6px 10px;border-radius:12px;background:#F6EEE2;min-width:0}
.tg.ring{background:var(--urg);color:#fff}
.tg .l{font-size:12.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;grid-column:1 / 3}
.tg .tl{font:700 19px 'DM Sans',sans-serif;font-variant-numeric:tabular-nums}
.tg .mini{display:flex;gap:4px;justify-content:flex-end}
.tg .mini button{height:26px;padding:0 8px;border-radius:13px;border:1px solid var(--line);background:#fff;color:var(--ink);font-size:11.5px;font-weight:600;cursor:pointer}
.tg .k{width:8px;height:8px;border-radius:50%;display:inline-block;margin-right:6px;vertical-align:middle}
.k.check{background:var(--chk)}.k.done{background:var(--done)}.k.temp{background:var(--temp)}.tg.ring .k{background:#fff}
.dcard{flex:1;min-height:0;display:flex;flex-direction:column}
.dlist{display:flex;flex-direction:column;margin-top:6px;overflow:auto;min-height:0}
.dr{display:grid;grid-template-columns:12px 1fr auto;gap:9px;align-items:center;padding:4px 2px;border-bottom:1px solid #F0E7DA;text-align:left;background:transparent;border-left:0;border-right:0;border-top:0;width:100%;cursor:pointer}
.dr:last-child{border-bottom:0}
.dr .sd{width:10px;height:10px;border-radius:50%}
.sd.wait{background:#D8C8B1}.sd.cold{background:var(--fridge)}.sd.act{background:var(--chk)}.sd.hot{background:var(--oven)}.sd.ok{background:var(--done)}
.dr b{font-size:13.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dr span{font-size:12.5px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:240px}
.dr span.g{color:var(--done);font-weight:700}.dr span.w{color:#8A5A1C;font-weight:700}
.dr.tky{background:#FFF6E8;border-radius:8px;box-shadow:0 0 0 4px #FFF6E8;margin:4px 0;border-bottom:0}.dr.tky span{font-weight:700;color:#8A5A1C}
.dr.grp span{white-space:normal;max-width:none}
.hotbtn{height:28px;padding:0 10px;border-radius:14px;border:1px solid var(--done);background:var(--doneBg);color:var(--done);font:700 12px 'DM Sans',sans-serif;cursor:pointer;white-space:nowrap}
.dkey{font-size:11.5px;color:var(--muted);margin-top:2px}
.rbn{height:56px;flex:none;display:flex;align-items:center;gap:14px;padding:0 22px;border-top:1px solid var(--line);background:rgba(243,236,224,.95)}
.rbn .days{display:flex;gap:4px}
.rbn .days button{height:32px;padding:0 12px;border-radius:16px;border:1px solid var(--line);background:var(--card);font-weight:600;font-size:12.5px;cursor:pointer}
.rbn .days button.on{background:var(--btn);color:var(--btnInk);border-color:var(--btn)}
.track{position:relative;flex:1;height:38px;cursor:pointer}
.track .ln{position:absolute;left:0;right:0;top:19px;height:2px;background:var(--line)}
.track .fh{position:absolute;top:13px;height:14px;background:#F3E0C2;border-radius:7px}
.track .hr{position:absolute;top:27px;font-size:10.5px;color:#9C8B78;transform:translateX(-50%);white-space:nowrap}
.track .d{position:absolute;top:14px;width:12px;height:12px;border-radius:50%;transform:translateX(-50%);border:2px solid var(--card)}
.d.smoker{background:var(--smoker)}.d.oven{background:var(--oven)}.d.stove{background:var(--stove)}.d.prep{background:var(--prep)}.d.fridge{background:var(--fridge)}
.d.past{opacity:.3}
.track .nowl{position:absolute;top:2px;bottom:0;width:2px;background:var(--urg)}
.track .nowl:before{content:'now';position:absolute;top:-2px;left:5px;font:700 10px 'DM Sans',sans-serif;color:var(--urg)}
.scrim2{position:absolute;inset:0;background:rgba(42,32,25,.35);z-index:38;border:0}
.psheet{position:absolute;left:30px;right:30px;top:20px;bottom:0;background:var(--card);border-radius:28px 28px 0 0;border:1px solid var(--line);z-index:40;padding:18px 26px 40px;display:flex;flex-direction:column;gap:12px;overflow:auto}
.seg{display:flex;gap:4px;background:var(--soft);border-radius:20px;padding:3px;align-self:flex-start;flex-wrap:wrap}
.seg button{height:34px;padding:0 16px;border:0;border-radius:17px;background:transparent;font-weight:600;font-size:13px;color:var(--muted);cursor:pointer}
.seg button.on{background:var(--card);color:var(--ink)}
.tpop{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(480px,calc(100% - 40px));max-height:calc(100% - 30px);overflow:auto;background:var(--card);border:1px solid var(--line);border-radius:24px;box-shadow:0 24px 60px -24px rgba(0,0,0,.45);z-index:40;padding:20px 22px 18px}
.tph{display:flex;align-items:flex-start;gap:14px}
.tph>div{flex:1;min-width:0}
.tph h3{margin:0;font-size:30px;font-weight:400;line-height:1.05}
.tph p{margin:4px 0 0;font-size:14px;color:var(--muted);line-height:1.35}
.tpn{margin:12px 0 0;font-size:13px;color:var(--muted);line-height:1.4;text-align:center}
.spots{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:16px}
.spots button{height:84px;border-radius:14px;border:1px solid var(--line);background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;cursor:pointer}
.spots button.on{border:2px solid var(--ink)}
.spots b{font:400 30px/1 'Instrument Serif',serif}.spots span{font-size:12px;color:var(--muted)}.spots .sp{font:600 13px 'DM Sans',sans-serif;color:var(--ink)}
.spots button.ok{background:var(--doneBg);border-color:var(--done)}
.entry{margin-top:10px;height:52px;border-radius:14px;background:var(--soft);display:flex;align-items:center;justify-content:center;font:700 26px 'DM Sans',sans-serif;font-variant-numeric:tabular-nums}
.pad{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px}
.pad button{height:52px;border-radius:14px;border:1px solid var(--line);background:#fff;font:600 20px 'DM Sans',sans-serif;cursor:pointer}
.pad button.go{background:var(--btn);color:var(--btnInk);border-color:var(--btn);font-size:17px}
.entry .muted{font:500 15px 'DM Sans',sans-serif}
:host([layout=echo]) .rbn{display:none}

.stp{grid-column:2 / 4;border-top:1px dashed var(--line);padding-top:8px;margin-top:-2px}
.stp .sh{display:flex;align-items:center;gap:8px;font:700 11px 'DM Sans',sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.stp .arr{margin-left:auto;display:flex;gap:6px}
.stp .ar{width:44px;height:36px;border-radius:18px;border:1px solid var(--line);background:var(--card);font:600 22px/1 'DM Sans',sans-serif;cursor:pointer;color:var(--ink)}
.stp .ar:disabled{opacity:.3;cursor:default}
.stp p{margin:6px 0 0;font-size:15.5px;line-height:1.45}
.dlink{border:0;background:none;padding:0;font:inherit;color:var(--ink);text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px;cursor:pointer}
span.dlink{text-decoration:none;cursor:default}
.tc .nm{display:flex;align-items:center;gap:10px;flex-wrap:wrap;font:700 19px/1.25 'DM Sans',sans-serif;min-height:36px}
.tc .nm .pips{display:inline-flex;gap:3px;align-items:center}.tc .nm .pips i{width:7px;height:7px;border-radius:50%;background:#E5D7C3}.tc .nm .pips i.past{background:#BFAE98}.tc .nm .pips i.part{background:#D9B98A}.tc .nm .pips i.on{background:var(--ink);width:9px;height:9px}
.tc .nm .arr{margin-left:auto;display:flex;gap:6px}.tc .nm .ar{width:44px;height:36px;border-radius:18px;border:1px solid var(--line);background:var(--card);font:600 22px/1 'DM Sans',sans-serif;cursor:pointer;color:var(--ink)}.tc .nm .ar:disabled{opacity:.3;cursor:default}
.rc3 .acts{align-self:start;padding-top:0}
.rc3 .stp{margin-top:0}
.tc .nm .sc{font:600 12px 'DM Sans',sans-serif;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.tc .nm+.x{margin-top:3px;font-size:15.5px;color:#4A3D31}
.tc .tt small{display:block;font:600 11px 'DM Sans',sans-serif;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);margin-top:3px}
.tc.ahead{background:repeating-linear-gradient(135deg,var(--card),var(--card) 12px,#FBF5EC 12px,#FBF5EC 24px);border-style:dashed}
.tc.done .nm{font-size:15px}.tc.done .nxt{margin-top:3px;font-size:13.5px;color:var(--muted)}
.tc.done.late{opacity:.8}.tc.done.late .x{text-decoration:none}
.stp .sh{min-height:36px}
.sb.set{border-color:var(--chk);color:#8A5A1C;background:var(--chkBg)}
details.settings{margin-top:22px}
details.settings summary{cursor:pointer;font-weight:600;color:var(--muted);font-size:14px}
details.settings .card{margin-top:10px;display:flex;flex-direction:column;gap:8px;max-width:640px}
details.settings p{margin:0}
details.settings textarea{width:100%;border-radius:14px;border:1px solid var(--line);padding:10px;font:12px monospace}
/* the step on the left, this step's ingredients in a column on the right */
.stp .sb2.two{display:grid;grid-template-columns:1fr 250px;gap:18px;align-items:start}
.stp .si{display:grid;grid-template-columns:auto 1fr;gap:3px 10px;align-content:start;font-size:13.5px;line-height:1.35;border-left:1px solid var(--line);padding-left:14px;margin-top:6px}
.stp .si b{font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap}
.tc.due .stp p{font-size:16px}
/* review 2: badges, estimates, reminders */
.tc .tt small.now{display:inline-block;margin-top:5px;padding:2px 9px;border-radius:10px;background:var(--btn);color:var(--btnInk);letter-spacing:.08em}
.tc .nm .est,.steps .est{font:600 12px 'DM Sans',sans-serif;font-style:normal;color:#6B5A48;background:var(--soft);border-radius:10px;padding:3px 9px;white-space:nowrap}
.tc.rem{padding-top:9px;padding-bottom:9px;align-items:center}.tc.rem .x{font-size:16.5px}
/* put on a burner / in the oven / on the smoker */
.pl{position:relative;width:46px;height:42px;border-radius:14px;border:1.5px solid var(--stove);background:var(--card);color:#8A5A1C;cursor:pointer;display:grid;place-items:center;padding:0;flex:none}
.pl svg{width:24px;height:24px}
.pl.on{background:var(--btn);border-color:var(--btn);color:var(--btnInk)}.pl.on .pn{background:#C9822F}
.pl.busy{border-color:var(--urg);color:var(--urg);background:#FFF1EC}.pl.busy .pn{background:#B9A48A}
.pl .bang{position:absolute;bottom:-6px;right:-6px;width:18px;height:18px;border-radius:50%;background:var(--urg);color:#fff;font:800 12px/18px 'DM Sans',sans-serif;text-align:center;border:2px solid var(--card)}
.bn.plan{background:transparent;border:1px dashed var(--stove);opacity:.75}.bn.plan b{font-style:italic;font-weight:600}
.bn.on{background:#F8E6CC}
.bn.clash{background:#FDE4DA;border:1px solid var(--urg)}.bn i.w{color:var(--urg);font-weight:700}
.sn b.pl8{font-style:italic;opacity:.65}
.bpick{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-top:14px}
.bpick button{position:relative;height:96px;border-radius:14px;border:1px solid var(--line);background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;cursor:pointer;padding:14px 4px 6px}
.bpick button:disabled{opacity:.55;cursor:default;background:var(--soft)}
.bpick b{font-size:14px}.bpick span{font-size:11.5px;color:var(--muted);text-align:center}
.tpop.pick{width:min(560px,calc(100% - 40px))}
/* one emblem everywhere: station icon + a notification-style number badge in the top-right corner */
.ic{position:relative;display:inline-grid;place-items:center;width:28px;height:28px;flex:none;color:var(--stove)}
.ic svg{width:100%;height:100%}
.ic .pn{position:absolute;top:-6px;right:-8px;min-width:17px;height:17px;border-radius:9px;background:#E5484D;color:#fff;font:700 10.5px/17px 'DM Sans',sans-serif;text-align:center;padding:0 4px;border:2px solid var(--card);box-sizing:border-box}
.pl .ic{width:26px;height:26px;color:inherit}
.pl .ic .pn{top:-14px;right:-16px;min-width:20px;height:20px;line-height:16px;font-size:11.5px}
.pl.busy .ic .pn{background:#B9A48A}
.pl .bang{bottom:-7px;right:-7px}
.bn{align-items:center}.bn .ic{width:26px;height:26px;margin:0 4px 0 1px}
.bn.free .ic{color:#C9B79E}.bn.plan .ic{opacity:.7}.bn.on .ic{color:#8A5A1C}.bn.on .ic .pn,.bn.clash .ic .pn{background:#E5484D}
.bn.free .ic .pn{background:#C9B79E}
.sn{flex-direction:row;align-items:center;gap:10px}.sn .snb{display:flex;flex-direction:column;gap:3px;min-width:0;flex:1}
.sn .ic{width:30px;height:30px}.sn.smoker .ic{color:var(--smoker)}.sn.oven .ic{color:var(--oven)}.sn.idle .ic{color:#C9B79E}
.bpick .ic{width:30px;height:30px;margin-bottom:4px}.bpick button:disabled .ic .pn{background:#B9A48A}
.pl.oven{border-color:var(--oven);color:var(--oven)}.pl.smoker{border-color:var(--smoker);color:var(--smoker)}
.pl.on.oven,.pl.on.smoker{background:var(--btn);border-color:var(--btn);color:var(--btnInk)}
.tc.done{align-items:start}.tc.done .tick{margin-top:2px}
/* polish: badge digits dead-center; card emblems look like the tiles (dashed = not on yet, warm amber = on) */
.ic .pn{display:flex;align-items:center;justify-content:center;width:17px;min-width:0;height:17px;padding:0;line-height:1;font-size:10.5px;font-variant-numeric:tabular-nums}
.pl .ic .pn{width:20px;height:20px;line-height:1;font-size:11.5px;top:-14px;right:-16px}
.pl{border-style:dashed;background:var(--card)}
.pl.on,.pl.on.oven,.pl.on.smoker{border-style:solid;background:#F8E6CC;border-color:#E3B474;color:#8A5A1C;box-shadow:0 0 0 3px #F6E1C2}
.pl.on.oven{color:var(--oven)}.pl.on.smoker{color:var(--smoker)}
.pl.busy{border-style:solid}
.pl .bang{display:flex;align-items:center;justify-content:center;line-height:1;padding:0}
.pl .ic .pn,.pl.on .ic .pn{background:#E5484D}.pl.busy .ic .pn{background:#B9A48A}
.pl.pre{opacity:.45;cursor:default}
.stp.car{display:grid;grid-template-columns:40px 1fr 40px;gap:12px;align-items:center}
.stp.car .ar{width:40px;height:56px;border-radius:14px;border:1px solid var(--line);background:var(--card);font:500 26px/1 'DM Sans',sans-serif;cursor:pointer;color:var(--ink);padding:0}
.stp.car .ar:disabled{opacity:.25;cursor:default}
.stp.car p.muted{color:var(--muted);font-size:14px}
/* rush-ready: focus mode, tips, day buttons in the header, slimmer dish list */
.bdy.fh{grid-template-columns:1fr 420px}
.bdy:not(.fh) .dkey{display:none}
.nowh .dayseg{margin-left:auto;display:flex;gap:4px}
.nowh .dayseg button{height:32px;padding:0 13px;border-radius:16px;border:1px solid var(--line);background:var(--card);font-weight:600;font-size:12.5px;cursor:pointer}
.nowh .dayseg button.on{background:var(--btn);color:var(--btnInk);border-color:var(--btn)}
.tc.cmp{align-items:center;padding-top:8px;padding-bottom:8px;cursor:pointer}
.tc.cmp .cl{display:flex;align-items:baseline;gap:10px;min-width:0}
.tc.cmp .cl b{font-size:17px;white-space:nowrap}
.tc.cmp .cl span{font-size:15px;color:#4A3D31;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;flex:1}
.tc.cmp .cl em{font-style:normal;color:var(--muted);font-size:14px}
.tc.cmp .cl .tipdot{font-style:normal;color:#B25A1C}
.tips{grid-column:2 / 4;display:flex;flex-direction:column;gap:6px;margin-top:-4px}
.tipq{align-self:flex-start;border:1px solid #EBCB98;background:#FFF6E8;color:#8A5A1C;border-radius:14px;padding:5px 12px;font-weight:600;font-size:13px;cursor:pointer}
.tipq.on{background:#FBE7C6}
.tipa{margin:0;font-size:14.5px;line-height:1.45;background:#FFF6E8;border-left:3px solid #E3B474;border-radius:0 10px 10px 0;padding:8px 12px}
/* time cell: the time, then its badge underneath, both flush left with room to breathe */
.tc .tt{display:flex;flex-direction:column;align-items:flex-start;gap:7px;padding-top:2px;line-height:1.15}
.tc .tt small{margin-top:0}
.tc .tt small.now{display:inline-flex;align-items:center;justify-content:center;height:20px;padding:0 9px;margin:0;border-radius:6px;font-size:10.5px;letter-spacing:.1em;line-height:1}
.tc.cmp{padding-top:12px;padding-bottom:12px;min-height:64px}
.tc.cmp .tt{gap:6px}
/* ===== design pass: calmer surfaces, one meaning per color, bigger step text ===== */
/* colors: amber = now / in progress, red = a problem, green = done. Nothing else carries meaning. */
.op{--amber:#C9822F;--amberInk:#7A4E17;--amberBg:#FBEBD3;--amberBg2:#FFF4E4;--shadow:0 1px 2px rgba(60,40,20,.06),0 3px 10px rgba(60,40,20,.05)}
/* cards: no outlines, soft shading; "now" cards are warm with an amber edge */
.tc{border:0;box-shadow:var(--shadow);border-radius:18px}
.tc.due{background:var(--amberBg2);border:0;box-shadow:inset 4px 0 0 var(--amber),var(--shadow)}
.tc.ahead{border:0;box-shadow:var(--shadow)}
.tc.done{box-shadow:none;background:rgba(255,255,255,.45)}
.tc.ringing{border:0;box-shadow:inset 0 0 0 2px var(--urg),var(--shadow)}
.stp{border-top:0;padding-top:4px}
.rcard2{border:0;box-shadow:var(--shadow)}
/* step text: the thing you read from the stove */
.tc.due .stp p,.tc.ahead .stp p{font-size:20px;line-height:1.45}
.tc.due .stp .si{font-size:15px}
.tc .nm{font-size:20px}
/* Now badge: amber, not black */
.tc .tt small.now{background:var(--amber);color:#fff}
/* Done button: as big as the timer button, green only because it means done */
.dbtn{height:42px;padding:0 16px;border-radius:21px;border:1.5px solid var(--done);background:#fff;color:var(--done);font:700 14px 'DM Sans',sans-serif;cursor:pointer;white-space:nowrap;flex:none}
.dbtn:active{background:var(--done);color:#fff}
.donetag{color:var(--done);font:700 13px 'DM Sans',sans-serif;white-space:nowrap}
.ubtn{height:32px;padding:0 12px;border-radius:16px;border:1px solid var(--line);background:#fff;color:var(--muted);font:600 12.5px 'DM Sans',sans-serif;cursor:pointer}
.tc.done .acts{gap:10px}
/* timer button: amber when set, amber filled while running, red when time's up */
.sb.set{border-color:var(--amber);color:var(--amberInk);background:#fff;height:42px;border-radius:21px;padding:0 15px;font-size:13.5px}
.sb.run{background:var(--amberBg);color:var(--amberInk);border-color:var(--amber);height:42px;border-radius:21px}
.sb.rang{height:42px;border-radius:21px}
.tc .acts{gap:8px}
/* the alarm bar is "now", so amber, not black */
.ringbar{background:var(--amberInk)}
/* header: Plan & recipes is a plain button; sound is a small button here, not a note over the cards */
.ibtn{background:#fff;color:var(--ink);border-color:var(--line)}
.sndb{height:40px;padding:0 14px;border-radius:20px;border:1px solid var(--line);background:#fff;color:var(--muted);font:600 13px 'DM Sans',sans-serif;cursor:pointer;white-space:nowrap;flex:none}
.sound{display:none!important}
.nowh .dayseg button{border:0;background:rgba(255,255,255,.7)}
.nowh .dayseg button.on{background:var(--amberBg);color:var(--amberInk)}
/* stations: shaded tiles, no edges; two lines each, readable */
.stn{border-bottom:0}
.sn,.stovebox{border:0;box-shadow:var(--shadow)}
.sn.idle{opacity:1}.sn.idle b{color:var(--muted)}
.sn .ic,.sn.smoker .ic,.sn.oven .ic{color:var(--amberInk)}.sn.idle .ic{color:#CDBBA2}
.tp{color:var(--amberInk)}
.sn i,.bn i{font-size:12.5px;line-height:1.3}
.bn{padding:7px 8px;border-radius:12px}
.bn.free{border:0;background:rgba(246,238,226,.55)}
.bn.free b{color:var(--muted);font-weight:600}
.bn.plan{border:1.5px dashed var(--amber);background:transparent;opacity:1}.bn.plan b{color:var(--amberInk)}
.bn.on{background:var(--amberBg)}
.bn.clash{background:#FDE4DA;border:0;box-shadow:inset 0 0 0 1.5px var(--urg)}
/* small status words: amber in progress, green done, nothing red unless it's a problem */
.sd.act,.sd.hot{background:var(--amber)}.sd.cold{background:#A99883}.sd.wait{background:#E3D6C3}
.dot.hot,.dot.warn{background:var(--amber)}
.k.check,.k.done,.k.temp{background:var(--amber)}
.dr span.w{color:var(--amberInk)}
/* dish list outside the final hour: a quiet reference, not a second to-do list */
.bdy:not(.fh) .dr b{font-weight:500;font-size:13px}
.bdy:not(.fh) .dr span{font-size:12px}
.bdy:not(.fh) .dr span.w{font-weight:600}
.bdy:not(.fh) .dr{border-bottom-color:#F4ECE0}
.dr.tky{background:var(--amberBg2);box-shadow:0 0 0 4px var(--amberBg2)}.dr.tky span{color:var(--amberInk)}
/* emblems follow the same colors */
.pl,.pl.oven,.pl.smoker{border-color:var(--amber);color:var(--amberInk)}
.pl.on,.pl.on.oven,.pl.on.smoker{background:var(--amberBg);border-color:var(--amber);color:var(--amberInk);box-shadow:0 0 0 3px #F6E1C2}
.pl.busy{border-color:var(--urg);color:var(--urg)}
.tipq{border:0;background:var(--amberBg)}
.tc.cmp .cl .tipdot{color:var(--amber)}
.nextbox{border-top:0}
.bdy.fh .dr span.w{font-size:12.5px;flex:none;line-height:1.3}
/* the tile's second line may wrap onto a second row rather than be cut off */
.sn i,.bn i{white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.tc .nm .clp{margin-left:auto;height:30px;padding:0 12px;border-radius:15px;border:1px solid var(--line);background:#fff;color:var(--muted);font:600 12.5px 'DM Sans',sans-serif;cursor:pointer}
.dbtn,.donetag{display:inline-flex;align-items:center;gap:7px}.pie{width:18px;height:18px;flex:none}
/* time column: day on its own line, time never splits; Fold sits with the card's buttons */
.tc{grid-template-columns:96px 1fr auto}
.tc .tt{gap:4px}
.tc .tt .dy{font:700 11.5px 'DM Sans',sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.tc .tt .hm{white-space:nowrap}
.tc .tt small{margin-top:3px}
.tc .acts .clp{width:34px;height:34px;border-radius:17px;border:1px solid var(--line);background:#fff;color:var(--muted);font:600 14px/1 'DM Sans',sans-serif;cursor:pointer;flex:none;margin:0 2px 0 0;padding:0}
.tc.cmp .cl em{font-size:15px;width:34px;text-align:center}
.donehd{margin:10px 2px 2px;font:700 11.5px 'DM Sans',sans-serif;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}
.tc.cmp .cl .stn2{font:600 12px 'DM Sans',sans-serif;font-style:normal;color:var(--muted);white-space:nowrap}
.tc.cmp{min-height:64px}
/* folded card: dish and step count on top, the step underneath */
.tc.cmp .cl{display:grid;grid-template-columns:1fr auto;grid-template-rows:auto auto;column-gap:12px;row-gap:5px;align-items:center;min-width:0}
.tc.cmp{padding-top:14px;padding-bottom:18px;min-height:76px}
.tc.cmp .cl .r1{display:flex;align-items:center;gap:10px;min-width:0}
.tc.cmp .cl .r1 b{font-size:17px;white-space:nowrap}
.tc.cmp .cl .sp{font:600 11.5px 'DM Sans',sans-serif;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);white-space:nowrap}
.tc.cmp .cl .r2{grid-column:1;font-size:15px;color:#4A3D31;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.tc.cmp .cl em{grid-column:2;grid-row:1 / 3}
.tipq .bp{font:700 10.5px 'DM Sans',sans-serif;letter-spacing:.08em;text-transform:uppercase;margin-right:8px;color:var(--amberInk);opacity:.8}
/* dish icons: same line style and amber as the station icons */
.rcard{position:relative}
.rcard .dic{position:absolute;top:16px;right:16px;width:30px;height:30px;color:var(--amberInk)}
.rcard .nm{padding-right:34px}
.dic svg{width:100%;height:100%;display:block}
.rhd{display:flex;align-items:center;gap:14px}.rhd .dic{width:38px;height:38px;color:var(--amberInk);flex:none}
/* Station tiles: one fact per line, never wrapped. */
.sn i,.bn i,.sn b,.bn b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;-webkit-line-clamp:unset}
.bn > div,.sn .snb{min-width:0}
@media (max-width:1500px){.stn{grid-template-columns:185px 215px 1fr}.bn .nxl{display:none}.bn{padding:7px 6px;gap:5px}.burners{gap:5px}}
@media (max-width:1200px){.stn{grid-template-columns:160px 210px 1fr;padding:10px 14px}.sn{padding:9px 9px}.sn i{font-size:11.5px}.bn i{font-size:11.5px}.bn .ic{width:22px;height:22px;margin:0 2px 0 0}.stovebox{padding:8px 8px 8px 10px}}
@media (max-width:1100px){.stn{grid-template-columns:150px 200px 1fr;gap:8px}.sn{gap:7px}.sn .ic{width:24px;height:24px}.bn i{font-size:10.5px}.bn b{font-size:12.5px}.burners{gap:4px}.bn{padding:6px 5px;gap:4px}.bn .ic{width:20px;height:20px}}
/* Running behind */
.ibtn.bh.on{background:var(--chkBg);border-color:var(--chk);color:#8A5A1C}
.tpop.behindp{width:min(620px,calc(100% - 40px))}
.behindp .eb{display:block;margin:14px 0 8px}
.behindp .chips{display:flex;flex-wrap:wrap;gap:8px}
.behindp .chip{height:42px;padding:0 16px;border-radius:21px;border:1px solid var(--line);background:#fff;font-weight:600;font-size:14px;cursor:pointer}
.behindp .chip.on{background:var(--btn);color:var(--btnInk);border-color:var(--btn)}
.behindp .bw{margin:16px 0 6px;font-size:15px;line-height:1.45}
.behindp .bnow{font-size:13px;color:var(--muted)}
.behindp .bfoot{display:flex;gap:10px;align-items:center;margin-top:12px}

/* The far view (layout: far): read from across the kitchen. Sized from the screen, not in pixels. */
.op.far{padding:calc(3*var(--u,1vh)) 4vw;gap:calc(2.5*var(--u,1vh));background:var(--bg)}
.far .fhead{display:flex;align-items:baseline;justify-content:space-between;flex:none}
.far .fclock{font:400 calc(13*var(--u,1vh))/1 'Instrument Serif',Georgia,serif}
.far .fclock small{font:600 calc(5*var(--u,1vh)) 'DM Sans',sans-serif;color:var(--muted);margin-left:1vw}
.far .fcd{text-align:right;display:flex;flex-direction:column}
.far .fcd span{font:700 calc(3*var(--u,1vh)) 'DM Sans',sans-serif;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}
.far .fcd b{font:400 calc(8*var(--u,1vh))/1 'Instrument Serif',Georgia,serif}
.far .fmain{flex:1;min-height:0;display:flex;flex-direction:column;gap:calc(2.5*var(--u,1vh));justify-content:safe center;overflow:hidden}
.far .fhead.sm .fclock{font-size:calc(9*var(--u,1vh))}.far .fhead.sm .fcd b{font-size:calc(6*var(--u,1vh))}
.far .fmain.two{gap:calc(2*var(--u,1vh))}.far .fmain.two .fitem{padding:calc(1.8*var(--u,1vh)) 3vw}.far .fmain.two .fl b{font-size:calc(7*var(--u,1vh))}.far .fmain.two .ft{font-size:calc(4.4*var(--u,1vh));-webkit-line-clamp:2}.far .fmain.two .fdone{height:calc(11*var(--u,1vh))}
.far .fitem{display:flex;align-items:center;gap:3vw;background:var(--card);border:2px solid var(--line);border-radius:calc(3*var(--u,1vh));padding:calc(2.5*var(--u,1vh)) 3vw}
.far .fl{flex:1;min-width:0;display:flex;flex-direction:column;gap:calc(1*var(--u,1vh))}
.far .flab{font:800 calc(3.6*var(--u,1vh)) 'DM Sans',sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--urg)}
.far .fl b{font:800 calc(9*var(--u,1vh))/1.05 'DM Sans',sans-serif}
.far .ft{font:600 calc(5.2*var(--u,1vh))/1.2 'DM Sans',sans-serif;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.far .fdone{flex:none;height:calc(14*var(--u,1vh));min-width:22vw;border-radius:calc(7*var(--u,1vh));border:0;background:var(--done);color:#fff;font:800 calc(6*var(--u,1vh)) 'DM Sans',sans-serif;cursor:pointer}
.far .fmore{font:700 calc(4*var(--u,1vh)) 'DM Sans',sans-serif;color:var(--muted);text-align:center}
.far .fthen{flex:none;display:flex;gap:4vw;font:600 calc(4.4*var(--u,1vh)) 'DM Sans',sans-serif;color:var(--muted);white-space:nowrap;overflow:hidden}
.far .fthen b{color:var(--ink)}
.far .fthen .eb2{font:800 calc(3.2*var(--u,1vh)) 'DM Sans',sans-serif;letter-spacing:.1em;text-transform:uppercase;align-self:center}
.far .fbot{flex:none;display:flex;gap:2vw;align-items:stretch}
.far .ftm{flex:1;background:var(--card);border:2px solid var(--line);border-radius:calc(3*var(--u,1vh));padding:calc(1.5*var(--u,1vh)) 2vw;display:flex;flex-direction:column}
.far .ftm .l{font:700 calc(3.6*var(--u,1vh)) 'DM Sans',sans-serif;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.far .ftm .tl{font:800 calc(9*var(--u,1vh))/1 'DM Sans',sans-serif;font-variant-numeric:tabular-nums}
.far .ftm.ring{background:var(--tempBg);border-color:var(--urg)}.far .ftm.ring .tl{color:var(--urg)}
.far .ftk{flex:1.6;display:flex;gap:1.5vw}
.far .ftk div{flex:1;background:var(--card);border:2px solid var(--line);border-radius:calc(3*var(--u,1vh));padding:calc(1.5*var(--u,1vh)) 1.5vw;display:flex;flex-direction:column}
.far .ftk span{font:700 calc(3.6*var(--u,1vh)) 'DM Sans',sans-serif;color:var(--muted)}
.far .ftk b{font:800 calc(9*var(--u,1vh))/1 'DM Sans',sans-serif;color:var(--temp)}
.far .ftk .ok{background:var(--doneBg);border-color:var(--done)}.far .ftk .ok b{color:var(--done)}
.far .fring{position:absolute;inset:0;background:var(--urg);color:#fff;display:flex;flex-direction:column;justify-content:center;gap:calc(4*var(--u,1vh));padding:calc(6*var(--u,1vh)) 6vw;animation:fpulse 1.6s ease-in-out infinite}
.far .fw{font:800 calc(6*var(--u,1vh)) 'DM Sans',sans-serif;letter-spacing:.06em;text-transform:uppercase;opacity:.9}
.far .fx{font:800 calc(9*var(--u,1vh))/1.12 'DM Sans',sans-serif;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}
.far .fgot{align-self:stretch;height:calc(18*var(--u,1vh));border:0;border-radius:calc(9*var(--u,1vh));background:#fff;color:var(--urg);font:800 calc(8*var(--u,1vh)) 'DM Sans',sans-serif;cursor:pointer}

.far .fbar{flex:none;display:flex;align-items:center;gap:2vw;background:var(--urg);color:#fff;border-radius:calc(3*var(--u,1vh));padding:calc(1.5*var(--u,1vh)) 1.5vw calc(1.5*var(--u,1vh)) 3vw;animation:fpulse 1.6s ease-in-out infinite}
.far .fbar span{flex:1;font:800 calc(5*var(--u,1vh))/1.15 'DM Sans',sans-serif;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.far .fgot2{flex:none;height:calc(11*var(--u,1vh));padding:0 4vw;border:0;border-radius:calc(6*var(--u,1vh));background:#fff;color:var(--urg);font:800 calc(5.5*var(--u,1vh)) 'DM Sans',sans-serif;cursor:pointer}
@keyframes fpulse{0%,100%{background:#C2452F}50%{background:#D9622F}}
`;var tt=c=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${c}</svg>`,$t=(c,l,t=1.1)=>`<circle cx="${c}" cy="${l}" r="${t}" fill="currentColor" stroke="none"/>`,Di={eggs:tt('<ellipse cx="12" cy="12.5" rx="9" ry="6.5"/><circle cx="12" cy="12.5" r="2.8"/>'),dip:tt(`<path d="M3 12h18c-.5 4.5-4.2 8-9 8s-8.5-3.5-9-8z"/>${$t(8.5,9.3)}${$t(12,8.2)}${$t(15.5,9.3)}${$t(10.3,6.2)}${$t(13.8,6.2)}`),turkey:tt('<path d="M13.2 12.6C11 10 12 4 16.6 4 19.2 4 21 5.8 21 8.4c0 4.6-6 5.6-7.8 4.2z"/><path d="M13.2 12.6 7.6 18.2"/><path d="M7.6 18.2a1.8 1.8 0 1 1-2.6 1.7 1.8 1.8 0 1 1 1.7-2.6 1.8 1.8 0 0 1 .9.9z"/>'),gravy:tt('<path d="M4 10h11.5c2.3 0 4.3-.8 5.5-2.5-.4 5-3.6 9-9 9h-2C6.8 16.5 4.4 13.8 4 10z"/><path d="M4 10c-1.8 0-2.3 3.2.4 3.4"/><path d="M8.5 19.5h7"/>'),stuffing:tt('<path d="M4 11h16v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M2 12.5h2M20 12.5h2"/><rect x="7.5" y="5.5" width="3.5" height="3.5" rx=".8"/><rect x="13" y="5.5" width="3.5" height="3.5" rx=".8"/>'),gbc:tt('<rect x="3" y="7" width="18" height="11" rx="2.5"/><path d="M7 11h6M11 14.5h6"/>'),sprouts:tt('<circle cx="12" cy="13" r="7"/><path d="M12 6v14"/><path d="M12 10.5c-2.6 0-4.3 1.6-5 3.8M12 10.5c2.6 0 4.3 1.6 5 3.8"/><path d="M12 6c0-1.6 1-2.8 2.6-3"/>'),mash:tt('<path d="M3 13h18c-.5 4-4.2 7-9 7s-8.5-3-9-7z"/><path d="M6.5 13c.3-3.3 2.6-5.5 5.5-5.5s5.2 2.2 5.5 5.5"/>'),mac:tt('<path d="M4 19v-1a9 9 0 0 1 9-9h2v4h-2a5 5 0 0 0-5 5v1z"/>'),cran:tt('<path d="M3 13h18c-.5 4-4.2 7-9 7s-8.5-3-9-7z"/><circle cx="8.5" cy="9.5" r="2.2"/><circle cx="12.5" cy="7.8" r="2.2"/><circle cx="16" cy="10" r="2"/>'),salad:tt('<path d="M5 19C5 10.5 10 5 19 5c0 9-5.5 14-14 14z"/><path d="M5 19l9-9"/><path d="M9.5 14.5V12M12 12h2"/>'),cake:tt(`<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M4 10.5h16"/>${$t(8,7.7,.9)}${$t(12,7.4,.9)}${$t(16,7.7,.9)}`)};var Ks={id:"thanksgiving_2026",title:"Thanksgiving",subtitle:"Thursday, November 26 \xB7 dinner for 7 at 4:00 PM",tz:"-08:00",dinner:"2026-11-26T16:00:00-08:00",days:{tue:"2026-11-24",wed:"2026-11-25",thu:"2026-11-26"},dayNames:{tue:"Tuesday night",wed:"Wednesday",thu:"Thursday"},recipes:[{id:"eggs",n:1,name:"Dijon deviled eggs with crisp prosciutto and chives",tag:"Family recipe",gf:"Gluten-free",yield:"16 halves",active:"35 min",passive:"35 min (boil, ice bath)",src:null,equip:["Saucepan with lid","Bowl of ice water","Small bowl and fork","Piping bag or zip-top bag","Skillet and paper towels (prosciutto)","Egg plate or platter"],ingr:[["8","large eggs"],["\xBC cup","mayonnaise"],["2 tsp","Dijon mustard"],["1 splash","apple cider vinegar","about \xBD tsp; family recipe says a splash"],["\u22482 oz","prosciutto","amount is our suggestion for 16 halves"],["2 tbsp","fresh chives, finely chopped"]],done:"Yolks fully set and pale yellow all the way through. Prosciutto is crisp when it snaps after cooling.",ahead:"Boil, peel and make the filling Wednesday. Keep whites and filling separate, covered, in the fridge. Crisp the prosciutto Thursday morning.",store:"Filling and whites: fridge up to 2 days. Assembled eggs go back in the fridge within 2 hours of coming out. Prosciutto: airtight at room temperature, same day.",steps:[{d:"wed",t:"Put eggs in the saucepan, cover with cold water by an inch, and bring to a boil over high heat.",min:2,tm:["Eggs: water boiling?",10,"check"],ing:[[0]]},{d:"wed",t:"As soon as it boils, cover, turn off the heat and let the eggs sit. At Reno's elevation this takes a little longer: check one egg.",min:1,tm:["Eggs: check one egg",14,"check"],ing:[]},{d:"wed",t:"Move eggs to ice water until cold.",min:2,tm:["Eggs: cooled",10,"done"],ing:[]},{d:"wed",t:"Peel, halve lengthwise, and pop the yolks into a bowl. Cover the whites and refrigerate.",min:15,ing:[]},{d:"wed",t:"Mash yolks with the mayo, Dijon and a splash of cider vinegar until smooth. Taste. Spoon into the piping bag, seal, refrigerate.",min:10,ing:[[1],[2],[3]]},{d:"thu",t:"9:00 AM: crisp the prosciutto in a dry skillet over medium, turning once, until it darkens and stops sizzling. Drain on paper towels; it crisps as it cools. Crumble.",min:5,tm:["Prosciutto: flip / check",3,"check"],ing:[[4]]},{d:"thu",t:"1:45 PM: pipe the filling into the whites. Cover and refrigerate.",min:10,ing:[]},{d:"thu",t:"2:30 PM: top with prosciutto and chives right before they go out. Back in the fridge by 4:30.",min:5,ing:[[4,"\u22482 oz","prosciutto, crisped"],[5]]}]},{id:"dip",n:2,name:"Ina Garten's salmon roe dip with kettle chips",tag:"Ina Garten",gf:"Dip is gluten-free; check the chips",yield:"About 2 cups",active:"15 min",passive:"Chill until serving",src:["Barefoot Contessa","https://barefootcontessa.com/recipes/caviar-dip"],equip:["Stand mixer with paddle (or hand mixer)","Rubber spatula","Serving bowl","Plastic wrap"],ingr:[["8 oz","cream cheese, room temperature"],["\xBD cup","sour cream"],["2 tsp","fresh lemon juice"],["2 tbsp","fresh dill, minced, plus sprigs to garnish"],["1","scallion, minced (white and green)"],["1 tbsp","heavy cream","from your cream; replaces the recipe's milk/half-and-half"],["\xBC tsp","kosher salt","fine Himalayan works; use a scant \xBC tsp"],["to taste","black pepper"],["\u2248100 g","Keta salmon roe","both 1.75-oz jars"],["1\u20132 bags","salty kettle chips"]],done:"Smooth, no cream-cheese lumps; roe beads stay whole (fold, don't beat).",ahead:"Make Thursday morning and keep cold. The recipe gives no make-ahead time, so same-day is the safe call.",store:"Cold until serving. Out no more than 2 hours. Leftovers covered in the fridge; best the next day.",steps:[{d:"thu",t:"9:00 AM: take the cream cheese out to soften.",min:1,ing:[[0]]},{d:"thu",t:"10:30 AM: beat the cream cheese until smooth.",min:3,ing:[[0]]},{d:"thu",t:"On medium, mix in sour cream, lemon juice, dill, scallion, cream, salt and pepper.",min:5,ing:[[1],[2],[3,"2 tbsp","fresh dill, minced (save the sprigs)"],[4],[5],[6],[7]]},{d:"thu",t:"Gently fold in about three-quarters of the roe with a spatula. Scrape into the serving bowl, cover, refrigerate. Keep the rest of the roe cold.",min:5,ing:[[8,"\u2248\xBE","salmon roe (keep the rest cold)"]]},{d:"thu",t:"2:30 PM: top with the remaining roe and dill sprigs. Serve with chips.",min:3,ing:[[8,"the rest","salmon roe"],[3,"","dill sprigs"],[9]]}]},{id:"turkey",n:3,name:"Smoked spatchcock turkey with garlic-herb butter",tag:"smoking-meat.com, adapted",gf:"Gluten-free",yield:"17.6-lb bird, dinner for 7 plus leftovers",active:"1 hr 30 min over 3 days",passive:"\u224811\xBD hr brine, overnight drying, \u22483\xBD\u20134\xBD hr smoke, 30\u201345 min rest",src:["Jeff Phillips, smoking-meat.com","https://www.smoking-meat.com/spatchcocked-turkey-with-herbed-butter"],equip:["Poultry shears and a big cutting board","Brining bag (from the Kinder's kit) set inside a container or cooler","Rimmed baking sheet with a rack (drying, carrying)","Disposable deep roaster as a drip pan under the grate","Leave-in probe + instant-read thermometer","Foil, paper towels","Carving board with a groove","Fat separator (optional, for drippings)"],ingr:[["\u2014","Brine, per gallon (make enough to cover: about 2 gallons spatchcocked, 3 if it goes in whole)"],["1 gal","cold water"],["230 g","Himalayan salt (weigh it)","on your kitchen scale; matches the recipe's 1 cup coarse kosher salt"],["\xBE cup","brown sugar"],["\u2014","Garlic-herb butter (the recipe's)"],["8 tbsp","unsalted butter, softened"],["\xBC cup each","chopped fresh parsley, thyme, chives, sage, and onion"],["5","garlic cloves, minced"],["2 tbsp","homemade rub (below)"],["\u2014","Homemade salt-free rub (your choice)"],["2 tbsp","paprika"],["2 tbsp","garlic powder"],["2 tbsp","onion powder"],["1 tbsp","black pepper"],["1 tbsp","dried thyme"],["","2 tbsp go in the butter; the rest goes lightly on the outside"]],done:"USDA: 165\xB0F in all three places: thickest part of the breast, innermost thigh, innermost wing. The recipe's 160\xB0F breast target is overridden. Log readings on the Turkey tab.",ahead:"Spatchcock and brine Tuesday night; dry uncovered in the fridge Wednesday to Thursday morning. Butter and rub Wednesday.",store:"Carve the rest off the bone, into shallow containers, in the fridge within 2 hours of serving. Eat within 3\u20134 days; reheat to 165\xB0F.",flags:[["note","Rub and bag","Homemade salt-free rub only: no commercial rub, no Kinder's seasoning packets. The Kinder's bag is a brining bag, not an oven bag. Butter stays at one stick even though the bird is bigger than the recipe's."],["conf","Read the label first","If it says enhanced, basted, self-basting or kosher, or lists a salt solution, the turkey is already salted. Skip the brine: pat it dry and keep it uncovered on the rack in the fridge until Thursday."],["note","Brine strength",`Your first salt brine (last year was buttermilk), so this uses the recipe's brine: 230 g per gallon, the usual reading of its "1 cup coarse kosher". It brines about 11\xBD hours (in at 9:30 PM Tuesday, out at 9 AM Wednesday) instead of the recipe's 10, so expect it a touch saltier. Weigh the salt on your kitchen scale. The drippings will be saltier than last year's, so taste before they go in the gravy.`]],steps:[{d:"tue",t:"8:30 PM: unwrap. Pull out the neck and giblets and any pop-up timer or leg clip; keep the neck in the fridge for the gravy. Make sure it's fully thawed (no ice inside). Read the label: if it says enhanced, basted, self-basting or kosher, or lists a salt solution, it's already salted: skip the brine (tick off the brine steps), pat it dry and keep it uncovered on the rack in the fridge until Thursday.",min:10,ing:[]},{d:"tue",t:"Mix brine: for each gallon, dissolve 230 g salt and \xBE cup brown sugar in 1 quart hot water, then add 3 quarts cold water and ice. It must be 40\xB0F or colder before the turkey goes in.",min:15,ing:[[1],[2],[3]]},{d:"tue",t:"Spatchcock: breast down, cut along both sides of the backbone with shears and remove it. Flip, press firmly on the breastbone to flatten.",min:15,ing:[]},{d:"tue",t:"9:30 PM: turkey into the brining bag, brine over it until covered, seal, into the fridge or a cooler packed with ice (check it stays at or below 40\xB0F).",min:10,tm:["Turkey: out of the brine",690,"done"],ing:[]},{d:"wed",t:"9:00 AM: lift the turkey out and discard the brine. If it went into the brine whole, spatchcock it now. Feel the cavity and thighs for ice; a little is fine, it has a full day in the fridge to finish thawing. Pat completely dry, including under the wings. Set skin-up on the rack over the sheet and refrigerate uncovered until Thursday morning.",min:10,ing:[]},{d:"wed",t:"5:00 PM: make the rub. Mash the butter with parsley, thyme, chives, sage, onion, garlic and 2 tbsp rub. Cover and refrigerate.",min:15,ing:[[10],[11],[12],[13],[14],[8,"2 tbsp","of that rub, into the butter"],[5],[6],[7]]},{d:"thu",t:"9:00 AM: take the herb butter out to soften.",min:1,ing:[[5,"","herb butter (made Wednesday)"]]},{d:"thu",t:"9:15 AM: fill the pellet hopper and start the smoker at 250\xB0F. Feel inside the cavity and the thickest part of the thighs: any ice left means a longer cook, so put it on as soon as the smoker reads 250\xB0F. Load the turkey only once the smoker reads 250\xB0F.",min:5,tm:["Smoker at 250\xB0F?",20,"check"],ing:[]},{d:"thu",t:"9:25 AM: loosen the skin over breast, thighs and legs with your fingers. Push all the herb butter under the skin and spread it flat. Dust the outside lightly with the remaining rub.",min:15,ing:[[5,"all","herb butter"],[15,"the rest","homemade rub, lightly on the outside"]]},{d:"thu",t:"10:00 AM: turkey on the grate skin-side up, drip pan underneath. Probe in the innermost thigh, not touching bone.",min:5,tm:["Turkey: first temperature check",60,"temp"],ing:[]},{d:"thu",t:"Check and log the probe every hour; add pellets as needed.",min:2,tm:["Turkey: temperature check",60,"temp"],ing:[]},{d:"thu",t:"About 12:30 PM (or once the thigh reads ~130\xB0F): raise the smoker to 325\u2013350\xB0F to crisp the skin. From here, check every 20\u201330 minutes.",min:2,tm:["Turkey: temperature check",25,"temp"],ing:[]},{d:"thu",t:"Done only when breast, thigh and wing all read 165\xB0F (log all three on the Turkey tab). Expected window: 2:00\u20132:45 PM. It's an estimate, not a timer.",min:2,ing:[]},{d:"thu",t:"Off the smoker onto the rack, tent loosely with foil, rest 30\u201345 minutes. Drippings to the gravy cook. Set the smoker to its lowest setting (200\u2013225\xB0F): it becomes the hot hold for the stuffing and green beans.",min:5,tm:["Turkey: rest check",30,"check"],ing:[]},{d:"thu",t:"3:20 PM: carve. Legs off, split drums and thighs, wings off, lift each breast half off in one piece and slice across. Platter, foil, into the 200\xB0F smoker hold until 3:55.",min:20,ing:[]}]},{id:"gravy",n:4,name:"Gluten-free turkey gravy, served separately",tag:"Delish, adapted",gf:"Gluten-free",yield:"About 3 cups",active:"20 min Wednesday, 10 min Thursday",passive:"Overnight in the fridge",src:["Delish","https://www.delish.com/holiday-recipes/thanksgiving/a24520700/gluten-free-gravy-recipe/"],equip:["Saucepan","Whisk","Measuring jug","Fat separator","Gravy boat"],ingr:[["3 tbsp","butter"],["3 tbsp","gluten-free flour"],["1 cup","turkey drippings, fat separated","taste first: the turkey is brined"],["2 cups","low-sodium chicken or turkey broth","into the base Wednesday. Keep 1 more cup for Thursday, in case the drippings are short or it needs loosening"],["1 tsp each","fresh thyme and sage, minced","use the fresh sage"],["to taste","salt and pepper"]],done:"Wednesday: thick enough to coat a spoon (thicker than gravy; the drippings thin it Thursday). Thursday: brought to a full boil, then kept hot (140\xB0F or hotter) on the lowest burner until serving.",ahead:"Base made Wednesday at 4:00 PM (roux, broth, herbs), cooled and refrigerated. Thursday at 2:50 PM: rewarm it, whisk in the tasted drippings, and bring it to a full boil.",store:"Leftovers: fridge within 2 hours, 3\u20134 days; reheat to a rolling boil.",flags:[["note","Drippings","Skim the fat, then taste before measuring them in. If they're very salty, use less and make up the difference with broth."]],steps:[{d:"wed",t:"6:30 PM (burner 4): melt the butter over medium, whisk in the gluten-free flour, and cook 1 minute.",min:3,tm:["Gravy base: roux 1 minute",1,"check"],ing:[[0],[1]]},{d:"wed",t:"Gradually whisk in the 2 cups of broth. Bring to a boil, then simmer, stirring, until it's thick enough to coat a spoon. It should be thicker than gravy: Thursday's drippings thin it.",min:5,tm:["Gravy base: thickened?",5,"check"],ing:[[3]]},{d:"wed",t:"Stir in the thyme and sage; simmer 5 more minutes. No salt yet: the drippings are salty from the brine.",min:2,tm:["Gravy base: herbs simmered",5,"check"],ing:[[4]]},{d:"wed",t:'Pour into a shallow container; cool up to 30 minutes, then cover and refrigerate. Label it "Gravy base \xB7 Thu 2:50".',min:5,ing:[]},{d:"thu",t:"2:45 PM: pour the drippings into the fat separator. Taste them.",min:5,ing:[[2]]},{d:"thu",t:"2:50 PM (burner 4): gravy base into the saucepan over medium; whisk as it melts and loosens. Whisk in the drippings, less if they're very salty (short on drippings? make it up with broth).",min:5,ing:[[2],[3,"1 cup","broth, only if the drippings are short"]]},{d:"thu",t:"Bring it to a full boil, stirring, then simmer 3\u20135 minutes. Loosen with broth if it's thick; season to taste.",min:5,tm:["Gravy: boiled and tasted?",5,"check"],ing:[[3,"as needed","broth, to loosen"],[5]]},{d:"thu",t:"Hold on the lowest heat, stirring now and then.",min:2,ing:[]},{d:"thu",t:"3:50 PM: into the gravy boat. Served separately.",min:2,ing:[]}]},{id:"stuffing",n:5,name:"Great-Grandma Pesch's sage stuffing",tag:"Family recipe \xB7 non-negotiable",gf:"Gluten-free",yield:"One large buttered casserole",active:"50 min",passive:"Bread drying whole on the counter (\u224848 hr); \u224855 min bake",equip:["Large skillet","Very large bowl","Buttered casserole (your own; deep 13\xD79 or larger)","Foil","Instant-read thermometer"],ingr:[["2 loaves","Carbonaut white gluten-free bread","dried whole, then broken into pieces Thursday"],["2 sticks","butter (16 tbsp)","plus a little for the dish"],["\xBD\u20131 cup","onion, minced"],["\xBD\u20131 cup","celery, minced"],["\u2248\xBC lb","chicken hearts, minced","our practical estimate (\u22488\u201310 hearts), not a family measurement. Hearts only; no gizzards."],["\u2248\xBC lb","chicken liver, minced","our practical estimate (\u22482\u20133 livers), not a family measurement"],["to moisten","chicken broth","add gradually by how the bread absorbs it. 4\u20136 cups is the shopping allowance, not a pour."],["to taste","dried parsley, dried sage, salt"]],done:"Center reads 165\xB0F (USDA) and the top is crisp at the edges.",ahead:"The loaves dry whole on the counter from Tuesday night to Thursday (about 48 hours), then get broken into pieces. Wednesday: cook the butter, onion, celery and organs (the 'wet' mix) and refrigerate. Combine with bread and broth only right before baking: USDA says never refrigerate mixed, uncooked stuffing.",store:"Leftovers in shallow containers within 2 hours; fridge 3\u20134 days; reheat to 165\xB0F.",flags:[["jc","Our estimate, not the family's","The family recipe gives no organ amounts. About \xBC lb each of hearts and liver is our practical starting point; adjust to taste. Broth goes in gradually."],["jc","Bake time and temperature","The family recipe doesn't say. We scheduled 350\xB0F: \u224835 min covered, then \u224820 uncovered, until the center reads 165\xB0F."]],steps:[{d:"tue",t:"9:00 PM: take both loaves out of their bags and leave them out on the counter, uncovered, to dry whole until Thursday (about 48 hours).",min:2,ing:[[0]]},{d:"wed",t:"11:00 AM: melt the butter; cook onion and celery until soft.",min:10,tm:["Onion & celery soft?",8,"check"],ing:[[1],[2],[3]]},{d:"wed",t:"Add the minced hearts and liver and cook until no pink remains and the largest piece reads 165\xB0F. Season with dried parsley, sage and salt. Cool in a shallow container; refrigerate.",min:10,ing:[[4],[5],[7]]},{d:"thu",t:"1:30 PM: break the dried loaves into bite-size pieces into the big bowl.",min:10,ing:[[0,"2 loaves","bread, dried whole"]]},{d:"thu",t:"1:30 PM: warm the wet mix gently until the butter melts.",min:5,ing:[]},{d:"thu",t:"1:45 PM: in the big bowl, toss bread with the wet mix. Add broth a cup at a time until evenly moist. Taste for salt. Pack into the buttered casserole; cover with foil.",min:15,ing:[[0,"","the broken bread"],[6,"a cup at a time","chicken broth"],[1,"a little","butter, for the dish"],[7,"","dried parsley, dried sage, salt"]]},{d:"thu",t:"2:05 PM: bake at 350\xB0F, covered.",min:2,tm:["Stuffing: uncover",35,"done"],ing:[]},{d:"thu",t:"2:40 PM: uncover and bake until the center reads 165\xB0F and the top crisps.",min:2,tm:["Stuffing: check center 165\xB0F",20,"check"],ing:[]},{d:"thu",t:"3:00 PM: out, covered, into the smoker hot hold (200\u2013225\xB0F). Check it reads 140\xB0F or hotter at 3:30 and 3:50.",min:3,ing:[]}]},{id:"gbc",n:6,name:"Kenji's green bean casserole",tag:"Serious Eats, adapted",gf:"Not gluten-free (crispy onions)",yield:"One 13\xD79 pan",active:"45 min",passive:"\u224840 min bake from cold",src:["Serious Eats","https://www.seriouseats.com/homemade-green-bean-casserole-recipe"],equip:["Large pot","Colander","Ice-bath bowl","Large skillet","13\xD79 baking dish (disposable, on a sheet pan)","Foil"],ingr:[["2 lb","green beans, trimmed"],["1\xBD lb","mushrooms (purchased sliced)","chop smaller if you like"],["2 tbsp","butter"],["2 tbsp","neutral oil","replaces the fried-shallot oil"],["2","garlic cloves, minced"],["\xBC cup","gluten-free flour"],["2 cups","broth"],["1\xBD cups","cream"],["1 tsp","dark soy sauce","the recipe's 2 tsp is for regular soy; dark is stronger, so start with half and taste"],["2 tsp","lemon juice"],["to taste","salt and pepper"],["2 cups","Fresh Gourmet crispy onions","1 cup folded in; 1 cup on top at serving"]],done:"Bubbling at the edges and hot through after the covered and uncovered stages.",ahead:"Assemble Wednesday; cool, cover, refrigerate. Thursday: about 30 minutes covered + 10 uncovered at 350\xB0F from cold.",store:"Leftovers: fridge within 2 hours, 3\u20134 days; reheat to 165\xB0F.",flags:[["note","Dark soy","You have dark soy, which is stronger and darker than regular, so the amount is halved to 1 tsp. Taste the sauce and add more only if it needs it."],["note","Your changes","Gluten-free flour, neutral oil with the butter, purchased crispy onions (no shallot frying). Not gluten-free because of the onions."]],steps:[{d:"wed",t:"2:30 PM: big pot of salted water to a boil (it takes longer at Reno's elevation).",min:2,tm:["Bean water boiling?",15,"check"],ing:[[10,"","salt, for the water"]]},{d:"wed",t:"Blanch the beans 5 minutes, then into ice water. Drain well.",min:8,tm:["Beans: bright and just tender?",5,"check"],ing:[[0]]},{d:"wed",t:"Saut\xE9 the mushrooms in the butter and oil until their liquid is gone and they brown.",min:10,tm:["Mushrooms browned?",8,"check"],ing:[[1],[2],[3]]},{d:"wed",t:"Add garlic for 30 seconds, then the gluten-free flour for 1\u20132 minutes, stirring.",min:3,ing:[[4],[5]]},{d:"wed",t:"Whisk in the broth, cream, soy sauce and lemon juice; simmer 5 minutes. Season.",min:5,tm:["Sauce: simmered 5 min",5,"check"],ing:[[6],[7],[8],[9],[10]]},{d:"wed",t:"Fold in the beans and 1 cup crispy onions. Into the 13\xD79. Cool about 30 minutes, then cover and refrigerate.",min:5,ing:[[0,"2 lb","blanched beans"],[11,"1 cup","crispy onions"]]},{d:"thu",t:"2:30 PM: into the 350\xB0F oven, covered with foil.",min:2,tm:["Green beans: covered stage (check heat)",30,"check"],ing:[]},{d:"thu",t:"3:00 PM: check the center reads 165\xB0F (it was made Wednesday). If not, leave it in, covered, while the oven heats for the mac, and check every 5 minutes; out by 3:10. Then, still covered, into the smoker hot hold (200\u2013225\xB0F).",min:3,ing:[]},{d:"thu",t:"3:40 PM: back in the oven, uncovered, until bubbling. The oven is cooling from 425\xB0F and still hotter than 350\xB0F, so look at 5 minutes.",min:2,tm:["Green beans: bubbling?",5,"check"],ing:[]},{d:"thu",t:"3:50 PM: top with the remaining 1 cup crispy onions right before serving.",min:1,ing:[[11,"1 cup","crispy onions"]]}]},{id:"sprouts",n:7,name:"Momofuku Brussels sprouts with mint",tag:"Food & Wine, adapted",gf:"Gluten-free (GF rice crisps)",yield:"Serves 7 as a side",active:"35 min",passive:"Boil earlier, char at the end",src:["Food & Wine","https://www.foodandwine.com/recipes/spicy-brussels-sprouts-mint"],equip:["Pot","Colander","Large heavy skillet","Mixing bowl","Separate topping dish"],ingr:[["2 lb","halved Brussels sprouts","the recipe starts with them already cooked"],["2 tbsp","oil","1 tbsp for the cereal; 1 tbsp split across the charring batches"],["\xBD cup","GF brown rice crisps (ordered)"],["\xBC tsp","cayenne"],["to taste","salt"],["\u2014","Dressing"],["\xBC cup","fish sauce"],["2 tbsp","water"],["2 tbsp","sugar"],["1 tbsp","rice vinegar"],["1 tbsp","lime juice"],["1 small","garlic clove, minced"],["1 small","red chile, minced"],["\xBC cup","cilantro, chopped","add near serving"],["2 tbsp","mint, chopped","add near serving"]],done:"Sprouts tender with deeply charred cut sides. Dress with only enough to coat.",ahead:"Wednesday: dressing base (no herbs), refrigerated. Thursday: toast the cereal with cayenne at 12:45, cool, store airtight; boil and dry the sprouts, char at the end.",store:"Best right away. Leftovers: fridge within 2 hours.",flags:[["jc","Our addition: first cooking method","The recipe assumes cooked sprouts and doesn't say how. Our plan: boil until just tender, starting checks at 4\u20136 minutes (size matters), then drain and dry well."],["note","Batches","Don't crowd the skillet. Two batches of about 5 minutes each, oil split between them."]],steps:[{d:"wed",t:"6:00 PM: mix fish sauce, water, sugar, rice vinegar, lime juice, garlic and chile until the sugar dissolves. Refrigerate (no herbs yet).",min:10,ing:[[6],[7],[8],[9],[10],[11],[12]]},{d:"thu",t:"12:00 PM (our method): boil the sprouts in salted water until just tender.",min:5,tm:["Sprouts: just tender? (check 4\u20136 min)",4,"check"],ing:[[0],[4,"","salt, for the water"]]},{d:"thu",t:"Drain, spread on towels to dry thoroughly, then refrigerate.",min:5,ing:[]},{d:"thu",t:"12:45 PM: toast the rice crisps with the cayenne and a pinch of salt in 1 tbsp oil, about 30 seconds. Cool completely; store airtight.",min:5,tm:["Crisps: toasted?",1,"check"],ing:[[2],[3],[4,"pinch","salt"],[1,"1 tbsp","oil"]]},{d:"thu",t:"3:30 PM: chop the cilantro and mint; stir into the dressing.",min:5,ing:[[13],[14]]},{d:"thu",t:"3:40 PM (burner 5, batch 1): very hot skillet, half the remaining oil, half the sprouts cut-side down. Char without stirring.",min:6,tm:["Sprouts batch 1: charred?",5,"check"],ing:[[1,"\xBD tbsp","oil"],[0,"half","sprouts"]]},{d:"thu",t:"Batch 2 the same way.",min:6,tm:["Sprouts batch 2: charred?",5,"check"],ing:[[1,"\xBD tbsp","oil"],[0,"the other half","sprouts"]]},{d:"thu",t:"3:52 PM: toss with just enough dressing to coat. Crispy rice in its own dish on the side.",min:3,ing:[[-1,"just enough","dressing (from Wednesday, herbs in)"],[2,"","rice crisps, in their own dish"]]}]},{id:"mash",n:8,name:"Brown-butter mashed red potatoes",tag:"For the Love of Cooking, your version",gf:"Gluten-free",yield:"Serves 7 (shared bowl)",active:"25 min",passive:"\u224835 min water + simmer",src:["For the Love of Cooking","https://fortheloveofcooking.net/2015/01/brown-butter-mashed-red-potatoes.html"],equip:["Big pot with lid","Small light-colored saucepan (to see the butter brown)","Masher","Heatproof measuring cup (reserved water)"],ingr:[["3 lb","red potatoes, 1-inch chunks, partly skin-on"],["6 tbsp","unsalted butter, browned"],["to taste","sea salt"],["as needed","hot reserved potato cooking water","instead of milk"]],done:"A knife slides into a chunk with no resistance.",ahead:"Cut Thursday 1:15 PM and hold in cold water in the fridge. Cook at the end.",store:"Hold covered on the lowest burner up to ~30 min, stirring; loosen with hot water. Leftovers: fridge within 2 hours; reheat to 165\xB0F.",flags:[["note","Your version","No pepper, chives, garlic, onion or stock. Gravy stays separate."]],steps:[{d:"thu",t:"1:15 PM: cut the potatoes; cover with cold water; refrigerate.",min:10,ing:[[0]]},{d:"thu",t:"2:40 PM: drain, cover with fresh cold water, salt it, and bring to a boil.",min:3,tm:["Potato water boiling?",20,"check"],ing:[[2,"","salt, for the water"]]},{d:"thu",t:"3:00 PM: simmer until tender (allow extra time at Reno's elevation).",min:2,tm:["Potatoes: knife-tender?",15,"check"],ing:[]},{d:"thu",t:"Meanwhile brown the butter over medium until nutty and amber. Watch closely; pull it right away.",min:5,tm:["Butter: browned?",4,"check"],ing:[[1]]},{d:"thu",t:"Save 1\xBD cups of the hot cooking water, then drain. Back in the pot: pour in the brown butter, mash coarsely, add hot water a splash at a time, salt to taste.",min:10,ing:[[3,"1\xBD cups","hot cooking water, saved"],[1],[2]]},{d:"thu",t:"Cover; hold on burner 1 at the lowest heat until 3:55, stirring once or twice. It should stay steaming (140\xB0F or hotter).",min:1,ing:[]}]},{id:"mac",n:9,name:"Rob Li's gochujang lobster mac and cheese",tag:"Rob Li, adapted",gf:"Not gluten-free (regular elbows)",yield:"One batch, as a side",active:"40 min",passive:"20\u201325 min bake",src:["Rob Li","https://robli.substack.com/p/gochujang-lobster-mac-and-cheese"],equip:["Pot for lobster and pasta","Wide saucepan for the sauce","Small skillet (topping)","Microplane","Disposable 13\xD79 on a sheet pan (or a 2\u20133 qt dish)"],ingr:[["\u2014","Sauce"],["3 tbsp","butter","for the sauce"],["1 tbsp","olive oil","for the sauce"],["2 tbsp","shallot, grated","for the sauce"],["1 tbsp","garlic, grated","for the sauce"],["2 tbsp","fresh thyme leaves","for the sauce"],["2 tbsp","gochujang"],["2 tbsp","gochugaru"],["\xBD cup","Holland House sherry cooking wine","salted: taste before adding any salt"],["3 cups","heavy cream"],["1\xBD cups","aged white cheddar, shredded","for the sauce"],["1 cup","gruy\xE8re, shredded","for the sauce"],["\u2153 cup","mascarpone"],["2 tsp","Worcestershire"],["2 tsp","hot sauce"],["to taste","salt (after tasting) and pepper"],["\u2014","Assembly"],["8 oz dry","elbow macaroni (regular)","weigh dry, then cook: our planning choice"],["3","lobster tails"],["\xBD cup","aged white cheddar, shredded","for the top"],["\xBD cup","gruy\xE8re, shredded","for the top"],["\u2153 cup","pecorino romano, grated","for the top"],["\u2014","Garlic-herb GF panko"],["1 tbsp","butter","for the topping"],["1 tbsp","olive oil","for the topping"],["1 tbsp","shallot, grated","for the topping"],["\xBD tbsp","garlic, grated","for the topping"],["1 tbsp","fresh thyme leaves","for the topping"],["\xBD cup","gluten-free panko"],["\u2153 cup","parsley, chopped"],["to finish","chives"]],done:"Bubbling at the edges and golden on top.",ahead:"Cook and chop the lobster and shred the cheeses Wednesday. Toast the panko Thursday at 12:30 (store airtight; fold in parsley at the end). Sauce, pasta and bake happen Thursday.",store:"Leftovers in the fridge within 2 hours; eat within 2 days (seafood); reheat to 165\xB0F.",flags:[["note","Left out on purpose","Fried shallots, MSG, extra egg yolk, truffle, caviar. Usual heat level; both gochujang and gochugaru stay."]],steps:[{d:"wed",t:"10:30 AM: boil the lobster tails in salted water until the shells are bright red and the meat is opaque and firm all the way through. Ice, then pull the meat, chop, refrigerate.",min:15,tm:["Lobster: meat opaque?",6,"check"],ing:[[18]]},{d:"wed",t:"Shred all the cheddar (2 cups) and gruy\xE8re (1\xBD cups); grate the pecorino. Keep two containers: sauce (1\xBD cups cheddar + 1 cup gruy\xE8re) and top (\xBD cup cheddar + \xBD cup gruy\xE8re + the pecorino). Refrigerate.",min:15,ing:[[10],[11],[19],[20],[21]]},{d:"thu",t:"12:30 PM: topping. Saut\xE9 shallot, garlic and thyme in butter and oil, add the GF panko and toast until golden. Cool; store airtight.",min:8,tm:["Panko: golden?",3,"check"],ing:[[23],[24],[25],[26],[27],[28]]},{d:"thu",t:"2:35 PM: pasta water on (salted).",min:2,tm:["Pasta water boiling?",15,"check"],ing:[[-1,"","salt, for the water"]]},{d:"thu",t:"2:40 PM: sauce. Saut\xE9 shallot, garlic and thyme in butter and oil 2\u20133 min; stir in gochujang and gochugaru; add the cooking sherry and reduce by about a third.",min:8,ing:[[1],[2],[3],[4],[5],[6],[7],[8]]},{d:"thu",t:"Add the cream and simmer until reduced by about a third.",min:2,tm:["Sauce: reduced by a third?",10,"check"],ing:[[9]]},{d:"thu",t:"Off the heat: stir in cheddar and gruy\xE8re in three additions, then mascarpone. Add Worcestershire and hot sauce. Taste, then salt only if needed.",min:5,ing:[[10],[11],[12],[13],[14],[15]]},{d:"thu",t:"2:52 PM: cook the elbows about 2 minutes short of the box's al dente time. Drain.",min:2,tm:["Pasta: 2 min short of al dente",7,"check"],ing:[[17]]},{d:"thu",t:"3:03 PM: layer in the dish: half the pasta, half the sauce, all the lobster, the rest of the pasta and sauce, then the topping cheeses.",min:8,ing:[[17,"all","cooked elbows"],[-1,"all","the sauce"],[18],[19],[20],[21]]},{d:"thu",t:"3:12 PM: bake at 425\xB0F.",min:2,tm:["Mac: bubbling and golden?",20,"check"],ing:[]},{d:"thu",t:"3:35 PM: out. Check the center reads 165\xB0F (the lobster went in cold from the fridge); if not, back in for 5 minutes and check again. Fold parsley into the panko; scatter on with chives. Tent loosely with foil and rest until 3:55 (it sets the sauce).",min:5,ing:[[28,"","toasted panko (from 12:30)"],[29],[30]]}]},{id:"cran",n:10,name:"Orange cranberry sauce (original orange/maple)",tag:"Ambitious Kitchen",gf:"Gluten-free",yield:"About 2\xBC cups",active:"5 min",passive:"15\u201320 min simmer, cool",src:["Ambitious Kitchen","https://www.ambitiouskitchen.com/15-minute-homemade-orange-cranberry-sauce-naturally-sweetened/"],equip:["Medium pot with lid","Zester","Airtight container","Serving bowl"],ingr:[["24 oz","cranberries","all of them (1\xBD\xD7 the recipe)"],["1\xBD cups","fresh-squeezed orange juice","\u22485\u20136 oranges; top up with the bottled OJ if short"],["\xBE cup","pure maple syrup"],["1\xBD tsp","vanilla"],["1","orange, zested","garnish at serving"]],done:"Berries popped; thick enough to coat a spoon (it thickens more as it cools).",ahead:"Make Wednesday (up to 3 days ahead is fine).",store:"Airtight in the fridge 3\u20135 days; freezes up to 2 months.",flags:[["note","Made 1\xBD\xD7","24 oz of cranberries, so everything is scaled 1\xBD\xD7. No alcohol, no spicy version. Bottled OJ only to top up the juice."]],steps:[{d:"wed",t:"9:00 AM: combine cranberries, orange juice, maple syrup and vanilla in the pot (save the zest). Bring to a boil over medium-high.",min:5,tm:["Cranberries boiling?",5,"check"],ing:[[0],[1],[2],[3]]},{d:"wed",t:"Cover, lower the heat and simmer until berries pop and it coats a spoon (a few minutes longer than usual with the bigger batch).",min:2,tm:["Cranberries: popped and thick?",10,"check"],ing:[]},{d:"wed",t:"Uncover and simmer a few more minutes to thicken.",min:2,tm:["Thick enough?",4,"check"],ing:[]},{d:"wed",t:"Cool, then into an airtight container in the fridge.",min:5,ing:[]},{d:"thu",t:"3:00 PM: out of the fridge.",min:1,ing:[[4]]},{d:"thu",t:"3:50 PM: into the bowl; zest on top.",min:2,ing:[]}]},{id:"salad",n:11,name:"Via Carota\u2013inspired green salad",tag:"Eater, adapted",gf:"Gluten-free",yield:"7 small plates",active:"25 min",passive:"\u2014",src:["Eater","https://www.eater.com/23379089/insalata-verde-recipe-via-carota-jody-williams-rita-sodi"],equip:["Strainer","Whisk","Salad spinner or clean towels","Large tossing bowl","7 small plates"],ingr:[["\u2014","Greens (from what you bought)"],["2 heads","butter lettuce"],["as needed","romaine hearts","from the package; you won't need all of them"],["2","Belgian endive heads","the bag has 3; the third is spare"],["\u2014","Sherry vinaigrette (\u22481 cup)"],["\xBC cup","shallot, finely chopped"],["1","garlic clove, finely grated"],["\xBE tsp","sugar"],["\xBD tsp","salt"],["\u22481 tsp","fresh thyme leaves, chopped"],["\xBC cup","O Olive aged sherry vinegar","not the cooking sherry"],["2 tsp","warm water"],["\xBE cup","extra-virgin olive oil"]],done:"Leaves completely dry before dressing; tossed only right before plating.",ahead:"Vinaigrette Wednesday (keeps up to 3 days in the fridge). Wash and dry greens Thursday at noon.",store:"Undressed greens keep a day in towels; dressed salad doesn't keep.",flags:[["note","Mom's plate","Set aside plain lettuce for Mom before any seasoning or dressing."],["note","Use what you need","Add dressing gradually; you won't use the whole batch."]],steps:[{d:"wed",t:"6:00 PM: rinse the chopped shallot in a strainer; drain.",min:2,ing:[[5]]},{d:"wed",t:"Combine shallot, garlic, sugar, salt, thyme, sherry vinegar and warm water. Slowly whisk in the oil. Refrigerate.",min:8,ing:[[5],[6],[7],[8],[9],[10],[11],[12]]},{d:"thu",t:"12:00 PM: wash the lettuces; spin or towel completely dry; roll in towels; refrigerate.",min:15,ing:[[1],[2]]},{d:"thu",t:"3:00 PM: vinaigrette out of the fridge; whisk again before using.",min:1,ing:[]},{d:"thu",t:"3:45 PM: slice the endive. Set aside plain lettuce for Mom first.",min:5,ing:[[3],[1,"a few leaves","butter lettuce, plain, for Mom"]]},{d:"thu",t:"3:52 PM: toss the rest with dressing a little at a time; plate.",min:5,ing:[[-1,"","the greens"],[-1,"a little at a time","vinaigrette"]]}]},{id:"cake",n:12,name:"Paula Deen's pumpkin gooey butter cake",tag:"Family recipe \xB7 non-negotiable",gf:"Gluten-free",yield:"One 13\xD79 (\u224815 squares)",active:"20 min",passive:"40\u201350 min bake, cool, chill overnight",src:["Food.com","https://www.food.com/recipe/pumpkin-gooey-butter-cake-paula-deen-47326"],equip:["Disposable 13\xD79 on a sheet pan (lightly greased)","Mixer","Kitchen scale (cake mix)","Cooling rack","Foil or wrap"],ingr:[["\u2014","Crust"],["18\xBC oz","King Arthur GF yellow cake mix","weigh it from the 22-oz box; save the rest"],["1","egg","for the crust (4 eggs total)"],["8 tbsp","butter, melted","for the crust (1 stick; 2 sticks total)"],["\u2014","Filling"],["8 oz","cream cheese, softened"],["15 oz","canned pumpkin"],["3","eggs","for the filling"],["1 tsp","vanilla"],["8 tbsp","butter, melted","for the filling (the second stick)"],["16 oz","powdered sugar"],["1 tsp","cinnamon"],["1 tsp","nutmeg"]],done:"Edges set and golden; center still a little gooey with a slight jiggle. Don't overbake.",ahead:"Bake Wednesday. It cuts cleaner after a night in the fridge.",store:"Cream cheese and eggs make it perishable: cool, cover, refrigerate. Out no more than 2 hours. Fridge 3\u20134 days.",flags:[["note","Follow the gooey recipe","Use these ingredients, not the cake-mix box's directions. No milk or buttermilk. Don't apply the box's high-altitude changes; go by the jiggle."]],steps:[{d:"wed",t:"3:25 PM: heat the oven to 350\xB0F. Grease the 13\xD79. Start the crust while it heats.",min:5,tm:["Oven at 350\xB0F?",15,"check"],ing:[]},{d:"wed",t:"Mix the 18\xBC oz cake mix, 1 egg and 8 tbsp melted butter; pat evenly into the pan.",min:10,ing:[[1],[2],[3]]},{d:"wed",t:"Beat cream cheese and pumpkin smooth. Beat in 3 eggs, vanilla and melted butter. Mix in powdered sugar, cinnamon and nutmeg.",min:10,ing:[[5],[6],[7],[8],[9],[10],[11],[12]]},{d:"wed",t:"3:50 PM: spread the filling over the crust and bake.",min:5,tm:["Cake: first doneness check",40,"check"],ing:[]},{d:"wed",t:"Pull when the edges are set and the center still jiggles slightly. Cool on a rack, then cover and refrigerate.",min:3,ing:[]},{d:"thu",t:"\u22484:45 PM: out of the fridge 30 minutes before dessert (if you like it less cold). Cut into squares.",min:5,ing:[]}]}],tasks:[{id:"tue_1900_turkey",day:"tue",hm:"20:30",lane:"prep",rid:"turkey",text:"Unwrap the turkey, giblets out, and read the label (already salted? skip the brine).",tm:null,steps:[["turkey",0]],dish:[],tips:[["Still partly icy?","Normal for a fresh bird kept near 26\xB0F. Loosen stuck giblets with a minute of cold tap water in the cavity, then brine as planned in the fridge or an iced cooler at 40\xB0F or colder: the cold brine finishes the thaw. Don't thaw it in a sink of water; USDA says a cold-water-thawed turkey must be cooked right away. Frozen hard all the way through? Stop and ask Claude: the plan changes."]]},{id:"tue_1900_brine",day:"tue",hm:"20:30",lane:"prep",rid:"turkey",text:"Mix brine (230 g salt + \xBE cup brown sugar per gallon) and get it to 40\xB0F or colder by 9:30 (lots of ice).",tm:null,steps:[["turkey",1]],dish:[]},{id:"tue_1915_turkey",day:"tue",hm:"20:45",lane:"prep",rid:"turkey",text:"Spatchcock the turkey.",tm:null,steps:[["turkey",2]],dish:[],tips:[["Backbone too stiff to cut?","Don't force the shears. Brine it whole tonight (mix 3 gallons instead of 2, same strength) and spatchcock it Wednesday at 9:00 when it comes out of the brine. Lay it on the clean smoker grate once, whenever you spatchcock, to check it fits."]]},{id:"tue_1930_stuffing",day:"tue",hm:"21:00",lane:"prep",rid:"stuffing",text:"Bread out of the bags; leave both loaves out on the counter to dry whole until Thursday.",tm:null,steps:[["stuffing",0]],dish:[["stuffing","wait","Loaves drying, counter"]]},{id:"tue_2000_turkey",day:"tue",hm:"21:30",lane:"fridge",rid:"turkey",text:"Turkey into the brine (fridge, or cooler with ice at 40\xB0F or colder).",tm:["Turkey: out of the brine",690,"done"],steps:[["turkey",3]],dish:[["turkey","cold","Brining, fridge"]]},{id:"tue_2100_turkey",day:"tue",hm:"22:30",lane:"fridge",rid:"turkey",text:"Clear one full fridge shelf for the turkey's drying tray (from Wednesday 9:00).",tm:null,steps:[],dish:[]},{id:"wed_0900_turkey",day:"wed",hm:"09:00",lane:"fridge",rid:"turkey",text:"Turkey out of brine, patted very dry, uncovered on a rack in the fridge until Thursday.",tm:null,steps:[["turkey",4]],dish:[["turkey","cold","Drying, fridge"]]},{id:"wed_0900_cran",day:"wed",hm:"09:00",lane:"stove",rid:"cran",text:"Cranberry sauce; cool; fridge.",tm:null,steps:[["cran",0],["cran",1],["cran",2],["cran",3]],dish:[["cran","cold","Fridge \xB7 out Thu 3:00"]]},{id:"wed_0930_eggs",day:"wed",hm:"09:30",lane:"stove",rid:"eggs",text:"Hard-boil eggs (check one at 14 min), ice, peel; filling; fridge separately.",tm:null,steps:[["eggs",0],["eggs",1],["eggs",2],["eggs",3],["eggs",4]],dish:[["eggs","cold","Whites and filling, fridge"]]},{id:"wed_1030_mac",day:"wed",hm:"10:30",lane:"stove",rid:"mac",text:"Lobster tails, ice, chop, fridge. Shred and grate cheeses.",tm:null,steps:[["mac",0],["mac",1]],dish:[["mac","cold","Lobster and cheeses, fridge"]]},{id:"wed_1100_stuffing",day:"wed",hm:"11:00",lane:"stove",rid:"stuffing",text:"Stuffing wet mix (butter, onion, celery, hearts, liver to 165\xB0F); cool in a shallow container; fridge.",tm:null,steps:[["stuffing",1],["stuffing",2]],dish:[["stuffing","cold","Wet mix, fridge"]]},{id:"wed_1200_gbc",day:"wed",hm:"14:30",lane:"stove",rid:"gbc",text:"Green bean casserole: boil water, blanch, sauce, assemble; cool 30 min; fridge.",tm:null,steps:[["gbc",0],["gbc",1],["gbc",2],["gbc",3],["gbc",4],["gbc",5]],dish:[["gbc","cold","Assembled, fridge \xB7 in Thu 2:30"]]},{id:"wed_1255_cake",day:"wed",hm:"15:25",lane:"oven",rid:"cake",text:"Oven to 350\xB0F; gooey butter cake in at 3:50; check at 4:30; cool; fridge.",tm:["Cake: first doneness check",40,"check"],steps:[["cake",0],["cake",1],["cake",2],["cake",3],["cake",4]],dish:[["cake","cold","Baked, fridge \xB7 out Thu 4:45"]]},{id:"wed_1430_turkey",day:"wed",hm:"17:00",lane:"prep",rid:"turkey",text:"Salt-free rub; one-stick garlic-herb butter; fridge.",tm:null,steps:[["turkey",5]],dish:[]},{id:"wed_1530_salad",day:"wed",hm:"18:00",lane:"prep",rid:"salad",text:"Sherry vinaigrette; fridge.",tm:null,steps:[["salad",0],["salad",1]],dish:[["salad","cold","Vinaigrette, fridge"]]},{id:"wed_1530_sprouts",day:"wed",hm:"18:00",lane:"stove",rid:"sprouts",text:"Sprouts dressing base (no herbs); fridge.",tm:null,steps:[["sprouts",0]],dish:[["sprouts","cold","Dressing ready"]]},{id:"wed_1600_gravy",day:"wed",hm:"18:30",lane:"stove",rid:"gravy",text:"Burner 4: gravy base (roux, broth, herbs; no drippings, no salt); cool; fridge.",tm:["Gravy base: thickened?",5,"check"],steps:[["gravy",0],["gravy",1],["gravy",2],["gravy",3]],dish:[["gravy","cold","Base made, fridge \xB7 in Thu 2:50"]]},{id:"wed_1630_turkey",day:"wed",hm:"19:00",lane:"smoker",rid:"turkey",text:"Pellets: full hopper plus a spare bag for Thursday's smoke and 200\xB0F hot hold.",tm:null,steps:[],dish:[]},{id:"wed_1730_x",day:"wed",hm:"20:00",lane:"fridge",rid:null,text:"Fridge plan for Thursday; label each dish with its pull time.",tm:null,steps:[],dish:[]},{id:"thu_0900_dip",day:"thu",hm:"09:00",lane:"fridge",rid:"dip",text:"Cream cheese out of the fridge to soften.",tm:null,steps:[["dip",0]],dish:[]},{id:"thu_0900_turkey",day:"thu",hm:"09:00",lane:"fridge",rid:"turkey",text:"Herb butter out of the fridge to soften.",tm:null,steps:[["turkey",6]],dish:[]},{id:"thu_0900_eggs",day:"thu",hm:"09:00",lane:"stove",rid:"eggs",text:"Crisp the prosciutto; drain; airtight at room temperature.",tm:null,steps:[["eggs",5]],dish:[]},{id:"thu_0915_turkey",day:"thu",hm:"09:15",lane:"smoker",rid:"turkey",text:"Fill hopper; smoker to 250\xB0F.",tm:["Smoker at 250\xB0F?",20,"check"],steps:[["turkey",7]],dish:[]},{id:"thu_0925_turkey",day:"thu",hm:"09:25",lane:"prep",rid:"turkey",text:"Herb butter under the skin; rub lightly outside.",tm:null,steps:[["turkey",8]],dish:[]},{id:"thu_1000_turkey",day:"thu",hm:"10:00",lane:"smoker",rid:"turkey",text:"Turkey on, skin up, drip pan below, probe in the thigh.",tm:["Turkey: first temperature check",60,"temp"],steps:[["turkey",9],["turkey",10]],dish:[["turkey","hot","On the smoker"]],tips:[["Smoker trouble?","Turkey to the oven at 350\xB0F on its sheet pan; stuffing and green beans to the cooler hot box; mac bakes after."]]},{id:"thu_1030_dip",day:"thu",hm:"10:30",lane:"prep",rid:"dip",text:"Make the roe dip (\xBE of the roe folded in); cover; fridge.",tm:null,steps:[["dip",1],["dip",2],["dip",3]],dish:[["dip","cold","Made, fridge \xB7 out 2:30"]]},{id:"thu_1115_turkey",day:"thu",hm:"11:15",lane:"smoker",rid:"turkey",text:"Log temperature; check pellets.",tm:["Turkey: temperature check",60,"temp"],steps:[["turkey",10]],dish:[]},{id:"thu_1200_sprouts",day:"thu",hm:"12:00",lane:"stove",rid:"sprouts",text:"Sprouts: boil until just tender (our method), dry well, fridge.",tm:["Sprouts: just tender? (check 4\u20136 min)",4,"check"],steps:[["sprouts",1],["sprouts",2]],dish:[["sprouts","cold","Boiled, fridge \xB7 char 3:40"]]},{id:"thu_1200_salad",day:"thu",hm:"12:00",lane:"fridge",rid:"salad",text:"Wash and dry greens; roll in towels; fridge.",tm:null,steps:[["salad",2]],dish:[["salad","cold","Greens washed, fridge"]]},{id:"thu_1200_x",day:"thu",hm:"12:00",lane:"prep",rid:null,text:"Set out every serving bowl, platter, utensil and the gravy boat; put a note on each with its dish. Plates and napkins on the table.",tm:null,steps:[],dish:[]},{id:"thu_1215_turkey",day:"thu",hm:"12:15",lane:"smoker",rid:"turkey",text:"Log temperature. If the thigh is about 130\xB0F, raise the smoker to 325\u2013350\xB0F now.",tm:["Turkey: temperature check",30,"temp"],steps:[["turkey",11]],dish:[]},{id:"thu_1230_mac",day:"thu",hm:"12:30",lane:"stove",rid:"mac",text:"GF panko topping; cool; airtight.",tm:null,steps:[["mac",2]],dish:[["mac","cold","Topping made"]]},{id:"thu_1245_turkey",day:"thu",hm:"12:45",lane:"smoker",rid:"turkey",text:"Smoker at 325\u2013350\xB0F (crisp skin). Check every 20\u201330 min from now.",tm:["Turkey: temperature check",25,"temp"],steps:[["turkey",11]],dish:[]},{id:"thu_1245_sprouts",day:"thu",hm:"12:45",lane:"stove",rid:"sprouts",text:"Toast the rice crisps with cayenne; cool; airtight.",tm:["Crisps: toasted?",1,"check"],steps:[["sprouts",3]],dish:[["sprouts","cold","Crisps ready \xB7 char 3:40"]]},{id:"thu_1315_mash",day:"thu",hm:"13:15",lane:"prep",rid:"mash",text:"Cut potatoes; cold water; fridge.",tm:null,steps:[["mash",0]],dish:[["mash","cold","Cut, in water, fridge"]]},{id:"thu_1330_stuffing",day:"thu",hm:"13:30",lane:"stove",rid:"stuffing",text:"Break the dried bread into pieces; warm the wet mix until the butter melts.",tm:null,steps:[["stuffing",3],["stuffing",4]],dish:[]},{id:"thu_1345_eggs",day:"thu",hm:"13:45",lane:"prep",rid:"eggs",text:"Pipe deviled eggs; cover; fridge.",tm:null,steps:[["eggs",6]],dish:[["eggs","cold","Piped, fridge \xB7 out 2:30"]]},{id:"thu_1345_stuffing",day:"thu",hm:"13:45",lane:"prep",rid:"stuffing",text:"Mix stuffing (bread + wet mix + broth added gradually); taste; into buttered casserole; foil on.",tm:null,steps:[["stuffing",5]],dish:[["stuffing","act","Mixed, in the dish"]]},{id:"thu_1350_stuffing",day:"thu",hm:"13:50",lane:"oven",rid:"stuffing",text:"Oven to 350\xB0F for the stuffing and green beans.",tm:["Oven at 350\xB0F?",15,"check"],steps:[],dish:[]},{id:"thu_1400_turkey",day:"thu",hm:"14:00",lane:"smoker",rid:"turkey",text:"Turkey done window opens (2:00\u20132:45). Done only at 165\xB0F in breast, thigh and wing.",tm:["Turkey: temperature check",20,"temp"],steps:[["turkey",12]],dish:[],tips:[["Turkey done early?","Rest it tented 30 minutes, then foil and into the smoker at 200\xB0F (or the cooler hot box). Check it stays 140\xB0F or hotter. Carve at 3:20 as planned."],["Turkey running late?","1:45 PM, breast under 145\xB0F: smoker to 350\xB0F now. 2:45 PM, any spot under 155\xB0F: keep going; sides hold in the cooler hot box. 3:15 PM, still not 165\xB0F everywhere: cut off the leg quarters, or move it to the oven after the mac (3:35, at 350\u2013425\xB0F). Push dinner to 4:30 rather than serve it under 165\xB0F."]]},{id:"thu_1405_stuffing",day:"thu",hm:"14:05",lane:"oven",rid:"stuffing",text:"Stuffing in, covered.",tm:["Stuffing: uncover",35,"done"],steps:[["stuffing",6]],dish:[["stuffing","hot","Oven, covered"]]},{id:"thu_1430_gbc",day:"thu",hm:"14:30",lane:"oven",rid:"gbc",text:"Green bean casserole in from the fridge, covered.",tm:["Green beans: covered stage (check heat)",30,"check"],steps:[["gbc",6]],dish:[["gbc","hot","Oven, covered"]]},{id:"thu_1430_eggs",day:"thu",hm:"14:30",lane:"prep",rid:"eggs",text:"Deviled eggs out: top with prosciutto and chives.",tm:null,steps:[["eggs",7]],dish:[["eggs","cold","Out \xB7 fridge by 4:30"]]},{id:"thu_1430_dip",day:"thu",hm:"14:30",lane:"prep",rid:"dip",text:"Roe dip out: top it; chips alongside.",tm:null,steps:[["dip",4]],dish:[["dip","cold","Out \xB7 fridge by 4:30"]]},{id:"thu_1435_mac",day:"thu",hm:"14:35",lane:"stove",rid:"mac",text:"Burner 2: pasta water on.",tm:["Pasta water boiling?",15,"check"],steps:[["mac",3]],dish:[["mac","act","Water on, burner 2"]]},{id:"thu_1440_stuffing",day:"thu",hm:"14:40",lane:"oven",rid:"stuffing",text:"Uncover stuffing; bake to 165\xB0F in the center.",tm:["Stuffing: check center 165\xB0F",20,"check"],steps:[["stuffing",7]],dish:[["stuffing","hot","Oven \xB7 to 165\xB0F"]],tips:[["Not 165\xB0F by 3:00?","Leave it in while the oven climbs to 425\xB0F; it fits beside the mac. Pull it at 165\xB0F, then into the hold."]]},{id:"thu_1440_mash",day:"thu",hm:"14:40",lane:"stove",rid:"mash",text:"Burner 1: potato water on.",tm:["Water boiling?",20,"check"],steps:[["mash",1]],dish:[["mash","act","Water on, burner 1"]]},{id:"thu_1440_mac",day:"thu",hm:"14:40",lane:"stove",rid:"mac",text:"Burner 3: mac sauce.",tm:["Sauce: reduced by a third?",10,"check"],steps:[["mac",4],["mac",5],["mac",6]],dish:[["mac","act","Sauce, burner 3"]]},{id:"thu_1445_turkey",day:"thu",hm:"14:45",lane:"smoker",rid:"turkey",text:"Turkey off once it's 165\xB0F everywhere: tent, rest. Smoker to its lowest setting for the hot hold (aim 200\u2013225\xB0F); open the lid a few minutes so it drops faster.",tm:null,steps:[["turkey",13]],dish:[["turkey","hot","Resting, tented"]],tips:[["Not 165\xB0F everywhere yet?","1:45 PM, breast under 145\xB0F: smoker to 350\xB0F now. 2:45 PM, any spot under 155\xB0F: keep going; sides hold in the cooler hot box. 3:15 PM, still not 165\xB0F everywhere: cut off the leg quarters, or move it to the oven after the mac (3:35, at 350\u2013425\xB0F). Push dinner to 4:30 rather than serve it under 165\xB0F."]]},{id:"thu_1450_gravy",day:"thu",hm:"14:50",lane:"stove",rid:"gravy",text:"Burner 4: rewarm the gravy base, whisk in the drippings (taste first), full boil; hold on lowest.",tm:["Gravy: boiled and tasted?",5,"check"],steps:[["gravy",4],["gravy",5],["gravy",6],["gravy",7]],dish:[["gravy","hot","Burner 4, lowest"]],tips:[["Not much drippings?","Whisk 1 cup broth into the base instead; that's why a cup of broth is held back."]]},{id:"thu_1452_mac",day:"thu",hm:"14:52",lane:"stove",rid:"mac",text:"Burner 2: elbows in, 2 min short of al dente.",tm:["Pasta: 2 min short of al dente",7,"check"],steps:[["mac",7]],dish:[]},{id:"thu_1500_stuffing",day:"thu",hm:"15:00",lane:"smoker",rid:"stuffing",text:"Stuffing (165\xB0F) out, covered, into the 200\xB0F smoker hold.",tm:null,steps:[["stuffing",8]],dish:[["stuffing","hot","Smoker hold"]],tips:[["Smoker not free or not holding 200\xB0F?","Hot-hold backup: a dry cooler, preheated with hot water for 10 minutes then dried, lined with towels. Pans go in covered; check 140\xB0F or hotter at 3:30 and 3:50. Reheat anything that drops below to 165\xB0F."]]},{id:"thu_1500_gbc",day:"thu",hm:"15:00",lane:"smoker",rid:"gbc",text:"Green beans out, covered, into the smoker hold.",tm:null,steps:[["gbc",7]],dish:[["gbc","hot","Smoker hold"]],tips:[["Smoker not free or not holding 200\xB0F?","Hot-hold backup: a dry cooler, preheated with hot water for 10 minutes then dried, lined with towels. Pans go in covered; check 140\xB0F or hotter at 3:30 and 3:50. Reheat anything that drops below to 165\xB0F."]]},{id:"thu_1500_oven425",day:"thu",hm:"15:00",lane:"oven",rid:"mac",text:"Oven up to 425\xB0F for the mac.",tm:["Oven at 425\xB0F?",12,"check"],steps:[],dish:[]},{id:"thu_1500_mash",day:"thu",hm:"15:00",lane:"stove",rid:"mash",text:"Burner 1: potatoes in.",tm:["Potatoes: knife-tender?",15,"check"],steps:[["mash",2]],dish:[["mash","hot","Simmering, burner 1"]]},{id:"thu_1500_cran",day:"thu",hm:"15:00",lane:"fridge",rid:"cran",text:"Cranberry sauce out of the fridge.",tm:null,steps:[["cran",4]],dish:[["cran","cold","Out on the counter"]]},{id:"thu_1500_salad",day:"thu",hm:"15:00",lane:"fridge",rid:"salad",text:"Vinaigrette out of the fridge.",tm:null,steps:[["salad",3]],dish:[["salad","cold","Vinaigrette out"]]},{id:"thu_1503_mac",day:"thu",hm:"15:03",lane:"prep",rid:"mac",text:"Assemble the mac and cheese.",tm:null,steps:[["mac",8]],dish:[["mac","act","Assembled"]]},{id:"thu_1512_mac",day:"thu",hm:"15:12",lane:"oven",rid:"mac",text:"Mac in at 425\xB0F.",tm:["Mac: bubbling and golden?",20,"check"],steps:[["mac",9]],dish:[["mac","hot","Oven, 425\xB0F"]]},{id:"thu_1515_mash",day:"thu",hm:"15:15",lane:"stove",rid:"mash",text:"Burner 3: brown butter. Drain potatoes (save water); mash; hold covered on burner 1, lowest.",tm:null,steps:[["mash",3],["mash",4],["mash",5]],dish:[["mash","hot","Mashed \xB7 burner 1, lowest"]]},{id:"thu_1520_turkey",day:"thu",hm:"15:20",lane:"prep",rid:"turkey",text:"Carve; platter; foil; into the 200\xB0F smoker hold.",tm:null,steps:[["turkey",14]],dish:[["turkey","hot","Carved \xB7 smoker hold"]]},{id:"thu_1530_x",day:"thu",hm:"15:30",lane:"smoker",rid:null,text:"Hot-hold check: stuffing and green beans read 140\xB0F or hotter.",tm:null,steps:[],dish:[]},{id:"thu_1530_sprouts",day:"thu",hm:"15:30",lane:"prep",rid:"sprouts",text:"Chop the cilantro and mint into the sprouts dressing.",tm:null,steps:[["sprouts",4]],dish:[]},{id:"thu_1535_mac",day:"thu",hm:"15:35",lane:"oven",rid:"mac",text:"Mac out; panko + chives on; tent loosely with foil. Oven off, door cracked so it falls toward 350\xB0F.",tm:null,steps:[["mac",10]],dish:[["mac","hot","Counter, tented"]]},{id:"thu_1540_gbc",day:"thu",hm:"15:40",lane:"oven",rid:"gbc",text:"Green beans back in uncovered. The oven is still hotter than 350\xB0F, so look at 5 minutes.",tm:["Green beans: bubbling?",5,"check"],steps:[["gbc",8]],dish:[["gbc","hot","Oven, uncovered"]]},{id:"thu_1540_sprouts",day:"thu",hm:"15:40",lane:"stove",rid:"sprouts",text:"Burner 5: char sprouts, batch 1 then 2.",tm:["Sprouts batch 1: charred?",5,"check"],steps:[["sprouts",5],["sprouts",6]],dish:[["sprouts","hot","Charred, burner 5"]]},{id:"thu_1545_salad",day:"thu",hm:"15:45",lane:"prep",rid:"salad",text:"Slice endive; plain lettuce for Mom first.",tm:null,steps:[["salad",4]],dish:[["salad","act","Endive sliced \xB7 Mom's plated"]]},{id:"thu_1550_salad",day:"thu",hm:"15:50",lane:"prep",rid:"salad",text:"Toss the salad and plate it.",tm:null,steps:[["salad",5]],dish:[["salad","act","Tossed and plated"]]},{id:"thu_1550_sprouts",day:"thu",hm:"15:50",lane:"prep",rid:"sprouts",text:"Dress the sprouts lightly (rice on the side).",tm:null,steps:[["sprouts",7]],dish:[["sprouts","hot","Dressed \xB7 ready"]]},{id:"thu_1550_gbc",day:"thu",hm:"15:50",lane:"prep",rid:"gbc",text:"Crispy onions on the green beans.",tm:null,steps:[["gbc",9]],dish:[["gbc","hot","Onions on \xB7 ready"]]},{id:"thu_1550_gravy",day:"thu",hm:"15:50",lane:"prep",rid:"gravy",text:"Gravy into the boat.",tm:null,steps:[["gravy",8]],dish:[["gravy","hot","In the boat"]]},{id:"thu_1550_cran",day:"thu",hm:"15:50",lane:"prep",rid:"cran",text:"Cranberry sauce into the bowl; zest on top.",tm:null,steps:[["cran",5]],dish:[["cran","cold","In the bowl, zest on"]]},{id:"thu_1555_x",day:"thu",hm:"15:55",lane:"prep",rid:null,text:"Spot-check every hot dish: 140\xB0F or hotter. Anything cooler gets reheated to 165\xB0F (covered, in the microwave or the oven), checked again, then served. Dinner can wait a few minutes.",tm:null,steps:[],dish:[]},{id:"thu_1600_x",day:"thu",hm:"16:00",lane:"prep",rid:null,text:"Dinner. Sit down; anything still cooking can wait for you.",tm:null,steps:[],dish:[]},{id:"thu_1630_eggs",day:"thu",hm:"16:30",lane:"fridge",rid:"eggs",text:"Two-hour rule: deviled eggs back in the fridge.",tm:null,steps:[],dish:[["eggs","cold","Back in the fridge"]]},{id:"thu_1630_dip",day:"thu",hm:"16:30",lane:"fridge",rid:"dip",text:"Two-hour rule: roe dip back in the fridge.",tm:null,steps:[],dish:[["dip","cold","Back in the fridge"]]},{id:"thu_1645_cake",day:"thu",hm:"16:45",lane:"fridge",rid:"cake",text:"Cake out of the fridge (dessert about 5:15, proposed).",tm:null,steps:[["cake",5]],dish:[["cake","cold","Out for dessert"]]},{id:"thu_1800_x",day:"thu",hm:"18:00",lane:"fridge",rid:null,text:"Two-hour rule: everything back in the fridge. Turkey off the bone into shallow containers.",tm:null,steps:[],dish:[]}],shop:[["Butter","55 tbsp + pan greasing: turkey 8, stuffing 16, cake 16, mash 6, mac 4, gravy 3, green beans 2","64 tbsp ordered","ok","Matches your earlier total exactly."],["Heavy cream","4\xBD cups + 1 tbsp: mac 3 c, green beans 1\xBD c, dip 1 tbsp","6 cups ordered","ok",""],["Chicken broth","\u22489\u201311 cups allowance: stuffing 4\u20136 (added gradually), green beans 2, gravy 2\u20133","12 cups ordered","ok","Keep a cup back in case drippings are scarce."],["Eggs","12: deviled 8, cake 4","18 ordered","ok",""],["Cream cheese","16 oz: dip 8, cake 8","2 \xD7 8 oz","ok",""],["Fresh thyme","\u22487 tbsp + 2 tsp leaves: butter 4 tbsp, mac 3 tbsp, gravy 1 tsp, vinaigrette \u22481 tsp","3 packages","chk","Pick and measure Wednesday."],["Sage","Fresh: \xBC cup chopped (turkey butter) + 1 tsp (gravy). Dried: stuffing, to taste","Fresh and dried on hand","ok","Fresh for the turkey butter and gravy; dried for the stuffing, as the family recipe has it."],["Soy sauce","1 tsp dark (Green beans)","On hand (dark)","ok","Halved from the recipe's 2 tsp regular."],["Salt for brine","\u2248460 g for 2 gallons (Himalayan)","On hand, amount unknown","chk","Weigh it on your kitchen scale; make sure there's at least 460 g."],["Brown sugar","1\xBD cups for 2 gallons of brine","On hand","chk","Check the amount."],["Fresh parsley","\u2248\u2154 cup: butter \xBC c, panko \u2153 c","Not in your notes","chk","Stuffing uses dried parsley flakes (on hand)."],["Chives","\u2248\xBD cup: butter \xBC c, eggs 2 tbsp, mac garnish","Not in your notes","chk",""],["Dill, scallion, lemons","Dip: 2 tbsp dill + sprigs, 1 scallion; lemon for dip + green beans","Not in your notes","chk",""],["Mint, cilantro, lime, red chile","Sprouts dressing","Not in your notes","chk",""],["Shallots","\u22482: mac 3 tbsp, vinaigrette \xBC cup","Not in your notes","chk",""],["Garlic","\u22481 head","Not in your notes","chk",""],["Onion, celery","Turkey butter \xBC c onion; stuffing \xBD\u20131 c each","Not in your notes","chk",""],["Sour cream","\xBD cup (dip)","Not in your notes","chk",""],["Mac cheeses","Cheddar 2 c, gruy\xE8re 1\xBD c, pecorino \u2153 c, mascarpone \u2153 c","Not in your notes","chk",""],["Gochujang, gochugaru","2 tbsp each","Not in your notes","chk","Regular gochujang (not GF) is fine for the mac."],["Hot sauce","2 tsp (mac)","Not in pantry list","chk",""],["Paprika, garlic powder, onion powder","2 tbsp each (rub)","Not in pantry list","chk","Pepper and dried thyme are on hand."],["Powdered sugar","16 oz (cake)","On a grocery order","chk","Needed by Wednesday 3:25 PM for the cake. Tick it off when it arrives; check it wasn't substituted."],["Fresh oranges","\u22486 (1\xBD cups juice + zest)","On a grocery order","chk","Needed by Wednesday 9:00 AM for the cranberry sauce (1\xBD batch). If you're short, top up the juice with the bottled OJ."],["Maple syrup","\xBE cup (cranberry, 1\xBD batch)","Not in your notes","chk",""],["GF brown rice crisps","\xBD cup","Ordered","ok",""],["Gluten-free flour","\xBC cup + 3 tbsp: Green beans \xBC c, gravy 3 tbsp","Not in your notes","chk",""],["Gluten-free panko","\xBD cup","Not in your notes","chk",""],["Neutral oil","2 tbsp green beans + 2 tbsp sprouts","Not in your notes","chk","Olive oil is on hand."],["Salad greens","2 butter lettuces, romaine hearts as needed, 2 of 3 endive","Ordered","ok","Third endive is spare."],["Salmon roe","\u2248100 g","2 \xD7 1.75 oz (\u224899 g)","ok",""],["Lobster tails","3","Ordered","ok",""],["Chicken hearts + liver","\u2248\xBC lb each (our estimate); hearts only from the mixed pack","Ordered","jc","Gizzards not used."],["Turkey","17.6 lb","Sprouts, 16\u201320 lb range","jc","Arrived Tuesday: fresh (no salt solution on the label), partly icy from shipping."],["Almond milk, bottled OJ","Not used","Ordered","no","Kept out of the recipes as agreed."]],assume:["Turkey arrived Tuesday: 17.6 lb, fresh, no added salt solution, partly icy from shipping (the fridge and the cold brine finish the thaw). Thursday it goes on at 10:00, 15 minutes earlier than planned for a 16 lb bird.","Two cooks: A runs the turkey, oven and gravy; B runs the potatoes, pasta, mac sauce, sprouts and cold dishes. Burners (5-burner stove): 1 potatoes \xB7 2 pasta, then free as a spare \xB7 3 mac sauce, then brown butter \xB7 4 gravy \xB7 5 sprouts skillet.","Appetizers at 2:30 PM and dessert around 5:15 PM are proposed defaults.","Brine: 230 g salt per gallon (the recipe's 1 cup coarse kosher, read as Morton), about 11\xBD hours: in at 9:30 PM Tuesday, out at 9 AM Wednesday (the recipe says 10, so expect a touch saltier bird and drippings). Your first salt brine (last year was buttermilk), so the strength is the recipe's.","Hot hold: the pellet smoker set to 200\xB0F once the turkey comes off, verified with a thermometer at 140\xB0F or hotter. Foil alone doesn't count. You've confirmed it holds 200\xB0F.","Reno is about 4,500 ft up: water boils cooler and takes longer, so every boil has a tenderness check, not a fixed time. The cake gets no altitude changes.","Fridge: one full shelf for the turkey Wednesday night, plus room for the green beans, cake, cranberry, eggs, lobster, vinaigrette, dressing and gravy base. A cooler with ice can take drinks and produce.","Mom: only the potato bowl and her plain lettuce are agreed. No other dish is labeled for her."],optional:["Simmer the turkey neck and backbone Wednesday into a little stock for the gravy (more turkey flavor if smoker drippings are thin).","Whipped cream for the gooey cake (Paula Deen's suggestion).","A leave-in probe thermometer with an alarm set to 160\xB0F as a heads-up. The 165\xB0F checks in three spots still decide."],ifs:[["Smoker won't hold 200\xB0F, or the turkey is still on it","Hot-hold backup: a dry cooler, preheated with hot water for 10 minutes then dried, lined with towels. Pans go in covered; check 140\xB0F or hotter at 3:30 and 3:50. Reheat anything that drops below to 165\xB0F."],["Turkey finishes early (before about 2:15)","Rest it tented 30 minutes, then foil and into the smoker at 200\xB0F (or the cooler hot box). Check it stays 140\xB0F or hotter. Carve at 3:20 as planned."],["Turkey running late","1:45 PM, breast under 145\xB0F: smoker to 350\xB0F now. 2:45 PM, any spot under 155\xB0F: keep going; sides hold in the cooler hot box. 3:15 PM, still not 165\xB0F everywhere: cut off the leg quarters, or move it to the oven after the mac (3:35, at 350\u2013425\xB0F). Push dinner to 4:30 rather than serve it under 165\xB0F."],["Smoker trouble (pellets, wind, flame-out)","Turkey to the oven at 350\xB0F on its sheet pan; stuffing and green beans to the cooler hot box; mac bakes after."],["Stuffing isn't 165\xB0F by 3:00","Leave it in while the oven climbs to 425\xB0F; it fits beside the mac. Pull it at 165\xB0F, then into the hold."],["Too little drippings","Whisk 1 cup broth into the gravy base instead; that's why a cup of broth is held back."]],safe:[["Turkey","165\xB0F in the thickest part of the breast, the innermost thigh and the innermost wing.","https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/poultry/happy-thanksgiving"],["Brining","Turkey fully submerged and kept in the fridge or a cooler with ice (40\xB0F or colder).","https://www.fsis.usda.gov/HelloFresh"],["Smoker","Keep the smoker at 225\u2013300\xB0F or hotter while cooking (our 325\u2013350\xB0F finish is hotter, which is fine).","https://www.fsis.usda.gov/es/node/3555"],["Stuffing","Prep wet and dry parts ahead and chill them separately; mix just before baking; bake to 165\xB0F. Cook raw meats first.","https://www.fsis.usda.gov/es/node/3758"],["Hot holding","Hot food stays at 140\xB0F or hotter.","https://www.fsis.usda.gov/es/node/3288"],["Two-hour rule","Nothing perishable sits out more than 2 hours. Leftovers in shallow containers in the fridge within 2 hours.","https://www.fsis.usda.gov/HelloFresh"],["Reheating","Leftovers to 165\xB0F; sauces and gravies to a rolling boil.","https://www.fsis.usda.gov/es/node/3288"]],dishes:[{id:"eggs",name:"Deviled eggs",hot:!1},{id:"dip",name:"Salmon roe dip",hot:!1},{id:"turkey",name:"Turkey",hot:!0},{id:"gravy",name:"Gravy",hot:!0},{id:"stuffing",name:"Stuffing",hot:!0},{id:"gbc",name:"Green bean casserole",hot:!0},{id:"sprouts",name:"Brussels sprouts",hot:!0},{id:"mash",name:"Mashed potatoes",hot:!0},{id:"mac",name:"Lobster mac",hot:!0},{id:"cran",name:"Cranberry sauce",hot:!1},{id:"salad",name:"Salad",hot:!1},{id:"cake",name:"Gooey butter cake",hot:!1}],hotCheck:{day:"thu",from:"15:30",to:"16:15"},stations:{smoker:[["wed","19:00","19:15","","Pellet check"],["thu","09:15","10:00","250\xB0F","Heating"],["thu","10:00","12:30","250\xB0F","Turkey"],["thu","12:30","14:45","325\u2013350\xB0F","Turkey (done window 2:00\u20132:45)"],["thu","14:45","15:00","dropping","Turkey resting"],["thu","15:00","16:15","200\u2013225\xB0F","Hot hold"]],oven:[["wed","15:25","15:50","350\xB0F","Preheating for the cake"],["wed","15:50","16:45","350\xB0F","Gooey butter cake"],["thu","13:50","14:05","350\xB0F","Preheating"],["thu","14:05","14:30","350\xB0F","Stuffing"],["thu","14:30","15:00","350\xB0F","Stuffing \xB7 green beans"],["thu","15:00","15:12","\u2192 425\xB0F","Heating for the mac"],["thu","15:12","15:35","425\xB0F","Lobster mac"],["thu","15:35","15:40","off","Cooling"],["thu","15:40","15:50","\u2248390\xB0F \u2193","Green beans, uncovered"],["thu","15:50","16:15","warm","Reheat spot"]],b1:[["wed","09:00","09:30","","Cranberry sauce"],["wed","09:30","10:00","","Eggs"],["wed","10:30","10:45","","Lobster tails"],["wed","11:00","11:30","","Stuffing wet mix"],["wed","14:30","15:10","","Green bean water"],["thu","09:00","09:15","","Prosciutto"],["thu","12:00","12:20","","Sprouts boiling"],["thu","13:30","13:45","","Stuffing wet mix"],["thu","14:40","15:00","","Potato water"],["thu","15:00","15:15","","Potatoes"],["thu","15:15","16:00","lowest","Mashed potatoes"]],b2:[["wed","14:45","15:15","","Mushroom sauce"],["wed","18:00","18:15","","Rice crisps"],["wed","18:15","18:30","","Panko topping"],["thu","14:35","14:52","","Pasta water"],["thu","14:52","15:00","","Elbows"]],b3:[["thu","14:40","15:03","","Mac sauce"],["thu","15:15","15:20","","Brown butter"]],b4:[["wed","18:30","18:50","","Gravy base"],["thu","14:50","15:00","","Gravy"],["thu","15:00","16:00","lowest","Gravy"]],b5:[["thu","15:40","15:52","high","Sprouts skillet"]]},runs:[{st:"b1",r:"cran",l:"Cranberry sauce",from:"wed_0900_cran",to:"wed_0900_cran",until:"09:30"},{st:"b1",r:"eggs",l:"Eggs",from:"wed_0930_eggs",to:"wed_0930_eggs",until:"10:00"},{st:"b1",r:"mac",l:"Lobster tails",from:"wed_1030_mac",to:"wed_1030_mac",until:"10:45"},{st:"b1",r:"stuffing",l:"Stuffing wet mix",from:"wed_1100_stuffing",to:"wed_1100_stuffing",until:"11:30"},{st:"b1",r:"gbc",l:"Green bean water",from:"wed_1200_gbc",to:"wed_1200_gbc",until:"15:10"},{st:"b2",r:"gbc",l:"Mushroom sauce",from:"wed_1200_gbc",to:"wed_1200_gbc",until:"15:15"},{st:"b2",r:"sprouts",l:"Rice crisps",from:"thu_1245_sprouts",to:"thu_1245_sprouts",until:"12:50"},{st:"b2",r:"mac",l:"Panko topping",from:"thu_1230_mac",to:"thu_1230_mac",until:"12:45"},{st:"b1",r:"eggs",l:"Prosciutto",from:"thu_0900_eggs",to:"thu_0900_eggs",until:"09:15"},{st:"b1",r:"sprouts",l:"Sprouts",from:"thu_1200_sprouts",to:"thu_1200_sprouts",until:"12:20"},{st:"b1",r:"stuffing",l:"Stuffing wet mix",from:"thu_1330_stuffing",to:"thu_1330_stuffing",until:"13:45"},{st:"b1",r:"mash",l:"Potatoes",from:"thu_1440_mash",to:"thu_1600_x",until:"16:00"},{st:"b2",r:"mac",l:"Pasta",from:"thu_1435_mac",to:"thu_1452_mac",until:"15:00"},{st:"b3",r:"mac",l:"Mac sauce",from:"thu_1440_mac",to:"thu_1503_mac",until:"15:03"},{st:"b4",r:"gravy",l:"Gravy",from:"thu_1450_gravy",to:"thu_1550_gravy",until:"16:00"},{st:"b3",r:"mash",l:"Brown butter",from:"thu_1515_mash",to:"thu_1515_mash",until:"15:20"},{st:"b5",r:"sprouts",l:"Sprouts",from:"thu_1540_sprouts",to:"thu_1540_sprouts",until:"15:52"},{st:"oven",r:"cake",l:"Gooey butter cake",from:"wed_1255_cake",to:"wed_1255_cake",until:"16:45"},{st:"b4",r:"gravy",l:"Gravy base",from:"wed_1600_gravy",to:"wed_1600_gravy",until:"18:50"},{st:"oven",r:"stuffing",l:"Stuffing",from:"thu_1405_stuffing",to:"thu_1500_stuffing",until:"15:00"},{st:"oven",r:"gbc",l:"Green beans",from:"thu_1430_gbc",to:"thu_1500_gbc",until:"15:00"},{st:"oven",r:"mac",l:"Lobster mac",from:"thu_1512_mac",to:"thu_1535_mac",until:"15:35"},{st:"oven",r:"gbc",l:"Green beans",from:"thu_1540_gbc",to:"thu_1550_gbc",until:"15:50"},{st:"smoker",r:"turkey",l:"Turkey",from:"thu_1000_turkey",to:"thu_1445_turkey",until:"14:45"},{st:"smoker",r:"stuffing",l:"Stuffing",from:"thu_1500_stuffing",to:"thu_1600_x",until:"16:15"},{st:"smoker",r:"gbc",l:"Green beans",from:"thu_1500_gbc",to:"thu_1540_gbc",until:"15:40"},{st:"smoker",r:"turkey",l:"Carved turkey",from:"thu_1520_turkey",to:"thu_1600_x",until:"16:15"},{st:"smoker",r:"turkey",l:"Heating up",from:"thu_0915_turkey",to:"thu_1000_turkey",until:"10:00"},{st:"oven",r:"stuffing",l:"Heating up",from:"thu_1350_stuffing",to:"thu_1405_stuffing",until:"14:05"},{st:"oven",r:"mac",l:"Heating to 425\xB0F",from:"thu_1500_oven425",to:"thu_1512_mac",until:"15:12"}],follows:{gravy:["turkey"]}};var Ei={thanksgiving_2026:Ks};var ba=c=>c.map(l=>[l.s,l.m,l.d,l.f].join(",")).join(";"),xa=c=>(c||"").split(";").map(l=>l.split(",")).filter(l=>l.length===4&&/^-?\d+$/.test(l[1])&&/^\d\d:\d\d$/.test(l[3])).map(([l,t,e,i])=>({s:l,m:Number(t),d:e,f:i})),Xt=class{constructor(l){this.key=l;this.live=!1;this.s={done:{},temps:[],timers:[],alarms:!0,steps:{},hot:{},focus:"",places:[]};try{let t=localStorage.getItem(l);t&&(this.s=Object.assign(this.s,JSON.parse(t)))}catch{}}save(){try{localStorage.setItem(this.key,JSON.stringify(this.s))}catch{}}isDone(l){return!!this.s.done[l]}setDone(l,t){this.s.done[l]=t,this.save()}setMany(l,t){l.forEach(e=>this.s.done[e]=t),this.save()}latest(l){let t=this.s.temps.filter(e=>e.loc===l);return t.length?t[t.length-1]:null}inkbird(l){return!1}readings(){return this.s.temps.slice()}logTemps(l){Object.keys(l).forEach(t=>this.s.temps.push({t:Date.now(),loc:t,f:l[t]})),this.save()}removeReading(l){this.s.temps.splice(l,1),this.save()}timers(){let l=Date.now();return this.s.timers.map(t=>Object.assign({},t,{rang:t.end<=l}))}async startTimer(l,t,e){let i=this.s.timers.find(s=>s.label===l&&s.end>Date.now());return i?(i.end=Date.now()+t*6e4,i.total=t*6e4):this.s.timers.push({key:String(Date.now()+Math.random()),label:l,kind:e,end:Date.now()+t*6e4,total:t*6e4,rang:!1}),this.save(),null}stopTimer(l){this.s.timers=this.s.timers.filter(t=>t.key!==l),this.save()}plus5(l){let t=this.s.timers.find(e=>e.key===l);t&&(t.end+=3e5,t.total+=3e5,this.save())}alarmsOn(){return this.s.alarms}setAlarms(l){this.s.alarms=l,this.save()}getStep(l){return this.s.steps[l]||0}setStep(l,t){this.s.steps[l]=t,this.s.focus=l,this.save()}isHot(l){return!!this.s.hot[l]}setHot(l,t){this.s.hot[l]=t,this.save()}focus(){return this.s.focus||""}shifts(){return this.s.shift||[]}setShifts(l){this.s.shift=l,this.save()}ackedAt(){return this.s.ack||0}setAck(l){this.s.ack=l,this.save()}setFocus(l){this.s.focus=l,this.save()}places(){return(this.s.places||[]).slice()}setPlace(l,t,e){this.s.places=(this.s.places||[]).filter(i=>i.i!==l&&e(i)),t&&this.s.places.push({i:l,st:t,at:Date.now()}),this.save()}exportCode(){let l={v:2,done:Object.keys(this.s.done).filter(t=>this.s.done[t]),steps:this.s.steps,hot:Object.keys(this.s.hot).filter(t=>this.s.hot[t]),places:this.s.places||[],temps:this.s.temps.map(t=>({loc:t.loc,f:t.f,t:t.t})),timers:this.s.timers.filter(t=>t.end>Date.now()).map(t=>({label:t.label,kind:t.kind,end:t.end}))};return btoa(unescape(encodeURIComponent(JSON.stringify(l))))}resetAll(){this.s={done:{},temps:[],timers:[],alarms:!0,steps:{},hot:{},focus:"",places:[]},this.save()}sig(){return JSON.stringify([this.s.done,this.s.temps.length,this.s.timers.map(l=>l.key+l.end),this.s.alarms,this.s.steps,this.s.hot,this.s.places,this.s.focus,this.s.shift||[]])}},O=["breast","thigh","wing"];function Js(c){let l=String(c||"0:00:00").split(":").map(Number);for(;l.length<3;)l.unshift(0);return((l[0]*60+l[1])*60+l[2])*1e3}var Ze=class{constructor(l,t,e,i){this.prefix=l;this.pool=t;this.since=e;this.onChange=i;this.live=!0;this.log=[];this.logSig="";this.logBusy=!1}st(l){return this.hass&&this.hass.states[l]}b(l){return"input_boolean."+this.prefix+"_"+l}hasEntities(){return!!this.st("input_boolean."+this.prefix+"_quiet")}isDone(l){let t=this.st(this.b(l));return!!t&&t.state==="on"}setDone(l,t){this.hass.callService("input_boolean",t?"turn_on":"turn_off",{},{entity_id:this.b(l)})}setMany(l,t){let e=l.map(i=>this.b(i)).filter(i=>this.st(i));for(let i=0;i<e.length;i+=40)this.hass.callService("input_boolean",t?"turn_on":"turn_off",{},{entity_id:e.slice(i,i+40)})}inkbird(l){for(let t=1;t<=4;t++){let e=this.st("sensor.smoke_probe_"+t),i=String(e&&e.attributes&&e.attributes.food||"").toLowerCase();if(e&&/^-?\d/.test(e.state)&&i.includes("turkey")&&i.includes(l))return!0}return!1}latest(l){let t=this.st("input_number."+this.prefix+"_turkey_"+l);if(!t)return null;let e=parseFloat(t.state);return e>30?{loc:l,f:Math.round(e),t:Date.parse(t.last_reported||t.last_updated)}:null}readings(){let l=O.map(t=>{let e=this.latest(t);return e?e.f+"@"+e.t:"-"}).join("|");return l!==this.logSig&&!this.logBusy&&(this.logSig=l,this.fetchLog()),this.log.length?this.log:O.map(t=>this.latest(t)).filter(t=>!!t)}async fetchLog(){this.logBusy=!0;try{let l=O.map(i=>"input_number."+this.prefix+"_turkey_"+i),t=await this.hass.callWS({type:"history/history_during_period",start_time:this.since,entity_ids:l,minimal_response:!0,no_attributes:!0,significant_changes_only:!1}),e=[];l.forEach((i,s)=>(t[i]||[]).forEach(n=>{let a=parseFloat(n.s);a>30&&e.push({loc:O[s],f:Math.round(a),t:(n.lu||n.lc||0)*1e3})})),e.sort((i,s)=>i.t-s.t),this.log=e,this.onChange()}catch{}this.logBusy=!1}logTemps(l){Object.keys(l).forEach(t=>this.hass.callService("input_number","set_value",{value:l[t]},{entity_id:"input_number."+this.prefix+"_turkey_"+t})),window.setTimeout(()=>{this.logSig="",this.onChange()},1500)}timers(){let l=[],t=Date.now();for(let e=1;e<=this.pool;e++){let i=this.st("timer.kitchen_"+e),s=this.st("input_text.kitchen_timer_"+e);if(!i||!s||!s.state||s.state==="unknown")continue;let n=s.state.indexOf("|"),a=n>0?s.state.slice(0,n):"check",r=n>0?s.state.slice(n+1):s.state;if(!r)continue;let d=Js(i.attributes.duration);if(i.state==="active"){let o=Date.parse(String(i.attributes.finishes_at));l.push({key:String(e),label:r,kind:a,end:o,total:d,rang:o<=t})}else i.state==="paused"?l.push({key:String(e),label:r,kind:a,end:t+Js(i.attributes.remaining),total:d,rang:!1}):l.push({key:String(e),label:r,kind:a,end:Date.parse(i.last_changed),total:d,rang:!0})}return l}async startTimer(l,t,e){try{let i=await this.hass.callService("script","kitchen_timer",{label:l,minutes:t,kind:e},void 0,!0,!0),s=i&&i.response;return s&&s.ok===!1?s.message||"No free timer.":null}catch(i){return"Couldn't start the timer: "+i.message}}stopTimer(l){this.hass.callService("script","kitchen_timer_stop",{slot:Number(l)})}plus5(l){this.hass.callService("script","kitchen_timer_add5",{slot:Number(l)})}alarmsOn(){let l=this.st("input_boolean."+this.prefix+"_quiet");return!l||l.state!=="on"}setAlarms(l){this.hass.callService("input_boolean",l?"turn_off":"turn_on",{},{entity_id:"input_boolean."+this.prefix+"_quiet"})}stepMap(){let l=this.st("input_text."+this.prefix+"_steps"),t={};return String(l?l.state:"").split(",").forEach(e=>{let[i,s]=e.split(":");i&&s&&!isNaN(Number(s))&&(t[i]=Number(s))}),t}getStep(l){return this.stepMap()[l]||0}setStep(l,t){let e=this.stepMap();e[l]=t;let i=Object.keys(e).filter(s=>e[s]>0&&!this.isDone(s)).map(s=>s+":"+e[s]).join(",");for(;i.length>250;)i=i.slice(i.indexOf(",")+1);this.hass.callService("input_text","set_value",{value:i},{entity_id:"input_text."+this.prefix+"_steps"}),this.hass.callService("input_text","set_value",{value:l},{entity_id:"input_text."+this.prefix+"_focus"})}isHot(l){let t=this.st("input_boolean."+this.prefix+"_hot_"+l);return!!t&&t.state==="on"}setHot(l,t){this.hass.callService("input_boolean",t?"turn_on":"turn_off",{},{entity_id:"input_boolean."+this.prefix+"_hot_"+l})}focus(){let l=this.st("input_text."+this.prefix+"_focus");return l?String(l.state):""}shifts(){let l=this.st("input_text."+this.prefix+"_shift");return l?xa(String(l.state)):[]}setShifts(l){this.hass.callService("input_text","set_value",{value:ba(l).slice(0,255)},{entity_id:"input_text."+this.prefix+"_shift"})}ackedAt(){let l=this.st("input_text."+this.prefix+"_ack"),t=l?Number(l.state):0;return isNaN(t)?0:t*1e3}setAck(l){this.hass.callService("input_text","set_value",{value:String(Math.round(l/1e3))},{entity_id:"input_text."+this.prefix+"_ack"})}setFocus(l){this.hass.callService("input_text","set_value",{value:l},{entity_id:"input_text."+this.prefix+"_focus"})}places(){let l=this.st("input_text."+this.prefix+"_places");return String(l?l.state:"").split(",").map(t=>t.match(/^(\d+)>(b[1-5]|oven|smoker)@(\d+)$/)).filter(t=>!!t).map(t=>({i:Number(t[1]),st:t[2],at:Number(t[3])*1e3}))}setPlace(l,t,e){let i=this.places().filter(n=>n.i!==l&&e(n));t&&i.push({i:l,st:t,at:Date.now()});let s=i.map(n=>n.i+">"+n.st+"@"+Math.round(n.at/1e3)).join(",");for(;s.length>250;)s=s.slice(s.indexOf(",")+1);this.hass.callService("input_text","set_value",{value:s},{entity_id:"input_text."+this.prefix+"_places"})}resetAll(l){this.setMany(l,!1),this.hass.callService("input_text","set_value",{value:""},{entity_id:"input_text."+this.prefix+"_places"}),this.hass.callService("input_text","set_value",{value:""},{entity_id:"input_text."+this.prefix+"_focus"}),this.hass.callService("input_text","set_value",{value:""},{entity_id:"input_text."+this.prefix+"_steps"}),this.hass.callService("input_text","set_value",{value:""},{entity_id:"input_text."+this.prefix+"_shift"}),O.forEach(t=>this.hass.callService("input_number","set_value",{value:0},{entity_id:"input_number."+this.prefix+"_turkey_"+t})),this.timers().forEach(t=>this.stopTimer(t.key))}sig(){if(!this.hass)return"";let l=[],t=this.prefix+"_";for(let e in this.hass.states)if(e.startsWith("input_boolean."+t)||e.startsWith("input_number."+t)||e.startsWith("input_text."+t)||e.startsWith("timer.kitchen_")||e.startsWith("input_text.kitchen_timer_")){let i=this.hass.states[e];l.push(e+"="+i.state+(e.startsWith("timer.")?"/"+i.attributes.finishes_at+"/"+i.attributes.duration:"")+(e.startsWith("input_number.")?"/"+(i.last_reported||i.last_updated):""))}return l.join(";")}};var ya={smoker:"Smoker",oven:"Oven",stove:"Stove",prep:"Counter",fridge:"Fridge"},te={breast:"Breast",thigh:"Thigh",wing:"Wing"},_t={tue:"Tue",wed:"Wed",thu:"Thu",fri:"Fri",sat:"Sat",sun:"Sun",mon:"Mon"},D=c=>String(c).replace(/[&<>"']/g,l=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[l]);function X(c){let[l,t]=c.split(":").map(Number),e=l>=12?"PM":"AM";return l=l%12||12,l+":"+String(t).padStart(2,"0")+" "+e}function Qs(c){let l=Math.max(0,Math.round(c/1e3)),t=Math.floor(l/3600),e=Math.floor(l%3600/60),i=l%60;return(t?t+":"+String(e).padStart(2,"0"):String(e))+":"+String(i).padStart(2,"0")}function Ct(c,l){let[t,e]=c.split(":").map(Number),i=Math.max(0,Math.min(23*60+59,t*60+e+l));return String(Math.floor(i/60)).padStart(2,"0")+":"+String(i%60).padStart(2,"0")}function va(){let c=new Date,l=c.getHours(),t=c.getMinutes();return(l%12||12)+":"+String(t).padStart(2,"0")+" "+(l>=12?"PM":"AM")}var wa={burner:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="13" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 4.5v3M12 18.5v3M3.5 13h3M17.5 13h3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',oven:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3.5" width="18" height="17" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><rect x="6.5" y="10" width="11" height="7" rx="1.2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M7 6.8h.01M10.5 6.8h.01M14 6.8h3" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',smoker:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 14a8.5 6 0 0 1 17 0z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M3 14h18M7 14v6M17 14v6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M10 6.5c-1-1 1-2 0-3.5M14 6.5c-1-1 1-2 0-3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>'},Ft=c=>`<span class="ic">${wa[c[0]==="b"?"burner":c]}${c[0]==="b"?`<span class="pn">${c.slice(1)}</span>`:""}</span>`,Xs=c=>c[0]==="b"?"Burner "+c.slice(1):c==="oven"?"Oven":"Smoker",ye=c=>c==="oven"?"in the oven":c==="smoker"?"on the smoker":"on burner "+c.slice(1);var Ke=class extends j{constructor(){super(...arguments);this.config={type:"custom:pik-holiday-card"};this.plan=Ei.thanksgiving_2026;this.store=new Xt("pik-holiday-thanksgiving_2026");this.L={day:null,open:null,fired:{},rung:{},allDishes:!1};this.Q=[];this.lastRing=0;this.ringStart=0;this.rings=0;this.behind=null;this.sheet=null;this.turkeyPad=null;this.picker=null;this.askReset=!1;this.seenAck=-1;this.lastSig="";this.toast="";this.wake=null;this.minuteKey="";this.keep={scroll:{},earl:!1,settings:!1,resetSheet:!1};this.fit=()=>{let t=Math.max(0,this.getBoundingClientRect().top),e=Math.max(320,Math.floor(window.innerHeight-t));this.style.height!==e+"px"&&(this.style.height=e+"px",this.style.setProperty("--u",e/100+"px"))};this.onPointer=()=>{this.unlockAudio(),this.keepAwake()};this.onVis=()=>{document.visibilityState==="visible"&&this.keepAwake()};this.alive=t=>{let e=this.runs[t.i];return!!e&&!this.store.isDone(e.to)};this.onClick=t=>{let e=t.target.closest("[data-collapse],[data-tip],[data-open],[data-place],[data-pick],[data-pickclose],[data-day],[data-done],[data-timer],[data-recipe],[data-stop],[data-plus],[data-step],[data-finish],[data-close],[data-seg],[data-schedule],[data-plan],[data-turkey],[data-padclose],[data-spot],[data-key],[data-hot],[data-dish],[data-alldishes],[data-alarms],[data-import],[data-export],[data-resetall],[data-ack],[data-behind],[data-bmin],[data-bscope],[data-bapply],[data-bclear],[data-bclose]");if(!e)return;let i=e.dataset;if(i.ack){this.ackAlerts();return}if(i.tip){this.L.tips=Object.assign({},this.L.tips,{[i.tip]:!(this.L.tips||{})[i.tip]}),this.saveL(),this.requestUpdate();return}if(i.open){this.store.setFocus(this.store.focus()===i.open?"-":i.open),this.requestUpdate();return}if(i.collapse){this.store.setFocus("-"),this.requestUpdate();return}if(i.place){let s=Number(i.place),n=this.runs[s],a=this.placed(s);a?(this.store.setPlace(s,null,this.alive),this.flash(n.l+": off "+(a.st[0]==="b"?"burner "+a.st.slice(1):"the "+a.st)+".")):n.st[0]==="b"&&this.onNow().some(r=>r.p.st===n.st)?this.picker={i:s}:(this.store.setPlace(s,n.st,this.alive),this.flash(n.l+": "+ye(n.st)+".")),this.requestUpdate();return}if(i.pick){let[s,n]=i.pick.split(":");this.store.setPlace(Number(s),n,this.alive),this.flash(this.runs[Number(s)].l+": "+ye(n)+"."),this.picker=null,this.requestUpdate();return}if(i.pickclose){this.picker=null,this.requestUpdate();return}if(i.day!==void 0){this.L.day=i.day||null,this.saveL(),this.requestUpdate();return}if(i.done){let s=this.plan.tasks.find(n=>n.id===i.done);if(this.store.setDone(i.done,!this.store.isDone(i.done)),s&&s.rid&&(this.L.last=Object.assign({},this.L.last,{[s.rid]:[s.id,Date.now()]}),this.saveL()),s&&this.store.getStep(this.gid(s))>0){let n=this.store.focus();this.store.setStep(this.gid(s),0),this.store.setFocus(n)}this.requestUpdate();return}if(i.timer){let[s,n,a]=JSON.parse(i.timer);this.unlockAudio(),this.store.startTimer(s,n,a).then(r=>{r&&this.flash(r),this.requestUpdate()});return}if(i.stop){this.store.stopTimer(i.stop),this.requestUpdate();return}if(i.plus){this.store.plus5(i.plus),this.flash("5 more minutes."),this.requestUpdate();return}if(i.step){let[s,n]=i.step.split(":");Number(n)>=0&&this.store.setStep(s,Number(n)),this.requestUpdate();return}if(i.finish){this.store.setDone(i.finish,!0),this.L.open=null,this.saveL(),this.flash("Ticked off."),this.requestUpdate();return}if(i.behind!==void 0){this.behind={s:"all",m:15},this.requestUpdate();return}if(i.bclose!==void 0){this.behind=null,this.requestUpdate();return}if(i.bmin&&this.behind){this.behind.m=Number(i.bmin),this.requestUpdate();return}if(i.bscope&&this.behind){this.behind.s=i.bscope,this.requestUpdate();return}if(i.bapply!==void 0){this.applyBehind(),this.requestUpdate();return}if(i.bclear!==void 0){this.clearBehind(),this.requestUpdate();return}if(i.plan!==void 0){this.keep.resetSheet=!0,this.sheet={seg:"recipes",recipe:null,day:null},this.requestUpdate();return}if(i.recipe!==void 0){this.keep.resetSheet=!0,this.sheet={seg:"recipes",recipe:i.recipe||null,day:null},this.requestUpdate();return}if(i.dish){this.keep.resetSheet=!0,this.sheet={seg:"recipes",recipe:i.dish,day:null},this.requestUpdate();return}if(i.schedule){this.keep.resetSheet=!0,this.sheet={seg:"schedule",recipe:null,day:i.schedule},this.requestUpdate();return}if(i.seg){this.keep.resetSheet=!0,this.sheet={seg:i.seg,recipe:null,day:null},this.requestUpdate();return}if(i.close){this.sheet=null,this.requestUpdate();return}if(i.turkey){this.turkeyPad={spot:0,entry:""},this.requestUpdate();return}if(i.padclose){this.turkeyPad=null,this.requestUpdate();return}if(i.spot){this.turkeyPad={spot:Number(i.spot),entry:""},this.requestUpdate();return}if(i.key){this.padKey(i.key);return}if(i.hot){this.store.setHot(i.hot,!0),this.flash("Checked: 140\xB0F or hotter."),this.requestUpdate();return}if(i.alldishes){this.L.allDishes=!this.L.allDishes,this.saveL(),this.requestUpdate();return}if(i.alarms){this.store.setAlarms(!this.store.alarmsOn()),this.requestUpdate();return}if(i.import){this.importProgress();return}if(i.export){this.copyExport();return}if(i.resetall){if(i.resetall==="yes"){this.store.resetAll(this.plan.tasks.map(a=>a.id).concat(this.plan.dishes.map(a=>"hot_"+a.id)));let s=Date.now(),n={};this.plan.tasks.forEach(a=>{this.ms(a)<=s&&(n[a.id]=1)}),this.L={day:null,open:null,fired:n,rung:{},allDishes:!1,tips:{}},this.saveL(),this.Q=[],this.ringStart=0,this.sheet=null,this.askReset=!1,this.flash("Reset. Everything is back to the start.")}else this.askReset=i.resetall==="ask";this.requestUpdate();return}}}setConfig(t){if(!t)throw new Error("pik-holiday-card: missing config");let e=Ei[t.plan||"thanksgiving_2026"];if(!e)throw new Error("pik-holiday-card: unknown plan "+t.plan);this.config=t,this.plan=e,this._seq=void 0,t.layout?this.setAttribute("layout",t.layout):this.removeAttribute("layout");try{let i=localStorage.getItem(this.localKey());i&&(this.L=Object.assign(this.L,JSON.parse(i)))}catch{}this.pickStore(),this.requestUpdate()}set hass(t){this._hass=t;let e=this.store.live;this.pickStore(),this.ha&&(this.ha.hass=t);let i=this.store.sig();(i!==this.lastSig||e!==this.store.live)&&(this.lastSig=i,this.requestUpdate())}get hass(){return this._hass}getCardSize(){return 20}static getStubConfig(){return{type:"custom:pik-holiday-card",plan:"thanksgiving_2026",prefix:"tg26"}}entPrefix(){return this.config.prefix||"tg26"}localKey(){return"pik-holiday-ui-"+this.plan.id}saveL(){try{localStorage.setItem(this.localKey(),JSON.stringify(this.L))}catch{}}get echo(){return this.config.layout==="echo"||this.config.layout==="far"}get far(){return this.config.layout==="far"}pickStore(){if(!this.config.mock&&!!this._hass){if(!this.ha){let e=Object.values(this.plan.days).sort()[0];this.ha=new Ze(this.entPrefix(),this.config.timers||12,e+"T00:00:00"+this.plan.tz,()=>{this.lastSig="",this.requestUpdate()})}if(this.ha.hass=this._hass,this.ha.hasEntities()){this.store=this.ha;return}}(this.store.live||!(this.store instanceof Xt))&&(this.store=new Xt("pik-holiday-"+this.plan.id))}get missingPackage(){return!this.config.mock&&!!this._hass&&!this.store.live}connectedCallback(){super.connectedCallback(),ka(),this._sec=window.setInterval(()=>this.tick(),1e3),document.addEventListener("pointerdown",this.onPointer,!0),document.addEventListener("keydown",this.onPointer,!0),document.addEventListener("visibilitychange",this.onVis),window.addEventListener("resize",this.fit),window.setTimeout(()=>this.unlockAudio(),0)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this._sec),document.removeEventListener("pointerdown",this.onPointer,!0),document.removeEventListener("keydown",this.onPointer,!0),window.removeEventListener("resize",this.fit),document.removeEventListener("visibilitychange",this.onVis),this.wake&&(this.wake.release().catch(()=>{}),this.wake=null)}at(t,e){return new Date(this.plan.days[t]+"T"+e+":00"+this.plan.tz)}currentDay(){let t=Object.keys(this.plan.days),e=Date.now(),i=t[0];return t.forEach(s=>{e>=this.at(s,"00:00").getTime()&&(i=s)}),i}viewDay(){return this.L.day||this.currentDay()}todayKey(){let t=new Date,e=t.getFullYear()+"-"+String(t.getMonth()+1).padStart(2,"0")+"-"+String(t.getDate()).padStart(2,"0");return Object.keys(this.plan.days).find(i=>this.plan.days[i]===e)||null}whenLabel(t){return(t.day===this.todayKey()?"":_t[t.day]+" ")+X(this.effHm(t))}unlockAudio(){try{let t=window.AudioContext||window.webkitAudioContext;this.actx=this.actx||new t,this.actx.state!=="running"&&this.actx.resume()}catch{}}chime(t){if(!this.store.alarmsOn())return;let e=window;(e.__chimes=e.__chimes||[]).push({kind:t,at:Date.now()});try{let i=window.AudioContext||window.webkitAudioContext,s=this.actx||(this.actx=new i);(t==="done"?[784,988,1175]:t==="temp"?[660,660,880]:t==="task"?[587,784]:[880,740]).forEach((a,r)=>{let d=s.createOscillator(),o=s.createGain();d.frequency.value=a,d.type="sine",d.connect(o),o.connect(s.destination);let h=s.currentTime+r*.22;o.gain.setValueAtTime(0,h),o.gain.linearRampToValueAtTime(.3,h+.02),o.gain.exponentialRampToValueAtTime(.001,h+.5),d.start(h),d.stop(h+.55)})}catch{}}async keepAwake(){try{let t=navigator;if(!this.wake&&t.wakeLock&&document.visibilityState==="visible"){let e=await t.wakeLock.request("screen");this.wake=e,e.addEventListener("release",()=>this.wake=null)}}catch{}}pushAlert(t,e,i){this.Q.push({kind:t,when:e,text:i,at:Date.now()}),this.ringStart||(this.ringStart=Date.now());let s=Date.now(),n=s-this.lastRing>2e3;this.lastRing=s,this.rings=1,n&&this.chime(t),this.requestUpdate()}ackAlerts(){this.Q=[],this.ringStart=0,this.store.setAck(Date.now()),this.store.timers().filter(t=>t.rang).forEach(t=>this.store.stopTimer(t.key)),this.requestUpdate()}tick(){let t=Date.now(),e=!1,i=this.store.ackedAt();if(this.seenAck<0)this.seenAck=i;else if(i>this.seenAck){this.seenAck=i;let a=this.Q.length;this.Q=this.Q.filter(r=>r.at>i),this.Q.length||(this.ringStart=0),this.Q.length!==a&&(e=!0)}this.store.timers().forEach(a=>{if(!a.rang)return;let r=this.L.rung[a.key];if(r&&Math.abs(r-a.end)<2e4||(this.L.rung[a.key]=a.end,e=!0,t-a.end>10*6e4))return;let d=a.kind==="temp"?"Turkey temperature check: log breast, thigh and wing.":a.kind==="check"?"Check now: "+a.label:"Done: "+a.label;this.pushAlert(a.kind==="check"?"timer":a.kind,"Timer",d)}),this.plan.tasks.forEach(a=>{let r=this.ms(a);r<=t&&!this.L.fired[a.id]&&(this.L.fired[a.id]=1,e=!0,!this.store.isDone(a.id)&&t-r<10*6e4&&this.pushAlert("task",X(this.effHm(a)),a.text))});let s=this.Q.some(a=>a.kind!=="task");this.Q.length&&t-this.lastRing>=3e4&&t-this.ringStart<6e5&&(s||this.rings<3)&&(this.lastRing=t,this.rings++,this.chime(this.Q[this.Q.length-1].kind)),e&&this.saveL(),this.updateCountdowns();let n=new Date().getMinutes()+":"+new Date().getHours();(e||n!==this.minuteKey)&&(this.minuteKey=n,this.requestUpdate())}updateCountdowns(){let t=this.renderRoot;if(!t||!t.querySelectorAll)return;let e=Date.now(),i=this.store.timers();t.querySelectorAll("[data-tid]").forEach(n=>{let a=i.find(d=>d.key===n.dataset.tid),r=n.querySelector(".tl");a&&r&&(r.textContent=a.rang||a.end<=e?"0:00":Qs(a.end-e))});let s=t.querySelector("#clock");if(s){let n=new Date,a=n.getHours(),r=n.getMinutes(),d=a>=12?"PM":"AM";a=a%12||12,s.innerHTML=a+":"+String(r).padStart(2,"0")+"<small>"+d+"</small>"}}flash(t){clearTimeout(this._toastT),this.toast=t,this.requestUpdate(),this._toastT=window.setTimeout(()=>{this.toast="",this.requestUpdate()},3200)}recipe(t){return t?this.plan.recipes.find(e=>e.id===t):void 0}stepsOf(t){return(t.steps||[]).map(([e,i])=>{let s=this.recipe(e);return{r:s,i,s:s?s.steps[i]:void 0}}).filter(e=>e.r&&e.s)}stepIngr(t,e){return(e.ing||[]).map(([i,s,n])=>{let a=i>=0?t.ingr[i]:void 0;return[s??(a?a[0]:""),n||(a?a[1]:"")]}).filter(i=>i[1])}stepText(t){let e=t.match(/^(?:About |≈)?\d{1,2}:\d\d (?:AM|PM): (.*)$/s),i=e?e[1]:t;return i.charAt(0).toUpperCase()+i.slice(1)}gid(t){return t.rid||t.id}gname(t){let e=this.plan.dishes.find(i=>i.id===t);return e?e.name:(this.recipe(t)||{name:""}).name}seqs(){if(this._seq)return this._seq;let t=new Map,e=Object.keys(this.plan.days);return this.plan.tasks.slice().sort((s,n)=>e.indexOf(s.day)-e.indexOf(n.day)||(s.hm<n.hm?-1:s.hm>n.hm?1:0)).forEach(s=>{let n=this.gid(s);t.has(n)||t.set(n,[]);let a=this.stepsOf(s);a.length?a.forEach(r=>t.get(n).push({t:s,r:r.r,i:r.i,s:r.s})):t.get(n).push({t:s})}),this._seq=t}parts(t){return[...new Set((this.seqs().get(t)||[]).map(e=>e.t))]}shiftMin(t){let e=this.plan.follows||{};return this.store.shifts().filter(i=>i.d===t.day&&t.hm>=i.f&&(i.s==="all"||!!t.rid&&(i.s===t.rid||(e[t.rid]||[]).includes(i.s)))).reduce((i,s)=>i+s.m,0)}effHm(t){let e=this.shiftMin(t);return e?Ct(t.hm,e):t.hm}ms(t){return this.at(t.day,this.effHm(t)).getTime()}dinnerMs(){let t=Object.keys(this.plan.days).find(e=>this.plan.dinner.startsWith(this.plan.days[e]))||"";return Date.parse(this.plan.dinner)+this.shiftMin({day:t,hm:this.plan.dinner.slice(11,16),rid:null})*6e4}isDue(t,e=Date.now()){return this.ms(t)<=e+10*6e4}partOf(t,e,i){let s=this.parts(t).filter(r=>r.day===e&&!this.store.isDone(r.id));if(!s.length)return null;if(!i)return{cur:s[0],behind:[]};let n=Date.now(),a=s.filter(r=>this.ms(r)<=n);if(a.length){let r=Math.max(...a.map(g=>this.ms(g))),d=g=>this.ms(g)>=r-30*6e4&&this.ms(g)>=n-60*6e4,o=a.find(d);if(o)return{cur:o,behind:a.filter(g=>!d(g))};let h=s.find(g=>this.ms(g)>n);return{cur:h||a[a.length-1],behind:h?a:a.slice(0,-1)}}return{cur:s[0],behind:[]}}dayEnd(t){let e=this.seqs().get(t),i=this.viewDay(),s=-1;return e.forEach((n,a)=>{n.t.day===i&&(s=a)}),s<0?e.length-1:s}cardIdx(t,e){let s=this.seqs().get(t).findIndex(n=>n.t===e);return Math.max(s,Math.min(this.store.getStep(t),this.dayEnd(t)))}timerOf(t){return t.s&&t.s.tm?t.s.tm:this.stepsOf(t.t).some(e=>e.s.tm)?null:t.t.tm}timerByLabel(t){return this.store.timers().find(e=>e.label===t)}get runs(){return this.plan.runs||[]}taskById(t){return this.plan.tasks.find(e=>e.id===t)}onNow(){return this.store.places().filter(this.alive).map(t=>({p:t,u:this.runs[t.i]}))}placed(t){return this.store.places().find(e=>e.i===t&&this.alive(e))}runStart(t){let e=this.taskById(t.from);return e?this.ms(e):0}runEnd(t){let e=this.taskById(t.from);return e?this.at(e.day,Ct(t.until,this.shiftMin(e))).getTime():0}plannedNow(t){let e=Date.now();return this.runs.map((i,s)=>({u:i,i:s})).find(({u:i,i:s})=>i.st===t&&!this.placed(s)&&!this.store.isDone(i.to)&&this.runStart(i)<=e&&(e<this.runEnd(i)||!this.store.isDone(i.from)))}plannedNext(t){let e=Date.now();return this.runs.map((i,s)=>({u:i,i:s})).filter(({u:i,i:s})=>i.st===t&&!this.placed(s)&&!this.store.isDone(i.from)&&this.runStart(i)>e).sort((i,s)=>this.runStart(i.u)-this.runStart(s.u))[0]}whenMs(t){let e=new Date(t),i=String(e.getHours()).padStart(2,"0")+":"+String(e.getMinutes()).padStart(2,"0"),s=Object.keys(this.plan.days).find(n=>this.plan.days[n]===e.getFullYear()+"-"+String(e.getMonth()+1).padStart(2,"0")+"-"+String(e.getDate()).padStart(2,"0"));return(s&&s!==this.todayKey()?_t[s]+" ":"")+X(i)}placeBtn(t,e=!1){let i=this.runs[t],s=this.placed(t);if(e&&!s){let h=this.taskById(i.from),g=`The ${i.l.toLowerCase()} goes ${ye(i.st)} at ${h?this.when(h):"its time"}.`;return`<button class="pl pre ${i.st[0]==="b"?"burner":i.st}" disabled title="${D(g)}" aria-label="${D(g)}">${Ft(i.st)}</button>`}let n=s?s.st:i.st,a=!s&&n[0]==="b"?this.onNow().find(h=>h.p.st===n):void 0,r=s?"on":a?"busy":"free",d=n[0]==="b"?"burner":n,o=s?`${i.l}: ${ye(n)}. Tap to take it off.`:a?`${Xs(n)} has the ${a.u.l.toLowerCase()} on it. Tap to pick another burner.`:`Put the ${i.l.toLowerCase()} ${ye(n)}`;return`<button class="pl ${r} ${d}" data-place="${t}" title="${D(o)}" aria-label="${D(o)}">${Ft(n)}${a?'<span class="bang">!</span>':""}</button>`}runsFor(t,e){let i=this.ms(e);return this.runs.map((s,n)=>({u:s,i:n})).filter(({u:s,i:n})=>s.r===t&&!this.store.isDone(s.to)&&(s.from===e.id||!!this.placed(n)&&this.runStart(s)<=i&&i<=this.ms(this.taskById(s.to)||e))).map(s=>s.i)}pickerHtml(){let t=this.picker.i,e=this.runs[t],i=this.onNow(),s=Date.now();return`<button class="scrim2" data-pickclose="1" aria-label="Close"></button><div class="tpop pick" role="dialog" aria-label="Pick a burner">
      <div class="tph"><div><h3 class="serif">Which burner?</h3><p>For the ${D(e.l.toLowerCase())}. ${D(Xs(e.st))} isn't free.</p></div><button class="btn sm" data-pickclose="1">Cancel</button></div>
      <div class="bpick">${[1,2,3,4,5].map(n=>{let a=i.find(r=>r.p.st==="b"+n);return a?`<button disabled>${Ft("b"+n)}<b>${D(a.u.l)}</b><span>on ${Math.max(1,Math.round((s-a.p.at)/6e4))} min</span></button>`:`<button data-pick="${t}:b${n}">${Ft("b"+n)}<b>Free</b><span>${n===Number(e.st.slice(1))?"":"use this one"}</span></button>`}).join("")}</div></div>`}todayShifts(){let t=this.todayKey();return t?this.store.shifts().filter(e=>e.d===t):[]}followers(t){let e=this.plan.follows||{};return Object.keys(e).filter(i=>e[i].includes(t))}behindWords(t,e){let i=this.todayKey();if(!i)return"This works on the cooking days: it moves everything still to come that day.";let s=e>=0?e+" minutes later":-e+" minutes earlier";if(t==="all"){let h=Object.keys(this.plan.days).find(g=>this.plan.dinner.startsWith(this.plan.days[g]))===i?` Dinner moves to ${X(Ct(this.plan.dinner.slice(11,16),this.shiftMin({day:i,hm:this.plan.dinner.slice(11,16),rid:null})+e))}.`:"";return`Everything still to come today moves ${s}.${h} Nothing gets ticked off for you.`}let n=this.followers(t).map(o=>this.gname(o).toLowerCase()),a=`The ${this.gname(t).toLowerCase()} from now on moves ${s}.`+(n.length?` The ${n.join(" and ")} waits for it, so it moves too.`:"")+" Everything else stays put.",r=this.runs.find(o=>o.st==="smoker"&&o.r===t&&o.l===this.gname(t)),d=(this.plan.stations.smoker||[]).find(o=>o[0]===i&&/hot hold/i.test(o[4]));if(r&&d){let o=this.taskById(r.from);o&&o.day===i&&Ct(r.until,this.shiftMin(o)+e)>d[1]&&(a+=` It will still be on the smoker at ${X(d[1])}, so the sides go in the cooler hot-hold backup instead.`)}return t==="turkey"&&(a+=" The turkey is still done only at 165\xB0F in all three spots."),a}lateHtml(){let t=this.behind,e=this.todayKey(),i=e?[...new Set(this.plan.tasks.filter(a=>a.day===e&&a.rid&&!this.store.isDone(a.id)).map(a=>a.rid))]:[],s=this.todayShifts(),n=(a,r,d,o)=>`<button class="chip${o?" on":""}" data-${a}="${D(r)}">${D(d)}</button>`;return`<button class="scrim2" data-bclose="1" aria-label="Close"></button><div class="tpop behindp" role="dialog" aria-label="Running behind">
      <div class="tph"><div><h3 class="serif">Running behind?</h3><p>Move what's still to come, so the alarms and cards match the kitchen.</p></div><button class="btn sm" data-bclose="1">Cancel</button></div>
      <span class="eb">How much later</span>
      <div class="chips">${[10,15,20,30,45,60].map(a=>n("bmin",String(a),a+" min",t.m===a)).join("")}</div>
      <span class="eb">What's late</span>
      <div class="chips">${n("bscope","all","Everything",t.s==="all")}${i.map(a=>n("bscope",a,this.gname(a),t.s===a)).join("")}</div>
      <p class="bw">${D(this.behindWords(t.s,t.m))}</p>
      ${s.length?`<p class="bnow">Already moved today: ${s.map(a=>(a.s==="all"?"everything":this.gname(a.s).toLowerCase())+" "+a.m+" min (from "+X(a.f)+")").join(", ")}.</p>`:""}
      <div class="bfoot">${s.length?'<button class="btn" data-bclear="1">Back on schedule</button>':""}<span style="flex:1"></span><button class="btn ink" data-bapply="1"${e?"":" disabled"}>Move ${t.s==="all"?"everything":D(this.gname(t.s).toLowerCase())} ${t.m} min</button></div></div>`}applyBehind(){let t=this.todayKey(),e=this.behind;if(!t||!e)return;let i=new Date,s=String(i.getHours()).padStart(2,"0")+":"+String(i.getMinutes()).padStart(2,"0");this.store.setShifts([...this.store.shifts(),{s:e.s,m:e.m,d:t,f:s}]),this.flash(e.s==="all"?`Everything moved ${e.m} min later.`:`${this.gname(e.s)} moved ${e.m} min later.`),this.behind=null}clearBehind(){let t=this.todayKey();this.store.setShifts(this.store.shifts().filter(e=>e.d!==t)),this.flash("Back on the original schedule."),this.behind=null}isToday(){return!this.L.day||this.L.day===this.currentDay()}cards(){let t=this.viewDay(),e=Date.now(),i=Object.keys(this.plan.days),s=this.isToday(),n=[...this.seqs().keys()].filter(g=>!!this.recipe(g)),a=(g,u)=>this.ms(g.cur)-this.ms(u.cur)||this.plan.tasks.indexOf(g.cur)-this.plan.tasks.indexOf(u.cur),r=[],d=[],o=[],h=[];return n.forEach(g=>{let u=this.parts(g).filter(b=>b.day===t);if(!u.length)return;let f=this.partOf(g,t,s);if(!f){o.push({g,t:u[u.length-1]});return}if(h=h.concat(f.behind),s&&this.isDue(f.cur,e)){r.push({g,cur:f.cur});return}if(s&&this.ms(f.cur)<e){h.indexOf(f.cur)<0&&(h=h.concat([f.cur]));return}d.push({g,cur:f.cur})}),s&&(h=h.concat(this.plan.tasks.filter(g=>!!g.rid&&i.indexOf(g.day)<i.indexOf(t)&&!this.store.isDone(g.id)))),{due:r.sort(a),done:o.sort((g,u)=>this.ms(g.t)-this.ms(u.t)),next:d.sort(a),behind:h.sort((g,u)=>this.ms(g)-this.ms(u))}}inFinalHour(){let t=this.plan.hotCheck,e=Date.now(),i=this.shiftMin({day:t.day,hm:t.from,rid:null}),s={day:t.day,from:Ct(t.from,i),to:Ct(t.to,i)};return this.isToday()&&this.currentDay()===s.day&&e>=this.at(s.day,"15:00").getTime()&&e<this.at(s.day,s.to).getTime()}segNow(t){let e=Date.now(),i=this.plan.stations[t]||[],s=i.find(([d,o,h])=>this.plan.days[d]&&e>=this.at(d,o).getTime()&&e<this.at(d,h).getTime()),n=i.find(([d,o,,,h])=>this.plan.days[d]&&this.at(d,o).getTime()>e&&(!s||h!==s[4])),a=n?n[4]:"",r=n?(n[0]===this.todayKey()?"":_t[n[0]]+" ")+X(n[1])+(n[3]&&/°F/.test(n[3])?" \xB7 "+n[3]:""):"";return{cur:s,nextWhat:a,nextWhen:r}}stationsHtml(){let t=(s,n)=>{let a=this.segNow(s),r=a.cur;if(s==="smoker"&&r&&r[0]===this.plan.hotCheck.day&&!this.store.isDone("thu_1445_turkey")){let h=O.map(g=>this.store.latest(g));h.some(g=>g)&&!h.every(g=>g&&g.f>=165)&&r[2]>"14:45"&&(r=[r[0],r[1],r[2],"325\u2013350\xB0F","Turkey \xB7 not 165\xB0F yet"])}let d=this.onNow().filter(h=>h.p.st===s),o=d.length?`<b>${D(d.map(h=>h.u.l).join(" \xB7 "))}</b>`:`<b class="${r&&/[a-z]/i.test(r[4])?"pl8":""}">${D(r?r[4]:"Off")}</b>`;return`<div class="sn ${s}${r||d.length?"":" idle"}${d.length?" on":""}">${Ft(s)}<div class="snb"><span class="eb">${n} ${r&&r[3]?`<span class="tp">${D(r[3])}</span>`:""}</span>${o}${a.nextWhat?`<i>Next: ${D(a.nextWhen)}</i><i>${D(a.nextWhat)}</i>`:""}</div></div>`},e=Date.now(),i=[1,2,3,4,5].map(s=>{let n="b"+s,a=this.onNow().filter(h=>h.p.st===n),r=this.plannedNow(n),d=this.plannedNext(n),o=d?`<i><span class="nxl">Next: </span>${D(this.whenMs(this.runStart(d.u)))}</i><i>${D(d.u.l)}</i>`:"";if(a.length){let h=r&&r.u.r!==a[0].u.r?r:void 0;return`<div class="bn on${h?" clash":""}">${Ft(n)}<div><b>${D(a.map(g=>g.u.l).join(" + "))}</b>${h?`<i class="w">${D(h.u.l)} is waiting</i>`:`<i>on ${Math.max(1,Math.round((e-a[0].p.at)/6e4))} min</i>`}</div></div>`}return r?`<div class="bn plan">${Ft(n)}<div><b>${D(r.u.l)}</b><i>planned \xB7 not on yet</i></div></div>`:`<div class="bn free">${Ft(n)}<div><b>Free</b>${o}</div></div>`}).join("");return`<div class="stn">${t("smoker","Smoker")}${t("oven","Oven")}<div class="stovebox"><span class="eb">Stove \xB7 5 burners</span><div class="burners">${i}</div></div></div>`}turkeyStatus(){let t=O.map(n=>this.store.latest(n)),e=n=>new Date(n).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"});if(!t.some(n=>n)){let n=this.runs.find(d=>d.st==="smoker"&&d.r==="turkey"&&d.l==="Turkey"),a=n&&this.plan.tasks.find(d=>d.id===n.from);return{cls:"off",sym:"\u2014",head:"Turkey: not on yet",sub:a?this.store.isDone(a.id)?"On the smoker \xB7 no reading yet":`On the smoker ${this.whenMs(this.ms(a))}`:""}}if(t.every(n=>n&&n.f>=165))return{cls:"ok",sym:"\u2713",head:"Turkey: 165\xB0F in all three",sub:"Confirm with the instant-read, then rest it"};let i=t.map((n,a)=>({x:n,i:a})).filter(n=>n.x),s=i.reduce((n,a)=>a.x.f<n.x.f?a:n);return{cls:s.x.f>=150?"warn":"hot",sym:s.x.f+"\xB0",head:"Turkey: lowest "+s.x.f+"\xB0F",sub:te[O[s.i]]+" \xB7 "+(this.store.inkbird(O[s.i])?"Inkbird, live":e(s.x.t)+(i.length<3?" \xB7 log all 3":""))}}dishRows(){let t=Date.now(),e=t-15*6e4,i=this.todayKey(),s=this.plan.hotCheck,n=this.shiftMin({day:s.day,hm:s.from,rid:null}),a={day:s.day,from:Ct(s.from,n),to:Ct(s.to,n)},r=this.isToday()&&this.currentDay()===a.day&&t>=this.at(a.day,a.from).getTime()&&t<this.at(a.day,a.to).getTime(),d=(g,u)=>g.rid===u||(g.steps||[]).some(([f])=>f===u)||(g.dish||[]).some(f=>f[0]===u),o=O.map(g=>this.store.latest(g)),h=this.isToday()?this.cards().due.map(g=>g.cur):[];return this.plan.dishes.map(g=>{let u="wait",f="";if(this.plan.tasks.forEach(w=>{this.store.isDone(w.id)&&(w.dish||[]).forEach(v=>{v[0]===g.id&&(u=v[1],f=v[2])})}),(h.find(w=>d(w,g.id))||this.plan.tasks.find(w=>d(w,g.id)&&!this.store.isDone(w.id)&&this.ms(w)<=t&&this.ms(w)>=e))&&(u=u==="hot"?"hot":"act",f="In progress"),!f){let w=this.plan.tasks.find(v=>d(v,g.id)&&!this.store.isDone(v.id));f=w?w.day===i?X(this.effHm(w))+" today":_t[w.day]+" "+X(this.effHm(w)):""}let k=!1;g.id==="turkey"&&o.some(w=>w)&&!this.store.isDone("thu_1445_turkey")&&(f=O.map((w,v)=>te[w]+" "+(o[v]?o[v].f:"\u2013")).join(" \xB7 "),k=!0);let y=g.hot&&r,x=y&&this.store.isHot(g.id);return x&&(u="ok",f="Hot \xB7 140\xB0F+ \u2713"),{dish:g,state:u,words:f,tky:k,hotBtn:y&&!x,checked:x}})}dishesHtml(){let t=this.dishRows(),e=t.some(o=>o.state==="act"||o.state==="hot"||o.hotBtn),s=e&&!this.L.allDishes?t.filter(o=>o.state==="cold"&&!o.tky):[],n=t.filter(o=>s.indexOf(o)<0),a=o=>`<div class="dr${o.tky?" tky":""}" ${o.dish.id==="turkey"?'data-turkey="1"':`data-dish="${o.dish.id}"`}><span class="sd ${o.state}"></span><b>${D(o.dish.name)}</b>${o.hotBtn?`<button class="hotbtn" data-hot="${o.dish.id}">140\xB0F \u2713</button>`:`<span class="${o.checked?"g":o.state==="act"?"w":""}">${D(o.words)}</span>`}</div>`,r=this.inFinalHour()?"Keeping hot \xB7 tap 140\xB0F \u2713 after each check":t.every(o=>o.state==="wait")?"The "+t.length+" dishes \xB7 nothing made yet":"The "+t.length+" dishes \xB7 where everything is",d=s.length?`<div class="dr grp" data-alldishes="1"><span class="sd cold"></span><b>Ready (${s.length})</b><span>${D(s.map(o=>o.dish.name).join(", "))} \u25B8</span></div>`:e&&this.L.allDishes?'<div class="dr grp" data-alldishes="1"><span></span><b></b><span>Fold the ready ones \u25B4</span></div>':"";return`<div class="rcard2 dcard"><span class="eb">${r}</span><span class="dkey">Amber: in progress \xB7 gray: made, waiting \xB7 green: hot and checked</span>
      <div class="dlist">${n.map(a).join("")}${d}</div></div>`}timerBtnHtml(t){if(!t)return"";let e=this.timerByLabel(t[0]);if(e&&e.rang)return`<button class="sb rang" data-stop="${D(e.key)}">Time's up \xB7 OK</button>`;if(e)return`<button class="sb run" data-tid="${D(e.key)}" data-plus="${D(e.key)}" title="Tap for 5 more minutes"><span class="tl"></span> left</button>`;let i=t[1]>=120?Math.round(t[1]/6)/10+" hr":t[1]+" min";return`<button class="sb set" data-timer='${D(JSON.stringify(t))}' title="${D(t[0])}">Set ${i} timer</button>`}pieHtml(t){let e=this.parts(t),i=e.length,s=e.filter(h=>this.store.isDone(h.id)).length,n=i?s/i:0,a=7,r=9,d="";if(n>=1)d=`<circle cx="${r}" cy="${r}" r="${a}" fill="currentColor"/>`;else if(n>0){let h=n*2*Math.PI,g=r+a*Math.sin(h),u=r-a*Math.cos(h);d=`<path d="M${r} ${r} L${r} ${r-a} A${a} ${a} 0 ${n>.5?1:0} 1 ${g.toFixed(2)} ${u.toFixed(2)} Z" fill="currentColor"/>`}let o=i>1&&i<=12?Array.from({length:i},(h,g)=>{let u=g/i*2*Math.PI;return`<line x1="${r}" y1="${r}" x2="${(r+a*Math.sin(u)).toFixed(2)}" y2="${(r-a*Math.cos(u)).toFixed(2)}" stroke="currentColor" stroke-width=".8" opacity=".35"/>`}).join(""):"";return`<svg class="pie" viewBox="0 0 18 18" aria-hidden="true"><circle cx="${r}" cy="${r}" r="${a}" fill="none" stroke="currentColor" stroke-width="1.6"/>${o}${d}</svg>`}undoHtml(t){let e=(this.L.last||{})[t];return!e||Date.now()-e[1]>10*6e4||!this.store.isDone(e[0])?"":`<button class="ubtn" data-done="${e[0]}" data-g="${t}" title="Undo the last Done on this dish">Undo</button>`}pieLabel(t){let e=this.parts(t);return e.filter(s=>this.store.isDone(s.id)).length+" of "+e.length+" parts of this dish done"}nameHtml(t){return this.recipe(t)?`<button class="dlink" data-recipe="${t}" title="The whole recipe">${D(this.gname(t))}</button>`:`<span class="dlink">${D(this.gname(t))}</span>`}timeCell(t){let e=X(this.effHm(t));return(t.day!==this.viewDay()?`<span class="dy">${_t[t.day]}</span>`:"")+`<span class="hm">${e}</span>`}when(t){return(t.day!==this.viewDay()?_t[t.day]+" ":"")+X(this.effHm(t))}cardHtml(t,e,i,s=!1){let n=this.seqs().get(t),a=n.length,r=n.findIndex(_=>_.t===e),d=this.cardIdx(t,e),o=n[d],h=o.t!==e&&this.ms(o.t)>this.ms(e)&&!this.isDue(o.t),g=h?null:this.timerOf(o),u=g?this.timerByLabel(g[0]):void 0,f=o.s&&o.r?this.stepIngr(o.r,o.s):[],b=this.ms(o.t)<=Date.now(),k=Math.ceil((this.ms(o.t)-Date.now())/6e4),y=this.isToday()?h?"<small>later</small>":i?b?'<small class="now">Now</small>':`<small>in ${k} min</small>`:"":"",x=o.s&&o.s.min?`<span class="est" title="About how long the work takes${g?"; the timer covers the waiting":""}">\u2248 ${o.s.min} min of work</span>`:"";if(!this.recipe(t))return`<div class="tc rem${i?" due":""}${u&&u.rang?" ringing":""}"><div class="tt">${this.timeCell(o.t)}${y}</div>
        <div><div class="x">${D(o.t.text)}</div></div>
        <div class="acts">${this.timerBtnHtml(g)}<button class="dbtn" data-done="${o.t.id}" title="${this.pieLabel(t)}" aria-label="Done">${this.pieHtml(t)}Done</button></div></div>`;let w=a>1?`<span class="pips">${n.map((_,$)=>`<i class="${$===d?"on":$<r?"past":_.t===o.t?"part":""}"></i>`).join("")}</span>`:"",v=`<button class="ar" data-step="${t}:${d-1}"${d<=r?" disabled":""} aria-label="Previous step">\u2039</button>`,C=`<button class="ar" data-step="${t}:${d+1}"${d>=this.dayEnd(t)?" disabled":""} aria-label="Next step">\u203A</button>`;return`<div class="tc rc3${i&&!h?" due":""}${h?" ahead":""}${u&&u.rang?" ringing":""}">
      <div class="tt">${this.timeCell(o.t)}${y}</div>
      <div class="hd3"><div class="nm">${this.nameHtml(t)}${a>1?`<span class="sc">step ${d+1} of ${a}</span>${w}`:""}${x}</div>${o.s?"":`<div class="x">${D(o.t.text)}</div>`}</div>
      <div class="acts">${h?`${s?'<button class="clp" data-collapse="1" title="Fold this card" aria-label="Fold this card">\u25B4</button>':""}${this.runsFor(t,o.t).map(_=>this.placeBtn(_,!0)).join("")}<button class="sb" data-step="${t}:${r}">Back to now</button>`:`${s?'<button class="clp" data-collapse="1" title="Fold this card" aria-label="Fold this card">\u25B4</button>':""}${this.runsFor(t,o.t).map(_=>this.placeBtn(_)).join("")}${this.timerBtnHtml(g)}${this.undoHtml(t)}<button class="dbtn" data-done="${o.t.id}" data-g="${t}" title="${this.pieLabel(t)}" aria-label="Done with this part">${this.pieHtml(t)}Done</button>`}</div>
      ${this.tipsHtml(o.t)}
      ${o.s||a>1?`<div class="stp${a>1?" car":""}">${a>1?v:""}${o.s?`<div class="sb2${f.length?" two":""}"><p>${D(this.stepText(o.s.t))}</p>${f.length?`<div class="si">${f.map(([_,$])=>`<b>${D(_)}</b><span>${D($)}</span>`).join("")}</div>`:""}</div>`:'<div class="sb2"><p class="muted">Nothing more to this step than the line above.</p></div>'}${a>1?C:""}</div>`:""}
    </div>`}tipsHtml(t){if(!t.tips||!t.tips.length)return"";let e=(this.L.tips||{})[t.id];return`<div class="tips">${t.tips.map(([i,s],n)=>`<button class="tipq${e?" on":""}" data-tip="${t.id}"><span class="bp">Backup plan</span>${D(i)}${e?" \u25B4":" \u25B8"}</button>${e?`<p class="tipa">${D(s)}</p>`:""}`).join("")}</div>`}compactHtml(t,e,i){let s=this.seqs().get(t),n=this.cardIdx(t,e),a=s[n],r=a.t===e||this.isDue(a.t)||this.ms(a.t)<=this.ms(e),d=r?a.t:e,o=this.timerOf(r?a:s[s.findIndex(x=>x.t===e)]),h=o?this.timerByLabel(o[0]):void 0,g=this.ms(d)<=Date.now(),u=s.findIndex(x=>x.t===e),f=r&&n>u&&(n===s.length-1||s[n+1].t!==a.t),b=!this.isToday()||!i?"":g?'<small class="now">Now</small>':`<small>in ${Math.ceil((this.ms(d)-Date.now())/6e4)} min</small>`,k=this.runsFor(t,d).filter(x=>!!this.placed(x)),y=s.length;return`<div class="tc cmp${i?" due":""}${h&&h.rang?" ringing":""}" data-open="${t}" title="Tap to open the step">
      <div class="tt">${this.timeCell(d)}${b}</div>
      <div class="cl"><div class="r1"><b>${D(this.gname(t))}</b>${y>1?`<span class="sp">Step ${n+1} of ${y}</span>`:""}</div><div class="r2">${D(r&&a.s?this.stepText(a.s.t):d.text)}</div><em>\u25BE</em></div>
      <div class="acts">${k.map(x=>this.placeBtn(x)).join("")}${h?this.timerBtnHtml(o):""}${this.undoHtml(t)}${f?`<button class="dbtn" data-done="${d.id}" data-g="${t}" title="${this.pieLabel(t)}" aria-label="Done with this part">${this.pieHtml(t)}Done</button>`:""}</div></div>`}doneHtml(t,e){let i=this.parts(t).every(s=>this.store.isDone(s.id));return`<div class="tc done"><div class="tt">${this.timeCell(e)}</div>
      <div><div class="nm">${this.nameHtml(t)}</div><div class="nxt">${i?"All done.":"Done for today."}</div></div>
      <div class="acts"><span class="donetag" title="${this.pieLabel(t)}">${this.pieHtml(t)}Done</span><button class="ubtn" data-done="${e.id}" data-g="${t}" aria-label="Undo">Undo</button></div></div>`}behindHtml(t){return`<div class="tc done late"><div class="tt">${this.timeCell(t)}</div><div>${t.rid?`<div class="nm">${D(this.gname(t.rid))}</div>`:""}<div class="x">${D(t.text)}</div></div>
      <div class="acts"><button class="dbtn" data-done="${t.id}" data-g="${this.gid(t)}" title="${this.pieLabel(this.gid(t))}" aria-label="Done">${this.pieHtml(this.gid(t))}Done</button></div></div>`}farHtml(){let t=this.Q.filter(v=>v.kind!=="task"),e=t[t.length-1],i=e?`<div class="fbar" role="alert"><span>${D(e.text)}${t.length>1?` \xB7 ${t.length-1} more`:""}</span><button class="fgot2" data-ack="1">Got it</button></div>`:"",s=new Date,n=this.dinnerMs()-s.getTime(),a=Math.floor(n%864e5/36e5),r=Math.floor(n%36e5/6e4),d=n>864e5?Math.floor(n/864e5)+"d "+a+"h":n>36e5?a+"h "+String(r).padStart(2,"0")+"m":n>0?r+" min":"",{due:o,next:h}=this.cards(),g=this.store.timers().sort((v,C)=>v.rang===C.rang?v.end-C.end:v.rang?-1:1).slice(0,3),u=O.map(v=>this.store.latest(v)),f=u.some(v=>v),b=g.length||f?1:2,k=(v,C,_,$)=>`<div class="fitem">
        <div class="fl"><span class="flab">${_}</span><b>${D(this.gname(v)||"")}</b><span class="ft">${D(C.text)}</span></div>
        ${$?`<button class="fdone" data-done="${C.id}" data-g="${v}">Done</button>`:""}</div>`,y=o.length?o.slice(0,b).map(v=>k(v.g,v.cur,this.ms(v.cur)<=Date.now()?"Now":"In "+Math.ceil((this.ms(v.cur)-Date.now())/6e4)+" min",!0)).join("")+(o.length>b?`<div class="fmore">+${o.length-b} more now \xB7 on the Chromebook</div>`:""):h.length?k(h[0].g,h[0].cur,"Next \xB7 "+this.when(h[0].cur),!1):'<div class="fitem"><div class="fl"><b>All done for today</b></div></div>',w=!!i&&(g.length>0||f)?[]:(o.length?h:h.slice(1)).slice(0,2);return`${i}<div class="fhead${i?" sm":""}"><div class="fclock" id="clock"></div>${d?`<div class="fcd"><span>Dinner in</span><b>${d}</b></div>`:""}</div>
      <div class="fmain${o.length>1&&b>1?" two":""}">${y}</div>
      ${w.length?`<div class="fthen"><span class="eb2">Then</span>${w.map(v=>`<span><b>${D(this.when(v.cur))}</b> ${D(this.gname(v.g)||v.cur.text)}</span>`).join("")}</div>`:""}
      ${g.length||f?`<div class="fbot">
        ${g.map(v=>`<div class="ftm${v.rang?" ring":""}" data-tid="${D(v.key)}"><span class="l">${D(v.label)}</span><span class="tl"></span></div>`).join("")}
        ${f?`<div class="ftk">${O.map((v,C)=>`<div class="${u[C]&&u[C].f>=165?"ok":""}"><span>${te[v]}</span><b>${u[C]?u[C].f+"\xB0":"\u2013"}</b></div>`).join("")}</div>`:""}
      </div>`:""}`}nowHtml(){let{due:t,done:e,next:i,behind:s}=this.cards(),n=this.viewDay(),a=this.plan.tasks.filter(u=>u.day===n&&!!u.rid),r=this.isToday()?this.inFinalHour()?"The final hour":t.length?"Do these now":i.length?"Coming up":"All done for "+this.plan.dayNames[n].toLowerCase():this.plan.dayNames[n],d=!t.length,o=this.store.focus(),h=this.echo?"":`<span class="dayseg">${Object.keys(this.plan.days).map(u=>`<button class="${u===n?"on":""}" data-day="${u===this.currentDay()?"":u}">${_t[u]}</button>`).join("")}</span>`,g=d?i:i.slice(0,3);return`<div class="lc">
      <div class="nowh"><h2 class="serif">${r}</h2>${this.isToday()?`<span class="prev">${t.length>1?t.length+" now \xB7 tap a dish to open it":a.filter(u=>!this.store.isDone(u.id)).length+" of "+a.length+" left today"}</span>`:'<span class="prev">Previewing \xB7 <button class="sb" data-day="">Back to now</button></span>'}${h}</div>
      ${this.missingPackage?`<div class="flag"><b>Not shared yet</b><span>The holiday package isn't installed in Home Assistant, so progress is saved on this screen only.</span></div>`:""}
      <div class="tlist">
        ${s.length?`<details class="earl"${this.keep.earl?" open":""}><summary>${s.length} earlier ${s.length===1?"part isn't":"parts aren't"} ticked off \u25B8</summary>${s.map(u=>this.behindHtml(u)).join("")}</details>`:""}
        ${t.map(u=>u.g===o?this.cardHtml(u.g,u.cur,!0,!0):this.compactHtml(u.g,u.cur,!0)).join("")}
        ${d?g.map(u=>u.g===o?this.cardHtml(u.g,u.cur,!1,!0):this.compactHtml(u.g,u.cur,!1)).join(""):""}
        ${e.length?`<div class="donehd">Done for today</div>${e.map(u=>this.doneHtml(u.g,u.t)).join("")}`:""}
      </div>
      ${!d&&g.length?`<div class="nextbox"><span class="eb">Next</span>${g.map(u=>`<div class="nx"><span class="tt">${D(this.when(u.cur))}</span><span>${this.gname(u.g)?`<b>${D(this.gname(u.g))}</b> \xB7 `:""}${D(u.cur.text)}</span></div>`).join("")}</div>`:""}
    </div>`}timersHtml(){let t=new Set;this.cards().due.forEach(a=>{let r=this.seqs().get(a.g)[this.cardIdx(a.g,a.cur)],d=r.t===a.cur?this.timerOf(r):null;d&&t.add(d[0])});let e=this.store.timers().sort((a,r)=>a.rang===r.rang?a.end-r.end:a.rang?-1:1),i=e,s=0;return`<div class="rcard2"><span class="eb">${e.length?`Timers \xB7 ${e.length} running${s?" \xB7 "+s+" on the cards":""}`:"Timers \xB7 none running"}</span>
      ${i.length?`<div class="tgrid">${i.map(a=>`<div class="tg${a.rang?" ring":""}" data-tid="${D(a.key)}"><span class="l"><i class="k ${a.kind}"></i>${D(a.label)}</span><span class="tl"></span><span class="mini">${a.rang?"":`<button data-plus="${D(a.key)}">+5</button>`}<button data-stop="${D(a.key)}">${a.rang?"OK":"\xD7"}</button></span></div>`).join("")}</div>`:""}
      ${i.length?"":'<p class="tnone">Timers you start from a step show up here.</p>'}</div>`}ribbonHtml(){if(this.echo)return"";let t=this.viewDay(),e=this.plan.tasks.filter(u=>u.day===t),i=e.map(u=>{let[f,b]=this.effHm(u).split(":").map(Number);return f+b/60}),s=Math.floor(Math.min(...i)),n=Math.ceil(Math.max(...i)+.01),a=u=>((u-s)/(n-s)*100).toFixed(2),r=new Date,d=r.getHours()+r.getMinutes()/60,o=this.isToday()&&d>=s&&d<=n,h=[];for(let u=s;u<n;u++)h.push(`<span class="hr" style="left:${a(u)}%">${u%12||12} ${u>=12?"PM":"AM"}</span>`);let g=t===this.plan.hotCheck.day?`<span class="fh" style="left:${a(15)}%;width:${(Number(a(16))-Number(a(15))).toFixed(2)}%"></span>`:"";return`<div class="rbn"><div class="days">${Object.keys(this.plan.days).map(u=>`<button class="${u===t?"on":""}" data-day="${u===this.currentDay()?"":u}">${_t[u]}</button>`).join("")}</div>
      <div class="track" data-schedule="${t}" title="Open the full schedule"><div class="ln"></div>${g}${h.join("")}${e.map((u,f)=>`<span class="d ${u.lane}${this.store.isDone(u.id)?" past":""}" style="left:${a(i[f])}%"></span>`).join("")}${o?`<span class="nowl" style="left:${a(d)}%"></span>`:""}</div></div>`}sheetHtml(){let t=this.sheet,e=[["recipes","Recipes"],["schedule","Full schedule"]],i="";return t.seg==="recipes"&&t.recipe?i=this.recipeHtml(this.recipe(t.recipe)):t.seg==="recipes"?i=`<div class="rgrid">${this.plan.recipes.map(s=>`<button class="rcard" data-recipe="${s.id}"><span class="dic">${Di[s.id]||""}</span><span class="n">${s.n}</span><span class="nm">${D(s.name)}</span><span class="tags"><span class="pill">${D(s.gf)}</span>${s.tag.indexOf("Family")===0?'<span class="pill ab">Family</span>':""}</span></button>`).join("")}</div>`:i=this.scheduleHtml(t.day||this.viewDay()),`<button class="scrim2" data-close="1" aria-label="Close"></button><div class="psheet">
      <div style="display:flex;align-items:center;gap:12px"><h2 class="serif" style="margin:0;font-size:32px">Plan &amp; recipes</h2><span style="flex:1"></span><button class="btn" data-close="1">Back to the kitchen</button></div>
      <div class="seg">${e.map(([s,n])=>`<button class="${t.seg===s?"on":""}" data-seg="${s}">${n}</button>`).join("")}</div>${i}${this.settingsHtml()}</div>`}recipeHtml(t){let e=(t.flags||[]).map(([s,n,a])=>`<div class="flag ${s==="conf"||s==="jc"?"conf":""}"><b>${D(n)}</b><span>${D(a)}</span></div>`).join(""),i=Object.keys(this.plan.days).map(s=>[s,t.steps.map((n,a)=>({s:n,i:a})).filter(n=>n.s.d===s)]).filter(s=>s[1].length);return`<div><button class="btn sm" data-recipe="">\u2039 All recipes</button></div>
      <div class="rhd"><span class="dic">${Di[t.id]||""}</span><div><span class="eb">${D(t.tag)}</span><h2 class="serif" style="font-size:36px;margin:0">${t.n}. ${D(t.name)}</h2></div></div>
      <div class="rdet"><div>
      <div class="meta"><div>Yield<b>${D(t.yield)}</b></div><div>Gluten<b style="font-size:13px">${D(t.gf)}</b></div><div>Active<b>${D(t.active)}</b></div><div>Passive<b style="font-size:13px">${D(t.passive)}</b></div></div>
      <h3>Ingredients</h3><ul class="ing">${t.ingr.map(([s,n,a])=>s==="\u2014"?`<li style="grid-template-columns:1fr"><span class="eb" style="padding-top:6px">${D(n)}</span></li>`:`<li><b>${D(s)}</b><span>${D(n)}${a?`<i>${D(a)}</i>`:""}</span></li>`).join("")}</ul>
      <h3 style="margin-top:18px">Equipment</h3><p class="muted" style="font-size:14px">${t.equip.map(D).join(" \xB7 ")}</p>
      <h3>How you know it's done</h3><p style="font-size:14px">${D(t.done)}</p>
      <h3>Make ahead</h3><p style="font-size:14px">${D(t.ahead)}</p>
      <h3>Storage</h3><p style="font-size:14px">${D(t.store)}</p>
      ${t.src?`<p class="note">Original: <a href="${D(t.src[1])}" target="_blank" rel="noopener">${D(t.src[0])}</a>. Steps here are a short summary in our own words.</p>`:`<p class="note">Your family's recipe, as you gave it.</p>`}
      </div><div>${e}
      ${i.map(([s,n])=>`<h3 class="dayhd">${this.plan.dayNames[s]}</h3><ol class="steps">${n.map(({s:a,i:r})=>`<li><span class="num">${r+1}</span><span class="tx">${D(a.t)}${a.min?` <em class="est">\u2248 ${a.min} min</em>`:""}${this.stepIngr(t,a).length?`<small>${this.stepIngr(t,a).map(([d,o])=>D((d?d+" ":"")+o)).join(" \xB7 ")}</small>`:""}</span><span>${this.timerBtnHtml(a.tm||null)}</span></li>`).join("")}</ol>`).join("")}
      </div></div>`}scheduleHtml(t){let e=this.plan.tasks.filter(r=>r.day===t),i=[...new Set(e.map(r=>r.hm))].sort(),s=e.some(r=>r.lane==="smoker")&&t===this.plan.hotCheck.day,n=s?["smoker","oven","stove","prep"]:["oven","stove","prep","fridge"],a=r=>n.includes(r.lane)?r.lane:"prep";return`<div class="daybar">${Object.keys(this.plan.days).map(r=>`<button class="btn sm${t===r?" ink":""}" data-schedule="${r}">${this.plan.dayNames[r]}</button>`).join("")}<span class="note">Every task for the day. Tick or undo any of them here.</span></div>
      <div class="planhead"><span></span>${n.map(r=>`<span class="eb"><span class="lane l-${r}"></span>${ya[r]}${r==="prep"&&s?" \xB7 fridge":""}</span>`).join("")}</div>
      ${i.map(r=>`<div class="planrow"><div class="t">${X(r)}</div>${n.map(d=>`<div class="cell">${e.filter(o=>o.hm===r&&a(o)===d).map(o=>`<div class="blk ${o.lane}${this.store.isDone(o.id)?" done":""}">${D(o.text)}<button class="btick${this.store.isDone(o.id)?" on":""}" data-done="${o.id}">${this.store.isDone(o.id)?"\u2713 Done":"Tick off"}</button></div>`).join("")}</div>`).join("")}</div>`).join("")}`}settingsHtml(){let t=this.store;return`<details class="settings"${this.keep.settings?" open":""}><summary>Settings</summary><div class="card">
      ${this.store.live?`<p>Started on the backup page? There, open Plan &amp; recipes \u2192 Settings and tap <b>Copy progress for the hub</b>, then paste it here.</p>
        <textarea id="imp" rows="3" placeholder="Paste the progress code"></textarea>
        <div><button class="btn sm ink" data-import="1">Bring it over</button></div>`:`<p>Moving to the hub? Copy this code, then paste it into the hub's Plan &amp; recipes \u2192 Settings.</p>
        <textarea id="exp" rows="3" readonly>${D(t.exportCode?t.exportCode():"")}</textarea>
        <div><button class="btn sm ink" data-export="1">Copy progress for the hub</button></div>`}
      <p style="margin-top:14px">Start over: clears every tick, step, turkey reading and timer${this.store.live?" on every screen":" on this screen"}.</p>
      <div>${this.askReset?'<b style="margin-right:10px">Clear everything?</b><button class="btn sm ink" data-resetall="yes">Yes, reset</button> <button class="btn sm" data-resetall="no">Cancel</button>':'<button class="btn sm" data-resetall="ask">Reset all progress</button>'}</div></div></details>`}padHtml(){let t=this.turkeyPad,e=i=>new Date(i).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"});return`<button class="scrim2" data-padclose="1" aria-label="Close"></button><div class="tpop" role="dialog" aria-label="Turkey temperature">
      <div class="tph"><div><h3 class="serif">Turkey temperature</h3><p>It's done when the breast, thigh and wing all read 165\xB0F.${O.some(i=>this.store.inkbird(i))?" The Inkbird logs these by itself; type one only to correct it.":""}</p></div><button class="btn sm" data-padclose="1">Done</button></div>
      <div class="spots">${O.map((i,s)=>{let n=this.store.latest(i);return`<button class="${s===t.spot?"on":""}${n&&n.f>=165?" ok":""}" data-spot="${s}"><span class="sp">${te[i]}</span><b>${n?n.f+"\xB0":"\u2014"}</b><span>${this.store.inkbird(i)?"Inkbird \xB7 live":n?e(n.t):"no reading yet"}</span></button>`}).join("")}</div>
      <div class="entry">${t.entry?D(t.entry)+"\xB0F":`<span class="muted">Type the ${te[O[t.spot]].toLowerCase()} reading</span>`}</div>
      <div class="pad">${["1","2","3","4","5","6","7","8","9","\u232B","0","\u2713"].map(i=>`<button class="${i==="\u2713"?"go":""}" data-key="${i}" aria-label="${i==="\u2713"?"Save":i==="\u232B"?"Delete":i}">${i==="\u2713"?"Save":i}</button>`).join("")}</div>
      <p class="tpn">Save moves on to the next spot. Or just tell the Echo: \u201Cthe breast is 162.\u201D</p></div>`}padKey(t){let e=this.turkeyPad;if(t==="\u232B")e.entry=e.entry.slice(0,-1);else if(t==="\u2713"){let i=parseInt(e.entry,10);if(!(i>30&&i<250)){this.flash("Type a reading between 31 and 249.");return}let s=O[e.spot],n=O.map(a=>a===s?i:(this.store.latest(a)||{f:0}).f);this.store.logTemps({[s]:i}),this.flash(te[s]+": "+i+"\xB0F logged."),e.entry="",e.spot=(e.spot+1)%3,n.every(a=>a>=165)&&this.pushAlert("done",va(),"Turkey reads 165\xB0F in breast, thigh and wing. Check each spot with the instant-read, then off the smoker, tent, rest.")}else e.entry.length<3&&(e.entry+=t);this.requestUpdate()}async copyExport(){let t=this.renderRoot.querySelector("#exp");if(!t)return;let e=!1;try{await navigator.clipboard.writeText(t.value),e=!0}catch{}if(!e){t.focus(),t.select();try{e=document.execCommand("copy")}catch{}}this.flash(e?"Copied. Paste it into the hub's Plan & recipes \u2192 Settings.":"Select the code and copy it (Ctrl+C).")}async importProgress(){let t=this.renderRoot.querySelector("#imp"),e=t?t.value.trim():"";if(!e){this.flash("Paste the progress code first.");return}let i;try{i=JSON.parse(decodeURIComponent(escape(atob(e.replace(/\s+/g,"")))))}catch{this.flash("That code didn't read. Copy it again from the page.");return}let s=new Set(this.plan.tasks.map(o=>o.id)),n=(i.done||[]).filter(o=>s.has(o));this.store.setMany(n,!0),Object.keys(i.steps||{}).forEach(o=>{this.seqs().has(o)&&this.store.setStep(o,i.steps[o])}),(i.hot||[]).forEach(o=>this.store.setHot(o,!0)),(i.places||[]).forEach(o=>{this.runs[o.i]&&this.alive(o)&&this.store.setPlace(o.i,o.st,this.alive)});let a={};(i.temps||[]).forEach(o=>{a[o.loc]=o.f}),Object.keys(a).length&&this.store.logTemps(a);let r=Date.now(),d=0;for(let o of i.timers||[]){let h=(o.end-r)/6e4;h>.1&&(await this.store.startTimer(o.label,Math.round(h*10)/10,o.kind),d++)}n.forEach(o=>this.L.fired[o]=1),this.saveL(),t&&(t.value=""),this.flash("Brought over "+n.length+" ticked tasks"+(Object.keys(a).length?", turkey readings":"")+(d?" and "+d+(d===1?" timer":" timers"):"")+"."),this.requestUpdate()}render(){let t=new Date,e=this.dinnerMs()-t.getTime(),i=e>864e5?Math.floor(e/864e5)+" d "+Math.floor(e%864e5/36e5)+" h":e>0?Qs(e).replace(/:\d\d$/,""):"Happy "+this.plan.title,s=this.turkeyStatus(),n=this.currentDay(),a=this.plan.tasks.filter(o=>o.day===n&&!!o.rid&&!this.store.isDone(o.id)).length,r=this.inFinalHour()?"Everything hot by "+X(new Date(this.dinnerMs()).toTimeString().slice(0,5))+" \xB7 "+a+" left":a+(a===1?" task":" tasks")+" left today"+(this.store.live?"":" \xB7 this screen only"),d=this.Q[this.Q.length-1];return this.far?p`<div class="op far" @click=${this.onClick}>${Q(this.farHtml())}${this.toast?p`<div class="toast" role="status">${this.toast}</div>`:m}</div>`:p`<div class="op" @click=${this.onClick}>
<header><div class="hd">
  <div class="clock" id="clock"></div>
  ${d?p`<div class="ringbar" role="alert"><b>${d.when}</b><span>${d.text}</span>${this.Q.length>1?p`<small>+${this.Q.length-1} more</small>`:m}<button data-ack="1">Got it</button></div>`:p`<div class="ttl"><b>${this.todayKey()?this.plan.dayNames[n]+" \xB7 "+this.plan.title:this.plan.title+" prep starts "+this.plan.dayNames[Object.keys(this.plan.days)[0]]}</b><span>${r}</span></div>`}
  <button class="tkb" data-turkey="1"><span class="dot ${s.cls}">${s.sym}</span><span class="t"><b>${s.head}</b><span>${s.sub}</span></span></button>
  <button class="ico ${this.store.alarmsOn()?"":"off"}" data-alarms="1" title=${this.store.alarmsOn()?"Sound is on: the screen chimes and the Echos read tasks out. Tap to mute.":"Sound is off. Tap to turn it back on."}>${this.store.alarmsOn()?"\u{1F50A}":"\u{1F507}"}</button>
  ${(()=>{let o=this.todayShifts(),h=o.filter(g=>g.s==="all").reduce((g,u)=>g+u.m,0);return p`<button class="ibtn bh${o.length?" on":""}" data-behind="1" title="Running behind? Move what's still to come.">${o.length?h?"Behind "+h+" min":"Running late":"Behind?"}</button>`})()}
  <button class="ibtn" data-plan="1">Plan &amp; recipes</button>
  <div class="cdn"><span class="eb">${e>0?"Dinner in":"Dinner"}</span><div class="big">${i}</div></div>
</div></header>
${Q(this.stationsHtml())}
<div class="bdy${this.inFinalHour()?" fh":""}">${Q(this.nowHtml())}<div class="rc">${Q(this.timersHtml())}${Q(this.dishesHtml())}</div></div>

${this.sheet?Q(this.sheetHtml()):m}
${this.turkeyPad?Q(this.padHtml()):m}
${this.picker?Q(this.pickerHtml()):m}
${this.behind?Q(this.lateHtml()):m}

${this.toast?p`<div class="toast" role="status">${this.toast}</div>`:m}
</div>`}willUpdate(){let t=this.renderRoot;if(!t||!t.querySelector)return;for(let s of[".tlist",".psheet",".dlist"]){let n=t.querySelector(s);n&&(this.keep.scroll[s]=n.scrollTop)}let e=t.querySelector("details.earl"),i=t.querySelector("details.settings");e&&(this.keep.earl=e.open),i&&(this.keep.settings=i.open),(this.keep.resetSheet||!this.sheet)&&(this.keep.scroll[".psheet"]=0,this.keep.resetSheet=!1)}updated(){let t=this.renderRoot;for(let e of Object.keys(this.keep.scroll)){let i=t.querySelector(e);i&&i.scrollTop!==this.keep.scroll[e]&&(i.scrollTop=this.keep.scroll[e])}this.updateCountdowns(),this.fit(),document.title=this.Q.length?"\u23F0 "+this.Q[this.Q.length-1].text.slice(0,40):this.plan.title+" \xB7 Pik House"}};Ke.styles=[Zs];function ka(){if(document.querySelector('link[data-pik-fonts], link[href*="family=Instrument+Serif"]'))return;let c=document.createElement("link");c.rel="stylesheet",c.href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&display=swap",c.dataset.pikFonts="",document.head.appendChild(c)}if(!customElements.get("pik-holiday-card")){customElements.define("pik-holiday-card",Ke);let c=window;c.customCards=c.customCards||[],c.customCards.push({type:"pik-holiday-card",name:"Pik holiday cooking",description:"Runs a big meal's plan on one page: tasks with recipe steps, timers, alarms, stations and dishes.",preview:!1})}var tn=V`
:host{--bg:#F3ECE0;--glow:#FCF7EE;--ink:#2A2019;--muted:#7A6B5A;--card:#FFFBF4;--line:#E2D5C1;--soft:#EDE3D3;--btn:#2A2019;--btnInk:#FBF6EE;
--amber:#C98A3A;--amberBg:#FBF0DD;--amberInk:#8A5A1C;--red:#C2452F;--redBg:#FBE7E1;--green:#4F7A4A;--greenBg:#E4EEDD;--smoke:#8C5A3C;
--shadow:0 1px 2px rgba(60,40,20,.06),0 6px 18px rgba(60,40,20,.07);
display:block;height:calc(100vh - var(--header-height, 0px));overflow:auto;background:radial-gradient(ellipse at 20% 0%,var(--glow) 0%,var(--bg) 60%) fixed;color:var(--ink);font-family:'DM Sans',system-ui,sans-serif}
*{box-sizing:border-box}
button{font:inherit;color:inherit}
.serif{font-family:'Instrument Serif',Georgia,serif;font-weight:400}
.eb{font:700 11px/1.2 'DM Sans',system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
.wrap{max-width:1280px;margin:0 auto;padding:18px 28px 28px;min-height:100%;display:flex;flex-direction:column}
header{display:flex;align-items:flex-end;gap:16px;margin-bottom:14px}
.ti{display:flex;flex-direction:column;gap:2px}
h1{margin:0;font-size:46px;line-height:1}
.sub{color:var(--muted);font-size:15px}
.acts{margin-left:auto;display:flex;align-items:center;gap:10px}
.cf{font-weight:600;font-size:14px}
.btn{height:44px;padding:0 18px;border-radius:22px;border:1px solid var(--line);background:var(--card);font-weight:700;font-size:14px;cursor:pointer}
.btn.ink{background:var(--btn);color:var(--btnInk);border-color:var(--btn)}
.btn.sm{height:36px;padding:0 14px;font-size:13px}
.btn:disabled{opacity:.4;cursor:default}
.ico{width:44px;height:44px;border-radius:22px;border:1px solid var(--line);background:var(--card);font-size:18px;cursor:pointer}
.ico.off{background:var(--soft)}
.banner{display:flex;align-items:center;gap:14px;background:var(--amberBg);border-radius:18px;padding:12px 14px 12px 20px;margin-bottom:14px;font-weight:600;font-size:16px}
.banner span{flex:1}
.grid{flex:1;display:grid;gap:16px;grid-template-columns:repeat(2,1fr);grid-auto-rows:minmax(0,1fr)}
.grid.g1{grid-template-columns:1fr}
.tile{background:var(--card);border-radius:26px;box-shadow:var(--shadow);padding:18px 22px 18px;display:flex;flex-direction:column;gap:8px;cursor:pointer;min-height:250px;position:relative;border:2px solid transparent}
.th{display:flex;align-items:center;gap:12px}
.em{position:relative;width:34px;height:34px;color:var(--smoke);flex:none}
.em svg{width:100%;height:100%;display:block}
.pn{position:absolute;top:-6px;right:-8px;min-width:19px;height:19px;border-radius:10px;background:var(--red);color:#fff;font:700 11px/19px 'DM Sans',sans-serif;text-align:center;padding:0 5px;box-shadow:0 0 0 2px var(--card)}
.nm{font-weight:700;font-size:20px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.nm.none{color:var(--muted);font-weight:600}
.word{margin-left:auto;flex:none;height:28px;line-height:28px;padding:0 12px;border-radius:14px;font-weight:700;font-size:13px;background:var(--soft);color:var(--muted)}
.mid{display:flex;align-items:flex-end;gap:14px}
.temp{font-size:84px;line-height:.9;letter-spacing:-.01em}
.temp small{font:600 18px 'DM Sans',sans-serif;color:var(--muted);margin-left:4px;vertical-align:top;position:relative;top:10px}
.tg{margin-left:auto;text-align:right;display:flex;flex-direction:column;gap:2px;padding-bottom:6px}
.tg b{font:400 34px/1 'Instrument Serif',Georgia,serif}
.bar{height:8px;border-radius:4px;background:var(--soft);overflow:hidden}
.bar i{display:block;height:100%;border-radius:4px;background:var(--amber)}
.spark{width:100%;flex:1;min-height:36px;height:46px;display:block}
.spark .ln2{fill:none;stroke:var(--smoke);stroke-width:2;vector-effect:non-scaling-stroke;stroke-linejoin:round;opacity:.75}
.spark .tl{stroke:var(--muted);stroke-width:1;stroke-dasharray:4 4;vector-effect:non-scaling-stroke;opacity:.6}
.ln{font-size:15px;line-height:1.4;color:var(--ink);margin-top:auto}
.got{position:absolute;right:20px;bottom:16px}
.tile.done .ln{padding-right:110px}
/* one meaning per color: amber = close / watch, red = problem, green = done */
.tile.off,.tile.idle{background:#FBF6EC}
.tile.off .temp,.tile.idle .temp{color:var(--muted)}
.tile.warn{border-color:var(--amber)}.tile.warn .word{background:var(--amberBg);color:var(--amberInk)}
.tile.stall .word{background:var(--amberBg);color:var(--amberInk)}
.tile.bad{border-color:var(--red);background:#FFF6F2}.tile.bad .word{background:var(--red);color:#fff}
.tile.done{border-color:var(--green);background:#F6FAF2}.tile.done .word{background:var(--green);color:#fff}.tile.done .bar i{background:var(--green)}
.tile.ok .word{background:var(--greenBg);color:var(--green)}
/* editor */
.scrim{position:fixed;inset:0;background:rgba(42,32,25,.35);display:flex;align-items:flex-end;justify-content:center;z-index:30}
.sheet{width:min(860px,100%);background:var(--card);border-radius:28px 28px 0 0;padding:22px 26px 24px;display:flex;flex-direction:column;gap:16px;max-height:92vh;overflow:auto}
.sh h2{margin:4px 0 0;font-size:34px}
.chips,.kinds{display:flex;flex-wrap:wrap;gap:8px}
.chip{height:44px;padding:0 18px;border-radius:22px;border:1px solid var(--line);background:#fff;font-weight:600;font-size:15px;cursor:pointer}
.chip.on{background:var(--btn);color:var(--btnInk);border-color:var(--btn)}
.txt{height:48px;border-radius:14px;border:1px solid var(--line);padding:0 16px;font:500 17px 'DM Sans',sans-serif;background:#fff}
.row{display:flex;align-items:center;gap:16px;flex-wrap:wrap}
.stepper{display:flex;align-items:center;gap:6px}
.stepper button{width:52px;height:44px;border-radius:14px;border:1px solid var(--line);background:#fff;font-weight:700;cursor:pointer}
.stepper b{min-width:120px;text-align:center;font:400 30px 'Instrument Serif',Georgia,serif}
.foot{display:flex;gap:10px;align-items:center;padding-top:4px}
@media (max-width:760px){
  .wrap{padding:14px}
  header{flex-wrap:wrap}
  .acts{margin-left:0}
  .grid{grid-template-columns:1fr;grid-auto-rows:auto}
  .tile{min-height:0}
  .temp{font-size:64px}
}
@media (max-height:760px) and (min-width:761px){
  .tile{min-height:0;padding:14px 20px}
  .temp{font-size:68px}
  h1{font-size:38px}
}

.calm{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:14px;padding:24px 0 40px}
.calm-art{width:168px;height:168px;border-radius:50%;background:radial-gradient(circle at 50% 40%,#FFF6E8,#F1E2CC);display:grid;place-items:center;color:#9A5A34;box-shadow:inset 0 0 0 1px var(--line)}
.calm-art svg{width:84px;height:84px}
.calm h2{margin:6px 0 0;font-size:48px;line-height:1.05}
.calm p{margin:0;max-width:460px;font-size:17px;line-height:1.45;color:var(--muted)}
.prev{margin-top:10px;width:min(520px,100%);text-align:left}
.prev summary{cursor:pointer;list-style:none;text-align:center;font-weight:600;font-size:14px;color:var(--muted);padding:12px;border-radius:14px;min-height:44px;box-sizing:border-box}
.prev summary::-webkit-details-marker{display:none}.prev summary::after{content:"›";display:inline-block;margin-left:6px;transition:transform .2s}.prev[open] summary::after{transform:rotate(90deg)}
.prows{display:flex;flex-direction:column;gap:6px;margin-top:6px}
.prow{all:unset;cursor:pointer;display:flex;align-items:center;gap:12px;padding:12px 16px;min-height:44px;box-sizing:border-box;border-radius:14px;background:var(--card);border:1px solid var(--line);font-size:15px}
.prow .pn{width:24px;height:24px;border-radius:50%;background:var(--soft);display:grid;place-items:center;font-size:12px;font-weight:700;color:var(--muted);flex:none}
.prow b{font-weight:600}.prow span:last-child{margin-left:auto;color:var(--muted)}
@media (max-width:600px){.calm h2{font-size:36px}.calm-art{width:132px;height:132px}.calm-art svg{width:64px;height:64px}}
`;var Mi=[["Brisket","food",203],["Pork shoulder","food",203],["Ribs","food",198],["Turkey","food",165],["Chicken","food",165],["Salmon","food",145],["Pork loin","food",145],["Prime rib","food",130],["Smoker","smoker",0]],$a='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 4.5a2.5 2.5 0 0 1 5 0v9.3a4.5 4.5 0 1 1-5 0z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 9.5v7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="17.6" r="1.6" fill="currentColor"/></svg>',en='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 14a8.5 6 0 0 1 17 0z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M3 14h18M7 14v6M17 14v6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M10 6.5c-1-1 1-2 0-3.5M14 6.5c-1-1 1-2 0-3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',Ti=c=>{let l=Math.max(0,Math.round(c)),t=Math.floor(l/60);return t?`${t} h${l%60?" "+l%60+" m":""}`:`${l} min`},_a=c=>c.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"}),Ca=c=>{let l={};return(c||"").replace(/unknown|unavailable/g,"").split(/\s+/).filter(Boolean).forEach(t=>{let[e,i]=t.split("@");l[e]=i?Number(i):0}),l},ve=class extends j{constructor(){super(...arguments);this._t=0;this.config={type:"custom:pik-smoke-card"};this.hist={};this.histAt=0;this.edit=null;this.confirmEnd=!1;this.banner=null;this.busy=!1;this.mock=null;this.toggleQuiet=()=>{if(!this.live){this.mock&&(this.mock.quiet=!this.mock.quiet),this.requestUpdate();return}this._hass.callService("input_boolean",this.quiet()?"turn_off":"turn_on",{},{entity_id:"input_boolean.smoke_quiet"})};this.endCook=()=>{this.confirmEnd=!1,this.call("smoke_end"),this.requestUpdate()}}setConfig(t){this.config={probes:4,hours:3,...t}}set hass(t){let e=!this._hass;this._hass=t,e&&t.connection&&!this.config.mock&&t.connection.subscribeEvents(i=>{this.banner={msg:String(i.data.message||""),at:Date.now()},this.requestUpdate()},"smoke_alert").then(i=>this.unsub=i).catch(()=>{}),e&&!this.config.mock&&this.loadHistory(),this.requestUpdate()}getCardSize(){return 12}get live(){return!!this._hass&&!this.config.mock}connectedCallback(){super.connectedCallback(),Fa(),this.timer=window.setInterval(()=>{this._t++,this.live&&Date.now()-this.histAt>12e4&&this.loadHistory()},15e3),!this.live&&!this.mock&&this.startMock()}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.timer),this.unsub&&this.unsub()}n(){return this.config.probes||4}st(t){return this._hass?.states[t]}probes(){return this.live?[...Array(this.n())].map((t,e)=>{let i=e+1,s=this.st(`sensor.smoke_probe_${i}`),n=s?.attributes||{},a=s&&/^-?\d+(\.\d+)?$/.test(s.state)?Number(s.state):null,r=this.st(`input_text.smoke_probe_${i}_food`)?.state||"",d=Number(this.st(`input_number.smoke_probe_${i}_target`)?.state||0)||0,o=this.st(`input_select.smoke_probe_${i}_kind`)?.state==="smoker"||/^(the )?(smoker|grill|pit|chamber)$/i.test(r.trim())?"smoker":"food";return{i,food:/^(unknown|unavailable)$/.test(r)?"":r,kind:o,target:d,v:a,rate:typeof n.rate=="number"?n.rate:null,eta:typeof n.eta_min=="number"?n.eta_min:null,flat:n.flat===!0,flags:Ca(this.st(`input_text.smoke_probe_${i}_flags`)?.state||""),since:s?Date.parse(s.last_changed):Date.now()}}):(this.mock||this.startMock(),this.mockProbes())}cookOn(){return this.live?this.st("input_boolean.smoke_on")?.state==="on":!!this.mock?.on}quiet(){return this.live?this.st("input_boolean.smoke_quiet")?.state==="on":!!this.mock?.quiet}started(){if(!this.live)return this.mock?new Date(this.mock.start):null;let t=this.st("input_datetime.smoke_started")?.state,e=t?new Date(t.replace(" ","T")):null;return e&&!isNaN(e.getTime())?e:null}async loadHistory(){if(!this._hass)return;this.histAt=Date.now();let t=[...Array(this.n())].map((e,i)=>`sensor.smoke_probe_${i+1}`);try{let e=await this._hass.callWS({type:"history/history_during_period",start_time:new Date(Date.now()-(this.config.hours||3)*36e5).toISOString(),entity_ids:t,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});t.forEach((i,s)=>{this.hist[s+1]=(e[i]||[]).filter(n=>/^-?\d/.test(n.s)).map(n=>[n.lu*1e3,Number(n.s)])}),this.requestUpdate()}catch{}}call(t,e={}){if(!this.live){this.mockCall(t,e);return}this._hass.callService("script",t,e).catch(()=>{})}status(t){if(!t.food&&t.v===null)return{cls:"off",word:"",line:"Not in use. Tap to set it up."};if(!this.cookOn()&&t.v===null)return{cls:"off",word:"Standby",line:"Set up from the last cook. It picks up when the Inkbird is on."};if(!t.food)return{cls:"idle",word:"",line:"Reading, but not set up. Tap to say what it's in."};if(t.v===null)return{cls:"bad",word:"Not reading",line:"Check the probe is plugged in, and the Inkbird is on and in range."};let e=t.rate===null?"":t.rate>=2.5?`Rising ${Math.round(t.rate)}\xB0 an hour`:t.rate<=-2.5?`Falling ${Math.round(-t.rate)}\xB0 an hour`:"Holding steady";if(t.kind==="smoker")return"f"in t.flags||t.rate!==null&&t.rate<=-50?{cls:"bad",word:"Dropping fast",line:"Check the pellets and the fire."}:t.target&&Math.abs(t.v-t.target)>25?{cls:"warn",word:t.v>t.target?"Running hot":"Running cool",line:`Set for ${t.target}\xB0.${e?" "+e+".":""}`}:{cls:"ok",word:t.target?"On target":"",line:e?e+".":"Watching the smoker."};if(t.v>230)return{cls:"bad",word:"Out of the meat?",line:`Reads ${t.v}\xB0, hotter than meat can get. Push the probe back into the thickest part.`};if(!t.target)return{cls:"idle",word:"",line:(e?e+". ":"")+"Watching. No alert set; tap to add one."};if(t.v>=t.target||"d"in t.flags){let i="d"in t.flags&&t.flags.d?Math.max(0,Math.floor(Date.now()/6e4)-t.flags.d):0;return{cls:"done",word:"Done",line:`Hit ${t.target}\xB0${i?" "+Ti(i)+" ago":""}. Time to take it off.`,done:!("a"in t.flags)}}return t.v>=t.target-10?{cls:"warn",word:"Almost there",line:`${t.target-t.v}\xB0 to go.${e?" "+e+".":""}`}:(t.flat||"w"in t.flags)&&t.v>=150&&t.v<=180&&t.target>=190?{cls:"stall",word:"The stall",line:"Holding steady. Normal for big cuts; it can last hours. Wrap it to push through."}:{cls:"go",word:"",line:e?e+(t.eta!==null?` \xB7 about ${Ti(t.eta)} to go`:"")+".":"Warming up."}}render(){let t=this.probes(),e=this.cookOn(),i=this.started(),s=Date.now(),n=t.filter(o=>o.v!==null).length,a=e&&i?`Going for ${Ti((s-i.getTime())/6e4)} \xB7 since ${_a(i)}`:n?"The Inkbird is reading. The cook starts by itself in a minute.":"Ready for the next cook. Turn the Inkbird on and it starts by itself.",r=this.banner&&s-this.banner.at<10*6e4?this.banner:null,d=this.live&&!e&&!n;return p`
<div class="wrap">
  <header>
    <div class="ti"><span class="eb">${this.live?e?"Inkbird \xB7 live":"Inkbird \xB7 standby":"Preview \xB7 made-up cook"}</span><h1 class="serif">Smoking</h1>${d?m:p`<span class="sub">${a}</span>`}</div>
    <div class="acts">
      <button class="ico ${this.quiet()?"off":""}" @click=${this.toggleQuiet} title=${this.quiet()?"Echos are quiet. Tap to let Pik speak.":"Pik announces on the Echos. Tap to quiet."}>${this.quiet()?"\u{1F507}":"\u{1F50A}"}</button>
      ${this.confirmEnd?p`<span class="cf">End the cook and clear every probe?</span><button class="btn" @click=${()=>{this.confirmEnd=!1,this.requestUpdate()}}>Keep going</button><button class="btn ink" @click=${this.endCook}>End it</button>`:p`<button class="btn" ?disabled=${!e&&!t.some(o=>o.food)} @click=${()=>{this.confirmEnd=!0,this.requestUpdate()}}>${e?"End cook":"Clear last cook"}</button>`}
    </div>
  </header>
  ${r?p`<div class="banner"><span>${r.msg}</span><button class="btn sm" @click=${()=>{this.banner=null,this.call("smoke_got_it"),this.requestUpdate()}}>Got it</button></div>`:m}
  ${d?this.standby(t):p`<main class="grid g${this.n()}">${t.map(o=>this.tile(o))}</main>`}
  ${this.edit?this.editor():m}
</div>`}standby(t){let e=t.filter(i=>i.food||i.target);return p`<main class="calm">
  <div class="calm-art">${Q(en)}</div>
  <h2 class="serif">Ready for the next cook.</h2>
  <p>Turn the Inkbird on and the cook starts by itself. Pik watches the probes and tells you when to pull.</p>
  ${e.length?p`<details class="prev"><summary>Previous probe setup · ${e.length} ${e.length===1?"probe":"probes"}</summary>
    <div class="prows">${e.map(i=>p`<button class="prow" @click=${()=>this.openEdit(i)}><span class="pn">${i.i}</span><b>${i.food||"Probe "+i.i}</b><span>${i.target?(i.kind==="smoker"?"Smoker at ":"Pull at ")+i.target+"\xB0":"No alert"}</span></button>`)}</div>
  </details>`:p`<button class="btn" @click=${()=>this.openEdit(t[0])}>Set up a probe</button>`}
</main>`}tile(t){let e=this.status(t),i=t.v!==null&&t.target>0&&t.kind==="food"?Math.max(0,Math.min(1,(t.v-40)/Math.max(1,t.target-40))):null;return p`
<div class="tile ${e.cls}" @click=${s=>{s.target.closest("button")||this.openEdit(t)}}>
  <div class="th">
    <span class="em">${Q(t.kind==="smoker"?en:$a)}<span class="pn">${t.i}</span></span>
    <span class="nm ${t.food?"":"none"}">${t.food||`Probe ${t.i}`}</span>
    ${e.word?p`<span class="word">${e.word}</span>`:m}
  </div>
  <div class="mid">
    <div class="temp serif">${t.v===null?"\u2014":p`${t.v}<small>°F</small>`}</div>
    <div class="tg">${t.target?p`<span class="eb">${t.kind==="smoker"?"Smoker target":"Pull at"}</span><b>${t.target}°</b>`:m}</div>
  </div>
  ${i!==null?p`<div class="bar"><i style="width:${Math.round(i*100)}%"></i></div>`:m}
  ${this.spark(t)}
  <div class="ln">${e.line}</div>
  ${e.done?p`<button class="btn ink got" @click=${()=>this.call("smoke_got_it",{probe:t.i})}>Got it</button>`:m}
</div>`}spark(t){let e=(this.live?this.hist[t.i]||[]:this.mockHist(t)).slice();if(t.v!==null&&e.push([Date.now(),t.v]),e.length<2)return m;let i=300,s=54,n=Date.now()-(this.config.hours||3)*36e5,a=e.map(u=>u[1]).concat(t.target?[t.target]:[]),r=Math.min(...a)-5,d=Math.max(...a)+5,o=u=>(Math.max(u,n)-n)/(Date.now()-n)*i,h=u=>s-(u-r)/(d-r)*s,g=e.map((u,f)=>(f?"L":"M")+o(u[0]).toFixed(1)+" "+h(u[1]).toFixed(1)).join(" ");return p`<svg class="spark" viewBox="0 0 ${i} ${s}" preserveAspectRatio="none" aria-hidden="true">
      ${t.target?A`<line x1="0" x2=${i} y1=${h(t.target)} y2=${h(t.target)} class="tl"/>`:m}
      ${A`<path d=${g} class="ln2"/>`}</svg>`}editor(){let t=this.edit,e=i=>{t.target=Math.max(0,Math.min(600,t.target+i)),this.requestUpdate()};return p`
<div class="scrim" @click=${i=>{i.target===i.currentTarget&&(this.edit=null,this.requestUpdate())}}>
  <div class="sheet">
    <div class="sh"><span class="eb">Probe ${t.i}</span><h2 class="serif">What's it in?</h2></div>
    <div class="chips">${Mi.map(([i,s,n])=>p`<button class="chip ${t.food===i?"on":""}" @click=${()=>{t.food=i,t.kind=s,t.target=n||t.target,s==="smoker"&&!n&&(t.target=250),t.typing=!1,this.requestUpdate()}}>${i}</button>`)}
      <button class="chip ${t.typing?"on":""}" @click=${()=>{t.typing=!0,this.requestUpdate()}}>Something else…</button></div>
    ${t.typing?p`<input class="txt" maxlength="40" placeholder="Like: pork belly" .value=${Mi.some(i=>i[0]===t.food)?"":t.food} @input=${i=>{t.food=i.target.value}}>`:m}
    <div class="row">
      <span class="eb">${t.kind==="smoker"?"Smoker set to":"Tell me at"}</span>
      <div class="stepper"><button @click=${()=>e(-5)}>−5</button><button @click=${()=>e(-1)}>−1</button><b>${t.target?t.target+"\xB0F":"No alert"}</b><button @click=${()=>e(1)}>+1</button><button @click=${()=>e(5)}>+5</button></div>
    </div>
    <div class="kinds"><button class="chip ${t.kind==="food"?"on":""}" @click=${()=>{t.kind="food",this.requestUpdate()}}>In the food</button><button class="chip ${t.kind==="smoker"?"on":""}" @click=${()=>{t.kind="smoker",this.requestUpdate()}}>Hanging in the smoker</button></div>
    <div class="foot">
      <button class="btn" @click=${()=>{this.call("smoke_probe",{probe:t.i,food:""}),this.edit=null,this.requestUpdate()}}>Clear probe</button>
      <span style="flex:1"></span>
      <button class="btn" @click=${()=>{this.edit=null,this.requestUpdate()}}>Cancel</button>
      <button class="btn ink" ?disabled=${!t.food.trim()} @click=${()=>{this.call("smoke_probe",{probe:t.i,food:t.food.trim(),target:t.target,kind:t.kind}),this.edit=null,this.requestUpdate()}}>Save</button>
    </div>
  </div>
</div>`}openEdit(t){let e=Mi.find(i=>i[0].toLowerCase()===t.food.toLowerCase());this.edit={i:t.i,food:t.food,kind:t.kind,target:t.target||(e?e[2]:0),typing:!!t.food&&!e},this.requestUpdate()}startMock(){let t=Date.now();this.mock={start:t-(5*60+12)*6e4,on:!0,quiet:!1,probes:[{i:1,food:"Brisket",kind:"food",target:203,v:164,rate:.6,eta:null,flat:!0,flags:{w:0},since:t},{i:2,food:"Pork ribs",kind:"food",target:198,v:191,rate:14,eta:30,flat:!1,flags:{n:0},since:t},{i:3,food:"Chicken thighs",kind:"food",target:165,v:167,rate:22,eta:null,flat:!1,flags:{d:Math.floor(t/6e4)-4,n:0},since:t},{i:4,food:"Smoker",kind:"smoker",target:250,v:248,rate:-1,eta:null,flat:!0,flags:{},since:t}]}}mockProbes(){return this.mock.probes.slice(0,this.n())}mockHist(t){let e=Date.now(),i=[];for(let s=36;s>=1;s--){let n=e-s*5*6e4,a=(36-s)/36,r;t.kind==="smoker"?r=250+Math.sin(s*1.7)*6-(s>30?(s-30)*25:0):t.i===1?r=40+124*Math.min(1,a*1.6)+(a>.62?Math.sin(s)*.8:0):t.i===2?r=40+151*Math.pow(a,.8):r=40+127*Math.min(1,a*1.1),t.v!==null&&i.push([n,Math.round(r)])}return i}mockCall(t,e){let i=this.mock;if(i){if(t==="smoke_got_it"&&i.probes.forEach(s=>{(!e.probe||e.probe===s.i)&&"d"in s.flags&&(s.flags.a=0)}),t==="smoke_end"&&(i.on=!1,i.probes.forEach(s=>{s.food="",s.target=0,s.kind="food",s.flags={}})),t==="smoke_probe"){let s=i.probes.find(n=>n.i===e.probe);if(!s)return;s.food=String(e.food||""),s.target=s.food?Number(e.target||0):0,s.kind=s.food&&e.kind||"food",s.flags={}}this.requestUpdate()}}};ve.styles=[tn],ve.properties={_t:{state:!0}};function Fa(){if(document.querySelector('link[data-pik-fonts], link[href*="family=Instrument+Serif"]'))return;let c=document.createElement("link");c.rel="stylesheet",c.href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&display=swap",c.dataset.pikFonts="",document.head.appendChild(c)}if(!customElements.get("pik-smoke-card")){customElements.define("pik-smoke-card",ve);let c=window;c.customCards=c.customCards||[],c.customCards.push({type:"pik-smoke-card",name:"Pik smoking",description:"The Inkbird's probes: temperatures, targets, how fast they're rising, the stall, and done.",preview:!1})}var Je=V`
:host{--bg:#F3ECE0;--ink:#2A2019;--muted:#7A6B5A;--card:#FFFBF4;--line:#E2D5C1;--soft:#EDE3D3;--btn:#2A2019;--btnInk:#FBF6EE;--green:#4F7A4A;--greenBg:#E4EEDD;--dry:#C2452F;--dryBg:#FBE7E1;
display:block;background:var(--bg);color:var(--ink);font-family:'DM Sans',system-ui,sans-serif;min-height:100%}
*{box-sizing:border-box}
button,input,select{font:inherit;color:inherit}
.serif{font-family:'Instrument Serif',Georgia,serif;font-weight:400}
.wrap{position:relative;min-height:100vh;padding-bottom:60px}
header{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:20px 24px 10px;max-width:1200px;margin:0 auto}
header h1{margin:0;font-size:40px;line-height:1}
.sub{color:var(--muted);font-size:14px}
nav{display:flex;gap:8px;padding:6px 24px 14px;max-width:1200px;margin:0 auto;overflow-x:auto}
.chip{flex:none;height:38px;padding:0 14px;border-radius:19px;border:1px solid var(--line);background:var(--card);font-weight:600;font-size:14px;cursor:pointer;display:flex;align-items:center;gap:7px;white-space:nowrap}
.chip b{font-weight:700;color:var(--muted)}
.chip i{font-style:normal;font-size:12px;font-weight:700;padding:2px 7px;border-radius:10px;background:var(--greenBg);color:var(--green)}
.chip.dry i{background:var(--dryBg);color:var(--dry)}
.chip.on{background:var(--btn);color:var(--btnInk);border-color:var(--btn)}.chip.on b{color:inherit}
main{max-width:1200px;margin:0 auto;padding:0 24px}
section{margin:6px 0 22px}
.gh{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:10px}
.gh h2{margin:0;font:700 20px 'DM Sans',sans-serif}
.soil{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--muted);font-weight:600}
.soil.dry{color:var(--dry)}
.thr{display:flex;align-items:center;gap:6px;font-size:13px;color:var(--muted);font-weight:600}
.thr .tb{width:26px;height:26px;border-radius:50%;border:1px solid var(--line);background:none;color:inherit;font:700 15px/1 'DM Sans',sans-serif;cursor:pointer}
.bar{width:80px;height:8px;border-radius:4px;background:var(--soft);overflow:hidden;display:inline-block}
.bar i{display:block;height:100%;background:var(--green);border-radius:4px}
.soil.dry .bar i{background:var(--dry)}
.lnk{margin-left:auto;border:0;background:none;color:var(--muted);font-weight:700;font-size:14px;cursor:pointer;padding:6px 4px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}
.tile{position:relative;text-align:left;background:var(--card);border:1px solid var(--line);border-radius:18px;padding:0 0 10px;overflow:hidden;cursor:pointer;display:flex;flex-direction:column;gap:3px}
.tile img,.tile .ph{width:100%;aspect-ratio:1/1;object-fit:cover;display:block;background:var(--soft)}
.ph,.tile .ph{display:flex;align-items:center;justify-content:center;color:#B7A68F;background:var(--soft)}
.ph svg{width:38%;height:38%}
.tn{font-weight:700;font-size:15px;line-height:1.25;padding:6px 10px 0}
.ts{font-size:12.5px;color:var(--muted);padding:0 10px;line-height:1.3}
.badge{position:absolute;top:8px;left:8px;font-size:11px;font-weight:800;letter-spacing:.04em;background:var(--btn);color:var(--btnInk);border-radius:9px;padding:3px 8px}
.tile.ind{border-color:var(--btn)}
.empty{color:var(--muted);font-size:14px;margin:0 0 6px}
.grid.past .tile{opacity:.6}
.pastsec .lnk{margin:0}
.btn{display:inline-flex;align-items:center;justify-content:center;height:44px;padding:0 18px;border-radius:22px;border:1px solid var(--line);background:var(--card);font-weight:700;font-size:14px;cursor:pointer;white-space:nowrap}
.btn.ink{background:var(--btn);color:var(--btnInk);border-color:var(--btn)}
.btn.sm{height:34px;padding:0 13px;font-size:13px}
.btn[disabled]{opacity:.6}
.scrim{position:fixed;inset:0;background:rgba(42,32,25,.35);z-index:30}
.sheet{position:fixed;z-index:31;top:50%;left:50%;transform:translate(-50%,-50%);width:min(560px,94vw);max-height:92vh;overflow:auto;background:var(--card);border-radius:24px;box-shadow:0 20px 60px rgba(42,32,25,.3)}
.sheet .x{position:absolute;top:10px;right:10px;width:40px;height:40px;border-radius:20px;border:0;background:rgba(255,251,244,.9);font-size:24px;cursor:pointer;z-index:2}
.big{width:100%;max-height:52vh;object-fit:cover;display:block}
.big.ph{height:220px}
.body{padding:18px 22px 22px}
.body h2{margin:0 0 10px;font-size:32px;line-height:1.1}
.row{display:flex;gap:12px;padding:7px 0;border-bottom:1px solid var(--soft);font-size:15px}
.row span{width:110px;flex:none;color:var(--muted)}
.muted{color:var(--muted);font-size:14px;line-height:1.45}
.eb{display:block;font:700 11px/1.2 'DM Sans',sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);margin:14px 0 6px}
.hrow{display:flex;align-items:center;gap:10px;font-size:14px;margin:6px 0}
.hrow img,.ph.sm{width:44px;height:44px;border-radius:10px;object-fit:cover;flex:none}
.acts{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px;align-items:center}
.cf{display:flex;align-items:center;gap:6px;font-size:14px;font-weight:600}
.form label{display:flex;flex-direction:column;gap:5px;margin:10px 0;font-size:13px;font-weight:700;color:var(--muted)}
.form input:not([type=file]),.form select{height:44px;border-radius:12px;border:1px solid var(--line);background:#fff;padding:0 12px;font-size:16px;font-weight:500;color:var(--ink)}
.form .two{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.form .two label{margin:0}
.form label.photo{flex-direction:row;align-items:center;gap:14px;cursor:pointer}
.form label.photo img,.form label.photo .ph{width:96px;height:96px;border-radius:16px;object-fit:cover;flex:none}
.form label.photo input{position:absolute;width:1px;height:1px;opacity:0}
.toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:var(--btn);color:var(--btnInk);padding:12px 18px;border-radius:14px;font-weight:600;font-size:14px;z-index:40;max-width:90vw}
@media (max-width:600px){header{padding:14px 14px 6px}header h1{font-size:32px}nav,main{padding-left:14px;padding-right:14px}.grid{grid-template-columns:repeat(2,1fr)}.form .two{grid-template-columns:1fr}}
`;var nn=[["group","Group"],["room","Room"],["spot","Spot"],["pot","Pot"],["photo","Photo"],["since","Since"],["sensor","Sensor"],["notes","Notes"]],Qe='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 42V22" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M24 26c-9 0-14-6-14-14 9 0 14 6 14 14zM24 22c0-8 5-14 14-14 0 8-5 14-14 14z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/></svg>',zi=()=>{let c=new Date;return c.getFullYear()+"-"+String(c.getMonth()+1).padStart(2,"0")+"-"+String(c.getDate()).padStart(2,"0")},sn=c=>/^\d{4}-\d\d-\d\d$/.test(c)?new Date(c+"T12:00:00").toLocaleDateString([],{month:"short",day:"numeric",year:"numeric"}):c;function Sa(c){let l={uid:c.uid,name:c.summary,gone:c.status==="completed",group:"",room:"",spot:"",pot:"",photo:"",since:"",sensor:"",notes:"",before:[]};return(c.description||"").split(/\r?\n/).forEach(t=>{let e=t.match(/^\s*([A-Za-z]+)\s*:\s*(.*)$/);if(!e)return;let i=e[1].toLowerCase(),s=e[2].trim();if(i==="before"){let[a,r,d]=s.split(/\s*·\s*/);l.before.push({date:a||"",name:r||"",photo:d||""});return}let n=nn.find(([a])=>a===i);n&&(l[n[0]]=s)}),l}function Aa(c){let l=nn.map(([t,e])=>[e,String(c[t]||"").replace(/\s*\n\s*/g," ")]).filter(([,t])=>t).map(([t,e])=>t+": "+e);return c.before.forEach(t=>l.push("Before: "+[t.date,t.name,t.photo].join(" \xB7 "))),l.join(`
`)}var Da=[{uid:"m1",summary:"Nerve plant",status:"needs_action",description:`Group: Kitchen
Room: Kitchen
Sensor: 1
Since: 2025-04-02`},{uid:"m2",summary:"Monstera",status:"needs_action",description:`Group: Big aroids
Room: Entry
Spot: by the shoe rack
Sensor: 2`},{uid:"m3",summary:"Philodendron 'Selloum'",status:"needs_action",description:`Group: Big aroids
Room: Living room
Spot: on the wooden stand
Pot: cream pot on a wood stand
Since: 2026-11-23
Before: 2026-03-01 \xB7 Bird of paradise \xB7 `},{uid:"m4",summary:"Black ZZ 'Raven'",status:"needs_action",description:`Group: Tough guys
Room: Office
Spot: shelf
Pot: yellow ribbed pot
Since: 2026-11-23`},{uid:"m5",summary:"Torch cactus",status:"needs_action",description:`Group: Desert cacti
Room: Living room
Spot: by the fireplace
Pot: black pot`},{uid:"m6",summary:"Calathea",status:"completed",description:`Group: Kitchen
Room: Kitchen
Since: 2025-01-10`}],we=class extends j{constructor(){super(...arguments);this._v=0;this.config={type:"custom:pik-plants-card"};this.items=[];this.subscribing=!1;this.open=null;this.form=null;this.confirmGone=!1;this.showPast=!1;this.busy=!1;this.msg="";this.msgT=0;this.filter="";this.onClick=t=>{let e=t.target.closest("[data-a]");if(!e)return;let i=e.dataset.a,s=e.dataset.v||"",n=this.groupNames();if(i==="open")this.open=s,this.confirmGone=!1;else if(i==="close")this.open=null,this.form=null,this.confirmGone=!1;else if(i==="add")this.form={mode:"add",name:"",group:s||n[0]||"",room:"",spot:"",pot:"",notes:"",photo:""};else if(i==="edit"||i==="replace"){let a=this.plants().find(r=>r.uid===s);a&&(this.form=i==="edit"?{mode:"edit",uid:a.uid,name:a.name,group:a.group,room:a.room,spot:a.spot,pot:a.pot,notes:a.notes,photo:a.photo}:{mode:"replace",uid:a.uid,name:"",group:a.group,room:a.room,spot:a.spot,pot:a.pot,notes:"",photo:""})}else if(i==="cancel")this.form=null;else if(i==="save"){this.submit();return}else if(i==="gone")this.confirmGone=!0;else if(i==="gone-no")this.confirmGone=!1;else if(i==="gone-yes"){this.markGone(s);return}else if(i==="past")this.showPast=!this.showPast;else if(i==="back"){let a=this.plants().find(r=>r.uid===s);a&&(a.gone=!1,this.save(a,!1))}else if(i==="filter")this.filter=this.filter===s?"":s;else if(i==="thr"){let a=(this.config.groups||[]).find(d=>d.name===s),r=this.thr(a);if(a&&a.dry_entity&&r!==void 0&&this.hass){let d=Math.max(1,Math.min(60,r+Number(e.dataset.d||0)));this.hass.callService("input_number","set_value",{value:d},{entity_id:a.dry_entity}),this.flash(s+": water at "+d+"% (the house screen uses it too).")}}this.bump()};this.onInput=t=>{let e=t.target;if(!(!this.form||!e.name)){if(e.type==="file"){let i=e.files&&e.files[0];i&&(this.form.preview&&URL.revokeObjectURL(this.form.preview),this.form.file=i,this.form.preview=URL.createObjectURL(i))}else this.form[e.name]=e.value;this.bump()}}}setConfig(t){this.config={entity:"todo.plants",groups:[],...t},this.isMock&&(this.items=Da.slice())}set hass(t){this._hass=t,!this.isMock&&!this.unsub&&!this.subscribing&&this.subscribe(),this.bump()}get hass(){return this._hass}getCardSize(){return 12}static getStubConfig(){return{type:"custom:pik-plants-card",entity:"todo.plants"}}get isMock(){return!!this.config.mock}bump(){this._v++}connectedCallback(){super.connectedCallback(),this._hass&&!this.isMock&&!this.unsub&&this.subscribe()}disconnectedCallback(){super.disconnectedCallback(),this.unsub&&(this.unsub(),this.unsub=void 0)}async subscribe(){let t=this._hass?.connection;if(t){this.subscribing=!0;try{this.unsub=await t.subscribeMessage(e=>{this.items=e.items||[],this.bump()},{type:"todo/item/subscribe",entity_id:this.config.entity})}catch{this.flash("Couldn't read the plant list ("+this.config.entity+").")}finally{this.subscribing=!1}}}plants(){return this.items.map(Sa)}flash(t){this.msg=t,clearTimeout(this.msgT),this.msgT=window.setTimeout(()=>{this.msg="",this.bump()},3500),this.bump()}img(t,e=512){return t?`/api/image/serve/${t}/${e}x${e}`:""}async save(t,e){let i=Aa(t);if(this.isMock){let n={uid:t.uid||"m"+Date.now(),summary:t.name,status:t.gone?"completed":"needs_action",description:i},a=this.items.findIndex(r=>r.uid===n.uid);a>=0?this.items[a]=n:this.items.push(n),this.items=this.items.slice(),this.bump();return}let s={entity_id:this.config.entity};e?await this.hass.callService("todo","add_item",{item:t.name,description:i},s):await this.hass.callService("todo","update_item",{item:t.uid,rename:t.name,description:i,status:t.gone?"completed":"needs_action"},s)}async shrink(t){try{let e=await createImageBitmap(t),i=Math.min(1,1600/Math.max(e.width,e.height)),s=document.createElement("canvas");return s.width=Math.round(e.width*i),s.height=Math.round(e.height*i),s.getContext("2d").drawImage(e,0,0,s.width,s.height),await new Promise(n=>s.toBlob(a=>n(a||t),"image/jpeg",.86))}catch{return t}}async upload(t){if(this.isMock)return"";let e=new FormData;e.append("file",await this.shrink(t),(t.name||"plant").replace(/\.\w+$/,"")+".jpg");let i=this.hass,s=i.fetchWithAuth?await i.fetchWithAuth("/api/image/upload",{method:"POST",body:e}):await fetch("/api/image/upload",{method:"POST",body:e,headers:{Authorization:"Bearer "+(i.auth?.data?.access_token||"")}});if(!s.ok)throw new Error("upload "+s.status);return(await s.json()).id}async submit(){let t=this.form;if(!(!t||this.busy)){if(!t.name.trim()){this.flash("Give the plant a name first.");return}this.busy=!0,this.bump();try{let e=t.file?await this.upload(t.file):t.photo;if(t.mode==="add")await this.save({uid:"",name:t.name.trim(),gone:!1,group:t.group,room:t.room,spot:t.spot,pot:t.pot,photo:e,since:zi(),sensor:"",notes:t.notes,before:[]},!0),this.flash(t.name.trim()+" added."),this.form=null;else{let i=this.plants().find(n=>n.uid===t.uid);if(!i)throw new Error("gone");let s={...i,name:t.name.trim(),group:t.group,room:t.room,spot:t.spot,pot:t.pot,notes:t.notes,photo:e};t.mode==="replace"&&(s.before=[{date:zi(),name:i.name,photo:i.photo},...i.before],s.since=zi(),s.notes=""),await this.save(s,!1),this.flash(t.mode==="replace"?t.name.trim()+" now has "+i.name+"'s spot.":"Saved."),this.form=null,this.open=s.uid}}catch{this.flash("Couldn't save. Check the hub is connected and try again.")}finally{this.busy=!1,this.bump()}}}async markGone(t){let e=this.plants().find(i=>i.uid===t);e&&(e.gone=!0,await this.save(e,!1).catch(()=>this.flash("Couldn't save.")),this.confirmGone=!1,this.open=null,this.flash(e.name+" moved to past plants."))}groupNames(){let t=(this.config.groups||[]).map(i=>i.name),e=[...new Set(this.plants().map(i=>i.group).filter(i=>i&&!t.includes(i)))];return[...t,...e]}thr(t){if(!t)return;let e=t.dry_entity&&this._hass?this._hass.states[t.dry_entity]:void 0,i=e?Number(e.state):NaN;return isFinite(i)&&e?i:t.dry}soil(t){let e=(this.config.groups||[]).find(a=>a.name===t),i=this.thr(e),s=!this.isMock&&!!e?.dry_entity&&!!this._hass?.states[e.dry_entity],n=this.soil0(t,e?Object.assign({},e,{dry:i}):void 0);return Object.assign(n,{thr:i,adj:s})}soil0(t,e){let i={Kitchen:31,"Big aroids":44,"Tough guys":9,"Desert cacti":6};if(this.isMock){let a=i[t];return a===void 0?{pct:null,dry:!1}:{pct:a,dry:e?.dry!==void 0&&a<=e.dry}}if(!e||!e.sensor||!this._hass)return{pct:null,dry:!1};let s=this._hass.states[e.sensor],n=s?Number(s.state):NaN;return!s||isNaN(n)?{pct:null,dry:!1}:{pct:Math.round(n),dry:e.dry!==void 0&&n<=e.dry}}shortName(t){let e=t.name.indexOf(" \xB7 ");if(e<0)return t.name;let i=[t.room,t.spot,t.pot].join(" ").toLowerCase();return(t.name.slice(e+3).toLowerCase().match(/[a-z']{3,}/g)||[]).every(n=>["the","and","small","big"].includes(n)||i.includes(n))?t.name.slice(0,e):t.name}tile(t){return p`<button class="tile${t.sensor?" ind":""}" data-a="open" data-v=${t.uid}>
      ${t.photo?p`<img loading="lazy" src=${this.img(t.photo,256)} alt="">`:p`<span class="ph" .innerHTML=${Qe}></span>`}
      <span class="tn">${this.shortName(t)}</span>
      <span class="ts">${[t.room,t.spot].filter(Boolean).join(" \xB7 ")||"Room not set"}</span>
      ${t.sensor?p`<span class="badge" title="Soil sensor ${t.sensor}">Sensor ${t.sensor}</span>`:m}
    </button>`}render(){let t=this.plants(),e=t.filter(r=>!r.gone),i=t.filter(r=>r.gone),s=this.groupNames(),n=e.filter(r=>!r.group||!s.includes(r.group)),a=this.filter?s.filter(r=>r===this.filter):s;return p`<div class="wrap" @click=${this.onClick} @input=${this.onInput} @change=${this.onInput}>
      <header>
        <div><h1 class="serif">${this.config.title||"Plants"}</h1><span class="sub">${e.length} in the catalog${i.length?" \xB7 "+i.length+" past":""}</span></div>
        <button class="btn ink" data-a="add">+ Add a plant</button>
      </header>
      <nav>${s.map(r=>{let d=this.soil(r),o=e.filter(h=>h.group===r).length;return p`<button class="chip${this.filter===r?" on":""}${d.dry?" dry":""}" data-a="filter" data-v=${r}>${r} <b>${o}</b>${d.pct!==null?p`<i>${d.pct}%</i>`:m}</button>`})}</nav>
      <main>
        ${a.map(r=>{let d=e.filter(h=>h.group===r),o=this.soil(r);return p`<section>
            <div class="gh"><h2>${r}</h2>
              ${o.pct!==null?p`<span class="soil${o.dry?" dry":""}"><span class="bar"><i style="width:${Math.min(100,o.pct)}%"></i></span>${o.pct}% soil moisture${o.dry?" \xB7 time to water":""}</span>`:p`<span class="soil none">No sensor reading yet</span>`}
              ${o.thr!==void 0&&o.pct!==null?p`<span class="thr">Water at ${o.thr}%${o.adj?p`<button class="tb" data-a="thr" data-v=${r} data-d="-1" aria-label="Lower ${r}'s line">−</button><button class="tb" data-a="thr" data-v=${r} data-d="1" aria-label="Raise ${r}'s line">+</button>`:m}</span>`:m}
              <button class="lnk" data-a="add" data-v=${r}>+ Add</button></div>
            ${d.length?p`<div class="grid">${d.map(h=>this.tile(h))}</div>`:p`<p class="empty">No plants in this group yet.</p>`}
          </section>`})}
        ${!this.filter&&n.length?p`<section><div class="gh"><h2>No group yet</h2></div><div class="grid">${n.map(r=>this.tile(r))}</div></section>`:m}
        ${i.length?p`<section class="pastsec"><button class="lnk" data-a="past">${this.showPast?"Hide":"Show"} past plants (${i.length})</button>
          ${this.showPast?p`<div class="grid past">${i.map(r=>this.tile(r))}</div>`:m}</section>`:m}
      </main>
      ${this.open&&!this.form?this.detail(t.find(r=>r.uid===this.open)):m}
      ${this.form?this.formHtml():m}
      ${this.msg?p`<div class="toast" role="status">${this.msg}</div>`:m}
    </div>`}detail(t){if(!t)return m;let e=this.soil(t.group),i=(s,n)=>n?p`<div class="row"><span>${s}</span><b>${n}</b></div>`:m;return p`<div class="scrim" data-a="close"></div><div class="sheet" role="dialog" aria-label=${t.name}>
      <button class="x" data-a="close" aria-label="Close">×</button>
      ${t.photo?p`<img class="big" src=${this.img(t.photo,1024)} alt=${t.name}>`:p`<div class="big ph" .innerHTML=${Qe}></div>`}
      <div class="body">
        <h2 class="serif">${t.name}</h2>
        ${t.gone?p`<p class="muted">A past plant.</p>`:m}
        ${i("Group",t.group)}${i("Room",t.room)}${i("Spot",t.spot)}${i("Pot",t.pot)}
        ${i("Here since",sn(t.since))}
        ${t.sensor?i("Soil sensor",t.sensor+(e.pct!==null?" \xB7 "+e.pct+"% now":"")):m}
        ${i("Notes",t.notes)}
        ${t.before.length?p`<div class="hist"><span class="eb">Before in this spot</span>${t.before.map(s=>p`<div class="hrow">${s.photo?p`<img src=${this.img(s.photo,128)} alt="">`:p`<span class="ph sm" .innerHTML=${Qe}></span>`}<span><b>${s.name}</b> · until ${sn(s.date)}</span></div>`)}</div>`:m}
        <div class="acts">
          ${t.gone?p`<button class="btn" data-a="back" data-v=${t.uid}>It's back</button>`:p`
          <button class="btn ink" data-a="replace" data-v=${t.uid} title="A new plant takes this one's spot, pot and group">Replace with a new plant</button>
          <button class="btn" data-a="edit" data-v=${t.uid}>Edit</button>
          ${this.confirmGone?p`<span class="cf">Move to past plants? <button class="btn sm ink" data-a="gone-yes" data-v=${t.uid}>Yes</button> <button class="btn sm" data-a="gone-no">No</button></span>`:p`<button class="btn" data-a="gone">Died or gone</button>`}`}
        </div>
      </div></div>`}formHtml(){let t=this.form,e=this.groupNames(),i=t.uid?this.plants().find(r=>r.uid===t.uid):void 0,s=t.mode==="add"?"Add a plant":t.mode==="replace"?"Replace "+(i?i.name:""):"Edit "+(i?i.name:""),n=t.preview||(t.photo?this.img(t.photo,512):""),a=(r,d,o="")=>p`<label><span>${d}</span><input name=${r} .value=${String(t[r]||"")} placeholder=${o} autocomplete="off"></label>`;return p`<div class="scrim" data-a="cancel"></div><div class="sheet form" role="dialog" aria-label=${s}>
      <button class="x" data-a="cancel" aria-label="Close">×</button>
      <div class="body">
        <h2 class="serif">${s}</h2>
        ${t.mode==="replace"?p`<p class="muted">The new plant takes over this spot, pot and watering group. ${i?i.name:"The old plant"} is kept in the spot's history.</p>`:m}
        <label class="photo">${n?p`<img src=${n} alt="">`:p`<span class="ph" .innerHTML=${Qe}></span>`}
          <span class="btn">${n?"Change photo":"Add a photo"}</span>
          <input type="file" name="file" accept="image/*"></label>
        ${a("name","Name",t.mode==="replace"?"The new plant's name":"e.g. Black ZZ 'Raven'")}
        <label><span>Group</span><select name="group">${[...e,""].map(r=>p`<option value=${r} ?selected=${r===t.group}>${r||"No group yet"}</option>`)}</select></label>
        <div class="two">${a("room","Room","e.g. Living room")}${a("spot","Spot","e.g. by the fireplace")}</div>
        ${a("pot","Pot","e.g. black pot")}
        ${a("notes","Notes")}
        <div class="acts"><button class="btn ink" data-a="save" ?disabled=${this.busy}>${this.busy?"Saving\u2026":t.mode==="add"?"Add plant":"Save"}</button><button class="btn" data-a="cancel">Cancel</button></div>
      </div></div>`}};we.styles=[Je],we.properties={_v:{state:!0}};customElements.get("pik-plants-card")||(customElements.define("pik-plants-card",we),window.customCards=window.customCards||[],window.customCards.push({type:"pik-plants-card",name:"Pik plants",description:"The plant catalog: photos, groups, soil readings."}));var an=[Je,V`
:host{--wine:#7A2E3A;--wineBg:#F4E3E3;--gold:#C98A3A}
.tot{display:flex;gap:22px;align-items:flex-end}
.tot div{display:flex;flex-direction:column;align-items:flex-end}
.tot b{font:400 34px/1 'Instrument Serif',Georgia,serif}
.tot span{font-size:12px;color:var(--muted);font-weight:700;letter-spacing:.08em;text-transform:uppercase}
.grid{grid-template-columns:repeat(auto-fill,minmax(160px,1fr))}
.tile .bt{width:100%;aspect-ratio:3/4;background:linear-gradient(#FBF6EE,#EFE5D6);display:flex;align-items:center;justify-content:center;overflow:hidden}
.tile .bt img{width:auto;height:92%;max-width:90%;object-fit:contain;aspect-ratio:auto;background:none;mix-blend-mode:multiply}
.bt>span,.bigbt>span{height:100%;width:100%;display:flex;align-items:center;justify-content:center;color:#B7A68F}
.tile .bt svg{height:62%;width:auto}
.bt>span.bart svg,.bigbt>span.bart svg{height:84%;width:auto;filter:drop-shadow(0 6px 6px rgba(0,0,0,.18))}
.bigbt>span.bart svg{height:80%}
.val{font-weight:800;font-size:14px;padding:2px 10px 0;color:var(--wine)}
.dw{display:inline-block;margin:4px 10px 0;font-size:11.5px;font-weight:700;border-radius:99px;padding:2px 8px;background:#EFE6D6;color:#6B5A44;align-self:flex-start}
.row .dw{margin:0 0 0 6px}
.dw.late{background:#7A1F2B;color:#fff}.dw.soon{background:#E9B44C;color:#3A2410}.dw.hold{background:#DCE6EF;color:#2D4A63}
.cnt{position:absolute;top:8px;right:8px;font-size:12px;font-weight:800;background:var(--wine);color:#fff;border-radius:10px;padding:3px 8px}
.stars{display:flex;gap:2px;padding:0 10px;color:var(--gold);font-size:15px;letter-spacing:1px}
.stars .off{color:#D9CBB6}
.rate{display:flex;gap:6px;margin:10px 0 4px}
.rate button{width:52px;height:52px;border-radius:26px;border:1px solid var(--line);background:var(--card);font-size:28px;line-height:1;cursor:pointer;color:#D9CBB6}
.rate button.on{color:var(--gold);border-color:var(--gold);background:#FBF1E2}
.bigbt{width:100%;height:min(46vh,420px);background:linear-gradient(#FBF6EE,#EFE5D6);display:flex;align-items:center;justify-content:center}
.bigbt img{height:92%;max-width:90%;object-fit:contain;mix-blend-mode:multiply}
.bigbt svg{height:60%;width:auto}
.note{width:100%;min-height:70px;border-radius:12px;border:1px solid var(--line);padding:10px 12px;font-size:16px;resize:vertical;background:#fff}
.how{background:var(--card);border:1px dashed var(--line);border-radius:18px;padding:16px 18px;max-width:640px}
.how b{display:block;font-size:16px;margin-bottom:4px}
.src{font-size:12px;color:var(--muted)}
.sort{margin-left:auto;display:flex;gap:6px}
@media (max-width:600px){.tot b{font-size:26px}.grid{grid-template-columns:repeat(2,1fr)}header{flex-wrap:wrap}}
`];var Li=0,ti=(c,l,t)=>Math.max(l,Math.min(t,c));var Ea={red:["#2A0E14","#5A1626"],rose:["#E7A08B","#F6C9B6"],white:["#C9B97A","#EEE2A8"]};function pt(c,l){let t=Ea[c.kind],e="bt"+ ++Li,i=c.name.replace(/^(19|20)\d\d\s+/,"").split(" "),s=i[0]+(i[1]&&i[0].length+i[1].length<9?" "+i[1]:"");return p`<svg viewBox="0 0 60 200" height=${l} aria-hidden="true">${A`<defs><linearGradient id=${e} x1="0" x2="1"><stop offset="0" stop-color=${t[0]}></stop><stop offset=".45" stop-color=${t[1]}></stop><stop offset="1" stop-color=${t[0]}></stop></linearGradient></defs>
<path d="M24 4 H36 V52 C36 62 52 70 52 92 V190 Q52 196 46 196 H14 Q8 196 8 190 V92 C8 70 24 62 24 52 Z" fill=${`url(#${e})`}></path>
<rect x="23" y="2" width="14" height="22" rx="2" fill=${c.kind==="red"?"#3A1A1E":"#D8C9A8"}></rect>
<rect x="11" y="112" width="38" height="52" rx="3" fill="#F6EFE3"></rect>
<text x="30" y="134" text-anchor="middle" font-family="Instrument Serif, Georgia, serif" font-size="9" fill="#2A221B" textLength=${s.length>7?33:m} lengthAdjust="spacingAndGlyphs">${s}</text>
<text x="30" y="150" text-anchor="middle" font-family="Instrument Sans, sans-serif" font-size="8" fill="#7A6C5E">${c.vintage||"NV"}</text>
<path d="M14 96 Q16 140 14 186" stroke="#fff" stroke-opacity=".35" stroke-width="3" fill="none"></path>`}</svg>`}var ln="pik_bottle_boxes_v1",ei={};try{ei=JSON.parse(localStorage.getItem(ln)||"{}")}catch{}var rn=new Set,Pi=new Set;function ii(c){return Pi.add(c),()=>Pi.delete(c)}function Ma(c){if(rn.has(c))return;rn.add(c);let l=new Image;l.crossOrigin="anonymous";let t=e=>{ei[c]=e;try{localStorage.setItem(ln,JSON.stringify(ei))}catch{}Pi.forEach(i=>i())};l.onload=()=>{try{let i=Math.max(1,Math.round(160*l.naturalHeight/l.naturalWidth)),s=document.createElement("canvas");s.width=160,s.height=i;let n=s.getContext("2d");n.drawImage(l,0,0,160,i);let a=n.getImageData(0,0,160,i).data,r=160,d=i,o=-1,h=-1;for(let g=0;g<i;g++)for(let u=0;u<160;u++){let f=(g*160+u)*4;a[f+3]>40&&Math.min(a[f],a[f+1],a[f+2])<232&&(u<r&&(r=u),u>o&&(o=u),g<d&&(d=g),g>h&&(h=g))}t(o>r&&h>d?[r/160,d/i,(o-r+1)/160,(h-d+1)/i]:[])}catch{t([])}},l.onerror=()=>t([]),l.src=c}function St(c){let l=ei[c];if(!l)return Ma(c),"";if(l.length!==4)return"";let t=e=>(Math.max(0,e)*100).toFixed(2)+"%";return"object-view-box: inset("+t(l[1])+" "+t(1-l[0]-l[2])+" "+t(1-l[1]-l[3])+" "+t(l[0])+")"}function Ri(c,l,t,e=!1){return p`<button type="button" class=${"niche"+(e?" hot":"")} style=${`height: ${l}px`} @click=${i=>{i.stopPropagation(),t&&t()}} aria-label=${c.name}>
<span class="nlight"></span>
${c.image?p`<img src=${c.image} alt="" referrerpolicy="no-referrer" loading="lazy" style=${St(c.image)} @error=${i=>{let s=i.target;s.style.display="none";let n=s.nextElementSibling;n&&(n.style.display="flex")}}><span class="nart" style="display: none">${pt(c,l-30)}</span>`:p`<span class="nart">${pt(c,l-30)}</span>`}
${c.count>1?p`<span class="ncount">×${c.count}</span>`:m}
</button>`}function Xe(c,l,t,e=3e5){let i=[],s=0,n=c.length?c[0][1]:0;for(let a=l;a<=t;a+=e){for(;s<c.length&&c[s][0]<=a;)n=c[s][1],s++;i.push([a,n])}return i}function Nt(c){if(!c.length)return"";let l=`M${c[0][0].toFixed(1)} ${c[0][1].toFixed(1)}`;for(let t=0;t<c.length-1;t++){let e=c[t-1]||c[t],i=c[t],s=c[t+1],n=c[t+2]||s,a=i[0]+(s[0]-e[0])/6,r=i[1]+(s[1]-e[1])/6,d=s[0]-(n[0]-i[0])/6,o=s[1]-(n[1]-i[1])/6;l+=` C${a.toFixed(1)} ${r.toFixed(1)} ${d.toFixed(1)} ${o.toFixed(1)} ${s[0].toFixed(1)} ${s[1].toFixed(1)}`}return l}var Bi=(c,l)=>c.map((t,e)=>{let i=c.slice(Math.max(0,e-l),e+l+1);return[t[0],i.reduce((s,n)=>s+n[1],0)/i.length]});function si(c,l,t,e,i={}){let s="ec"+ ++Li,n=new Date(l);n.setHours(0,0,0,0);let a=n.getTime()+6*36e5,r=n.getTime()+21*36e5,d=i.big?34:0,o=i.big?34:0,h=i.big?16:6,g=i.big?26:2,u=M=>d+(M-a)/(r-a)*(t-d-o),f=Math.min(l,r),b=c?Bi(Xe(c.solar,a,f),1):[],k=c&&!i.noLoad?Bi(Xe(c.load,a,f),3):[],y=c?Xe(c.pct,a,f,9e5):[],x=Math.max(1,...b.map(M=>M[1]),...k.map(M=>M[1]),...c&&c.ysolar?c.ysolar.map(M=>M[1]):[])*1.15,w=M=>e-g-Math.max(0,M)/x*(e-h-g),v=M=>e-g-ti(M,0,100)/100*(e-h-g),_=(c&&c.ysolar&&c.ysolar.length?Bi(Xe(c.ysolar,a,r),1):[]).map(M=>[u(M[0]),w(M[1])]),$=b.map(M=>[u(M[0]),w(M[1])]),S=k.map(M=>[u(M[0]),w(M[1])]),E=y.map(M=>[u(M[0]),v(M[1])]),B=$.length?Nt($)+` L${$[$.length-1][0].toFixed(1)} ${e-g} L${$[0][0].toFixed(1)} ${e-g} Z`:"",I=u(f),q=$.length?$[$.length-1][1]:e-g,J=l>=a&&l<=r,Dt=[6,9,12,15,18,21];return p`<span class="echw"><svg viewBox=${`0 0 ${t} ${e}`} width="100%" height="100%" preserveAspectRatio="none" aria-hidden="true" style="display: block; overflow: visible">${A`
<defs>
<linearGradient id=${s+"a"} x1="0" y1="0" x2="0" y2="1">${i.big?A`<stop offset="0" stop-color="#DCAF59"></stop><stop offset=".55" stop-color="#654B30"></stop><stop offset="1" stop-color="#18212A"></stop>`:A`<stop offset="0" stop-color="#FFC861" stop-opacity=".85"></stop><stop offset=".55" stop-color="#F59A3C" stop-opacity=".35"></stop><stop offset="1" stop-color="#F59A3C" stop-opacity="0"></stop>`}</linearGradient>
<linearGradient id=${s+"s"} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFB25A"></stop><stop offset=".5" stop-color="#FFE08A"></stop><stop offset="1" stop-color="#FFB25A"></stop></linearGradient>
</defs>
${i.big?A`${Dt.map(M=>{let re=u(n.getTime()+M*36e5);return A`<line x1=${re} x2=${re} y1=${h} y2=${e-g} stroke="#283139"></line><text x=${re} y=${e-6} text-anchor="middle" font-family="Instrument Sans, sans-serif" font-size="12" fill="#9FB0C4">${M===12?"noon":(M>12?M-12:M)+(M>=12?"p":"a")}</text>`})}`:m}
<line x1=${d} x2=${t-o} y1=${e-g} y2=${e-g} stroke=${i.big?"#384048":"#fff"} stroke-opacity=${i.big?1:.14}></line>
${_.length?A`<path d=${Nt(_)+` L${_[_.length-1][0].toFixed(1)} ${e-g} L${_[0][0].toFixed(1)} ${e-g} Z`} fill=${i.big?"none":"#FFC861"} fill-opacity=".035"></path><path d=${Nt(_)} fill="none" stroke=${i.big?"#595039":"#FFC861"} stroke-opacity=${i.big?1:.28} stroke-width=${i.big?1.6:1.2}></path>`:m}
${B?A`<path d=${B} fill=${`url(#${s}a)`}></path>
<path d=${Nt($)} fill="none" stroke=${i.big?"#3D3C33":"#FFC861"} stroke-width=${i.big?12:8} stroke-opacity=${i.big?1:.16} stroke-linecap="round" stroke-linejoin="round"></path>
<path d=${Nt($)} fill="none" stroke=${`url(#${s}s)`} stroke-width=${i.big?2.6:2} stroke-linecap="round"></path>`:m}
${S.length?A`<path d=${Nt(S)} fill="none" stroke=${i.big?"#67707A":"#DDE7F3"} stroke-opacity=${i.big?1:.4} stroke-width=${i.big?1.8:1.4}></path>`:m}
${(i.big||i.pctLine)&&E.length?A`<path d=${Nt(E)} fill="none" stroke=${i.big?"#82C88F":"#8EDB9A"} stroke-width=${i.big?2:1.4} stroke-opacity=${i.big?1:.6}></path>`:m}
${i.big&&E.length?A`
${[0,50,100].map(M=>A`<text x=${t-o+6} y=${v(M)+4} font-family="Instrument Sans, sans-serif" font-size="11" fill="#76BA83">${M}%</text>`)}
${[0,x/1.15/2,x/1.15].map(M=>A`<text x=${d-6} y=${w(M)+4} text-anchor="end" font-family="Instrument Sans, sans-serif" font-size="11" fill="#9FB0C4">${M.toFixed(M<10?1:0)}</text>`)}
<text x=${d-6} y=${h-4} text-anchor="end" font-family="Instrument Sans, sans-serif" font-size="10" fill="#9FB0C4">kW</text>`:m}
${J?A`<line x1=${I} x2=${I} y1=${h} y2=${e-g} stroke=${i.big?"#424950":"#fff"} stroke-opacity=${i.big?1:.18}></line>`:m}
`}</svg>${J?p`<span class=${"edot"+(i.big?" big":"")} style=${`left: ${(I/t*100).toFixed(2)}%; top: ${(q/e*100).toFixed(2)}%`} aria-hidden="true"></span>`:m}</span>`}function Hi(c,l,t=26,e=70){let i="bg"+ ++Li,s=ti(c,0,100)/100,n=(e-8)*s;return p`<svg width=${t} height=${e+6} viewBox=${`0 0 ${t} ${e+6}`} aria-hidden="true">${A`
<defs><linearGradient id=${i} x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#3E9A62"></stop><stop offset="1" stop-color="#A8E6A0"></stop></linearGradient></defs>
<rect x=${t/2-5} y="0" width="10" height="5" rx="2" fill="#fff" fill-opacity=".5"></rect>
<rect x="1" y="5" width=${t-2} height=${e} rx="7" fill="rgba(255,255,255,.08)" stroke="rgba(255,255,255,.35)" stroke-width="1.5"></rect>
<rect x="4" y=${9+(e-8)-n} width=${t-8} height=${n} rx="4" fill=${`url(#${i})`}>${l?A`<animate attributeName="opacity" values="1;.7;1" dur="2s" repeatCount="indefinite"></animate>`:m}</rect>`}</svg>`}var on=[[/kitchen/i,"M20 38 C20 30 20 26 20 20 M20 26 C13 25 7 21 6 13 C14 13 19 18 20 26 Z M20 22 C27 21 33 16 34 8 C26 9 21 14 20 22 Z M20 30 C26 30 31 27 33 22 C27 21 22 25 20 30 Z M20 31 C14 31 9 29 7 25 C13 23 18 26 20 31 Z"],[/aroid|monstera/i,"M20 38 V27 M20 27 C7 27 3 17 6 9 C9 3 17 2 20 6 C23 2 31 3 34 9 C37 17 33 27 20 27 Z M12 12 L16 15 M10 19 L15 19 M28 12 L24 15 M30 19 L25 19 M20 9 V24"],[/bedroom|office|spider/i,"M20 38 V30 M20 30 C16 22 9 18 3 18 M20 30 C17 20 15 12 10 5 M20 30 C21 20 22 11 25 4 M20 30 C24 21 30 16 37 15 M20 30 C14 26 8 26 4 28"],[/tree|palm|fig/i,"M20 38 V16 M20 16 C14 10 8 10 3 13 M20 16 C16 8 11 5 6 5 M20 16 C21 8 24 4 29 3 M20 16 C26 10 32 10 37 13 M20 16 C24 12 31 13 34 18"],[/tough|zz|snake/i,"M14 38 C14 26 12 16 10 6 M26 38 C26 26 28 16 30 6 M12 12 l-5 -2 M11 18 l-6 0 M13 25 l-6 2 M28 12 l5 -2 M29 18 l6 0 M27 25 l6 2"],[/jungle|christmas|rhipsalis/i,"jungle"],[/desert|cact|succulent/i,"M20 38 V8 C20 5 24 5 24 8 V38 M20 22 H14 C12 22 11 21 11 19 V13 C11 11 14 11 14 13 V18 H20 M24 26 H29 C31 26 32 25 32 23 V17 C32 15 29 15 29 17 V22 H24"]];function Ni(c,l,t="#5E8A5A"){let e=(on.find(([i])=>i.test(c))||on[0])[1];return e==="jungle"?p`<svg width=${l} height=${l} viewBox="0 0 40 40" aria-hidden="true">${A`<g fill="none" stroke=${t} stroke-width="2.2">${[[20,31,0],[15.5,24,-32],[11,17.5,-42],[24.5,24,32],[29,17.5,42],[20,22,0]].map(([s,n,a])=>A`<ellipse cx=${s} cy=${n} rx="2.8" ry="4" transform=${`rotate(${a} ${s} ${n})`}></ellipse>`)}</g>
<path d="M20 38 V35.5" stroke=${t} stroke-width="2.2" stroke-linecap="round"></path>
<circle cx="8" cy="12.5" r="2.2" fill=${t}></circle><circle cx="32" cy="12.5" r="2.2" fill=${t}></circle><circle cx="20" cy="16" r="2.2" fill=${t}></circle>`}</svg>`:p`<svg width=${l} height=${l} viewBox="0 0 40 40" aria-hidden="true">${A`<path d=${e} fill="none" stroke=${t} stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"></path>`}</svg>`}function Ii(c,l){let t=l/2-5,e=2*Math.PI*t,i=c.live?ti(c.m/60,.02,1):0,s=ti(c.thr/60,0,1)*2*Math.PI-Math.PI/2,n=c.dry?"#E3893B":"#5E8A5A";return p`<div class=${"gring"+(c.dry?" dry":"")} style=${`width: ${l}px; height: ${l}px`}>
<svg width=${l} height=${l} aria-hidden="true">${A`
<circle cx=${l/2} cy=${l/2} r=${t} fill=${c.dry?"#FFF2E4":"#F3F5EC"}></circle>
<circle cx=${l/2} cy=${l/2} r=${t} fill="none" stroke="rgba(94,138,90,.16)" stroke-width="7"></circle>
<circle cx=${l/2} cy=${l/2} r=${t} fill="none" stroke=${n} stroke-width="7" stroke-linecap="round" stroke-dasharray=${`${e*i} ${e}`} transform=${`rotate(-90 ${l/2} ${l/2})`}></circle>
<line x1=${l/2+(t-7)*Math.cos(s)} y1=${l/2+(t-7)*Math.sin(s)} x2=${l/2+(t+7)*Math.cos(s)} y2=${l/2+(t+7)*Math.sin(s)} stroke="#E3893B" stroke-width="2.5" stroke-linecap="round"></line>`}</svg>
<span class="gicon">${Ni(c.room,l*.5,n)}</span></div>`}var Ta={trip:"M3 11l18-8-8 18-2-8-8-2zM11 13l5-5",home:"M3 10l9-7 9 7v11h-7v-7h-4v7H3z",tv:"M3 5h18v12H3zM8 21h8M10 8.5l5 2.5-5 2.5z",plants:"M12 22v-9m0 3C5 16 3 9 4 5c5 0 8 3 8 8 0-6 3-9 8-10 1 7-1 11-8 13z",cellar:"M7 3h10l1 6a6 6 0 0 1-12 0zM12 15v6m-5 0h10M6 9h12",lights:"M9 18v-3a7 7 0 1 1 6 0v3zM9 21h6",solar:"M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8zM12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2",plans:"M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM7 3v4m10-4v4M3 10h18",hikes:"M2 20l8-15 5 9 3-5 4 11zM7 11l3 3 3-3",weather:"M6 17a4 4 0 0 1-1-8 7 7 0 0 1 13 2 3 3 0 0 1 0 6z",battery:"M4 6h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zM22 10v4M5 9h12v6H5z",grid:"M12 2L4 22m8-20 8 20M7 10h10M5 16h14M3 7h18",inside:"M9 14V5a3 3 0 0 1 6 0v9a5 5 0 1 1-6 0zM12 8v9",music:"M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0a3 3 0 1 1 6 0zM20 16a3 3 0 1 1-6 0a3 3 0 1 1 6 0z",check:"m5 12 5 5 9-10"};function H(c,l=14){return p`<svg class="ico" width=${l} height=${l} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${A`<path d=${Ta[c]||""}></path>`}</svg>`}var ji=[["producer","Producer"],["vintage","Vintage"],["region","Region"],["grape","Grape"],["drink","Drink"],["value","Value"],["valued","Valued"],["image","Image"],["added","Added"],["notes","Notes"],["drank","Drank"],["rating","Rating"],["tasting","Tasting"]];var za=()=>{let c=new Date;return c.getFullYear()+"-"+String(c.getMonth()+1).padStart(2,"0")+"-"+String(c.getDate()).padStart(2,"0")},ni=c=>/^\d{4}-\d\d-\d\d$/.test(c)?new Date(c+"T12:00:00").toLocaleDateString([],{month:"short",day:"numeric",year:"numeric"}):c,ai=c=>"$"+Math.round(c).toLocaleString(),ct=c=>{let l=parseFloat(String(c||"").replace(/[^0-9.]/g,""));return isFinite(l)?l:0};function dn(c){let l=/^\s*(\d{4})?\s*[-–]\s*(\d{4})\s*(?:·\s*(.*))?$/.exec(c||"");return l?{from:l[1]?+l[1]:0,to:+l[2],src:(l[3]||"").trim()}:null}function Oi(c){let l=dn(c);if(!l)return null;let t=new Date().getFullYear();return l.from&&l.from>t?{word:"Hold until "+l.from,cls:"hold",rank:3e3+l.from}:l.to<t?{word:"Past its best",cls:"late",rank:l.to-3e3}:l.to<=t+1?{word:"Drink soon",cls:"soon",rank:l.to}:{word:"Ready \xB7 best by "+l.to,cls:"ready",rank:l.to}}function Ba(c){let l={uid:c.uid,name:c.summary,drunk:c.status==="completed"};return ji.forEach(([t])=>l[t]=""),(c.description||"").split(/\r?\n/).forEach(t=>{let e=t.match(/^\s*([A-Za-z]+)\s*:\s*(.*)$/);if(!e)return;let i=ji.find(([,s])=>s.toLowerCase()===e[1].toLowerCase());i&&(l[i[0]]=e[2].trim())}),l}function Pa(c){return ji.map(([l,t])=>[t,String(c[l]||"").replace(/\s*\n\s*/g," ")]).filter(([,l])=>l).map(([l,t])=>l+": "+t).join(`
`)}var La=[{uid:"w1",summary:"2019 Ridge Monte Bello",status:"needs_action",description:`Producer: Ridge Vineyards
Vintage: 2019
Region: Santa Cruz Mountains, California
Grape: Cabernet blend
Value: 230
Valued: 2026-11-25 \xB7 sample
Added: 2026-11-20`},{uid:"w2",summary:"2021 Duckhorn Napa Valley Merlot",status:"needs_action",description:`Producer: Duckhorn
Vintage: 2021
Region: Napa Valley
Grape: Merlot
Value: 58
Added: 2026-11-20`},{uid:"w3",summary:"2021 Duckhorn Napa Valley Merlot",status:"needs_action",description:`Producer: Duckhorn
Vintage: 2021
Region: Napa Valley
Grape: Merlot
Value: 58
Added: 2026-11-21`},{uid:"w4",summary:"NV Veuve Clicquot Yellow Label",status:"needs_action",description:`Producer: Veuve Clicquot
Region: Champagne
Grape: Champagne blend
Value: 62`},{uid:"w5",summary:"2020 Ch\xE2teau Ste. Michelle Riesling",status:"completed",description:`Region: Columbia Valley
Grape: Riesling
Value: 12
Drank: 2026-11-10
Rating: 3
Tasting: Fine with Thai food.`}],ke=class extends j{constructor(){super(...arguments);this._v=0;this.config={type:"custom:pik-cellar-card"};this.items=[];this.subscribing=!1;this.tab="have";this.sort="value";this.open=null;this.rating=null;this.confirmRemove=!1;this.busy=!1;this.msg="";this.msgT=0;this.broken=new Set;this.onClick=async t=>{let e=t.target.closest("[data-a]");if(!e)return;let i=e.dataset.a,s=e.dataset.v||"",n=a=>this.bottles().find(r=>r.uid===a);if(i==="tab")this.tab=s,this.open=null;else if(i==="sort")this.sort=s;else if(i==="open")this.open=s,this.confirmRemove=!1,this.rating=null;else if(i==="close")this.open=null,this.rating=null,this.confirmRemove=!1;else if(i==="drank"||i==="rerate"){let a=n(s);a&&(this.rating={uid:s,stars:ct(a.rating),tasting:a.tasting})}else if(i==="star"&&this.rating)this.rating={...this.rating,stars:+s};else if(i==="save-rating"&&this.rating&&!this.busy){let a=n(this.rating.uid);if(!a)return;let r=this.renderRoot.querySelector("textarea"),d=a.drunk;a.drunk=!0,a.drank=a.drank||za(),a.rating=this.rating.stars?String(this.rating.stars):"",a.tasting=(r?r.value:this.rating.tasting).trim(),this.busy=!0,this.bump();try{await this.save(a),this.flash(d?"Saved.":"Cheers. "+a.name+" is in the drank list."),this.rating=null,this.open=null}catch{this.flash("Couldn't save. Check the hub is connected.")}finally{this.busy=!1}}else if(i==="back"){let a=n(s);a&&(a.drunk=!1,a.drank="",await this.save(a).catch(()=>this.flash("Couldn't save.")),this.open=null,this.flash(a.name+" is back in the cellar."))}else if(i==="remove")this.confirmRemove=!0;else if(i==="remove-no")this.confirmRemove=!1;else if(i==="remove-yes"){let a=n(s);await this.removeBottle(s).catch(()=>this.flash("Couldn't remove.")),this.open=null,this.confirmRemove=!1,a&&this.flash(a.name+" removed.")}this.bump()};this.onImgError=t=>{let e=t.target;this.broken.add(e.dataset.src||""),this.bump()}}setConfig(t){this.config={entity:"todo.wine_cellar",...t},this.isMock&&(this.items=La.slice())}set hass(t){this._hass=t,!this.isMock&&!this.unsub&&!this.subscribing&&this.subscribe(),this.fromUrl()}fromUrl(){if(location.search.indexOf("wine=")<0||!this.items.length)return;let t=(new URLSearchParams(location.search).get("wine")||"").toLowerCase(),e=new URL(location.href);e.searchParams.delete("wine"),history.replaceState(history.state,"",e.pathname+e.search+e.hash);let i=this.bottles().filter(s=>s.name.toLowerCase()===t).sort((s,n)=>Number(s.drunk)-Number(n.drunk))[0];i&&(this.tab=i.drunk?"drank":"have",this.open=i.uid,this.rating=null,this.confirmRemove=!1,this.bump())}get hass(){return this._hass}getCardSize(){return 12}static getStubConfig(){return{type:"custom:pik-cellar-card",entity:"todo.wine_cellar"}}get isMock(){return!!this.config.mock}bump(){this._v++}connectedCallback(){super.connectedCallback(),this._hass&&!this.isMock&&!this.unsub&&this.subscribe(),this._unBox=ii(()=>this.requestUpdate())}disconnectedCallback(){super.disconnectedCallback(),this.unsub&&(this.unsub(),this.unsub=void 0),this._unBox&&(this._unBox(),this._unBox=void 0)}async subscribe(){let t=this._hass?.connection;if(t){this.subscribing=!0;try{this.unsub=await t.subscribeMessage(e=>{this.items=e.items||[],this.bump(),this.fromUrl()},{type:"todo/item/subscribe",entity_id:this.config.entity})}catch{this.flash("Couldn't read the cellar list ("+this.config.entity+").")}finally{this.subscribing=!1}}}bottles(){return this.items.map(Ba)}flash(t){this.msg=t,clearTimeout(this.msgT),this.msgT=window.setTimeout(()=>{this.msg="",this.bump()},3500),this.bump()}async save(t){let e=Pa(t);if(this.isMock){let i=this.items.findIndex(s=>s.uid===t.uid);i>=0&&(this.items[i]={uid:t.uid,summary:t.name,status:t.drunk?"completed":"needs_action",description:e}),this.items=this.items.slice(),this.bump();return}await this.hass.callService("todo","update_item",{item:t.uid,rename:t.name,description:e,status:t.drunk?"completed":"needs_action"},{entity_id:this.config.entity})}async removeBottle(t){if(this.isMock){this.items=this.items.filter(e=>e.uid!==t),this.bump();return}await this.hass.callService("todo","remove_item",{item:t},{entity_id:this.config.entity})}pic(t,e=!1){let i=t.image&&!this.broken.has(t.image);return p`<div class=${e?"bigbt":"bt"}>${i?p`<img src=${t.image} data-src=${t.image} alt=${t.name} referrerpolicy="no-referrer" loading="lazy" style=${St(t.image)} @error=${this.onImgError}>`:p`<span class="bart">${pt({name:t.name,vintage:t.vintage,kind:/(ros[ée]|blush)/i.test(t.name+" "+t.grape)?"rose":/(chardonnay|riesling|sauvignon blanc|pinot gris|pinot grigio|albari|blanc|white|champagne|prosecco|cava|sparkling|viognier|chenin|gr[üu]ner|vermentino|moscato)/i.test(t.name+" "+t.grape)?"white":"red"},e?360:200)}</span>`}</div>`}stars(t){return p`<span class="stars" aria-label=${t+" stars"}>${[1,2,3,4,5].map(e=>p`<span class=${e<=t?"":"off"}>★</span>`)}</span>`}render(){this._v;let t=this.bottles(),e=t.filter(h=>!h.drunk),i=t.filter(h=>h.drunk),s=e.reduce((h,g)=>h+ct(g.value),0),n=new Map;e.forEach(h=>{let g=h.name.toLowerCase();n.set(g,[...n.get(g)||[],h])});let a=[...n.values()],r=h=>{let g=Oi(h.drink);return g?g.rank:9999};a.sort((h,g)=>this.sort==="drink"?r(h[0])-r(g[0])||h[0].name.localeCompare(g[0].name):this.sort==="value"?ct(g[0].value)-ct(h[0].value):this.sort==="added"?(g[0].added||"").localeCompare(h[0].added||""):h[0].name.localeCompare(g[0].name));let d=i.slice().sort((h,g)=>(g.drank||"").localeCompare(h.drank||"")),o=this.open?t.find(h=>h.uid===this.open):void 0;return p`<div class="wrap" @click=${this.onClick}>
      <header><div><h1 class="serif">${this.config.title||"Cellar"}</h1><div class="sub">Send Pik a photo of a bottle to add it.</div></div>
        <div class="tot"><div><b>${e.length}</b><span>bottles</span></div><div><b>${ai(s)}</b><span>worth</span></div></div></header>
      <nav>
        <button class=${"chip"+(this.tab==="have"?" on":"")} data-a="tab" data-v="have">In the cellar <b>${e.length}</b></button>
        <button class=${"chip"+(this.tab==="drank"?" on":"")} data-a="tab" data-v="drank">We drank <b>${i.length}</b></button>
        ${this.tab==="have"?p`<span class="sort">${["drink","value","added","name"].map(h=>p`<button class=${"chip"+(this.sort===h?" on":"")} data-a="sort" data-v=${h}>${h==="drink"?"Drink first":h==="value"?"Most valuable":h==="added"?"Newest":"A\u2013Z"}</button>`)}</span>`:m}
      </nav>
      <main>
        ${this.tab==="have"?a.length?p`<div class="grid">${a.map(h=>{let g=h[0];return p`<button class="tile" data-a="open" data-v=${g.uid}>
            ${this.pic(g)}${h.length>1?p`<span class="cnt">×${h.length}</span>`:m}
            <span class="tn">${g.name}</span><span class="ts">${[g.region,g.grape].filter(Boolean).join(" \xB7 ")}</span>${(u=>u?p`<span class=${"dw "+u.cls}>${u.word}</span>`:m)(Oi(g.drink))}
            ${g.value?p`<span class="val">${ai(ct(g.value))}${h.length>1?" each":""}</span>`:m}</button>`})}</div>`:p`<div class="how"><b>The cellar is empty.</b><span class="muted">Take a photo of a bottle (the front label) and send it to Pik with "add to the cellar". Pik finds the wine, a clean picture of the bottle and what it's worth, and it shows up here.</span></div>`:d.length?p`<div class="grid">${d.map(h=>p`<button class="tile" data-a="open" data-v=${h.uid}>${this.pic(h)}
            <span class="tn">${h.name}</span>${this.stars(ct(h.rating))}<span class="ts">${h.drank?"Drank "+ni(h.drank):""}</span></button>`)}</div>`:p`<p class="empty">Nothing yet. When you open a bottle, tap it here and choose "We drank it".</p>`}
      </main>
      ${o&&!this.rating?this.detail(o,t):m}
      ${this.rating?this.rateHtml():m}
      ${this.msg?p`<div class="toast">${this.msg}</div>`:m}
    </div>`}detail(t,e){let i=(r,d)=>d?p`<div class="row"><span>${r}</span><b>${d}</b></div>`:m,s=e.filter(r=>!r.drunk&&r.name.toLowerCase()===t.name.toLowerCase()).length,[n,a]=(t.valued||"").split(/\s*·\s*/);return p`<div class="scrim" data-a="close"></div><div class="sheet" role="dialog" aria-label=${t.name}>
      <button class="x" data-a="close" aria-label="Close">×</button>
      ${this.pic(t,!0)}
      <div class="body">
        <h2 class="serif">${t.name}</h2>
        ${t.drunk?p`${this.stars(ct(t.rating))}<p class="muted">Drank ${ni(t.drank)}.${t.tasting?" "+t.tasting:""}</p>`:m}
        ${i("Producer",t.producer)}${i("Vintage",t.vintage)}${i("Region",t.region)}${i("Grape",t.grape)}
        ${((r,d)=>r?p`<div class="row"><span>Drink</span><b>${(r.from?r.from+"\u2013":"by ")+r.to}${d&&!t.drunk?p` <span class=${"dw "+d.cls}>${d.word.replace(/ · best by \d+$/,"")}</span>`:m}${r.src?p`<br><span class="src">${r.src}</span>`:m}</b></div>`:m)(dn(t.drink),Oi(t.drink))}
        ${t.value?p`<div class="row"><span>Worth</span><b>${ai(ct(t.value))}${s>1?" each \xB7 "+ai(ct(t.value)*s)+" for "+s:""}<br><span class="src">${[a,n?"checked "+ni(n):""].filter(Boolean).join(", ")}</span></b></div>`:m}
        ${!t.drunk&&s>1?i("Bottles",String(s)):m}
        ${i("Added",ni(t.added))}${i("Notes",t.notes)}
        <div class="acts">
          ${t.drunk?p`<button class="btn ink" data-a="rerate" data-v=${t.uid}>Change stars</button><button class="btn" data-a="back" data-v=${t.uid}>We still have it</button>`:p`<button class="btn ink" data-a="drank" data-v=${t.uid}>We drank it</button>`}
          ${this.confirmRemove?p`<span class="cf">Remove it (added by mistake)? <button class="btn sm ink" data-a="remove-yes" data-v=${t.uid}>Yes</button> <button class="btn sm" data-a="remove-no">No</button></span>`:p`<button class="btn" data-a="remove">Remove</button>`}
        </div>
      </div></div>`}rateHtml(){let t=this.rating,e=this.bottles().find(i=>i.uid===t.uid);return p`<div class="scrim" data-a="close"></div><div class="sheet" role="dialog" aria-label="Rate it">
      <button class="x" data-a="close" aria-label="Close">×</button>
      <div class="body">
        <h2 class="serif">How was it?</h2>
        <p class="muted">${e?e.name:""}</p>
        <div class="rate">${[1,2,3,4,5].map(i=>p`<button class=${i<=t.stars?"on":""} data-a="star" data-v=${i} aria-label=${i+" stars"}>★</button>`)}</div>
        <span class="eb">Anything to remember? (optional)</span>
        <textarea class="note" .value=${t.tasting} placeholder="e.g. Great with the short ribs. Buy again."></textarea>
        <div class="acts"><button class="btn ink" data-a="save-rating" ?disabled=${this.busy}>${this.busy?"Saving\u2026":"Save"}</button><button class="btn" data-a="close">Cancel</button></div>
      </div></div>`}};ke.styles=an,ke.properties={_v:{state:!0}};customElements.get("pik-cellar-card")||(customElements.define("pik-cellar-card",ke),window.customCards=window.customCards||[],window.customCards.push({type:"pik-cellar-card",name:"Pik cellar",description:"Our wines: bottles, value, and stars for the ones we drank."}));var pn="/dashboard-house/house";function Ra(){try{return sessionStorage.getItem("pik-home-path")||pn}catch{return pn}}function $e(){let c=location.pathname;if(c.startsWith("/dashboard-house"))try{sessionStorage.setItem("pik-home-path",c)}catch{}let l=/^\/dashboard-/.test(c)&&!c.startsWith("/dashboard-house"),t=document.getElementById("pik-home-btn");if(!l){t&&t.remove();return}t||(t=document.createElement("button"),t.id="pik-home-btn",t.type="button",t.setAttribute("aria-label","Back to the home screen"),t.innerHTML='Home <span aria-hidden="true" style="font-size:22px;line-height:1;margin-top:-2px">\xD7</span>',t.addEventListener("click",()=>{history.pushState(null,"",Ra()),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}),document.body.appendChild(t));let e=window.innerWidth>=900;t.style.cssText=["position:fixed","z-index:9999","display:flex","align-items:center","gap:8px",e?"top:8px":"bottom:18px",e?"right:112px":"right:18px","height:44px","padding:0 16px 0 20px","border-radius:999px","border:0","cursor:pointer","background:#2A221B","color:#FFF4E7","font:600 16px/1 'DM Sans',system-ui,sans-serif","box-shadow:0 2px 10px rgba(42,34,27,.25)"].join(";")}window.__pikHomeBtn||(window.__pikHomeBtn=!0,window.addEventListener("location-changed",()=>setTimeout($e,50)),window.addEventListener("popstate",()=>setTimeout($e,50)),window.addEventListener("resize",$e),setInterval($e,1500),$e());var ri=class{constructor(l,t,e){this.changed=l;this.connected=t;this.exists=e;this.m=new Map;this.gen=0}get(l){return this.m.get(l)}busy(l){let t=this.m.get(l);return!!t&&(t.st==="pending"||t.st==="slow")}clear(l){this.m.delete(l)&&this.changed()}any(l){for(let[t,e]of this.m)if(t.startsWith(l))return e}run(l,t){let e=this.m.get(l);if(e&&(e.st==="pending"||e.st==="slow")&&!t.replace)return;let i=Date.now(),s=t.retry?()=>this.run(l,t):void 0;if(!this.connected()){this.set(l,t,"unavailable","Not connected to the house right now. Nothing was sent.",s);return}let n=(t.needs||[]).find(d=>this.exists(d)!=="ok");if(n){this.set(l,t,"unavailable",(t.device?Ha(t.device):"That device")+(this.exists(n)==="missing"?" isn't set up on the hub.":" is unavailable right now. Nothing was sent."),void 0);return}let a=++this.gen,r={key:l,st:"pending",msg:t.doing+"\u2026",at:i,o:t,deadline:i+(t.timeout||15e3),slowAt:i+(t.slowAfter||4e3),gen:a,retry:s};this.m.set(l,r),this.changed(),t.call().then(()=>{this.m.get(l)===r&&(!t.confirm||t.confirm())&&this.done(r)},d=>{if(this.m.get(l)!==r)return;let o=Na(d);this.set(l,t,"fail",(t.fail||"That didn't go through")+(o?": "+o:"")+"."+(t.now&&t.now()?" "+t.now()+".":""),s)})}check(){let l=Date.now(),t=!1;for(let[e,i]of this.m)if(i.st==="pending"||i.st==="slow"){if(i.o.confirm&&i.o.confirm()){this.done(i);continue}if(l>i.deadline){this.set(e,i.o,"timeout","No confirmation from "+(i.o.device||"the house")+"."+(i.o.now&&i.o.now()?" "+i.o.now()+".":""),i.retry);continue}i.st==="pending"&&l>i.slowAt&&(i.st="slow",i.msg="Sent. Waiting for "+(i.o.device||"the house")+" to confirm\u2026",t=!0)}else i.st==="timeout"&&i.o.confirm&&i.o.confirm()?(this.m.set(e,Object.assign(i,{st:"ok",msg:i.o.ok+" (confirmed late)",at:l,retry:void 0})),t=!0):i.st==="ok"&&l-i.at>4e3?(this.m.delete(e),t=!0):(i.st==="fail"||i.st==="timeout"||i.st==="unavailable")&&l-i.at>45e3&&(this.m.delete(e),t=!0);t&&this.changed()}done(l){this.m.set(l.key,Object.assign(l,{st:"ok",msg:l.o.ok,at:Date.now(),retry:void 0})),this.changed()}set(l,t,e,i,s){this.m.set(l,{key:l,st:e,msg:i,at:Date.now(),o:t,deadline:0,slowAt:0,gen:++this.gen,retry:s}),this.changed()}};function Ha(c){return c&&c[0].toUpperCase()+c.slice(1)}function Na(c){let l=String(c?.message||c?.code||"").trim();return l?/timeout|timed out/i.test(l)?"Home Assistant took too long":/not.?found|unknown service|service_not_found/i.test(l)?"that action isn't set up on the hub":/unavailable|not available/i.test(l)?"it's unavailable":/unauthori[sz]ed|permission/i.test(l)?"this screen isn't allowed to do that":/connection|socket|lost/i.test(l)?"the connection to the house dropped":l.length>80?l.slice(0,77)+"\u2026":l:""}var cn=V`
:host{display:block;--cream:#F3EADD;--card:#FCF8F0;--ink:#3C3025;--mute:#685A4D;--attn:#B85E32;--r-card:24px;--r-inner:14px;--ok:#66845C;--warn:#C18B48;--urgent:#B54B35;--offline:#938B80;--mute2:#5E5145;--line:#E6DACB;--line2:#EFE5D8;--clay:#9A5530;--sun:#F0B25E;--green:#5E8A5A;--blue:#3F6E9A;--serif:'Instrument Serif',Georgia,serif;--sans:'Instrument Sans',system-ui,sans-serif;font-family:var(--sans);color:var(--ink)}
*{box-sizing:border-box}
button{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
.root{width:var(--pw,1280px);height:var(--ph,800px);position:relative;overflow:hidden;background:var(--cream)}
.eb{font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:var(--mute);font-weight:600}
.eb .ico{flex:none;width:1.2em;height:1.2em;margin:-2px .45em 0 0;vertical-align:middle;opacity:.9}
button:focus-visible,[role=button]:focus-visible,a:focus-visible{outline:2px solid var(--clay);outline-offset:3px}
.num,.enum,.big,.tdays b,.twxd b{font-variant-numeric:tabular-nums}
@media (prefers-reduced-motion: reduce){*{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}
.serif{font-family:var(--serif);font-weight:400}

/* ---------- Home ---------- */
.home{position:absolute;inset:0;padding:22px 24px;display:grid;grid-template-columns:312px minmax(0,1fr);gap:18px}
.uschips{display:flex;gap:8px;flex-wrap:wrap}
.uchip{display:inline-flex;align-items:center;gap:7px;border:1px solid var(--line);background:var(--card);border-radius:999px;padding:4px 12px 4px 4px;min-height:40px;font-size:13.5px;color:var(--ink)}
.av.xs{width:26px;height:26px;font-size:12px}.av.xs .dot{width:10px;height:10px;right:-2px;bottom:-2px}
.halo{align-self:center;width:172px;height:172px;border-radius:50%;background:#F7EEDF;border:1px solid var(--line);display:flex;align-items:center;justify-content:center;flex:none;margin:2px 0}
.halo .pikbtn{margin:0}.halo .pikbtn svg{width:152px;height:152px}
.panel.now{flex:1;min-height:0;padding:14px 16px}.panel.now .rows{flex:1}
.phonewrap .panel.now{flex:none}
.ph-halo{width:88px;height:88px;margin:0}.ph-halo .pikbtn svg{width:76px;height:76px}
.ph-card .tile.itile.compact{height:100%}
.nrow{display:flex;align-items:flex-start;gap:10px;padding:8px 0;border-top:1px solid var(--line2);width:100%;background:none;border-left:0;border-right:0;border-bottom:0;text-align:left;color:inherit}
.nrow .t{width:58px;flex:none;font-size:13px;font-weight:600;padding-top:2px;line-height:1.2}
.nrow .t small{display:block;font-size:10.5px;font-weight:500;color:var(--mute);letter-spacing:.5px;text-transform:uppercase}
.nrow .c{width:10px;height:10px;border-radius:50%;flex:none;margin:5px 8px 0}
.nrow .av.xs{margin-top:-1px}
.nrow .w{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px;background:none;border:0;padding:0;text-align:left;color:inherit}
.nrow .w b{font-weight:400;font-size:15px;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.nrow .w small{font-size:12px;color:var(--mute);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.nrow.past{opacity:.45}.nrow.urgent .w b{color:#A2412B;font-weight:600}
.nrow .nmain{display:flex;align-items:flex-start;gap:10px;flex:1;min-width:0;background:none;border:0;padding:0;text-align:left;color:inherit}
.nck{width:26px;height:26px;border-radius:50%;border:2px solid #C9BBA8;background:transparent;flex:none;position:relative;padding:0;margin-top:-2px}
.nck.on{background:#5E8A5A;border-color:#5E8A5A}.nck.on::after{content:"";position:absolute;left:7px;top:3px;width:6px;height:11px;border:solid #fff;border-width:0 2.5px 2.5px 0;transform:rotate(45deg)}
.nrow.ticked{padding:6px 0}.nrow.ticked .w b{text-decoration:line-through;text-decoration-color:rgba(60,50,40,.45);color:var(--mute);-webkit-line-clamp:1}.nrow.ticked .t,.nrow.ticked .c{opacity:.4}.nrow.ticked .w small{display:none}
.nrow .fx{width:32px;height:32px;border-radius:50%;border:0;background:transparent;color:var(--mute);font-size:18px;flex:none;margin-top:-4px}
.tgrid{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,1fr);gap:14px;min-height:0}
.tgrid.nostack{grid-template-columns:minmax(0,1fr)}
.tmain{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-template-rows:repeat(6,minmax(0,1fr));gap:14px;min-height:0}
.tstack{display:flex;flex-direction:column;gap:14px;min-height:0}
.slot{position:relative;display:flex;min-height:0;min-width:0;border-radius:24px}
.slot>.tile{flex:1;min-height:0}
.tstack .slot{flex:1}.tstack .slot.sC{flex:none}
.tstack .slot.sS:has(.wtile){flex:.85}.tstack .slot.sS:has(.lightsT){flex:.95}.tstack .slot.sS:has(.mtile){flex:1.45}
.tstack .slot.sS{overflow:hidden;border-radius:24px}
.slot>.zw{zoom:.8;width:100%;height:100%;flex:none;display:flex}.zw>.tile{flex:1;min-height:0;min-width:0}
.slot.lift{z-index:16;transform:scale(1.02);box-shadow:0 0 0 4px #F6D49A,0 24px 60px rgba(0,0,0,.35);transition:transform .3s}
.liftbadge{position:absolute;top:10px;right:12px;z-index:2;background:#2B1A12;color:#F6D49A;font-size:11px;letter-spacing:1.1px;text-transform:uppercase;font-weight:600;padding:4px 9px;border-radius:99px;pointer-events:none}
.tile.itile.compact{justify-content:center;gap:6px;padding:10px 12px}
.itile .crow{display:flex;align-items:center;justify-content:space-between;width:100%}
.cnum{border:0;background:none;color:#fff;font-family:var(--serif);font-size:40px;line-height:1;padding:0}
@keyframes sring{0%{transform:scale(1);opacity:.6}100%{transform:scale(1.28);opacity:0}}
@keyframes wv{0%,100%{transform:scaleY(.4)}50%{transform:scaleY(1)}}
.stscrim{position:absolute;inset:0;z-index:15;background:rgba(28,20,14,.6);animation:fade .25s}
.stage{--sw:min(600px,calc((100% - 400px) * .58));--half:calc(((100% - 392px) * .8 - 14px) / 2);--stw:calc((100% - 392px) * .2);position:absolute;z-index:17;top:50%;transform:translateY(-50%);width:var(--sw);background:var(--card);border-radius:34px;padding:30px 34px 28px;box-sizing:border-box;display:flex;flex-direction:column;gap:16px;box-shadow:0 40px 90px rgba(0,0,0,.4);animation:fade .25s}
.stage.right{right:24px}.stage.left{right:calc(24px + var(--stw) + 14px + var(--half) + 22px)}.stage.leftmost{right:calc(24px + var(--stw) + 22px)}.stage.mid{left:calc(354px + (100% - 378px - var(--sw)) / 2)}
.sthead{display:flex;align-items:center;gap:20px}
.sthalo{position:relative;width:124px;height:124px;flex:none;border-radius:50%;background:#F7EEDF;border:2px solid #F0B25E;display:flex;align-items:center;justify-content:center}
.sthalo .pik{width:108px;height:108px;display:block}.sthalo .pik svg{width:100%!important;height:100%!important}
.sring{position:absolute;inset:-6px;border-radius:50%;border:3px solid #F0B25E;animation:sring 1.6s ease-out infinite;pointer-events:none}.sring.r2{animation-delay:.8s}
.stwho{display:flex;align-items:center;gap:10px}.stwho .eb{color:var(--clay);font-size:13px}
.wave{display:flex;gap:3px;align-items:center;height:16px}.wave i{width:4px;height:16px;border-radius:2px;background:#C9774A;animation:wv .9s ease-in-out infinite}
.wave i:nth-child(2){animation-delay:.15s}.wave i:nth-child(3){animation-delay:.3s}.wave i:nth-child(4){animation-delay:.45s}.wave i:nth-child(5){animation-delay:.6s}
.stq{font-size:15px;color:var(--mute);line-height:1.4;margin-top:6px}
.stline{font-family:var(--serif);font-size:38px;line-height:1.16}.stline.s2{font-size:33px}.stline.s3{font-size:29px}.stline.dim{color:var(--mute)}
.stprog{display:flex;gap:6px}.stprog i{flex:1;height:5px;border-radius:3px;background:var(--line2)}.stprog i.on{background:#C9774A}
@media (prefers-reduced-motion: reduce){.sring,.wave i{animation:none!important}}
.left{display:flex;flex-direction:column;gap:10px;min-height:0}
.clock{display:flex;align-items:baseline;gap:10px}
.clock b{font-family:var(--serif);font-weight:400;font-size:58px;line-height:.9}
.clock span{font-size:14px;color:var(--mute)}
.wxl{font-size:14px;color:var(--mute2)}
.pikbtn{background:none;border:0;padding:0;align-self:center;margin:2px 0;border-radius:50%}
.pikbtn svg{width:184px;height:184px}
.mini{display:block}.mini svg{width:100%!important;height:100%!important}
.bubble{background:var(--card);border:1px solid var(--line);border-radius:24px;padding:15px 18px;display:flex;flex-direction:column;gap:6px;min-height:0;overflow:hidden}
.wknote{display:flex;align-items:baseline;gap:10px;width:100%;margin-top:6px;padding:10px 0 0;border:0;border-top:1px solid var(--line);background:none;text-align:left;font:inherit;color:var(--ink);cursor:pointer}
.wknote span{flex:none;font-size:11px;letter-spacing:1.3px;text-transform:uppercase;font-weight:700;color:var(--clay)}
.wknote b{flex:1;min-width:0;font-size:14px;font-weight:500;line-height:1.35;color:var(--mute2);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.wknote i{flex:none;font-style:normal;font-size:18px;color:var(--clay)}
.bubble .who{font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:var(--clay);font-weight:600;display:flex;justify-content:space-between;align-items:center}
.bubble .line{font-family:var(--serif);font-size:23px;line-height:1.16}
.bubble .line.s2{font-size:20px}.bubble .line.s3{font-size:18px}
.bubble .q{font-size:14px;color:var(--mute2);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.cdots{display:flex;gap:4px}.cdots i{width:6px;height:6px;border-radius:50%;background:#D6C8B6}.cdots i.on{background:var(--clay)}
.leftfoot{margin-top:auto;display:flex;gap:8px;align-items:center;justify-content:center;font-size:13px;color:var(--mute)}
.chip{border:1px solid var(--line);background:transparent;border-radius:999px;padding:0 14px;min-height:40px;font-size:13px;color:var(--mute2);display:inline-flex;align-items:center;gap:6px}
.chip.on{background:var(--ink);color:var(--card);border-color:var(--ink)}
.main{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);grid-template-rows:auto minmax(0,1fr);gap:16px;min-height:0}
.us{grid-column:span 2;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.person{background:var(--card);border:1px solid var(--line);border-radius:22px;padding:13px 18px;display:flex;align-items:center;gap:14px;min-width:0;text-align:left}
.av{width:46px;height:46px;border-radius:50%;color:#FCF8F1;display:flex;align-items:center;justify-content:center;font-weight:600;flex:none;position:relative}
.av.sm{width:28px;height:28px;font-size:13px}
.av .dot{position:absolute;right:-1px;bottom:-1px;width:13px;height:13px;border-radius:50%;border:2px solid var(--card)}
.person b{font-size:16px;font-weight:600;display:block}
.person span{font-size:14px;color:var(--mute2);display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.panel{background:var(--card);border:1px solid var(--line);border-radius:26px;padding:16px 20px;display:flex;flex-direction:column;min-height:0;overflow:hidden}
.phead{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:4px;gap:8px}
.legend{font-size:13px;color:var(--mute);white-space:nowrap}
.legend i{display:inline-block;width:8px;height:8px;border-radius:50%;margin:0 4px 0 10px}
.rows{overflow:hidden;min-height:0}
.row{display:flex;align-items:center;gap:14px;padding:9px 0;border-top:1px solid var(--line2);width:100%;background:none;border-left:0;border-right:0;border-bottom:0;text-align:left}
.row .t{width:74px;flex:none;font-size:15px;font-weight:600}
.row .t small{display:block;font-size:11px;font-weight:500;color:var(--mute);letter-spacing:.5px;text-transform:uppercase}
.row .c{width:10px;height:10px;border-radius:50%;flex:none}
.row .w{flex:1;min-width:0;font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.row .n{font-size:13px;color:var(--mute);text-align:right;max-width:40%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.row.past{opacity:.45}
.empty{font-size:15px;color:var(--mute);padding:14px 0;line-height:1.5}
.fitem{display:flex;gap:12px;padding:10px 0;border-top:1px solid var(--line2);align-items:flex-start}
.fitem .fb{flex:1;min-width:0;background:none;border:0;padding:0;text-align:left}
.fitem .ft{font-size:15px;line-height:1.35;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.fitem .fs{font-size:12px;color:var(--mute);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fitem .fx{width:34px;height:34px;border-radius:50%;border:0;background:transparent;color:var(--mute);font-size:18px;flex:none}
.fitem.urgent .ft{color:#A2412B;font-weight:600}
.house{background:#E9DFD0;color:var(--mute2)}
.tiles{grid-column:1 / -1;display:grid;gap:12px;min-height:0}
.tile{border-radius:24px;padding:15px 17px;display:flex;flex-direction:column;gap:6px;min-width:0;overflow:hidden;text-align:left;border:1px solid var(--line);background:var(--card)}
.tile .big{font-family:var(--serif);font-size:28px;line-height:1.02}
.tile .sub{font-size:13px;color:var(--mute2);line-height:1.38}
.tile.dark{background:#1F2A2E;color:#F3EDE3;border-color:#1F2A2E}.tile.dark .eb{color:#9FB4BC}.tile.dark .sub{color:#C9D3D6}
.tile.wine{background:#2B1B1E;color:#F5ECE4;border-color:#2B1B1E}.tile.wine .eb{color:#E2A6A0}.tile.wine .sub{color:#D8C6C1}
.tile.smoke{background:#2E2520;color:#F5ECE4;border-color:#2E2520}.tile.smoke .eb{color:#E9C08C}.tile.smoke .sub{color:#D9CBBE}
.tile.tmr{background:var(--ink);color:#F5ECE4;border-color:var(--ink)}.tile.tmr .eb{color:#E9C08C}
.pots{display:flex;gap:5px;align-items:flex-end}
.pot{width:18px;display:flex;flex-direction:column;align-items:center;gap:3px}
.pot i{display:block;width:15px;height:24px;border-radius:8px 8px 3px 3px;background:var(--green)}
.pot u{display:block;width:17px;height:8px;border-radius:2px 2px 5px 5px;background:#C98F65}
.pot s{display:block;width:6px;height:6px;border-radius:50%;background:#6FA3C7}
.pot.dry i{background:#7D8F5A}.pot.dry s{background:#E39B4B}
.shelf{display:flex;gap:2px;align-items:flex-end;height:40px;border-bottom:2px solid #6B4A3A}
.shelf i{display:block;width:6px;height:36px;border-radius:3px 3px 1px 1px}
.mbtns{display:flex;gap:6px;margin-top:auto}
.rb{width:44px;height:44px;border-radius:50%;border:1px solid #D6C8B6;background:transparent;display:flex;align-items:center;justify-content:center}
.rb.ink{background:var(--ink);color:#FCF8F1;border-color:var(--ink)}
.trow{display:flex;justify-content:space-between;align-items:baseline;font-size:14px}
.trow b{font-family:var(--serif);font-weight:400;font-size:24px}
.trow.rang b{color:#FFB58A}
@keyframes flow{to{stroke-dashoffset:-24}}
.flow{stroke-dasharray:3 9;animation:flow .9s linear infinite}
.flow.off{animation:none;opacity:.18}

/* ---------- Ambient stories ---------- */
.amb{position:absolute;inset:0;display:flex;flex-direction:column;animation:fade .7s ease}
@keyframes fade{from{opacity:0}to{opacity:1}}
.story{flex:1;min-height:0;padding:46px 60px 0;display:flex;flex-direction:column;gap:22px}
.sfoot{display:flex;align-items:center;justify-content:space-between;padding:14px 60px 26px;font-size:13px}
.sdots{display:flex;gap:6px;align-items:center}.sdots i{width:6px;height:6px;border-radius:3px;background:currentColor;opacity:.3;transition:width .4s,opacity .4s}.sdots i.on{width:22px;opacity:.9}
.skip{border:0;background:transparent;font-size:13px;min-height:40px;padding:0 6px;opacity:.75}
.shead{display:flex;align-items:center;gap:26px}
.shead svg{width:140px;height:140px;flex:none}
.kicker{font-size:13px;letter-spacing:1.8px;text-transform:uppercase;font-weight:600}
.h1{font-family:var(--serif);font-weight:400;font-size:56px;line-height:1.02;margin:8px 0 0}
.glass{background:rgba(252,248,241,.75);border:1px solid var(--line);border-radius:28px;padding:22px 28px}
.lanes{display:flex;flex-direction:column;gap:14px}
.allday{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:16px;padding-top:14px;border-top:1px solid var(--line)}
.allday span{font-size:12px;letter-spacing:1.2px;text-transform:uppercase;font-weight:700;color:var(--mute);margin-right:4px}
.allday b{display:inline-flex;align-items:center;gap:7px;font-size:15px;font-weight:600;background:#fff;border:1px solid var(--line);border-radius:99px;padding:5px 13px 5px 10px}
.allday b::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--c)}
.lane{display:grid;grid-template-columns:96px minmax(0,1fr);align-items:center}
.lane b{font-weight:600}
.track{position:relative;height:50px;border-radius:12px}
.ev{position:absolute;top:0;bottom:0;border-radius:10px;color:#FCF8F1;font-size:13px;padding:0 10px;display:flex;align-items:center;white-space:nowrap;overflow:hidden;min-width:10px}
.nowline{position:absolute;top:-6px;bottom:-6px;width:2px;background:var(--clay);border-radius:1px}
.hours{display:grid;grid-template-columns:96px minmax(0,1fr);font-size:13px;color:var(--mute);margin-bottom:8px}
.hours i{display:block}.hours div{position:relative;height:16px}.hours span{position:absolute;transform:translateX(-50%)}
.cards4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
.sc{border-radius:24px;padding:18px 22px;background:rgba(252,248,241,.75);border:1px solid var(--line)}
.sc .big{font-family:var(--serif);font-size:36px;line-height:1.02;margin-top:6px}
.sc .sub{font-size:15px;color:var(--mute2);margin-top:6px;line-height:1.4}
.dark-s{color:#F3EDE3}
.dark-s .glass,.dark-s .sc{background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.1)}
.dark-s .sc .sub{color:#C7CEE3}
.bigplants{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:14px;align-items:end}
.bp{display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center}
.bp .bar{width:22px;height:300px;border-radius:9px;background:rgba(94,138,90,.14);position:relative;overflow:hidden}
.bp .bar i{position:absolute;left:0;right:0;bottom:0;background:var(--green);border-radius:9px}
.bp .bar u{position:absolute;left:-4px;right:-4px;height:2px;background:#E39B4B}
.bp.dry .bar i{background:#E39B4B}
.bp b{font-size:15px}.bp span{font-size:13px;color:var(--mute)}
.bigshelf{display:flex;gap:8px;align-items:flex-end;justify-content:center;border-bottom:4px solid #6B4A3A;padding:0 20px}
.bigshelf svg{width:34px;height:118px}

/* ---------- Moments ---------- */
.mom{position:absolute;inset:0;display:flex;flex-direction:column;animation:fade .45s ease;z-index:5}
.mom.navy{background:#17213A;color:#F3EDE3}
.mom.paper{background:#F4E9DA}
.mom.storm{background:#20262E;color:#EEF0F2}
.mom.ring{background:radial-gradient(ellipse at 30% 20%,#26305A 0%,#1B2240 45%,#121730 100%);color:#E9E6F2}
.mpad{flex:1;min-height:0;padding:72px 56px 30px;display:flex;flex-direction:column;gap:20px}
.mbar{display:flex;align-items:center;gap:14px}
.mbar .grow{flex:1;font-size:16px;opacity:.85}
.pill{font:600 17px var(--sans);border:0;border-radius:999px;padding:0 28px;min-height:56px}
.pill.sun{background:var(--sun);color:#17213A}
.pill.ink{background:var(--ink);color:#FCF8F1}
.pill.ghost{background:transparent;border:1px solid currentColor;opacity:.85;font-weight:500}
.cnt{width:220px;height:220px;flex:none;position:relative;display:flex;align-items:center;justify-content:center}
.cnt svg{position:absolute;inset:0}
.cnt b{font-family:var(--serif);font-weight:400;font-size:84px;line-height:.9;display:block;text-align:center}
.cnt span{font-size:15px;opacity:.8;display:block;text-align:center}
.g3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.mcard{border-radius:26px;padding:20px 24px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1)}
.mcard .big{font-family:var(--serif);font-size:36px;line-height:1.05;margin-top:8px}
.mcard .sub{font-size:16px;opacity:.8;margin-top:6px;line-height:1.5}
.paper .mcard{background:var(--card);border-color:var(--line)}
.camwrap{position:relative;border-radius:22px;overflow:hidden;background:#20263A;flex:1;min-height:0}
.camwrap img{width:100%;height:100%;object-fit:cover;display:block}
.camtag{position:absolute;left:16px;top:14px;font-size:13px;display:flex;gap:8px;align-items:center;background:rgba(0,0,0,.35);padding:4px 10px;border-radius:999px}
.camtag i{width:8px;height:8px;border-radius:50%;background:#E0645A}

/* ---------- Sheets (Energy, Pik's notes) ---------- */
.scrim{position:absolute;inset:0;background:rgba(42,34,27,.35);z-index:8;animation:fade .3s}
.sheet{position:absolute;left:40px;right:40px;bottom:0;top:70px;background:var(--card);border-radius:30px 30px 0 0;z-index:9;padding:26px 34px;display:flex;flex-direction:column;gap:16px;animation:up .35s ease;overflow:hidden}
@keyframes up{from{transform:translateY(100%)}to{transform:none}}
.sheet.darkx{background:#1F2A2E;color:#F3EDE3}
.shtop{display:flex;align-items:center;gap:14px}
.shtop h2{font-family:var(--serif);font-weight:400;font-size:40px;margin:0;flex:1}
.done{min-height:48px;padding:0 22px;border-radius:999px;border:1px solid currentColor;background:transparent;opacity:.85}
.rule{display:flex;align-items:center;gap:12px;padding:12px 0;border-top:1px solid var(--line2)}
.rule .rw{flex:1;font-size:17px}
.rule small{display:block;font-size:13px;color:var(--mute)}
.bars{display:flex;flex-direction:column;gap:8px}
.lbar{display:grid;grid-template-columns:110px minmax(0,1fr) 54px;gap:10px;align-items:center;font-size:14px}
.lbar .tk{height:10px;border-radius:5px;background:var(--line2);position:relative}
.lbar .tk i{position:absolute;top:0;bottom:0;border-radius:5px}
.vbub{position:absolute;left:50%;bottom:112px;transform:translateX(-50%);width:720px;max-width:calc(100% - 80px);background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:26px;padding:16px 22px;z-index:7;box-shadow:0 30px 60px -20px rgba(0,0,0,.35);display:flex;flex-direction:column;gap:6px;animation:fade .3s}
.vbub.inline{position:static;transform:none;width:auto;max-width:none;box-shadow:none;animation:none}.vbub.inline .line{font-size:22px}
.vbub .who{font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:var(--clay);font-weight:600;display:flex;justify-content:space-between}
.vbub .q{font-size:14px;color:var(--mute2)}
.vbub .line{font-family:var(--serif);font-size:26px;line-height:1.15}
.mexit{position:absolute;top:18px;right:22px;z-index:8;min-height:44px;padding:0 18px;border-radius:999px;border:1px solid rgba(42,34,27,.25);background:rgba(252,248,241,.85);color:var(--ink);font-size:15px;font-weight:600;display:flex;align-items:center;gap:8px}
.mexit span{font-size:20px;line-height:1}
.mexit.light{background:rgba(255,255,255,.12);color:#fff;border-color:rgba(255,255,255,.35)}
.toast{position:absolute;left:50%;top:22px;transform:translateX(-50%);background:var(--ink);color:#FCF8F1;padding:12px 22px;border-radius:999px;font-size:15px;z-index:20;animation:fade .3s}

/* ---------- Illustrated pieces ---------- */
.tile.scene,.tile.photo,.tile.wall{position:relative;padding:0;border:0}
.tile.scene{background:#0F1720}
.tile.scene svg{position:absolute;inset:0}
.sov{position:absolute;left:0;right:0;top:0;padding:14px 16px 26px;background:linear-gradient(180deg,rgba(10,14,22,.62),rgba(10,14,22,0));color:#fff}
.sov .eb{color:rgba(255,255,255,.8)}
.sov .big{font-family:var(--serif);font-size:26px;line-height:1.02;color:#fff}
.sov .sub{font-size:12.5px;color:rgba(255,255,255,.86);margin-top:2px}
.sov.low{top:auto;bottom:0;padding:26px 16px 13px;background:linear-gradient(0deg,rgba(18,26,16,.78),rgba(18,26,16,0))}
.tile.photo{background:#3F5A38}
.tile.photo .hero{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;animation:kb 24s ease-in-out infinite alternate}
@keyframes kb{from{transform:scale(1.02)}to{transform:scale(1.12) translate(-2%,-2%)}}
.pshade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.25),rgba(0,0,0,0) 40%)}
.prow{position:absolute;left:10px;right:10px;top:10px;display:flex;gap:3px;justify-content:space-between}
.pring{position:relative;flex:none;border-radius:50%}
.pring img,.pring .noimg{position:absolute;border-radius:50%;object-fit:cover;background:#5E8A5A;display:block}
.pring svg{position:absolute;inset:0}
.pring.dry{animation:thirst 2.2s ease-in-out infinite}
@keyframes thirst{0%,100%{opacity:1}50%{opacity:.62}}
.pring .drop{position:absolute;right:-2px;top:-2px;width:22px;height:22px;border-radius:50%;background:#E3893B;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,.25)}
.prow .pring .drop{width:14px;height:14px;right:-3px;top:-3px}.prow .pring .drop svg{width:9px;height:9px}
.rlab{position:absolute;left:50%;top:100%;transform:translateX(-50%);margin-top:8px;width:112px;text-align:center;font-size:12px;line-height:1.25;color:var(--mute)}
.rlab b{display:block;font-size:13px;color:var(--ink)}
.ringgrid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:8px;justify-items:center;padding-bottom:44px}
.thumbs{display:flex;gap:10px;overflow:hidden}
.thumb{width:78px;flex:none;text-align:center;font-size:11px;color:var(--mute2)}
.thumb img{width:78px;height:78px;border-radius:16px;object-fit:cover;display:block;margin-bottom:4px}
.mosaic{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:14px}
.thumb.big{width:auto;font-size:13px}.thumb.big img{width:100%;height:auto;aspect-ratio:1;border-radius:20px}
.thumb span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile.wall{background:linear-gradient(180deg,#3B2418,#24150F);color:#F5ECE4;padding:10px 10px 12px;display:flex;flex-direction:column;gap:8px}
.minirack{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;flex:1;min-height:0}
.minirack .niche{height:auto!important;min-height:0;flex:1}
.tile.etile.mini{padding:12px 14px 0;gap:6px;background:radial-gradient(130% 90% at 85% -10%,#2B3F5E 0%,#15213A 50%,#0C1320 100%)}
.ehero{display:flex;align-items:center;justify-content:space-between;gap:8px}
.enow{display:flex;align-items:center;gap:8px;min-width:0}
.enow b{font-family:var(--serif);font-weight:400;font-size:36px;line-height:1;color:#fff;white-space:nowrap}.enow b small{font-family:var(--sans);font-size:13px;color:#C9D3DE}
.enow span{font-size:11.5px;line-height:1.3;color:#9FB0C2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ebat{display:flex;align-items:center;gap:5px;flex:none;font-size:12px;font-weight:700;color:#A8E6A0}
.mflow{display:flex;align-items:center;gap:6px}
.mflow .mf svg{width:15px!important;height:15px!important;flex:none}
.mf{display:inline-flex;align-items:center;gap:4px;font-size:12px;font-weight:600;color:#7F8EA0;padding:3px 8px;border-radius:99px;background:rgba(255,255,255,.05);white-space:nowrap}
.mf.k-home{padding:4px 7px;color:#F3EDE3;background:rgba(255,255,255,.12)}
.mf.k-sun.on{color:#FFC861;background:rgba(255,200,97,.12)}.mf.k-grid.on{color:#8FC2F0;background:rgba(143,194,240,.12)}
.ml{flex:1;height:2px;border-radius:2px;background:rgba(255,255,255,.1);position:relative;overflow:hidden;min-width:14px}
.ml.on::after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(90deg,var(--mc) 0 6px,transparent 6px 12px);animation:mlf 1.1s linear infinite}
.ml.k-sun{--mc:#FFC861}.ml.k-grid{--mc:#8FC2F0}.ml.in::after{animation-direction:reverse}
@keyframes mlf{from{background-position:0 0}to{background-position:12px 0}}
.echart.mini{flex:1;min-height:36px;margin:0 -14px}
.eaxis{position:relative;height:16px;margin:0 -14px}
.esun{font-style:normal}
.estats{display:none;grid-template-columns:1fr 1fr;gap:8px;margin-top:6px}
.estats span{display:flex;flex-direction:column;gap:2px;font-size:11.5px;color:#A9B8C9;line-height:1.2;padding:9px 10px;border-radius:12px;background:rgba(255,255,255,.06);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.estats b small{font-family:var(--sans);font-size:10.5px;color:#9FB0C2}
.estats b{font-family:var(--serif);font-weight:400;font-size:21px;color:#fff;line-height:1.05}
.eaxis span{position:absolute;top:1px;transform:translateX(-50%);font-size:10px;color:#6F7F93;letter-spacing:.3px}
.eaxis span:first-child{transform:none;left:max(16px,var(--x0,0px))!important}
@media (prefers-reduced-motion: reduce){.ml.on::after{animation:none}}
.ehead{display:flex;justify-content:space-between;align-items:center;gap:6px}
.epill{font-size:10.5px;font-weight:700;letter-spacing:.3px;color:#0C1320;background:#8FC2F0;padding:3px 8px;border-radius:99px;white-space:nowrap}
.epill.sun{background:#FFC861}.epill.bat{background:#8EDB9A}
.olbl{font-size:10.5px;letter-spacing:1.1px;text-transform:uppercase;font-weight:600;color:#BFD6EA;margin-top:6px}
.ochk{display:flex;flex-wrap:wrap;gap:5px;min-height:0;overflow:hidden}
.ock{display:inline-flex;align-items:center;gap:6px;border:0;background:rgba(255,255,255,.1);border-radius:99px;padding:5px 10px 5px 6px;color:#F2F6FA;text-align:left;font-size:12.5px;line-height:1.2;white-space:nowrap}
.ock .box{width:16px;height:16px;flex:none;border-radius:50%;border:2px solid #BFD6EA;position:relative}
.ock.on{background:rgba(255,255,255,.04)}.ock.on .otx{text-decoration:line-through;opacity:.6}
.ock.on .box{background:#8FC2F0;border-color:#8FC2F0}.ock.on .box::after{content:"";position:absolute;left:3.5px;top:0.5px;width:4px;height:8px;border:solid #1A2B3E;border-width:0 2.2px 2.2px 0;transform:rotate(45deg)}
.whrs{position:relative;display:flex;justify-content:space-between;margin-top:8px;padding-top:7px;border-top:1px solid rgba(20,36,58,.16);font-size:14px;font-weight:600}
.whrs span{display:flex;flex-direction:column;align-items:center;gap:1px}.whrs small{font-size:10.5px;font-weight:500;opacity:.75}
.tile.wtile.dark .whrs,.tile.wtile.rain .whrs{border-top-color:rgba(255,255,255,.22)}
.tile.itile.heat::after,.tile.itile.cool::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;animation:iglow 3.2s ease-in-out infinite alternate}
.tile.itile.heat::after{box-shadow:inset 0 0 38px 6px rgba(240,120,60,.55)}
.tile.itile.cool::after{box-shadow:inset 0 0 38px 6px rgba(110,170,230,.55)}
@keyframes iglow{from{opacity:.4}to{opacity:1}}
@media (prefers-reduced-motion: reduce){.tile.itile.heat::after,.tile.itile.cool::after{animation:none}}
.mtile.idle .mmeta{margin-top:6px}
.mtile.idle.hasart .mfull{filter:saturate(.8) brightness(.8)}
.magain .mplay svg,.mctl .rb svg{width:11px!important;height:12px!important}
.mctl .rb.big svg{width:16px!important;height:16px!important}
.mrow2{display:flex;align-items:center;gap:12px}
.mrow2 .mtxt{display:flex;flex-direction:column;min-width:0;flex:1}.mrow2 .mtitle{display:-webkit-box}.mrow2 .msub{display:block}
.mrec{flex:none;width:58px;height:58px;filter:drop-shadow(0 8px 16px rgba(0,0,0,.5))}.mrec svg{width:100%!important;height:100%!important;display:block}
.mart2{position:relative;flex:none;width:56px;height:56px;margin-right:18px}
.mart2 .mrec{position:absolute;width:92%;height:92%;top:4%;left:36%;filter:drop-shadow(0 6px 12px rgba(0,0,0,.45))}
.mcov{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:8px;box-shadow:0 10px 24px rgba(0,0,0,.45),0 0 0 1px rgba(255,255,255,.08)}
.mtype{display:flex;flex-direction:column;justify-content:flex-end;gap:2px;padding:7px;text-align:left;overflow:hidden;background:linear-gradient(160deg,hsl(var(--mh,280) 62% 62%) 0%,hsl(var(--mh,280) 55% 38%) 100%)}
.mtype b{font-family:var(--serif);font-weight:400;font-size:9px;line-height:1.02;color:#fff;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.mtype i{font-style:normal;font-size:5px;letter-spacing:.6px;text-transform:uppercase;color:rgba(255,255,255,.8);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mtile.idle.hasart .mfull{filter:blur(28px) saturate(1.25) brightness(.5);transform:scale(1.35)}
.mtile.idle.noart{background:radial-gradient(120% 90% at 20% 10%,hsl(var(--mh,280) 32% 30%) 0%,hsl(var(--mh,280) 28% 15%) 55%,#120F17 100%)}
.midle{position:relative;display:flex;flex-direction:column;gap:8px;margin-top:auto}
.magain{display:inline-flex;align-items:center;gap:10px;align-self:flex-start;border:0;border-radius:99px;background:#fff;color:#221A33;font-weight:700;font-size:14px;padding:4px 18px 4px 4px;box-shadow:0 6px 16px rgba(0,0,0,.3)}
.magain .mplay{width:34px;height:34px;border-radius:50%;background:#2A1F3D;color:#fff;display:grid;place-items:center;padding-left:2px;flex:none}
.wcell{display:flex;flex-direction:column;gap:5px;min-width:0;min-height:0}
.wtag{text-align:center;line-height:1.15;min-width:0;padding:0 1px}
.wtag b{display:block;font-family:var(--serif);font-weight:400;font-size:14px;color:#F7E9DF;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wtag span{display:block;font-size:10.5px;color:#CDB6AE;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wtag.red b::before,.wtag.rose b::before,.wtag.white b::before{content:"";display:inline-block;width:6px;height:6px;border-radius:50%;margin-right:4px;vertical-align:2px;background:#9B2C3E}
.wtag.rose b::before{background:#E7A08B}.wtag.white b::before{background:#E3D28E}
.wtxt .eb{color:#E2A6A0}.wtxt .sub{color:#D8C6C1;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.niche{position:relative;border:0;padding:6px 4px 4px;border-radius:10px;overflow:hidden;background:radial-gradient(ellipse at 50% 18%,#FFF4E2 0%,#F1DEC2 55%,#C9A983 100%);box-shadow:inset 0 0 0 2px rgba(60,34,20,.55),inset 0 -10px 18px rgba(80,45,20,.25);display:flex;align-items:flex-end;justify-content:center}
.niche img{height:88%;width:100%;object-fit:contain;object-position:50% 100%;mix-blend-mode:multiply;filter:saturate(1.05) contrast(1.05);position:relative;z-index:1}
.niche .nart{display:flex;align-items:flex-end;justify-content:center;height:88%;width:100%;position:relative;z-index:1}
.niche .nart svg{height:100%;width:auto;max-width:100%;filter:drop-shadow(0 4px 4px rgba(0,0,0,.25))}
.niche .nlight{position:absolute;left:15%;right:15%;top:0;height:8px;border-radius:0 0 50% 50%;background:rgba(255,236,190,.9);filter:blur(3px)}
.niche .ncount{position:absolute;right:5px;top:5px;z-index:2;background:#5A1626;color:#FCF8F1;font-size:11px;font-weight:600;border-radius:999px;padding:2px 7px}
.niche.hot{box-shadow:inset 0 0 0 2px #F0B25E,0 0 18px rgba(240,178,94,.55)}
.winestory{flex-direction:row;gap:44px;align-items:stretch}
.wfeat{width:380px;flex:none;display:flex;flex-direction:column;gap:12px}
.wwin{align-self:flex-start;font-size:14px;font-weight:600;color:#2B1A12;background:#F0B25E;border-radius:99px;padding:4px 12px}
.wglow{display:flex;align-items:center;gap:10px;margin-top:14px;font-size:15px;color:#E9D5C8}
.wglow i{width:16px;height:16px;border-radius:5px;border:2px solid #F0B25E;box-shadow:0 0 10px rgba(240,178,94,.7)}
.wbig .niche{width:100%;border-radius:22px;padding:18px 18px 10px}
.wmeta{font-size:16px;color:#D8C6C1;line-height:1.5}.wmeta b{color:#fff;font-weight:600}
.wright{flex:1;min-width:0;display:flex;flex-direction:column;gap:16px}
.rack{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:12px;padding:16px;border-radius:22px;background:linear-gradient(180deg,#5A3726,#3A2218);box-shadow:inset 0 2px 0 rgba(255,255,255,.08),0 30px 60px -30px rgba(0,0,0,.6)}
.scenestory{position:relative;padding:0!important}
.amb.over .sfoot{position:absolute;left:0;right:0;bottom:0;z-index:2;color:#fff!important;background:linear-gradient(0deg,rgba(8,12,20,.5),rgba(8,12,20,0))}
.scenebg{position:absolute;inset:0}
.sceneov{position:relative;z-index:1;display:flex;flex-direction:column;gap:12px;padding:46px 60px 0;max-width:720px;height:100%}
.scenestory .sceneov{background:linear-gradient(90deg,rgba(8,12,20,.6),rgba(8,12,20,.25) 70%,rgba(8,12,20,0));max-width:none;width:52%}
.chips{display:flex;flex-wrap:wrap;gap:10px;margin-top:8px}
.echip{background:rgba(255,255,255,.16);backdrop-filter:blur(6px);color:#fff;border-radius:999px;padding:8px 16px;font-size:15px}
.echip b{font-family:var(--serif);font-weight:400;font-size:22px;margin-right:4px}
@media (prefers-reduced-motion: reduce){.tile.photo .hero,.pring.dry{animation:none!important}}

/* ---------- Phone ---------- */
.root.phone{width:auto;height:auto;overflow:visible;background:var(--cream);min-height:100vh}
.phonewrap{display:flex;flex-direction:column;gap:12px;padding:14px 12px 24px;max-width:760px;margin:0 auto}
.ph-top{display:flex;align-items:center;gap:12px}
.ph-clock{font-family:var(--serif);font-size:40px;line-height:1}.ph-clock span{font-family:var(--sans);font-size:14px;color:var(--mute)}
.ph-bub .line{font-size:20px}
.ph-us{grid-column:auto}
.phone .us{display:grid;grid-template-columns:1fr;gap:8px}
@media (min-width:560px){.phone .us{grid-template-columns:1fr 1fr}}
.phone .person{padding:11px 14px}.phone .av{width:40px;height:40px}
.ph-row{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 -12px;padding:0 12px 4px;scrollbar-width:none;overscroll-behavior-x:contain}
.ph-row::-webkit-scrollbar{display:none}
.ph-card{flex:none;width:min(78vw,340px);height:200px;scroll-snap-align:start;display:flex}
.ph-lbl{font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:var(--mute);font-weight:600;margin:4px 2px -4px}
.ph-mini{flex:none;width:min(58vw,240px);height:164px;scroll-snap-align:start;display:flex;overflow:hidden;border-radius:20px}
.ph-mini>.zw{zoom:.8;width:100%;height:100%;flex:none;display:flex}
.ph-mini>.zw>*{flex:1;width:100%;height:100%}
/* the phone row stretches every svg to fill its box: keep the weather art up in its corner, clear of the words */
.ph-mini .wtile .wart{width:50%!important;height:52%!important;top:4px;right:6px;left:auto}
/* playing music on the phone: one line of title so the controls fit */
.ph-mini .tile.mtile:not(.idle) .mshade{background:linear-gradient(180deg,rgba(16,12,24,.62) 0%,rgba(16,12,24,.5) 45%,rgba(16,12,24,.9) 100%)}.ph-mini .tile.mtile:not(.idle){padding:12px 14px;gap:2px}.ph-mini .tile.mtile:not(.idle) .mtitle{-webkit-line-clamp:1;font-size:22px}.ph-mini .tile.mtile:not(.idle) .mctl{margin-top:2px}
.tile.wtile{position:relative;border:0;color:#14243A;text-align:left;justify-content:flex-end;gap:2px;overflow:hidden;background:linear-gradient(180deg,#8EC0E6 0%,#C9E2F3 100%)}
.tile.wtile.cloud{background:linear-gradient(180deg,#9AA9B8 0%,#D3DCE4 100%)}
.tile.wtile.rain{background:linear-gradient(180deg,#5D6F82 0%,#93A3B3 100%);color:#F2F6FA}
.tile.wtile.snow{background:linear-gradient(180deg,#B9C8D8 0%,#EEF3F8 100%)}
.tile.wtile.dark{background:linear-gradient(180deg,#141D33 0%,#2D3B5E 100%);color:#EEF1F8}
.wtile .wart{position:absolute;right:0;top:0;width:62%;height:auto}
.wtile .eb{position:relative;color:inherit;opacity:.75}
.wbig{position:relative;font-family:var(--serif);font-size:46px;line-height:1}
.wsub{position:relative;font-size:13px;opacity:.85;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ph-card>*{flex:1;width:100%;height:100%}
.ph-row{scroll-padding-inline:12px}
.ph-row:has(.ptile) .ph-card{height:292px}
.ph-card>.tile.ptile{padding:16px 18px 14px;gap:10px}
.ph-card .ptile .prows{justify-content:space-between}
.ph-card .ptile .prow2{grid-template-columns:18px minmax(0,1fr) 30% 34px;gap:8px;font-size:14px}
.phone .panel{padding:14px 16px}
.phone .row .n{display:none}
.phone .sheet{position:fixed;left:0;right:0;top:56px;bottom:0;border-radius:24px 24px 0 0;padding:20px;z-index:20}
.phone .sheet .shtop h2{font-size:28px}
.phone .scrim{position:fixed;z-index:19}
.phone .sheet [style*="grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr)"]{grid-template-columns:1fr!important;overflow:auto}
.phone .toast{position:fixed;top:70px}
.ban{border-radius:24px;padding:16px 18px;display:flex;flex-direction:column;gap:6px}
.ban .bk{font-size:12px;letter-spacing:1.5px;text-transform:uppercase;font-weight:600;opacity:.8}
.ban .bt{font-family:var(--serif);font-size:28px;line-height:1.08}
.ban .bs{font-size:14px;opacity:.85}
.ban .bb{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}
.ban .pill{min-height:44px;font-size:15px;padding:0 18px}
.ban.navy{background:#17213A;color:#F3EDE3}.ban.storm{background:#20262E;color:#EEF0F2}
.ban.ring{background:#1B2240;color:#E9E6F2}.ban.paper{background:var(--card);border:1px solid var(--line)}
.ban.paper .pill.ghost{color:var(--ink)}
.bimg{width:100%;border-radius:14px;margin-top:4px;cursor:pointer}
.lightsT{gap:8px}
.lgrid{display:grid;grid-template-columns:1fr 1fr;gap:6px;overflow:auto;min-height:0}
.lg{border:1px solid var(--line);background:transparent;border-radius:12px;padding:6px 10px;text-align:left;display:flex;justify-content:space-between;gap:6px;font-size:13px;min-height:40px;align-items:center}
.lg b{font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lg span{color:var(--mute);font-size:12px;flex:none}
.lg.on{background:#FFF1D6;border-color:#F0B25E}

/* ---------- Energy (live chart) & plants (no photos) ---------- */
.tile.etile{position:relative;background:radial-gradient(120% 90% at 80% 0%,#22324A 0%,#121B2B 55%,#0C1320 100%);color:#F3EDE3;border:0;padding:13px 15px 0;gap:4px}
.tile.etile:not(.mini){padding-bottom:10px}.eaxis.wide{margin:2px -15px 0}
.estats.wide{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin:8px 0 2px}.estats.wide span{padding:7px 8px;font-size:10.5px}.estats.wide b{font-size:19px}
.etop{display:flex;justify-content:space-between;gap:8px}
.etile .eb{color:#9FB0C4}
.enum{font-family:var(--serif);font-size:30px;line-height:1.02;color:#fff;white-space:nowrap}.enum small{font-family:var(--sans);font-size:12px;color:#C9D3DE}
.esub{font-size:12.5px;color:#C9D3DE;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.egauge{display:flex;flex-direction:column;align-items:center;gap:2px;font-size:11px;color:#A8E6A0;font-weight:600;flex:none}
.echart{flex:1;min-height:0;margin:0 -15px;position:relative}
.echw{position:relative;display:block;width:100%;height:100%}
/* the "now" dot sits over the chart as a real circle, so stretching the chart can't squash it */
.edot{position:absolute;width:8px;height:8px;margin:-4px 0 0 -4px;border-radius:50%;background:#FFF3CF;box-shadow:0 0 0 2px #FFB25A;pointer-events:none}
.edot::before{content:"";position:absolute;left:50%;top:50%;width:24px;height:24px;margin:-12px 0 0 -12px;border-radius:50%;background:#FFD27A;animation:edot 2.4s ease-in-out infinite}
.edot.big{width:11px;height:11px;margin:-5.5px 0 0 -5.5px}.edot.big::before{width:36px;height:36px;margin:-18px 0 0 -18px}
@keyframes edot{0%,100%{transform:scale(.4);opacity:.55}50%{transform:scale(1);opacity:0}}
@media (prefers-reduced-motion: reduce){.edot::before{animation:none;opacity:.25}}
.mtile.idle .magain{min-height:0}
.ebig{display:flex;flex-direction:column;gap:16px;height:100%;min-height:0;color:#F3EDE3}
.ebhead{display:flex;align-items:flex-start;gap:16px}
.ebchart{flex:1;min-height:180px;position:relative;background:linear-gradient(180deg,rgba(255,255,255,.04),rgba(255,255,255,0));border:1px solid rgba(255,255,255,.07);border-radius:22px;padding:14px 8px 4px}
.elegend{position:absolute;right:52px;top:12px;display:flex;gap:14px;font-size:12px;color:#C9D3DE}
.elegend i{display:inline-block;width:14px;height:3px;border-radius:2px;margin-right:6px;vertical-align:middle}
.elegend i.ghost{background:repeating-linear-gradient(90deg,rgba(255,200,97,.6) 0 2px,transparent 2px 5px)}
.elegend i.dash{background:repeating-linear-gradient(90deg,#DDE7F3 0 4px,transparent 4px 7px)}
.flowrow{display:flex;align-items:center;gap:0}
.fnode{display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);border-radius:18px;padding:10px 14px;flex:none}
.fnode .fi{width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex:none}
.fnode.fn-sun .fi{background:rgba(255,200,97,.16);color:#FFC861}.fnode.fn-home .fi{background:rgba(255,255,255,.1);color:#F3EDE3}
.fnode.fn-bat .fi{background:rgba(142,219,154,.16);color:#8EDB9A}.fnode.fn-grid .fi{background:rgba(143,194,240,.16);color:#8FC2F0}
.fk{display:block;font-size:11px;letter-spacing:1.2px;text-transform:uppercase;color:#9FB0C4}
.fnode b{display:block;font-family:var(--serif);font-weight:400;font-size:24px;line-height:1.05;color:#fff}
.fs2{display:block;font-size:12px;color:#C9D3DE}
.flink{flex:1;min-width:24px;height:3px;border-radius:2px;margin:0 8px;background:rgba(255,255,255,.12);position:relative;overflow:hidden}
.flink.on{background:linear-gradient(90deg,transparent 0 30%,var(--fc) 30% 45%,transparent 45% 100%);background-size:60px 3px;animation:flowx 1.1s linear infinite;box-shadow:0 0 8px var(--fc)}
.flink.on.rev{animation-direction:reverse}
@keyframes flowx{from{background-position:0 0}to{background-position:60px 0}}
.sheet.esheet{padding:26px 34px}
.tile.ptile{position:relative;gap:8px;padding:13px 16px;cursor:pointer;border:0;color:#EAF3E4;background:radial-gradient(120% 100% at 100% 100%,#3E6B3C 0%,#22402A 45%,#152A1C 100%)}
.leaves{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.ptile .prows{position:relative}
.prows{display:flex;flex-direction:column;gap:clamp(4px,1.4cqh,12px);flex:1;justify-content:center;min-height:0}
.prow2{display:grid;grid-template-columns:16px minmax(0,1fr) minmax(56px,36%) 32px;align-items:center;gap:8px;font-size:13px;line-height:18px}
.pfoot{position:relative;display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:8px;border-top:1px solid rgba(234,243,228,.12);font-size:12px;color:#BFD8B4;min-height:30px}
.pfoot span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pwater{flex:none;display:inline-flex;align-items:center;gap:5px;border:0;border-radius:99px;background:#FFB27A;color:#2B1A12;font-size:12.5px;font-weight:700;padding:5px 12px 5px 9px}.pwater svg{width:12px;height:12px}
.prow2 .pn{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#EAF3E4}
.prow2 .pb{position:relative;height:7px;border-radius:4px;background:rgba(255,255,255,.12)}
.prow2 .pb i{position:absolute;left:0;top:0;bottom:0;border-radius:4px;background:linear-gradient(90deg,#6FB36A,#A8D99A)}
.prow2 .pb u{position:absolute;top:-3px;bottom:-3px;width:2px;background:#FFB27A;border-radius:1px}
.prow2 b{text-align:right;font-weight:600;font-variant-numeric:tabular-nums}
.prow2.dry .pn,.prow2.dry b{color:#FFB27A;font-weight:600}.prow2.dry .pb i{background:linear-gradient(90deg,#E3893B,#FFB27A);box-shadow:0 0 8px rgba(255,178,122,.6)}
.gring{position:relative;flex:none}
.gring svg{display:block}
.gring .gicon{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
.gring.dry{animation:thirst 2.2s ease-in-out infinite;border-radius:50%}
.gcell{display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center}
.gcell b{font-size:13px;line-height:1.2}.gcell span{font-family:var(--serif);font-size:24px;line-height:1}.gcell span.hot{color:#C2671F}
.ringgrid{padding-bottom:0}
.bigpct{font-family:var(--serif);font-size:56px;line-height:1}.bigpct small{font-family:var(--sans);font-size:14px;color:var(--mute)}
.plantstory{flex-direction:row;gap:52px;align-items:stretch;padding-bottom:72px}
.pfocus{width:400px;flex:none;display:flex;flex-direction:column;gap:18px;align-items:center;justify-content:center;text-align:center}
.pfsub{font-size:18px;line-height:1.4;color:var(--mute2);margin-top:8px;max-width:360px}
.pright{flex:1;min-width:0;display:flex;flex-direction:column;gap:22px}
.pgrid{flex:1;min-height:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:minmax(0,1fr);gap:14px}
.pcard{display:flex;align-items:center;gap:18px;background:rgba(252,248,241,.62);border:1px solid rgba(94,138,90,.18);border-radius:22px;padding:12px 20px;min-height:0;backdrop-filter:blur(6px)}
.pcard.dry{background:rgba(255,236,214,.8);border-color:rgba(227,137,59,.45)}
.pcard.soon{border-color:rgba(227,137,59,.3)}
.pcmain{flex:1;min-width:0;display:flex;flex-direction:column;gap:5px}
.pchead{display:flex;align-items:baseline;justify-content:space-between;gap:10px}
.pchead b{font-size:18px}.pcpct{font-family:var(--serif);font-size:30px;line-height:1}
.pcard.dry .pcpct,.pcard.dry .pcstat{color:#C2671F}
.pcsub{font-size:13px;color:var(--mute2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pkey .pcsub{white-space:normal;line-height:1.4}
.mbar{position:relative;height:8px;border-radius:99px;background:rgba(94,138,90,.15);margin-top:2px}
.mbar i{position:absolute;left:0;top:0;bottom:0;border-radius:99px;background:linear-gradient(90deg,#8DB37F,#4F7D4B)}
.pcard.dry .mbar i{background:linear-gradient(90deg,#F0B25E,#E3893B)}
.mbar em{position:absolute;top:-4px;bottom:-4px;width:2px;margin-left:-1px;background:#C2671F;border-radius:2px}
.pcstat{font-size:13px;font-weight:600;color:var(--green)}
.namechips{display:flex;flex-wrap:wrap;gap:6px}.namechips span{background:var(--card);border:1px solid var(--line);border-radius:999px;padding:5px 12px;font-size:13px}

/* ---------- Inside & music ---------- */
.tile.itile{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:2px;padding:11px 10px 12px;border:0;color:#F3EDE3;background:radial-gradient(110% 90% at 50% 45%,#2C3344 0%,#1B2130 55%,#121722 100%)}
.itile .eb{color:#AEB7C8}.itile .isub{color:#C9D0DC}.itile .dialnum{color:#fff}
.tile.itile.heat{background:radial-gradient(110% 90% at 50% 45%,#5A2E1C 0%,#2E1C16 50%,#17110F 100%)}
.tile.itile.cool{background:radial-gradient(110% 90% at 50% 45%,#1E3A55 0%,#152536 50%,#0F1824 100%)}
.itile .eb{align-self:flex-start;margin-left:4px}
.dialrow{display:flex;align-items:center;justify-content:center;gap:2px}
.nudge{width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.08);font-size:20px;line-height:1;color:#fff;padding:0;flex:none}
.dialbtn{position:relative;border:0;background:none;padding:0;width:118px;height:118px;flex:none}
.dialbtn svg{position:absolute;inset:0}
.dialnum{position:absolute;left:0;right:0;top:37px;text-align:center;font-family:var(--serif);font-size:40px;line-height:1}
.itext{min-width:0;align-self:start;padding-top:4px}
.isub{font-size:12.5px;color:var(--mute2);line-height:1.3;text-align:center;white-space:nowrap}
.bulbs{grid-column:1 / -1;display:flex;align-items:center;gap:5px;margin-top:6px}
.bulbs span{margin-left:auto;font-size:12px;color:var(--mute2);white-space:nowrap}
.bulb{width:22px;height:22px;border-radius:50%;border:1px solid rgba(42,34,27,.15);background:rgba(255,255,255,.6);padding:0;display:flex;align-items:center;justify-content:center}
.bulb i{display:block;width:8px;height:8px;border-radius:50%;background:#CDBFAE}
.bulb.on{background:#FFF1D2;border-color:#F0B25E;box-shadow:0 0 10px rgba(240,178,94,.75)}.bulb.on i{background:#F0B25E}
.tile.mtile{position:relative;border:0;color:#F5EFF8;background:radial-gradient(130% 100% at 100% 0%,#3B2A55 0%,#221A33 55%,#16111F 100%);padding:14px 16px;gap:4px;overflow:hidden}
.mtile .eb{color:#E2D3F2;position:relative}
.mfull{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scale(1.02)}
.mtile.playing .mfull{animation:kb 30s ease-in-out infinite alternate}
.mshade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(16,12,24,.55) 0%,rgba(16,12,24,.05) 30%,rgba(16,12,24,.55) 58%,rgba(16,12,24,.92) 100%)}
.mvinyl{position:absolute;width:150px;height:150px;right:-38px;top:-34px;opacity:.95;filter:drop-shadow(0 10px 18px rgba(0,0,0,.45))}
.mtile.playing .mvinyl{animation:spin 3.2s linear infinite}
.mhead{position:relative;display:flex;align-items:center;justify-content:space-between;height:22px}
.mmeta{position:relative;margin-top:auto;border:0;background:none;padding:0;text-align:left;color:inherit;min-width:0}
.mtitle{position:relative;font-family:var(--serif);font-size:24px;line-height:1.05;color:#fff;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;text-shadow:0 1px 10px rgba(0,0,0,.35)}
.msub{position:relative;font-size:13px;color:#E6DCF0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}
.msub.wrap{white-space:normal}
.mprog{position:relative;margin-top:6px}
.mbar2{position:relative;height:4px;border-radius:2px;background:rgba(255,255,255,.22)}.mbar2 i{position:absolute;left:0;top:0;bottom:0;border-radius:2px;background:#fff}
.mtimes{display:flex;justify-content:space-between;font-size:11px;color:#D9CDE8;margin-top:3px;font-variant-numeric:tabular-nums}
.mctl{position:relative;display:flex;align-items:center;justify-content:center;gap:14px;margin-top:4px}
.mtile .rb{width:40px;height:40px;border:0;background:rgba(255,255,255,.14);color:#fff}
.mtile .rb.ink.big{width:52px;height:52px;background:#fff;color:#221A33}
@keyframes spin{to{transform:rotate(360deg)}}
.eq{display:flex;align-items:flex-end;gap:3px;height:22px}
.eq i{display:block;width:4px;border-radius:2px;background:#E7B8F0;animation:eq 1s ease-in-out infinite}
.eq i:nth-child(2){animation-delay:-.3s}.eq i:nth-child(3){animation-delay:-.6s}.eq i:nth-child(4){animation-delay:-.15s}
@keyframes eq{0%,100%{height:5px}50%{height:22px}}
.mpicks{position:relative;display:flex;flex-wrap:wrap;gap:6px;height:30px;overflow:hidden}
.mpick{flex:none;height:30px;border-radius:99px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);color:#F5EFF8;font-size:12.5px;font-weight:600;padding:0 12px;white-space:nowrap}
.mpick:active{background:rgba(231,184,240,.3)}
.mctl{position:relative;display:flex;gap:6px;margin-top:6px}
.mtile .rb{width:36px;height:36px;border-color:rgba(255,255,255,.3);color:#fff}.mtile .rb.ink{background:#fff;color:#221A33;border-color:#fff}
@media (prefers-reduced-motion: reduce){.eq i,.mtile.playing .mvinyl,.mtile.playing .mfull{animation:none!important}}

/* ---------- Smoker & timers ---------- */
.tile.stile{position:relative;border:0;color:#F5ECE4;background:radial-gradient(120% 90% at 50% 120%,#7A2E12 0%,#3A1A10 40%,#1A110D 75%,#120C0A 100%);padding:12px 14px;gap:6px}
.wisps{position:absolute;inset:0;width:100%;height:100%;opacity:.5;pointer-events:none}
.wisp{opacity:0;stroke-opacity:.12;filter:blur(3px);animation:rise 7s ease-in infinite}
.wisp.w1{animation-delay:-2.3s}.wisp.w2{animation-delay:-4.6s}
@keyframes rise{0%{opacity:0;transform:translateY(30px)}25%{opacity:1}100%{opacity:0;transform:translateY(-40px)}}
.shead2{position:relative;display:flex;justify-content:space-between;align-items:baseline;gap:6px}.shead2 .eb{white-space:nowrap;flex:none}
.stile .eb{color:#F2B27A}
.pit{font-size:12px;color:#F5ECE4;background:rgba(255,255,255,.1);border-radius:999px;padding:2px 8px;white-space:nowrap}.pit small{color:#D9CBBE}
.probes{position:relative;display:flex;flex-direction:column;gap:7px;flex:1;justify-content:center}
.pl{display:flex;justify-content:space-between;align-items:baseline;gap:6px}
.pl span{font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pl b{font-family:var(--serif);font-weight:400;font-size:26px;line-height:1}
.pbar{height:5px;border-radius:3px;background:rgba(255,255,255,.12);margin-top:3px;overflow:hidden}
.pbar i{display:block;height:100%;border-radius:3px;background:linear-gradient(90deg,#F0B25E,#FF6B3D);box-shadow:0 0 8px rgba(255,107,61,.7)}
.pt{font-size:11px;color:#D9CBBE;margin-top:2px}
.probe.done .pl b,.probe.done .pt{color:#9FE0A0}.probe.done .pbar i{background:#7CCB86;box-shadow:none}
.tile.ttile{border:0;color:#F5ECE4;background:radial-gradient(120% 100% at 0% 0%,#3A2F25 0%,#221B16 60%,#17120E 100%);padding:12px 14px;gap:6px}
.ttile .eb{color:#E9C08C}
.trings{display:flex;flex-direction:column;gap:6px;flex:1;justify-content:center}
.tring{display:flex;align-items:center;gap:10px;border:0;background:none;color:inherit;padding:0;text-align:left;min-height:44px}
.tring svg{flex:none}
.tl{min-width:0}.tl b{display:block;font-family:var(--serif);font-weight:400;font-size:24px;line-height:1}.tl span{display:block;font-size:12.5px;color:#D9CBBE;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tring.rang svg{animation:thirst 1.2s ease-in-out infinite}.tring.rang b{color:#FF9C6B}
@media (prefers-reduced-motion: reduce){.wisp{animation:none!important;opacity:.6}}

/* ---------- Lights ---------- */
.tile.lightsT{border:0;color:#F5ECE4;background:radial-gradient(120% 100% at 0% 0%,#4A3A1E 0%,#2A2116 55%,#17120D 100%)}
.lightsT .eb{color:#F0C988}
.lhead{display:flex;justify-content:space-between;align-items:baseline;border:0;background:none;color:inherit;padding:0;width:100%;text-align:left;min-height:32px}
.lall{font-size:12.5px;color:#F0C988;font-weight:600}
.lightsT .lg{border-color:rgba(255,255,255,.14);background:rgba(255,255,255,.05);color:#F5ECE4}.lightsT .lg span{color:#CFC2B2}
.lightsT .lg.on{background:linear-gradient(90deg,rgba(240,178,94,.34),rgba(240,178,94,.14));border-color:transparent;box-shadow:0 0 14px rgba(240,178,94,.2)}
.lightsT .lg:not(.on) b{color:#B3A595;font-weight:500}
.lcnt{display:inline-flex;align-items:center;gap:3px;flex:none;font-size:12.5px;font-weight:700;color:#FFD9A0}.lightsT .lcnt svg{width:12px!important;height:12px!important;flex:none}
.lightsT.col .lgrid{display:flex;flex-flow:column wrap;overflow:hidden;gap:5px 24px;flex:1;min-height:0;align-content:flex-start}.lightsT.col .lg{width:100%;flex:none}.lightsT.col .lg{min-height:29px;padding:3px 10px}.lightsT.col .lhead{min-height:24px}
.lsheet{gap:10px}
.lsheet .shtop{gap:10px}
.lrooms{overflow-y:auto;min-height:0;flex:1;display:flex;flex-direction:column;gap:18px;padding-bottom:20px}
.lroom{display:flex;flex-direction:column;gap:6px}
.lrh{display:flex;align-items:center;gap:10px;padding:4px 2px}
.lrh b{font-family:var(--serif);font-weight:400;font-size:24px}.lrh span{flex:1;font-size:13px;color:var(--mute)}
.lrow{background:#fff;border:1px solid var(--line);border-radius:16px;padding:4px 6px 4px 4px}
.lrow.on{background:#FFF6E6;border-color:#F0D3A0}
.lrow.na{opacity:.5}
.ltog{display:flex;align-items:center;gap:12px;width:100%;min-height:52px;border:0;background:none;padding:0 8px;text-align:left}
.lbulb{width:28px;height:28px;border-radius:50%;background:#E8DED0;flex:none}
.lrow.on .lbulb{background:#FFD27A;box-shadow:0 0 14px rgba(240,178,94,.8)}
.lname{flex:1;font-size:16px;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lstate{font-size:13px;color:var(--mute)}
.sw{width:46px;height:28px;border-radius:14px;background:#D8CDBE;position:relative;flex:none;transition:background .2s}
.sw i{position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:50%;background:#fff;transition:left .2s;box-shadow:0 1px 3px rgba(0,0,0,.25)}
.lrow.on .sw{background:#E3A24A}.lrow.on .sw i{left:21px}
.ldim{width:calc(100% - 28px);margin:0 14px 10px;accent-color:#E3A24A;height:28px}
@media (prefers-reduced-motion: reduce){.flow,.amb,.mom,.sheet,.flink{animation:none!important}}
.tile.htile{container-type:size;position:relative;border:0;color:#FFF7EC;padding:11px 12px 10px;gap:7px;background:linear-gradient(180deg,#E7A66C 0%,#B8664A 42%,#5B4A5E 78%,#2F3141 100%)}
.ridge{position:absolute;left:0;right:0;bottom:0;width:100%;height:58%;pointer-events:none}
.ridge.big{height:46%}
.hhead{position:relative;display:flex;justify-content:space-between;align-items:baseline;gap:8px}
.htile .eb{color:#FFE3C4;white-space:nowrap;flex:none}
.hfc{font-size:12px;color:#FFE9D2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hrows{position:relative;display:flex;flex-direction:column;gap:6px;flex:1;min-height:0;justify-content:flex-end}
.hrow{position:relative;display:flex;align-items:center;border-radius:16px;min-height:44px;background:rgba(24,20,30,.42);backdrop-filter:blur(3px);box-shadow:inset 0 0 0 1px rgba(255,236,214,.08)}
.hopen{position:relative;flex:1;min-width:0;display:flex;align-items:center;gap:10px;text-align:left;border:0;background:none;color:#FFF7EC;padding:8px 6px 8px 8px}
.hdid{flex:none;margin-right:8px;width:42px;height:42px;border-radius:50%;border:1.5px solid rgba(255,227,196,.5);background:rgba(255,255,255,.07);color:#FFE3C4;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:9px;font-weight:600;letter-spacing:.2px;line-height:1.05;padding:0}
.hdid svg{width:15px;height:15px}.hdid .hbig{font-size:15px;line-height:1}
.hrow.done .hdid{background:#F0B25E;border-color:#F0B25E;color:#2B1A12}
.hrow.done .hhill{opacity:.45}.hrow.done b{opacity:.85}
.hst5{color:#F6C76A;letter-spacing:1px}.hst5 i{font-style:normal;color:rgba(255,236,214,.3)}
.hrate{position:absolute;inset:0;z-index:5;border-radius:inherit;background:rgba(30,22,30,.86);backdrop-filter:blur(4px);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px;text-align:center}
.hrq{font-family:var(--serif);font-size:22px;line-height:1.15;color:#FFF7EC}
.hstars{display:flex;gap:4px}.hstars button{width:44px;height:44px;border:0;background:none;font-size:34px;line-height:1;color:rgba(255,236,214,.35);padding:0}.hstars button.on{color:#F6C76A}
.hrbtns{display:flex;gap:8px}.hrbtns button{border:0;border-radius:99px;padding:7px 14px;background:rgba(255,255,255,.12);color:#FFE9D2;font-size:13px;font-weight:600}
.htile.big .hopen{display:block;padding:14px 8px 14px 16px;overflow:hidden;border-radius:20px;align-self:stretch}
.htile.big .hrow{border-radius:20px}
.htile.big .hopen{padding:14px 8px 14px 18px}
.htile.big .hwhy{margin-top:8px}
.htile.big .hhill{position:absolute;right:0;bottom:6px;width:52%;height:58%;background:none;opacity:.5}
.htile.big .hrow.done .hhill{opacity:.25}
.htile.big .hmain{position:relative}
.htile.big .hdid{width:56px;height:56px;font-size:10.5px;margin-right:14px}.htile.big .hdid svg{width:18px;height:18px}.htile.big .hdid .hbig{font-size:19px}
.htile.big .hrq{font-size:28px}.htile.big .hstars button{width:54px;height:54px;font-size:44px}
.hrow .hhill{flex:none;width:58px;height:40px;border-radius:10px;background:rgba(255,236,214,.07)}
.hrow.easy .hhill path:first-child{fill:rgba(190,222,170,.28)}.hrow.easy .hhill path:nth-child(2){stroke:#D5EBC4}
.hmain{display:flex;flex-direction:column;min-width:0;flex:1;gap:1px}
.hrow b{font-family:var(--serif);font-weight:400;font-size:19px;line-height:1.05;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hst{display:flex;gap:8px;font-size:12px;color:#F1DCCB;white-space:nowrap;overflow:hidden}
.hs{display:inline-flex;align-items:center;gap:4px}.hs svg{width:13px;height:13px;flex:none;opacity:.85}
.hkind{font-size:10.5px;letter-spacing:1.2px;text-transform:uppercase;font-weight:600;color:#FFD3A6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hkind em{font-style:normal;color:#FFE9D2;opacity:.85}
.hrow.easy .hkind{color:#CFE7BD}
.hsun{position:absolute;width:90px;height:90px;border-radius:50%;left:58%;top:26%;background:radial-gradient(circle,#FFE6B8 0%,#FFC98A 38%,rgba(255,190,120,0) 70%);opacity:.8;pointer-events:none}
.hset{font-size:12.5px;color:#FFE9D2;margin-top:2px}
.hfc{background:rgba(24,20,30,.28);padding:3px 9px;border-radius:99px}
.htile.big{padding:20px 22px;gap:12px}
.htile.big .eb{font-size:13px}.htile.big .hfc{font-size:14px}.htile.big .hset{font-size:14px}
.htile.big .hsun{width:190px;height:190px;top:30%;left:48%}
.hhero{position:relative;margin-top:10px}
.hh1{font-family:var(--serif);font-size:clamp(26px,9.5cqw,38px);line-height:1.02;color:#FFF7EC;max-width:85%;text-shadow:0 2px 18px rgba(120,50,20,.35)}
.hh2{display:flex;flex-wrap:wrap;gap:4px 8px;margin-top:10px;font-size:15px;font-weight:600;color:#FFEBD6}.hh2 i{font-style:normal;opacity:.6}
.hmapw{position:relative;flex:1;min-height:90px;margin:12px 0 10px;border-radius:18px;overflow:hidden;box-shadow:0 8px 22px rgba(60,25,10,.25),inset 0 0 0 1px rgba(255,255,255,.25)}
.hmapw .tmap,.hsmap .tmap{position:absolute;left:0;top:0}
.htile.big .hrows{flex:none}
.htile.big:has(.hmapw) .hwhy,.htile.big:has(.hmapw) .hsun{display:none}
.htile.big .hmapw{min-height:150px}
.htile:has(.hmapw) .hsun{display:none}

.hsmaps{display:grid;grid-template-columns:1fr;grid-template-rows:minmax(0,1fr);gap:22px;margin-top:6px;flex:1;min-height:180px}
.hsml{position:absolute;left:14px;top:12px;font-size:12px;letter-spacing:1.2px;text-transform:uppercase;font-weight:700;color:#2B1A12;background:rgba(255,248,238,.85);padding:4px 10px;border-radius:99px}
.hsmap{position:relative;min-height:0;border-radius:26px;overflow:hidden;box-shadow:0 14px 34px rgba(60,25,10,.28),inset 0 0 0 1px rgba(255,255,255,.3)}
.tmap{overflow:hidden}.tmt{position:absolute;width:257px;height:257px;filter:saturate(.7) brightness(1.06) contrast(.95)}
.tmt.flat{filter:sepia(.2) saturate(1.05) brightness(1.03)}
.tmt.lbl{filter:none;opacity:.85}
.tmo{position:absolute;left:0;top:0}
.tmattr{position:absolute;right:50%;bottom:50%;transform:translate(calc(var(--tw,0px)),0);display:none}
.hmapw::after,.hsmap::after{content:"© Esri · OpenStreetMap";position:absolute;left:8px;bottom:6px;font-size:8.5px;color:#5B4A3E;background:rgba(255,250,242,.85);padding:1px 5px;border-radius:4px;pointer-events:none}
.hpin{display:inline-grid;place-items:center;width:15px;height:15px;border-radius:50%;margin-right:6px;font-style:normal;font-size:9.5px;font-weight:700;color:#fff;vertical-align:1px;letter-spacing:0}
.hpin.mod{background:#E2703A}.hpin.easy{background:#3F8F58}
.hlog{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.hchip{display:inline-flex;align-items:center;gap:5px;font-size:12.5px;font-weight:600;color:#F6E2D0;background:rgba(255,236,214,.1);border-radius:99px;padding:3px 10px 3px 8px;white-space:nowrap}
.hchip .hs{gap:5px}.hchip.go{background:#F0B25E;color:#2B1A12;font-weight:700}.hchip.go.late{background:rgba(246,184,160,.2);color:#F6B8A0}
.htile.big .hrows{gap:12px}
.htile.big .hrow b{font-size:30px;white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.htile.big .hst{font-size:14px;gap:14px;margin-top:4px}.htile.big .hs svg{width:15px;height:15px}
.htile.big .hkind{font-size:12px}
.htile .hwhy{font-size:13.5px;color:#F6E2D0;line-height:1.35;margin-top:6px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.hikestory{position:relative;padding-bottom:28px}
.hbody{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:22px;flex:1;min-height:0;margin-top:6px}
.hbody .hcards{grid-template-columns:1fr;align-content:start;margin-top:0}
.hbody .hsmaps{margin-top:0}
.phone .hbody{grid-template-columns:1fr}
.hikestory>*:not(.ridge){position:relative}
.hcards{display:grid;grid-template-columns:1fr 1fr;gap:22px;margin-top:6px}
.hcard{display:flex;flex-direction:column;gap:8px;text-align:left;border:0;border-radius:26px;padding:22px 26px;background:rgba(28,22,34,.42);color:#FFF7EC;backdrop-filter:blur(3px)}
.hcard .hkind{font-size:13px}
.hname{font-family:var(--serif);font-size:40px;line-height:1.02}
.hcard .hst{font-size:18px;color:#F6E2D0}
.hwhy{font-size:17px;line-height:1.4;color:#F1E4DA}
.hgo{margin-top:4px;font-size:14px;font-weight:600;color:#FFD3A6}
.phone .hcards{grid-template-columns:1fr}
.tile.trtile{border:0;color:#EEF1FA;gap:5px;background:radial-gradient(120% 100% at 100% 0%,#2F3F6B 0%,#1C2644 55%,#121933 100%)}
.trtile .eb{color:#A9B6D6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.trtile .hhead .tchip{flex:none}
.trtile .big{font-size:24px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.trtile .sub{color:#C7CEE3}.trtile .sub b{color:#F0B25E;font-weight:600}
.tchip{font-size:11px;font-weight:600;color:#1C2644;background:#F0B25E;border-radius:999px;padding:2px 8px;white-space:nowrap}
.tchg{font-size:12.5px;color:#FFD9A8;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.twx{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}
.twx span{display:inline-flex;align-items:baseline;gap:6px;font-size:12.5px;color:#DCE2F2;background:rgba(255,255,255,.08);border-radius:999px;padding:3px 10px;white-space:nowrap}
.twx b{font-weight:600;color:#fff}.twx span.rough{background:rgba(240,178,94,.22);color:#FFE2B8}
.tile.trtile{text-align:left;font:inherit;cursor:pointer}
.trtile.big .big,.slot.sL .trtile .big{white-space:normal;font-size:30px;line-height:1.1}
.twxl{flex:1;min-height:0;display:flex;flex-direction:column;gap:10px;margin:12px 0 10px}
.twxs{background:rgba(255,255,255,.07);border-radius:18px;padding:12px 16px}.twxs .eb{color:#A9B6D6}
.twxs.rough{background:rgba(240,178,94,.16);box-shadow:inset 0 0 0 1px rgba(240,178,94,.45)}.twxs.rough .eb{color:#F0B25E}
.twxt{font-family:var(--serif);font-size:44px;line-height:1.05;color:#fff;display:flex;align-items:baseline;gap:10px}.twxt small{font-family:var(--sans);font-size:16px;color:#DCE2F2}
.twxhl{font-size:13px;color:#C7CEE3;margin-top:2px}
.twxdl{margin-top:auto;color:#A9B6D6}.twxd{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}
.twxd span{display:flex;flex-direction:column;align-items:center;background:rgba(255,255,255,.05);border-radius:14px;padding:6px 0}
.twxd i{font-style:normal;font-size:11px;letter-spacing:1px;text-transform:uppercase;color:#A9B6D6}.twxd b{font-family:var(--serif);font-weight:400;font-size:24px;color:#fff;line-height:1.1}.twxd small{font-size:12px;color:#A9B6D6}
.tripstory .sc.rough{border-color:#F0B25E;background:rgba(255,236,206,.8)}
.tdays{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px;padding:18px 22px}
.tdays div{display:flex;flex-direction:column;gap:2px}.tdays span{font-size:13px;letter-spacing:1px;text-transform:uppercase;color:var(--mute);font-weight:600}
.tdays b{font-family:var(--serif);font-weight:400;font-size:34px;line-height:1.05}.tdays small{font-size:13.5px;color:var(--mute2)}
.tnote{font-size:17px;line-height:1.5;color:var(--ink);background:rgba(252,248,241,.75);border:1px solid var(--line);border-radius:22px;padding:16px 22px}
.tnote b{display:block;font-size:12px;letter-spacing:1.3px;text-transform:uppercase;color:var(--clay);margin-bottom:4px}
.tlots{display:flex;gap:6px;margin-top:auto}
.tlots span{flex:1;min-width:0;background:rgba(255,255,255,.08);border-radius:12px;padding:5px 7px;font-size:11px;color:#C7CEE3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tlots b{display:block;font-family:var(--serif);font-weight:400;font-size:20px;color:#fff;line-height:1.05}
.tile.dtile{border:0;color:#F3EFE6;gap:6px;background:radial-gradient(120% 100% at 0% 0%,#3D5A3A 0%,#263A26 55%,#18251A 100%)}
.dtile .eb{color:#B8D3A8}
.drow{display:flex;flex-direction:column;gap:3px;min-height:0}
.drow b{font-family:var(--serif);font-weight:400;font-size:21px;line-height:1.08}
.dsub{font-size:12.5px;color:#D3DECB;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.dbtn{display:flex;gap:6px;margin-top:3px}.dbtn .pill{min-height:36px;padding:6px 12px;font-size:13px}
.tile.otile{border:0;color:#F2F6FA;gap:4px;background:radial-gradient(120% 100% at 100% 0%,#4C6E8E 0%,#2B4560 55%,#1A2B3E 100%)}
.otile .eb{color:#BFD6EA}.otile .sub{color:#DCE7F1}
.otile.smoke{background:radial-gradient(120% 100% at 100% 0%,#9A6A3A 0%,#5E4330 55%,#352820 100%)}.otile.smoke .eb{color:#F2CF9E}
.otile.alert{background:radial-gradient(120% 100% at 100% 0%,#5B5F73 0%,#3A3D4C 55%,#25272F 100%)}
.otile.fire{background:radial-gradient(120% 100% at 100% 0%,#B1462A 0%,#6E2A1C 55%,#3A1712 100%)}.otile.fire .eb{color:#FFC2A6}
.oxtra{font-size:12px;color:#E4ECF3;margin-top:auto;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile.ditile{border:0;color:#2B1A12;gap:6px;background:linear-gradient(180deg,#F6E6CC 0%,#EFD3AE 100%)}
.ditile .eb{color:#8A4320}
.dtonight>*{flex:none}
.dtonight{flex:none;display:flex;flex-direction:column;align-items:flex-start;gap:1px;text-align:left;border:0;border-radius:14px;padding:7px 10px;min-height:44px;background:rgba(255,255,255,.55);color:#2B1A12}
.dtonight span{font-size:10.5px;letter-spacing:1.2px;text-transform:uppercase;font-weight:600;color:#A0522D}
.dtonight b{font-family:var(--serif);font-weight:400;font-size:22px;line-height:1.05;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dtonight i{font-style:normal;font-size:12px;font-weight:600;color:#A0522D}
.dtonight.none b{color:#7A6C5E}
.dprep{flex:none;font-size:12.5px;color:#7A3A18;font-weight:600;line-height:1.3}
.dlist{display:flex;flex-direction:column;gap:2px;margin-top:auto}
.dlist span{font-size:13px;color:#4A3426;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dlist i{font-style:normal;display:inline-block;min-width:84px;font-size:11px;letter-spacing:1px;text-transform:uppercase;font-weight:600;color:#A0522D}
.tile.wktile{border:0;gap:6px;color:var(--ink);background:linear-gradient(180deg,#F7E3C8 0%,#F3EADD 100%)}
.wktile .eb{color:var(--clay)}
.wkhead{font-family:var(--serif);font-size:23px;line-height:1.08}
.wkline{font-size:12.5px;color:var(--mute2);line-height:1.35;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wklist{display:flex;flex-direction:column;gap:14px;font-size:24px;line-height:1.4;color:var(--mute2);max-width:1050px}
.wklist div{padding-left:22px;border-left:3px solid var(--clay)}

/* tiles that end up tall (a tall screen, or few tiles): grow the content instead of leaving gaps */
.tile.etile.mini,.tile.mtile.idle,.tile.ptile,.tile.wall,.tile.wtile{container-type:size}
@container (max-height: 250px){.pfoot{display:none}}
@container (max-height: 640px){.htile.big .hwhy{display:none}.htile.big .hsun{display:none}}
@container (min-aspect-ratio: 5/2){
.wtile .wart{width:auto;height:120%;top:-10%;right:auto;left:26%}
.wtile .whrs{position:absolute;right:22px;bottom:18px;width:48%;margin:0;padding:0 0 0 18px;border-top:0;border-left:1px solid rgba(20,36,58,.16);font-size:20px}
.wtile .whrs small{font-size:12px}
.tile.wtile.dark .whrs,.tile.wtile.rain .whrs{border-left-color:rgba(255,255,255,.22)}
.wtile .wbig{font-size:56px}.wtile .wsub{font-size:15px;max-width:44%}
}
.minirack .wcell:nth-child(n+5){display:none}
@container (max-aspect-ratio: 5/4){.minirack{grid-template-rows:1fr 1fr;row-gap:10px}.minirack .wcell:nth-child(n+5){display:flex}}
@container (max-width: 270px){.ehero .enow{flex-direction:column;align-items:flex-start;gap:3px}.ehero{align-items:flex-start}}
}
@container (min-height: 330px){
.ehero .enow{flex-direction:column;align-items:flex-start;gap:4px}.ehero{align-items:flex-start}.enow b{font-size:46px}.enow span{font-size:13px}
.mflow,.esun{display:none}.echart.mini{flex:none;height:26%;margin-top:auto}.estats{display:grid}.tile.etile.mini{padding-bottom:6px}.enow span{font-size:13px}
.mrow2{flex-direction:column;align-items:flex-start;text-align:left;gap:16px;margin-top:12px}.mrow2 .mtxt{align-items:flex-start;width:100%}.mart2{width:min(70%,180px);height:auto;aspect-ratio:1;margin-right:24%}.mart2 .mrec{width:94%;height:94%}.mrow2>.mrec{width:min(78%,180px);height:auto;aspect-ratio:1}.mtype{padding:16px;gap:6px}.mtype b{font-size:24px}.mtype i{font-size:10px}.mcov{border-radius:12px}.mtile.idle .midle{align-items:flex-start}.mtile.idle .mpicks{justify-content:flex-start}.mtile.idle .magain{align-self:flex-start}
.mtile.idle .mtitle{font-size:30px}.mtile.idle .msub{font-size:14px}.mpicks{height:30px}
}
@container (min-height: 420px){
.prows{justify-content:center}.prow2{grid-template-columns:22px minmax(0,1fr) 38% 44px;font-size:17px;line-height:24px;gap:10px}
.prow2 .pb{height:10px;border-radius:5px}.prow2 .pb i{border-radius:5px}
}
@container (min-height: 220px){
.mtile.idle .mrow2{flex:1 1 0;min-height:0;flex-direction:column;align-items:center;text-align:center;gap:10px;margin-top:10px}
.mtile.idle .mart2{flex:1 1 0;min-height:56px;width:auto;height:auto;max-width:70%;aspect-ratio:1;margin-right:0;transform:translateX(-15%)}
.mtile.idle .mart2 .mrec{width:94%;height:94%;top:3%;left:30%}
.mtile.idle .mrow2>.mrec{flex:1 1 0;min-height:56px;width:auto;height:auto;aspect-ratio:1}
.mtile.idle .mrow2 .mtxt{flex:none;width:100%;align-items:center}
.mtile.idle .midle{margin-top:12px;align-items:flex-start}
.mtile.idle .mtitle{font-size:24px}
.mtile.idle .mpicks{display:none}
.mtile.idle .midle{align-items:stretch}.mtile.idle .magain{align-self:stretch;justify-content:center;position:relative;padding:4px 18px}.mtile.idle .magain .mplay{position:absolute;left:4px;top:50%;transform:translateY(-50%)}.mtile.idle .magain{min-height:42px}
}

/* ---- the cellar tile ---- */
.vdot{display:inline-block;width:7px;height:7px;border-radius:50%;margin-right:5px;vertical-align:1px}.vdot.red{background:#8E2236}.vdot.rose{background:#E99AA6}.vdot.white{background:#E8D58C}
.tile.wall.vc{flex-direction:row;align-items:stretch;gap:16px;padding:14px 18px 14px 14px;background:radial-gradient(120% 100% at 0% 0%,#5A1F2B 0%,#35121C 55%,#1F0A10 100%);color:#F7E6E8}
.varch{position:relative;flex:none;width:36%;border-radius:999px 999px 18px 18px;background:radial-gradient(90% 70% at 50% 30%,#FFF6EC,#F1DDCF);display:flex;align-items:flex-end;justify-content:center;padding:10% 0 6%;overflow:hidden;box-shadow:0 0 30px rgba(240,178,94,.18)}
.varch .vimg{height:100%;max-width:90%;object-fit:contain;mix-blend-mode:multiply}.varch .vimg.drawn{height:100%;display:flex;align-items:flex-end}.varch .vimg.drawn svg{height:100%;width:auto}
.vside{flex:1;min-width:0;display:flex;flex-direction:column;justify-content:center;gap:6px;text-align:left}.vc .eb{color:#F0B25E}
.vname{font-family:var(--serif);font-size:clamp(22px,9cqh,32px);line-height:1.05;color:#FFF4F0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.vwhy{font-size:13px;color:#E7AEB6}
.vbar{display:flex;gap:3px;height:8px;margin-top:8px}.vbar i{border-radius:4px}.vbar .red{background:#B23A4E}.vbar .rose{background:#E99AA6}.vbar .white{background:#E8D58C}
.vkeys{display:flex;gap:10px;font-size:11.5px;color:#E3C9CC}.vkeys .vdot.red{background:#B23A4E}
.vtot{font-size:12px;color:#BFA3A7;margin-top:2px}

/* ---- a story opened on the phone: a full-screen sheet ---- */
.pstory{position:fixed;inset:0;z-index:60;overflow-y:auto;-webkit-overflow-scrolling:touch;color:var(--ink)}
.pstory.dark{color:#F3EDE3}
.pclose{position:fixed;top:12px;right:12px;z-index:62;box-shadow:0 2px 10px rgba(0,0,0,.12);min-height:44px;padding:0 16px;border-radius:999px;border:1px solid rgba(0,0,0,.12);background:rgba(252,248,241,.92);font:inherit;font-size:15px;font-weight:600;color:var(--ink);cursor:pointer}
.pstory .shead>.pik{display:none}.pstory .story{padding:66px 18px 40px!important;gap:16px!important;justify-content:flex-start!important;min-height:auto}
.pstory .h1{font-size:30px!important;line-height:1.1;max-width:none!important}
.pstory .shead{gap:12px;align-items:flex-start}.pstory .shead .pik{width:52px!important;height:52px!important;flex:none}
.pstory .kicker{font-size:11px;letter-spacing:1.3px}
.pstory .cards4,.pstory .hbody,.pstory .hsmaps,.pstory .hcards{grid-template-columns:1fr!important}
.pstory .sc{padding:14px 16px}.pstory .sc .big{font-size:28px}.pstory .sc .sub{font-size:14px}
.pstory .tdays{grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;padding:12px}.pstory .tdays b{font-size:22px}.pstory .tdays small{font-size:11px}.pstory .tdays span{font-size:11px}
.pstory .tnote{font-size:15px;padding:14px 16px}
.pstory .wklist{font-size:17px;gap:12px}.pstory .wklist div{padding-left:14px}
.pstory .hsmap{min-height:260px}

.nmore{display:block;width:100%;margin-top:6px;padding:9px 0 2px;border:0;border-top:1px solid var(--line);background:none;font:inherit;font-size:13.5px;font-weight:600;color:var(--clay);text-align:left;cursor:pointer}
.now .empty small{display:block;margin-top:6px;font-size:13px;color:var(--mute)}
.calstale{margin-top:6px;font-size:12px;color:var(--mute)}

/* ---- energy: the house in the middle ---- */
.hflow{display:grid;grid-template-columns:minmax(0,1fr) 72px minmax(0,1.1fr) 72px minmax(0,1fr);grid-template-rows:auto 44px auto;align-items:center;justify-items:center;color:#F3EDE3}
.hn{display:flex;flex-direction:column;align-items:center;gap:2px;min-width:150px;padding:14px 18px;border-radius:var(--r-inner);background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);text-align:center}
.hn .ico{opacity:.9;margin-bottom:2px}.hn .hk{font-size:11px;letter-spacing:1.3px;text-transform:uppercase;font-weight:700;color:#A9B6C8}
.hn b{font-family:var(--serif);font-weight:400;font-size:34px;line-height:1.05;color:#fff;font-variant-numeric:tabular-nums}.hn .hs{font-size:13px;color:#C9D3DE}
.hn.dim{opacity:.55}
.h-sun{grid-column:3;grid-row:1;background:rgba(255,200,97,.10);border-color:rgba(255,200,97,.25)}.h-sun .ico{color:#FFC861}
.h-bat{grid-column:1;grid-row:3;background:rgba(142,219,154,.08);border-color:rgba(142,219,154,.22)}.h-bat .ico{color:#8EDB9A}
.h-home{grid-column:3;grid-row:3;min-width:190px;padding:18px 22px;background:rgba(255,255,255,.11);border-color:rgba(255,255,255,.2)}.h-home b{font-size:42px}
.h-grid{grid-column:5;grid-row:3;background:rgba(143,194,240,.08);border-color:rgba(143,194,240,.22)}.h-grid .ico{color:#8FC2F0}
.hl{position:relative;display:flex;align-items:center;justify-content:center}
.hl i{display:block;background-image:linear-gradient(90deg,rgba(255,255,255,.22) 50%,transparent 0);background-size:8px 2px;height:2px;width:100%}
.l-sun{grid-column:3;grid-row:2;height:100%;width:2px}.l-sun i{width:2px;height:100%;background-image:linear-gradient(180deg,rgba(255,255,255,.22) 50%,transparent 0);background-size:2px 8px}
.l-bat{grid-column:2;grid-row:3;width:100%}.l-grid{grid-column:4;grid-row:3;width:100%}
.hl.on i{background-image:none;background:var(--hc);box-shadow:0 0 8px var(--hc)}
.l-sun{--hc:#FFC861}.l-bat{--hc:#8EDB9A}.l-grid{--hc:#8FC2F0}
.hl em{position:absolute;font-style:normal;font-size:22px;font-weight:700;line-height:1;color:var(--hc);text-shadow:0 0 6px rgba(0,0,0,.4)}
/* arrows point toward the house (in) or away from it (out) */
.l-bat em.in{transform:none}.l-bat em.out{transform:scaleX(-1)}.l-grid em.in{transform:scaleX(-1)}.l-grid em.out{transform:none}.l-sun em.in{transform:rotate(90deg)}
.edaily{display:flex;gap:12px}.edaily div{flex:1;display:flex;flex-direction:column;gap:2px;padding:12px 16px;border-radius:var(--r-inner);background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08)}
.edaily b{font-family:var(--serif);font-weight:400;font-size:28px;color:#fff;font-variant-numeric:tabular-nums}.edaily b small{font-family:var(--sans);font-size:13px;color:#C9D3DE}.edaily span{font-size:13px;color:#A9B6C8}
.ebig{gap:14px!important}

.emid .ebchart{grid-column:1 / -1;min-height:0;height:100%}.emid{flex:1;min-height:0;grid-template-rows:auto minmax(140px,1fr);display:grid;grid-template-columns:minmax(0,1.9fr) minmax(220px,.8fr);gap:18px;align-items:stretch}
.edaily.col{flex-direction:column;gap:10px}.edaily.col div{justify-content:center}
.emid .hflow{grid-template-rows:auto 26px auto;grid-template-columns:minmax(0,1fr) 56px minmax(0,1.1fr) 56px minmax(0,1fr);padding:6px 0}
.emid .hn{min-width:0;width:100%;padding:10px 12px}.emid .hn b{font-size:28px}.emid .h-home b{font-size:34px}.emid .h-sun{width:auto;min-width:150px}

/* ---- travel: leave time first ---- */
.tleave{font-family:var(--serif);font-size:clamp(30px,8cqw,44px);line-height:1.02;color:#F5C48A;margin-top:4px}
.trtile{container-type:inline-size}
.troute{display:flex;align-items:flex-start;gap:6px;margin:10px 0 4px}
.trstop{display:flex;flex-direction:column;min-width:0}.trstop b{font-family:var(--serif);font-weight:400;font-size:26px;line-height:1;color:#fff}
.trstop span{font-size:13px;font-weight:600;color:#E5E9F4;font-variant-numeric:tabular-nums}.trstop small{font-size:11px;color:#A9B6D6}
.trline{flex:1;min-width:16px;display:flex;align-items:center;gap:4px;margin-top:8px;color:#A9B6D6}.trline::before{content:"";flex:1;border-top:1px solid rgba(169,182,214,.28)}
.tfoot{display:flex;justify-content:space-between;gap:10px;margin-top:auto;padding-top:8px;font-size:12px;color:#A9B6D6;border-top:1px solid rgba(255,255,255,.1)}
.tfoot span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hl em{display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:var(--hc);color:#0F1720!important;font-size:17px!important;text-shadow:none!important}

.tshead{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:28px;align-items:end;background:#253451;color:#fff;border-radius:var(--r-card);padding:26px 30px}
.tshead .tsleave{color:#F5C48A;font-size:60px}.tshead .tssub{font-size:16px;color:#C7CEE3;margin-top:4px}.tshead .kicker{color:#A9B6D6!important}
.tshead .troute{margin:0}.tshead .trstop b{font-size:34px}
.tsfoot{display:flex;justify-content:space-between;gap:16px;font-size:14px;color:var(--mute);flex-wrap:wrap}
.pstory .tshead{grid-template-columns:1fr;padding:18px}.pstory .tshead .tsleave{font-size:40px!important}.pstory .tshead .trstop b{font-size:24px}
.tpack{font-size:14px;line-height:1.4;color:#E5E9F4;background:rgba(255,255,255,.06);border-radius:14px;padding:10px 14px}.tpack b{display:block;font-size:11px;letter-spacing:1.2px;text-transform:uppercase;color:#F5C48A;margin-bottom:3px}

/* ---- the week: a household newspaper ---- */
.wkstory{gap:18px!important}.wkh{font-size:54px!important;max-width:1100px}
.wkstrip{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:10px}
.wkd{display:flex;flex-direction:column;align-items:center;gap:4px;padding:14px 6px;border-radius:16px;background:var(--card);border:1px solid var(--line)}
.wkd span{font-size:12px;letter-spacing:1.3px;text-transform:uppercase;font-weight:700;color:var(--mute)}.wkd b{font-family:var(--serif);font-weight:400;font-size:36px;line-height:1}
.wkd i{font-style:normal;font-size:12.5px;color:var(--mute);height:18px;display:flex;align-items:center}
.wkd.on{background:#FFF6EA;border-color:#E9C9A6}.wkd.on i{color:var(--clay);font-weight:600}
.wkd.fl{background:var(--clay);border-color:var(--clay);color:#fff}.wkd.fl span,.wkd.fl i{color:#FBE7D3}
.wkhl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 28px}
.wkhl div{display:flex;gap:12px;align-items:flex-start;padding:12px 0;border-bottom:1px solid var(--line);font-size:17px;line-height:1.4;color:var(--mute2)}
.wkhl .ico{color:var(--clay);flex:none;margin-top:2px}.wkhl b{display:block;color:var(--ink);font-weight:600}
.pstory .wkh{font-size:30px!important}.pstory .wkstrip{gap:4px}.pstory .wkd{padding:8px 2px;border-radius:10px}.pstory .wkd b{font-size:22px}.pstory .wkd span{font-size:10px;letter-spacing:.5px}.pstory .wkd i{font-size:10px}
.pstory .wkhl{grid-template-columns:1fr}.pstory .wkhl div{font-size:15px}
.wkpik{margin-top:4px;padding:16px 22px;border-radius:18px;background:var(--card);border:1px solid var(--line);display:flex;flex-direction:column;gap:6px}.wkpik .eb{color:var(--clay)}.wkpik p{margin:0;font-family:var(--serif);font-size:20px;line-height:1.35;color:var(--ink)}.pstory .wkpik p{font-size:16px}

/* ---- phone: utility first ---- */
.ph-feat{display:flex;min-height:300px;border-radius:var(--r-card);overflow:hidden}.ph-feat>*{flex:1}
.ph-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.pc{all:unset;box-sizing:border-box;position:relative;display:flex;flex-direction:column;gap:4px;min-height:128px;padding:14px 14px 12px;border-radius:20px;background:var(--card);border:1px solid var(--line);color:var(--ink);cursor:pointer;overflow:hidden;-webkit-tap-highlight-color:transparent}
.pc:focus-visible{outline:2px solid var(--clay);outline-offset:2px}
.pc .eb{display:flex;align-items:center;gap:6px;font-size:11px}.pc .eb .ico{color:var(--clay)}
.pc .pcbig{all:unset;font-family:var(--serif);font-weight:400;font-size:40px;line-height:1;margin-top:auto}.pc .pcbig small{font-family:inherit;font-size:20px;color:var(--mute)}
.pc .pcsub{font-size:13px;line-height:1.3;color:var(--mute);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.pc-in{background:#1F2636;border-color:#1F2636;color:#F4EEE4}.pc-in .eb,.pc-in .pcsub{color:#AEB7C8}.pc-in .eb .ico{color:#F0B25E}
.pc-in.heat{background:linear-gradient(160deg,#3A2A26,#1F2636)}.pc-in.cool{background:linear-gradient(160deg,#20344A,#1F2636)}
.pcrow{display:flex;align-items:center;justify-content:space-between;margin-top:auto}.pcrow .pcbig{cursor:pointer;margin:0}
.pcn{all:unset;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;font-size:22px;background:rgba(255,255,255,.1);color:#F4EEE4;cursor:pointer}
.pc-out{background:linear-gradient(170deg,#DCE7F2,#F2F0EA)}.pc-out.warn{background:linear-gradient(170deg,#F6DFC6,#F6EEE2)}
.pc-li.on{background:linear-gradient(165deg,#5A4527,#2F2619);border-color:#3A2F20;color:#FBEFD8}.pc-li.on .eb,.pc-li.on .pcsub{color:#E6CFA6}.pc-li.on .eb .ico{color:#F5C46A}
.pc-en{background:#0F1720;border-color:#0F1720;color:#EEF2F6}.pc-en .eb,.pc-en .pcsub{color:#9AA8B6}.pc-en .eb .ico{color:#F5C46A}.pc-en .pcbig small{color:#9AA8B6}
.pcbat{position:absolute;top:12px;right:14px;display:flex;align-items:center;gap:6px;font-size:12px;font-weight:600;color:#9FD3A2}
.pcbat i{position:relative;width:12px;height:22px;border-radius:3px;border:1.5px solid #6FBF73;overflow:hidden}.pcbat i::before{content:"";position:absolute;left:0;right:0;bottom:0;height:var(--p);background:#6FBF73;opacity:.85}
.pc-wide .mpicks{display:none}
.pc-wide{grid-column:1/-1;padding:0;min-height:0;border:none;background:none;display:flex;cursor:default}.pc-wide>*{flex:1;min-height:180px}
.pc-pl{background:linear-gradient(165deg,#2F4A33,#1E3324);border-color:#1E3324;color:#EEF3E6}.pc-pl .eb,.pc-pl .pcsub{color:#B9CDB0}.pc-pl .eb .ico{color:#A8D58C}.pc-pl.warn{background:linear-gradient(165deg,#6A4A22,#3C2B17)}
.ph-grid.odd .pc-en{grid-column:1/-1}
.pcn{flex:none}.pcrow{gap:4px}.pcrow .pcbig{min-width:0;text-align:center;flex:1}
.ph-feat .tfoot{flex-direction:column;align-items:flex-start;gap:2px;white-space:normal}.ph-feat .tfoot>*{white-space:normal;overflow:visible}
.lhead{display:flex;align-items:center;gap:14px}.lhtx{min-width:0;display:flex;flex-direction:column;gap:8px}
.halo.sm{width:96px;height:96px;margin:0}.halo.sm .pikbtn svg{width:84px;height:84px}
.home.busy .clock b{font-size:50px}
.plhead{display:none;position:relative;flex-direction:column;gap:6px;margin-top:10px}.plhead b{font-family:var(--serif);font-weight:400;font-size:38px;line-height:1.05;color:#F4F8EE}.plhead span{font-size:15px;color:#B9CDB0;line-height:1.35}
@container (min-height: 560px){.ptile .plhead{display:flex}.ptile .prows{justify-content:flex-end;padding-bottom:6px}}

/* ---- hybrid home (prototype): sized by what matters ---- */
.home.hy .halo.big{width:212px;height:212px}.home.hy .halo.big .pikbtn svg{width:190px;height:190px}
.home.hy.roomy .halo{margin:auto 0}.home.hy.roomy .panel.now{flex:none}.home.hy.roomy .panel.now .rows{flex:none}
.hyg{display:grid;grid-template-columns:minmax(0,2.45fr) minmax(0,1.55fr) minmax(0,1fr);gap:14px;min-height:0}
.hyf,.hym{display:flex;flex-direction:column;gap:14px;min-height:0;min-width:0}
.hyw{display:flex;min-height:0;min-width:0}.hyw>.slot{flex:1}
.hystrips{display:flex;gap:14px;flex:none}.hystrips>.hys{flex:1;min-width:0}
.hystack{display:flex;flex-direction:column;gap:12px;flex:none}
.hys{all:unset;box-sizing:border-box;position:relative;overflow:hidden;display:flex;align-items:center;gap:14px;height:76px;padding:0 16px 0 12px;border-radius:20px;cursor:pointer;color:#FFF8F0;-webkit-tap-highlight-color:transparent}
.hys:focus-visible{outline:2px solid var(--clay);outline-offset:2px}
.hys .eb{font-size:10.5px;letter-spacing:1.3px;color:rgba(255,240,225,.78);display:flex;align-items:center;gap:5px}
.hytx{position:relative;display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}.hytx b{font-weight:500;font-size:16.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hyx{position:relative;font-style:normal;font-size:26px;line-height:1;opacity:.75}
.hyart{position:relative;flex:none;width:52px;height:52px;display:grid;place-items:center}
.hyart.arch{width:42px;height:56px;border-radius:21px 21px 8px 8px;background:linear-gradient(180deg,#FBF1E6,#EBD9C9);overflow:hidden;box-shadow:0 2px 10px rgba(0,0,0,.25)}.hyart.arch img{width:100%;height:100%;object-fit:cover}.hyart.arch svg{height:52px;width:auto}
.hyart.plane{border-radius:50%;background:rgba(245,196,138,.16);color:#F5C48A}
.s-cellar{background:radial-gradient(ellipse at 20% 30%,#6A3038 0%,#4A2228 55%,#2E1519 100%)}
.s-hikes{background:linear-gradient(100deg,#E7A66C 0%,#C27652 45%,#6E5468 100%)}.s-hikes .ridge{position:absolute;left:0;right:0;bottom:0;width:100%;height:70%;opacity:.8}
.s-hikes .hyart svg{width:52px;height:40px}
.s-ahead{background:linear-gradient(120deg,#2F416A 0%,#253451 55%,#1C2741 100%)}
.s-dinners{background:linear-gradient(120deg,#7A5A34,#4D3E2A)}
.home.hy .ptile .plhead{display:flex}.home.hy .hym .ptile .plhead b{font-size:32px}.home.hy .hym .ptile .plhead span{font-size:14px}
.home.hy .hym .ptile .prows{justify-content:space-evenly;gap:0}.home.hy .hym .ptile .pfoot{display:none}.home.hy .hym .ptile .plhead{margin-top:2px;gap:2px}.home.hy .hym .ptile .prow2{font-size:15px;line-height:20px}
.home.hy .f-hikes .htile.big{gap:8px;padding:18px 20px}.home.hy .f-hikes .htile.big .hopen{padding:10px 8px 10px 16px}.home.hy .f-hikes .hmapw{margin:8px 0 6px}.home.hy .f-hikes .hh1{font-size:34px}
.home.hy .hym .estats span{font-size:11px}.home.hy .hym .estats b{font-size:20px}
.home.hy .hym .estats.wide{grid-template-columns:repeat(3,minmax(0,1fr))}
.home.hy .f-hikes .hmain>b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:26px}
/* hybrid: the travel hero */
.home.hy .f-trip.hero .trtile{padding:22px 26px 16px;gap:10px;background:radial-gradient(120% 90% at 85% 0%,#33467A 0%,#253451 45%,#1B2640 100%)}
.home.hy .f-trip.hero .tleave{font-size:80px;line-height:.95;letter-spacing:-.5px}
.home.hy .f-trip.hero .sub{font-size:15px;color:#C9D2E8}
.trart{position:relative;flex:1 1 0;min-height:130px;margin:0 -26px}.trsky{position:absolute;inset:0;width:100%;height:100%}
.trpt{position:absolute;transform:translate(-50%,-7px);display:flex;flex-direction:column;align-items:center;text-align:center;color:#F2F0EA;white-space:nowrap}
.trpt i{width:12px;height:12px;border-radius:50%;background:#F5C48A;box-shadow:0 0 0 5px rgba(245,196,138,.18),0 0 18px rgba(245,196,138,.5);margin-bottom:8px}
.trpt b{font-family:var(--serif);font-weight:400;font-size:30px;line-height:1}.trpt span{font-size:14px;font-weight:600;margin-top:3px}.trpt small{font-size:12px;color:#A9B6D6}
.trpt.first{transform:translate(-22%,-7px);align-items:flex-start;text-align:left}.trpt.first i{margin-left:12px}.trpt.last{transform:translate(-78%,-7px);align-items:flex-end;text-align:right}.trpt.last i{margin-right:12px}
.home.hy .f-trip.hero .twxl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;flex:none;min-width:0}.home.hy .f-trip.hero .twxs{min-width:0}.home.hy .f-trip.hero .twxs .eb{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block}.home.hy .f-trip.hero .tpack{grid-column:1/-1}
.home.hy .f-trip.hero .twxdl,.home.hy .f-trip.hero .twxd{display:none}
.tile.wkmini{all:unset;box-sizing:border-box;flex:1;display:flex;flex-direction:column;gap:8px;padding:16px 18px;border-radius:24px;cursor:pointer;background:linear-gradient(170deg,#FCF8F0,#F5ECDD);border:1px solid var(--line);color:var(--ink)}
.wkmini .eb{color:var(--clay)}.wkmh{font-family:var(--serif);font-weight:400;font-size:22px;line-height:1.15}
.wkms{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px;margin-top:auto}
.wkmd{display:flex;flex-direction:column;align-items:center;gap:1px;padding:7px 0 6px;border-radius:12px;background:#fff;border:1px solid #EDE2D2}
.wkmd i{font-style:normal;font-size:10px;font-weight:700;color:var(--mute)}.wkmd b{font-family:var(--serif);font-weight:400;font-size:20px;line-height:1.05}
.wkmd em{height:12px;display:flex;gap:2px;align-items:center;color:var(--clay)}.wkmd u{width:4px;height:4px;border-radius:50%;background:var(--clay)}
.wkmd.today{border-color:var(--clay)}.wkmd.fl{background:var(--clay);border-color:var(--clay);color:#fff}.wkmd.fl i,.wkmd.fl em{color:#FBE7D3}
.home.hy .hyf .trtile:not(.big) .trart{min-height:150px;flex:1 0 150px}.home.hy .hyf .trtile:not(.big){gap:8px}.home.hy .hyf .trtile:not(.big) .tpack{padding:8px 14px;font-size:13.5px}
.wkmini .wkms{margin-top:auto}.tile.wkmini{gap:6px;padding:14px 16px}
.home.hy .f-hikes .htile.big{padding-bottom:14px}.home.hy .f-hikes .hrows{gap:6px}
.home.hy .f-hikes .hmapw{contain:size;min-height:80px}

/* ===== editorial art direction (hybrid home) ===== */
.home.hy{background:#F1E9DC;color:#41362D}
.home.hy::after{content:"";position:absolute;inset:0;pointer-events:none;opacity:.5;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.83' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Cpath fill='%23fff' filter='url(%23n)' opacity='.10' d='M0 0h180v180H0z'/%3E%3C/svg%3E");mix-blend-mode:multiply;filter:invert(1) opacity(.18)}
.home.hy .clock b{font-size:56px;letter-spacing:-2.5px}
.home.hy .bubble,.home.hy .panel.now{background:#FAF5EA;border:1px solid #E4D8C6;box-shadow:none}
.home.hy .bubble .who span,.home.hy .panel.now .phead .eb{display:flex;align-items:center;gap:8px;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#956B4D}
.home.hy .bubble .who span::before,.home.hy .panel.now .phead .eb::before{content:"";width:13px;height:1px;background:currentColor;opacity:.8}
.home.hy .panel.now .phead .eb .ico{display:none}
.home.hy .bubble .line{font-size:24px;line-height:1.15}
.home.hy .nrow.next{background:#EEE1CB;border-radius:10px;border-color:transparent}.home.hy .nrow.next .nmain{padding-left:8px}
.hyg.ed-on{grid-template-columns:minmax(0,1.55fr) minmax(0,1fr) 186px}
.hyr{display:flex;flex-direction:column;gap:12px;min-height:0;min-width:0}
.hyed{display:flex;min-height:0;min-width:0;border-radius:22px;position:relative}.hyed>*{flex:1;min-width:0}
.ed{all:unset;box-sizing:border-box;position:relative;isolation:isolate;overflow:hidden;display:flex;flex-direction:column;gap:9px;padding:20px 21px;border-radius:22px;color:#FFF4E7;cursor:pointer;min-width:0;min-height:0;font-family:var(--sans);-webkit-tap-highlight-color:transparent}
.ed::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;opacity:.38;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.83' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Cpath fill='%23fff' filter='url(%23n)' opacity='.10' d='M0 0h180v180H0z'/%3E%3C/svg%3E");mix-blend-mode:soft-light}
.ed:focus-visible{outline:2px solid #B85E32;outline-offset:2px}
.edeb{font-size:11px;font-weight:700;line-height:1.25;letter-spacing:1.5px;text-transform:uppercase;display:flex;align-items:center;gap:8px}
.edeb::before{content:"";width:13px;height:1px;background:currentColor;opacity:.8;flex:none}
.edlb{font-size:9.5px;font-weight:700;letter-spacing:1.1px;text-transform:uppercase;opacity:.92}
.edh{margin:0;font-family:var(--serif);font-weight:400;font-size:39px;line-height:1.03;letter-spacing:-1.1px}.edh em{font-style:italic}
.edh.big{font-size:40px}.edh.mid{font-size:24px;letter-spacing:-.6px}
.eds{margin:0;font-size:14px;line-height:1.35;opacity:.9}
.edrule{height:1px;background:currentColor;opacity:.22;flex:none}
.edfoot{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:auto;font-size:12px;opacity:.92}
.edserif{font-family:var(--serif);font-weight:400;letter-spacing:-.5px}
.edread{font-family:var(--serif);font-weight:400;font-size:52px;line-height:1;letter-spacing:-1.5px}.edread small{font-size:21px;letter-spacing:0}
.ed .num{font-variant-numeric:tabular-nums}
.edrow{display:flex;align-items:flex-start;justify-content:space-between;gap:10px}
/* plants */
.edplant{background:radial-gradient(ellipse at 100% 4%,#71856C 0%,transparent 72%),linear-gradient(150deg,#415D47,#2E4939);color:#F4EFDF}
.edplant .edeb{color:#E0E9CA}
.edleaf{position:absolute;right:-20px;top:10px;width:164px;height:196px;z-index:0!important;opacity:.18}
.edsprigs{display:flex;justify-content:space-between;gap:4px;padding:2px 0;margin-top:auto}.edsprig{width:27px;height:40px}
.edplant .edrule+.edfoot{margin-top:0}
.edbars{display:flex;flex-direction:column;gap:7px}
.edbar{display:grid;grid-template-columns:minmax(0,1fr) 44% 34px;align-items:center;gap:10px;font-size:13px}
.edbar:has(.edmini){grid-template-columns:minmax(0,1fr) 38% 34px auto}
.edtrack{height:5px;background:rgba(184,199,169,.26);border-radius:4px;position:relative}.edtrack i{display:block;height:5px;border-radius:4px;background:#C3D5A6}.edtrack b{position:absolute;top:-3px;width:1px;height:11px;background:#F1D1A0}
.edbar .num{text-align:right}.edbar.dry{color:#F7D7A8}.edbar.dry .edtrack i{background:#EFB97A}.edbar.off{opacity:.55}
.edpill{all:unset;cursor:pointer;background:#F1D5AC;color:#5A3F28;font-weight:700;font-size:12.5px;border-radius:30px;padding:0 16px;height:38px;display:inline-flex;align-items:center}
.edmini{all:unset;cursor:pointer;font-size:11px;padding:4px 9px;border-radius:20px;background:rgba(241,213,172,.25)}
/* hikes */
.edhike{background:radial-gradient(ellipse at 6% 0%,#EAC4A0 0%,transparent 55%),linear-gradient(145deg,#C58D69 0%,#B4785F 50%,#816977 100%);color:#342C27}
.edhike .edeb{color:#6B4636}
.edmap{flex:1 1 0;min-height:100px;contain:size;margin:4px 0 2px;border-radius:14px;overflow:hidden;box-shadow:0 0 0 1px #F6EAD3}
.edtrails{display:flex;flex-direction:column;flex:none}
.edtrail{display:flex;align-items:center;gap:10px;padding:9px 0;border-top:1px solid rgba(94,65,55,.29)}
.edto{all:unset;cursor:pointer;flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.edto b{font-family:var(--serif);font-weight:400;font-size:22px;letter-spacing:-.6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.edtrail.p .edto b{font-size:27px}
.edto span{font-size:13px;opacity:.85}.edtrail:not(.p){opacity:.8}
.edtag{font-size:12px;border-radius:30px;background:#F1D5AC;color:#63452D;padding:7px 11px;white-space:nowrap;font-weight:700}
.eddid{all:unset;cursor:pointer;position:relative;width:32px;height:32px;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(52,44,39,.35);display:grid;place-items:center;font-size:13px;flex:none}.eddid::after,.edbtn::after{content:"";position:absolute;inset:-7px}
/* cellar */
.edwine{background:radial-gradient(ellipse at 8% 20%,#95616B 0%,transparent 60%),linear-gradient(135deg,#71434E,#512B37);color:#F9E9DC;flex-direction:row;align-items:center;gap:22px}
.edwine .edeb{color:#F1C3A5}
.edarch{flex:none;width:112px;height:100%;max-height:168px;border-radius:60px 60px 12px 12px;background:linear-gradient(180deg,#FBF1E6,#EBD9C9);overflow:hidden;display:grid;place-items:center;box-shadow:0 0 40px rgba(255,214,190,.18)}
.edarch img{width:100%;height:100%;object-fit:cover}.edarch svg{height:88%;width:auto}
.edwtx{display:flex;flex-direction:column;gap:6px;min-width:0}.edwine .edh{font-size:34px}
.edname{margin:0;font-size:15px}.edmeta{margin:0;font-size:12px;opacity:.82}
/* energy */
.edenergy{background:radial-gradient(ellipse at 12% 0%,#50667B 0%,transparent 72%),linear-gradient(135deg,#35495C,#233649);color:#F5EEE4}
.edenergy .edeb{color:#D5E0E5}
.edbat{display:flex;flex-direction:column;align-items:center;gap:3px;font-size:11px}.edbat svg{width:22px;height:42px}
.edchart{flex:none;margin-top:auto}.edspark{width:100%;height:62px;display:block}
.edaxis{display:flex;justify-content:space-between;font-size:10px;opacity:.75}
.edstats{display:flex;gap:10px}.edstats span{flex:1;min-width:0;font-size:10.5px;display:flex;flex-direction:column;color:#C7D4DC}.edstats b{font-family:var(--serif);font-weight:400;font-size:21px;letter-spacing:-.5px;color:#F5EEE4;white-space:nowrap}
/* travel */
.edtrip{background:radial-gradient(ellipse at 5% 0%,#637B94 0%,transparent 68%),linear-gradient(150deg,#405873,#2E4059);color:#F8EEE1}
.edtrip .edeb{color:#DBE4EA}
.edleave{color:#FFE0AE;font-size:46px;letter-spacing:-1.5px}.edtrip.big .edleave{font-size:68px;letter-spacing:-2.3px;margin-top:6px}
.edtrip.big{gap:12px;padding:24px 26px}
.edroutew{flex:1 1 0;min-height:104px;display:flex;align-items:center}.edroute{width:100%;height:100%;max-height:210px}
.edrc{font-family:var(--serif);font-size:26px;fill:#F5EEE1}.edrt{font-family:var(--sans);font-size:13px;fill:#E0E8EC}.edrw{font-family:var(--sans);font-size:12px;fill:#B9C7D3}
.eddests{display:flex}.eddest{flex:1;display:flex;flex-direction:column;gap:3px}.eddest+.eddest{border-left:1px solid rgba(219,230,237,.27);padding-left:18px}
.eddest b{font-family:var(--serif);font-weight:400;font-size:36px;line-height:1}.eddest>span:last-child{font-size:14px}.eddest .edeb{color:#DBE4EA;font-size:10.5px}
.edpack{border-left:2px solid #E6BC88;padding:4px 0 4px 12px;font-size:14px;line-height:1.35}.edpack span{display:block;font-size:10px;font-weight:700;letter-spacing:1.3px;text-transform:uppercase;color:#F5D0A1;margin-bottom:2px}
.edtfoot{margin:0;font-size:12px;opacity:.78}.edalert{margin:0;font-size:13px;color:#FFD2A6}
.edahead{background:radial-gradient(ellipse at 10% 0%,#6F86A0 0%,transparent 70%),linear-gradient(150deg,#4A6283,#30445D);color:#F4EEE6;justify-content:center}
.edahead .edeb{color:#DBE4EA}.edahead .edeb::before{display:none}.edahead b{font-size:28px}.edchev{position:absolute;right:20px;top:50%;font-style:normal;font-size:22px;opacity:.7;transform:translateY(-50%)}
/* week */
.edweek{background:#FAF5EA;box-shadow:inset 0 0 0 1px #E4D8C6;color:#46382C;justify-content:center}.edweek::before{display:none}
.edweek .edeb{color:#956B4D}.edweek .edrule{opacity:.18}
.eddays{display:flex;justify-content:space-between}.edday{flex:1;text-align:center;display:flex;flex-direction:column;align-items:center;font-size:10.5px;padding-bottom:4px;border-bottom:2px solid transparent}
.edday b{font-family:var(--serif);font-weight:400;font-size:20px;line-height:1.2}.edday u{text-decoration:none;font-size:10px;color:#A66D49;height:12px;line-height:12px}.edday.fl{color:#A66D49;border-color:#A66D49}
/* utilities (right rail) */
.hyr .ed{padding:15px 16px;gap:7px}
.hyr>.r-inside,.hyr>.r-out,.hyr>.r-music{flex:none}.hyr>.r-lights{flex:1}
.hyg.playing .hyr>.r-music{flex:1.25}.hyg.playing .hyr>.r-lights{flex:.8}
.edinside{background:linear-gradient(145deg,#4A5666,#2F3C50)}.edinside.heat{background:linear-gradient(145deg,#6B5249,#3A3448)}.edinside.cool{background:linear-gradient(145deg,#4A6478,#2F3C50)}
.edctl{display:flex;align-items:center;justify-content:space-between}
.edbtn{all:unset;cursor:pointer;position:relative;width:30px;height:30px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.35);border-radius:50%;display:grid;place-items:center;font-size:18px}
.edinside .edread{all:unset;cursor:pointer;font-family:var(--serif);font-size:40px;line-height:1;letter-spacing:-1px}.edinside .eds{text-align:center;font-size:11.5px}
.edout{background:radial-gradient(ellipse at 75% 0%,#E2E7E5,transparent 70%),linear-gradient(140deg,#C6D6DF,#A8BDCC);color:#314A5A}
.edout.night{background:radial-gradient(ellipse at 75% 0%,#5D6E8A,transparent 70%),linear-gradient(140deg,#3E4D68,#2A3550);color:#EAF0F6}
.edout.warn{background:radial-gradient(ellipse at 75% 0%,#F6E3CF,transparent 70%),linear-gradient(140deg,#E9CFB4,#CDA486);color:#4A3424}
.edout .edread{font-size:40px}.edcloud{width:54px;height:36px}.edout .eds{font-size:11.5px}.edwarn{font-weight:600}
.edhrs{display:flex;justify-content:space-between;font-size:10.5px;text-align:center}.edhrs span{display:flex;flex-direction:column}.edhrs b{font-weight:700;font-size:12px}
.edlights{background:radial-gradient(ellipse at 0% 0%,#947651,transparent 75%),linear-gradient(145deg,#695339,#493927)}
.edlights .edserif{font-size:22px;line-height:1.1}
.edrooms{display:flex;flex-direction:column;min-height:0;overflow:hidden;flex:1 1 0}
.edroom{all:unset;cursor:pointer;display:flex;justify-content:space-between;gap:6px;font-size:11.5px;padding:6px 0;border-bottom:1px solid rgba(247,223,182,.16);flex:none}
.edroom span:first-child{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.edroom span:last-child{color:#F0CF9A}.edroom:not(.on){opacity:.58}
.edall{all:unset;cursor:pointer;font-size:11px;opacity:.88;padding-top:4px}
.edmusic{background:linear-gradient(145deg,#8A8C65,#575C49);color:#FFF2DF}
.edmusic .edrow{align-items:center;justify-content:flex-start}
.edmusic img,.edcover{width:40px;height:40px;border-radius:7px;object-fit:cover;flex:none;background:rgba(255,255,255,.15)}
.edmt{display:flex;flex-direction:column;min-width:0}.edmt b{font-size:17px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.edmt span{font-size:11px;opacity:.85}
/* strips */
.edstrip{flex-direction:row;align-items:center;gap:14px;padding:12px 18px 12px 14px;min-height:74px;flex:none}
.edarch.sm{width:40px;height:50px;max-height:none;border-radius:20px 20px 5px 5px}
.edstx{display:flex;flex-direction:column;gap:2px;min-width:0}.edstx b{font-size:21px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.edstx span{font-size:12px;opacity:.85}
.edstrip.edhike .edmtn{width:46px;height:32px;flex:none}
.eddin{background:linear-gradient(135deg,#7A5A34,#4D3E2A)}
/* column rhythm */
.hyf>.f-hikes{flex:2.6 1 0}.hyf>.f-cellar{flex:1 1 0}.hyf>.f-trip{flex:1.1 1 0}.hyf>.f-plants{flex:1 1 0}.hyf>.f-smoker,.hyf>.f-del,.hyf>.f-din{flex:1 1 0}
.hym>.m-plants,.hym>.m-energy{flex:0 0 calc((100% - 28px) * .375)}.hym>.m-week,.hym>.m-ahead{flex:1 1 0}
.hystrips{display:flex;gap:14px;flex:none}.hystrips>.ed{flex:1}
.hyed>.ed,.hystrips>.ed{flex:1 1 auto;width:100%}.hystrips>.ed{width:auto}
.edroutew{position:relative}.edridge{position:absolute;left:-26px;right:-26px;bottom:0;width:calc(100% + 52px);height:62%}.edroute{position:relative}
.edday i{font-style:normal}
.edcover{display:flex;align-items:flex-end;padding:4px;box-sizing:border-box;background:linear-gradient(160deg,#E3D774,#B7AE45)!important;box-shadow:2px 2px 0 rgba(0,0,0,.18)}.edcover i{font-style:normal;font-family:var(--serif);font-size:6.5px;line-height:1.05;color:#4A4520;overflow:hidden;max-height:100%}
.mode-busy .hyf>.f-plants{flex:1.18 1 0}.mode-busy .hyf>.f-trip{flex:1 1 0}
.edplant.act{gap:8px}.edplant.act .edbars{gap:5px}.edplant.act .edfoot{margin-top:auto;padding-top:2px}
.edweek{justify-content:flex-start}.edweek .edeb{margin-top:2px}
.edwlist{display:flex;flex-direction:column;min-height:0;overflow:hidden;flex:1 1 0;margin-top:4px}
.edwlist span{display:flex;gap:12px;align-items:baseline;font-size:13px;padding:7px 0;border-bottom:1px solid rgba(70,56,44,.1);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:none}
.edwlist i{font-style:normal;font-size:10.5px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#956B4D;width:30px;flex:none}

/* ===== finish pass: contrast, type rhythm, measured space, explicit controls ===== */
.home.hy .clock b{font-size:58px;letter-spacing:-2px}
.ed{padding:20px 22px;gap:9px}
.edeb{font-size:11.5px;letter-spacing:1.45px}
.edh{font-size:36px;line-height:1.05;letter-spacing:-.9px;text-wrap:balance}
.edh.big{font-size:42px;letter-spacing:-1.2px}.edh.sm{font-size:28px;letter-spacing:-.6px}.edh.wk{font-size:22px;line-height:1.15;letter-spacing:-.4px}
.eds{font-size:14.5px;opacity:1}.eds b{font-weight:600}
.edlink{font-size:13px;font-weight:600;white-space:nowrap}
button.edlink{all:unset;cursor:pointer;font-size:13px;font-weight:700;text-decoration:underline;text-underline-offset:3px;padding:10px 4px;margin:-10px -4px}
/* plants */
.edplant{background:radial-gradient(ellipse at 100% 0%,#6C8366 0%,transparent 55%),linear-gradient(160deg,#3E5A45,#2B4535);color:#F4EFDF}
.edplant .eds,.edplant .edfoot{color:#E8EBDB}
.edgroups{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px 14px;margin-top:auto}
.edg{display:flex;align-items:center;gap:6px;font-size:13px;min-width:0}.edg>span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.edg i{font-style:normal;font-size:10.5px;font-weight:700;letter-spacing:.6px;text-transform:uppercase;color:#EFCB93;flex:none}.edg.off i{color:#C9CCC3}.edg.off>span{color:#C9CCC3}
.edsprig{width:15px;height:16px;flex:none}
.edplant .edfoot{margin-top:6px;padding-top:9px;border-top:1px solid rgba(244,239,223,.2)}
.edplant.act .edbars{gap:6px}.edbar{font-size:13.5px}.edbar.dry{color:#F6D4A6;font-weight:600}.edbar.off{color:#C9CCC3;opacity:1}
.edscale{margin:0;font-size:11.5px;color:#D3DCC7}
.edacts{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}
.edpill{height:40px;font-size:13px;padding:0 16px}
.edack{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:auto;padding:10px 14px;border-radius:14px;background:rgba(241,213,172,.16);font-size:13px}
.edack .edlink{color:#F6D4A6}
/* energy */
.edenergy{background:radial-gradient(ellipse at 100% 0%,#4E6680 0%,transparent 60%),linear-gradient(150deg,#344A60,#22344A)}
.edbat{gap:2px}.edbat small{font-size:9.5px;letter-spacing:.6px;text-transform:uppercase;color:#C9D5DE}
.edsparkw{position:relative;flex:none;margin-top:auto;padding-top:2px}
.edcap{display:block;font-size:11.5px;color:#C9D5DE;margin-bottom:4px}.edtop{position:absolute;right:0;top:2px;font-size:10.5px;color:#AFC0CD}
.edspark{height:58px}.ednow{position:absolute;width:8px;height:8px;margin:-4px 0 0 -4px;border-radius:50%;background:#F5D4A4;box-shadow:0 0 0 3px rgba(245,212,164,.25)}
.edsvgw{position:relative}
.edaxis{font-size:10.5px;color:#AFC0CD;opacity:1;margin-top:2px}
.edstats{padding-top:9px;border-top:1px solid rgba(245,238,228,.18)}.edstats span{font-size:11px;color:#C9D5DE}.edstats b{font-size:22px}.edstats b small{font-family:var(--sans);font-size:11px;color:#C9D5DE;letter-spacing:0}
/* hikes: dark ink on pale peach, nothing translucent under text */
.edhike{background:radial-gradient(ellipse at 100% 0%,#F6DCC1 0%,transparent 55%),linear-gradient(160deg,#ECC3A2 0%,#DDA586 60%,#D49A7C 100%);color:#2B211B}
.edhike .edeb{color:#6A3A26}.edhike .eds{color:#3D2C23}
.edmap{box-shadow:0 0 0 1px rgba(255,248,236,.9),0 6px 18px rgba(80,40,20,.12)}
.edtrails{gap:0}
.edtrail{gap:12px;padding:10px 0;border-top:1px solid rgba(74,50,38,.22);opacity:1!important}
.edpin{flex:none;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:12px;font-weight:700;color:#fff;align-self:flex-start;margin-top:3px}
.edpin.mod{background:#D2632F}.edpin.easy{background:#3E8A5A}
.edto b{font-size:22px;color:#2B211B}.edtrail.p .edto b{font-size:28px}
.edto>span{font-size:13px;opacity:1;color:#4A3226}.edok{font-weight:700;color:#2F5E3E}.edno{color:#6B2514;font-weight:600}
.edtag{font-size:12.5px;background:#F7E1BF;color:#5A3B22;padding:9px 12px}.edtag.soon{background:#2B211B;color:#F7E1BF}
.edbtn2{all:unset;cursor:pointer;flex:none;height:40px;padding:0 14px;border-radius:22px;box-shadow:inset 0 0 0 1.5px rgba(43,33,27,.55);font-size:12.5px;font-weight:700;color:#2B211B;display:inline-flex;align-items:center}
.edbtn2:active{background:rgba(43,33,27,.08)}
.edfine{margin:0;font-size:11.5px;color:#4A3226}
/* cellar */
.edwine{background:radial-gradient(ellipse at 0% 0%,#8D5562 0%,transparent 55%),linear-gradient(150deg,#6A3946,#4A2531)}
.edwine .edmeta{color:#EBD4CB;opacity:1;font-size:12.5px}.edwine .edchev{position:static;transform:none;margin-left:auto;align-self:center}
/* travel */
.edtrip{background:radial-gradient(ellipse at 100% 0%,#5E7795 0%,transparent 55%),linear-gradient(160deg,#405873,#2C3D55)}
.edtrip .eds{color:#DCE4F0}.edleave{font-size:46px}.edtrip.big .edleave{font-size:70px}
.edroutew{position:relative;flex:1 1 0;min-height:118px;margin:2px -22px 0}
.edtrip.big .edroutew{min-height:170px;max-height:230px}
.edroutew .edridge{position:absolute;left:0;right:0;bottom:0;width:100%;height:70%}
.edarc{position:absolute;left:0;top:0;width:100%;height:100%}
.edstop{position:absolute;transform:translate(-50%,-6px);display:flex;flex-direction:column;align-items:center;text-align:center;color:#F7F1E8;white-space:nowrap}
.edstop i{width:10px;height:10px;border-radius:50%;background:#F8D4A0;box-shadow:0 0 0 4px rgba(248,212,160,.2);margin-bottom:6px}
.edstop b{font-family:var(--serif);font-weight:400;font-size:28px;line-height:1}.edstop span{font-size:14px;font-weight:600;margin-top:2px}.edstop small{font-size:12.5px;color:#D3DDE8}
.edstop.first{transform:translate(-14px,-6px);align-items:flex-start;text-align:left}.edstop.first i{margin-left:9px}
.edstop.last{transform:translate(calc(-100% + 14px),-6px);align-items:flex-end;text-align:right}.edstop.last i{margin-right:9px}
.eddests{display:flex;padding:12px 0;border-top:1px solid rgba(219,230,237,.22);border-bottom:1px solid rgba(219,230,237,.22)}
.eddest>span:last-child{font-size:13.5px;color:#DCE4F0}.eddest .edeb{font-size:11px}
.edpack{font-size:14.5px}
.edtfoot{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;font-size:12.5px;color:#D3DDE8;opacity:1}
.edahead{background:radial-gradient(ellipse at 100% 0%,#6F86A0 0%,transparent 55%),linear-gradient(160deg,#4A6283,#33496A);color:#EEF2F7}
.edahead .eds{color:#DDE5EF}
/* week */
.edweek{gap:10px;padding:20px 22px}
.eddays{padding:2px 0 8px;border-bottom:1px solid rgba(70,56,44,.14)}
.edday{border-radius:10px;padding:6px 0 4px;border-bottom:none}.edday i{font-size:10.5px;font-weight:700;color:#7A6C5E}.edday b{font-size:21px}
.edday.today{background:#EFE3CF}.edday.fl{background:#F3DCC6;color:#8A4A28}.edday.fl i{color:#8A4A28}
.edday u{display:flex;gap:2px;align-items:center;justify-content:center;height:12px;color:#8A4A28}.edday s{width:4px;height:4px;border-radius:50%;background:#A66D49;text-decoration:none}
.edwlist{flex:0 1 auto;margin-top:0}.edwlist span{display:flex;font-size:13.5px;padding:7px 0;border-bottom:1px solid rgba(70,56,44,.1)}
.edwlist em{font-style:normal;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.edwlist i{color:#8A5E40}
.edwlist .more{color:#7A6C5E;font-size:12.5px;border-bottom:none}
.edwk{margin-top:auto;color:#8A5E40}
/* utilities */
.edlb{font-size:10.5px;letter-spacing:1.2px;opacity:1}
.edinside{background:linear-gradient(150deg,#4A5666,#2F3C50)}.edinside .eds{color:#D7DDE6;font-size:12px}
.edbtn{width:36px;height:36px;font-size:19px;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.55)}
.edbtn:active,.edplay:active,.edctlbtn:active{transform:scale(.96)}
.edout .edsun{font-size:11.5px;padding-top:7px;border-top:1px solid rgba(49,74,90,.18)}.edout.night .edsun{border-color:rgba(234,240,246,.2)}
.edhrs{padding-top:7px;border-top:1px solid rgba(49,74,90,.18)}.edout.night .edhrs{border-color:rgba(234,240,246,.2)}
.edlights{background:radial-gradient(ellipse at 100% 0%,#8C714E 0%,transparent 55%),linear-gradient(160deg,#6A5439,#4A3A28);color:#FFF4E7}
.edrooms{flex:0 1 auto}.edroom{all:unset;display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:12px;padding:6px 0;border-bottom:1px solid rgba(247,223,182,.16)}
.edroom .num{display:flex;align-items:center;gap:5px;color:#F6D9A8;font-weight:600}.edroom i{width:6px;height:6px;border-radius:50%;background:#F6D9A8}
.edsub{font-size:11.5px;color:#F0DFC1;padding-top:6px}
.edctlbtn{all:unset;cursor:pointer;margin-top:auto;align-self:flex-start;height:40px;padding:0 14px;border-radius:22px;box-shadow:inset 0 0 0 1.5px rgba(255,244,231,.6);font-size:12.5px;font-weight:700;display:inline-flex;align-items:center}
.edmusic{background:linear-gradient(150deg,#787B58,#555A44)}.edmt span{font-size:11px;opacity:1;color:#F3EBD8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.edplay{all:unset;cursor:pointer;flex:none;margin-left:auto;width:40px;height:40px;border-radius:50%;background:#FFF6E6;color:#4C513F;display:grid;place-items:center}.edplay svg{width:12px;height:14px;margin-left:2px}
.hyr .edmusic .edrow{gap:10px}
/* strips */
.edstrip .edeb{font-size:10px}.edstrip .edeb::before{display:none}.edstx b{font-size:20px}.edstrip .edchev{position:static;transform:none;margin-left:auto}
.edstrip.edhike{color:#2B211B}.edstrip.edhike .edstx span{color:#4A3226;opacity:1}
/* left rail */
.home.hy .wklink{display:flex;justify-content:space-between;align-items:center;width:100%}.home.hy .wklink b{font-family:var(--sans);font-size:14px;font-weight:600}
.home.hy .bubble .line{font-size:23px}
.home.hy .now .c.unk{background:transparent!important;border:1.5px solid}
/* focus */
.ed button:focus-visible,.edbtn:focus-visible,.edplay:focus-visible,.edctlbtn:focus-visible,.edbtn2:focus-visible,.edpill:focus-visible{outline:2px solid #F5C48A;outline-offset:2px}
.hym>.m-plants{flex:0 0 calc((100% - 28px) * .35)}.hym>.m-energy{flex:0 0 calc((100% - 28px) * .4)}
.edmtitle{font-size:18px;line-height:1.1;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.edmusic .edrow{align-items:center}.edmusic img,.edmusic .edcover{width:36px;height:36px}.edmt{flex:1}
.edstats b{font-size:20px}
.hyf>.f-ahead,.hyf>.f-week{flex:.8 1 0}.f-ahead .edahead b{font-size:40px}
.hyf .f-cellar .edarch{max-height:min(320px,100%);height:100%;width:auto;aspect-ratio:2/3}.hyf>.f-cellar{flex:1 1 0}.hyf>.f-week{flex:1 1 0}
.hyf .f-week .edh.wk{font-size:30px}.hyf .f-week .edwlist span{font-size:15px}
.hym.two>.m-plants{flex:1 1 0}.hym.two>.m-energy{flex:1.1 1 0}
.edtm{flex:1;min-width:0;display:flex;flex-direction:column;gap:6px}
.edtacts{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:40px}.edtacts .edno{font-size:13px}
.edtrail{align-items:flex-start;padding:9px 0}.edtrail:not(.p) .edtacts{min-height:36px}.edtrail:not(.p) .edbtn2{height:36px}
.edtrail:not(.p){align-items:center}.edtrail:not(.p) .edto b{font-size:21px}.hyf>.f-hikes{flex:2.9 1 0}.edmap{min-height:150px}
.edroutew .edridge{height:55%}
.mode-busy .hyf>.f-plants{flex:.92 1 0}.mode-busy .hyf>.f-trip{flex:1.15 1 0}
.hyr>.r-out{flex:1 1 auto}.hyr>.r-lights{flex:0 1 auto}.edlights .edctlbtn{margin-top:8px}
.edout .edhrs{margin-top:auto}
.edfoot.stack{flex-direction:column;align-items:flex-start;gap:8px}.edfoot.stack .edacts{justify-content:flex-start}
.hyr>.r-inside{flex:0 0 auto}.hyr>.r-out{flex:1 1 0;min-height:150px}.hyr>.r-lights{flex:0 0 auto}.hyr>.r-music{flex:0 0 auto}
.hyg.playing .hyr>.r-music{flex:0 0 215px}.hyg.playing .hyr>.r-lights{flex:0 0 auto}
.edhrs{display:grid;grid-template-columns:repeat(3,1fr);row-gap:6px}.edhrs span:nth-child(n+4){display:none}
.hyg.playing .hyr>.r-music{flex:0 0 196px}.hyg.playing .hyr>.r-out{min-height:118px}.hyg.playing .edout .edsun{display:none}
.mode-busy .hyf>.f-plants{flex:0 0 auto}.mode-busy .hyf>.f-plants .edfoot{margin-top:14px}.mode-busy .hyf>.f-trip{flex:1 1 0}

/* command feedback: one look everywhere; the light variant for dark tiles */
.cmdn{display:flex;align-items:center;gap:7px;font:500 12.5px/1.3 "Instrument Sans",system-ui,sans-serif;color:#4A3A2C;margin-top:6px;min-height:20px}
.cmdn>span{min-width:0}
.cmdn.dark{color:#FFF4E7}
.cmdn.fail,.cmdn.timeout,.cmdn.unavailable{color:#7A2E12}
.cmdn.dark.fail,.cmdn.dark.timeout,.cmdn.dark.unavailable{color:#FFE1CF}
.cmdn i{flex:none;font-style:normal}
.cmdspin{width:12px;height:12px;border-radius:50%;border:2px solid currentColor;border-right-color:transparent;animation:cmdspin .9s linear infinite;opacity:.8}
@keyframes cmdspin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.cmdspin{animation:none;border-right-color:currentColor;opacity:.5}}
.cmdok{width:16px;height:16px;border-radius:50%;background:#5E8A5A;color:#fff;display:grid;place-items:center;font-size:10px}
.cmdx{width:16px;height:16px;border-radius:50%;background:#B4532A;color:#fff;display:grid;place-items:center;font-size:11px;font-weight:700}
.cmdr,.cmdc{all:unset;cursor:pointer;flex:none;font-weight:700;text-decoration:underline;text-underline-offset:2px;padding:6px 4px;margin:-6px 0}
.cmdc{text-decoration:none;font-size:15px;padding:6px 8px;opacity:.75}
.cmdr:focus-visible,.cmdc:focus-visible{outline:2px solid currentColor;outline-offset:2px;border-radius:4px}
.cmdn.insheet{margin:2px 0 8px;font-size:13.5px}
.cmdn.row{grid-column:1/-1;margin:2px 0 4px 0;font-size:12px}
.cmdn.mus{position:relative;z-index:2;justify-content:center;margin-top:4px}
.cmdtoast{position:absolute;left:50%;bottom:22px;transform:translateX(-50%);z-index:60;background:#2F261F;color:#FFF4E7;border-radius:999px;padding:8px 16px 8px 14px;box-shadow:0 10px 30px rgba(40,25,15,.25);max-width:min(640px,92%)}
.cmdtoast .cmdn{margin:0;color:#FFF4E7}.cmdtoast .cmdn.fail,.cmdtoast .cmdn.timeout,.cmdtoast .cmdn.unavailable{color:#FFD9C4}
.offbar{position:absolute;left:50%;top:10px;transform:translateX(-50%);z-index:70;display:flex;align-items:center;gap:10px;background:#5A2A16;color:#FFF1E6;font:600 13px/1.3 "Instrument Sans",system-ui,sans-serif;padding:9px 16px;border-radius:999px;box-shadow:0 8px 24px rgba(40,20,10,.3);max-width:92%}
.nck.pend,.ock.pend{opacity:.55;cursor:progress}
.nck.pend::after{content:"";position:absolute;inset:6px;border-radius:50%;border:2px solid currentColor;border-right-color:transparent;animation:cmdspin .9s linear infinite}
[aria-busy="true"]{cursor:progress}
button[disabled]{cursor:not-allowed}
.lrow .ltog[disabled]{opacity:.55}
.edoffl{grid-column:2/4;font-size:12px;font-style:italic;opacity:.9;text-align:right}

/* smoker (native): charcoal and ember; live numbers lead, freshness and lost probes in words */
.edsmoke{background:radial-gradient(ellipse at 88% 105%,#9C4D2B 0%,transparent 58%),radial-gradient(ellipse at 0% 0%,#4D3A31 0%,transparent 60%),linear-gradient(160deg,#392A24,#211714);color:#FFF1E4}
.edsmoke .edeb{color:#F4BF97}
.edsmoke .edh em{color:#FFC98F}
.edsmoke.done .edh em{color:#FFD9A0}
.edwisp{position:absolute;right:6px;bottom:0;height:100%;width:auto;z-index:-1;pointer-events:none}
.edprobes{display:flex;flex-direction:column;gap:10px;margin-top:2px;min-height:0;overflow:hidden}
.edprobe{display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:12px;row-gap:5px;align-items:baseline}
.edprobe .edpn{font-size:14.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.edprobe b.num{font-family:var(--serif);font-weight:400;font-size:30px;line-height:1;letter-spacing:-.5px}
.edprobe .edpl{font-size:13px;font-weight:700;color:#FFC2A8}
.edprobe .edtrack{grid-column:1/-1;position:relative;height:6px;border-radius:3px;background:rgba(255,231,207,.16)}
.edprobe .edtrack i{position:absolute;left:0;top:0;bottom:0;border-radius:3px;background:#F0A868}
.edprobe.fin .edtrack i{background:#FFD38A}
.edprobe .edtrack b{position:absolute;top:-3px;width:2px;height:12px;margin-left:-2px;background:#FFE9CF;border-radius:1px}
.edprobe .edpt{grid-column:1/-1;font-size:12px;color:#EBD3BF}
.edprobe.fin .edpt{color:#FFD9A0;font-weight:700}
.edprobe.lost .edpt,.edprobe.stale .edpt{color:#FFC2A8;font-weight:600}
.edsmoke .edfoot{color:#EBD3BF;border-top-color:rgba(255,231,207,.18)}
/* deliveries (native): cream paper and a small parcel */
.eddel{background:#FAF5EA;box-shadow:inset 0 0 0 1px #E4D8C6;color:#46382C;cursor:default}
.eddel .edeb{color:#8E6447}
.edparcel{position:absolute;right:14px;top:12px;width:92px;height:auto;z-index:-1;opacity:.9}
.eddrows{display:flex;flex-direction:column;gap:10px;margin-top:4px;min-height:0;overflow:hidden}
.eddrow{display:flex;align-items:center;gap:12px;justify-content:space-between;padding-top:10px;border-top:1px solid #E6DACB}
.eddrow .edtx{display:flex;flex-direction:column;min-width:0;gap:2px}
.eddrow .edtx b{font-size:15px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.eddrow .edtx span{font-size:13px;color:#6B5A4B;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.eddrow .edacts{display:flex;gap:8px;flex:none}
.eddel .edpill{background:#6E4A33;color:#FFF4E7}
.eddel .edbtn2{color:#46382C;border-color:#BCA58D}
/* dinners (native): warm kitchen paper and a pot */
.eddin2{background:radial-gradient(ellipse at 100% 0%,#F5D2B4 0%,transparent 62%),linear-gradient(150deg,#F7E7D6,#EECDB2);color:#43281D;cursor:default}
.eddin2 .edeb{color:#8A4A2F}
.eddin2 .edh em{color:#A4462A}
.eddin2 .eds{color:#5C3B2C}
.edpot{position:absolute;right:12px;top:10px;width:110px;height:auto;z-index:-1;opacity:.85}
.edprep{margin:0;font-size:13.5px;line-height:1.35;background:rgba(255,255,255,.55);border-radius:12px;padding:8px 12px;color:#4A2C20}
.edprep b{font-weight:700;margin-right:4px}
.eddlist{display:flex;flex-direction:column;min-height:0;overflow:hidden}
.eddl{all:unset;cursor:pointer;display:grid;grid-template-columns:76px minmax(0,1fr) auto;gap:10px;align-items:baseline;padding:9px 0;border-top:1px solid rgba(124,72,48,.18);font-size:14px}
.eddl i{font-style:normal;font-size:11.5px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#8A4A2F}
.eddl span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.eddl u{text-decoration:none;font-size:12.5px;font-weight:700;color:#8A4A2F}
.eddl:focus-visible{outline:2px solid #8A4A2F;outline-offset:2px;border-radius:6px}
.eddin2 .edfoot{color:#5C3B2C;border-top-color:rgba(124,72,48,.2)}
.eddin2 .edpill{background:#7A3B24;color:#FFF4E7}
.hyf>.f-smoker,.hyf>.f-del,.hyf>.f-din{display:flex}
.f-smoker .edprobes{flex:1 1 auto;justify-content:center;gap:20px}
.f-smoker .edprobe b.num{font-size:40px}
.f-smoker .edprobe .edpn{font-size:16px}
.f-smoker .edprobe .edpt{font-size:13px}
.f-smoker .edprobe .edtrack{height:8px}
.legend i.unk{background:transparent!important;border:1.5px solid #8C7D6E;box-sizing:border-box}
.hy .phead{flex-wrap:wrap;row-gap:4px}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important;scroll-behavior:auto!important}}
/* release candidate: tiles take the height of their content; the flexible ones (energy chart, music art) take what's left */
.hyg .hyr>.r-inside,.hyg .hyr>.r-out,.hyg .hyr>.r-lights{flex:0 1 auto;min-height:0}
.hyg .hyr>.r-music{flex:1 1 auto;min-height:150px}
.hyg .hym>.m-plants,.hyg .hym>.m-week,.hyg .hym>.m-ahead{flex:0 0 auto}
.hyg .hym>.m-energy{flex:1 1 0;min-height:230px}
.hyg .hym.two>.m-plants{flex:0 0 auto}
.edhrs span:nth-child(n+4){display:flex}
.edweek .edwlist{flex:0 0 auto}
.edweek .edlink.edwk,.edweek .edbtn{margin-top:10px}
.edstop small{font-size:14px}
.edstop span{font-size:15.5px}
.edstop b{font-size:30px}
.edmusic .edrow{margin-top:auto}
.hyed.m-energy .edenergy .edsparkw{flex:1 1 auto;display:flex;flex-direction:column;margin-top:12px;min-height:110px}
.hyed.m-energy .edsvgw{flex:1 1 auto;min-height:58px;max-height:190px}
.hyed.m-energy .edspark{position:absolute;inset:0;height:100%}
.hyg .hyr>.r-music{flex:1 0 auto}
.edpot{top:auto;bottom:62px;right:14px;width:96px;opacity:.55}
.eddin2 .edh{padding-right:8px}
/* phone, editorial: the same tiles stacked; two small ones side by side where they fit */
.phed .ph-ed{display:flex;margin:0 0 12px}
.phed .ph-ed>.ed{flex:1 1 auto;width:100%;min-height:0}
.phed .ph-edgrid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;margin-bottom:12px}
.phed .ph-edgrid .ph-ed{margin:0}
.phed .ph-edgrid .ph-ed.full{grid-column:1/-1}
.phed .ph-ed .edh{font-size:30px}
.phed .ph-ed .edh.big{font-size:34px}
.phed .ph-ed .edh.sm{font-size:24px}
.phed .pf-trip .edroutew{min-height:150px}
.phed .pf-hikes .edmap,.phed .pf-hikes .hmapw{min-height:170px;height:170px}
.phed .ph-ed.half .ed{padding:15px 15px}
.phed .ph-ed .edsparkw{margin-top:10px}
.phed .ph-lbl{margin:16px 2px 8px}
.phed .edfoot{flex-wrap:wrap;row-gap:6px}
.phed .edacts{flex-wrap:wrap}
.phed .edpill,.phed .edbtn2{min-height:44px}
.phed .edbtn{width:44px;height:44px}
.phed .edplay{width:44px;height:44px}
.phed .nck{width:32px;height:32px}
.phed .nmain,.phed .nmore,.phed .wknote,.phed .edctlbtn,.phed .chip,.phed .eddl,.phed .edlink{min-height:44px;box-sizing:border-box}
.phed .nmore,.phed .wknote,.phed .edlink{display:inline-flex;align-items:center}
.phed .rb{min-width:44px;min-height:44px}
.phed .edread{min-height:44px}
.mqueue{position:absolute;top:22px;right:130px;z-index:40;font:600 13px/1.3 "Instrument Sans",system-ui,sans-serif;color:#4A3A2C;background:rgba(255,248,238,.85);border-radius:999px;padding:9px 16px}
.mqueue.light{color:#FFF1E4;background:rgba(255,255,255,.12)}
.edgroups.one{grid-template-columns:minmax(0,1fr)!important}
.edbtn[disabled]{opacity:.4}
/* contrast pass (measured on rendered pixels): every text pair at or above WCAG AA */
.edg.next i,.edg i{color:#FBE3BC}
.edpin.mod{background:#B4501F}
.edpin.easy{background:#2F7246}
.edtrail .edto>span{opacity:1;color:#3E2C22}
.edno{color:#5A1C0C}
.edroom .num{color:#FFE7C2}
.edroom i{background:#FFE7C2}
.edaxis,.edcap,.edtop{color:#CBD6E0}
.clock span{color:#6B5E51}
.bubble .who span,.home.hy .panel.now .phead .eb{color:#84573A}
.edmusic{background:linear-gradient(150deg,#6B6E4D,#4C513D)}
.av{filter:brightness(.85)}
.hyg .hyr>.r-out{flex:0 0 auto}
.hym.tight .edweek .edh.wk{display:none}
.hym.tight .edweek .edwlist>span:nth-child(n+3),.hym.tight .edweek .edwlist .more{display:none}
.hym.tight .edplant .eds{display:none}
.hym.tight>.m-energy{min-height:0}
.hyr.tight .edhrs{display:none}
.hyr.tight .edrooms .edroom:nth-child(n+3){display:none}
.hyr.tight .edmusic .edmtitle{font-size:18px}
.hym.tight .edenergy .edsparkw{min-height:64px;margin-top:6px}
.hym.tight .edenergy .edsvgw{min-height:38px}
.hym.tight .edweek .edwlist{display:none}
.hym.tight .edweek .edlink.edwk{margin-top:6px}
.hym.tight .ed{gap:6px;padding-top:16px;padding-bottom:16px}
.hyr.tight .mtile .mprog{display:none}
.nw{white-space:nowrap}

.edroom span.num{color:#FFE7C2!important}
.edg i{background:rgba(32,52,36,.55);color:#FFE9C6!important;padding:2px 6px;border-radius:6px}
.bubble .who span,.home.hy .panel.now .phead .eb,.home .bubble .who span{color:#84573A!important}
.edtrail .edto span,.edtrail .edno{opacity:1!important}
.edstx span{opacity:1}
.edstrip .edeb{opacity:1}
.edwine .edeb,.edstrip.edwine .edeb{color:#F7D2BA}
.edstop small,.edstop span{color:#F1F5F9;text-shadow:0 1px 2px rgba(20,32,48,.55)}
.edroom span.num{color:#FFF0D8!important}
.edg i{padding:3px 7px}
.edday i{color:#6B5A4B}
.edplant.act .edleaf{opacity:.35}
.edplant .edleaf{opacity:.6}
.edg i{background:rgba(24,40,28,.72)}
.edweek .edeb,.eddel .edeb{color:#7A5236}
.edplant.act .edleaf{opacity:.14;top:-24px}
.edplant .edleaf{opacity:.3}
.edplant.act{background:radial-gradient(ellipse at 100% 0%,#58705A 0%,transparent 45%),linear-gradient(160deg,#3E5A45,#2B4535)}
.edplant.act::before{opacity:.35}
.edbar .num{color:#FFE2B8}
.edoffl{opacity:1!important;color:#E2E6D6}
.av{filter:brightness(.78)}
.edplant.act .edleaf{top:auto;bottom:-46px;right:-26px;opacity:.2}
.edpot{top:14px!important;bottom:auto!important;right:14px;width:68px;opacity:.5}
.eddin2 .edh{padding-right:66px}
.eddel .edh{padding-right:96px}
/* status lines wrap cleanly in narrow tiles: icon and text on one row, Retry and dismiss under it */
.cmdn{flex-wrap:wrap;align-items:flex-start;row-gap:2px}
.cmdn>i{margin-top:1px}
.cmdn>span{flex:1 1 0;min-width:0;overflow-wrap:break-word}
.cmdn>.cmdr{margin-left:21px}
.hyr .cmdn>span{flex-basis:calc(100% - 26px);font-size:12px}
.hyr .cmdn>.cmdc{margin-left:auto}
.edinside{gap:6px}
.eddrow{flex-wrap:wrap}
.eddrow .cmdn{flex-basis:100%}
.eddrow.in .edtx b::before{content:"✓ ";color:#4F7A4B}
.edstale{display:flex;flex-direction:column;gap:2px;background:rgba(255,205,170,.14);border-left:3px solid #FFB58A;border-radius:10px;padding:9px 12px}
.edstale b{font-family:var(--serif);font-weight:400;font-size:22px;color:#FFE3CC}
.edstale span{font-size:13px;color:#FFD9C2;font-weight:600}
.edprobe b.num.old{color:#FFD2B5}
.edprobe b.num small{font-family:var(--sans);font-size:12px;font-weight:700;letter-spacing:.4px;margin-left:6px;color:#FFC2A8}
/* phone, pilot: time first */
.phed .ph-clock small{font-family:var(--sans);font-size:13px;font-weight:600;margin-left:4px;color:#6B5E51;letter-spacing:.3px}
.phed .phlead{background:#FAF5EA;box-shadow:inset 0 0 0 1px #E4D8C6;color:#3A2E25;margin:0 0 12px;gap:4px;width:100%;text-align:left}
.phed .phlead.soon{box-shadow:inset 0 0 0 2px #C9875A}
.phed .phlead .edeb{color:#8A4E2F}
.phed .phltime{font-family:var(--serif);font-weight:400;font-size:40px;line-height:1.05;letter-spacing:-.6px}
.phed .phlwhat{font-size:19px;font-weight:600;line-height:1.3}
.phed .phlmeta{display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;font-size:14px;color:#5E5145;margin-top:4px}
.phed .phlmeta span{display:inline-flex;align-items:center;gap:6px}
.phed .phlmeta .pdot{width:9px;height:9px;border-radius:50%;display:inline-block}
.phed .phlmeta .pdot.unk{border:1.5px solid #8C7D6E;box-sizing:border-box}
.phed .phlgo{margin-left:auto;font-weight:700;color:#8A4E2F}
.phed .phsum{width:100%;margin:0 0 10px;padding:14px 16px;gap:3px;min-height:64px;text-align:left}
.phed .phsum .edeb{font-size:11px}
.phed .phsl{display:flex;align-items:baseline;gap:10px}
.phed .phsl b{font-family:var(--serif);font-weight:400;font-size:25px;line-height:1.1;letter-spacing:-.4px;flex:1;min-width:0}
.phed .phsl i{font-style:normal;font-size:22px;opacity:.85}
.phed .phss{font-size:13.5px;opacity:.95;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.phed .phsum.edplant .edleaf,.phed .phsum .edwisp,.phed .phsum .edparcel,.phed .phsum .edpot{display:none}
.phed .phless{all:unset;cursor:pointer;display:block;margin:-4px auto 12px;padding:12px 18px;min-height:44px;box-sizing:border-box;font-size:14px;font-weight:700;color:#84573A}
.phed .phless:focus-visible,.phed .phsum:focus-visible,.phed .phlead:focus-visible{outline:2px solid #B85E32;outline-offset:2px}
/* the needs-a-look plant tile: no bright corner behind the readings; the light sits low and left, under the actions */
.edplant.act{background:radial-gradient(ellipse at 0% 100%,#506A55 0%,transparent 50%),linear-gradient(160deg,#3A5541,#28402F)}
.edplant.act .edleaf{opacity:.12}
.edbar .num{color:#FFF1DC}
.edg>span{white-space:normal!important;overflow:visible!important;text-overflow:clip!important;line-height:1.2}
.edg{align-items:flex-start}
.edg i{flex:none}
/* the plants feature is always as tall as what it holds (never clipped); the other feature takes the rest */
.hyg .hyf>.f-plants{flex:0 0 auto}
.edridge{flex:1 1 0;min-height:0;width:calc(100% + 42px);margin:4px -21px 0;display:block}
.hyf.tight .f-plants .eds,.hyf.tight .f-plants .edscale{display:none}
.hyf.tight .hmapw{min-height:100px}
.hyf.tight .edhike .eds{display:none}
/* classic tiles inside the new home: fill their slot */
.hyed.c-hikes>.tile,.hyed.c-cellar>.tile,.hyed.c-music>.tile{flex:1 1 auto;min-height:0;width:100%}
.hyed.c-hikes .htile.big .hwhy{display:block;overflow:visible;line-height:1.38;max-height:none}
.hym>.m-energy{flex:0 1 auto}
.hym>.m-energy .edsvgw{max-height:170px}
.hym>.m-cellar{flex:1 1 0;min-height:150px}
.hym>.m-cellar .tile.wall.vc{min-height:150px}
.lweek{display:flex;min-height:0;flex:0 1 auto;margin-top:12px}
.lweek>.tile{flex:1}
/* Up next: the tick-off circle sits in the middle of its row and reads as a checkbox */
.nrow>.nck{align-self:center;margin-top:0}
.nck:not(.on):not(.pend)::after{content:"";position:absolute;left:7px;top:3px;width:6px;height:11px;border:solid #D9CDBD;border-width:0 2.5px 2.5px 0;transform:rotate(45deg)}
/* plant story: the key card keeps its own height instead of spilling over the card above */
.pgrid{grid-auto-rows:minmax(min-content,1fr)}
.pkey{overflow:hidden}
/* hike story without a map: the two trails side by side across the page */
.hbody.nomap{grid-template-columns:minmax(0,1fr)}
.hbody.nomap .hcards{grid-template-columns:1fr 1fr;align-content:start}
.hbody.nomap .hcard{min-height:280px}
.hlb{align-self:flex-start;background:#F6C46A;color:#3A230F;font-weight:700;font-size:15px;border-radius:999px;padding:5px 14px}
/* simpler effects (kitchen screen): no grain overlays, frosted glass or looping animation */
:host([lite]) *,:host([lite]) *::before,:host([lite]) *::after{animation-iteration-count:1!important;transition:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;will-change:auto!important}
:host([lite]) .home.hy::after,:host([lite]) .ed::before{display:none!important}
:host([lite]) .varch .vimg,:host([lite]) .niche img{mix-blend-mode:normal!important}
:host([lite]) .hrow,:host([lite]) .hcard{background:rgba(24,20,30,.62)}
:host([lite]) .pcard{background:rgba(252,248,241,.9)}
/* No blur or shadow filters anywhere: the kitchen screen's Android WebView leaves white scraps over text drawn on
   or under them (seen on the hike cards, the blurred album art and the energy glow). Same looks, made without filters. */
.hrow,.hcard,.hrate,.pcard,.echip{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
.hrow{background:rgba(24,20,30,.58)}
.hcard{background:rgba(28,22,34,.6)}
.hrate{background:rgba(30,22,30,.95)}
.pcard{background:rgba(252,248,241,.9)}
.echip{background:rgba(255,255,255,.26)}
.mtile.idle.hasart .mfull,.mtile.idle.hasart .mshade{display:none}
.mrec,.mart2 .mrec,.mvinyl,.niche .nart svg,.wisp,.niche .nlight{filter:none!important}
.mrec{border-radius:50%;box-shadow:0 8px 16px rgba(0,0,0,.45)}
.mvinyl{border-radius:50%;box-shadow:0 10px 18px rgba(0,0,0,.4)}
/* the rail's music tile: cover, title and Play again; the quick picks live in the full music view */
.hyed.c-music .mpicks{display:none}
/* Text on see-through panels also leaves white scraps on the kitchen screen's WebView (the music tile cleared once its
   backdrop went solid). Hike rows, hike story cards and plant cards are now solid, mixed to the same colours. */
.hrow{background:#45303A!important;box-shadow:inset 0 0 0 1px rgba(255,236,214,.08)}
.hrow+.hrow,.hrows>.hrow:nth-child(2){background:#382D3B!important}
.hcard{background:#3B2D37!important}
.pcard{background:#FCF8F1!important}
.echip{background:#5A5560!important}
.htile .hsun{display:none}
/* The paper-grain overlays are SVG noise filters blended over the whole page, and the wine arch has a soft glow: both are
   the same kind of effect that leaves white scraps on the kitchen screen. Off everywhere. */
.home.hy::after,.ed::before{display:none!important}
.varch{box-shadow:inset 0 0 0 1px rgba(255,236,214,.35)!important}
/* Hike rows: nothing see-through inside them either (pills, Did it circles, the row edge) */
.hrow{box-shadow:none!important;border:0!important}
.hrow .hchip{background:#58434A}
.hrows>.hrow:nth-child(2) .hchip{background:#4C404B}
.hrow .hdid{background:#523E48;border-color:#A28A7F}
.hrows>.hrow:nth-child(2) .hdid{background:#463B47}
.hrow .hchip.go{background:#F0B25E!important}
.hrow .hchip.go.late{background:#6A4A4A!important}
/* Up next: the tick-off circle keeps clear of the row's edge */
.nrow>.nck{margin-right:10px}
.home.hy .nrow.next>.nck{margin-right:12px}
/* energy page: the flow lines between the nodes are solid and still (the moving dashes left scraps on the kitchen screen) */
.flow{stroke-dasharray:none!important;animation:none!important;stroke-opacity:.45}
.flow.off{stroke-opacity:.15}
/* plant page: the plant-name chips stay inside the key card */
.pkey .namechips{max-height:none;overflow:visible}
/* Home hike tile on the kitchen screen's WebView: separate rounded cards over the gradient, and the mountain outline
   behind them, bring the white scraps back along the card edges (tested Dec 5). One panel, no outline, stays clean.
   The full hike page keeps its mountains and separate cards; it renders cleanly. */
.hyed.c-hikes .htile>.ridge{display:none}
.hyed.c-hikes .htile{background:linear-gradient(180deg,#E7A66C 0%,#B8664A 38%,#5B4A5E 72%,#2F3141 100%)}
.hyed.c-hikes .hrows{gap:0!important}
.hyed.c-hikes .hrow{border-radius:0!important}
.hyed.c-hikes .hrow:first-child{border-radius:20px 20px 0 0!important}
.hyed.c-hikes .hrow:last-child{border-radius:0 0 20px 20px!important}
.hyed.c-hikes .hrow:only-child{border-radius:20px!important}
.hyed.c-hikes .hrow+.hrow{border-top:1px solid #2A2230!important}
.hyed.c-hikes .htile.big .hopen{overflow:visible;border-radius:0}
/* energy page: the dotted connectors between the house and its sources were tiled dashes (the last scraps) and the lit
   ones had a glow; now plain lines. Panels solid. Legend swatches and the listening line solid too. */
.hl i{background-image:none!important;background:rgba(255,255,255,.2)!important}
.hl.on i{background:var(--hc)!important;box-shadow:none!important}
.hn{background:#1E262E!important;border-color:#2B333B!important}
.elegend i.ghost{background:rgba(255,200,97,.45)!important}
.elegend i.dash{background:#B9C6D0!important}
.ml.on::after{background:var(--mc)!important;animation:none!important;opacity:.6}
/* bottle photos sit on white so they don't depend on blending (the kitchen screen showed their white boxes) */
.niche:has(img){background:#fff}
.varch:has(img.vimg){background:#fff}
/* energy page: every surface solid (no see-through panels, no fading pulse) */
.ebchart{background:#18212A!important;border-color:#27313B!important}
.edaily div{background:#1B242D!important;border-color:#29323B!important}
.hn .ico{opacity:1!important}.hn.dim{opacity:1!important}.hn.dim b{color:#9AA5B1!important}.hn.dim .hk,.hn.dim .hs{color:#76818D!important}.hn.dim .ico{color:#6C7884!important}
.ebig .edot::before{animation:none!important;display:none}
.elegend i.ghost{background:#8A7140!important}
/* cellar page: the bottles open their details */
.rack .niche,.wbig .niche{cursor:pointer}
.wtap{font-size:14px;color:#BFA9A2;margin-top:-4px}
/* now playing on the kitchen screen */
.npstory{flex-direction:row;align-items:center;gap:56px;padding:40px 72px 0!important;color:#F4EFF8}
.npart{flex:none;width:min(46vh,440px);aspect-ratio:1;border-radius:24px;overflow:hidden;background:#241D30}
.npart img{width:100%;height:100%;object-fit:cover;display:block}
.npblank{display:flex;width:100%;height:100%;align-items:center;justify-content:center}.npblank svg{width:72%;height:72%}
.npinfo{flex:1;min-width:0;display:flex;flex-direction:column;gap:10px}
.nptitle{color:#fff;font-size:clamp(40px,6vw,72px)!important;line-height:1.02}
.npartist{font-size:26px;color:#E2D8F0}.npalbum{font-size:17px;color:#A99CBD}
.npprog{margin-top:18px;max-width:640px}.npbar{height:6px;border-radius:3px;background:#3A3148}.npbar i{display:block;height:100%;border-radius:3px;background:#F4EFF8}
.nptimes{display:flex;justify-content:space-between;font-size:14px;color:#A99CBD;margin-top:8px;font-variant-numeric:tabular-nums}
.npctl{display:flex;align-items:center;gap:22px;margin-top:14px}
.npb{all:unset;box-sizing:border-box;cursor:pointer;width:68px;height:68px;border-radius:50%;background:#2E2640;color:#fff;display:flex;align-items:center;justify-content:center}
.npb.big{width:92px;height:92px;background:#fff;color:#221A33}.npb:active{background:#463B5C}.npb.big:active{background:#E4DCEE}
.npopen{all:unset;box-sizing:border-box;cursor:pointer;align-self:flex-start;margin-top:22px;font-size:16px;font-weight:600;color:#F5EFF8;background:#3A2F4A;border-radius:999px;padding:12px 22px}
.npopen:active{background:#4C3F60}
/* side column: music and Prime Video (solid colours only) */
.hyr>.r-video{flex:none}
.tile.rmus{display:flex;flex-direction:column;gap:12px;padding:14px 16px 16px;background:#221A33;color:#F5EFF8;border:0;overflow:hidden}
.rmhead{display:flex;align-items:center;justify-content:space-between;height:20px}.rmus .eb{color:#D9CBEA}
.rmmeta{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;gap:10px;min-width:0}
.rmtop{display:flex;align-items:center;gap:12px;min-width:0}
.rmart{flex:none;width:64px;height:64px;border-radius:12px;overflow:hidden;display:flex;align-items:center;justify-content:center}
.rmart img{width:100%;height:100%;object-fit:cover;display:block}.rmart svg{width:80%;height:80%}
.rmside{display:flex;flex-direction:column;gap:6px;min-width:0;flex:1}.rmside .eq{position:static}
.rmby{font-size:14px;line-height:1.25;color:#E2D8EE;font-weight:600;overflow-wrap:break-word}
.rmtitle{font-family:var(--serif);font-weight:400;font-size:24px;line-height:1.06;color:#fff;overflow-wrap:break-word}
.rmbar{height:4px;border-radius:2px;background:#3A3049;margin-top:auto}.rmbar i{display:block;height:100%;border-radius:2px;background:#F5EFF8}
.rmctl{display:flex;align-items:center;justify-content:center;gap:16px}
.rmb{all:unset;box-sizing:border-box;cursor:pointer;flex:none;width:40px;height:40px;border-radius:50%;background:#372C49;color:#fff;display:flex;align-items:center;justify-content:center}
.rmb.big{width:50px;height:50px;background:#F5EFF8;color:#221A33}
.rmplay{all:unset;box-sizing:border-box;cursor:pointer;margin-top:auto;height:42px;border-radius:999px;background:#F5EFF8;color:#221A33;font-weight:700;font-size:14px;display:flex;align-items:center;justify-content:center;gap:8px}
.rmb:active{background:#4A3D60}.rmb.big:active,.rmplay:active{background:#DCD2E8}
.tile.rvid{display:flex;align-items:center;gap:12px;padding:14px 16px;background:#0F2433;color:#EAF3F7;border:0}
.rvmain{all:unset;box-sizing:border-box;cursor:pointer;flex:1;min-width:0;display:flex;align-items:center;gap:14px}
.rvic{flex:none;width:52px;height:52px;border-radius:14px;background:#1A98FF;color:#fff;display:flex;align-items:center;justify-content:center}.rvic svg{width:26px;height:26px}
.rvtx{display:flex;flex-direction:column;gap:2px;min-width:0}.rvtx .eb{color:#8FC6E8}
.rvtx b{font-family:var(--serif);font-weight:400;font-size:23px;line-height:1.08;color:#fff;overflow-wrap:break-word}
.rvid:not(.on) .rvtx b{white-space:nowrap;font-size:22px}.rvic{width:46px!important;height:46px!important}.rvmain{gap:12px!important}
.rvsub{font-size:13px;color:#9FC0D2}
/* plants: a Watered button on each dry row */
.edplant.wb .edbar{grid-template-columns:minmax(0,1fr) 36% 40px 112px}
.edwbtn{all:unset;box-sizing:border-box;cursor:pointer;height:34px;border-radius:999px;background:#F1D5AC;color:#4E3622;font-weight:700;font-size:13px;display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:0 12px}
.edwbtn svg{width:14px;height:14px}.edwbtn:active{background:#E2C293}
.edplant.wb .edbars{gap:8px}
/* hikes: the two trail cards keep a clear bottom edge, and tighten when the column is short */
.hyed.c-hikes .hrows{border-radius:20px}
.hyf.tight .f-hikes .hh1{font-size:28px}
.hyf.tight .f-hikes .htile.big{gap:6px;padding-top:14px}
.hyf.tight .f-hikes .htile.big .hopen{padding-top:8px;padding-bottom:8px}
.hyf.tight .f-hikes .htile.big .hwhy{font-size:13px;line-height:1.3;margin-top:4px}
.hyf.tight .f-hikes .htile.big .hrow b{font-size:26px}
.rmeb{display:flex;align-items:center;gap:8px}.rmeb .eq{height:14px;gap:2px}.rmeb .eq i{width:3px;animation-name:eqs}
@keyframes eqs{0%,100%{height:4px}50%{height:14px}}
.tile.rvid{flex-direction:row}
.hyg .hyr>.r-music,.hyg.playing .hyr>.r-music,.hyr>.r-video{flex:0 0 auto!important;min-height:0!important}
.hyg .hyr>.r-out{flex:1 1 0;min-height:96px}
.hyr.tight .edout .edsun{display:none}
.rvid.on .rvic{display:none}.rvid.on{padding:12px 14px}.rvid.on .rvtx b{font-size:19px}.rvid.on .rmb{background:#F5EFF8;color:#0F2433}
.rmart{width:56px!important;height:56px!important}.rmtitle{font-size:22px}
.hyr.tight .rmus{padding-top:10px;padding-bottom:12px;gap:8px}.hyr.tight .rmart{width:44px!important;height:44px!important}.hyr.tight .rmb{width:34px;height:34px}.hyr.tight .rmb.big{width:42px;height:42px}
/* Pik at rest on the home screen: breathes, glances around, and now and then turns a full circle */
.halo .pik.p-rest .body{transform-origin:128px 194px;animation:pkBreathe 4.8s ease-in-out infinite}
.halo .pik.p-rest .f-rest{animation:pkLook 17s ease-in-out infinite}
.halo .pik.p-rest .pkme{transform-box:view-box;transform-origin:129px 196px;animation:pkTwirl 46s ease-in-out infinite}
.halo .pik.p-rest .pkshadow{transform-box:view-box;transform-origin:129px 196px;animation:pkShadow 46s ease-in-out infinite}
@keyframes pkShadow{0%,90%,98%,100%{transform:none}92%,96%{transform:scale(.8)}94%{transform:scale(.72)}}
@keyframes pkBreathe{0%,100%{transform:scale(1,1)}50%{transform:scale(1.018,1.034)}}
@keyframes pkLook{0%,22%,48%,74%,100%{transform:translate(0,0)}28%,40%{transform:translate(-5px,-1px)}54%,66%{transform:translate(5px,-2px)}80%,86%{transform:translate(0,2px)}}
@keyframes pkTwirl{0%,90%,100%{transform:none}92%{transform:translateY(-12px) scaleX(1)}94%{transform:translateY(-16px) scaleX(-1)}96%{transform:translateY(-12px) scaleX(1)}98%{transform:translateY(0) scaleX(1)}}
@media (prefers-reduced-motion: reduce){.halo .pik.p-rest .body,.halo .pik.p-rest .f-rest,.halo .pik.p-rest .pkme,.halo .pik.p-rest .pkshadow{animation:none!important}}
/* hikes without a map: the two trail cards share the tile's spare height, content centred in each */
.hyed.c-hikes .htile.big:not(:has(.hmapw)) .hrows{flex:1 0 auto!important;display:flex;flex-direction:column;min-height:0}
.hyed.c-hikes .htile.big:not(:has(.hmapw)) .hrow{flex:1 0 auto;align-items:stretch}
.hyed.c-hikes .htile.big:not(:has(.hmapw)) .hopen{display:flex!important;flex-direction:column;justify-content:center}
.hyed.c-hikes .htile.big:not(:has(.hmapw)) .hdid{align-self:center}
.hyed.c-hikes .htile.big>*:not(.ridge):not(.hsun){flex-shrink:0}
/* stories: a real Home button (tapping anywhere else still goes home too) */
.shome{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;gap:8px;height:48px;padding:0 22px 0 16px;border-radius:999px;background:#EDE3D4;color:#2A221B;font-size:16px;font-weight:700}
.shome span{font-size:24px;line-height:1;margin-top:-2px}
.shome.dk{background:#3A3340;color:#F5EFF8}
.shome:active{background:#DDD0BE}.shome.dk:active{background:#4A4252}
.sfoot{padding-top:8px!important;padding-bottom:16px!important}
/* a short feature column: the plants tile gives back height first */
.hyf.tight .f-plants .edh{font-size:clamp(26px,2.6vw,34px)!important;line-height:1.05}
.hyf.tight .f-plants .edplant.wb .edbars{gap:4px}
.hyf.tight .f-plants .edwbtn{height:28px;font-size:12px;padding:0 10px}
.hyf.tight .f-plants .edplant{gap:6px}
/* music on: Pik sways to it (instead of the twirl) */
.halo .pik.p-rest.p-groove .pkme{animation:pkGroove 1.2s ease-in-out infinite}
.halo .pik.p-rest.p-groove .pkshadow{animation:none}
@keyframes pkGroove{0%,100%{transform:rotate(-5deg) translateY(0)}25%{transform:rotate(0) translateY(-4px)}50%{transform:rotate(5deg) translateY(0)}75%{transform:rotate(0) translateY(-4px)}}
@media (prefers-reduced-motion: reduce){.halo .pik.p-rest.p-groove .pkme{animation:none!important}}
/* middle column: energy gets a compact chart so the week (or, after 4 pm, the cellar) has the room */
.hyg .hym>.m-energy{flex:0 0 auto!important;min-height:0!important}
.hyg .hym>.m-energy .edsvgw{max-height:84px!important;min-height:48px!important}
.hyg .hym>.m-energy .edsparkw{min-height:0!important;margin-top:8px}
.hyg .hym>.m-energy .edenergy{gap:6px}
.hyg .hym>.m-week,.hyg .hym>.m-cellar{flex:1 1 0!important;min-height:0!important}
.hyg .hym>.m-week .edweek{height:100%}
/* music playing on the screen: the music tile grows into the outside and Prime Video spots */
.hyg.playing .hyr.bigmus>.r-music{flex:1 1 0!important;min-height:0!important}
.hyr.bigmus>.r-music>.tile.rmus{height:100%;gap:14px;padding:16px 18px 18px}
.hyr.bigmus .rmtop{flex-direction:column;align-items:flex-start;gap:12px}
.hyr.bigmus .rmart{width:100%!important;height:auto!important;aspect-ratio:1/1;max-height:200px;max-width:200px;border-radius:16px}
.hyr.bigmus .rmby{font-size:16px}
.hyr.bigmus .rmtitle{font-size:28px;line-height:1.08}
.hyr.bigmus .rmb{width:46px;height:46px}.hyr.bigmus .rmb.big{width:60px;height:60px}
/* the calendar tile: each plan with its day and time; bigger type when it has the middle column's room */
.edwlist small{margin-left:auto;flex:none;font-size:12px;color:#8A7A6A;font-variant-numeric:tabular-nums;padding-left:10px}
.edwlist span.tdy i{color:#B5532F}
.edwlist i{width:44px!important}
.hyg .hym>.m-week .edwlist span{font-size:17px;padding:10px 0}
.hyg .hym>.m-week .edwlist small{font-size:14px}
.hyg .hym>.m-week .edwlist i{font-size:12px}
.hyg .hym>.m-week .edwlist span{white-space:normal;align-items:flex-start}
.hyg .hym>.m-week .edwlist em{white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;line-height:1.25}
.hyg .hym>.m-week .edwlist i,.hyg .hym>.m-week .edwlist small{padding-top:3px}
/* lights: the whole tile is the button */
.edlights.tap{cursor:pointer}.edlights.tap:active{filter:brightness(.94)}
/* the calendar tile stands apart from the cream page: a paper-white sheet */
.ed.edweek{background:#FFFFFF!important;box-shadow:none!important;color:#2E241B}
.ed.edweek .edeb,.ed.edweek .edlink{color:#9A5B33!important}
.ed.edweek .edwlist span{border-bottom-color:#EFE6D8!important}
.ed.edweek .edwlist i{color:#9A5B33!important}.ed.edweek .edwlist span.tdy i{color:#B5532F!important}
.ed.edweek .edwlist small{color:#8A7A6A}
.ed.edweek .edday.today{background:#2E241B!important;color:#FFFFFF}
.ed.edweek .edday.today i{color:#E9DCCB}
.ed.edweek .edday i{color:#8A7A6A}
.ed.edweek .edday u s{background:#9A5B33!important}
/* Pik, bigger when the left column has the room */
.home.hy .halo.xl{width:250px;height:250px}
.home.hy .halo.xl .pikbtn svg{width:224px;height:224px}
/* finish pass: one light-card style, no dash labels, calmer left column */
.home.hy .bubble,.home.hy .panel.now{background:#FFFFFF!important;border:0!important}
.home.hy .nrow{background:#F6EFE4;border-radius:10px;border-top-color:transparent;padding:8px 10px;margin-top:6px}
.home.hy .nrow.next .nmain{padding-left:0}
.home.hy .nrow.ticked{padding:6px 10px}
.edeb::before,.home.hy .bubble .who span::before,.home.hy .panel.now .phead .eb::before{display:none!important;content:none!important}
.home.hy.roomy .halo{margin:auto 0 18px!important}
.home.hy .leftfoot{margin-top:12px!important}
/* calendar: plans wrap to three lines; next week's dates in a softer tone */
.hyg .hym>.m-week .edwlist em{-webkit-line-clamp:3!important}
.ed.edweek .edwlist i{width:48px!important}
.ed.edweek .edwlist span.nxt i{color:#B39A84!important}
/* Inside: warm charcoal, so it doesn't merge with the navy energy tile below it */
.edinside{background:linear-gradient(150deg,#4B4642,#2E2B29)!important}
.edinside.heat{background:linear-gradient(150deg,#6B5249,#3A302C)!important}
.edinside.cool{background:linear-gradient(150deg,#4A5A62,#2E3336)!important}
/* energy in the feature column (a lone feature beside it): it takes the rest of the column */
.hyf>.f-energy{flex:1 1 auto!important;min-height:0!important}
.hyf>.f-energy>.ed{height:100%}
.hyf>.f-energy .edsvgw{max-height:none!important;min-height:90px!important;flex:1 1 auto}
.hyf>.f-energy .edsparkw{flex:1 1 auto!important}
/* flex slot under a light week's calendar: grocery list (sticky-note yellow) or the Spanish phrase (terracotta) */
.hyg .hym>.m-flex{flex:0 0 auto!important;min-height:0}
.hyg .hym>.m-week{flex:1 1 0!important}
.ed.edgro{background:#F4DC8E;color:#3B2E14;gap:10px;cursor:pointer}
.ed.edgro .edeb{color:#7A5A16!important}
.grol{display:grid;grid-template-columns:1fr 1fr;gap:4px 14px}
.groi{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:10px;font-size:16px;line-height:1.25;padding:5px 0;min-width:0}
.groi i{flex:none;width:18px;height:18px;border-radius:50%;border:2px solid #9C7A2C}
.groi span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.groi:active i{background:#9C7A2C}
.grom{font-size:13px;color:#7A5A16}
.grohint{font-size:12.5px;color:#7A5A16;opacity:.85}
.ed.edphrase{background:#B5603F;color:#FBEDE4;gap:6px}
.ed.edphrase .edeb{color:#F6CBB5!important}
.phes{font-family:var(--serif);font-weight:400;font-size:30px;line-height:1.08;color:#FFF6EF}
.phsay{font-size:13px;letter-spacing:.4px;color:#F1C2AC;font-style:italic}
.phen{font-size:17px;color:#FBEDE4;margin-top:4px}
.phwhen{font-size:12.5px;color:#F1C2AC}
/* with the flex slot in the middle column, energy and the slot run compact so the calendar keeps its list */
.hym:has(>.m-flex)>.m-energy .edsvgw{max-height:56px!important;min-height:40px!important}
.hym:has(>.m-flex)>.m-energy .edsparkw{margin-top:4px!important}
.hym:has(>.m-flex)>.m-energy .ed{padding-top:16px;padding-bottom:16px;gap:4px}
.hym>.m-flex .ed{padding:14px 18px;gap:4px}
.hym>.m-flex .phes{font-size:26px}
.hym>.m-flex .phen{margin-top:2px}
/* Pik talks in a bubble under his face (left column); the rest of the screen stays put */
.halo{position:relative}
.halo.live .sring{inset:-8px}
.halo.live.think .pik{animation:tkbob 1.1s ease-in-out infinite}
@keyframes tkbob{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
.talkcard{position:relative;flex:1 1 auto;min-height:0;margin-top:14px;background:#2B1A12;color:#FBF3E8;border-radius:26px;padding:20px 22px;display:flex;flex-direction:column;gap:12px;cursor:pointer;animation:tkin .28s ease-out}
.talkcard::before{content:"";position:absolute;top:-12px;left:50%;margin-left:-13px;border:13px solid transparent;border-top:0;border-bottom-color:#2B1A12}
@keyframes tkin{from{opacity:0;transform:translateY(10px) scale(.98)}to{opacity:1;transform:none}}
.tkhead{display:flex;align-items:center;justify-content:space-between}
.tkhead .eb{font-size:12px;letter-spacing:1.6px;text-transform:uppercase;font-weight:700;color:#F6C46A}
.tkq{font-size:15px;line-height:1.35;color:#D9C8B4;font-style:italic}
.tkline{font-family:var(--serif);font-size:28px;line-height:1.2;color:#FFF8EE}
.tkline.s2{font-size:24px}.tkline.s3{font-size:21px}
.tkline.dim{color:#BFAF9C}
.talkcard .stprog{margin-top:auto}
.talkcard .wave i{background:#F6C46A}
.tkdots{display:flex;gap:5px}.tkdots i{width:7px;height:7px;border-radius:50%;background:#F6C46A;animation:tkdot 1.2s infinite ease-in-out}
.tkdots i:nth-child(2){animation-delay:.15s}.tkdots i:nth-child(3){animation-delay:.3s}
@keyframes tkdot{0%,80%,100%{opacity:.3;transform:scale(.8)}40%{opacity:1;transform:scale(1)}}
.home.hy.talking .leftfoot{margin-top:12px}
/* Tonal: near-black with a warm gold, the week as seven pills */
.ed.edtonal{background:#1B1A1E;color:#F2EEE8;gap:8px;cursor:pointer}
.ed.edtonal .edeb{color:#C9B48A!important;display:flex;align-items:center;gap:10px}
.tnstreak{margin-left:auto;font-size:11px;letter-spacing:.8px;background:#3A3226;color:#F1D28A;border-radius:999px;padding:3px 10px;font-weight:700}
.tnhead{font-family:var(--serif);font-weight:400;font-size:26px;line-height:1.1;color:#FFFFFF}
.tndays{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin:2px 0}
.tndays span{height:26px;border-radius:8px;background:#2C2A30;display:flex;align-items:center;justify-content:center}
.tndays span i{font-style:normal;font-size:11px;font-weight:700;color:#8E8794}
.tndays span.on{background:#E2B85C}.tndays span.on i{color:#2A2008}
.tndays span.now{box-shadow:inset 0 0 0 2px #C9B48A}
.tndays span.later{background:#232127}
.tnlast{font-size:14px;color:#D9D2C8}.tnlast b{font-weight:600;color:#FFFFFF}
.tnready{font-size:12.5px;color:#A79F95;display:flex;justify-content:space-between;gap:8px}
.tnready em{font-style:normal;color:#E2B85C;font-weight:700}
/* tighter still when the slot holds Tonal: energy drops its daily stats row, Tonal its readiness line */
.hym:has(>.m-flex .edtonal)>.m-energy .edstats{display:none!important}
.hym>.m-flex .edtonal{gap:6px}
.hym>.m-flex .edtonal .tnhead{font-size:22px}
.hym>.m-flex .edtonal .tndays span{height:22px}
.hym>.m-flex .edtonal .tnready{display:none}
/* Tonal plan: today's workout up top, planned days outlined in gold */
.tnsub{font-size:13.5px;color:#CFC6BA;margin-top:-2px}
.tndays span.plan{background:transparent;box-shadow:inset 0 0 0 2px #E2B85C}.tndays span.plan i{color:#E2B85C}
.tndays span.plan.now{background:#3A3226}
.ed.edtonal.done .tnhead{color:#F1D28A}
.hym>.m-flex .edtonal .tnsub{font-size:12.5px}

/* Tonal: the full workout sheet (tap the Tonal tile) */
.sheet.tnsheet{background:#1B1A1E;color:#F2EEE8;gap:14px}
.tnsheet .shtop{align-items:flex-start}
.tnsheet .shtop h2{color:#FFFFFF;font-size:42px;line-height:1.05}
.tnsheet .done{color:#F2EEE8}
.tneb{font-size:13px;letter-spacing:.14em;text-transform:uppercase;font-weight:700;color:#C9B48A;margin-bottom:6px}
.tneb b{color:#E2B85C}
.tnfacts{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.tnfacts span{font-size:14px;padding:5px 12px;border-radius:999px;background:#2A282E;color:#E6DFD4}
.tnfacts span.gear{background:#3A3226;color:#E2B85C}
.tnabout{margin:0;font-size:16px;line-height:1.45;color:#CFC6BA;max-width:70ch}
.tnblocks{flex:1;min-height:0;overflow:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px;align-content:start;padding-bottom:20px}
.tnblock{background:#25232A;border-radius:18px;padding:14px 16px;display:flex;flex-direction:column;gap:10px}
.tnbh{display:flex;align-items:center;gap:10px;font-size:13px;letter-spacing:.1em;text-transform:uppercase;font-weight:700;color:#C9B48A}
.tnbh b{width:26px;height:26px;border-radius:50%;background:#E2B85C;color:#1B1A1E;display:grid;place-items:center;font-size:14px;letter-spacing:0}
.tnmv{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 12px;align-items:baseline}
.tnmn{font-size:18px;font-weight:600;color:#FFFFFF;line-height:1.25}
.tnmn small{font-weight:400;color:#A8A096;font-size:14px}
.tnmr{font-size:16px;color:#E2B85C;font-variant-numeric:tabular-nums;white-space:nowrap}
.tnmr small{color:#A8A096;font-size:13px}
.tntags{grid-column:1/-1;display:flex;gap:6px;flex-wrap:wrap}
.tntags span{font-size:12px;padding:2px 9px;border-radius:999px;background:#3A3226;color:#F1D28A}
.tnwait{color:#CFC6BA!important}
.phone .tnsheet .shtop h2{font-size:30px}

/* Deliveries: no live map to show, so the tile is only as tall as its rows; the other feature takes the rest */
.home.hy .hyf>.f-del{flex:0 0 auto!important}
.home.hy .hyf:has(>.f-del)>.slot:not(.f-del){flex:1 1 0!important;min-height:0}
.home.hy .hyf>.f-del .ed{gap:6px}
.home.hy .hyf>.f-del .edh.sm{font-size:30px;line-height:1.08;margin:0}
.home.hy .hyf>.f-del .edart,.home.hy .hyf>.f-del .edbox{max-height:64px;width:auto}

/* One delivery on its way: the app's own colours, a countdown, and where the order is */
.ed.eddel.dhero{position:relative;overflow:hidden;color:#FFFFFF;box-shadow:none;gap:10px;padding:20px 24px;isolation:isolate}
.dhero.gh{background:linear-gradient(135deg,#FF8A00 0%,#F6532E 62%,#E8343E 100%)}
.dhero.dd{background:linear-gradient(135deg,#FF3008 0%,#D91400 100%)}
.dhero.ic{background:linear-gradient(135deg,#0AAD0A 0%,#087F23 100%)}
.dhero.gen{background:linear-gradient(135deg,#6E4A33 0%,#4A3224 100%)}
.dhero.in{filter:saturate(.85)}
.dhero .dbag{position:absolute;right:-6px;bottom:-14px;width:150px;height:150px;color:#FFFFFF;z-index:-1}
.dhero .dtop{display:flex;align-items:center;gap:10px;min-width:0}
.dhero .dapp{background:#FFFFFF;color:#E8432F;font-weight:800;font-size:13px;letter-spacing:.02em;padding:4px 11px;border-radius:999px;flex:none}
.dhero.dd .dapp{color:#D91400}.dhero.ic .dapp{color:#087F23}.dhero.gen .dapp{color:#6E4A33}
.dhero .dplace{font-size:15px;font-weight:600;opacity:.95;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dhero .dmain{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;line-height:1}
.dhero .dbig{font-family:var(--sans,inherit);font-size:52px;font-weight:800;letter-spacing:-.02em}
.dhero .dunit{font-size:22px;font-weight:700;margin-right:6px}
.dhero .dsub{font-size:17px;font-weight:700;color:#FFFFFF;opacity:1;text-shadow:0 1px 2px rgba(120,30,0,.25);flex-basis:100%;margin-top:4px}
.dhero .dsteps{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;font-size:12px;font-weight:600}
.dhero .dsteps span{display:flex;flex-direction:column;gap:6px;opacity:.6;border:0;box-shadow:none;padding:0;background:none}
.dhero .dsteps span i{height:6px;border-radius:999px;background:rgba(255,255,255,.35)}
.dhero .dsteps span.dk{opacity:.95}.dhero .dsteps span.dk i{background:#FFFFFF}
.dhero .dsteps span.dn{opacity:1}.dhero .dsteps span.dn i{background:linear-gradient(90deg,#FFFFFF 0 50%,rgba(255,255,255,.35) 50%);background-size:200% 100%;animation:dpulse 2.4s linear infinite}
@keyframes dpulse{from{background-position:100% 0}to{background-position:0 0}}
@media (prefers-reduced-motion: reduce){.dhero .dsteps span.dn i{animation:none;background:#FFFFFF}}
.dhero .dacts{display:flex;gap:10px;margin-top:2px}
.dhero .dbtn{font:inherit;font-size:15px;font-weight:700;border-radius:999px;padding:9px 18px;background:transparent;color:#FFFFFF;box-shadow:inset 0 0 0 2px rgba(255,255,255,.85);border:0;cursor:pointer}
.dhero .dbtn.solid{background:#FFFFFF;color:#E8432F;box-shadow:none}
.dhero.dd .dbtn.solid{color:#D91400}.dhero.ic .dbtn.solid{color:#087F23}.dhero.gen .dbtn.solid{color:#6E4A33}
.dhero .dbtn:disabled{opacity:.6}
.dhero .cmdn{color:#FFFFFF}

/* Lights: a little house at night, one window per room, lit where the lights are on */
.edlights .edhouse{display:block;width:100%;max-width:240px;height:auto;max-height:110px;margin-top:auto;align-self:center}
.edlights .edrooms,.edlights .edsub{display:none}

/* Plants in the middle column (evenings): one tidy line per group, names never wrap; watering is done from the garden page */
.hym>.m-plants .edbar{grid-template-columns:minmax(0,1fr) 34% 38px!important;gap:8px}
.hym>.m-plants .edbar>span:first-child{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hym>.m-plants .edwbtn{display:none!important}
.hym>.m-plants .edh{font-size:24px!important;line-height:1.1}

/* The calendar never shrinks past the next plan: when the middle column is tight, the list keeps its first line */
.hym.tight .edweek .edwlist{display:flex!important;flex:0 0 auto}
.hym.tight .edweek .edwlist>span:nth-child(n+2),.hym.tight .edweek .edwlist .more{display:none!important}
.hym.tight .edweek .edwlist>span:first-child em{-webkit-line-clamp:1!important;white-space:nowrap!important;display:block!important;overflow:hidden;text-overflow:ellipsis}
.hym.tight .edweek .edwlist>span:first-child{border-bottom:none!important;padding-bottom:0!important;white-space:nowrap!important}
/* No "open this" prompts on tiles: every tile opens when tapped, and everyone knows it */
.edlink,.edchev,.hyx,.edwk,.wklink{display:none!important}

/* Opened pages: a clear way home, top right where everyone looks for an ×, big enough to hit from across the kitchen */
.shome{position:absolute!important;top:18px;right:22px;z-index:30;height:56px!important;padding:0 18px 0 24px!important;font-size:18px!important;gap:10px!important;box-shadow:0 2px 10px rgba(42,34,27,.18)}
.shome span{font-size:28px!important;margin-top:-3px}
.amb .story .kicker,.amb .plantstory .pright>.h1{padding-right:190px;box-sizing:border-box}

/* No empty space at the foot of a column: whatever tile is last stretches to the bottom */
/* (the right column already has its own filler, the weather tile; the small tiles there keep their size) */
.home.hy .hyf>.slot:last-child,.home.hy .hym>.slot:last-child{flex-grow:1!important;min-height:0}
.home.hy .hyf>.slot:last-child>.ed,.home.hy .hym>.slot:last-child>.ed{height:100%;box-sizing:border-box}

/* Inside tile: the kitchen's air (PM2.5 as US AQI) under the setpoint */

/* Pik's line never gets cut off: the bubble keeps its full height and Up next gives up rows instead */
.home.hy .bubble{flex:0 0 auto!important;overflow:visible}
.home.hy .bubble .line{display:block;-webkit-line-clamp:unset}
.home.hy .panel.now{min-height:0;overflow:hidden}

/* the air outside, on the weather tile right under the conditions (kept when the rail is tight, which
   hides the hours and the sunset line: 2026-12-09 the kitchen screen showed no air at all) */
.edout .edairrow{display:flex;font-size:12px;margin-top:5px}
.edout .edair{cursor:pointer;display:inline-flex;align-items:center;gap:6px;font-weight:600;color:inherit}
.edout .edair i{width:8px;height:8px;border-radius:50%;flex:none;background:#5FAF63}
.edout .edair b{font-weight:700;margin-left:1px}
.edout .edair.mod i{background:#E0B83A}.edout .edair.poor i{background:#F0913A}.edout .edair.bad i{background:#E5534B}
.edout .edair.vbad i{background:#A15DBF}.edout .edair.haz i{background:#8C2F39}
.edout .edair.poor,.edout .edair.bad,.edout .edair.vbad,.edout .edair.haz{color:#C2410C}
.edout.night .edair.poor,.edout.night .edair.bad,.edout.night .edair.vbad,.edout.night .edair.haz{color:#FFD9B0}

/* Frase del día, interactive (2026-12-13): the phrase plays when tapped; meaning hidden until asked for */
.ed.edphrase .phes{all:unset;cursor:pointer;font-family:var(--serif);font-weight:400;font-size:30px;line-height:1.08;color:#FFF6EF;display:inline-flex;align-items:baseline;gap:8px}
.hym>.m-flex .ed.edphrase .phes{font-size:26px}
.ed.edphrase .phes .phspk{width:20px;height:20px;flex:none;opacity:.75;transform:translateY(2px)}
.ed.edphrase .phes.on .phspk{opacity:1;animation:phpulse 1s ease-in-out infinite}
@keyframes phpulse{50%{transform:translateY(2px) scale(1.18)}}
.phreveal{all:unset;cursor:pointer;margin-top:4px;font-size:14px;color:#FBEDE4;padding:6px 10px;border:1px dashed rgba(251,237,228,.5);border-radius:10px;align-self:flex-start}
.phreveal b{font-weight:600;color:#FFF6EF}
.phbtns{display:flex;gap:6px;margin-top:auto;padding-top:6px;flex-wrap:wrap}
.phb{all:unset;cursor:pointer;font-size:12.5px;font-weight:600;color:#7A3A22;background:#FBEDE4;border-radius:999px;padding:6px 12px}
.phb[aria-pressed]{background:#FFF6EF;box-shadow:0 0 0 2px #FFF6EF inset}
.ed.edphrase .sohead{display:flex;align-items:center;justify-content:space-between;gap:8px}
.sotab{all:unset;cursor:pointer;font-size:11px;letter-spacing:.6px;text-transform:uppercase;font-weight:600;color:#FBEDE4;border:1px solid rgba(251,237,228,.45);border-radius:999px;padding:2px 9px}
.ed.edsofia{gap:7px}
.somod{font-size:12px;color:#F1C2AC;margin-top:-3px}
.soprompt{font-size:19px;line-height:1.32;color:#FFF6EF}
.soes{font-family:var(--serif);font-style:italic}
.sochoices{display:flex;flex-direction:column;gap:8px;margin-top:4px}
.sochoice{all:unset;cursor:pointer;font-family:var(--serif);font-style:italic;font-size:22px;line-height:1.2;color:#FFF6EF;background:rgba(255,246,239,.1);border:1px solid rgba(251,237,228,.35);border-radius:14px;padding:10px 14px}
.sochoice.ok{background:#FBEDE4;color:#5E2C18;border-color:#FBEDE4}
.sochoice.no{border-style:dashed;color:#F6CBB5;background:transparent}
.sochoice.dim{opacity:.45}
.sofb{font-size:16px;line-height:1.35;color:#FBEDE4}
.sofb.ok{color:#FFF6EF}
.tnmore{flex:1 1 0;min-height:0;display:flex;flex-flow:column wrap;align-content:flex-start;overflow:hidden;gap:12px;margin-top:4px;container-type:size}
.tnmore>*{width:100%;flex:none}
.tnstats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;padding-top:9px;border-top:1px solid rgba(242,238,232,.12)}
.tnstats span{display:flex;flex-direction:column;gap:2px;min-width:0}
.tnstats b{font-family:var(--serif);font-weight:400;font-size:24px;line-height:1.05;color:#FFFFFF;font-variant-numeric:tabular-nums}
.tnstats i{font-style:normal;font-size:12px;color:#A79F95;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tnsec{display:block;font-size:11.5px;letter-spacing:.12em;text-transform:uppercase;font-weight:700;color:#C9B48A;margin-bottom:8px}
.tnbars{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px 18px}
.tnbar{display:grid;grid-template-columns:82px minmax(0,1fr) 26px;align-items:center;gap:8px;font-size:13px}
.tnbar i{font-style:normal;color:#D9D2C8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tnbar em{display:block;height:6px;border-radius:3px;background:rgba(242,238,232,.1);overflow:hidden}
.tnbar u{display:block;height:100%;border-radius:3px;background:#8FBF7A}
.tnbar u.mid{background:#E2B85C}.tnbar u.lo{background:#D9785B}
.tnbar b{font-weight:600;color:#F2EEE8;text-align:right;font-variant-numeric:tabular-nums}
.tnup{display:flex;flex-direction:column;gap:5px}
.tnmove{display:flex;justify-content:space-between;gap:12px;font-size:14.5px;border-bottom:1px solid rgba(242,238,232,.07);padding-bottom:5px}
.tnmove i{font-style:normal;color:#F2EEE8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tnmove b{font-weight:500;color:#E2B85C;white-space:nowrap;font-variant-numeric:tabular-nums}
.tnmoremv{font-size:12.5px;color:#A79F95}
.sofoot{margin-top:auto;display:flex;flex-direction:column;gap:10px}
.sofoot .phbtns{margin-top:0;padding-top:0}
.sotally{display:flex;align-items:center;gap:10px;font-size:12.5px;letter-spacing:.4px;color:#F1C2AC}
.sodots{display:flex;gap:4px}
.sodots i{width:9px;height:9px;border-radius:50%;border:1.5px solid rgba(251,237,228,.6)}
.sodots i.ok{background:#FBEDE4;border-color:#FBEDE4}
.tnul{white-space:nowrap;font-size:11px!important}
.hyf>.hypair{flex:1 1 0;min-height:0;display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);grid-template-rows:minmax(0,1fr);gap:14px}
.hypair>.slot{min-height:0;min-width:0;display:flex}
.hypair>.slot>.ed{height:100%;width:100%}
.hypair>.f-energy .edsvgw{max-height:none!important;min-height:90px!important;flex:1 1 auto}
.hypair>.f-energy .edsparkw{flex:1 1 auto!important}
.f-pair .soprompt{font-size:17px;line-height:1.3}
.f-pair .sochoice{font-size:19px;padding:8px 12px}
.f-pair .sochoices{gap:6px}
.f-pair .sofb{font-size:14.5px}
.f-pair .edsofia{gap:6px}
.sonext{display:block;height:3px;border-radius:2px;background:rgba(251,237,228,.85);transform-origin:left;animation:sonext linear forwards}
@keyframes sonext{from{transform:scaleX(1)}to{transform:scaleX(0)}}
.somod{display:flex;align-items:center;gap:8px}
.somod .sodots{margin-left:auto;gap:3px}
.somod .sodots i{width:7px;height:7px}
.soans{display:flex;flex-direction:column;gap:6px;margin-top:4px}
.soverdict{font-size:12px;letter-spacing:.12em;text-transform:uppercase;font-weight:700;color:#F6CBB5}
.sochoice.ok.on{box-shadow:0 0 0 3px rgba(251,237,228,.35)}
.solinks{display:flex;justify-content:flex-end;gap:18px}
.solink{all:unset;cursor:pointer;font-size:14px;font-weight:600;color:#FBEDE4;padding:4px 0}
.edsofia .sofoot{gap:12px}
.sohr{display:flex;align-items:center;gap:10px}
.socount{font-size:12px;letter-spacing:.4px;font-weight:700;color:#FFF6EF;font-variant-numeric:tabular-nums}
.socount.met{color:#1B1A1E;background:#FBEDE4;border-radius:999px;padding:2px 8px}
.sodoneh{font-family:var(--serif);font-weight:400;font-size:34px;line-height:1.05;color:#FFF6EF;margin-top:auto}
.sodones{font-size:15px;color:#F6CBB5}
.edsofia .sohead>span:first-child,.sohr,.socount,.sotab{white-space:nowrap}
.edsofia .sohead{flex-wrap:nowrap;min-width:0}
.mbtns{display:flex;align-items:center;gap:16px;margin-top:30px;flex-wrap:wrap}
.pill.mbig{font-size:19px;padding:14px 30px;min-height:56px}
.tnmore>.tnlead{display:block;height:0;width:100%;margin:0;flex:none}
.tnrdline{font-size:13.5px;color:#D9D2C8;line-height:1.35;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tnrdline b{font-weight:700;color:#C9B48A;letter-spacing:.04em}
.tnrdline span{color:#6F6960}
.tnmore>.tnrd{display:none}
@container (min-height: 290px){.tnmore>.tnrd{display:block}.tnmore>.tnrdline{display:none}}
`;var hn="pik_trail_geo_v3",At={};try{At=JSON.parse(localStorage.getItem(hn)||"{}")}catch{}var _e=new Set,qi=new Set;function un(c){return qi.add(c),()=>qi.delete(c)}var Ia=6371e3;function Z(c,l){let t=(l[0]-c[0])*Math.PI/180,e=(l[1]-c[1])*Math.PI/180,i=Math.sin(t/2)**2+Math.cos(c[0]*Math.PI/180)*Math.cos(l[0]*Math.PI/180)*Math.sin(e/2)**2;return 2*Ia*Math.asin(Math.sqrt(i))}var gn=c=>c.replace(/[.*+?^${}()|[\]\\"]/g,"\\$&");function Oa(c){return c.replace(/\b(trail|loop|path|hike|trailhead|out and back)\b/gi," ").split(/\s+(?:and|&|to|via)\s+/i).map(l=>l.replace(/\s+/g," ").trim()).filter(l=>l.length>2)}function mn(c,l,t){let e=t;if(e&&Array.isArray(e.lines)&&Array.isArray(e.head))return e;let i=At[c];return i&&Date.now()-i.at<(i.geo?30*864e5:i.fail?20*6e4:864e5)?i.geo:(l&&qa(c,l),i?i.geo:void 0)}async function Gi(c){let l="";try{l=localStorage.getItem("pik_overpass")||""}catch{}for(let t of[l,"https://overpass-api.de/api/interpreter","https://maps.mail.ru/osm/tools/overpass/api/interpreter","https://overpass.kumi.systems/api/interpreter","https://overpass.private.coffee/api/interpreter"].filter(Boolean))try{let e=new AbortController,i=setTimeout(()=>e.abort(),2e4),s=await fetch(t,{method:"POST",body:"data="+encodeURIComponent(c),signal:e.signal});if(clearTimeout(i),!s.ok)continue;let n=await s.text();try{return JSON.parse(n)}catch{continue}}catch{}return null}var ja=/^(peak|mountain|mtn|hill|hills|canyon|lake|loop|ridge|falls|highland|highlands|summit|point|creek|valley|park)$/i;async function Wa(c,l,t){let e=c.split(/\s+/),i=e.length>1&&!ja.test(e[1])?e[0]+" "+e[1]:e[0];if(i.length<4)return null;let s=gn(i),n=await Gi(`[out:json][timeout:40];(node["natural"~"peak|hill|saddle"]["name"~"^${s}",i](${t});nwr["leisure"~"park|nature_reserve"]["name"~"^${s}",i](${t});nwr["boundary"="protected_area"]["name"~"^${s}",i](${t}););out center 20;`);if(!n)return;let a=c.toLowerCase(),r=(n.elements||[]).map(y=>({n:(y.tags&&y.tags.name||"").toLowerCase(),p:isFinite(Number(y.lat))?[Number(y.lat),Number(y.lon)]:y.center?[y.center.lat,y.center.lon]:null})).filter(y=>!!y.p);if(!r.length)return null;let d=r.sort((y,x)=>+(x.n===a)-+(y.n===a)||Number(x.n.startsWith(a))-Number(y.n.startsWith(a))||Z(y.p,l)-Z(x.p,l))[0].p,o=1800,h=await Gi(`[out:json][timeout:40];way["highway"~"path|footway|track|bridleway"](around:${o},${d[0]},${d[1]});out geom;`);if(!h)return;let g=[];if((h.elements||[]).filter(y=>y.geometry&&y.geometry.length>1).forEach(y=>{let x=[];y.geometry.forEach(w=>{let v=[w.lat,w.lon];Z(v,d)<o?x.push(v):(x.length>1&&g.push(x),x=[])}),x.length>1&&g.push(x)}),!g.length)return null;let u=y=>[Math.round(y[0]*1e5)/1e5,Math.round(y[1]*1e5)/1e5],f=g.map(y=>{let x=[];return y.forEach((w,v)=>{(!x.length||v===y.length-1||Z(w,x[x.length-1])>25)&&x.push(u(w))}),x}).filter(y=>y.length>1).slice(0,60),b=f.flatMap(y=>[y[0],y[y.length-1]]),k=b.slice().sort((y,x)=>Z(y,l)-Z(x,l))[0];return{lines:f,head:k,ends:[d].concat(b.slice(0,5)),fixed:!1}}async function qa(c,l){if(_e.has(c))return;_e.add(c);let t=e=>{At[c]={at:Date.now(),geo:e};try{localStorage.setItem(hn,JSON.stringify(At))}catch{}qi.forEach(i=>i())};try{let e=Oa(c);if(!e.length){t(null);return}let i=[Math.round(l[0]*10)/10,Math.round(l[1]*10)/10],s=.7,n=[i[0]-s,i[1]-s,i[0]+s,i[1]+s].map($=>$.toFixed(2)).join(","),a=`[out:json][timeout:40];(way["highway"~"path|footway|track|bridleway|cycleway"]["name"~"^(${e.map(gn).join("|")})",i](${n});node["highway"="trailhead"](${n}););out geom;`,r=await Gi(a);if(!r){At[c]={at:Date.now(),geo:At[c]?At[c].geo:null,fail:!0},_e.delete(c);return}let d=(r.elements||[]).filter($=>$.type==="node"&&isFinite(Number($.lat))).map($=>({n:$.tags&&$.tags.name||"",p:[Number($.lat),Number($.lon)]})),o=(r.elements||[]).filter($=>$.geometry&&$.geometry.length>1).map($=>({n:$.tags&&$.tags.name||"",pts:$.geometry.map(S=>[S.lat,S.lon])})),h=($,S)=>$.n.toLowerCase().startsWith(S.toLowerCase()),g=o.filter($=>h($,e[0]));if(!g.length){let $=await Wa(e[0],l,n);if($===void 0){At[c]={at:Date.now(),geo:null,fail:!0},_e.delete(c);return}t($);return}let u=g.slice().sort(($,S)=>Z($.pts[0],l)-Z(S.pts[0],l))[0];g=g.filter($=>$.pts.some(S=>Z(S,u.pts[0])<3e3));let f=g.flatMap($=>$.pts),b=[f.reduce(($,S)=>$+S[0],0)/f.length,f.reduce(($,S)=>$+S[1],0)/f.length],k=g.map($=>$.pts);e.slice(1).forEach($=>o.filter(S=>h(S,$)).forEach(S=>{let E=[];S.pts.forEach(B=>{Z(B,b)<2500?E.push(B):(E.length>1&&k.push(E),E=[])}),E.length>1&&k.push(E)}));let y=$=>g.some(S=>S.pts.some(E=>Z($,E)<350)),x=d.filter($=>y($.p)).sort(($,S)=>Number(S.n.toLowerCase().includes(e[0].toLowerCase()))-Number($.n.toLowerCase().includes(e[0].toLowerCase())))[0],w=g.flatMap($=>[$.pts[0],$.pts[$.pts.length-1]]),v=x?x.p:w.sort(($,S)=>Z($,l)-Z(S,l))[0],C=$=>[Math.round($[0]*1e5)/1e5,Math.round($[1]*1e5)/1e5],_=k.map($=>{let S=[];return $.forEach((E,B)=>{(!S.length||B===$.length-1||Z(E,S[S.length-1])>25)&&S.push(C(E))}),S}).filter($=>$.length>1);t({lines:_,head:C(v),ends:[...new Map(w.map($=>[C($).join(","),C($)])).values()].slice(0,6),fixed:!!x})}catch{_e.delete(c)}}var It=256;function Wi(c,l){let t=It*2**l,e=Math.sin(c[0]*Math.PI/180);return[(c[1]+180)/360*t,(.5-Math.log((1+e)/(1-e))/(4*Math.PI))*t]}function Ga(c){let l=c.target,t=Number(l.dataset.tries||0);if(!(t>=3)){if(l.dataset.tries=String(t+1),t===2&&/opentopomap/.test(l.src)){let e=/\/(\d+)\/(\d+)\/(\d+)\.png$/.exec(l.src);e&&(l.src="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/"+e[1]+"/"+e[3]+"/"+e[2]);return}/opentopomap/.test(l.src)&&t!==2&&setTimeout(()=>{l.src=l.src.replace(/https:\/\/([abc])\./,(e,i)=>"https://"+"abc"[("abc".indexOf(i)+1)%3]+".")},1200*(t+1))}}function oi(c,l,t,e={}){let i=c.flatMap(v=>v.geo.lines.flat().concat([v.geo.head]));if(e.home&&i.push(e.home),!i.length)return p``;let s=e.pad??28,n=e.maxZ??15;for(;n>6;n--){let v=i.map($=>Wi($,n)),C=Math.max(...v.map($=>$[0]))-Math.min(...v.map($=>$[0])),_=Math.max(...v.map($=>$[1]))-Math.min(...v.map($=>$[1]));if(C<=l-2*s&&_<=t-2*s)break}let a=i.map(v=>Wi(v,n)),r=(Math.max(...a.map(v=>v[0]))+Math.min(...a.map(v=>v[0])))/2,d=(Math.max(...a.map(v=>v[1]))+Math.min(...a.map(v=>v[1])))/2,o=e.bleed??160;l+=2*o,t+=2*o;let h=r-l/2,g=d-t/2,u=[];for(let v=Math.floor(h/It);v<=Math.floor((h+l)/It);v++)for(let C=Math.floor(g/It);C<=Math.floor((g+t)/It);C++){let _="abc"[(v+C)%3],$=e.flat?`https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/${n}/${C}/${v}`:`https://${_}.tile.opentopomap.org/${n}/${v}/${C}.png`,S=`left: ${Math.floor(v*It-h)}px; top: ${Math.floor(C*It-g)}px`;u.push(p`<img class=${"tmt"+(e.flat?" flat":"")} alt="" referrerpolicy="no-referrer" style=${S} src=${$} @error=${Ga}>`),e.flat&&u.push(p`<img class="tmt lbl" alt="" referrerpolicy="no-referrer" style=${S} src=${`https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/${n}/${C}/${v}`}>`)}let f=v=>{let C=Wi(v,n);return[C[0]-h,C[1]-g]},b=v=>v.map((C,_)=>(_?"L":"M")+f(C).map($=>$.toFixed(1)).join(" ")).join(" "),k=e.home?f(e.home):null,y=A`<path d="M-4.5 1 L0 -3.5 L4.5 1 V4.5 H-4.5Z" fill="#fff"></path>`,x=(v,C,_,$)=>{let S=36+7.6*_.length+($===null?0:20),E=26,B=Math.max(6,Math.min(l-S-6,v-S/2)),I=Math.max(6,Math.min(t-E-6,C-E/2));return A`<g transform=${`translate(${B} ${I})`}><rect width=${S} height=${E} rx="13" fill="#FCF8F1" stroke="#E6DACB"></rect>
<circle cx="13" cy="13" r="9" fill="#9A5530"></circle><g transform="translate(13 13.4) scale(.85)">${y}</g>
<text x="27" y="17" font-family="Instrument Sans, sans-serif" font-size="12" font-weight="600" fill="#2A221B">${_}</text>
${$===null?m:A`<g transform=${`translate(${S-13} 13) rotate(${$})`}><path d="M-2 -4 L2.5 0 L-2 4" fill="none" stroke="#9A5530" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"></path></g>`}</g>`},w=m;if(e.homeEdge){let v=f(e.homeEdge.ll),C=l/2,_=t/2,$=v[0]-C,S=v[1]-_,E=22;if(v[0]>E&&v[0]<l-E&&v[1]>E&&v[1]<t-E)w=x(v[0],v[1],e.homeEdge.label,null);else{let B=Math.min((l/2-E)/Math.abs($||1e-6),(t/2-E)/Math.abs(S||1e-6));w=x(C+$*B,_+S*B,e.homeEdge.label,Math.atan2(S,$)*180/Math.PI)}}return p`<div class="tmap" style=${`width: ${l}px; height: ${t}px`}>${u}
<svg class="tmo" viewBox=${`0 0 ${l} ${t}`} width=${l} height=${t} aria-hidden="true">${A`
<defs><filter id="hchip" x="-20%" y="-40%" width="140%" height="180%"><feDropShadow dx="0" dy="2" stdDeviation="2.2" flood-color="#3A2414" flood-opacity=".2"></feDropShadow></filter></defs>
${c.map(v=>v.geo.lines.map(C=>A`<path d=${b(C)} fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".9"></path><path d=${b(C)} fill="none" stroke=${v.color} stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"></path>`))}
${k?x(k[0],k[1],"Home",null):m}
${w}
${Ua(c.map(v=>f(v.geo.head))).map((v,C)=>{let _=c[C],$=v[2]!==v[0]||v[3]!==v[1];return A`${$?A`<path d=${`M${v[0]} ${v[1]} L${v[2]} ${v[3]}`} stroke=${_.color} stroke-width="2" stroke-linecap="round"></path><circle cx=${v[0]} cy=${v[1]} r="3.6" fill=${_.color} stroke="#fff" stroke-width="1.6"></circle>`:m}<g transform=${`translate(${v[2]} ${v[3]})`}><path d="M0 0 C-7 -9 -11 -14 -11 -20 A11 11 0 0 1 11 -20 C11 -14 7 -9 0 0Z" fill=${_.color} stroke="#fff" stroke-width="2.5"></path><text x="0" y="-16" text-anchor="middle" font-family="Instrument Sans, sans-serif" font-size="11" font-weight="700" fill="#fff">${_.label}</text></g>`})}
`}</svg>
<span class="tmattr">© OpenStreetMap · OpenTopoMap</span></div>`}function Ua(c){let l=c.map(t=>[t[0],t[1],t[0],t[1]]);for(let t=0;t<l.length;t++)for(let e=t+1;e<l.length;e++){let i=l[e][2]-l[t][2],s=l[e][3]-l[t][3];if(Math.hypot(i,s)<30){let n=i>=0?1:-1;l[t][2]-=n*17,l[e][2]+=n*17,l[t][3]-=6,l[e][3]-=6}}return l}var Ot={RNO:["Reno",39.4991,-119.7681],SFO:["San Francisco",37.6213,-122.379],OAK:["Oakland",37.7126,-122.2197],SJC:["San Jose",37.3639,-121.9289],SMF:["Sacramento",38.6954,-121.5908],LAX:["Los Angeles",33.9416,-118.4085],BUR:["Burbank",34.2007,-118.3587],SAN:["San Diego",32.7338,-117.1933],PSP:["Palm Springs",33.8297,-116.5067],LAS:["Las Vegas",36.084,-115.1537],PHX:["Phoenix",33.4342,-112.0116],SLC:["Salt Lake City",40.7899,-111.9791],BOI:["Boise",43.5644,-116.2228],PDX:["Portland",45.5898,-122.5951],SEA:["Seattle",47.4502,-122.3088],ANC:["Anchorage",61.1743,-149.9963],HNL:["Honolulu",21.3245,-157.9251],OGG:["Maui",20.8986,-156.4305],DEN:["Denver",39.8561,-104.6737],ABQ:["Albuquerque",35.0402,-106.6092],DFW:["Dallas",32.8998,-97.0403],DAL:["Dallas",32.8471,-96.8518],IAH:["Houston",29.9902,-95.3368],HOU:["Houston",29.6454,-95.2789],AUS:["Austin",30.1975,-97.6664],SAT:["San Antonio",29.5337,-98.4698],MCI:["Kansas City",39.2976,-94.7139],ICT:["Wichita",37.6499,-97.4331],MSP:["Minneapolis",44.8848,-93.2223],ORD:["Chicago",41.9742,-87.9073],MDW:["Chicago",41.7868,-87.7522],STL:["St. Louis",38.7499,-90.37],DTW:["Detroit",42.2162,-83.3554],ATL:["Atlanta",33.6407,-84.4277],SAV:["Savannah",32.1276,-81.2021],CLT:["Charlotte",35.214,-80.9431],RDU:["Raleigh",35.8801,-78.788],BNA:["Nashville",36.1263,-86.6774],MSY:["New Orleans",29.9934,-90.258],MCO:["Orlando",28.4312,-81.3081],MIA:["Miami",25.7959,-80.287],FLL:["Fort Lauderdale",26.0742,-80.1506],TPA:["Tampa",27.9772,-82.5311],IAD:["Washington",38.9531,-77.4565],DCA:["Washington",38.8512,-77.0402],BWI:["Baltimore",39.1774,-76.6684],PHL:["Philadelphia",39.8744,-75.2424],EWR:["Newark",40.6895,-74.1745],JFK:["New York",40.6413,-73.7781],LGA:["New York",40.7769,-73.874],BOS:["Boston",42.3656,-71.0096],PVR:["Puerto Vallarta",20.6801,-105.2541],SJD:["Los Cabos",23.1518,-109.7215],CUN:["Canc\xFAn",21.0365,-86.8771],MEX:["Mexico City",19.4361,-99.0719],GDL:["Guadalajara",20.5218,-103.3112],OAX:["Oaxaca",16.9999,-96.7266],MID:["M\xE9rida",20.937,-89.6577],ZIH:["Zihuatanejo",17.6016,-101.4605],YVR:["Vancouver",49.1967,-123.1815],LHR:["London",51.47,-.4543],CDG:["Paris",49.0097,2.5479]};function rt(c,l="RNO"){let t=[],e={};for(let i of c.matchAll(/\b([A-Z]{3})\b(?:\s+(\d{1,2}:\d{2}\s*[AP]M))?/g)){let s=i[1];!Ot[s]||s===l||t.includes(s)||(t.push(s),i[2]&&(e[s]=i[2]))}return t.map((i,s)=>({code:i,city:Ot[i][0],at:e[i],final:s===t.length-1}))}var fn={},Ui=new Set;function xn(c){return Ui.add(c),()=>Ui.delete(c)}function ee(c){let l=Ot[c];if(!l)return null;let t=fn[c]||(fn[c]={at:0});if(!t.busy&&Date.now()-t.at>36e5){t.busy=!0;let e=`https://api.open-meteo.com/v1/forecast?latitude=${l[1]}&longitude=${l[2]}&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,weather_code&hourly=temperature_2m,weather_code,precipitation_probability&temperature_unit=fahrenheit&timezone=auto&forecast_days=7`;fetch(e).then(i=>i.ok?i.json():Promise.reject(i.status)).then(i=>{let s=i.daily,n=i.hourly;t.wx={days:s.time.map((a,r)=>({date:a,hi:Math.round(s.temperature_2m_max[r]),lo:Math.round(s.temperature_2m_min[r]),rain:s.precipitation_probability_max[r]??0,code:s.weather_code[r]})),hourly:n.time.map((a,r)=>({t:a,temp:Math.round(n.temperature_2m[r]),code:n.weather_code[r],rain:n.precipitation_probability[r]??0}))},t.at=Date.now(),Ui.forEach(a=>a())}).catch(()=>{t.at=Date.now()-3e6}).finally(()=>{t.busy=!1})}return t.wx||null}function ht(c){return c===0?"Clear":c<=2?"Partly cloudy":c===3?"Cloudy":c<=48?"Fog":c<=57?"Drizzle":c<=65||c>=80&&c<=82?c===65||c===82?"Heavy rain":"Rain":c<=67?"Freezing rain":c<=77||c===85||c===86?c===75||c===86?"Heavy snow":"Snow":"Thunderstorms"}function ie(c){return[45,48,56,57,65,66,67,82,85,86].includes(c)||c>=71&&c<=77||c>=95}function yn(c,l,t){let e=c.days.find(s=>s.date===l),i;if(t){let s=/(\d{1,2}):(\d{2})\s*([AP])M/i.exec(t);if(s){let n=Number(s[1])%12+(s[3].toUpperCase()==="P"?12:0)+(Number(s[2])>=30?1:0);i=c.hourly.find(a=>a.t===`${l}T${String(Math.min(n,23)).padStart(2,"0")}:00`)}}return{day:e,land:i}}function Ce(c){let l=[],t=/\b([A-Z0-9]{2}\s?\d{1,4})\s+([A-Z]{3})\s+(\d{1,2}:\d{2}\s*[AP]M)\s*(?:→|->|to)\s*([A-Z]{3})\s+(\d{1,2}:\d{2}\s*[AP]M)/g;for(let e of c.matchAll(t))!Ot[e[2]]||!Ot[e[4]]||l.push({flight:e[1].replace(/\s+/," "),from:e[2],dep:e[3].replace(/\s+/," "),to:e[4],arr:e[5].replace(/\s+/," ")});return l}function Vi(c){return Ot[c]?Ot[c][0]:c}var Yi={};[["America/Los_Angeles","RNO SFO OAK SJC SMF LAX BUR SAN PSP LAS PDX SEA"],["America/Phoenix","PHX"],["America/Denver","SLC BOI DEN ABQ"],["America/Anchorage","ANC"],["Pacific/Honolulu","HNL OGG"],["America/Chicago","DFW DAL IAH HOU AUS SAT MCI ICT MSP ORD MDW STL BNA MSY"],["America/New_York","DTW ATL SAV CLT RDU MCO MIA FLL TPA IAD DCA BWI PHL EWR JFK LGA BOS"],["America/Bahia_Banderas","PVR"],["America/Mazatlan","SJD"],["America/Cancun","CUN"],["America/Mexico_City","MEX GDL OAX ZIH"],["America/Merida","MID"],["America/Vancouver","YVR"],["Europe/London","LHR"],["Europe/Paris","CDG"]].forEach(([c,l])=>l.split(" ").forEach(t=>{Yi[t]=c}));function Zi(c,l){let t=Yi[c];if(!t)return"";try{let e=new Intl.DateTimeFormat("en-US",{timeZone:t,timeZoneName:"short"}).formatToParts(new Date(l)).find(i=>i.type==="timeZoneName");return e&&!/^GMT/.test(e.value)?e.value:""}catch{return""}}function li(c,l="RNO"){let t=Ce(c);return t.length?t.map((e,i)=>({code:e.to,city:Vi(e.to),at:e.arr,final:i===t.length-1})):rt(c,l)}function bn(c,l){let t=new Intl.DateTimeFormat("en-US",{timeZone:c,hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}).formatToParts(new Date(l)),e=i=>Number((t.find(s=>s.type===i)||{value:"0"}).value);return Date.UTC(e("year"),e("month")-1,e("day"),e("hour")%24,e("minute"))-Math.floor(l/6e4)*6e4}function Va(c,l,t,e,i,s){let n=Date.UTC(c,l-1,t,e,i),a=n-bn(s,n);return a=n-bn(s,a),a}function vn(c,l){let t=l,e=(s,n)=>new Intl.DateTimeFormat("en-CA",{timeZone:s,year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date(n)),i=s=>{let n=new Date(s);return n.getFullYear()+"-"+String(n.getMonth()+1).padStart(2,"0")+"-"+String(n.getDate()).padStart(2,"0")};return c.map(s=>{let n=Yi[s.code],a=s.at?/(\d{1,2}):(\d{2})\s*([AP])M/i.exec(s.at):null;if(!n||!a)return n?e(n,t):i(t);let r=Number(a[1])%12+(a[3].toUpperCase()==="P"?12:0),d=Number(a[2]),[o,h,g]=e(n,t).split("-").map(Number);for(let u=0;u<3;u++){let f=Va(o,h,g+u,r,d,n);if(f>=t-5*6e4)return t=f,e(n,f)}return e(n,t)})}function kn(c){let l=0,t=0;return c.forEach(e=>{if(e.status!=="needs_action")return;l++;let i=(e.description||"").match(/^\s*Value\s*:\s*\$?([0-9.,]+)/im);i&&(t+=parseFloat(i[1].replace(/,/g,""))||0)}),{bottles:l,value:t}}var Ya=c=>c.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,""),K=c=>{if(!c)return null;let l=parseFloat(c.state);return isFinite(l)?l:null},Za={"clear-night":"Clear",cloudy:"Cloudy",exceptional:"Wild weather",fog:"Foggy",hail:"Hail",lightning:"Storms","lightning-rainy":"Storms",partlycloudy:"Partly cloudy",pouring:"Pouring",rainy:"Rain",snowy:"Snow","snowy-rainy":"Sleet",sunny:"Sunny",windy:"Windy","windy-variant":"Windy"},jt=c=>Za[c]||(c?c.charAt(0).toUpperCase()+c.slice(1):"");function ut(c){let l={};return(c||"").split(",").forEach(t=>{let[e,i]=t.split(":");e&&i&&isFinite(+i)&&(l[e]=+i*1e3)}),l}function Fe(c){let l=Date.now();return Object.keys(c).filter(t=>c[t]>l).map(t=>t+":"+Math.round(c[t]/1e3)).join(",").slice(0,255)}function di(c,l,t){let e={};return t.filter(i=>i.status!=="completed").forEach(i=>{let s=/^Group:\s*(.+)$/m.exec(i.description||"");s&&(e[s[1].trim()]=(e[s[1].trim()]||0)+1)}),(c.plant_groups||[]).filter(i=>i.sensor).map(i=>{let s=K(l.states[i.sensor]),n=i.dry_entity?K(l.states[i.dry_entity]):null;return{id:Ya(i.name),room:i.name,ind:i.indicator||"sensor plant",plants:e[i.name]||0,thr:n??i.dry??25,m:s===null?-1:Math.round(s),sensor:i.sensor,live:s!==null}})}function Ki(c){return c.filter(l=>l.status!=="completed").length}function gt(c){if(!c)return{};try{let l=JSON.parse(c);return l&&typeof l=="object"?l:{detail:c}}catch{return{detail:c}}}var wn=c=>{let l=String(c||"0:0:0").split(":").map(Number);return((l[0]||0)*3600+(l[1]||0)*60+(l[2]||0))*1e3};function mt(c,l){let t=[],e=Date.now();for(let i=1;i<=l;i++){let s=c.states["timer.kitchen_"+i],n=c.states["input_text.kitchen_timer_"+i];if(!s||!n||!n.state||n.state==="unknown")continue;let a=n.state.indexOf("|"),r=a>0?n.state.slice(a+1):n.state;if(!r)continue;let d=wn(s.attributes.duration)||6e4;if(s.state==="active"){let o=Date.parse(String(s.attributes.finishes_at));t.push({id:i,label:r,total:d,end:o,rang:o<=e})}else s.state==="paused"?t.push({id:i,label:r,total:d,end:e+wn(s.attributes.remaining),rang:!1}):t.push({id:i,label:r,total:d,end:Date.parse(s.last_changed),rang:!0})}return t.sort((i,s)=>i.rang===s.rang?i.end-s.end:i.rang?-1:1)}function $n(){let c=new Date;return c.getFullYear()+"-"+String(c.getMonth()+1).padStart(2,"0")+"-"+String(c.getDate()).padStart(2,"0")}function _n(c){let l=new Date(c),t=e=>String(e).padStart(2,"0");return l.getFullYear()+"-"+t(l.getMonth()+1)+"-"+t(l.getDate())+" "+t(l.getHours())+":"+t(l.getMinutes())+":00"}async function pi(c,l,t=14){if(!c.callWS)return[];let e=new Date,i=await c.callWS({type:"call_service",domain:"calendar",service:"get_events",target:{entity_id:l},service_data:{start_date_time:e.toISOString(),end_date_time:new Date(e.getTime()+t*864e5).toISOString()},return_response:!0});return(i&&i.response&&i.response[l]&&i.response[l].events||[]).slice().sort((n,a)=>Date.parse(n.start)-Date.parse(a.start))}function Wt(c,l=Date.now()){let t=!/T/.test(c),e=t?new Date(c+"T12:00:00"):new Date(c),i=new Date(l);i.setHours(0,0,0,0);let s=Math.floor((new Date(e.getFullYear(),e.getMonth(),e.getDate()).getTime()-i.getTime())/864e5),n=t?"":" "+e.toLocaleTimeString([],{hour:"numeric",minute:e.getMinutes()?"2-digit":void 0}).replace(":00","");return(s<=0?t?"Today":e.getHours()>=17?"Tonight":"Today":s===1?"Tomorrow":s<7?e.toLocaleDateString([],{weekday:"short"}):e.toLocaleDateString([],{month:"short",day:"numeric"}))+n}var U="screen.media",qt="screen.video",Ka="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&family=Instrument+Serif:ital@0;1&display=swap",Ja={plant:"plants",water:"plants",weather:"weather",air:"weather",bill:"calendar",reminder:"calendar",home:"inside",light:"inside",package:"deliveries",energy:"energy",door:"doorbell"},Cn={calendar:"Plans",piks:"Your Piks",energy:"Energy",plants:"Plants",cellar:"Wine",weather:"Weather",inside:"Heat & lights",music:"Music",doorbell:"Doorbell",deliveries:"Deliveries",smoker:"Smoker",timers:"Timers",cooking:"Cooking",hikes:"Hikes",trip:"Trips",dinners:"Dinners",week:"This week"},Fn=/(chardonnay|riesling|sauvignon blanc|pinot gris|pinot grigio|albari|blanc|white|champagne|prosecco|cava|sparkling|viognier|chenin|gr[üu]ner|vermentino|moscato)/i,Sn=/(ros[ée]|blush)/i,L=c=>String(c).padStart(2,"0"),An=c=>{let l=5381;for(let t of c)l=l*33+t.charCodeAt(0)>>>0;return"e"+l.toString(36).slice(0,6)};function se(c){return c.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"}).replace(/\s?[AP]M$/i,"")}function z(c){return c.toLocaleTimeString([],{hour:"numeric",minute:c.getMinutes()?"2-digit":void 0})}function Qa(c){return c>=5&&c<11?"morning":c>=11&&c<16?"midday":c>=16&&c<21?"evening":"night"}function Xa(c){let l=Math.round((Date.now()-c)/6e4);if(l<2)return"just now";if(l<60)return l+" min ago";let t=Math.round(l/60);return t<24?t+(t===1?" hour ago":" hours ago"):new Date(c).toLocaleDateString([],{weekday:"long"})}function it(c){let l=/^\s*For:\s*(Tyler|Charlie|Both)/im.exec(c.description||"");return l?l[1].toLowerCase():""}function tr(c){let l=/from\s+(Tyler|Charlie)/i.exec((c.description||"").split(`
`)[0]);return l?l[1]:""}var P=c=>/T/.test(c.start)?Date.parse(c.start):new Date(c.start+"T00:00:00").getTime(),ft=c=>/T/.test(c.end)?Date.parse(c.end):new Date(c.end+"T00:00:00").getTime();function Ji(c=!1){return p`<svg class=${"ridge"+(c?" big":"")} viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true">
<path d="M0 70 L40 52 L70 62 L110 34 L150 58 L190 40 L230 60 L270 30 L310 55 L350 44 L400 60 L400 120 L0 120Z" fill="rgba(255,255,255,.10)"></path>
<path d="M0 88 L50 70 L90 82 L140 60 L180 80 L230 66 L280 84 L330 64 L370 78 L400 72 L400 120 L0 120Z" fill="rgba(0,0,0,.16)"></path>
<path d="M0 104 L60 92 L120 100 L170 88 L230 102 L290 90 L350 100 L400 94 L400 120 L0 120Z" fill="rgba(0,0,0,.24)"></path></svg>`}var W=class W extends j{constructor(){super(...arguments);this.config={type:"custom:pik-home-card"};this._hass=void 0;this.feedItems=[];this.plantItems=[];this.cellarItems=[];this.hourly=[];this.ckLocal={};this._ckSeen="";this.rateHike=null;this.lastPlayed=null;this._lastAt=0;this._artFor="";this._lookFor="";this._lookAt=0;this._lookArt=null;this.ruleItems=[];this.hikeItems=[];this.dinnerItems=[];this.groceryItems=[];this.calEvents=[];this.calAt=0;this.calOkAt=0;this.calFailed=!1;this.calBusy=!1;this.hi=null;this.low=null;this.cook=null;this.cookAt=0;this.hist=null;this.histAt=0;this.unsubs=[];this.subscribing=!1;this.now=Date.now();this.touched=Date.now();this.layer="home";this.storyIdx=0;this.storyCur="";this.pinned="";this._pinAt=0;this.storyAt=Date.now();this.sheet="";this.lightsRoom="";this.snoozed=(()=>{try{let t=JSON.parse(localStorage.getItem("pik-home-snoozed")||"{}"),e=Date.now();return Object.fromEntries(Object.entries(t).filter(([,i])=>typeof i=="number"&&i>e))}catch{return{}}})();this.toast="";this.cmds=new ri(()=>this.requestUpdate(),()=>!!this._hass&&this._hass.connected!==!1,t=>{let e=this.S(t);return e?e.state==="unavailable"?"unavailable":"ok":"missing"});this._seenAt=Date.now();this._thermoTo=NaN;this.talk=null;this.q="";this.a="";this.capIdx=0;this._vs="";this.onResize=()=>this.measure();this.hybrid=!1;this._geoSaved=new Set;this._mapBox={};this._nowFit=6;this._nowBoxH=0;this._nowCeil=99;this._nowCeilAt=0;this._tight={mid:!1,rail:!1,feat:!1,midH:0,railH:0,featH:0};this._tightAt=0;this.narrow=!1;this._subGen=0;this._subTries=0;this._chatAt="";this._alexaAt="";this._momSince={};this.tsize="W";this._born=Date.now();this._plan=null;this._hyShown=[];this._midWeek=!1;this._noFlex="";this._phOff=0;this._phShow=!1;this._phDay=-1;this._phAudio=new Map;this._phPlaying="";this._soOff=0;this._soPick=-1;this._soDay=-1;this._soMode="sofia";this._soLog=[];this._soMore=!1;this._soTimer=0;this._soWait=0;this._soTick=0;this._soKey="";this._soFor="";this._accents=0;this._watered=(()=>{try{let t=JSON.parse(localStorage.getItem("pik-home-watered")||"null");return t&&Date.now()-t.at<10*6e4&&t.was?t:null}catch{return null}})();this.phOpen=new Set;this.onKey=t=>{this.touched=Date.now();let e=t.composedPath()[0];if((t.key==="Enter"||t.key===" ")&&e&&e.getAttribute&&e.getAttribute("role")==="button"&&e.tagName!=="BUTTON"){t.preventDefault(),e.click();return}t.key==="Escape"&&(this.sheet?(this.sheet="",this.lightsRoom="",this.requestUpdate()):this.pinned?(this.pinned="",this.wake()):this.rateHike&&(this.rateHike=null,this.requestUpdate()))}}setConfig(t){if(!t)throw new Error("pik-home-card: missing config");this.config=t,this.requestUpdate()}set hass(t){this._hass=t,t&&(t.connected!==!1&&(this._seenAt=Date.now()),this.cmds.check(),!this.unsubs.length&&!this.subscribing&&this.subscribe(),this.refreshCal(),this.refreshCook(),this.syncVoice(),this.syncChat(),this.syncAlexa(),this.requestUpdate())}get hass(){return this._hass}getCardSize(){return 16}get devLayout(){return sr()}get hy(){if(this.hybrid)return!0;let t=this.devLayout;return t?t==="new":this.C.home_layout==="hybrid"}setDevLayout(t){nr(t),this.sheet="",this.flash(t==="new"?"Switching this screen to the new home\u2026":t==="classic"?"Switching this screen back to the classic home\u2026":"This screen follows the house setting again\u2026"),this.requestUpdate(),window.setTimeout(()=>{let e=new URL(location.href);e.searchParams.delete("pik_home"),e.href!==location.href?location.replace(e.href):location.reload()},900)}static getStubConfig(){return{type:"custom:pik-home-card"}}get H(){return this._hass}get C(){return this.config}S(t){return t===U?this.screenMedia("music"):t===qt?this.screenMedia("video"):t&&this.H?this.H.states[t]:void 0}screenMedia(t){let e=this.C.screen_media,i=e&&this.H&&this.H.states[e.session];if(!e||!i)return;let s=i.attributes,n=b=>String(s["playback_state_"+b]||""),a=b=>!!s["title_"+b]&&s["title_"+b]!=="null",r=t==="video"?e.video:e.music,d=a(r)&&["Playing","Paused","Buffering","Connecting"].includes(n(r))?r:"",o=b=>{let k=d?s[b+"_"+d]:void 0;return k==="null"||k===void 0?"":k},h=n(d),g=d?h==="Playing"||h==="Buffering"||h==="Connecting"?"playing":h==="Paused"?"paused":"idle":"idle",u=Number(o("duration")),f=Number(o("playback_position"));return{entity_id:t==="video"?qt:U,state:g,last_changed:i.last_changed,last_updated:i.last_updated,attributes:{friendly_name:"Kitchen screen",media_title:String(o("title")||""),media_artist:String(o("artist")||""),media_album_name:String(o("album")||""),media_duration:isFinite(u)&&u>0?u/1e3:void 0,media_position:isFinite(f)&&f>=0?f/1e3:void 0,media_position_updated_at:i.last_updated,app_name:t==="video"?"Prime Video":"Amazon Music",app_id:r}}}ks(t){let e=this.V;if(!e||!e.user)return"";let i="ks_"+e.satellite.replace("assist_satellite.","").replace(/_assist_satellite$/,"")+"_"+t,s=this.H.services;return s&&s.esphome&&s.esphome[i]?i:""}openApp(t){this.log("music","tap");let e=this.ks("launch_app");e?this.svc("esphome",e,{package_name:t}):window.location.href="app://"+t}screenPlay(){let t=this.C.screen_media;if(!t)return;let e=this.H.states[t.session],i=e?String(e.attributes["playback_state_"+t.music]||""):"";i&&i!=="null"?this.mediaCmd("media_play",U):this.openApp(t.music)}async saveGeo(t,e){let i=Object.assign({},e),s=String(t.raw.trailhead||"");if(!e.fixed&&s&&e.ends&&e.ends.length>1&&this.H.callWS)try{let n=await this.H.callWS({type:"config_entries/get",domain:"google_travel_time"}),a=n[0]&&n[0].entry_id;if(a){let r=null;for(let d of e.ends){let o=await this.H.callWS({type:"call_service",domain:"google_travel_time",service:"get_travel_times",service_data:{config_entry_id:a,origin:s,destination:d[0]+","+d[1],mode:"walking"},return_response:!0}),h=o.response&&o.response.routes&&o.response.routes[0]&&o.response.routes[0].distance_meters;typeof h=="number"&&(!r||h<r[0])&&(r=[h,d])}r&&(i.head=r[1])}}catch{}delete i.ends;try{await this.H.callService("todo","update_item",{item:t.uid,description:JSON.stringify(Object.assign({},t.raw,{geo:i}))},{entity_id:this.C.hikes.list})}catch{this._geoSaved.delete(t.uid)}}fitColumns(){let t=this.shadowRoot;if(!t||!this.hy||this.narrow)return;let e=!1,i=Date.now()-this._born<6e4?3e3:6e4;if((this._tight.mid||this._tight.rail||this._tight.feat)&&Date.now()-this._tightAt>i){this._tight.mid=this._tight.rail=this._tight.feat=!1,this._tightAt=Date.now(),this.requestUpdate();return}[["mid",".hym"],["rail",".hyr"],["feat",".hyf"]].forEach(([s,n])=>{let a=t.querySelector(n);if(!a)return;let r=s+"H";if(a.clientHeight!==this._tight[r]&&(this._tight[r]=a.clientHeight,this._tight[s])){this._tight[s]=!1,e=!0;return}let d=[...a.children].some(o=>{let h=o.getBoundingClientRect(),g=a.getBoundingClientRect();return h.bottom>g.bottom+2})||[...a.querySelectorAll(".ed, .tile")].some(o=>!o.closest(".f-pair")&&this.spills(o));if(d&&s==="mid"&&a.querySelector(".m-flex")){this._noFlex=this.flexKey(),e=!0;return}d&&!this._tight[s]&&(this._tight[s]=!0,this._tightAt=Date.now(),e=!0)}),e&&this.requestUpdate()}spills(t){let e=t.getBoundingClientRect();return[...t.children].some(i=>{let s=getComputedStyle(i);if(s.position==="absolute"||s.position==="fixed"||s.display==="none")return!1;let n=i.getBoundingClientRect();return n.height>0&&(n.bottom>e.bottom-2||n.top<e.top-2)})}updated(){if(this.fitColumns(),!this.narrow){let i=this.shadowRoot?.querySelector(".now .rows"),s=i?[...i.querySelectorAll(".nrow")]:[];if(i&&s.length&&s[0].offsetHeight>0){let n=i.getBoundingClientRect().bottom,a=i.querySelector(".nmore"),r=n-(a?a.getBoundingClientRect().height+4:0),d=s.filter(f=>f.getBoundingClientRect().bottom<=r+1).length,o=Math.max(...s.map(f=>f.getBoundingClientRect().height)),h=s[s.length-1].getBoundingClientRect().bottom,g=d<s.length?Math.max(2,d):s.length+Math.max(0,Math.floor((r-h)/(o+1)));!a&&d===s.length&&(g=Math.max(g,this._nowFit));let u=Math.floor(this.now/6e4);(i.clientHeight!==this._nowBoxH||u!==this._nowCeilAt)&&(this._nowBoxH=i.clientHeight,this._nowCeilAt=u,this._nowCeil=99),d<s.length&&(this._nowCeil=Math.max(2,d)),g=Math.max(2,Math.min(g,this._nowCeil)),g!==this._nowFit&&(this._nowFit=g,this.requestUpdate())}}let t=this.shadowRoot;if(!t)return;let e=!1;t.querySelectorAll("[data-mapbox]").forEach(i=>{let s=i.dataset.mapbox,n=i.clientWidth,a=i.clientHeight,r=this._mapBox[s];n>20&&a>20&&(!r||Math.abs(r[0]-n)>4||Math.abs(r[1]-a)>4)&&(this._mapBox[s]=[n,a],e=!0)}),e&&this.requestUpdate()}homeLL(){let t=this.S("zone.home"),e=t&&t.attributes;return e&&isFinite(Number(e.latitude))?[Number(e.latitude),Number(e.longitude)]:null}homeEdge(t){let e=this.homeLL();return e&&t.length?{ll:e,label:"Home"}:null}mapTrails(t){let e=this.homeLL();return t.map((i,s)=>{let n=mn(i.name,e,i.raw.geo);return n&&!i.raw.geo&&!this._geoSaved.has(i.uid)&&this.C.hikes&&this.V&&(this._geoSaved.add(i.uid),this.saveGeo(i,n)),n?{geo:n,color:i.kind==="moderate"?"#B4501F":"#2F7246",label:String(s+1)}:null}).filter(i=>!!i)}connectedCallback(){super.connectedCallback(),this._unBox=ii(()=>this.requestUpdate()),this._unTrail=un(()=>this.requestUpdate()),this._unWx=xn(()=>this.requestUpdate()),ar(),this.measure(),window.addEventListener("resize",this.onResize),typeof ResizeObserver<"u"&&this.parentElement&&(this._ro=new ResizeObserver(()=>this.measure()),this._ro.observe(this.parentElement)),window.setTimeout(()=>this.measure(),300),this._tick=window.setInterval(()=>this.tick(),1e3),this._hideOv=window.setInterval(()=>{this.V&&this.hideOverlay(!0)},400)}disconnectedCallback(){this._unBox&&this._unBox(),this._unTrail&&this._unTrail(),this._unWx&&this._unWx(),super.disconnectedCallback(),window.removeEventListener("resize",this.onResize),this._ro&&(this._ro.disconnect(),this._ro=void 0),this.unsubs.forEach(t=>{try{t()}catch{}}),this.unsubs=[],this._subGen++,this.subscribing=!1,clearTimeout(this._subRetry),clearInterval(this._tick),clearInterval(this._hideOv),clearTimeout(this._cap),clearTimeout(this._t3),clearTimeout(this._toastT),this.hideOverlay(!1),this._vs=""}measure(){let t=this.isConnected?this.getBoundingClientRect():null,e=window.innerWidth-(t?Math.max(0,t.left):0),s=Math.min(window.innerHeight,window.visualViewport?window.visualViewport.height:window.innerHeight)-(t?Math.max(0,t.top+(window.scrollY||0)):0)-8,n=e<900;n!==this.narrow&&(this.narrow=n,this.requestUpdate());let a=n?1:Math.min(2,e/1280,Math.max(.5,s/800)),r=Math.abs(a-1)<.005?"":a.toFixed(3),d=this.style;d.zoom!==r&&(d.zoom=r);let o=n?1280:Math.max(1280,Math.floor(e/a)),h=n?800:Math.min(880,Math.max(800,Math.floor(s/a))),g=o+"px",u=h+"px";this.style.getPropertyValue("--pw")!==g&&this.style.setProperty("--pw",g),this.style.getPropertyValue("--ph")!==u&&this.style.setProperty("--ph",u)}async subscribe(){let t=this.H&&this.H.connection;if(!t)return;this.subscribing=!0;let e=this._subGen,i=[],s=(o,h)=>{o&&i.push(t.subscribeMessage(g=>{h(g.items||[]),this.requestUpdate()},{type:"todo/item/subscribe",entity_id:o}))};s(this.C.feed_list,o=>{this.feedItems=o}),s(this.C.plants_list,o=>{this.plantItems=o}),s(this.C.cellar&&this.C.cellar.list,o=>{this.cellarItems=o}),s(this.C.rules,o=>{this.ruleItems=o}),s(this.C.hikes&&this.C.hikes.list,o=>{this.hikeItems=o}),s(this.C.dinners&&this.C.dinners.list,o=>{this.dinnerItems=o}),s(this.C.grocery,o=>{this.groceryItems=o}),this.C.weather&&i.push(t.subscribeMessage(o=>{let h=(o.forecast||[])[0];this.hi=h&&typeof h.temperature=="number"?Math.round(h.temperature):null,this.low=h&&typeof h.templow=="number"?Math.round(h.templow):null,this.requestUpdate()},{type:"weather/subscribe_forecast",entity_id:this.C.weather,forecast_type:"daily"}));let n=this.C.hourly||(this.S("weather.home")?"weather.home":"");n&&i.push(t.subscribeMessage(o=>{this.hourly=(o.forecast||[]).map(h=>({t:Date.parse(String(h.datetime||"")),temp:Number(h.temperature)})).filter(h=>isFinite(h.t)&&isFinite(h.temp)),this.requestUpdate()},{type:"weather/subscribe_forecast",entity_id:n,forecast_type:"hourly"}));let a=this.C.voice;a&&a.satellite&&t.subscribeEvents&&i.push(t.subscribeEvents(o=>{let h=o.data||{};!this.V||h.entity_id!==a.satellite||(this.q=h.stt_text||this.q||"",this.a=h.tts_text||"",this.capIdx=0,this.talk==="speak"&&this.startCaps(),this.requestUpdate())},"voice_satellite_chat"));let r=await Promise.allSettled(i),d=r.filter(o=>o.status==="fulfilled").map(o=>o.value);if(e!==this._subGen||!this.isConnected){d.forEach(o=>{try{o()}catch{}}),this.subscribing=!1;return}if(this.unsubs.push(...d),this.subscribing=!1,d.length<r.length){let o=Math.min(6e4,5e3*2**this._subTries++);clearTimeout(this._subRetry),this._subRetry=window.setTimeout(()=>{e!==this._subGen||!this.isConnected||(this.unsubs.forEach(h=>{try{h()}catch{}}),this.unsubs=[],this.subscribe())},o)}else this._subTries=0}refreshCal(){let t=this.C.calendar;!t||!this.S(t)||this.calBusy||Date.now()-this.calAt<3e5||(this.calBusy=!0,pi(this.H,t,15).then(e=>{this.calEvents=e,this.calAt=this.calOkAt=Date.now(),this.calFailed=!1,this.requestUpdate()}).catch(()=>{this.calAt=Date.now()-24e4,this.calFailed=!0,this.requestUpdate()}).finally(()=>{this.calBusy=!1}))}refreshHist(){let t=this.C.energy;if(!t||!this.H.callWS||Date.now()-this.histAt<3e5)return;this.histAt=Date.now();let e=new Date;e.setHours(0,0,0,0);let i=e.getTime(),s=[t.solar_power,t.load_power,t.battery_level].filter(Boolean);this.H.callWS({type:"history/history_during_period",start_time:new Date(i-864e5).toISOString(),entity_ids:s,minimal_response:!0,no_attributes:!0,significant_changes_only:!1}).then(n=>{let a=g=>(g&&n[g]||[]).map(u=>[u.lu*1e3,parseFloat(u.s)]).filter(u=>isFinite(u[1])),r=g=>u=>{let f=this.kwScale(g);return f===1?u:u.map(b=>[b[0],b[1]*f])},d=g=>g.map(u=>[u[0],Math.max(0,u[1])]),o=g=>{let u=g.filter(b=>b[0]<i),f=g.filter(b=>b[0]>=i);return u.length?[[i,u[u.length-1][1]]].concat(f):f},h=d(r(t.solar_power)(a(t.solar_power)));this.hist={solar:o(h),load:o(d(r(t.load_power)(a(t.load_power)))),pct:o(a(t.battery_level)),ysolar:h.filter(g=>g[0]<i).map(g=>[g[0]+864e5,g[1]])},this.requestUpdate()}).catch(()=>{this.histAt=Date.now()-24e4})}refreshCook(){let t=this.C.cooking;if(!t||!this.holiday()||!this.H.callWS||Date.now()-this.cookAt<6e4)return;this.cookAt=Date.now();let[e,i]=t.script.split(".");this.H.callWS({type:"call_service",domain:e,service:i,return_response:!0}).then(s=>{let n=s&&s.response||null;this.cook=n&&typeof n.result=="object"?n.result:n,this.requestUpdate()}).catch(()=>{this.cook=null})}holiday(){let t=new Date,e=t.getFullYear()+"-"+L(t.getMonth()+1)+"-"+L(t.getDate());return(this.C.holiday||[]).find(i=>i.from<=e&&e<=i.to)||null}get dayPart(){return Qa(new Date(this.now).getHours())}rules(){let t=[];return this.ruleItems.filter(e=>e.status==="needs_action").forEach(e=>{let i=gt(e.description);t.push({uid:e.uid,words:e.summary,topic:String(i.topic||""),effect:String(i.effect||""),when:String(i.when||"any"),until:String(i.until||""),state:String(i.state||"on"),why:i.why?String(i.why):void 0,by:i.by?String(i.by):void 0})}),t}activeRules(){let t=this.dayPart,e=this.now;return this.rules().filter(i=>i.state==="on"&&(!i.until||Date.parse(i.until)>e)&&(i.when==="any"||i.when===t))}learned(t){let e=this.S(this.C.learning)?.attributes.scores||{};return(e[t]||0)*.35+(e[t+"@"+this.dayPart]||0)*.5}rank(t,e){let i=this.activeRules().filter(n=>n.topic===t);if(i.some(n=>n.effect==="never"))return-99;let s=e+Math.max(-4,Math.min(4,this.learned(t)));return i.forEach(n=>{n.effect==="always"&&(s+=50),n.effect==="more"&&(s+=3),n.effect==="less"&&(s-=3)}),s}whoHere(){let t=(this.C.people||[]).filter(e=>this.S(e.person)?.state==="home");return t.length===1?t[0].key:""}log(t,e,i=!1){if(!this.H)return;let s={topic:t,action:e,who:this.whoHere(),moment:i},n=()=>this.H.callService("script","pik_screen_log",s).catch(()=>{});this.H.callWS?this.H.callWS({type:"fire_event",event_type:"pik_screen",event_data:s}).catch(n):n()}tick(){this.measure(),this.cmds.check(),this.now=Date.now();let t=(this.now-this.touched)/1e3,e=this.C.ambient_after||120,i=this.isNight();!this.narrow&&this.layer==="home"&&!this.talk&&!this.sheet&&t>e&&(this.C.slideshow||i)&&(this.layer="ambient",this.storyCur="",this.pinned="",this.storyAt=this.now),this.layer==="ambient"&&this.pinned&&t>e&&!this.talk?this.wake():this.layer==="ambient"&&!this.pinned&&!this.C.slideshow&&!i?this.wake():this.layer==="ambient"&&!this.pinned&&this.now-this.storyAt>this.storySecs()*1e3&&this.advanceStory(),this.watchPage(),this.sheet&&t>(this.sheet==="tonal"?3600:90)&&(this.sheet=""),this.H&&(this.refreshCal(),this.refreshCook(),this.refreshHist()),this.requestUpdate()}isNight(){let t=new Date(this.now).getHours(),[e,i]=this.C.quiet_hours||[23,7];return e>i?t>=e||t<i:t>=e&&t<i}get wineTime(){return new Date(this.now).getHours()>=(this.C.cellar_from??16)}watchPage(){let t=this.H&&this.S(this.C.page_entity||"input_text.pik_screen_page")?.state;if(!t||t===this._pageSeen)return;let e=this._pageSeen===void 0;if(this._pageSeen=t,this.narrow||!this.V)return;let[i,s]=t.split("@");!isFinite(Number(s))||Math.abs(Date.now()-Number(s))>(e?2e4:12e4)||this.showPage(i)}showPage(t){let e=(t||"").toLowerCase().trim(),i={cellar:"cellar",wine:"cellar",plants:"plants",garden:"plants",hikes:"hikes",trails:"hikes",energy:"energy",solar:"energy",power:"energy",today:"day",calendar:"day",day:"day",week:"week",trip:"trip",music:"nowplaying",nowplaying:"nowplaying"};if(!e||e==="home"){this.sheet="",this.wake();return}let s={tonal:"tonal",workout:"tonal",lights:"lights",notes:"notes"};if(s[e]){this.wake(),this.sheet=s[e],this.requestUpdate();return}let n=i[e]||e;if(this.sheet="",!this.stories(!0).some(a=>a.id===n)){this.wake(),this.flash("Nothing to show for "+e+" right now.");return}this.openStory(n)}wake(){this.touched=Date.now(),this.pinned="",this.layer!=="home"&&(this.layer="home"),this.requestUpdate()}storySecs(){let t={day:18,hikes:22,energy:15,plants:18,cellar:15,week:30,trip:25,piks:20,night:60};return this.C.story_seconds||t[this.storyCur||(this.stories()[0]||{id:""}).id]||15}storyAt0(t){let e=t.findIndex(i=>i.id===this.storyCur);return e<0?0:e}advanceStory(){let t=this.stories();this.storyCur=t.length?t[(this.storyAt0(t)+1)%t.length].id:"",this.storyAt=Date.now(),this.requestUpdate()}get V(){let t=this.C.voice;if(!t||!this.H)return;let e=this.H.user;if(t.user&&(e&&e.name===t.user||location.hostname==="127.0.0.1"&&location.port==="2325"))return t;try{return localStorage.getItem("vs-satellite-entity")===t.satellite?t:void 0}catch{return}}get muted(){let t=this.V,e=t?this.S(t.satellite):void 0;return!!(e&&e.attributes.muted)}syncChat(){let t=this.V,e=this.S("sensor.pik_voice_chat");if(!t||!e||e.state===this._chatAt)return;let i=this._chatAt==="";if(this._chatAt=e.state,i)return;let s=e.attributes;s.satellite&&s.satellite!==t.satellite||(this.q=String(s.heard||"")||this.q||"",this.a=/[A-Za-z0-9]/.test(String(s.said||""))?String(s.said):"",this.capIdx=0,this.talk==="speak"&&this.startCaps(),this.requestUpdate())}syncAlexa(){let t=this.S("sensor.pik_alexa_talk");if(!t||t.state===this._alexaAt)return;let e=this._alexaAt==="";if(this._alexaAt=t.state,e)return;let i=t.attributes,s=String(i.phase||""),n=String(i.heard||""),a=String(i.said||"");clearTimeout(this._t3),clearTimeout(this._alexaT),this._t3=void 0;let r=()=>{this.talk=null,this._t3=void 0,this.requestUpdate()};if(s==="idle"){r();return}if(this.pinned&&Date.now()-this._pinAt<3e4?(this.touched=Date.now(),this.requestUpdate()):this.wake(),s==="listening")this.q="",this.a="",this.capIdx=0,this.talk="listen",this._alexaT=window.setTimeout(r,12e3);else if(s==="thinking")this.q=n,this.a="",this.capIdx=0,this.talk="think",this._alexaT=window.setTimeout(r,6e4);else if(s==="answered"){this.q=n||this.q,this.a=a,this.capIdx=0,this.talk="speak",this.startCaps();let d=Math.max(3,a.split(/\s+/).length/2.6)+1;this._alexaT=window.setTimeout(()=>{this.talk=null,this._t3=window.setTimeout(r,8e3),this.requestUpdate()},d*1e3)}this.requestUpdate()}syncVoice(){let t=this.V,e=t&&this.S(t.satellite);if(!e||e.state===this._vs)return;let i=this._vs;this._vs=e.state;let n={listening:"listen",processing:"think",responding:"speak"}[e.state];n?(clearTimeout(this._t3),this.wake(),n==="listen"&&i!=="responding"&&(this.q="",this.a="",this.capIdx=0),this.talk=n,n==="speak"&&this.startCaps()):this.talk&&(clearTimeout(this._t3),this.talk==="speak"&&this.a?this._t3=window.setTimeout(()=>{this.talk=null,this._t3=void 0,this.requestUpdate()},8e3):this.talk=null)}pages(t){let e=(t||"").match(/[^.!?]+[.!?]+["”’)]*\s*|[^.!?]+$/g)||[t||""],i=[],s="",n=this.hy?240:120;return e.forEach(a=>{let r=a.trim();r&&(s&&(s+" "+r).length>n?(i.push(s),s=r):s=s?s+" "+r:r)}),s&&i.push(s),i.length?i:[""]}startCaps(){clearTimeout(this._cap),this.capIdx=0,this.nextCap()}nextCap(){let t=this.pages(this.a),e=this.capIdx;if(e>=t.length-1)return;let i=t[e].split(/\s+/).length;this._cap=window.setTimeout(()=>{this.capIdx=e+1,this.requestUpdate(),this.nextCap()},Math.max(2400,i/2.6*1e3))}hideOverlay(t){let e=document.getElementById("voice-satellite-ui");e&&(t&&e.style.display!=="none"&&(e.style.display="none",e.dataset.pikHidden="1"),!t&&e.dataset.pikHidden&&(e.style.display="",delete e.dataset.pikHidden))}tapPik(){let t=this.V;if(!t||!this.S(t.satellite)){this.flash("Say \u201CHey Luna\u201D to talk to Pik on the kitchen screen.");return}if(this.muted){this.flash("My mic is off. Tap the mic to turn it back on.");return}if(this.talk)return;let e=this.ks("vs_wake");e?this.svc("esphome",e,{slot:1}):t.user?this.svc("assist_satellite","start_conversation",{start_message:"Yes?"},{entity_id:t.satellite}):this.svc("voice_satellite","wake",{},{entity_id:t.satellite})}toggleMic(){let t=this.V,e=t&&(t.mute||t.satellite.replace("assist_satellite.","switch.")+"_mute");e&&this.S(e)&&this.svc("switch","toggle",{},{entity_id:e})}svc(t,e,i={},s){this.H.callService(t,e,i,s).catch(n=>this.flash("That didn't work: "+n.message))}cmdNote(t,e=""){let i=this.cmds.get(t);if(!i)return m;let s=i.st==="fail"||i.st==="timeout"||i.st==="unavailable";return p`<span class=${"cmdn "+i.st+(e?" "+e:"")} role=${s?"alert":"status"}>${i.st==="pending"||i.st==="slow"?p`<i class="cmdspin" aria-hidden="true"></i>`:i.st==="ok"?p`<i class="cmdok" aria-hidden="true">✓</i>`:p`<i class="cmdx" aria-hidden="true">!</i>`}<span>${i.msg}</span>${s&&i.retry?p`<button type="button" class="cmdr" @click=${n=>{n.stopPropagation(),i.retry()}}>Retry</button>`:m}${s?p`<button type="button" class="cmdc" aria-label="Dismiss" @click=${n=>{n.stopPropagation(),this.cmds.clear(t)}}>×</button>`:m}</span>`}cmdToast(){let t=this.cmds.any("g:");return t?p`<div class="cmdtoast">${this.cmdNote(t.key)}</div>`:m}act(t,e,i,s,n,a={},r,d={}){let o=r&&typeof r.entity_id=="string"?[r.entity_id]:s==="script"?["script."+n]:[];this.cmds.run(t,Object.assign({doing:e,ok:i,needs:o,call:()=>this.H.callService(s,n,a,r)},d))}setTemp(t){let e=this.C.thermostat;if(!e)return;let i=Number(this.S(e)?.attributes.temperature),s=this.cmds.busy("thermo")&&isFinite(this._thermoTo)?this._thermoTo:i;if(!isFinite(s))return;let n=Math.round((s+t)*2)/2;this._thermoTo=n,this.log("inside","tap"),this.cmds.run("thermo",{doing:"Setting "+n+"\xB0",ok:"Set to "+n+"\xB0",fail:"Couldn't set "+n+"\xB0",device:"the thermostat",needs:[e],replace:!0,retry:!0,timeout:6e4,slowAfter:5e3,call:()=>this.H.callService("climate","set_temperature",{temperature:n},{entity_id:e}),confirm:()=>Number(this.S(e)?.attributes.temperature)===n,now:()=>{let a=Number(this.S(e)?.attributes.temperature);return isFinite(a)?"It's still set to "+a+"\xB0":""}})}mediaCmd(t,e){let i=e||this.C.echo&&this.C.echo.media_player;if(!i)return;let s=String(this.S(i)?.attributes.media_title||""),n=t==="media_play"?"Playing":t==="media_pause"?"Pausing":t==="media_next_track"?"Skipping ahead":"Going back";if(this.log("music","tap"),(i===U||i===qt)&&this.C.screen_media){let a=this.C.screen_media,r=String(this.S(i)?.attributes.app_id||(i===qt?a.video:a.music)),d=t==="media_play"?"play":t==="media_pause"?"pause":t==="media_next_track"?"next":"previous",[o,h]=a.notify.split(".");this.cmds.run(i===qt?"video":"music",{doing:n,fail:"Couldn't reach the kitchen screen",ok:t==="media_pause"?"Paused":"Playing",device:"the kitchen screen",needs:[a.session],timeout:15e3,call:async()=>{await this.H.callService(o,h,{message:"command_media",data:{media_command:d,media_package_name:r}}),window.setTimeout(()=>{this.H.callService(o,h,{message:"command_update_sensors"}).catch(()=>{})},1500)},confirm:()=>{let g=this.S(i);return g?t==="media_play"?g.state==="playing":t==="media_pause"?g.state!=="playing":String(g.attributes.media_title||"")!==s:!1},now:()=>{let g=this.S(i);return g?"The screen reports "+(g.state==="playing"?"it's playing "+String(g.attributes.media_title||""):g.state):""}});return}this.cmds.run("music",{doing:n,fail:"Couldn't reach the Echo",ok:t==="media_pause"?"Paused":"Playing"+(t==="media_play"?"":": new track"),device:"the Echo",needs:[i],timeout:15e3,slowAfter:3e3,call:()=>this.H.callService("media_player",t,{},{entity_id:i}),confirm:()=>{let a=this.S(i);return a?t==="media_play"?a.state==="playing":t==="media_pause"?a.state!=="playing":String(a.attributes.media_title||"")!==s:!1},now:()=>{let a=this.S(i);return a?"The Echo reports "+(a.state==="playing"?"it's playing "+String(a.attributes.media_title||""):a.state):""}})}lightsCmd(t,e,i,s){let n=e.filter(o=>{let h=this.S(o);return h&&h.state!=="unavailable"}),a=e.length-n.length,r=o=>String(this.S(o)?.attributes.friendly_name||o.split(".")[1]),d=i?"on":"off";if(!n.length){this.cmds.run(t,{doing:"Turning "+s+" "+d,ok:"",needs:e.slice(0,1),device:s,call:()=>Promise.resolve()});return}this.log("inside","tap"),this.cmds.run(t,{doing:"Turning "+s+" "+d,fail:"Couldn't turn "+s+" "+d,ok:ne(s)+" "+(e.length>1?"are":"is")+" "+d+(a?" ("+a+" unavailable)":""),device:n.length>1?"the lights":"the light",timeout:12e3,slowAfter:3e3,call:()=>Promise.all(n.map(o=>this.H.callService(o.split(".")[0],i?"turn_on":"turn_off",{},{entity_id:o}))),confirm:()=>n.every(o=>this.S(o)?.state===d),now:()=>{let o=n.filter(h=>this.S(h)?.state!==d);return o.length?o.length===n.length?"None reported "+d:n.length-o.length+" of "+n.length+" are "+d+"; not yet: "+o.slice(0,3).map(r).join(", "):""}})}async svcSay(t,e,i={}){try{if(!this.H.callWS){await this.H.callService(t,e,i);return}let s=await this.H.callWS({type:"call_service",domain:t,service:e,service_data:i,return_response:!0}),n=s&&s.response&&s.response.message;n&&this.flash(n)}catch(s){this.flash("That didn't work: "+s.message)}}flash(t){clearTimeout(this._toastT),this.toast=t,this.requestUpdate(),this._toastT=window.setTimeout(()=>{this.toast="",this.requestUpdate()},3200)}openWine(t){let e=this.C.cellar&&this.C.cellar.path;this.log("cellar","open"),e&&this.navigate(e+(e.includes("?")?"&":"?")+"wine="+encodeURIComponent(t))}navigate(t){history.pushState(null,"",t),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}moreInfo(t){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}hide(t,e=864e5*30){this.snoozed[t]=Date.now()+e;try{localStorage.setItem("pik-home-snoozed",JSON.stringify(this.snoozed))}catch{}this.requestUpdate()}unhide(t){Object.keys(this.snoozed).filter(e=>e.startsWith(t)).forEach(e=>delete this.snoozed[e]);try{localStorage.setItem("pik-home-snoozed",JSON.stringify(this.snoozed))}catch{}this.wake(),this.requestUpdate()}isHidden(t){return(this.snoozed[t]||0)>this.now}open(t,e){this.log(t,"open"),e()}openPlants(){this.stories(!0).some(t=>t.id==="plants")?this.openStory("plants"):this.C.plants_path&&this.navigate(this.C.plants_path)}person(t){return(this.C.people||[]).find(e=>e.key===t)}colorFor(t){return t==="both"?"#5E8A5A":t&&this.person(t)?.color||"#A39686"}kwScale(t){let e=String(this.S(t)?.attributes.unit_of_measurement||"").trim().toLowerCase();return e==="w"?.001:e==="mw"?1e3:1}energy(){let t=this.C.energy;if(!t)return null;let e=$=>{let S=K(this.S($));return S===null?null:S*this.kwScale($)},i=K(this.S(t.battery_level)),s=e(t.load_power);if(i===null||s===null)return null;let n=!!t.grid_status&&this.S(t.grid_status)?.state==="off",a=e(t.solar_power),r=e(t.battery_power),d=e(t.grid_power),o=Math.max(0,a??0),h=Math.max(0,s),g=r===null?0:-r,u=n||d===null?null:-d,f=Math.round(i),b=g<-.05?Math.round(f/100*(t.capacity_kwh||13.5)/-g):null,k=(this.S(this.C.sun)?.state||"")==="below_horizon",y=u!==null&&u<-.05,x=a!==null&&o>.1,w=g<-.05,v=g>.05?"Charging the Powerwall, "+f+"%":w?"Powerwall at "+f+"%":"The Powerwall is resting at "+f+"%",C="",_="";return n?(C="Power's out. The Powerwall has it.",_=b?"About "+b+" hours left at this rate":"Solar is keeping it charged"):x&&!y&&!w?(C="The sun is running the house",_=g>.05?v:(u||0)>.05?"Sending the extra to the grid":"Right on balance"):x&&y?(C="Solar and the grid are sharing the load",_=v):x&&w?(C="Solar and the Powerwall are sharing the load",_=f+"% left"):w&&!y?(C="The Powerwall is running the house",_=(k?"Solar's asleep until morning \xB7 ":"")+f+"% left"):w&&y?(C="The Powerwall and the grid are sharing the load",_=f+"% left"):y?(C="The grid is running the house",_=v):(C="The house is using "+h.toFixed(1)+" kW",_=v),{solar:o,house:h,bat:g,grid:u,pct:f,hours:b,main:C,sub:_,out:n}}groups(){let t=ut(this.S(this.C.plants_quiet)?.state),e=this.now;return di(this.C,this.H,this.plantItems).map(i=>{let s=i.live&&i.m<=i.thr,n=s&&(t[i.id]||0)>e;return Object.assign({},i,{dry:s&&!n,snoozed:n,state:i.live?s?n?"snoozed":"dry":"ok":"offline"})})}plantsLine(){let t=this.groups(),e=t.filter(n=>n.dry),i=t.filter(n=>n.state==="offline"),s=t.filter(n=>n.snoozed);return e.length?{text:"Check soil: "+e.map(n=>n.room).join(", "),tone:"dry"}:t.length&&i.length===t.length?{text:"Plants \xB7 sensors offline",tone:"quiet"}:i.length?{text:"Plants \xB7 "+i.length+" sensor"+(i.length>1?"s":"")+" offline",tone:"quiet"}:s.length?{text:"Plants \xB7 "+s.map(n=>n.room).join(", ")+" just watered",tone:"ok"}:{text:"Plants \xB7 no watering due",tone:"ok"}}bottles(){return this.cellarItems.filter(t=>t.status==="needs_action").map(t=>{let e=t.summary+" "+(t.description||""),i=/\b(19|20)\d\d\b/.exec(t.summary),s=Sn.test(e)?"rose":Fn.test(e)?"white":"red",n=/^Drink:\s*(\d{4})?\s*[-–]\s*(\d{4})/m.exec(t.description||"");return{name:t.summary,kind:s,vintage:i?+i[0]:null,from:n&&n[1]?+n[1]:0,by:n?+n[2]:0}}).sort((t,e)=>t.kind===e.kind?0:t.kind==="red"?-1:e.kind==="red"?1:t.kind==="white"?-1:1)}drinkFirst(){let t=this.drinkFirstInfo();return t?t.name:""}drinkFirstInfo(){let t=new Date(this.now).getFullYear(),e=this.bottles(),i=e.filter(n=>n.by&&(!n.from||n.from<=t)).sort((n,a)=>n.by-a.by||(n.vintage||0)-(a.vintage||0));if(i.length)return{name:i[0].name,by:i[0].by,past:i[0].by<t};let s=e.filter(n=>!n.by&&n.kind!=="red"&&n.vintage&&n.vintage<=t-2).sort((n,a)=>(n.vintage||0)-(a.vintage||0));return s.length?{name:s[0].name,by:0,past:!1}:null}hikes(){let t=this.now;return this.hikeItems.filter(e=>e.status==="needs_action"||e.status==="completed").map(e=>{let i=gt(e.description),s=a=>typeof i[a]=="number"?i[a]:Number(i[a])||0,n=String(i.url||"");return{driveMi:s("drive_mi"),uid:e.uid,done:e.status==="completed",stars:s("rating"),raw:i,name:e.summary,kind:String(i.kind||""),miles:s("miles"),gain:s("gain_ft"),drive:s("drive_min"),why:String(i.why||""),url:/^https:\/\/(www\.)?alltrails\.com\//.test(n)?n:"",forecast:String(i.forecast||""),until:i.until?Date.parse(String(i.until)):0}}).filter(e=>e.until?e.until>t:!e.done).sort((e,i)=>e.kind===i.kind?0:e.kind==="moderate"?-1:1).slice(0,2)}hikeBoost(){let t=new Date(this.now),e=t.getDay(),i=t.getHours();return e===5&&i>=15?4:(e===6||e===0)&&i<13?5:e===6&&i<17?2:0}tripScore(){let t=this.trip();return t?t.dep-this.now<6*36e5?this.rank("trip",45):this.rank("trip",3):-99}outsideScore(){let t=this.outside();return t.length?this.rank("weather",t[0].score):-99}dinnersScore(){if(!this.dinners().length)return-99;let t=new Date(this.now).getHours();return this.rank("dinners",t>=14&&t<20?5:1)}hikeStats(t){return[t.miles?t.miles+" mi":"",t.gain?t.gain.toLocaleString()+" ft up":"",t.drive?t.drive+" min drive":""].filter(Boolean).join(" \xB7 ")}openHike(t){this.log("hikes","open"),t.url?window.open(t.url,"_blank","noopener"):this.flash("No AllTrails link for that one.")}trip(){let t=this.now,e=this.calEvents.find(o=>/\bflight\b/i.test(o.summary)&&/T/.test(o.start)&&P(o)>t-15*6e4&&P(o)-t<30*36e5);if(!e)return null;let i=P(e),s=0,n="",a=this.C.trip&&this.C.trip.info&&this.S(this.C.trip.info)?.state||"";if(a.startsWith("{"))try{let o=JSON.parse(a);Math.abs(Date.parse(o.start)-i)<6e4&&t-Date.parse(o.at)<20*6e4&&(s=Date.parse(o.leave_at)||0,n=String(o.drive||""))}catch{}let r=(this.C.trip&&this.C.trip.delays||[]).filter(o=>this.S(o.entity)?.state==="on").map(o=>o.name),d=this.feed().find(o=>o.fid.startsWith("flight-")&&t-o.at<12*36e5)||null;return{e,dep:i,leave:s,drive:n,delays:r,change:d}}tripWx(t){let e=li(t.e.summary+`
`+(t.e.description||"")),i=vn(e,t.dep);return e.map((s,n)=>{let a=i[n],r=ee(s.code);if(!r)return{s,date:a,ready:!1};let{day:d,land:o}=yn(r,a,s.at);return{s,date:a,ready:!!d,hi:d?.hi,lo:d?.lo,temp:o?.temp,code:o?o.code:d?.code,rain:o?o.rain:d?.rain}})}route(t){let e=Ce(t.e.summary+`
`+(t.e.description||"")),i=[];if(e.length?(i.push({code:e[0].from,time:e[0].dep,what:"Departs"}),e.forEach((n,a)=>i.push({code:n.to,time:n.arr,what:a<e.length-1?"Connect"+(e[a+1].dep?" \xB7 out "+e[a+1].dep:""):"Arrives"}))):(i.push({code:this.C.airport&&this.C.airport.name||"RNO",time:z(new Date(t.dep)),what:"Departs"}),rt(t.e.summary+`
`+(t.e.description||"")).forEach(n=>i.push({code:n.code,time:n.at||"",what:n.final?"Arrives":"Connect"}))),this.hy&&i.length>=2){let n=this.tsize!=="L",a=i.length,r=g=>8+84*g/(a-1),d=g=>n?g%2?42:32:g%2?62:52,o=i.map((g,u)=>u?`Q ${(r(u-1)+r(u))/2} ${u%2?n?-6:8:n?72:92} ${r(u)} ${d(u)}`:`M ${r(0)} ${d(0)}`).join(" "),h=p`<div class="trart"><svg class="trsky" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${A`
<path d="M0 78 L8 70 L15 74 L24 62 L33 72 L41 66 L50 74 L60 64 L70 72 L79 60 L88 70 L100 64 L100 100 L0 100Z" fill="rgba(255,255,255,.05)"></path>
<path d="M0 88 L12 80 L22 86 L35 78 L47 86 L58 80 L71 88 L84 79 L100 86 L100 100 L0 100Z" fill="rgba(0,0,0,.14)"></path>
<path d=${o} fill="none" stroke="#F5C48A" stroke-width="1.6" stroke-linecap="round" vector-effect="non-scaling-stroke"></path>`}</svg>
${i.map((g,u)=>p`<div class=${"trpt"+(u===0?" first":u===a-1?" last":"")} style=${"left: "+r(u)+"%; top: "+d(u)+"%"}><i></i><b>${g.code}</b><span>${g.time}${(f=>f?" "+f:"")(Zi(g.code,t.dep))}</span><small>${g.what}</small></div>`)}</div>`;return{ls:e,strip:h}}let s=p`<div class="troute">${i.map((n,a)=>p`${a?p`<span class="trline" aria-hidden="true">${H("trip",14)}</span>`:m}<div class="trstop"><b>${n.code}</b><span>${n.time}</span><small>${n.what}</small></div>`)}</div>`;return{ls:e,strip:s}}packNotes(t){let e=this.tripWx(t),i=e.find(d=>d.s.final),s=i?ee(i.s.code):null,n=s?s.days.filter(d=>d.date>=i.date).slice(0,5):[],a=[];if(i&&i.ready&&this.hi!==null&&i.hi!==void 0){let d=this.hi-i.hi;d>=8?a.push(`About ${Math.round(d/5)*5}\xB0 colder than Reno, so bring the real coat.`):d<=-8&&a.push(`About ${Math.round(-d/5)*5}\xB0 warmer than Reno. Pack light.`)}n.some(d=>d.rain>=50&&ht(d.code)!=="Snow")&&a.push("Rain is likely while you're there: pack an umbrella."),n.some(d=>/Snow/.test(ht(d.code)))&&a.push("Snow in the forecast there: boots, not sneakers.");let r=e.find(d=>!d.s.final&&d.ready&&ie(d.code??0));return r&&a.push(`${ht(r.code??0)} in ${r.s.city} around your connection: keep an eye on delays.`),a}isDelivery(t){return t.fid.startsWith("delivery-")&&!t.fid.startsWith("delivery-msg")}deliveries(){return this.feed().filter(t=>this.isDelivery(t)).slice(0,2)}outside(){let t=[],e=this.C.outside||{},i=["","off","none","unknown","unavailable","No alerts","0"],s=e.fire?this.S(e.fire):void 0;s&&!i.includes(s.state)&&t.push({kind:"fire",eb:"Fire alert",big:String(s.attributes.friendly_name||"Fire nearby"),line:s.state,score:8});let n=K(this.S(this.C.air_pm25));n!==null&&n>35&&t.push({kind:"smoke",eb:"Air outside",big:"Smoky air",line:"PM2.5 at "+Math.round(n)+". Keep the windows shut"+(n>55?" and skip anything outdoors.":"."),score:n>55?8:6});let a=e.alerts?this.S(e.alerts):void 0;a&&!i.includes(a.state)&&t.push({kind:"alert",eb:"Weather alert",big:a.state.split(/[;,]/)[0],line:"From the National Weather Service.",score:4});let r=new Date(this.now).getHours(),d=this.freezeTonight();if(d&&r>=12){let o=(e.cold_spots||[]).filter(h=>d.hard||!h.hard).map(h=>h.name.charAt(0).toUpperCase()+h.name.slice(1));t.push({kind:"freeze",eb:d.word+" tonight",big:"Low of "+this.low+"\xB0",line:(d.when?"Coldest around "+d.when+".":"")+(o.length?"":(d.when?" ":"")+"Bring tender pots in before dark."),spots:o,score:3+(d.hard?2:0)})}return t.sort((o,h)=>h.score-o.score)}freezeTonight(){if(this.low===null)return null;let t=new Date(this.now),e=(t.getMonth()+1)*100+t.getDate(),i=e>=1115||e<=315;if(this.low>(i?15:32))return null;let s=i||this.low<=25,n=this.hours(24).filter(a=>a.t>this.now).reduce((a,r)=>!a||r.temp<a.temp?r:a,null);return{word:i?"Deep freeze":s?"Hard freeze":"Freeze",hard:s,when:n?z(new Date(n.t)):""}}hours(t=24){let e=this.hourly.filter(r=>r.t>this.now-36e5).slice(0,24);if(!e.length)return[];let i=e.map(r=>r.temp),s=Math.min(...i),n=Math.max(...i),a=(r,d)=>r;if(new Date(this.now).getHours()<15&&this.hi!==null&&this.low!==null&&n-s>=2&&this.hi>this.low){let r=this.hi,d=this.low;a=o=>d+(o-s)*(r-d)/(n-s)}else{let r=Number(this.S(this.C.weather)?.attributes.temperature),d=isFinite(r)?r-e[0].temp:0;a=(o,h)=>o+d*Math.max(0,1-h/12)}return e.slice(0,t).map((r,d)=>({t:r.t,temp:Math.round(a(r.temp,d))}))}ckId(){return this.C.checked||"input_text.pik_checked"}isChecked(t){let e=this.S(this.ckId())?.state||"";return e!==this._ckSeen&&(this._ckSeen=e,this.ckLocal={}),e.split(",").includes(t)}toggleCheck(t){let e=this.S(this.ckId());if(!e){this.flash("Checking off needs input_text.pik_checked (pik_house.yaml).");return}let i=!this.isChecked(t),s=e.state.split(",").filter(d=>d&&d!==t&&d!=="unknown");for(i&&s.push(t);s.join(",").length>250;)s.shift();let n=this.ckId(),a=()=>(this.S(n)?.state||"").split(",").includes(t)===i,r=this.S("script.pik_check")?()=>this.H.callService("script","pik_check",{key:t,checked:i}):()=>this.H.callService("input_text","set_value",{value:s.join(",")},{entity_id:n});this.cmds.run("ck:"+t,{doing:i?"Checking it off":"Unchecking",fail:"Couldn't save that",ok:i?"Checked off on every screen":"Back on the list",needs:[n],timeout:1e4,retry:!0,call:r,confirm:a,now:()=>a()?"":"Other screens still show it "+(i?"unchecked":"checked")}),this.requestUpdate()}dinners(){let t=new Date(this.now),e=t.getFullYear()+"-"+L(t.getMonth()+1)+"-"+L(t.getDate());return this.dinnerItems.filter(i=>i.status==="needs_action"&&i.due&&String(i.due).slice(0,10)>=e).map(i=>{let s=gt(i.description),n=String(s.url||"");return{day:String(i.due).slice(0,10),title:i.summary,notes:String(s.notes||""),url:/^https:\/\//.test(n)?n:"",by:String(s.by||"")}}).sort((i,s)=>i.day<s.day?-1:1).slice(0,7)}dayWord(t){let e=new Date(t+"T12:00:00"),i=new Date(this.now);i.setHours(12,0,0,0);let s=Math.round((e.getTime()-i.getTime())/864e5);return s===0?"Tonight":s===1?"Tomorrow":e.toLocaleDateString([],{weekday:"short"})}week(){let t=this.S(this.C.week_report);if(!t||["","unknown","unavailable"].includes(t.state))return null;let e=Date.parse(String(t.attributes.at||t.last_changed));if(!e||this.now-e>3*864e5)return null;let i=Array.isArray(t.attributes.lines)?t.attributes.lines.map(String):[];return{head:t.state,lines:i,at:e}}weekBoost(){let t=new Date(this.now).getDay();return t===0?3.5:t===1?2:1}openWeekStory(){this.log("week","open"),this.openStory("week")}feed(){let t=this.now,e=[];return this.feedItems.filter(i=>i.status==="needs_action"&&!(i.due&&Date.parse(i.due)>t)).forEach(i=>{let s=gt(i.description);if(s.expires&&Date.parse(s.expires)<t)return;let n=String(s.who||""),a=n?"piks":Ja[s.category||""]||"calendar",r=s.primary||{},d=s.secondary||null,o=()=>this.act("g:feed","Marking it done","Done","todo","update_item",{item:i.uid,status:"completed"},{entity_id:this.C.feed_list});e.push({uid:i.uid,fid:String(s.id||""),expires:!!s.expires,open:typeof r.open=="string"&&/^https:\/\//.test(r.open)?r.open:"",done:o,title:i.summary,label:s.label||"",detail:s.detail||"",urgent:!!s.urgent,who:n,at:s.at?Date.parse(String(s.at)):0,cat:s.category||"home",topic:a,secLabel:d&&d.label?d.label:"Dismiss",primary:()=>{if(this.log(a,"open"),r.script&&/^script\.[a-z0-9_]+$/.test(r.script)&&this.act("g:feed","Running it","Done","script",r.script.slice(7)),r.open==="camera"&&this.C.doorbell?.camera)this.moreInfo(this.C.doorbell.camera);else if(r.open==="energy")this.sheet="energy";else if(r.open==="plants"&&this.C.plants_path)this.navigate(this.C.plants_path);else if(r.open&&r.open.startsWith("/"))this.navigate(r.open);else if(r.open&&/^https:\/\//.test(r.open)){window.open(r.open,"_blank","noopener");return}o(),r.toast&&this.flash(r.toast)},secondary:()=>{if(this.log(a,"dismiss"),d&&d.kind==="snooze"){let h=new Date(t+(d.minutes||60)*6e4);this.act("g:feed","Snoozing it","Snoozed","todo","update_item",{item:i.uid,due_datetime:h.getFullYear()+"-"+L(h.getMonth()+1)+"-"+L(h.getDate())+" "+L(h.getHours())+":"+L(h.getMinutes())+":00"},{entity_id:this.C.feed_list}),this.flash("Okay, I'll bring it back later.")}else o(),this.flash("Okay, cleared.")}})}),e.sort((i,s)=>i.urgent!==s.urgent?i.urgent?-1:1:s.at-i.at)}nextFor(t){let e=this.now;return this.calEvents.find(i=>ft(i)>e&&(it(i)===t||it(i)==="both"||it(i)===""))}today(){let t=this.now,e=new Date(t);e.setHours(0,0,0,0);let i=e.getTime()+864e5,s=i+864e5,n=[],a=this.holiday();if(a){let u=(this.cook?.due_now||[])[0];n.push(u?{key:"hol",t:"Now",color:"#C2671F",what:u.task,note:"show the step",tap:()=>this.unhide("cook-")}:{key:"hol",t:"Today",color:"#5E8A5A",what:a.name+" cooking mode",note:"open the plan",tap:()=>this.open("cooking",()=>this.navigate(a.path))})}let r=this.calEvents.filter(u=>ft(u)>t&&P(u)<i),d=this.calEvents.filter(u=>P(u)>=i&&P(u)<s),o=this.leaveInfo(),h=(u,f)=>{let b=!/T/.test(u.start),k=new Date(P(u)),y=o&&o.start&&Math.abs(Date.parse(o.start)-P(u))<6e4?"leave "+se(new Date(o.at)):"",x=tr(u);return{ck:b?An(u.start+u.summary):void 0,key:u.start+u.summary,t:b?"All day":se(k),tsub:f?"Tomorrow":void 0,color:this.colorFor(it(u)),who:it(u)||"?",what:this.hy&&/\bflight\b/i.test(u.summary)?this.edWhat(u).replace(/ · .*$/,""):u.summary,note:this.hy&&/\bflight\b/i.test(u.summary)?(w=>(w.length>1?"via "+w.slice(0,-1).map(v=>v.city).join(", ")+" \xB7 ":"")+(this.C.airport&&this.C.airport.name||"RNO"))(li(u.summary+`
`+(u.description||""))):y||(u.location?u.location.split(",")[0]:x?"from "+x:""),tap:()=>this.open("calendar",()=>this.flash(u.summary+(u.location?" \xB7 "+u.location:"")))}};r.forEach(u=>n.push(h(u,!1))),this.feed().filter(u=>u.cat==="package"&&!(this.hy&&this._hyShown.includes("deliveries")&&this.isDelivery(u))).forEach(u=>n.push({key:u.uid,t:"Today",color:"#5E8A5A",what:u.title,note:u.label,tap:u.primary}));let g=this.freezeTonight();return g&&new Date(t).getHours()<(this.C.outside?12:22)&&n.push({key:"freeze",t:"Tonight",color:"#6FA3C7",what:g.word+", low of "+this.low+"\xB0",note:"pots and hoses in"}),n.length<4&&d.slice(0,4-n.length).forEach(u=>n.push(h(u,!0))),n}leaveInfo(){let t=this.S(this.C.leave)?.state||"";if(!t.startsWith("{"))return null;try{let e=JSON.parse(t);return{t:String(e.t||""),at:Date.parse(e.at),start:String(e.start||""),drive:String(e.drive||""),f:!!e.f}}catch{return null}}headline(){let t=this.S(this.C.headline)?.state||"";if(t&&!["unknown","unavailable"].includes(t)&&Date.now()-Date.parse(this.S(this.C.headline).last_changed)<6*36e5)return t;if(this.calFailed&&!this.calEvents.length)return"I can't reach the calendar right now, so plans may be missing.";let i=this.trip();if(i&&i.dep-this.now<20*36e5&&i.dep>this.now)return"A flight "+(new Date(i.dep).getDate()===new Date(this.now).getDate()?"today":"tomorrow")+". Out the door at "+z(new Date(i.dep-36e5))+".";let s=new Date(this.now);s.setHours(23,59,59,999);let n=this.calEvents.filter(a=>/T/.test(a.start)&&P(a)>this.now&&P(a)<=s.getTime());if(n.length>=4)return"A full day: "+n.length+" more plans, the last at "+z(new Date(P(n[n.length-1])))+".";if(n.length){let a=n[n.length-1],r=Date.parse(a.end)||P(a)+36e5;return new Date(r).getHours()<21?"Free from "+z(new Date(r))+" on.":"A late one tonight."}return this.low!==null&&this.low<=32&&new Date(this.now).getHours()>=12?"Down to "+this.low+"\xB0 tonight.":"All quiet around here."}moments(){let t=[],e=this.now;this.H&&mt(this.H,this.C.timers||12).filter(o=>o.rang&&e-o.end<30*6e4).forEach(o=>{let h="timer-"+o.id+"-"+o.end;this.isHidden(h)||t.push({key:h,kind:"timer",topic:"timers",body:()=>this.timerMoment(o,h)})});let i=this.C.ring,s=i&&this.S(i.ding);if(i&&s&&s.state&&!["unknown","unavailable"].includes(s.state)&&e-Date.parse(s.state)<18e4){let o="ding-"+s.state;this.isHidden(o)||t.push({key:o,kind:"doorbell",topic:"doorbell",body:()=>this.ringMoment(o)})}let n=this.leaveInfo();if(n&&e>=n.at-30*6e4&&e<=n.at+10*6e4){let o="leave-"+n.at;this.isHidden(o)||t.push({key:o,kind:"leave",topic:"calendar",body:()=>this.leaveMoment(n,o)})}let a=this.C.storm&&this.S(this.C.storm.alert);if(a&&a.state&&!["none","unknown","unavailable","","No alerts"].includes(a.state)){let o="storm-"+a.state,h=this._momSince[o]??=e;if(!this.isHidden(o)&&e-h>9e4){this.snoozed[o]=Date.now()+864e5*30;try{localStorage.setItem("pik-home-snoozed",JSON.stringify(this.snoozed))}catch{}}this.isHidden(o)||t.push({key:o,kind:"storm",topic:"weather",body:()=>this.stormMoment(a.state,o)})}let r=this.cook;if(this.holiday()&&r&&r.due_now&&r.due_now.length){let o="cook-"+r.due_now.map(h=>h.id).join(",");this.isHidden(o)||t.push({key:o,kind:"cooking",topic:"cooking",body:()=>this.cookMoment(o)})}let d=o=>o.kind==="storm"?/warning|tornado|fire|flood|evacuat|blizzard/i.test(o.key)?95:50:{doorbell:90,leave:75,timer:70,cooking:40}[o.kind]||30;return t.sort((o,h)=>d(h)-d(o))}dismissMoment(t,e){this.log(t.topic,"dismiss",!0),this.hide(t.key,e),this.wake()}timerMoment(t,e){return p`<div class="mom paper"><div class="mpad" style="justify-content: center; align-items: center; text-align: center; gap: 26px">
${this.pikFace(184,"p-alert")}
<div class="kicker" style="color: var(--clay)">Timer done</div>
<div class="h1" style="font-size: 76px">${t.label}</div>
<div class="mbar" style="justify-content: center"><button type="button" class="pill ink" @click=${()=>{this.act("g:timer","Stopping the "+t.label+" timer","Timer stopped","script","kitchen_timer_stop",{slot:t.id}),this.hide(e),this.wake()}}>Got it</button>
<button type="button" class="pill ghost" @click=${()=>{this.act("g:timer","Adding 5 minutes","5 minutes added to "+t.label,"script","kitchen_timer_add5",{slot:t.id}),this.hide(e),this.wake()}}>5 more minutes</button></div>
</div></div>`}ringMoment(t){let e=this.C.ring,i=this.S(e.camera),s=i&&i.attributes.entity_picture?String(i.attributes.entity_picture)+"&t="+Math.floor(this.now/2e3):"",n=e.light&&this.S(e.light);return p`<div class="mom ring"><div class="mpad">
<div class="mbar">${this.pikFace(84,"p-alert")}
<div style="flex: 1"><div class="kicker" style="color: #A9B6D6">${e.name||"Doorbell"} · ${z(new Date(Date.parse(this.S(e.ding).state)))}</div><div class="h1" style="font-size: 46px">Someone's at the ${(e.name||"door").toLowerCase()}.</div></div></div>
<div class="camwrap">${s?p`<img src=${s} alt="Live view from the ${e.name||"doorbell"} camera">`:m}<div class="camtag"><i></i>Live · Ring</div></div>
<div class="mbar">
${n?p`<button type="button" class="pill sun" @click=${()=>{this.lightsCmd("g:light",[e.light],n.state!=="on","the light")}}>${n.state==="on"?"Light off":"Turn the light on"}</button>`:m}
<button type="button" class="pill ghost" @click=${()=>this.moreInfo(e.camera)}>Bigger view</button>
<span class="grow"></span>
<button type="button" class="pill ghost" @click=${()=>this.dismissMoment({key:t,topic:"doorbell"})}>Done</button>
</div></div></div>`}leaveMoment(t,e){let i=Math.max(0,Math.ceil((t.at-this.now)/6e4)),s=Math.max(0,Math.min(1,i/30)),n=t.start?new Date(Date.parse(t.start)):null,r=(this.C.airport&&this.C.airport.lots||[]).slice(0,3).map(d=>({n:d.short||d.name,v:this.S(d.entity)?.state})).filter(d=>d.v&&/^\d+$/.test(d.v));return p`<div class="mom navy"><div class="mpad">
<div style="display: flex; align-items: center; gap: 40px">
<div class="cnt"><svg width="220" height="220" viewBox="0 0 250 250" aria-hidden="true"><circle cx="125" cy="125" r="112" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="12"></circle><circle cx="125" cy="125" r="112" fill="none" stroke="#F0B25E" stroke-width="12" stroke-linecap="round" stroke-dasharray="704" stroke-dashoffset=${704*(1-s)} transform="rotate(-90 125 125)"></circle></svg>
<div><b>${i}</b><span>${i===1?"minute":"minutes"}</span></div></div>
<div style="flex: 1; min-width: 0"><div class="kicker" style="color: #A9B6D6">Time to go</div>
<div class="h1" style="font-size: 60px">${i>0?"Leave at "+z(new Date(t.at))+".":"Time to head out."}</div>
<p style="margin: 12px 0 0; font-size: 20px; line-height: 1.45; color: #C7CEE3">${t.t}${n?" at "+z(n):""}. ${t.drive?"It's "+t.drive+" with traffic right now.":""}</p></div></div>
<div class="g3">
<div class="mcard"><div class="eb" style="color: #A9B6D6">Where</div><div class="big">${t.t}</div><div class="sub">${n?(t.f?"Departs ":"Starts ")+z(n):""}</div></div>
<div class="mcard"><div class="eb" style="color: #A9B6D6">Drive · Google Maps</div><div class="big">${t.drive||"\u2014"}</div><div class="sub">${t.f?"Leaves you two hours for the airport":"With traffic right now"}</div></div>
${t.f&&r.length?p`<div class="mcard"><div class="eb" style="color: #A9B6D6">Parking · ${this.C.airport&&this.C.airport.name||"airport"} live</div><div class="big">${r[0].n} · ${r[0].v} open</div><div class="sub">${r.slice(1).map(d=>d.n+" "+d.v).join(" \xB7 ")}</div></div>`:p`<div class="mcard"><div class="eb" style="color: #A9B6D6">Outside</div><div class="big">${this.outTemp()}</div><div class="sub">${this.wxWord()}${this.low!==null?" \xB7 low "+this.low+"\xB0":""}</div></div>`}
</div>
${this.ladder(t)}
<div class="mbar">
${this.pikFace(72,"p-rest")}
<div class="grow">When you head out, tap <b>We're leaving</b>: lights off and the heat down 4°.</div>
<button type="button" class="pill sun" @click=${()=>{this.svcSay("script",(this.C.leaving_script||"script.pik_leaving").replace("script.","")),this.log("calendar","open",!0),this.hide(e),this.wake()}}>We're leaving</button>
<button type="button" class="pill ghost" @click=${()=>this.dismissMoment({key:e,topic:"calendar"},5*6e4)}>5 more minutes</button>
</div></div></div>`}ladder(t){let e=/(?:(\d+)\s*h\w*)?\s*(?:(\d+)\s*min)?/i.exec(t.drive||""),i=e?+(e[1]||0)*60+ +(e[2]||0):0,s=[["Leave home",z(new Date(t.at))]];return i&&s.push([t.f?"At the airport":"Arrive",z(new Date(t.at+i*6e4))]),t.start&&s.push([t.f?"Departs":"Starts",z(new Date(Date.parse(t.start)))]),p`<div class="mcard" style="flex: 1; display: flex; flex-direction: column; justify-content: center; gap: 14px; min-height: 0">
<div class="eb" style="color: #A9B6D6">The plan</div>
<div style=${"position: relative; display: grid; grid-template-columns: repeat("+s.length+", minmax(0, 1fr))"}>
<div style="position: absolute; left: 8px; right: 30%; top: 7px; height: 2px; background: rgba(255,255,255,.18)"></div>
${s.map((n,a)=>p`<div style="position: relative"><div style=${"width: 16px; height: 16px; border-radius: 50%; "+(a===0?"background: #F0B25E":"background: #3A4770; border: 2px solid #A9B6D6")}></div><div class="serif" style="font-size: 30px; margin-top: 10px">${n[1]}</div><div style="font-size: 14px; opacity: .8">${n[0]}</div></div>`)}
</div></div>`}untilText(t){if(!t||["unknown","none","unavailable"].includes(t.toLowerCase()))return"";let e=new Date(t);if(isNaN(e.getTime()))return"Until "+t+". ";let i=new Date(this.now),s=d=>new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime(),n=Math.round((s(e)-s(i))/864e5),a=e.toLocaleTimeString([],{hour:"numeric",minute:e.getMinutes()?"2-digit":void 0}),r=n===0?"today":n===1?"tomorrow":n<7?e.toLocaleDateString([],{weekday:"long"}):e.toLocaleDateString([],{weekday:"long",month:"long",day:"numeric"});return n===0?`Until ${a} today. `:`Through ${r}, ${a}. `}stormMoment(t,e){let i=this.C.storm,s=i.ends?this.S(i.ends)?.state:"",n=i.watch?this.S(i.watch):void 0,a=this.energy();return p`<div class="mom storm"><div class="mpad">
<div style="display: flex; align-items: center; gap: 26px">${this.pikFace(120,"p-alert")}<div><div class="kicker" style="color: #F0B25E">Weather alert · National Weather Service</div>
<div class="h1" style="font-size: 64px">${t}.</div></div></div>
<p style="margin: 0; font-size: 20px; opacity: .85">${this.untilText(s||"")}${a?"The Powerwall is at "+a.pct+"%.":""}</p>
<div class="g3"><div class="mcard"><div class="eb" style="color: #B9C2CC">Storm Watch</div><div class="big">${n?n.state==="on"?"On":"Off":"\u2014"}</div><div class="sub">${n&&n.state==="on"?"The Powerwall fills up and holds for an outage.":"Turn it on and the Powerwall fills up and holds."}</div></div>
<div class="mcard"><div class="eb" style="color: #B9C2CC">Outside</div><div class="big">${this.outTemp()}</div><div class="sub">${this.wxWord()}</div></div>
<div class="mcard"><div class="eb" style="color: #B9C2CC">If the power goes</div><div class="big">${a?a.hours?"~"+a.hours+" hours":a.pct+"%":"\u2014"}</div><div class="sub">The house switches to the Powerwall on its own.</div></div></div>
<div class="mbtns">
${n&&n.state!=="on"?p`<button type="button" class="pill sun" @click=${()=>{this.cmds.run("g:storm",{doing:"Turning on Storm Watch",ok:"Storm Watch is on",needs:[i.watch],retry:!0,timeout:1e4,call:()=>this.H.callService("switch","turn_on",{},{entity_id:i.watch}),confirm:()=>this.S(i.watch)?.state==="on"})}}>Turn on Storm Watch</button>`:m}
<button type="button" class="pill sun mbig" @click=${()=>this.dismissMoment({key:e,topic:"weather"})}>Got it</button><button type="button" class="pill ghost mbig" @click=${()=>this.dismissMoment({key:e,topic:"weather"})}>Home</button></div>
</div></div>`}cookMoment(t){let e=this.cook,i=(e.due_now||[])[0],s=(e.next||[]).slice(0,3),n=this.holiday(),a=this.H?mt(this.H,this.C.timers||12).filter(o=>!o.rang).slice(0,3):[],r=e.turkey_f||{},d=Object.keys(r).filter(o=>/\d/.test(String(r[o])));return p`<div class="mom paper"><div class="mpad" style="display: grid; grid-template-columns: minmax(0, 1fr) 340px; gap: 20px">
<div style="display: flex; flex-direction: column; gap: 16px; min-height: 0">
<div class="kicker" style="color: var(--clay)">${n?n.name:"Cooking"} · due ${i.when.replace(/^\w+ /,"")}</div>
<div class="mcard" style="flex: 1; display: flex; flex-direction: column; gap: 14px; padding: 30px 36px; box-shadow: 0 30px 60px -34px rgba(80,55,30,.35)">
<div class="h1" style="font-size: ${i.task.length>110?40:50}px; margin: 0">${i.task}</div>
${e.dinner?p`<div class="sub" style="margin-top: auto">${e.dinner}</div>`:m}</div>
<div class="mbar">
<button type="button" class="pill ink" @click=${()=>{this.act("g:cook","Ticking off "+i.id,"Ticked off","script",(this.C.cooking.done_script||"script.holiday_task_done").replace("script.",""),{task:i.id}),this.log("cooking","open",!0),this.hide(t),this.cookAt=0,this.wake()}}>Done</button>
${n?p`<button type="button" class="pill ghost" style="color: var(--ink)" @click=${()=>this.navigate(n.path)}>Open the plan</button>`:m}
<span class="grow"></span>
<button type="button" class="pill ghost" style="color: var(--ink)" @click=${()=>this.dismissMoment({key:t,topic:"cooking"},10*6e4)}>In 10 minutes</button></div>
</div>
<div style="display: flex; flex-direction: column; gap: 14px; min-height: 0">
<div style="display: flex; align-items: center; gap: 16px">${this.pikFace(140,"p-rest")}${this.talk||this.a&&this._t3?m:p`<div style="font-size: 15px; color: var(--mute2); line-height: 1.45">Hands full? Say<br><b style="color: var(--ink)">“Hey Luna, what’s next?”</b></div>`}</div>
${this.voiceBubble(!0)}
${a.length?p`<div class="tile tmr" style="border-radius: 26px"><span class="eb">Timers</span>${a.map(o=>p`<div class="trow"><span>${o.label}</span><b>${this.left(o)}</b></div>`)}</div>`:m}
${d.length?p`<div class="tile smoke" style="border-radius: 26px"><span class="eb">Turkey</span>${d.map(o=>p`<div class="trow"><span>${o}</span><b>${r[o]}</b></div>`)}</div>`:m}
<div class="tile" style="border-radius: 26px"><span class="eb">Next</span>${s.map(o=>p`<div style="padding: 6px 0; border-top: 1px solid var(--line2)"><b style="font-size: 14px">${o.when.replace(/^\w+ /,"").replace(/ \(moved.*\)/,"")}</b><div class="sub">${o.task}</div></div>`)}</div>
</div></div></div>`}pikFace(t,e){let i=this.muted?"p-muted":this.talk?"p-"+this.talk:e;return p`<button type="button" class=${"pikbtn pik "+i} style="flex: none; margin: 0" aria-label="Talk to Pik" @click=${s=>{s.stopPropagation(),this.tapPik()}}><span class="mini" style=${"width: "+t+"px; height: "+t+"px"}>${at("Pik")}</span></button>`}voiceBubble(t=!1){if(!(!!this.talk||!!(this.a&&this._t3)))return m;let i=this.pages(this.a),s=Math.min(this.capIdx,i.length-1),n=this.talk==="listen"?"I'm listening\u2026":this.talk==="think"?"Let me think\u2026":i[s]||"";return p`<div class=${"vbub"+(t?" inline":"")} aria-live="polite"><div class="who"><span>${this.q?"You asked":"Pik"}</span>${i.length>1?p`<span class="cdots">${i.map((a,r)=>p`<i class=${r===s?"on":""}></i>`)}</span>`:m}</div>${this.q?p`<div class="q">“${this.q}”</div>`:m}<div class="line">${n}</div></div>`}left(t){let e=Math.max(0,Math.round((t.end-this.now)/1e3));return Math.floor(e/60)+":"+L(e%60)}stories(t=!1){if(this.isNight()&&!t)return[{id:"night",topic:"calendar",score:1,theme:"night",render:()=>this.nightStory()}];let i=this.dayPart,s=this.energy(),n=this.groups().filter(h=>h.dry),a=new Date(this.now);a.setHours(23,59,0,0);let r=this.calEvents.filter(h=>ft(h)>this.now&&P(h)<a.getTime()).length,d=this.feed().find(h=>h.who&&this.now-h.at<12*36e5),o=[{id:"day",topic:"calendar",theme:"morning",score:this.rank("calendar",(i==="morning"?4:1.5)+(r?1:-1)),render:()=>this.dayStory()},{id:"energy",topic:"energy",theme:"energy",score:s?this.rank("energy",1+(s.out?5:0)+(s.solar>3?1:0)):-99,render:()=>this.energyStory()},{id:"plants",topic:"plants",theme:"garden",score:this.groups().length?this.rank("plants",.8+(n.length?3:0)):-99,render:()=>this.plantStory()},{id:"cellar",topic:"cellar",theme:"cellar",score:this.bottles().length?this.rank("cellar",.6+(i==="evening"?1.2:0)):-99,render:()=>this.cellarStory()},{id:"piks",topic:"piks",theme:"morning",score:d?this.rank("piks",3):-99,render:()=>this.pikStory(d)},{id:"week",topic:"week",theme:"morning",score:this.week()?this.rank("week",this.weekBoost()):this.calEvents.length?-10:-99,render:()=>this.weekStory()},{id:"hikes",topic:"hikes",theme:"trail",score:this.hikes().length?this.rank("hikes",.5+this.hikeBoost()):-99,render:()=>this.hikeStory()},{id:"trip",topic:"trip",theme:"morning",score:this.trip()?this.rank("trip",4):-99,render:()=>this.tripStory()},{id:"nowplaying",topic:"music",theme:"music",score:(h=>h&&(h.state==="playing"||h.state==="paused"||this.lastPlayed)?-10:-99)(this.S(U)),render:()=>this.nowPlayingStory()}];return t?o.filter(h=>h.score>-50):o.filter(h=>h.score>0).sort((h,g)=>g.score-h.score).slice(0,5)}sfoot(t,e,i){return p`<div class="sfoot" style=${"color: "+(i?"#C9D3D6":"#7A6C5E")}>
<button type="button" class=${"shome"+(i?" dk":"")} @click=${s=>{s.stopPropagation(),this.wake()}}>Home<span aria-hidden="true">×</span></button>
<span style="display: flex; align-items: center; gap: 14px"><span class="sdots">${t.map((s,n)=>p`<i class=${n===e?"on":""}></i>`)}</span>
${t.length>1?p`<button type="button" class="skip" @click=${s=>{s.stopPropagation(),this.log(t[e].topic,"skip"),this.advanceStory(),this.requestUpdate()}}>Next ›</button>`:m}</span></div>`}openStory(t){this.stories(!0).some(e=>e.id===t)&&(this.pinned=t,this.touched=Date.now(),this._pinAt=Date.now(),this.narrow||(this.layer="ambient"),this.requestUpdate())}phoneStory(){let t=this.stories(!0).find(s=>s.id===this.pinned);if(!t)return m;let e={morning:"linear-gradient(180deg, #F7E3C8 0%, #F3EADD 70%)",energy:"#0F1720",garden:"#EEF0E4",cellar:"#2B1A16",music:"#17131F",trail:"linear-gradient(180deg, #E9A86C 0%, #C98B63 45%, #4A3B44 100%)"},i=["energy","cellar","night","trail","music"].includes(t.theme);return p`<div class=${"pstory"+(i?" dark":"")} style=${"background: "+(e[t.theme]||"#F3EADD")} role="dialog" aria-modal="true" aria-label="Details">
<button type="button" class="pclose" @click=${()=>{this.pinned="",this.requestUpdate()}}>Close <span aria-hidden="true">×</span></button>
${t.render()}</div>`}tripStory(){let t=this.trip();if(!t)return p`<div class="story"></div>`;let e=this.tripWx(t),i=e.find(f=>f.s.final),s=i?ee(i.s.code):null,n=s?s.days.filter(f=>f.date>=i.date).slice(0,5):[],a=t.e.summary.replace(/^\s*flight\s*/i,""),r=this.packNotes(t),d=f=>new Date(f+"T12:00:00").toLocaleDateString([],{weekday:"short"}),{ls:o,strip:h}=this.route(t),g=(this.C.airport&&this.C.airport.lots||[]).map(f=>({n:f.name,v:K(this.S(f.entity))})).filter(f=>f.v!==null),u=new Date(t.dep);return p`<div class="story tripstory">
<div class="tshead"><div><div class="kicker" style="color: var(--blue)">${(f=>f===0?"Today":f===1?"Tomorrow":"Coming up")(Math.round((new Date(u).setHours(0,0,0,0)-new Date(this.now).setHours(0,0,0,0))/864e5))} · ${u.toLocaleDateString([],{weekday:"long",month:"long",day:"numeric"})}</div>
<div class="h1 tsleave">Leave at ${z(new Date(t.leave||t.dep-36e5))}</div><div class="tssub">One hour before takeoff · ${Vi(o.length?o[o.length-1].to:(rt(t.e.summary+`
`+(t.e.description||"")).slice(-1)[0]||{code:""}).code)||a}</div></div>
${h}</div>
<div class="cards4" style=${"grid-template-columns: repeat("+Math.max(1,e.length)+", minmax(0, 1fr))"}>${e.map(f=>p`<div class=${"sc"+(ie(f.code??0)?" rough":"")}><div class="eb" style="color: var(--blue)">${f.s.final?"Landing in":"Connecting in"} ${f.s.city}${f.s.at?" \xB7 "+f.s.at:""}</div>
${f.ready?p`<div class="big">${f.temp??f.hi}°<span style="font-size: 22px; color: var(--mute)"> · ${ht(f.code??0)}</span></div><div class="sub">That day: high ${f.hi}°, low ${f.lo}°${(f.rain??0)>=30?", "+f.rain+"% chance of rain or snow":""}.</div>`:p`<div class="sub">Getting the forecast…</div>`}</div>`)}</div>
${n.length>1?p`<div class="kicker" style="color: var(--blue); margin-bottom: -12px">${i.s.city}, the next five days</div><div class="glass tdays">${n.map(f=>p`<div><span>${d(f.date)}</span><b>${f.hi}°</b><small>${f.lo}° · ${ht(f.code)}</small></div>`)}</div>`:m}
${r.length?p`<div class="tnote"><b>Pik's packing note</b>${r.join(" ")}</div>`:m}
<div class="tsfoot">${o.length?p`<span>${o.map(f=>f.flight+" "+f.from+"\u2192"+f.to).join(" \xB7 ")}</span>`:m}${g.length?p`<span>Parking now: ${g.map(f=>f.n+" "+(f.v>0?f.v:"full")).join(" \xB7 ")}</span>`:m}</div>
</div>`}dayStory(){let t=new Date(this.now),e=7,i=23,s=(i-e)*36e5,n=new Date(this.now);n.setHours(e,0,0,0);let a=x=>Math.max(0,Math.min(100,(x-n.getTime())/s*100)),r=n.getTime()+s,d=this.calEvents.filter(x=>/T/.test(x.start)&&ft(x)>n.getTime()&&P(x)<r),o=(this.C.people||[]).map(x=>({name:x.name,color:x.color,evs:d.filter(w=>it(w)===x.key)})).concat([{name:"Both",color:"#5E8A5A",evs:d.filter(x=>it(x)==="both")}]).concat(d.some(x=>it(x)==="")?[{name:"Unassigned",color:"#A39686",evs:d.filter(x=>it(x)==="")}]:[]),h=this.energy(),g=this.groups().filter(x=>x.dry),u=`${t.getFullYear()}-${L(t.getMonth()+1)}-${L(t.getDate())}`,f=this.calEvents.filter(x=>!/T/.test(x.start)&&x.start<=u&&String(x.end||x.start)>u&&!this.isChecked(An(x.start+x.summary))),b=this.calEvents.find(x=>/T/.test(x.start)&&P(x)>this.now),k=b||f[0],y=this.dayPart==="morning"?"Good morning":this.dayPart==="midday"?"This afternoon":"This evening";return p`<div class="story">
<div class="shead"><div class="pik p-speak">${at("Pik")}</div><div style="flex: 1; min-width: 0"><div class="kicker" style="color: var(--clay)">${y} · ${t.toLocaleDateString([],{weekday:"long",month:"short",day:"numeric"})} · ${z(t)}</div><div class="h1">${this.headline()}</div></div></div>
<div class="glass">
<div class="hours"><i></i><div>${[9,12,15,18,21].map(x=>p`<span style=${"left: "+(x-e)/(i-e)*100+"%"}>${x>12?x-12+" PM":x===12?"12 PM":x+" AM"}</span>`)}</div></div>
<div class="lanes">${o.map(x=>p`<div class="lane"><b style=${"color: "+x.color}>${x.name}</b><div class="track" style=${"background: "+x.color+"14"}>
${x.evs.map(w=>{let v=a(P(w)),C=a(ft(w));return p`<div class="ev" style=${"left: "+v+"%; width: "+Math.max(2.5,C-v)+"%; background: "+x.color}>${w.summary}</div>`})}
<div class="nowline" style=${"left: "+a(this.now)+"%"}></div></div></div>`)}</div>
${f.length?p`<div class="allday"><span>All day</span>${f.map(x=>p`<b style=${"--c: "+this.colorFor(it(x))}>${x.summary}</b>`)}</div>`:m}
${!d.length&&!f.length?p`<div class="empty" style="padding-bottom: 0">Nothing on the calendar today. Plans you send Pik land here.</div>`:m}
</div>
<div class="cards4">
<div class="sc"><div class="eb">Outside</div><div class="big">${this.outTemp()}${this.hi!==null?p` <span style="font-size: 22px; color: var(--mute)">→ ${this.hi}°</span>`:m}</div><div class="sub">${this.wxWord()}${this.low!==null?". Low "+this.low+"\xB0"+(this.low<=32?", a freeze":""):""}.</div></div>
<div class="sc"><div class="eb" style="color: var(--green)">Plants</div><div class="big">${g.length?g.map(x=>x.room).join(", "):this.groups().some(x=>x.state==="offline")?"Sensors offline":"Nothing due"}</div><div class="sub">${g.length?g.reduce((x,w)=>x+w.plants,0)+" plants. Start with the "+g[0].ind+".":"All "+this.groups().length+" groups are fine."}</div></div>
<div class="sc"><div class="eb" style="color: var(--clay)">Energy</div><div class="big">${h?h.pct+"%":"\u2014"}</div><div class="sub">${h?h.main+".":""}</div></div>
<div class="sc"><div class="eb" style="color: var(--blue)">Next up</div><div class="big" style="font-size: 28px">${k?k.summary:"Nothing planned"}</div><div class="sub">${k?k===b?Wt(k.start):"Today"+(f.length>1?" \xB7 and "+(f.length-1)+" more":""):"Send Pik a plan and it shows up here."}</div></div>
</div></div>`}energyToday(){let t=this.C.energy_today;if(!t)return null;let e=d=>K(this.S(d)),i=e(t.solar),s=e(t.usage),n=e(t.imported),a=e(t.exported);if(i===null||s===null)return null;let r=s>0&&n!==null?Math.round(Math.max(0,Math.min(1,(s-n)/s))*100):0;return{solar:i,usage:s,imported:n||0,exported:a||0,self:r}}plantPics(){let t=[],e={};return this.plantItems.filter(i=>i.status==="needs_action").forEach(i=>{let s=i.description||"",n=d=>{let o=new RegExp("^"+d+":\\s*(.+)$","m").exec(s);return o?o[1].trim():""},a=n("Group"),r=n("Photo");n("Sensor")&&a&&(e[a]=r),t.push({name:i.summary.split(" \xB7 ")[0],photo:r,spot:[n("Room"),n("Spot")].filter(Boolean).join(", "),notes:n("Notes"),group:a,room:n("Room")})}),{all:t,sensor:e}}wines(){let t={};return this.cellarItems.filter(e=>e.status==="needs_action").forEach(e=>{if(t[e.summary]){t[e.summary].count++;return}let i=e.description||"",s=d=>{let o=new RegExp("^"+d+":\\s*(.+)$","m").exec(i);return o?o[1].trim():""},n=e.summary+" "+s("Grape"),a=Sn.test(n)?"rose":Fn.test(n)?"white":"red",r=/\b(19|20)\d\d\b/.exec(e.summary);t[e.summary]={name:e.summary,producer:s("Producer"),vintage:s("Vintage")||(r?r[0]:""),region:s("Region"),grape:s("Grape"),value:parseFloat(s("Value").replace(/[^0-9.]/g,""))||0,image:/^https:\/\//.test(s("Image"))?s("Image"):"",kind:a,count:1}}),Object.values(t).sort((e,i)=>e.kind===i.kind?i.count-e.count||i.value-e.value:e.kind==="red"?-1:1)}featured(t){let e=this.drinkFirst(),i=Math.floor(this.now/24e4);return e&&i%2===0?t.find(s=>s.name===e)||t[0]:t.length?t[i%t.length]:void 0}energyTile(t){let e=this.energyToday();if(this.tsize==="S"){let n=t.grid,a=t.out?"bat":t.solar>.1&&t.solar>=t.house?"sun":t.bat<-.05?"bat":"grid",r=f=>p`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${f==="sun"?A`<circle cx="12" cy="12" r="4.5"></circle><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"></path>`:f==="home"?A`<path d="M3 11 12 4l9 7v9H3z"></path><path d="M10 20v-5h4v5"></path>`:A`<path d="M12 3 7 21M12 3l5 18M8.5 15h7M9.8 10h4.4M5 7h14"></path>`}</svg>`,d=t.solar>.1,o=n!==null&&n<-.05,h=n!==null&&n>.05;new Date(this.now).setHours(0,0,0,0);let u=f=>(f-6)/15*100;return p`<button type="button" class="tile etile mini" @click=${()=>this.open("energy",()=>{this.sheet="energy"})}>
<div class="ehead"><span class="eb">${H("solar")}Energy</span><span class=${"epill "+a}>${a==="sun"?"On solar":a==="bat"?"On Powerwall":"On grid"}</span></div>
<div class="ehero"><div class="enow"><b>${t.house.toFixed(1)}<small> kW</small></b><span>the house is using${e?p`<em class="esun"><br>${e.solar.toFixed(1)} kWh of sun today</em>`:m}</span></div>
<div class="ebat">${Hi(t.pct,t.bat>.05,15,38)}<span>${t.pct}%</span></div></div>
<div class="mflow">
<span class=${"mf k-sun"+(d?" on":"")}>${r("sun")}${t.solar.toFixed(1)}</span>
<i class=${"ml k-sun"+(d?" on":"")}></i>
<span class="mf k-home on">${r("home")}</span>
<i class=${"ml k-grid"+(o?" on in":h?" on":"")}></i>
<span class=${"mf k-grid"+(o||h?" on":"")}>${r("grid")}${n===null?"down":Math.abs(n).toFixed(1)}</span>
</div>
${e?p`<div class="estats"><span><b>${e.solar.toFixed(1)}<small> kWh</small></b>solar today</span><span><b>${e.usage.toFixed(1)}<small> kWh</small></b>used today</span><span><b>${e.self}%</b>self-powered</span></div>`:m}
<div class="echart mini">${si(this.hist,this.now,300,64,{noLoad:!0,pctLine:!0})}</div>
<div class="eaxis"><span style=${"left: "+u(6)+"%"}>6a</span><span style=${"left: "+u(12)+"%"}>noon</span><span style=${"left: "+u(18)+"%"}>6p</span></div></button>`}let i=t.house.toFixed(1)+" kW";return p`<button type="button" class="tile etile" @click=${()=>this.open("energy",()=>{this.sheet="energy"})}>
<div class="etop"><div style="min-width: 0"><span class="eb">${H("solar")}Energy · live</span><div class="enum">${i} <small>${"the house is using"}</small></div><div class="esub">${t.main}</div></div>
<div class="egauge">${Hi(t.pct,t.bat>.05,20,54)}<span>${t.pct}%</span></div></div>
${e?p`<div class="estats wide"><span><b>${e.solar.toFixed(1)}<small> kWh</small></b>solar today</span><span><b>${e.usage.toFixed(1)}<small> kWh</small></b>used today</span><span><b>${e.self}%</b>self-powered</span></div>`:m}
<div class="echart">${si(this.hist,this.now,300,86,{noLoad:!0,pctLine:!0})}</div>
<div class="eaxis wide">${[[6,"6a"],[12,"noon"],[18,"6p"]].map(([n,a])=>p`<span style=${"left: "+(Number(n)-6)/15*100+"%"}>${a}</span>`)}</div></button>`}flowHouse(t){let e=t.grid,i=t.out||e===null,s=t.solar>.05,n=t.bat>.05,a=t.bat<-.05,r=!!e&&e<-.05,d=!!e&&e>.05,o=(g,u,f,b,k,y)=>p`<div class=${"hn "+g+(y?" dim":"")}>${H(u,20)}<span class="hk">${f}</span><b>${b}</b><span class="hs">${k}</span></div>`,h=(g,u,f)=>p`<div class=${"hl "+g+(u?" on":"")} aria-label=${f}><i></i>${u?p`<em class=${u>0?"in":"out"}>›</em>`:m}</div>`;return p`<div class="hflow" role="img" aria-label=${t.main}>
${o("h-sun","solar","Solar",t.solar.toFixed(1)+" kW",s?"generating":"resting",!s)}
${h("l-sun",s?1:0,s?"Solar into the house":"No solar")}
${o("h-bat","battery","Powerwall",t.pct+"%",n?"charging "+t.bat.toFixed(1)+" kW":a?"powering "+(-t.bat).toFixed(1)+" kW":"standby",!n&&!a)}
${h("l-bat",a?1:n?-1:0,a?"Powerwall into the house":n?"Charging the Powerwall":"Powerwall idle")}
${o("h-home","home","House",t.house.toFixed(1)+" kW","using now",!1)}
${h("l-grid",r?1:d?-1:0,r?"Buying from the grid":d?"Selling to the grid":"Grid idle")}
${o("h-grid","grid","Grid",i?t.out?"Down":"\u2014":Math.abs(e).toFixed(1)+" kW",t.out?"outage":e===null?"no reading":r?"importing":d?"exporting":"idle",!r&&!d)}
</div>`}flowRow(t){let e=(o,h,g,u,f)=>p`<div class=${"fnode "+o}><span class="fi">${h}</span><div><span class="fk">${g}</span><b>${u}</b><span class="fs2">${f}</span></div></div>`,i=(o,h,g)=>p`<span class=${"flink"+(o?" on":"")+(h?" rev":"")} style=${"--fc: "+g}></span>`,s=p`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"></circle><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"></path></svg>`,n=p`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 11 12 4l9 7v9H3z"></path><path d="M10 20v-5h4v5"></path></svg>`,a=p`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="7" y="4" width="10" height="17" rx="2.5"></rect><path d="M10 2h4"></path><rect x="9.5" y=${8+10*(1-t.pct/100)} width="5" height=${Math.max(1,10*(t.pct/100))} fill="currentColor" stroke="none"></rect></svg>`,r=p`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3 7 21M12 3l5 18M8.5 15h7M9.8 10h4.4M5 7h14"></path></svg>`,d=t.grid;return p`<div class="flowrow">
${e("fn-sun",s,"Solar",t.solar.toFixed(1)+" kW",t.solar>.1?"producing":"resting")}
${i(t.solar>.1,!1,"#FFC861")}
${e("fn-home",n,"Home",t.house.toFixed(1)+" kW","using now")}
${i(Math.abs(t.bat)>.05,t.bat<0,"#8EDB9A")}
${e("fn-bat",a,"Powerwall",t.pct+"%",t.bat>.05?"charging "+t.bat.toFixed(1):t.bat<-.05?"powering home":"holding")}
${i(d!==null&&Math.abs(d)>.05,!!d&&d<0,"#8FC2F0")}
${e("fn-grid",r,"Grid",d===null?"Down":Math.abs(d)<.05?"Idle":Math.abs(d).toFixed(1)+" kW",d===null?"outage":d>.05?"selling":d<-.05?"buying":"")}
</div>`}energyBig(t,e){let i=this.energyToday();return p`<div class="ebig">
<div class="ebhead"><div style="flex: 1; min-width: 0"><div class="kicker" style="color: #9FB0C4">Energy · today</div><div class="h1" style="color: #fff; font-size: 48px">${t.main}.</div><div style="font-size: 18px; color: #C9D3DE; margin-top: 6px">${t.sub}.</div></div>
${e?p`<button type="button" class="done" style="color: #fff" @click=${()=>{this.sheet=""}}>Close</button>`:m}</div>
<div class="emid">${this.flowHouse(t)}
${i?p`<div class="edaily col"><div><b>${i.solar.toFixed(1)}<small> kWh</small></b><span>Solar generated today</span></div><div><b>${i.usage.toFixed(1)}<small> kWh</small></b><span>Used today</span></div><div><b>${i.self}%</b><span>Self-powered today</span></div>${i.exported>.05?p`<div><b>${i.exported.toFixed(1)}<small> kWh</small></b><span>Sold back today</span></div>`:m}</div>
<div class="ebchart" data-mapbox="ebig">${(s=>si(this.hist,this.now,s?Math.max(300,s[0]-16):1100,s?Math.max(120,s[1]-18):300,{big:!0}))(this._mapBox.ebig)}
<div class="elegend"><span><i style="background: #FFC861"></i>Sun today</span><span><i class="ghost"></i>Yesterday</span><span><i class="dash"></i>House</span><span><i style="background: #8EDB9A"></i>Powerwall</span></div></div></div>`:m}
</div>`}plantsTile(){let t=this.groups(),e=t.filter(r=>r.dry),i=this.plantItems.filter(r=>r.status!=="completed").length||t.reduce((r,d)=>r+(d.plants||0),0),n=t.filter(r=>r.live&&!r.dry).sort((r,d)=>r.m-r.thr-(d.m-d.thr))[0],a=r=>this.markWatered(r,e);return p`<div class="tile ptile" role="button" tabindex="0" @click=${()=>this.open("plants",()=>this.openPlants())}>
<svg class="leaves" viewBox="0 0 200 200" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">${A`<g fill="#9FD18B" fill-opacity=".07"><path d="M200 60 C150 70 120 110 130 170 C170 160 200 120 200 60Z"></path><path d="M170 200 C160 150 180 110 230 95 C235 140 215 180 170 200Z"></path><path d="M120 200 C105 165 120 130 160 120 C165 155 150 185 120 200Z"></path></g>`}</svg>
${(r=>p`<span class="eb" style=${"position: relative; color: "+(r.tone==="dry"?"#FFB27A":r.tone==="quiet"?"#C9D6C2":"#A8D99A")}>${H("plants")}${this.hy?"Plants \xB7 "+(e.length?"today":t.length&&t.every(d=>d.state==="offline")?"sensors offline":t.some(d=>d.state==="offline")?t.filter(d=>d.state==="offline").length+" offline":"all reporting"):r.text}</span>`)(this.plantsLine())}
<div class="plhead"><b>${e.length?"Check the "+e.map(r=>r.room.toLowerCase()).join(" and ")+".":t.length&&t.every(r=>r.state==="offline")?"The sensors aren't reporting.":"No watering due today."}</b><span>${e.length?(e.length>1?"Their sensors are":"Its sensor is")+" below the watering line. Check the soil; water if it's dry.":n?"First to check: "+n.room+".":""}</span></div>
<div class="prows">${t.map(r=>p`<div class=${"prow2"+(r.dry?" dry":"")}><span class="pi">${Ni(r.room,15,r.dry?"#FFB27A":"#A8D99A")}</span><span class="pn">${r.room}</span><span class="pb"><i style=${"width: "+(r.live?Math.min(100,r.m/60*100):0)+"%"}></i><u style=${"left: "+Math.min(100,r.thr/60*100)+"%"}></u></span><b>${r.live?r.m+"%":"\u2014"}</b></div>`)}</div><div class="pfoot"><span>${i?i+" plants \xB7 ":""}${e.length?e.length>1?e.length+" groups need water":"1 group below its line":n?"next up: "+n.room+", "+(n.m-n.thr)+" pts to spare":t.length+" groups"}</span>${e.length&&this.C.plants_quiet?p`<button type="button" class="pwater" ?disabled=${this.cmds.busy("water")} @click=${a}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.5 C5.5 5 4 7.2 4 9.6 a4 4 0 0 0 8 0 C12 7.2 10.5 5 8 1.5Z" fill="currentColor"></path></svg>Watered</button>`:m}</div>${this.cmdNote("water","dark")}</div>`}insideTile(){let t=this.S(this.C.thermostat),e=Number(t.attributes.current_temperature),i=Number(t.attributes.temperature),s=String(t.attributes.hvac_action||""),n=s==="heating",a=s==="cooling",r=Number(this.S(this.C.weather)?.attributes.temperature),d=50,o=85,h=34,g=44,u=44,f=w=>(135+(Math.max(d,Math.min(o,w))-d)/(o-d)*270)*Math.PI/180,b=(w,v=h)=>[g+v*Math.cos(f(w)),u+v*Math.sin(f(w))],k=w=>{let[v,C]=b(d),[_,$]=b(w),S=(w-d)/(o-d)*270>180?1:0;return`M${v} ${C} A${h} ${h} 0 ${S} 1 ${_} ${$}`},y=w=>this.setTemp(w),x=w=>isFinite(w);return this.tsize==="C"?p`<div class=${"tile itile compact"+(n?" heat":a?" cool":"")}>
<span class="eb">${H("inside")}Inside${n?" \xB7 heating":a?" \xB7 cooling":""}</span>
<div class="crow"><button type="button" class="nudge" aria-label="Cooler" @click=${()=>y(-.5)}>−</button>
<button type="button" class="cnum" @click=${()=>this.open("inside",()=>this.moreInfo(this.C.thermostat))} aria-label="Thermostat">${x(e)?Math.round(e)+"\xB0":"\u2014"}</button>
<button type="button" class="nudge" aria-label="Warmer" @click=${()=>y(.5)}>+</button></div>
<div class="isub">${n?"Heating to "+i+"\xB0":a?"Cooling to "+i+"\xB0":x(i)?"Set to "+i+"\xB0":""}</div>
</div>`:p`<div class=${"tile itile"+(n?" heat":a?" cool":"")}>
<span class="eb">${H("inside")}Inside${n?" \xB7 heating":a?" \xB7 cooling":""}</span>
<div class="dialrow">
<button type="button" class="nudge" aria-label="Cooler" @click=${()=>y(-.5)}>−</button>
<button type="button" class="dialbtn" @click=${()=>this.open("inside",()=>this.moreInfo(this.C.thermostat))} aria-label="Thermostat">
<svg width="118" height="118" viewBox="0 0 88 88" aria-hidden="true">${A`
<defs><linearGradient id="ig1" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#7FB2D9"></stop><stop offset=".55" stop-color="#F0B25E"></stop><stop offset="1" stop-color="#E0643A"></stop></linearGradient></defs>
<path d=${k(o)} fill="none" stroke="rgba(255,255,255,.12)" stroke-width="7" stroke-linecap="round"></path>
${x(e)?A`<path d=${k(e)} fill="none" stroke="url(#ig1)" stroke-width="7" stroke-linecap="round"></path>`:m}
${x(i)?A`<circle cx=${b(i)[0]} cy=${b(i)[1]} r="5.5" fill="#fff" stroke="#1B2130" stroke-width="2"></circle>`:m}
${n?A`<path d="M44 64 c-5 0 -8 -3 -8 -7 c0 -4 4 -6 5 -10 c3 3 2 5 2 6 c1 -1 2 -3 2 -5 c4 3 7 6 7 9 c0 4 -3 7 -8 7z" fill="#E0643A" transform="translate(8.8 17) scale(.8)"><animate attributeName="opacity" values="1;.6;1" dur="1.2s" repeatCount="indefinite"></animate></path>`:a?A`<path d="M44 52 v16 M37 56 l14 8 M37 64 l14 -8" stroke="#5E95C2" stroke-width="2" stroke-linecap="round"></path>`:m}`}</svg>
<span class="dialnum">${x(e)?Math.round(e)+"\xB0":"\u2014"}</span></button>
<button type="button" class="nudge" aria-label="Warmer" @click=${()=>y(.5)}>+</button>
</div>
<div class="isub">${n?"Heating to "+i+"\xB0":a?"Cooling to "+i+"\xB0":x(i)?"Set to "+i+"\xB0":""}${x(r)?" \xB7 "+Math.round(r)+"\xB0 out":""}</div>
</div>`}musicTile(){let t=this.C.echo.media_player,e=this.S(t),i=e.attributes,s=e.state==="playing",n=s||e.state==="paused",a=n&&i.entity_picture?String(i.entity_picture):"";!n&&Date.now()-this._lastAt>6e5&&(this._lastAt=Date.now(),this.loadLast(t));let r=t===U&&!!this.C.screen_media;if(r&&n&&i.media_title){let w=String(i.media_title).replace(/\s*\[explicit\]/i,"");(!this.lastPlayed||this.lastPlayed.title!==w)&&(this.lastPlayed={title:w,artist:String(i.media_artist||""),album:String(i.media_album_name||"").replace(/\s*\[explicit\]/i,"")})}let d=!n&&(this.C.music_device||r)?this.lastPlayed:null;s&&a&&i.media_title&&this.keepArt(String(i.media_title).replace(/\s*\[explicit\]/i,""),a);let o=Number(i.media_duration),h=Number(i.media_position),g=Date.parse(String(i.media_position_updated_at||"")),u=isFinite(h)?h+(s&&isFinite(g)?(this.now-g)/1e3:0):NaN,f=isFinite(o)&&o>0&&isFinite(u)?Math.min(1,u/o):0,b=w=>Math.floor(w/60)+":"+L(Math.floor(w%60)),k=w=>this.mediaCmd(w),y=p`<svg class="mvinyl" viewBox="0 0 54 54" aria-hidden="true">${A`<circle cx="27" cy="27" r="26" fill="#14111C"></circle>${[23,20,17,14].map(w=>A`<circle cx="27" cy="27" r=${w} fill="none" stroke="#fff" stroke-opacity=".07"></circle>`)}<circle cx="27" cy="27" r="8" fill="#C4703E"></circle><circle cx="27" cy="27" r="1.6" fill="#14111C"></circle><path d="M9 17 A20 20 0 0 1 21 7" stroke="#fff" stroke-opacity=".2" stroke-width="2" fill="none"></path>`}</svg>`,x=w=>w==="prev"?p`<svg width="16" height="16" viewBox="0 0 14 14" aria-hidden="true"><path d="M12 1 L4 7 L12 13 Z" fill="currentColor"></path><rect x="1.5" y="1" width="2" height="12" fill="currentColor"></rect></svg>`:w==="next"?p`<svg width="16" height="16" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 1 L10 7 L2 13 Z" fill="currentColor"></path><rect x="10.5" y="1" width="2" height="12" fill="currentColor"></rect></svg>`:w==="pause"?p`<svg width="18" height="18" viewBox="0 0 14 14" aria-hidden="true"><rect x="2" y="1" width="3.5" height="12" fill="currentColor"></rect><rect x="8.5" y="1" width="3.5" height="12" fill="currentColor"></rect></svg>`:p`<svg width="18" height="18" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1 L12 7 L3 13 Z" fill="currentColor"></path></svg>`;if(!n){let w=d?this.artFor(d.title,d.artist):"",v=280;for(let $ of d?d.title+d.artist:"")v=(v*31+$.charCodeAt(0))%360;let C="rec"+v,_=p`<span class="mrec" aria-hidden="true"><svg viewBox="0 0 100 100">${A`<defs><radialGradient id=${C+"d"} cx="50%" cy="50%" r="50%"><stop offset=".3" stop-color="#26232B"></stop><stop offset="1" stop-color="#0C0B0F"></stop></radialGradient><linearGradient id=${C+"s"} x1="0" y1="0" x2="1" y2="1"><stop offset=".25" stop-color="#fff" stop-opacity="0"></stop><stop offset=".5" stop-color="#fff" stop-opacity=".16"></stop><stop offset=".75" stop-color="#fff" stop-opacity="0"></stop></linearGradient><radialGradient id=${C+"l"} cx="40%" cy="35%" r="70%"><stop offset="0" stop-color=${"hsl("+v+" 70% 68%)"}></stop><stop offset="1" stop-color=${"hsl("+v+" 55% 42%)"}></stop></radialGradient></defs>
<circle cx="50" cy="50" r="49" fill=${"url(#"+C+"d)"}></circle>${[45,41,37,33,29,25].map($=>A`<circle cx="50" cy="50" r=${$} fill="none" stroke="#fff" stroke-opacity=".06" stroke-width=".6"></circle>`)}
<circle cx="50" cy="50" r="49" fill=${"url(#"+C+"s)"}></circle><circle cx="50" cy="50" r="17" fill=${"url(#"+C+"l)"}></circle><circle cx="50" cy="50" r="11.5" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width=".6"></circle><circle cx="50" cy="50" r="2.4" fill="#0C0B0F"></circle>`}</svg></span>`;return p`<div class=${"tile mtile idle"+(w?" hasart":" noart")} style=${"--mh: "+v}>
${w?p`<img class="mfull" src=${w} alt="" referrerpolicy="no-referrer"><span class="mshade" aria-hidden="true"></span>`:m}
<div class="mhead"><span class="eb">${H("music")}${d?"Recently played":"Music"}</span></div>
<button type="button" class="mmeta mrow2" @click=${()=>this.open("music",()=>r?d?this.openStory("nowplaying"):this.openApp(this.C.screen_media.music):this.moreInfo(t))} aria-label=${r?d?"Last played: "+d.title:"Amazon Music":"Volume and more"}>
${d?p`<span class="mart2" aria-hidden="true">${_}${w?p`<img class="mcov" src=${w} alt="" referrerpolicy="no-referrer">`:p`<span class="mcov mtype"><b>${d.title}</b><i>${d.artist}</i></span>`}</span>`:_}<span class="mtxt"><span class="mtitle">${d?d.title:"Nothing on"}</span>
<span class=${"msub"+(d?"":" wrap")}>${d?d.artist:this.C.music_device?"Pick something to start on the Echo":r?"Amazon Music":"Say \u201CHey Luna, play\u2026\u201D"}</span></span></button>
${r&&d?p`<div class="midle"><button type="button" class="magain" @click=${()=>this.screenPlay()}><span class="mplay" aria-hidden="true"><svg width="10" height="11" viewBox="0 0 10 11"><path d="M1.5 1.2 L9 5.5 L1.5 9.8 Z" fill="currentColor" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"></path></svg></span>Play</button></div>`:m}
${this.C.music_device?p`<div class="midle">${d?p`<button type="button" class="magain" @click=${()=>this.playAgain(d)}><span class="mplay" aria-hidden="true"><svg width="10" height="11" viewBox="0 0 10 11"><path d="M1.5 1.2 L9 5.5 L1.5 9.8 Z" fill="currentColor" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"></path></svg></span>Play again</button>`:m}
<div class="mpicks">${this.musicPicks().map($=>p`<button type="button" class="mpick" @click=${()=>this.playPick($)}>${$.label}</button>`)}</div></div>`:m}
</div>`}return p`<div class=${"tile mtile"+(s?" playing":"")+(a?" hasart":" noart")}>
${a?p`<img class="mfull" src=${a} alt=""><span class="mshade" aria-hidden="true"></span>`:y}
<div class="mhead"><span class="eb">${s?"Playing":"Paused"}</span>${s?p`<span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>`:m}</div>
<button type="button" class="mmeta" @click=${()=>this.open("music",()=>t===U?this.openStory("nowplaying"):this.moreInfo(t))} title=${[i.media_title,i.media_artist,i.media_album_name].filter(Boolean).join(" \xB7 ")} aria-label=${[i.media_title,i.media_artist].filter(Boolean).join(" by ")+". Volume, full details and more"}>
<div class="mtitle">${String(i.media_title||i.media_artist||"Something good")}</div>
<div class="msub">${String(i.media_artist||i.app_name||"")}</div></button>
${n?p`<div class="mprog"><div class="mbar2"><i style=${"width: "+f*100+"%"}></i></div>${isFinite(u)&&isFinite(o)&&o>0?p`<div class="mtimes"><span>${b(u)}</span><span>−${b(Math.max(0,o-u))}</span></div>`:m}</div>
<div class="mctl"><button type="button" class="rb" aria-label="Previous" @click=${()=>k("media_previous_track")}>${x("prev")}</button>
<button type="button" class="rb ink big" aria-label=${s?"Pause":"Play"} aria-busy=${this.cmds.busy("music")?"true":"false"} @click=${()=>k(s?"media_pause":"media_play")}>${x(s?"pause":"play")}</button>
<button type="button" class="rb" aria-label="Next" @click=${()=>k("media_next_track")}>${x("next")}</button></div>`:m}
${this.cmdNote("music","dark mus")}
</div>`}musicPicks(){if(this.C.music_picks&&this.C.music_picks.length)return this.C.music_picks.slice(0,4);let t=this.holiday(),e=this.dayPart,i=e==="morning"?[["Coffee","morning coffee jazz"],["Top hits","today's top hits"]]:e==="midday"?[["Cooking","upbeat cooking music"],["Top hits","today's top hits"]]:e==="evening"?[["Jazz","dinner jazz"],["Soul","classic soul"]]:[["Wind down","relaxing evening music"],["Rain","rain sounds"]],s=(t?[["Holiday",t.name.toLowerCase()+" dinner music"],["Cooking","upbeat cooking music"]]:[]).concat(i,[["Chill","chill music"],["Throwbacks","throwback hits"]]),n=new Set;return s.filter(([a])=>n.has(a)?!1:(n.add(a),!0)).slice(0,4).map(([a,r])=>({label:a,say:r}))}async loadLast(t){if(this.H.callWS)try{let e=t===U?this.C.screen_media:void 0,i=e?e.session:t,s=e?"title_"+e.music:"media_title",n=e?"artist_"+e.music:"media_artist",a=e?"album_"+e.music:"media_album_name",r=await this.H.callWS({type:"history/history_during_period",start_time:new Date(Date.now()-(e?14:4)*864e5).toISOString(),entity_ids:[i],minimal_response:!1,no_attributes:!1,significant_changes_only:!1}),d={},o=null,h=g=>!!g&&g!=="null";for(let g of r[i]||[])g.a&&(d=g.a),h(d[s])&&(o={title:String(d[s]).replace(/\s*\[explicit\]/i,""),artist:h(d[n])?String(d[n]):"",album:h(d[a])?String(d[a]).replace(/\s*\[explicit\]/i,""):""});(o||!this.lastPlayed)&&(this.lastPlayed=o),this.requestUpdate()}catch{}}keepArt(t,e){this._artFor!==t&&(this._artFor=t,fetch(e).then(i=>i.ok?i.blob():Promise.reject(i.status)).then(i=>new Promise(s=>{let n=new FileReader;n.onload=()=>s(String(n.result)),n.readAsDataURL(i)})).then(i=>{if(i.length<4e5)try{localStorage.setItem("pik_last_art",JSON.stringify({title:t,d:i}))}catch{}}).catch(()=>{this._artFor=""}))}artFor(t,e="",i=""){try{let s=JSON.parse(localStorage.getItem("pik_last_art")||"null");if(s&&s.title===t)return s.d}catch{}try{let s=JSON.parse(localStorage.getItem("pik_cover_urls2")||"{}");if(s[t+"|"+e])return s[t+"|"+e]}catch{}return(this._lookFor!==t||Date.now()-this._lookAt>6e5)&&(this._lookFor=t,this._lookAt=Date.now(),this.lookUpArt(t,e,i)),this._lookArt&&this._lookArt.title===t?this._lookArt.url:""}foundArt(t,e,i){this._lookArt={title:t,url:i};try{let s=JSON.parse(localStorage.getItem("pik_cover_urls2")||"{}");s[t+"|"+e]=i,localStorage.setItem("pik_cover_urls2",JSON.stringify(s))}catch{}this.requestUpdate()}async lookUpArt(t,e,i=""){if(!e)return;let s=r=>r.toLowerCase().replace(/\s*[([].*?[)\]]/g,"").replace(/[^a-z0-9]+/g," ").trim(),n=s(t),a=s(e);try{let r='recording:"'+t.replace(/["\\]/g," ")+'" AND artist:"'+e.replace(/["\\]/g," ")+'"',d=null;for(let b=0;b<4&&(d=await fetch("https://musicbrainz.org/ws/2/recording?fmt=json&limit=8&query="+encodeURIComponent(r)),d.status===503);b++)await new Promise(k=>setTimeout(k,1500+b*1500));let o=await d.json(),h=s(i),g=b=>{let k=b["release-group"]||{};return(h&&s(b.title||"")===h?0:10)+((k["secondary-types"]||[]).length?5:0)+(k["primary-type"]==="Album"?0:k["primary-type"]==="Single"?1:2)},u=(o.recordings||[]).filter(b=>s(b.title||"")===n&&s((b["artist-credit"]||[]).map(k=>k.name||"").join(" ")).includes(a)).flatMap(b=>b.releases||[]).sort((b,k)=>g(b)-g(k)),f=new Set;for(let b of u){let k=b["release-group"]&&b["release-group"].id;if(!k||f.has(k))continue;if(f.add(k),f.size>6)break;if(await fetch("https://coverartarchive.org/release-group/"+k+"/front-250").then(x=>x.ok).catch(()=>!1)){this.foundArt(t,e,"https://coverartarchive.org/release-group/"+k+"/front-500");return}}}catch{}for(let r of[e+" "+t,t])try{let d=await fetch("https://itunes.apple.com/search?entity=song&limit=25&term="+encodeURIComponent(r)).then(u=>u.json()),o=s(i),g=(d.results||[]).filter(u=>s(u.trackName||"")===n&&s(u.artistName||"").includes(a)&&u.artworkUrl100).sort((u,f)=>(o&&s(u.collectionName||"")===o?0:10)+(u.collectionArtistName?5:0)-((o&&s(f.collectionName||"")===o?0:10)+(f.collectionArtistName?5:0)))[0];if(g){this.foundArt(t,e,g.artworkUrl100.replace("100x100bb","600x600bb"));return}}catch{return}}playAgain(t){if(!this.C.music_device)return;this.log("music","open");let e=t.title+(t.artist?" by "+t.artist:"");this.askEcho(e)}askEcho(t){let e=this.C.echo&&this.C.echo.media_player,i=e?String(this.S(e)?.attributes.media_title||"")+"|"+this.S(e)?.state:"";this.cmds.run("music",{doing:"Asking the Echo to play "+t,fail:"Couldn't ask the Echo",ok:"Playing on the Echo",device:"the Echo",timeout:3e4,slowAfter:4e3,call:()=>this.H.callService("alexa_devices","send_text_command",{device_id:this.C.music_device,text_command:"play "+t}),confirm:e?()=>{let s=this.S(e);return!!s&&s.state==="playing"&&String(s.attributes.media_title||"")+"|"+s.state!==i}:void 0,now:e?()=>{let s=this.S(e);return s?"The Echo reports "+(s.state==="playing"?"it's still playing "+String(s.attributes.media_title||"the same thing"):s.state):""}:void 0})}playPick(t){this.C.music_device&&(this.log("music","open"),this.askEcho(t.say))}smokeTile(){let t=this.C.smoke,e=t.probes.map((h,g)=>{let u=this.S(h),f=u?parseFloat(u.state):NaN,b=u?.attributes||{},k=String(b.food||this.S("input_text.smoke_probe_"+(g+1)+"_food")?.state||"");return{v:f,food:k&&!["unknown","unavailable"].includes(k)?k:"Probe "+(g+1),kind:String(b.kind||"food"),target:Number(b.target)||0}}).filter(h=>isFinite(h.v)),i=e.find(h=>h.kind==="smoker"),s=e.filter(h=>h.kind!=="smoker"),n=this.S("input_datetime.smoke_started"),a=n?Number(n.attributes.timestamp):NaN,r=isFinite(a)&&a>0?a*1e3:n&&n.state&&!["unknown","unavailable"].includes(n.state)?Date.parse(n.state.replace(" ","T")):NaN,d=isFinite(r)?Math.max(0,Math.round((this.now-r)/6e4)):NaN,o=isFinite(d)?d>=60?Math.floor(d/60)+"h "+d%60+"m":d+"m":"";return p`<button type="button" class="tile stile" @click=${()=>this.open("smoker",()=>t.path&&this.navigate(t.path))}>
<svg class="wisps" viewBox="0 0 200 200" preserveAspectRatio="none" aria-hidden="true">${A`${[30,90,150].map((h,g)=>A`<path d=${`M${h} 210 C${h-20} 160 ${h+25} 120 ${h} 70 C${h-15} 40 ${h+10} 20 ${h} -10`} fill="none" stroke="#fff" stroke-width=${10-g*2} stroke-linecap="round" class=${"wisp w"+g}></path>`)}`}</svg>
<div class="shead2"><span class="eb">Smoker${o?" \xB7 "+o:""}</span>${i?p`<span class="pit" title=${i.target?"Smoker set to "+i.target+"\xB0":"Smoker"}>${Math.round(i.v)}° pit</span>`:m}</div>
<div class="probes">${s.length?s.slice(0,3).map(h=>{let g=h.target?Math.max(0,Math.min(1,(h.v-40)/(h.target-40))):0,u=h.target>0&&h.v>=h.target;return p`<div class=${"probe"+(u?" done":"")}><div class="pl"><span>${h.food}</span><b>${Math.round(h.v)}°</b></div>
${h.target?p`<div class="pbar"><i style=${"width: "+g*100+"%"}></i></div><div class="pt">${u?"Done \xB7 pull it":"to "+h.target+"\xB0"}</div>`:m}</div>`}):p`<div class="isub" style="color: #D9CBBE; text-align: left; white-space: normal">${i?"Smoker's heating. Plug a probe into the turkey and it shows up here.":"Waiting for the Inkbird"}</div>`}</div></button>`}timersTile(t){let e=i=>{let s=Math.max(0,i.end-this.now),n=i.rang?1:i.total>0?Math.min(1,s/i.total):0,a=20,r=2*Math.PI*a;return p`<svg width="50" height="50" viewBox="0 0 50 50" aria-hidden="true">${A`<circle cx="25" cy="25" r=${a} fill="none" stroke="rgba(255,255,255,.12)" stroke-width="5"></circle><circle cx="25" cy="25" r=${a} fill="none" stroke=${i.rang?"#FF9C6B":"#F0B25E"} stroke-width="5" stroke-linecap="round" stroke-dasharray=${`${r*n} ${r}`} transform="rotate(-90 25 25)"></circle>`}</svg>`};return p`<div class="tile ttile"><span class="eb">Timers · ${t.length}</span>
<div class="trings">${t.slice(0,3).map(i=>p`<button type="button" class=${"tring"+(i.rang?" rang":"")} @click=${()=>{this.act("g:timer","Stopping the "+i.label+" timer","Timer stopped","script","kitchen_timer_stop",{slot:i.id}),this.flash(i.label+(i.rang?": got it.":" timer stopped."))}} aria-label=${i.label+(i.rang?", done. Dismiss":". Stop")}>
${e(i)}<div class="tl"><b>${i.rang?"Done":this.left(i)}</b><span>${i.label}</span></div></button>`)}</div></div>`}cellarTile(){let t=this.wines(),e=t.reduce((a,r)=>a+r.count,0),i=this.drinkFirstInfo(),s=i?i.name:"",n=t.filter(a=>a.name===s).concat(t.filter(a=>a.name!==s));return this.cellarFeature(n,e,s,i)}cellarFeature(t,e,i,s){let n=()=>this.open("cellar",()=>this.C.cellar&&this.C.cellar.path&&this.navigate(this.C.cellar.path)),a=t.reduce((u,f)=>u+f.value*f.count,0),r=s?s.past?"past its best":s.by?"best by "+s.by:"":"",d=u=>u.replace(/^(19|20)\d\d\s+/,""),o=(u,f)=>u.image?p`<img class=${f} src=${u.image} alt="" referrerpolicy="no-referrer" style=${St(u.image)}>`:p`<span class=${f+" drawn"}>${pt(u,120)}</span>`,h=t[0],g=["red","rose","white"].map(u=>({k:u,c:t.filter(f=>f.kind===u).reduce((f,b)=>f+b.count,0)})).filter(u=>u.c);return p`<button type="button" class="tile wall vc" @click=${n}>
<div class="varch">${h?o(h,"vimg"):m}</div>
<div class="vside"><span class="eb">${H("cellar")}${i?"Open this one soon":"From the cellar"}</span>
<div class="vname">${h?d(h.name):"The cellar"}</div>
<div class="vwhy">${[r,h&&h.value?"$"+Math.round(h.value):""].filter(Boolean).join(" \xB7 ")}</div>
<div class="vbar">${g.map(u=>p`<i class=${u.k} style=${"flex: "+u.c}></i>`)}</div>
<div class="vkeys">${g.map(u=>p`<span><b class=${"vdot "+u.k}></b>${u.c} ${u.k==="rose"?"ros\xE9":u.k}</span>`)}</div>
<div class="vtot">${e} bottles${a?" \xB7 $"+Math.round(a).toLocaleString():""}</div></div></button>`}tripTile(){let t=this.trip(),e=(this.C.airport&&this.C.airport.lots||[]).map(o=>({n:o.short||o.name,v:K(this.S(o.entity))})).filter(o=>o.v!==null),i=new Date(t.leave||t.dep-36e5),s=this.tripWx(t).filter(o=>o.ready),{ls:n,strip:a}=this.route(t),r=e.filter(o=>o.v>0).slice(0,2),d=e.length?r.length?"Parking now: "+r.map(o=>o.n+" "+o.v).join(" \xB7 "):"Airport parking is full":"";return p`<button type="button" class="tile trtile" @click=${()=>this.openStory("trip")}>
<div class="hhead"><span class="eb">${H("trip")}Flight · ${Wt(t.e.start,this.now)}</span>${t.delays.length?p`<span class="tchip">${this.C.airport&&this.C.airport.name||"Airport"}: ${t.delays[0].toLowerCase()}</span>`:m}</div>
<div class="tleave">Leave at ${z(i)}</div>
<div class="sub">One hour before takeoff${this.hy&&this.tsize==="L"?" \xB7 "+new Date(t.dep).toLocaleDateString([],{weekday:"long",month:"short",day:"numeric"}):""}${t.drive?" \xB7 "+t.drive+" drive now":""}</div>
${a}
${t.change?p`<div class="tchg">${t.change.title}</div>`:m}
${this.hy&&this.tsize!=="L"?(o=>o.length?p`<div class="tpack"><b>Pik's packing note</b>${o.join(" ")}</div>`:m)(this.packNotes(t)):m}
${s.length&&this.tsize!=="L"&&!(this.hy&&this.packNotes(t).length)?p`<div class="twx">${s.map(o=>p`<span class=${ie(o.code??0)?"rough":""}><b>${o.s.city}${o.s.final?"":" \xB7 layover"}</b>${o.temp??o.hi}° ${ht(o.code??0).toLowerCase()}</span>`)}</div>`:m}
${s.length&&this.tsize==="L"?(o=>p`<div class="twxl">${s.map(h=>p`<div class=${"twxs"+(ie(h.code??0)?" rough":"")}><span class="eb">${this.hy?h.s.city+(h.s.final?" arrival":" layover"):p`${h.s.final?"Landing in":"Connecting in"} ${h.s.city}${h.s.at?" \xB7 "+h.s.at:""}`}</span>
<div class="twxt">${h.temp??h.hi}°<small>${ht(h.code??0)}</small></div><div class="twxhl">High ${h.hi}° · low ${h.lo}°${(h.rain??0)>=30?" \xB7 "+h.rain+"% rain/snow":""}</div></div>`)}
${(h=>h.length?p`<div class="tpack"><b>Pik's packing note</b>${h.join(" ")}</div>`:m)(this.packNotes(t))}
${o?p`<span class="eb twxdl">${s[s.length-1].s.city}, the next five days</span><div class="twxd">${o.days.filter(h=>h.date>=s[0].date).slice(0,5).map(h=>p`<span><i>${new Date(h.date+"T12:00:00").toLocaleDateString([],{weekday:"short"})}</i><b>${h.hi}°</b><small>${h.lo}°</small></span>`)}</div>`:m}</div>`)(ee(s[s.length-1].s.code)):m}
<div class="tfoot">${n.length?p`<span>${n.map(o=>o.flight).join(" \xB7 ")}</span>`:m}${d?p`<span>${d}</span>`:m}</div>
</button>`}deliveriesTile(){let t=this.deliveries();return p`<div class="tile dtile"><span class="eb">On the way${t.length>1?" \xB7 "+t.length:""}</span>
${t.map(e=>p`<div class="drow"><b>${e.title}</b>${e.detail?p`<span class="dsub">${e.detail}</span>`:m}
<div class="dbtn">${e.open?p`<button type="button" class="pill sun" @click=${()=>{this.log("deliveries","open"),window.open(e.open,"_blank","noopener")}}>Live map</button>`:m}<button type="button" class="pill ghost" @click=${()=>{this.log("deliveries","tap"),e.done(),this.flash("Okay, cleared.")}}>Got it</button></div></div>`)}</div>`}outsideTile(){let t=this.outside(),e=t[0],i=new Date(this.now),s=L(i.getMonth()+1)+L(i.getDate()),n=e.spots||[],a=n.map((d,o)=>"f"+s+o),r=a.filter(d=>!this.isChecked(d)).length;return p`<div class=${"tile otile "+e.kind}><span class="eb">${e.eb}</span>
<div class="big">${e.big}</div>${e.line?p`<div class="sub">${e.line}</div>`:m}
${n.length?p`<div class="olbl">${r?"Cover or bring in":"All covered \u2713"}</div><div class="ochk">${n.map((d,o)=>p`<button type="button" class=${"ock"+(this.isChecked(a[o])?" on":"")+(this.cmds.busy("ck:"+a[o])?" pend":"")} aria-pressed=${this.isChecked(a[o])?"true":"false"} @click=${()=>this.toggleCheck(a[o])}><span class="box" aria-hidden="true"></span><span class="otx" title=${d}>${d.replace(/\s*\(.*?\)/g,"")}</span></button>`)}</div>`:m}
${t.slice(1,3).map(d=>p`<div class="oxtra"><b>${d.eb}:</b> ${d.big}</div>`)}</div>`}dinnersTile(){let t=this.dinners(),e=t.find(a=>this.dayWord(a.day)==="Tonight"),i=t.find(a=>this.dayWord(a.day)==="Tomorrow"),s=i&&/thaw|soak|marinat|brine|overnight|defrost/i.test(i.notes)?i.notes:"",n=t.filter(a=>a!==e).slice(0,s?2:3);return p`<div class="tile ditile"><span class="eb">Dinners this week</span>
${e?p`<button type="button" class="dtonight" @click=${()=>{this.log("dinners","open"),e.url?window.open(e.url,"_blank","noopener"):this.flash(e.title+(e.notes?" \xB7 "+e.notes:""))}}><span>Tonight</span><b>${e.title}</b>${e.url?p`<i>Recipe ›</i>`:m}</button>`:p`<div class="dtonight none"><span>Tonight</span><b>Nothing planned</b></div>`}
${s?p`<div class="dprep">For tomorrow: ${s}</div>`:m}
<div class="dlist">${n.map(a=>p`<span><i>${this.dayWord(a.day)}</i>${a.title}</span>`)}</div></div>`}weekNote(){let t=this.week(),e=new Date(this.now).getDay();return!t||!(e===0||e===1)?m:this.hy?p`<button type="button" class="wknote wklink" @click=${()=>this.openWeekStory()}><b>View the week</b><i aria-hidden="true">›</i></button>`:p`<button type="button" class="wknote" @click=${()=>this.openWeekStory()}><span>This week</span><b>${t.head}</b><i aria-hidden="true">›</i></button>`}weekStory(){let t=new Date(this.now);t.setHours(0,0,0,0);let e=this.calEvents.filter(u=>(/T/.test(u.start)?P(u):Date.parse(u.start+"T12:00:00"))<t.getTime()+7*864e5).length,i=this.week()||{head:e?e===1?"One plan this week.":e+" plans this week.":"A quiet week ahead.",lines:[]},s=u=>`${u.getFullYear()}-${L(u.getMonth()+1)}-${L(u.getDate())}`,n=[...Array(7)].map((u,f)=>{let b=new Date(t);return b.setDate(t.getDate()+f),b}),a=u=>{let f=s(u);return this.calEvents.filter(b=>/T/.test(b.start)?s(new Date(b.start))===f:b.start<=f&&String(b.end||b.start)>f)},r=this.calEvents.filter(u=>/\bflight\b/i.test(u.summary)&&/T/.test(u.start)&&P(u)<n[6].getTime()+864e5),d=this.calEvents.filter(u=>!/\bflight\b/i.test(u.summary)&&(/T/.test(u.start)?P(u):Date.parse(u.start+"T12:00:00"))<n[6].getTime()+864e5),o=u=>new Date(u).toLocaleDateString([],{weekday:"long"}),h=[];r.slice(0,2).forEach(u=>{let f=rt(u.summary+`
`+(u.description||"")).slice(-1)[0];h.push({icon:"trip",head:o(P(u))+(f?" \xB7 "+f.city:""),body:z(new Date(P(u)))+" departure. Leave the house at "+z(new Date(P(u)-36e5))+"."})}),d.length&&h.push({icon:"plans",head:d.length===1?"One plan":d.length+" plans",body:d.slice(0,3).map(u=>o(/T/.test(u.start)?P(u):Date.parse(u.start+"T12:00:00"))+": "+u.summary).join(" \xB7 ")+(d.length>3?" \xB7 and more":"")});let g=ee("RNO");if(g){let u=g.days.filter(w=>w.date>=s(n[0])&&w.date<=s(n[6])),f=u.filter(w=>w.rain>=50),b=u.filter(w=>w.lo<=20),k=u.filter(w=>w.hi>=95),y=w=>new Date(w.date+"T12:00:00").toLocaleDateString([],{weekday:"long"}),x=[];f.length&&x.push(([71,73,75,77,85,86].includes(f[0].code)?"Snow":"Rain")+" likely "+f.slice(0,2).map(y).join(" and ")),b.length&&x.push("lows near "+Math.min(...b.map(w=>w.lo))+"\xB0 "+y(b[0])),k.length&&x.push("highs near "+Math.max(...k.map(w=>w.hi))+"\xB0"),u.length&&h.push({icon:"weather",head:"Weather in Reno",body:x.length?x.join("; ").replace(/^./,w=>w.toUpperCase())+".":"A settled week: highs "+Math.min(...u.map(w=>w.hi))+"\u2013"+Math.max(...u.map(w=>w.hi))+"\xB0."})}return h.push({icon:"home",head:"Around the house",body:this.plantsLine().text.replace(/^Plants · /,"Plants: ").replace(/^Check soil: /,"Check soil: ")+" right now."}),p`<div class="story wkstory">
<div class="kicker" style="color: var(--clay)">The week at the house · ${n[0].toLocaleDateString([],{month:"short",day:"numeric"})} – ${n[6].toLocaleDateString([],{month:"short",day:"numeric"})}</div>
<div class="h1 wkh">${i.head}</div>
<div class="wkstrip">${n.map(u=>{let f=a(u),b=f.some(k=>/\bflight\b/i.test(k.summary));return p`<div class=${"wkd"+(f.length?" on":"")+(b?" fl":"")}><span>${u.toLocaleDateString([],{weekday:"short"})}</span><b>${u.getDate()}</b><i>${b?H("trip",16):f.length?f.length+(f.length===1?" plan":" plans"):"\u2014"}</i></div>`})}</div>
<div class="wkhl">${h.map(u=>p`<div>${H(u.icon,20)}<span><b>${u.head}</b>${u.body}</span></div>`)}</div>
${i.lines.length?p`<div class="wkpik"><span class="eb">From Pik</span>${i.lines.slice(0,4).map(u=>p`<p>${u}</p>`)}</div>`:m}
</div>`}hikeGrade(t){let e=t.miles>0?t.gain/t.miles:0;return{word:e?e<120?"Gentle":e<250?"Steady climb":e<400?"Stiff climb":"Steep":"",k:Math.max(.18,Math.min(1,e/420))}}hikeHill(t){let{k:e}=this.hikeGrade(t),i=0;for(let d of t.name)i=(i*31+d.charCodeAt(0))%997;let s=d=>i*(d+3)%7-3,n=40-34*e,a=d=>(40-(40-n)*d).toFixed(1),r=`M0 40 L0 ${a(.06)} L14 ${a(.22+s(1)*.02)} L24 ${a(.4)} L34 ${a(.55+s(2)*.03)} L44 ${a(.78)} L54 ${a(.92+s(3)*.01)} L60 ${a(1)} L68 ${a(.86)} L78 ${a(.6+s(4)*.03)} L88 ${a(.42)} L100 ${a(.18)} L100 40 Z`;return p`<svg class="hhill" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">${A`<path d=${r} fill="rgba(255,236,214,.26)"></path><path d=${r.replace(/^M0 40 L/,"M").replace(/ L100 40 Z$/,"")} fill="none" stroke="#FFE3C4" stroke-width="1.6" vector-effect="non-scaling-stroke" stroke-linejoin="round"></path><circle cx="60" cy=${n} r="2.2" fill="#FFF7EC"></circle>`}</svg>`}hikesTile(t=!1){let e=this.hikes(),i=t||this.tsize==="L",s=b=>(b.miles?b.miles/2.5:0)+(b.gain?b.gain/1e3*.5:0),n=b=>{let k=Math.round(b*60/15)*15;return k<60?k+" min":Math.floor(k/60)+(k%60?":"+L(k%60):"")+" hr"},a=Date.parse(String(this.S(this.C.sun)?.attributes.next_setting||"")),r=new Date(this.now).getDay(),d=(r===6||r===0)&&isFinite(a)&&a-this.now<14*36e5&&e.some(b=>!b.done&&s(b)&&a-s(b)*36e5-15*6e4-(b.drive||0)*6e4>this.now),o=d?e.filter(b=>b.done||!s(b)||a-s(b)*36e5-15*6e4-(b.drive||0)*6e4>this.now):e,h=d?"Today's hikes":"Weekend hikes",g=isFinite(a)&&a-this.now<20*36e5?"Sunset "+z(new Date(a)):"",u=b=>b==="mi"?A`<path d="M1 9 C4 3 8 11 11 5 S15 3 15 3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path>`:b==="up"?A`<path d="M1 13 L6 6 L9 9 L15 2 M10 2 H15 V7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path>`:b==="time"?A`<circle cx="8" cy="8" r="6.2" fill="none" stroke="currentColor" stroke-width="1.6"></circle><path d="M8 4.6 V8 L10.4 9.6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path>`:A`<path d="M2 10 L3.5 5.5 C3.8 4.6 4.5 4 5.5 4 H10.5 C11.5 4 12.2 4.6 12.5 5.5 L14 10 V13 H2 Z M4.5 13 V14.5 M11.5 13 V14.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"></path>`,f=(b,k)=>p`<span class="hs"><svg viewBox="0 0 16 16" aria-hidden="true">${u(b)}</svg>${k}</span>`;return p`<div class=${"tile htile"+(i?" big":"")}>${Ji()}<span class="hsun" aria-hidden="true"></span>
<div class="hhead"><div style="min-width: 0"><span class="eb">${u("hikes")}${h}</span></div>${e[0]&&e[0].forecast&&!i?p`<span class="hfc">${e[0].forecast}</span>`:m}</div>
${i?p`<div class="hhero"><div class="hh1">${o.length>1?d?"Two hikes for today":"Two hikes this weekend":d?"A hike for today":"A hike this weekend"}</div>
<div class="hh2">${[e[0]&&e[0].forecast,g].filter(Boolean).map((b,k)=>p`${k?p`<i aria-hidden="true">·</i>`:m}<span>${b}</span>`)}</div></div>`:m}
${i?((b,k)=>b.length?p`<div class="hmapw" data-mapbox="tile">${k?oi(b,k[0],k[1],{pad:30,bleed:0,homeEdge:this.homeEdge(o),flat:!0}):m}</div>`:m)(this.mapTrails(o),this._mapBox.tile):m}
<div class="hrows">${o.map(b=>{let k=this.hikeGrade(b);return p`<div class=${"hrow "+(b.kind==="moderate"?"mod":"easy")+(b.done?" done":"")}><button type="button" class="hopen" @click=${()=>this.openHike(b)} aria-label=${b.name+", open in AllTrails"}>
${i?m:this.hikeHill(b)}
<span class="hmain"><span class="hkind">${i?p`<i class=${"hpin "+(b.kind==="moderate"?"mod":"easy")}>${o.indexOf(b)+1}</i>`:m}${b.done?p`Hiked${b.stars?p` · <em class="hst5">${"\u2605".repeat(b.stars)}<i>${"\u2605".repeat(5-b.stars)}</i></em>`:m}`:p`${b.kind==="moderate"?"Moderate":"Easier"}${k.word?p` · <em>${k.word}</em>`:m}`}</span>
<b>${(y=>this.hy?y.replace(/\s+and\s+/g," & ").replace(/\s+Loop$/i,""):y)(b.name.replace(/\s+Trail$/i,""))}</b>
<span class="hst">${b.miles?f("mi",b.miles+" mi"):m}${b.gain&&(i||!b.drive)?f("up",b.gain.toLocaleString()+" ft"):m}${i&&s(b)?f("time","\u2248 "+n(s(b))):m}${b.drive&&!i?f("car",b.drive+" min"):m}</span>
${i&&!b.done&&(b.drive||d&&isFinite(a)&&s(b))?(y=>p`<span class="hlog">${b.drive?p`<span class="hchip">${f("car",b.drive+" min drive"+(b.driveMi?" \xB7 "+Math.round(b.driveMi)+" mi":""))}</span>`:m}${d&&isFinite(a)&&s(b)&&a-this.now<14*36e5?p`<span class=${"hchip go"+(y<this.now?" late":"")}>${y<this.now?"Too late to finish before dark":y-this.now<15*6e4?"Leave now to finish by dark":"Leave by "+z(new Date(Math.floor(y/9e5)*9e5))}</span>`:m}</span>`)(a-s(b)*36e5-15*6e4-(b.drive||0)*6e4):m}
${i&&b.why&&!b.done?p`<span class="hwhy">${b.why}</span>`:m}</span></button>
<button type="button" class="hdid" aria-label=${b.done?"Change stars for "+b.name:"We did "+b.name} @click=${()=>{this.rateHike=b.uid,this.requestUpdate()}}>${b.done?p`<span class="hbig">${b.stars||"\u2713"}</span><span>${b.stars?"stars":"done"}</span>`:p`<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5 L6.5 12 L13 4.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg><span>Did it</span>`}</button></div>`})}</div>${this.hikeRater(e)}</div>`}hikeRater(t){let e=t.find(d=>d.uid===this.rateHike);if(!e)return p``;let i=()=>{this.rateHike=null,this.requestUpdate()},s=new Date(this.now),n=s.getFullYear()+"-"+L(s.getMonth()+1)+"-"+L(s.getDate()),a=d=>{let o=Object.assign({},e.raw,{rating:d,hiked:String(e.raw.hiked||n)});this.log("hikes","tap");let h=e.name.replace(/\s+Trail$/i,"");this.cmds.run("hike:"+e.uid,{doing:"Saving",fail:"Couldn't save that",ok:d?"Hiked \xB7 "+d+(d===1?" star":" stars"):"Marked as hiked",needs:[this.C.hikes.list],timeout:15e3,retry:!0,call:()=>this.H.callService("todo","update_item",{item:e.uid,status:"completed",description:JSON.stringify(o)},{entity_id:this.C.hikes.list}),confirm:()=>this.hikeItems.some(g=>g.uid===e.uid&&g.status==="completed"),now:()=>h+" is still on the list as not done"}),i()},r=()=>{let d=Object.assign({},e.raw);delete d.rating,delete d.hiked,this.cmds.run("hike:"+e.uid,{doing:"Saving",fail:"Couldn't save that",ok:"Back on the list",needs:[this.C.hikes.list],timeout:15e3,retry:!0,call:()=>this.H.callService("todo","update_item",{item:e.uid,status:"needs_action",description:JSON.stringify(d)},{entity_id:this.C.hikes.list}),confirm:()=>this.hikeItems.some(o=>o.uid===e.uid&&o.status==="needs_action")}),i()};return p`<div class="hrate" @click=${d=>{d.target===d.currentTarget&&i()}}>
<div class="hrq">How was ${e.name.replace(/\s+Trail$/i,"")}?</div>
<div class="hstars">${[1,2,3,4,5].map(d=>p`<button type="button" class=${d<=e.stars?"on":""} aria-label=${d+" stars"} @click=${()=>a(d)}>★</button>`)}</div>
<div class="hrbtns">${e.done?p`<button type="button" @click=${r}>We didn't go</button>`:p`<button type="button" @click=${()=>a(0)}>No stars</button>`}<button type="button" @click=${i}>Cancel</button></div>
</div>`}hikeLeave(t){let e=Date.parse(String(this.S(this.C.sun)?.attributes.next_setting||"")),i=(t.miles?t.miles/2.5:0)+(t.gain?t.gain/1e3*.5:0),s=new Date(this.now).getDay();if(t.done||!i||!isFinite(e)||e-this.now>14*36e5||s!==6&&s!==0)return"";let n=e-30*6e4-i*36e5-(t.drive||0)*6e4;return n<this.now?"Too late to finish before dark today":"Leave by "+z(new Date(n))+" today"}hikeStory(){let t=this.hikes(),e=t[0]&&t[0].forecast;return p`<div class="story hikestory">${Ji(!0)}
<div class="kicker" style="color: #8A4320">This weekend · AllTrails${e?" \xB7 "+e:""}</div>
<div class="h1" style="font-size: 54px; color: #2B1A12">${t.length>1?"Two ways to get outside":"One way to get outside"}</div>
<div class=${"hbody"+(this.mapTrails(t).length?"":" nomap")}><div class="hcards">${t.map(i=>p`<button type="button" class="hcard" @click=${s=>{s.stopPropagation(),this.openHike(i)}}>
<span class="hkind"><i class=${"hpin "+(i.kind==="moderate"?"mod":"easy")}>${t.indexOf(i)+1}</i>${i.kind==="moderate"?"Moderate":"Easier"}</span><div class="hname">${i.name}</div><div class="hst">${this.hikeStats(i)}</div>${i.why?p`<div class="hwhy">${i.why}</div>`:m}${(s=>s?p`<span class="hlb">${s}</span>`:m)(this.hikeLeave(i))}<span class="hgo">Open in AllTrails ›</span></button>`)}</div>${(i=>i.length?p`<div class="hsmaps"><div class="hsmap" data-mapbox="story">${this._mapBox.story?oi(i,this._mapBox.story[0],this._mapBox.story[1],{home:this.homeLL(),pad:34,bleed:0,flat:!0}):m}<span class="hsml">The trails and home</span></div></div>`:m)(this.mapTrails(t))}</div></div>`}energyStory(){let t=this.energy();return t?p`<div class="story" style="padding: 40px 56px 0">${this.energyBig(t,!1)}</div>`:p``}plantStory(){let t=this.groups(),e=t.filter(d=>d.dry),i=t.filter(d=>d.live),s=e[0]||i.slice().sort((d,o)=>d.m-d.thr-(o.m-o.thr))[0],n=s?this.plantPics().all.filter(d=>d.group===s.room).map(d=>d.name):[],a=t.reduce((d,o)=>d+(o.plants||0),0),r=d=>{let o=d.m-d.thr,h=d.live?Math.max(2,Math.min(100,d.m/60*100)):0,g=Math.max(0,Math.min(100,d.thr/60*100)),u=d.live?d.dry?"Check soil; water if dry":d.snoozed?"Watered today":o<=3?"Near its watering line":o+" points to spare":"Sensor offline";return p`<div class=${"pcard"+(d.dry?" dry":o<=3&&d.live?" soon":"")}>
${Ii(d,76)}
<div class="pcmain"><div class="pchead"><b>${d.room}</b><span class="pcpct">${d.live?d.m+"%":"\u2014"}</span></div>
<div class="pcsub">${d.ind}${d.plants?" \xB7 "+d.plants+" plants":""}</div>
<div class="mbar"><i style=${"width: "+h+"%"}></i><em style=${"left: "+g+"%"}></em></div>
<div class="pcstat">${u}</div></div></div>`};return p`<div class="story plantstory">
<div class="pfocus">
${s?p`${Ii(s,300)}<div class="bigpct">${s.m}%<small> soil moisture</small></div>
<div><div class="kicker" style=${"color: "+(s.dry?"#C2671F":"var(--green)")}>${s.dry?"Thirstiest right now":"Next to need water"}</div>
<div class="h1" style="font-size: 48px">${s.room}</div>
<div class="pfsub">${s.dry?s.plants+" plants. Start with the "+s.ind+".":s.m-s.thr+(s.m-s.thr===1?" point":" points")+" above its thirst line. The "+s.ind+" tells you first."}</div></div>`:m}
</div>
<div class="pright">
<div class="h1" style="font-size: 50px">${e.length?e.map(d=>d.room).join(" and ")+(e.length===1?" needs":" need")+" water.":t.some(d=>d.state==="offline")?t.every(d=>d.state==="offline")?"The plant sensors aren't reporting.":"Nothing due where the sensors can see.":"No watering due today."}</div>
<div class="pgrid">${t.map(r)}
<div class="pcard pkey"><div class="pcmain"><b>${a?a+" plants in "+t.length+" groups":t.length+" groups"}</b>
<div class="pcsub">Each bar fills as the soil gets wetter. The tick is that group's thirst line: at or below it, water.</div>
${s&&s.dry&&n.length?p`<div class="namechips" style="margin-top: 8px">${n.slice(0,8).map(d=>p`<span>${d}</span>`)}</div>`:m}</div></div>
</div></div></div>`}nowPlayingStory(){let t=this.S(U),e=this.C.screen_media;if(!t||!e)return p`<div class="story"></div>`;let i=t.attributes,s=t.state==="playing",n=s||t.state==="paused",a=n?null:this.lastPlayed,r=n?String(i.media_title||"").replace(/\s*\[explicit\]/i,""):a?a.title:"",d=n?String(i.media_artist||""):a?a.artist:"",o=n?String(i.media_album_name||"").replace(/\s*\[explicit\]/i,""):a&&a.album||"",h=r?this.artFor(r,d,o):"",g=Number(i.media_duration),u=Number(i.media_position),f=Date.parse(String(i.media_position_updated_at||"")),b=isFinite(u)?Math.min(isFinite(g)&&g>0?g:1/0,u+(s&&isFinite(f)?(this.now-f)/1e3:0)):NaN,k=isFinite(g)&&g>0&&isFinite(b)?Math.min(1,b/g):0,y=C=>Math.floor(C/60)+":"+L(Math.floor(C%60)),x=(C,_)=>{C.stopPropagation(),this.touched=Date.now(),this.mediaCmd(_,U)},w=280;for(let C of r+d)w=(w*31+C.charCodeAt(0))%360;let v=(C,_)=>p`<svg width=${_} height=${_} viewBox="0 0 14 14" aria-hidden="true">${A`<path d=${C} fill="currentColor"></path>`}</svg>`;return p`<div class="story npstory">
<div class="npart">${h?p`<img src=${h} alt="" referrerpolicy="no-referrer">`:p`<span class="npblank" style=${"background: hsl("+w+" 32% 24%)"}><svg viewBox="0 0 100 100" aria-hidden="true">${A`<circle cx="50" cy="50" r="40" fill="#120F18"></circle><circle cx="50" cy="50" r="14" fill=${"hsl("+w+" 55% 52%)"}></circle><circle cx="50" cy="50" r="2.5" fill="#120F18"></circle>`}</svg></span>`}</div>
<div class="npinfo">
<div class="kicker" style="color: #C9B8E6">${s?"Now playing":n?"Paused":"Last played"} · Amazon Music</div>
<div class="h1 nptitle">${r||"Something good"}</div>
${d?p`<div class="npartist">${d}</div>`:m}${o&&o!==r?p`<div class="npalbum">${o}</div>`:m}
${n?p`<div class="npprog"><div class="npbar"><i style=${"width: "+k*100+"%"}></i></div>${isFinite(b)&&isFinite(g)&&g>0?p`<div class="nptimes"><span>${y(b)}</span><span>−${y(Math.max(0,g-b))}</span></div>`:m}</div>`:m}
${n?p`<div class="npctl"><button type="button" class="npb" aria-label="Previous" @click=${C=>x(C,"media_previous_track")}>${v("M12 1 L4 7 L12 13 Z M1.5 1 h2 v12 h-2 Z",26)}</button>
<button type="button" class="npb big" aria-label=${s?"Pause":"Play"} aria-busy=${this.cmds.busy("music")?"true":"false"} @click=${C=>x(C,s?"media_pause":"media_play")}>${v(s?"M2 1 h3.5 v12 h-3.5 Z M8.5 1 h3.5 v12 h-3.5 Z":"M3 1 L12 7 L3 13 Z",34)}</button>
<button type="button" class="npb" aria-label="Next" @click=${C=>x(C,"media_next_track")}>${v("M2 1 L10 7 L2 13 Z M10.5 1 h2 v12 h-2 Z",26)}</button></div>`:p`<div class="npctl"><button type="button" class="npb big" aria-label="Play" @click=${C=>{C.stopPropagation(),this.touched=Date.now(),this.screenPlay()}}>${v("M3 1 L12 7 L3 13 Z",34)}</button></div>`}
${this.cmdNote("music","dark mus")}
</div></div>`}videoTile(){let t=this.C.screen_media,e=this.S(qt),i=!!e&&e.state==="playing",s=i||!!e&&e.state==="paused",n=s?String(e.attributes.media_title||""):"",a=r=>p`<svg width="16" height="16" viewBox="0 0 14 14" aria-hidden="true">${A`<path d=${r} fill="currentColor"></path>`}</svg>`;return p`<div class=${"tile rvid"+(s?" on":"")}>
<button type="button" class="rvmain" @click=${()=>this.open("music",()=>this.openApp(t.video))} aria-label=${s&&n||"Prime Video"}>
<span class="rvic" aria-hidden="true"><svg viewBox="0 0 24 24">${A`<path d="M8 5.5 L19 12 L8 18.5 Z" fill="currentColor"></path>`}</svg></span>
<span class="rvtx"><span class="eb">${i?"Watching":s?"Paused":"Watch"}</span><b>${n||"Prime Video"}</b></span></button>
${s?p`<button type="button" class="rmb" aria-label=${i?"Pause":"Play"} @click=${()=>this.mediaCmd(i?"media_pause":"media_play",qt)}>${a(i?"M2 1 h3.5 v12 h-3.5 Z M8.5 1 h3.5 v12 h-3.5 Z":"M3 1 L12 7 L3 13 Z")}</button>`:m}
${this.cmdNote("video","dark")}
</div>`}dotMusic(){let t=this.S(U),e=a=>!!t&&t.state==="playing"&&Date.parse(t.last_changed)>a,i=this.S(W.DOT);if(i&&i.attributes.media_title&&(i.state==="playing"||["paused","idle"].includes(i.state)&&this.now-Date.parse(i.last_changed)<3*36e5)&&!(i.state==="idle"&&t&&["playing","paused"].includes(t.state))&&!e(Date.parse(i.last_changed))){let a=i.attributes,r=this.S(W.DOT_AMP),d=String(a.entity_picture||r&&r.attributes.media_title===a.media_title&&r.attributes.entity_picture||"");return{title:String(a.media_title).replace(/\s*\[explicit\]/i,""),artist:String(a.media_artist||""),art:d,state:i.state,live:!0}}if(this.S("input_text.pik_screen_app")?.state!=="dot")return null;let s={};try{s=JSON.parse(this.S("input_text.pik_dot_music")?.state||"{}")}catch{return null}return!s.what||!s.at||this.now-s.at*1e3>3*36e5||e(s.at*1e3)||i&&Date.parse(i.last_changed)>s.at*1e3+2e3||this.now-s.at*1e3>90*1e3?null:{title:s.what.replace(/\s+on amazon music$/i,"").replace(/^\w/,a=>a.toUpperCase()),artist:"Amazon Music",art:"",state:s.state||"playing",live:!1}}dotMusicTile(){let t=this.dotMusic(),e=t.state==="playing",i=t.state==="idle",s=280;for(let b of t.title+t.artist)s=(s*31+b.charCodeAt(0))%360;let n=(b,k=16)=>p`<svg width=${k} height=${k} viewBox="0 0 14 14" aria-hidden="true">${A`<path d=${b} fill="currentColor"></path>`}</svg>`,a=b=>this.act("music",b==="pause"?"Pausing the Dot":b==="play"?"Playing on the Dot":"Skipping on the Dot","Sent to the Echo Dot","script","screen_media_control",{command:b,app:"music"},void 0,{timeout:2e4}),d=(t.live?this.S(W.DOT):void 0)?.attributes||{},o=Number(d.media_duration),h=Number(d.media_position),g=Date.parse(String(d.media_position_updated_at||"")),u=isFinite(h)?h+(e&&isFinite(g)?(this.now-g)/1e3:0):NaN,f=isFinite(o)&&o>0&&isFinite(u)?Math.min(1,u/o):0;return p`<div class=${"tile rmus dot "+(e?"playing":i?"idle":"paused")}>
<div class="rmmeta"><span class="rmtop"><span class="rmart" style=${"background: hsl("+s+" 30% 26%)"}>${t.art?p`<img src=${t.art} alt="" referrerpolicy="no-referrer">`:p`<svg viewBox="0 0 100 100" aria-hidden="true">${A`<circle cx="50" cy="50" r="30" fill="#120F18"></circle><circle cx="50" cy="50" r="30" fill="none" stroke=${"hsl("+s+" 55% 60%)"} stroke-width="3"></circle><circle cx="50" cy="50" r="5" fill=${"hsl("+s+" 55% 60%)"}></circle>`}</svg>`}</span>
<span class="rmside"><span class="rmeb"><span class="eb">${e?"Echo Dot":i?"Last played \xB7 Echo Dot":"Paused \xB7 Echo Dot"}</span>${e?p`<span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>`:m}</span><span class="rmby">${t.artist}</span></span></span>
<b class="rmtitle">${t.title}</b></div>
${f&&!i?p`<div class="rmbar"><i style=${"width: "+f*100+"%"}></i></div>`:m}
${i?p`<button type="button" class="rmplay" @click=${()=>this.act("music","Asking the Dot","Playing on the Echo Dot","script","screen_play_music",{what:t.title+(t.artist?" by "+t.artist:"")},void 0,{timeout:3e4})}>${n("M3 1 L12 7 L3 13 Z",13)}Play</button>`:p`<div class="rmctl"><button type="button" class="rmb" aria-label="Previous" @click=${()=>a("previous")}>${n("M12 1 L4 7 L12 13 Z M1.5 1 h2 v12 h-2 Z",14)}</button>
<button type="button" class="rmb big" aria-label=${e?"Pause":"Play"} aria-busy=${this.cmds.busy("music")?"true":"false"} @click=${()=>a(e?"pause":"play")}>${n(e?"M2 1 h3.5 v12 h-3.5 Z M8.5 1 h3.5 v12 h-3.5 Z":"M3 1 L12 7 L3 13 Z")}</button>
<button type="button" class="rmb" aria-label="Next" @click=${()=>a("next")}>${n("M2 1 L10 7 L2 13 Z M10.5 1 h2 v12 h-2 Z",14)}</button></div>`}
${this.cmdNote("music","dark mus")}
</div>`}railMusic(){let t=this.S(U),e=this.C.screen_media,i=t.attributes,s=t.state==="playing",n=s||t.state==="paused",a=x=>String(x||"").replace(/\s*\[explicit\]/i,"");if(n&&i.media_title){let x=a(i.media_title);(!this.lastPlayed||this.lastPlayed.title!==x)&&(this.lastPlayed={title:x,artist:String(i.media_artist||""),album:a(i.media_album_name)})}!n&&Date.now()-this._lastAt>6e5&&(this._lastAt=Date.now(),this.loadLast(U));let r=n?{title:a(i.media_title),artist:String(i.media_artist||""),album:a(i.media_album_name)}:this.lastPlayed,d=r&&r.title?this.artFor(r.title,r.artist,r.album||""):"",o=280;for(let x of r?r.title+r.artist:"")o=(o*31+x.charCodeAt(0))%360;let h=Number(i.media_duration),g=Number(i.media_position),u=Date.parse(String(i.media_position_updated_at||"")),f=isFinite(g)?g+(s&&isFinite(u)?(this.now-u)/1e3:0):NaN,b=n&&isFinite(h)&&h>0&&isFinite(f)?Math.min(1,f/h):0,k=(x,w=16)=>p`<svg width=${w} height=${w} viewBox="0 0 14 14" aria-hidden="true">${A`<path d=${x} fill="currentColor"></path>`}</svg>`,y=x=>this.mediaCmd(x,U);return p`<div class=${"tile rmus"+(s?" playing":n?" paused":" idle")}>
<button type="button" class="rmmeta" @click=${()=>this.open("music",()=>r?this.openStory("nowplaying"):this.openApp(e.music))} aria-label=${r?r.title+(r.artist?" by "+r.artist:""):"Amazon Music"}>
<span class="rmtop"><span class="rmart" style=${"background: hsl("+o+" 30% 26%)"}>${d?p`<img src=${d} alt="" referrerpolicy="no-referrer">`:p`<svg viewBox="0 0 100 100" aria-hidden="true">${A`<circle cx="50" cy="50" r="38" fill="#120F18"></circle><circle cx="50" cy="50" r="13" fill=${"hsl("+o+" 55% 55%)"}></circle><circle cx="50" cy="50" r="2.5" fill="#120F18"></circle>`}</svg>`}</span>
<span class="rmside"><span class="rmeb"><span class="eb">${s?"Playing":n?"Paused":r?"Last played":"Music"}</span>${s?p`<span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>`:m}</span><span class="rmby">${r?r.artist:"Amazon Music"}</span></span></span>
<b class="rmtitle">${r?r.title:"Nothing on"}</b></button>
${n?p`<div class="rmbar"><i style=${"width: "+b*100+"%"}></i></div>
<div class="rmctl"><button type="button" class="rmb" aria-label="Previous" @click=${()=>y("media_previous_track")}>${k("M12 1 L4 7 L12 13 Z M1.5 1 h2 v12 h-2 Z",14)}</button>
<button type="button" class="rmb big" aria-label=${s?"Pause":"Play"} aria-busy=${this.cmds.busy("music")?"true":"false"} @click=${()=>y(s?"media_pause":"media_play")}>${k(s?"M2 1 h3.5 v12 h-3.5 Z M8.5 1 h3.5 v12 h-3.5 Z":"M3 1 L12 7 L3 13 Z")}</button>
<button type="button" class="rmb" aria-label="Next" @click=${()=>y("media_next_track")}>${k("M2 1 L10 7 L2 13 Z M10.5 1 h2 v12 h-2 Z",14)}</button></div>`:r?p`<button type="button" class="rmplay" @click=${()=>this.screenPlay()}>${k("M3 1 L12 7 L3 13 Z",13)}Play</button>`:m}
${this.cmdNote("music","dark mus")}
</div>`}cellarStory(){let t=this.wines(),e=t.reduce((o,h)=>o+h.count,0),i=t.reduce((o,h)=>o+h.value*h.count,0),s=this.featured(t),n=this.drinkFirst(),a=new Date(this.now).getFullYear(),r=s?this.bottles().find(o=>o.name===s.name):void 0,d=!r||!r.by?"":r.by<a?"Past its best, so drink it soon":r.from&&r.from>a?"Hold until "+r.from:r.by===a?"At its best this year":"Ready now \xB7 best by "+r.by;return p`<div class="story dark-s winestory">
<div class="wfeat">${s?p`<div class="wbig">${Ri(s,360,()=>this.openWine(s.name),s.name===n)}</div>
<div class="kicker" style="color: #E2A6A0">${s.name===n?"Open this one soon":"From your cellar"}</div>
<div class="h1" style="font-size: 40px">${s.name}</div>
<div class="wmeta">${[s.producer,s.region,s.grape].filter(Boolean).join(" \xB7 ")}${s.value?p`<br><b>$${Math.round(s.value)}</b> a bottle`:m}${s.count>1?" \xB7 "+s.count+" on hand":""}</div>${d?p`<div class="wwin">${d}</div>`:m}`:m}</div>
<div class="wright">
<div class="kicker" style="color: #E2A6A0">The cellar · ${e} bottles${i?" \xB7 about $"+Math.round(i).toLocaleString():""}</div>
<div class="rack">${t.slice(0,12).map(o=>Ri(o,250,()=>this.openWine(o.name),o.name===n))}</div>
<div class="wtap">Tap a bottle for its details</div>
${n&&s&&n!==s.name?p`<div class="wglow"><i></i>Drink first: ${n}</div>`:m}
</div></div>`}pikStory(t){let e=this.person(t.who);return p`<div class="story" style="justify-content: center">
<div style="display: flex; align-items: center; gap: 18px"><div class="av" style=${"width: 64px; height: 64px; font-size: 24px; background: "+(e?e.color:"#7A6C5E")}>${e?e.name[0]:"P"}</div>
<div class="kicker" style="color: var(--clay)">From ${e?e.name+"'s":"your"} Pik · ${Xa(t.at)}</div></div>
<div class="h1" style="font-size: 64px">${t.title}</div>
${t.detail?p`<div style="font-size: 22px; color: var(--mute2); max-width: 900px; line-height: 1.4">${t.detail}</div>`:m}
</div>`}nightStory(){let t=new Date(this.now),e=(this.C.lights||[]).reduce((a,r)=>a+r.entities.filter(d=>this.S(d)?.state==="on").length,0),i=this.energy(),s=new Date(this.now+864e5);s.setHours(0,0,0,0);let n=this.calEvents.find(a=>P(a)>=s.getTime()&&P(a)<s.getTime()+864e5);return p`<div class="story" style="color: #DCD8EC; justify-content: space-between; padding-bottom: 40px">
<div style="display: flex; justify-content: space-between; align-items: flex-start"><div><div class="serif" style="font-size: 150px; line-height: .85">${se(t)}</div>
<div style="font-size: 17px; color: #9FA6C8; margin-top: 16px">${t.toLocaleDateString([],{weekday:"long"})} · ${this.outTemp()} ${this.wxWord().toLowerCase()}${this.hi!==null?" \xB7 Tomorrow up to "+this.hi+"\xB0":""}</div></div>
<div class="pik p-rest mini" style="opacity: .55; width: 130px; height: 130px">${at("Pik")}</div></div>
<div style="display: flex; flex-direction: column; gap: 6px; font-size: 18px; color: #C9CCE0">
<div class="eb" style="color: #8C93B8; margin-bottom: 6px">Tucked in</div>
<div>${e?"\u2022 "+e+(e===1?" light":" lights")+" still on":"\u2713 Lights off"}</div>
${i?p`<div>✓ Powerwall ${i.pct}%${i.hours?", about "+i.hours+" hours at this rate":""}</div>`:m}
${this.low!==null&&this.low<=32?p`<div>• Freeze tonight, ${this.low}°</div>`:m}
${n?p`<div style="color: #F0B25E">• Tomorrow ${/T/.test(n.start)?z(new Date(P(n))):""} · ${n.summary}</div>`:m}
</div></div>`}outTemp(){let t=this.S(this.C.weather),e=t&&t.state!=="unavailable"?t.attributes.temperature:void 0;return typeof e=="number"?Math.round(e)+"\xB0":"\u2014"}wxWord(){let t=this.S(this.C.weather);return t?["unavailable","unknown"].includes(t.state)?"No weather reading":this.S(this.C.sun)?.state==="below_horizon"&&/^(sunny|clear-night)$/.test(t.state)?"Clear":jt(t.state):""}tiles(){let t=this.H?mt(this.H,this.C.timers||12):[],e=this.energy(),i=this.groups().filter(C=>C.dry),s=this.C.echo&&this.S(this.C.echo.media_player),n=!!s&&s.state==="playing",a=!!this.C.smoke&&this.S(this.C.smoke.active)?.state==="on",d=[{id:"timers",topic:"timers",score:t.length?100:-99,fr:"1.2fr",body:()=>this.timersTile(t)},{id:"smoker",topic:"smoker",score:a?this.rank("smoker",60):-99,fr:"1.2fr",body:()=>this.smokeTile()},{id:"energy",topic:"energy",score:e?this.rank("energy",2+(e.out?6:0)):-99,fr:"1.6fr",body:()=>this.energyTile(e)},{id:"plants",topic:"plants",score:this.groups().length?this.rank("plants",1.5+(i.length?3:0)):-99,fr:"1.4fr",body:()=>this.plantsTile()},{id:"inside",topic:"inside",score:this.S(this.C.thermostat)?this.rank("inside",1.2):-99,fr:"1.1fr",body:()=>this.insideTile()},{id:"music",topic:"music",score:s?this.rank("music",1+(n?2.5:0)):-99,fr:"1.1fr",body:()=>this.musicTile()},{id:"lights",topic:"inside",score:(this.C.lights||[]).length?this.rank("inside",1):-99,fr:"1fr",body:()=>this.lightsTile()},{id:"cellar",topic:"cellar",score:this.cellarItems.length?this.rank("cellar",1+(this.dayPart==="evening"?1:0)):-99,fr:"1.4fr",body:()=>this.cellarTile()},{id:"hikes",topic:"hikes",score:this.hikes().length?this.rank("hikes",.9+this.hikeBoost()):-99,fr:"1.4fr",body:()=>this.hikesTile()},{id:"trip",topic:"trip",score:this.tripScore(),fr:"1.6fr",body:()=>this.tripTile()},{id:"deliveries",topic:"deliveries",score:this.deliveries().length?this.rank("deliveries",40):-99,fr:"1.4fr",body:()=>this.deliveriesTile()},{id:"outside",topic:"weather",score:this.outsideScore(),fr:"1.2fr",body:()=>this.outsideTile()},{id:"weather",topic:"weather",score:this.S(this.C.weather)&&!this.outside().length?this.rank("weather",.8):-99,fr:"1fr",body:()=>this.weatherTile()},{id:"dinners",topic:"dinners",score:this.dinnersScore(),fr:"1.4fr",body:()=>this.dinnersTile()}].filter(C=>C.score>-50).sort((C,_)=>_.score-C.score),o=["weather","lights","music"],h=["hikes","trip","smoker","timers","deliveries"],g=d.find(C=>C.id==="inside"),u=o.map(C=>d.find(_=>_.id===C)).filter(C=>!!C),f=d.filter(C=>C.id!=="inside"&&!o.includes(C.id));f=f.slice(0,f.length>=6&&!h.includes(f[0].id)?6:5);let b=f.findIndex(C=>C.id==="energy");b>=0&&b<f.length-1&&f.push(f.splice(b,1)[0]);let k=f.findIndex(C=>h.includes(C.id));f.length<=5&&k>0&&f.unshift(f.splice(k,1)[0]);let y={1:["1 / 1 / 7 / 5"],2:["1 / 1 / 7 / 3","1 / 3 / 7 / 5"],3:["1 / 1 / 7 / 3","1 / 3 / 4 / 5","4 / 3 / 7 / 5"],4:["1 / 1 / 5 / 3","1 / 3 / 3 / 5","3 / 3 / 5 / 5","5 / 1 / 7 / 5"],5:["1 / 1 / 5 / 3","1 / 3 / 3 / 5","3 / 3 / 5 / 5","5 / 1 / 7 / 3","5 / 3 / 7 / 5"],6:["1 / 1 / 3 / 3","1 / 3 / 3 / 5","3 / 1 / 5 / 3","3 / 3 / 5 / 5","5 / 1 / 7 / 3","5 / 3 / 7 / 5"]},x=f.length===4&&h.includes(f[0].id)?["1 / 1 / 7 / 3","1 / 3 / 3 / 5","3 / 3 / 5 / 5","5 / 3 / 7 / 5"]:y[f.length]||[],w=f.map((C,_)=>{let[$,S,E,B]=x[_].split("/").map(I=>Number(I.trim()));return{id:C.id,topic:C.topic,area:x[_],size:E-$>=4&&B-S>=2?"L":"W",cols:[S,B],body:C.body}}),v=[];return g&&v.push({id:"inside",topic:"inside",area:"",size:u.length?"C":"S",cols:[5,6],body:g.body}),u.forEach(C=>v.push({id:C.id,topic:C.topic,area:"",size:"S",cols:[5,6],body:C.body})),{main:w,stack:v}}tslot(t,e){this.tsize=t.size;let i=t.body();return this.tsize="W",p`<div class=${"slot s"+t.size+(e===t.id?" lift":"")} style=${t.area?"grid-area: "+t.area:""}>${t.size==="S"?p`<div class="zw">${i}</div>`:i}${e===t.id?p`<span class="liftbadge">Pik is talking about this</span>`:m}</div>`}aboutTile(t,e){let i=(t||"").toLowerCase();if(!i)return"";let s=a=>a.filter(r=>r&&r.length>3).some(r=>i.includes(r.toLowerCase())),n=[["trip",()=>/\b(flight|airport|gate|boarding|leave by)\b/.test(i)],["smoker",()=>/\b(smoker|probe|brisket|pork butt|ribs? on the smoker)\b/.test(i)],["timers",()=>/\btimers?\b/.test(i)],["deliveries",()=>/\b(delivery|deliveries|doordash|instacart|grubhub|order)\b/.test(i)],["hikes",()=>/\b(hike|hikes|hiking|trail|trailhead)\b/.test(i)||s(this.hikes().map(a=>a.name.replace(/\s+(trail|loop)$/i,"").split(" and ")[0]))],["dinners",()=>/\b(dinner|dinners|thaw|recipe)\b/.test(i)||s(this.dinners().map(a=>a.title))],["outside",()=>/\b(freeze|frost|smoke|air quality|weather alert|cover the|bring in)\b/.test(i)],["weather",()=>/\b(weather|forecast|rain|snow|sunny|cloudy|degrees out|temperature outside)\b/.test(i)],["plants",()=>/\b(plants?|water(ing)?|thirst|soil)\b/.test(i)||s(this.groups().map(a=>a.room))],["energy",()=>/\b(powerwall|solar|battery|the grid|kwh|kilowatt)\b/.test(i)],["week",()=>/\bthis week\b/.test(i)],["cellar",()=>/\b(wine|bottle|bottles|cellar)\b/.test(i)],["music",()=>/\b(song|playing|music|album|playlist)\b/.test(i)],["inside",()=>/\b(thermostat|heat|heating|cooling|degrees inside)\b/.test(i)]];for(let[a,r]of n)if(e.includes(a)&&r())return a;return""}homeLayer(){let t=new Date(this.now),e=this.C.people||[],i=this.today(),s=this.feed().filter(S=>S.cat!=="package"&&!this.isDelivery(S)).slice(0,10),{main:n,stack:a}=this.tiles(),r=!!this.talk||!!(this.a&&this._t3),d=(this.muted?"p-muted":this.talk?"p-"+this.talk:"p-rest")+(!this.muted&&!this.talk&&this.S(U)?.state==="playing"?" p-groove":""),o=this.rules().filter(S=>S.state==="suggested").length,h=this.V,u=r&&this.talk!=="listen"&&this.talk!=="think"&&!!this.a?this.aboutTile(this.a,n.concat(a).map(S=>S.id)):"",f=n.concat(a).find(S=>S.id===u),b=f?f.cols[0]===5?"leftmost":f.cols[1]-f.cols[0]>=4?"mid":f.cols[0]===1?"right":"left":"mid",k=!r&&i.filter(S=>!S.past).length>2,y=this.hy&&!r&&!i.filter(S=>!S.past).length&&!this.nowFeed(s,["outside","weather","hikes","dinners","trip","deliveries"]).length,x=this.hy&&!r&&!k,w=this.hy?this.hybridGrid(u,k):null,v=this.hy&&x&&!y&&!this.narrow&&this._midWeek,C=p`<div class=${"halo"+(k?" sm":y?" big":v?" xl":"")+(r&&this.hy?" live "+(this.talk||"speak"):"")}>${r&&this.hy&&this.talk!=="think"?p`<span class="sring" aria-hidden="true"></span><span class="sring r2" aria-hidden="true"></span>`:m}<button type="button" class=${"pikbtn pik "+d} aria-label="Talk to Pik" @click=${()=>this.tapPik()}>${at("Pik")}</button></div>`,_=m,$=p`<div class="clock"><b>${se(t)}</b><span>${t.toLocaleTimeString([],{hour:"numeric"}).replace(/^\d+\s?/,"")} · ${t.toLocaleDateString([],{weekday:"short",month:"short",day:"numeric"})}</span></div>
<div class="wxl">${this.outTemp()} ${this.wxWord().toLowerCase()}${this.hi!==null?", high of "+this.hi:""}${this.S(this.C.thermostat)?" \xB7 "+Math.round(Number(this.S(this.C.thermostat).attributes.current_temperature||0))+"\xB0 inside":""}</div>`;return p`<div class=${"home"+(r?" talking":"")+(k?" busy":"")+(y?" idle":"")+(x?" roomy":"")+(this.hy?" hy":"")}>
<div class="left">
${k?p`<div class="lhead">${C}<div class="lhtx">${$}</div></div>${_}`:p`${$}${_}${C}`}
${r&&this.hy?this.talkCard():p`<div class="bubble" aria-live=${r?"off":"polite"}>
<div class="who"><span>${this.hy?"A word from Pik":"Pik"}</span></div>
<div class=${"line"+(this.headline().length>110?" s3":this.headline().length>70?" s2":"")}>${this.headline()}</div>
${this.weekNote()}
</div>
${this.nowPanel(i,s,this.hy?this._hyShown:n.concat(a).map(S=>S.id))}
${this.hy&&x&&!this.narrow&&!this._midWeek&&(this.calEvents.length||this.week())?p`<div class="lweek">${this.weekMini()}</div>`:m}`}
<div class="leftfoot">
${h?p`<button type="button" class=${"chip"+(this.muted?" on":"")} aria-pressed=${this.muted?"true":"false"} @click=${()=>this.toggleMic()}>${this.muted?"Mic off":"Mic on"}</button>`:m}
<button type="button" class="chip" @click=${()=>{this.sheet="notes",this.requestUpdate()}}>Pik's notes${o?p` <b style="color: var(--clay)">· ${o} new</b>`:m}</button>
</div>
</div>
${w||p`<div class=${"tgrid"+(a.length?"":" nostack")}>
<div class="tmain">${n.map(S=>this.tslot(S,u))}</div>
${a.length?p`<div class="tstack">${a.map(S=>this.tslot(S,u))}</div>`:m}
</div>`}
${r&&!this.hy?this.stage(d,b):m}
</div>`}nowFeed(t,e){let i=n=>e.includes(n),s=this.now;return t.filter(n=>!(n.fid.startsWith("cal-")||/^on both calendars:/i.test(n.title)||n.fid==="today-plans"||i("outside")&&n.topic==="weather"||i("hikes")&&/\bhikes?\b|\btrail\b/i.test(n.title)||i("dinners")&&/\bdinners?\b|\bthaw\b/i.test(n.title)||i("trip")&&/\b(flight|airport|gate)\b/i.test(n.title)||i("deliveries")&&this.isDelivery(n)||!n.urgent&&!n.expires&&n.at&&s-n.at>48*36e5))}nowCap(t,e){return this.narrow?t>6?5:6:Math.max(1,this._nowFit-e)}nowPanel(t,e,i,s="Up next"){let n=this.C.people||[],a=this.nowFeed(e,i);return p`<div class="panel now">
<div class="phead"><span class="eb">${H("plans")}${s}</span><span class="legend">${n.map(r=>p`<i style=${"background: "+r.color}></i>${r.name}`)}<i style="background: #5E8A5A"></i>Both${t.some(r=>r.who==="?")?p`<i class="unk" aria-hidden="true"></i>Unassigned`:m}</span></div>
<div class="rows">${Rt(t.map((r,d)=>({r,i:d,done:!!r.ck&&this.isChecked(r.ck)})).sort((r,d)=>r.done===d.done?r.i-d.i:r.done?1:-1).slice(0,this.nowCap(t.length,a.length)),r=>r.r.key,({r,done:d})=>p`<div class=${"nrow"+(r.past?" past":"")+(d?" ticked":"")+(this.hy&&!r.past&&!d&&r===t.find(o=>!o.past)?" next":"")}><button type="button" class="nmain" @click=${()=>r.tap&&r.tap()}>
<span class="t">${r.t}${r.tsub?p`<small>${r.tsub}</small>`:m}</span><span class=${"c"+(r.who==="?"?" unk":"")} style=${r.who==="?"?"border-color: "+r.color:"background: "+r.color} role="img" aria-label=${r.who==="?"?"unassigned (the event doesn't say who it's for)":r.who==="both"?"for both":"for "+(this.person(r.who||"")?.name||r.who)}></span><span class="w"><b>${r.what}</b>${r.note?p`<small>${r.note}</small>`:m}</span></button>${r.ck?p`<button type="button" class=${"nck"+(d?" on":"")+(this.cmds.busy("ck:"+r.ck)?" pend":"")} aria-busy=${this.cmds.busy("ck:"+r.ck)?"true":"false"} aria-label=${(d?"Mark not done: ":"Mark done: ")+r.what} @click=${()=>this.toggleCheck(r.ck)}></button>`:m}${r.ck&&this.cmds.get("ck:"+r.ck)&&!this.cmds.busy("ck:"+r.ck)?this.cmdNote("ck:"+r.ck,"row"):m}</div>`)}${Rt(a,r=>r.uid,r=>{let d=this.person(r.who);return p`<div class=${"nrow f"+(r.urgent?" urgent":"")}>
<span class="t">${d?d.name:"House"}</span>${d?p`<span class="av xs" style=${"background: "+d.color}>${d.name[0]}</span>`:p`<span class="av xs house" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M3 11 12 4l9 7v9H3z"></path></svg></span>`}
<button type="button" class="w fb" @click=${r.primary}><b>${r.title}</b><small>${[d?d.name+"'s Pik":r.label,!d&&r.detail?r.detail:""].filter(Boolean).join(" \xB7 ")}</small></button>
<button type="button" class="fx" aria-label=${r.secLabel} @click=${r.secondary}>×</button></div>`})}${t.length>this.nowCap(t.length,a.length)?p`<button type="button" class="nmore" @click=${()=>this.openStory("day")}>+${t.length-this.nowCap(t.length,a.length)} more today · see the whole day</button>`:m}
${!t.length&&!a.length?this.calFailed&&!this.calOkAt?p`<div class="empty">Couldn't reach the calendar. Trying again in a few minutes.</div>`:s==="Later today"?p`<div class="empty">Nothing else today.</div>`:p`<div class="empty">You're all caught up.<small>${this.hy&&this.tripAhead()?"Next: "+this.tripAheadWord()+"'s flight.":"Send Pik a plan and it shows up here."}</small></div>`:m}
${this.calFailed&&this.calOkAt?p`<div class="calstale">Calendar as of ${z(new Date(this.calOkAt))} · couldn't refresh</div>`:m}</div>
</div>`}talkCard(){let t=this.pages(this.a),e=Math.min(this.capIdx,t.length-1),i=this.talk==="listen",s=this.talk==="think",n=i?this.q||"I'm listening\u2026":s?"Let me think\u2026":t[e]||"",a=n.length>150?" s3":n.length>90?" s2":"",r=()=>{clearTimeout(this._t3),this._t3=void 0,this.talk=null,this.requestUpdate()};return p`<div class=${"talkcard"+(i?" listen":s?" think":"")} role="status" aria-live="polite" @click=${r}>
<div class="tkhead"><span class="eb">${i?"Listening":s?"Thinking":"Pik"}</span>${this.talk==="speak"?p`<span class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>`:s?p`<span class="tkdots" aria-hidden="true"><i></i><i></i><i></i></span>`:m}</div>
${this.q&&!i?p`<div class="tkq">“${this.q}”</div>`:m}
<div class=${"tkline"+a+(i&&!this.q?" dim":"")}>${n}</div>
${t.length>1&&!i&&!s?p`<div class="stprog">${t.map((d,o)=>p`<i class=${o<=e?"on":""}></i>`)}</div>`:m}
</div>`}stage(t,e){let i=this.pages(this.a),s=Math.min(this.capIdx,i.length-1),n=this.talk==="listen"?this.q||"I'm listening\u2026":this.talk==="think"?"Let me think\u2026":i[s]||"",a=n.length>100?" s3":n.length>60?" s2":"";return p`<div class="stscrim" @click=${()=>{clearTimeout(this._t3),this._t3=void 0,this.talk=null,this.requestUpdate()}}></div>
<div class=${"stage "+e} aria-live="polite">
<div class="sthead">
<div class="sthalo"><span class="sring" aria-hidden="true"></span><span class="sring r2" aria-hidden="true"></span><div class=${"pik "+t}>${at("Pik")}</div></div>
<div class="stmeta"><div class="stwho"><span class="eb">Pik</span>${this.talk==="speak"?p`<span class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>`:m}</div>
${this.q&&this.talk!=="listen"?p`<div class="stq">You asked: “${this.q}”</div>`:this.talk==="listen"?p`<div class="stq">Listening…</div>`:m}</div>
</div>
<div class=${"stline"+a+(this.talk==="listen"&&!this.q?" dim":"")}>${n}</div>
${i.length>1&&this.talk!=="listen"&&this.talk!=="think"?p`<div class="stprog">${i.map((d,o)=>p`<i class=${o<=s?"on":""}></i>`)}</div>`:m}
</div>`}energySheet(){let t=this.energy();return p`<div class="scrim" @click=${()=>{this.sheet=""}}></div><div class="sheet darkx esheet">${t?this.energyBig(t,!0):p`<div class="shtop"><h2>Energy</h2><button type="button" class="done" @click=${()=>{this.sheet=""}}>Done</button></div><div class="empty" style="color: #fff">The Powerwall isn't reporting right now.</div>`}</div>`}notesSheet(){let t=this.rules(),e=t.filter(o=>o.state==="on"),i=t.filter(o=>o.state==="suggested"),s=this.S(this.C.learning)?.attributes.scores||{},n=Object.keys(s).filter(o=>o.indexOf("@")<0&&Cn[o]).map(o=>({k:o,v:s[o]})).sort((o,h)=>h.v-o.v),a=Math.max(1,...n.map(o=>Math.abs(o.v))),r=o=>this.act("g:rule","Removing that rule","Okay, that rule's gone","todo","remove_item",{item:o.uid},{entity_id:this.C.rules}),d=o=>{let h=Object.assign({},gt(this.ruleItems.find(g=>g.uid===o.uid)?.description),{state:"on",by:this.whoHere()});this.act("g:rule","Saving that rule","Done. The screen will follow that","todo","update_item",{item:o.uid,description:JSON.stringify(h)},{entity_id:this.C.rules})};return p`<div class="scrim" @click=${()=>{this.sheet=""}}></div><div class="sheet">
<div class="shtop"><h2>Pik's notes</h2><button type="button" class="done" @click=${()=>{this.sheet=""}}>Close</button></div>
<div style="display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: 34px; flex: 1; min-height: 0">
<div style="overflow: auto; min-height: 0">
${i.length?p`<div class="eb" style="color: var(--clay)">Pik suggests</div>${i.map(o=>p`<div class="rule"><div class="rw">${o.words}${o.why?p`<small>${o.why}</small>`:m}</div><button type="button" class="chip on" @click=${()=>d(o)}>Yes</button><button type="button" class="chip" @click=${()=>r(o)}>No thanks</button></div>`)}<div style="height: 18px"></div>`:m}
<div class="eb">Rules you've given me</div>
${e.length?e.map(o=>p`<div class="rule"><div class="rw">${o.words}<small>${[o.by?"From "+o.by[0].toUpperCase()+o.by.slice(1):"",o.until?"until "+new Date(Date.parse(o.until)).toLocaleDateString([],{month:"short",day:"numeric"}):""].filter(Boolean).join(" \xB7 ")}</small></div><button type="button" class="chip" @click=${()=>r(o)}>Remove</button></div>`):p`<div class="empty">None yet. Tell me, like “Hey Luna, show less wine stuff in the morning” or “always show the doorbell at night.”</div>`}
</div>
<div><div class="eb">What I've noticed</div>
<p style="font-size: 15px; color: var(--mute2); line-height: 1.5; margin: 8px 0 14px">What you two tap and open moves up; what you clear or skip moves down. Old habits fade after a couple of weeks. The doorbell, time to go and timers always break through.</p>
${n.length?p`<div class="bars">${n.slice(0,8).map(o=>p`<div class="lbar"><span>${Cn[o.k]}</span><span class="tk"><i style=${"left: 50%; width: "+Math.abs(o.v)/a*50+"%; background: "+(o.v>=0?"#5E8A5A":"#E39B4B")+(o.v<0?"; left: "+(50-Math.abs(o.v)/a*50)+"%":"")}></i></span><span style="color: var(--mute); text-align: right">${o.v>=0?"more":"less"}</span></div>`)}</div>`:p`<div class="empty">Still learning. Give it a week or two of use.</div>`}
<div class="eb" style="margin-top: 22px">This screen</div>
<div style="display: flex; gap: 10px; flex-wrap: wrap; margin-top: 10px"><button type="button" class=${"chip"+(this.lite?" on":"")} aria-pressed=${this.lite?"true":"false"} @click=${()=>this.setLite(!this.lite)}>Simpler effects${this.lite?" \xB7 on":""}</button></div>
<p style="font-size: 15px; color: var(--mute2); line-height: 1.5; margin: 8px 0 12px">${this.devLayout==="new"?"This screen is previewing the new home. The other screens are unchanged.":this.devLayout==="classic"?"This screen is set to the classic home.":this.hy?"This screen shows the new home, like the rest of the house.":"This screen shows the classic home, like the rest of the house."}</p>
<div style="display: flex; gap: 10px; flex-wrap: wrap">${this.hy?p`<button type="button" class="chip" @click=${()=>this.setDevLayout("classic")}>Use the classic home here</button>`:p`<button type="button" class="chip on" @click=${()=>this.setDevLayout("new")}>Preview the new home here</button>`}${this.devLayout?p`<button type="button" class="chip" @click=${()=>this.setDevLayout("")}>Follow the house setting</button>`:m}</div>
</div></div></div>`}banner(t){let e=this.now;if(t.kind==="leave"){let a=this.leaveInfo(),r=Math.max(0,Math.ceil((a.at-e)/6e4));return p`<div class="ban navy"><div class="bk">Time to go</div><div class="bt">${r>0?"Leave at "+z(new Date(a.at))+" \xB7 "+r+" min":"Time to head out"}</div><div class="bs">${a.t}${a.drive?" \xB7 "+a.drive+" drive":""}</div>
<div class="bb"><button type="button" class="pill sun" @click=${()=>{this.svcSay("script",(this.C.leaving_script||"script.pik_leaving").replace("script.","")),this.hide(t.key)}}>We're leaving</button><button type="button" class="pill ghost" @click=${()=>this.dismissMoment(t,5*6e4)}>5 more min</button></div></div>`}if(t.kind==="doorbell"){let a=this.C.ring,r=this.S(a.camera),d=r&&r.attributes.entity_picture?String(r.attributes.entity_picture)+"&t="+Math.floor(e/2e3):"";return p`<div class="ban ring"><div class="bk">${a.name||"Doorbell"} · ${z(new Date(Date.parse(this.S(a.ding).state)))}</div><div class="bt">Someone's at the ${(a.name||"door").toLowerCase()}</div>
${d?p`<img class="bimg" src=${d} alt="Live view" @click=${()=>this.moreInfo(a.camera)}>`:m}
<div class="bb">${a.light?p`<button type="button" class="pill sun" @click=${()=>this.lightsCmd("g:light",[a.light],this.S(a.light)?.state!=="on","the light")}>Light ${this.S(a.light)?.state==="on"?"off":"on"}</button>`:m}<button type="button" class="pill ghost" @click=${()=>this.dismissMoment(t)}>Done</button></div></div>`}if(t.kind==="timer"){let a=mt(this.H,this.C.timers||12).find(r=>t.key==="timer-"+r.id+"-"+r.end);return p`<div class="ban paper"><div class="bk">Timer done</div><div class="bt">${a?a.label:"Timer"}</div>
<div class="bb"><button type="button" class="pill ink" @click=${()=>{a&&this.act("g:timer","Stopping the "+a.label+" timer","Timer stopped","script","kitchen_timer_stop",{slot:a.id}),this.hide(t.key)}}>Got it</button><button type="button" class="pill ghost" @click=${()=>{a&&this.act("g:timer","Adding 5 minutes","5 minutes added to "+a.label,"script","kitchen_timer_add5",{slot:a.id}),this.hide(t.key)}}>+5 min</button></div></div>`}if(t.kind==="storm"){let a=this.C.storm,r=a.watch?this.S(a.watch):void 0;return p`<div class="ban storm"><div class="bk">Weather alert</div><div class="bt">${this.S(a.alert)?.state}</div><div class="bs">Storm Watch is ${r&&r.state==="on"?"on":"off"}${this.energy()?" \xB7 Powerwall "+this.energy().pct+"%":""}</div>
<div class="bb">${r&&r.state!=="on"?p`<button type="button" class="pill sun" @click=${()=>this.cmds.run("g:storm",{doing:"Turning on Storm Watch",ok:"Storm Watch is on",needs:[a.watch],retry:!0,timeout:1e4,call:()=>this.H.callService("switch","turn_on",{},{entity_id:a.watch}),confirm:()=>this.S(a.watch)?.state==="on"})}>Turn on Storm Watch</button>`:m}<button type="button" class="pill ghost" @click=${()=>this.dismissMoment(t)}>Got it</button></div></div>`}let s=(this.cook.due_now||[])[0],n=this.holiday();return p`<div class="ban paper"><div class="bk">${n?n.name:"Cooking"} · due ${s.when.replace(/^\w+ /,"").replace(/ \(moved.*\)/,"")}</div><div class="bt" style="font-size: 22px">${s.task}</div>
<div class="bb"><button type="button" class="pill ink" @click=${()=>{this.act("g:cook","Ticking off "+s.id,"Ticked off","script",(this.C.cooking.done_script||"script.holiday_task_done").replace("script.",""),{task:s.id}),this.hide(t.key),this.cookAt=0}}>Done</button>${n?p`<button type="button" class="pill ghost" @click=${()=>this.navigate(n.path)}>Open the plan</button>`:m}<button type="button" class="pill ghost" @click=${()=>this.dismissMoment(t,10*6e4)}>Later</button></div></div>`}lightsTile(){let t=this.tsize==="S",e=(this.C.lights||[]).map(s=>({name:s.name,on:s.entities.filter(n=>this.S(n)?.state==="on").length}));t&&e.sort((s,n)=>+(n.on>0)-+(s.on>0));let i=s=>{this.log("inside","open"),this.lightsRoom=s,this.sheet="lights",this.requestUpdate()};return p`<div class=${"tile lightsT"+(t?" col":"")}>
<button type="button" class="lhead" @click=${()=>i("")}><span class="eb">${H("lights")}Lights · ${e.reduce((s,n)=>s+n.on,0)} on</span><span class="lall">${t?"All \u203A":"All lights \u203A"}</span></button>
<div class="lgrid">${e.map(s=>p`<button type="button" class=${"lg"+(s.on?" on":"")} @click=${()=>i(s.name)}><b>${s.name}</b>${s.on?p`<span class="lcnt" aria-label=${s.on+(s.on>1?" lights on":" light on")}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.5a4.6 4.6 0 0 0-2.7 8.3c.5.4.8.9.8 1.5v.7h3.8v-.7c0-.6.3-1.1.8-1.5A4.6 4.6 0 0 0 8 1.5z" fill="currentColor"></path><path d="M6.3 13.6h3.4M6.8 15h2.4" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"></path></svg>${s.on}</span>`:m}</button>`)}</div></div>`}lightsSheet(){let t=(this.C.lights||[]).map(a=>({name:a.name,ids:a.entities.filter(r=>this.S(r))})),e=(a,r)=>{let d=a.replace(new RegExp("^"+r.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"\\s*","i"),"").trim();return d?d[0].toUpperCase()+d.slice(1):a},i=a=>{let r=a.attributes.supported_color_modes||[];return a.entity_id.startsWith("light.")&&r.length>0&&!(r.length===1&&r[0]==="onoff")},s=()=>{this.sheet="",this.lightsRoom=""},n=t.some(a=>a.ids.some(r=>this.S(r)?.state==="on"));return window.setTimeout(()=>{if(!this.lightsRoom)return;let a=this.renderRoot.querySelector('[data-room="'+this.lightsRoom+'"]'),r=this.renderRoot.querySelector(".lrooms");a&&r&&!a.dataset.scrolled&&(a.dataset.scrolled="1",r.scrollTop=a.offsetTop-r.offsetTop)},50),p`<div class="scrim" @click=${s}></div><div class="sheet lsheet">
<div class="shtop"><h2>Lights</h2>${n||this.cmds.get("lights:all")?p`<button type="button" class="chip" ?disabled=${this.cmds.busy("lights:all")} @click=${()=>this.lightsCmd("lights:all",t.flatMap(a=>a.ids.filter(r=>this.S(r)?.state==="on")),!1,"every light")}>All off</button>`:m}<button type="button" class="done" @click=${s}>Close</button></div>
${this.cmdNote("lights:all","insheet")}
<div class="lrooms">${t.map(a=>{let r=a.ids.filter(d=>this.S(d)?.state==="on").length;return p`<section class="lroom" data-room=${a.name}>
<div class="lrh"><b>${a.name}</b><span>${r?r+" on":"all off"}</span><button type="button" class="chip" ?disabled=${this.cmds.busy("room:"+a.name)||a.ids.every(d=>this.S(d)?.state==="unavailable")} @click=${()=>this.lightsCmd("room:"+a.name,r?a.ids.filter(d=>this.S(d)?.state==="on"):a.ids,!r,"the "+a.name.toLowerCase()+" lights")}>${r?"Room off":"Room on"}</button></div>
${this.cmdNote("room:"+a.name,"insheet")}
${a.ids.map(d=>{let o=this.S(d),h=o.state==="on",g=h&&typeof o.attributes.brightness=="number"?Math.round(Number(o.attributes.brightness)/255*100):0,u=e(String(o.attributes.friendly_name||d),a.name);return p`<div class=${"lrow"+(h?" on":"")+(o.state==="unavailable"?" na":"")}>
<button type="button" class="ltog" role="switch" aria-checked=${h?"true":"false"} aria-busy=${this.cmds.busy("light:"+d)?"true":"false"} aria-label=${u+(o.state==="unavailable"?", unavailable":"")} ?disabled=${o.state==="unavailable"||this.cmds.busy("light:"+d)} @click=${()=>this.lightsCmd("light:"+d,[d],!h,u)}>
<span class="lbulb"></span><span class="lname">${u}</span><span class="lstate">${o.state==="unavailable"?"offline":h?g?g+"%":"on":"off"}</span><span class="sw"><i></i></span></button>
${i(o)&&h?p`<input class="ldim" type="range" min="1" max="100" .value=${String(g||100)} aria-label=${u+" brightness"} @change=${f=>{let b=Number(f.target.value);this.cmds.run("light:"+d,{doing:"Setting "+u+" to "+b+"%",ok:u+" at "+b+"%",device:u,needs:[d],replace:!0,retry:!0,timeout:12e3,call:()=>this.H.callService("light","turn_on",{brightness_pct:b},{entity_id:d}),confirm:()=>{let k=Number(this.S(d)?.attributes.brightness);return isFinite(k)&&Math.abs(Math.round(k/255*100)-b)<=2}})}}>`:m}
${this.cmdNote("light:"+d,"insheet")}
</div>`})}</section>`})}</div></div>`}phCard(t,e,i){let s=(n,a,r,d,o,h,g=m)=>h?p`<button type="button" class=${"pc "+n} @click=${h}><span class="eb">${H(a)}${r}</span><b class="pcbig">${d}</b><span class="pcsub">${o}</span>${g}</button>`:p`<div class=${"pc "+n}><span class="eb">${H(a)}${r}</span><b class="pcbig">${d}</b><span class="pcsub">${o}</span>${g}</div>`;if(t==="inside"){let n=this.S(this.C.thermostat),a=Number(n.attributes.current_temperature),r=Number(n.attributes.temperature),d=String(n.attributes.hvac_action||""),o=h=>this.setTemp(h);return p`<div class=${"pc pc-in"+(d==="heating"?" heat":d==="cooling"?" cool":"")}><span class="eb">${H("inside")}Inside</span>
<div class="pcrow"><button type="button" class="pcn" aria-label="Cooler" @click=${()=>o(-.5)}>−</button><button type="button" class="pcbig" @click=${()=>this.moreInfo(this.C.thermostat)}>${isFinite(a)?Math.round(a)+"\xB0":"\u2014"}</button><button type="button" class="pcn" aria-label="Warmer" @click=${()=>o(.5)}>+</button></div>
<span class="pcsub">${d==="heating"?"Heating to "+r+"\xB0":d==="cooling"?"Cooling to "+r+"\xB0":isFinite(r)?"Set to "+r+"\xB0":""}</span></div>`}if(t==="outside"){let n=this.outside()[0],a=this.S(this.C.weather)?.state||"";return s("pc-out"+(n?" warn":""),"weather",n?"Outside \xB7 heads up":"Outside",this.outTemp(),(this.S(this.C.sun)?.state==="below_horizon"&&/^(sunny|clear-night)$/.test(a)?"Clear":jt(a))+(this.hi!==null?" \xB7 high "+this.hi+"\xB0":"")+(this.low!==null?" \xB7 low "+this.low+"\xB0":""),()=>this.moreInfo(this.C.weather))}if(t==="lights"){let n=(this.C.lights||[]).map(d=>({name:d.name,on:d.entities.filter(o=>this.S(o)?.state==="on").length})),a=n.reduce((d,o)=>d+o.on,0),r=n.filter(d=>d.on).map(d=>d.name);return s("pc-li"+(a?" on":""),"lights","Lights",a?a+" on":"All off",r.length?r.slice(0,3).join(", ")+(r.length>3?" +"+(r.length-3):""):"Tap for every room",()=>{this.log("inside","open"),this.lightsRoom="",this.sheet="lights",this.requestUpdate()})}if(t==="plants"){let n=this.groups(),a=n.filter(o=>o.dry).length,r=n.filter(o=>o.state==="offline").length,d=this.plantsLine();return s("pc-pl"+(a?" warn":""),"plants","Plants",a?a+" dry":r===n.length?"Offline":"All good",d.text.replace(/^Plants · /,"").replace(/^./,o=>o.toUpperCase()),()=>this.openStory("plants"))}return t==="energy"&&e?s("pc-en","solar","Energy",p`${e.house.toFixed(1)}<small> kW in use</small>`,e.main.replace(/\.$/,""),()=>{this.log("energy","open"),this.sheet="energy",this.requestUpdate()},p`<span class="pcbat"><i style=${"--p:"+Math.round(e.pct)+"%"}></i>${Math.round(e.pct)}%</span>`):p`<div class="pc pc-wide">${this.houseTile(t,e,i)}</div>`}tripAhead(){let t=this.calEvents.find(e=>/\bflight\b/i.test(e.summary)&&/T/.test(e.start)&&P(e)>this.now&&P(e)-this.now<6048e5);return t?{e:t,dep:P(t)}:null}tripAheadWord(){let t=this.tripAhead();if(!t)return"";let e=Math.round((new Date(t.dep).setHours(0,0,0,0)-new Date(this.now).setHours(0,0,0,0))/864e5);return e===0?"Today":e===1?"Tomorrow":new Date(t.dep).toLocaleDateString([],{weekday:"long"})}hyPlan(t){let e=this.trip(),i=!!e&&e.dep-this.now<24*36e5,s=!!this.C.smoke&&this.S(this.C.smoke.active)?.state==="on",n=this.groups().some(x=>x.dry),a=this.energy(),r=[];s&&r.push("smoker"),i&&r.push("trip"),this.deliveries().length&&r.push("deliveries"),n&&!this.wineTime&&r.push("plants"),this.dinnersScore()>=5&&r.push("dinners");let d=[];this.hikes().length&&!this.hikes().every(x=>x.done)&&this.hikeDoable()&&d.push("hikes"),this.cellarItems.length&&this.wineTime&&d.push("cellar"),this.dinners().length&&!r.includes("dinners")&&d.push("dinners");let o=r.find(x=>x==="smoker"||x==="trip"),h="quiet",g;if(o&&!t&&r.length===1)h="priority",g=[o];else if(t||r.length>=2){h="busy";let x=w=>w==="trip"&&e&&e.dep-this.now>12*36e5?1:0;g=r.slice().sort((w,v)=>x(w)-x(v)).slice(0,2),g.length<2&&d.length&&g.push(d[0])}else g=r.concat(d.filter(x=>!r.includes(x))).slice(0,2),g.length===1&&!r.length&&g.push(this.week()||this.calEvents.length?"week":"ahead");h==="quiet"&&g.length===1&&a&&g.push("energy"),g.length||(g=[this.week()||this.calEvents.length?"week":this.tripAhead()?"ahead":"",a?"energy":""].filter(Boolean)),!g.length&&this.groups().length&&(g=["plants"]);let u=[!g.includes("plants")&&this.groups().length?"plants":"",a&&!g.includes("energy")?"energy":""].filter(Boolean);h==="busy"&&u.length<2&&this.calEvents.length&&!g.includes("week")&&u.push("week");let f=d.filter(x=>!g.includes(x)),b=!g.includes("trip")&&this.tripAhead()?["ahead"]:[],k=h==="priority"?f.slice(0,2):[],y=h==="priority"?b:h==="busy"?f.slice(0,2):b.concat(f.slice(0,1));return{mode:h,feat:g,mid:u,strips:y,under:k}}hyPlanStable(t){let e=this.hyPlan(t),i=JSON.stringify(e),s=this._plan,n=r=>r.feat.concat(r.mid,r.strips).filter(d=>["smoker","trip","deliveries","plants"].includes(d)&&r.feat.includes(d)).sort().join()+"|"+r.mode;return Date.now()-this._born<6e4||!s||!s.p.feat.length||s.sig===i||n(e)!==n(s.p)?(this._plan={sig:i,p:e},e):s.cand!==i?(s.cand=i,s.candAt=this.now,s.p):this.now-(s.candAt||0)>=9e4?(this._plan={sig:i,p:e},e):s.p}hikeDoable(){let t=new Date(this.now).getDay();if(t===4||t===5)return!0;if(t!==6&&t!==0)return!1;let e=Date.parse(String(this.S(this.C.sun)?.attributes.next_setting||""));return!isFinite(e)||e-this.now>14*36e5?!1:this.hikes().some(i=>{let s=(i.miles?i.miles/2.5:0)+(i.gain?i.gain/1e3*.5:0);return!i.done&&s>0&&e-s*36e5-15*6e4-(i.drive||0)*6e4>this.now})}hybridGrid(t,e){this._accents=0;let i=this.energy(),s=this.hyPlanStable(e);this._hyShown=[...s.feat,...s.mid,...s.strips,...s.under,"outside",...this.cellarItems.length&&this.wineTime?["cellar"]:[]];let n=this.C.echo&&this.S(this.C.echo.media_player),a=!!n&&n.state==="playing",r=y=>{let x=s.mode==="priority";if(y==="trip")return this.edWrap(y,t,this.edTrip(x),"f-trip"+(x?" hero":""));if(y==="plants")return this.edWrap(y,t,this.edPlants(!0,s.mode==="busy"),"f-plants");if(y==="energy"&&i){let w=u!=="phrase"?"phrase":this.tonalPeople().length?"tonal":this.groceryItems.some(C=>C.status!=="completed")?"grocery":"",v=this.edWrap(y,t,this.edEnergy(i),"f-energy m-energy");return w?p`<div class="hypair">${v}${this.edWrap(w,t,w==="grocery"?this.groceryTile():w==="tonal"?this.tonalTile():this.spanishTile(),"f-pair")}</div>`:v}return y==="hikes"?this.edWrap(y,t,this.hikesTile(!0),"f-hikes c-hikes"):y==="cellar"?this.edWrap(y,t,this.cellarTile(),"f-cellar c-cellar"):y==="smoker"?this.edWrap(y,t,this.edSmoker(),"f-smoker"):y==="deliveries"?this.edWrap(y,t,this.edDeliveries(),"f-del"):y==="dinners"?this.edWrap(y,t,this.edDinners(),"f-din"):y==="ahead"?this.edWrap(y,t,this.edAhead(),"f-ahead"):y==="week"?this.edWrap(y,t,this.edWeek(),"f-week"):p``},d=s.mode==="quiet"?this.tripAhead()?"ahead":this.week()||this.calEvents.length?"week":"":this.week()||this.calEvents.length?"week":"",o=s.feat.includes(d)?d==="ahead"?"week":"":s.feat.includes("week")&&d==="ahead"?"":d,h=this.cellarItems.length&&this.wineTime&&!s.feat.includes("cellar")&&s.mode!=="busy"?["cellar"]:[],g=s.mid.filter(y=>y!=="week"&&y!=="ahead").concat(h,o&&(!h.length||!s.mid.length)?[o]:[]);this._midWeek=g.includes("week")||s.feat.includes("week");let u=!g.includes("cellar")&&(g.includes("week")?this.weekCount()<=2:g.length<=2)&&this._noFlex!==this.flexKey()?this.flexPick():"";u&&g.push("flex");let f=y=>y==="plants"?this.edWrap(y,t,this.edPlants(),"m-plants"):y==="energy"&&i?this.edWrap(y,t,this.edEnergy(i),"m-energy"):y==="week"?this.edWrap(y,t,this.edWeek(),"m-week"):y==="ahead"?this.edWrap(y,t,this.edAhead(),"m-ahead"):y==="cellar"?this.edWrap(y,t,this.cellarTile(),"m-cellar c-cellar"):y==="flex"?this.edWrap(u,t,u==="grocery"?this.groceryTile():u==="tonal"?this.tonalTile():this.spanishTile(),"m-flex"):p``,b=s.mode==="busy"?s.strips.filter(y=>y!=="ahead").slice(0,1):[],k=a&&!!this.C.screen_media&&!!this.C.echo&&this.C.echo.media_player===U;return p`<div class=${"hyg ed-on mode-"+s.mode+(a?" playing":"")}>
<div class=${"hyf"+(this._tight.feat?" tight":"")}>${s.feat.map(r)}${s.under.length?p`<div class="hystrips">${s.under.map(y=>this.edStrip(y))}</div>`:m}</div>
<div class=${"hym"+(g.length<3&&!b.length?" two":"")+(this._tight.mid?" tight":"")}>${g.map(f)}${b.map(y=>this.edStrip(y))}</div>
<div class=${"hyr"+(this._tight.rail?" tight":"")+(k?" bigmus":"")}>${this.S(this.C.thermostat)?this.edWrap("inside",t,this.edInside(),"r-inside"):m}
${this.S(this.C.weather)&&!k?this.edWrap("weather",t,this.edOutside(),"r-out"):m}
${(this.C.lights||[]).length?this.edWrap("lights",t,this.edLights(),"r-lights"):m}
${n?this.edWrap("music",t,this.dotMusic()?this.dotMusicTile():this.C.screen_media&&this.C.echo&&this.C.echo.media_player===U?this.railMusic():this.musicTile(),"r-music c-music"):m}
${this.C.screen_media&&!k?this.edWrap("video",t,this.videoTile(),"r-video c-video"):m}</div>
</div>`}flexKey(){return[this.weekCount(),this.flexPick(),this._tight.midH,this.groceryItems.length].join("|")}weekCount(){let t=new Date(this.now);return t.setHours(0,0,0,0),t.setDate(t.getDate()+7),this.calEvents.filter(e=>ft(e)>this.now&&P(e)<t.getTime()).length}flexPick(){let t=this.groceryItems.filter(n=>n.status!=="completed"),e=[];if(t.length&&this.C.grocery&&e.push("grocery"),this.tonalPeople().length&&e.push("tonal"),e.push("phrase"),new Date(this.now).getHours()<11&&e[0]==="grocery")return"grocery";let s=(n=>`${n.getFullYear()}-${L(n.getMonth()+1)}-${L(n.getDate())}`)(new Date(this.now));return e.includes("tonal")&&this.tonalPeople().some(n=>n.today||n.plan.some(a=>a.date===s&&a.prog))?"tonal":e[Math.floor(this.now/(20*6e4))%e.length]}tonalPeople(){return this.H?Object.keys(this.H.states).filter(e=>/^sensor\.(?:.*_)?tonal(?:_.*)?_workouts_this_week$/.test(e)).map(e=>{let i=e.replace(/_workouts_this_week$/,""),s=this.S(e),n=this.S(i+"_last_workout"),a=this.S(i+"_weekly_streak"),r=this.S(i+"_strength_score"),d=this.S(i+"_muscle_readiness"),o=this.S(i+"_today_s_workout"),h=((o?o.attributes.days:[])||[]).map(x=>{let w=x.tiles.find(v=>v.type==="PROGRAM_WORKOUT");return{date:x.date,prog:w||null,recover:w?null:x.tiles[0]||null}}),g=s.attributes,u=n?n.attributes:{},f=d?d.attributes:{},b=n?Date.parse(n.state):NaN,k=x=>x&&isFinite(Number(x.state))?Number(x.state):null,y=new Date(this.now);return y.setHours(0,0,0,0),{name:String(s.attributes.friendly_name||"").replace(/^Tonal( · )?/,"").replace(/ ?Workouts this week$/i,"").trim()||"Tonal",week:Number(s.state)||0,days:g.days||[],mins:Number(g.minutes)||0,last:n&&isFinite(b)?u:null,lastAt:b,streak:k(a),best:a&&Number(a.attributes.best)||null,score:k(r),fresh:f.fresh||[],tired:f.tired||[],today:isFinite(b)&&b>=y.getTime(),plan:h}}):[]}tonalSheet(){let t=()=>{this.sheet="",this.requestUpdate()},e=Object.keys(this.H.states).find(x=>/^sensor\.(?:.*_)?tonal(?:_.*)?_today_s_workout$/.test(x)),i=e?this.S(e).attributes:{},s=(i.days||[]).filter(x=>x.tiles.some(w=>w.type==="PROGRAM_WORKOUT")),n=i.workouts||{},a=new Date(this.now);a.setHours(0,0,0,0);let r=`${a.getFullYear()}-${L(a.getMonth()+1)}-${L(a.getDate())}`,d=s.find(x=>x.date>=r),o=d?d.tiles.find(x=>x.type==="PROGRAM_WORKOUT"):null,h=o&&o.workout_id?n[o.workout_id]:void 0,g=this.tonalPeople().sort((x,w)=>w.lastAt-x.lastAt)[0],u=En(String(g?.last?.name||"")),f=d?d.date===r?"Today":(()=>{let[x,w,v]=d.date.split("-").map(Number),C=new Date(x,w-1,v);return C.getTime()-a.getTime()===864e5?"Tomorrow":C.toLocaleDateString([],{weekday:"long"})})():"",b=o?Mn(o.title,u)||o.title:"",k=h?[h.target,h.minutes?h.minutes+" min":"",h.level].filter(Boolean):o?[o.target,o.minutes?o.minutes+" min":""].filter(Boolean):[],y=h?h.blocks.reduce((x,w)=>x+w.moves.length,0):0;return p`<div class="scrim" @click=${t}></div><div class="sheet tnsheet">
<div class="shtop"><div style="flex: 1; min-width: 0"><div class="tneb">${f?f+" on Tonal":"Tonal"}${o&&o.completed?p` <b>· done</b>`:m}</div><h2>${b||"No program workout coming up"}</h2>
${o?p`<div class="tnfacts">${o.title!==b?p`<span>${Qi(o.title).split(" \xB7 ")[0]}</span>`:m}${k.map(x=>p`<span>${x}</span>`)}${y?p`<span>${y} movements</span>`:m}${(h?.gear||[]).map(x=>p`<span class="gear">${x}</span>`)}</div>`:m}</div>
<button type="button" class="done" @click=${t}>Close</button></div>
${h&&h.about?p`<p class="tnabout">${h.about}</p>`:m}
${h&&h.blocks.length?p`<div class=${"tnblocks"+(h.blocks.length>4?" many":"")}>${h.blocks.map((x,w)=>p`<div class="tnblock"><div class="tnbh"><b>${w+1}</b><span>${x.moves.length>1?x.moves.length===2?"Superset":"Circuit":"Block"}${x.rounds>1?" \xB7 "+x.rounds+" rounds":""}</span></div>
${x.moves.map(v=>p`<div class="tnmv"><div class="tnmn">${v.name}${v.acc?p`<small> · ${v.acc}</small>`:m}</div><div class="tnmr">${v.sets?(v.sets>1?v.sets+" \xD7 ":"")+(v.amount?v.amount+(v.timed?"":v.amount.includes("\xB7")?" reps":v.amount==="1"?" rep":" reps"):"sets"):""}${v.warm?p`<small> + warm-up</small>`:m}</div>${v.tags.length?p`<div class="tntags">${v.tags.map(C=>p`<span>${C}</span>`)}</div>`:m}</div>`)}</div>`)}</div>`:p`<div class="empty tnwait">${o?"Tonal hasn't sent the movements for this one yet. They show up here on its next check-in.":"Nothing's scheduled in your program for the next week."}</div>`}
</div>`}tonalTile(){let t=this.tonalPeople(),e=t.slice().sort((w,v)=>v.lastAt-w.lastAt)[0],i=new Date(this.now);i.setHours(0,0,0,0);let s=w=>`${w.getFullYear()}-${L(w.getMonth()+1)}-${L(w.getDate())}`,n=(i.getDay()+6)%7,a=new Date(i);a.setDate(i.getDate()-n);let r=w=>{let v=new Date(a);return v.setDate(a.getDate()+w),e.plan.find(C=>C.date===s(v))},d=e.last?Qi(String(e.last.name||"")).split(" \xB7 ")[0]:"",o=r(n),h=[1,2,3,4,5,6].map(w=>{let v=new Date(i);return v.setDate(i.getDate()+w),{d:v,x:e.plan.find(C=>C.date===s(v))}}).find(w=>w.x&&w.x.prog),g=e.today||!!(o&&o.prog&&o.prog.completed),u=En(String(e.last?.name||"")),f=w=>Mn(w,u),b=g?"Done today.":o&&o.prog?f(o.prog.title)||o.prog.title:o?"Rest day":e.week?e.week+(e.week===1?" workout":" workouts")+" this week":"A fresh week",k=g?e.last?Qi(String(e.last.name||"")):"":o&&o.prog?[d,o.prog.target,o.prog.minutes?o.prog.minutes+" min":""].filter(Boolean).join(" \xB7 "):o&&o.recover?"Or a light one: "+o.recover.title+(o.recover.minutes?" \xB7 "+o.recover.minutes+" min":""):"",y=!!(h&&o&&o.prog&&!g&&h.x.prog.title===o.prog.title),x=h&&!y?(h.d.getTime()-i.getTime()===864e5?"Tomorrow":h.d.toLocaleDateString([],{weekday:"long"}))+": "+(f(h.x.prog.title)||h.x.prog.title)+(h.x.prog.target?" \xB7 "+h.x.prog.target:""):"";return p`<div class=${"ed edtonal"+(g?" done":"")} role="button" tabindex="0" aria-label=${"Tonal: "+b} @click=${()=>this.open("cooking",()=>{this.sheet="tonal",this.requestUpdate()})}>
<span class="edeb">${o&&!g?"Today on Tonal":"Tonal"}${t.length>1?" \xB7 "+e.name:""}${e.streak?p` <b class="tnstreak">${e.streak}-week streak</b>`:m}</span>
<b class="tnhead">${b}</b>${k?p`<span class="tnsub">${k}</span>`:m}
<div class="tndays">${["M","T","W","T","F","S","S"].map((w,v)=>{let C=r(v),$=e.days.includes(v)?"on":v>=n&&C&&C.prog?"plan":v>n?"later":"";return p`<span class=${$+(v===n?" now":"")} title=${C&&C.prog?C.prog.title:"Rest"}><i>${w}</i></span>`})}</div>
${x?p`<span class="tnlast">${x}</span>`:m}
${this.tonalMore(e,h?h.x.prog:o&&o.prog&&!g?o.prog:null,h&&!(o&&o.prog&&!g)?h.d.getTime()-i.getTime()===864e5?"Tomorrow":h.d.toLocaleDateString([],{weekday:"long"}):"Today")}
</div>`}tonalMore(t,e,i){let s=y=>Object.keys(this.H.states).find(x=>new RegExp("^sensor\\.(?:.*_)?tonal(?:_.*)?_"+y+"$").test(x)),n=this.S(s("strength_score")||""),a=this.S(s("muscle_readiness")||""),r=this.S(s("today_s_workout")||""),d=this.S(s("workouts_this_week")||""),o=n?n.attributes:{},h=Object.entries((a?a.attributes.muscles:null)||{}).sort((y,x)=>x[1]-y[1]),g=Number((d?d.attributes.volume:0)||0),u=e&&e.workout_id&&r?(r.attributes.workouts||{})[e.workout_id]:void 0,f=u?u.blocks.flatMap(y=>y.moves):[],b=y=>(y.sets>1?y.sets+" \xD7 ":"")+(y.amount||""),k=y=>y>=75?"hi":y>=45?"mid":"lo";return p`<div class="tnmore"><i class="tnlead" aria-hidden="true"></i>
<div class="tnstats"><span><b>${t.week}</b><i>${t.week===1?"workout":"workouts"} · ${t.mins} min</i></span>${t.score!=null?p`<span title=${o.upper?"Upper "+o.upper+" \xB7 Lower "+o.lower+" \xB7 Core "+o.core:""}><b>${t.score}</b><i>strength score</i></span>`:m}${g?p`<span><b>${g>=1e3?(g/1e3).toFixed(1)+"k":g}</b><i>lb lifted this week</i></span>`:p`<span><b>${t.best||t.streak||0}</b><i>best streak, weeks</i></span>`}</div>
${h.length?p`<div class="tnrdline"><b>Ready</b> ${h.filter(([,y])=>y>=75).slice(0,3).map(([y])=>y).join(", ")||"nothing fully"}<span> · </span><b>Tired</b> ${[...h].reverse().filter(([,y])=>y<45).slice(0,3).map(([y])=>y).join(", ")||"nothing"}</div>`:m}
${h.length?p`<div class="tnrd"><span class="tnsec">Muscle readiness${a?" \xB7 "+a.state+"%":""}</span><div class="tnbars">${h.map(([y,x])=>p`<span class="tnbar"><i>${y}</i><em><u class=${k(x)} style=${"width:"+Math.max(4,Math.min(100,x))+"%"}></u></em><b>${x}</b></span>`)}</div></div>`:m}
${f.length?p`<div class="tnup"><span class="tnsec">${i} · ${u.target}${u.minutes?" \xB7 "+u.minutes+" min":""}</span>${f.slice(0,5).map(y=>p`<span class="tnmove"><i>${y.name}</i><b>${b(y)}</b></span>`)}${f.length>5?p`<span class="tnmoremv">+ ${f.length-5} more · tap for the whole workout</span>`:m}</div>`:m}
</div>`}groceryTile(){let t=this.groceryItems.filter(s=>s.status!=="completed"),e=t.slice(0,6),i=(s,n)=>{s.stopPropagation(),this.log("dinners","tap"),this.svc("todo","update_item",{item:n.uid||n.summary,status:"completed"},{entity_id:this.C.grocery}),this.flash("Got "+n.summary.toLowerCase()+". It's ticked off the grocery list.")};return p`<div class="ed edgro" role="button" tabindex="0" aria-label="Grocery list: open it" @click=${()=>this.moreInfo(this.C.grocery)}>
<span class="edeb">Grocery list · ${t.length} to get</span>
<div class="grol">${e.map(s=>p`<button type="button" class="groi" aria-label=${"Tick off "+s.summary} @click=${n=>i(n,s)}><i aria-hidden="true"></i><span>${s.summary}</span></button>`)}</div>
${t.length>e.length?p`<span class="grom">and ${t.length-e.length} more</span>`:m}</div>`}async phSpeak(t,e){if(this.H.states["script.sofia_say"])try{this._phPlaying=e?"slow":"normal",this.requestUpdate(),await this.H.callService("script","sofia_say",{text:t,slow:e}),window.setTimeout(()=>{this._phPlaying="",this.requestUpdate()},Math.min(9e3,1800+t.length*(e?110:75)));return}catch{}try{this._phPlaying=e?"slow":"normal",this.requestUpdate();let i=this._phAudio.get(t);if(!i){let n=this.H.callApi;if(!n)throw new Error("no api");let a=await n.call(this.H,"POST","tts_get_url",{engine_id:"tts.home_assistant_cloud",message:t,language:"es-MX",options:{voice:"DaliaNeural"}});i=a.path||a.url||"",i&&this._phAudio.set(t,i)}if(!i)throw new Error("no audio");let s=new Audio(i);s.playbackRate=e?.72:1,s.onended=s.onerror=()=>{this._phPlaying="",this.requestUpdate()},await s.play()}catch{this._phPlaying="",this.requestUpdate()}}phraseTile(){let t=new Date(this.now),e=Math.floor((t.getTime()-t.getTimezoneOffset()*6e4)/864e5);e!==this._phDay&&(this._phDay=e,this._phOff=0,this._phShow=!1);let[i,s,n,a]=Dn[(e+this._phOff)%Dn.length],r=o=>o.stopPropagation(),d=(o,h)=>{r(o),this.touched=Date.now(),this.phSpeak(i,h)};return p`<div class="ed edphrase"><span class="edeb sohead"><span>${this._phOff?"Otra frase":"Frase del d\xEDa"}</span>${W._so?p`<button type="button" class="sotab" @click=${o=>{r(o),this.touched=Date.now(),this._soMode="sofia",this.requestUpdate()}}>Sofía</button>`:""}</span>
<button type="button" class=${"phes"+(this._phPlaying?" on":"")} aria-label=${"Hear it: "+i} @click=${o=>d(o,!1)}>${i}<svg class="phspk" viewBox="0 0 24 24" aria-hidden="true">${A`<path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"></path><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round"></path>`}</svg></button>
<span class="phsay">${s}</span>
${this._phShow?p`<span class="phen">${n}</span><span class="phwhen">${a}</span>`:p`<button type="button" class="phreveal" @click=${o=>{r(o),this.touched=Date.now(),this._phShow=!0,this.requestUpdate()}}>¿Qué significa? <b>Tap to see</b></button>`}
<span class="phbtns"><button type="button" class="phb" ?aria-pressed=${this._phPlaying==="normal"} @click=${o=>d(o,!1)}>Escuchar</button><button type="button" class="phb" ?aria-pressed=${this._phPlaying==="slow"} @click=${o=>d(o,!0)}>Despacio</button><button type="button" class="phb" @click=${o=>{r(o),this.touched=Date.now(),this._phOff++,this._phShow=!1,this.requestUpdate()}}>Otra →</button></span></div>`}soDay(){let t=new Date(this.now).toDateString(),e={d:t,n:0,ok:0};try{let i=JSON.parse(localStorage.getItem("pikSofiaDay:v1")||"null");i&&i.d===t&&(e=i)}catch{}return e}soCount(t){let e=this.soDay();e.n++,t&&e.ok++;try{localStorage.setItem("pikSofiaDay:v1",JSON.stringify(e))}catch{}}soSchedule(t){window.clearTimeout(this._soTimer),this._soWait=t,this._soTick++,this._soTimer=window.setTimeout(()=>{this._soPick>=0&&(this._soOff++,this._soPick=-1,this.requestUpdate())},t)}loadSofia(){let t=W;if(t._soLoading||Date.now()-t._soAt<(t._so?6*36e5:10*6e4))return;let e=this.H.callApi;e&&(t._soLoading=!0,t._soAt=Date.now(),e.call(this.H,"GET","pik_sofia/review").then(i=>{let s=i;s&&Array.isArray(s.items)&&s.items.length&&(t._so=s,this.requestUpdate())}).catch(()=>{}).finally(()=>{t._soLoading=!1}))}soSeen(){let t=W;if(!t._soSeen)try{t._soSeen=JSON.parse(localStorage.getItem("pikSofiaSeen:v1")||"{}")||{}}catch{t._soSeen={}}return t._soSeen}soMark(t,e){let i=this.soSeen();i[t]=[Date.now(),e?1:0];try{localStorage.setItem("pikSofiaSeen:v1",JSON.stringify(i))}catch{}}soKeyOf(t,e){return t.modules[e[0]].id+"|"+e[1].map(i=>i[1]).join("").slice(0,80)}sofiaCard(t){let e=t.modules,i=String(this.H.states["input_text.sofia_module"]?.state||"").trim(),s=e.findIndex(g=>g.id===i),n=e.findIndex(g=>g.level==="A2"),a,r;s<0?(a=t.items.filter(g=>n<0||g[0]<n),r=[]):(a=t.items.filter(g=>g[0]===s),r=t.items.filter(g=>g[0]<s));let d=i+"#"+this._soOff,h=this._soKey&&this._soFor===d?[...a,...r].find(g=>this.soKeyOf(t,g)===this._soKey):void 0;if(!h){let g=this.soSeen(),u=y=>y.filter(x=>!g[this.soKeyOf(t,x)]),f=y=>y[Math.floor(Math.random()*y.length)],b=u(a),k=u(r);if(k.length&&(this._soOff%3===2||!b.length))h=f(k);else if(b.length)h=f(b);else{let y=[...a,...r].map(x=>({it:x,s:g[this.soKeyOf(t,x)]||[0,0]}));y.sort((x,w)=>x.s[1]-w.s[1]||x.s[0]-w.s[0]),h=y.length?y[Math.floor(Math.random()*Math.min(5,y.length))].it:t.items[0]}this._soKey=this.soKeyOf(t,h),this._soFor=d}return{item:h,key:this._soKey,mod:e[h[0]],fromEarlier:s>=0&&h[0]!==s}}soSegs(t){return p`${t.map(([e,i])=>e==="es"?p`<i class="soes">${i}</i>`:p`${i}`)}`}spanishTile(){this.loadSofia();let t=W._so;if(!t||this._soMode==="frase")return this.phraseTile();let e=new Date(this.now),i=Math.floor((e.getTime()-e.getTimezoneOffset()*6e4)/864e5);i!==this._soDay&&(this._soDay=i,this._soOff=0,this._soPick=-1,this._soLog=[],this._soMore=!1);let{item:s,key:n,mod:a,fromEarlier:r}=this.sofiaCard(t),[,d,o]=s,h=t.items.indexOf(s)+1,g=o.map((E,B)=>B).sort((E,B)=>((h*31+E)*2654435761>>>0)%997-((h*31+B)*2654435761>>>0)%997),u=o.findIndex(E=>E[1]===1),f=this._soPick,b=E=>E.stopPropagation(),k=(E,B)=>{if(b(E),this.touched=Date.now(),this._soPick<0){this._soPick=B,this._soLog.push(o[B][1]===1),this.soMark(n,o[B][1]===1),this.soCount(o[B][1]===1);let I=o[B][2].map(q=>q[1]).join("");this.soSchedule(Math.max(6e3,Math.min(12e3,3500+I.length*55+(o[B][1]===1?0:1500))))}this.requestUpdate(),this.phSpeak(o[B][0],!1)},y=E=>{b(E),this.touched=Date.now(),window.clearTimeout(this._soTimer),this._soPick<0&&this.soMark(n,!1),this._soOff++,this._soPick=-1,this.requestUpdate()},x=E=>B=>{b(B),this.touched=Date.now(),this.phSpeak(o[u][0],E),this._soPick>=0&&this.soSchedule(Math.max(this._soWait,6e3))},w=`${a.level} \xB7 ${a.title}`,v=this.soDay(),C=W.SO_GOAL,_=p`<span class=${"socount"+(v.n>=C?" met":"")}>${v.n}/${C}</span>`,$=p`<button type="button" class="sotab" @click=${E=>{b(E),this.touched=Date.now(),this._soMode="frase",this.requestUpdate()}}>Frase</button>`;if(v.n>=C&&f<0&&!this._soMore)return p`<div class="ed edphrase edsofia sodone"><span class="edeb sohead"><span>Sofía · Repaso</span><span class="sohr">${_}${$}</span></span>
<b class="sodoneh">Listo por hoy.</b>
<span class="sodones">${v.ok} de ${v.n} correctas</span>
<span class="sofoot"><span class="solinks"><button type="button" class="solink" @click=${E=>{b(E),this.touched=Date.now(),this._soMore=!0,this.requestUpdate()}}>Una más →</button></span></span></div>`;let S=f<0?p`<span class="sochoices">${g.map(E=>p`<button type="button" class="sochoice" @click=${B=>k(B,E)}>${o[E][0]}</button>`)}</span>
<span class="sofoot"><span class="solinks"><button type="button" class="solink" @click=${y}>Skip →</button></span></span>`:p`<span class="soans"><span class="soverdict">${f===u?"\xA1Eso!":"Era:"}</span><button type="button" class=${"sochoice ok"+(this._phPlaying?" on":"")} aria-label=${"Hear it: "+o[u][0]} @click=${x(!1)}>${o[u][0]}</button></span>
<span class="sofb">${this.soSegs(o[f][2])}</span>
<span class="sofoot">${Ye(this._soTick,p`<span class="sonext" style=${"animation-duration:"+this._soWait+"ms"}></span>`)}<span class="solinks"><button type="button" class="solink" @click=${x(!0)}>Despacio</button><button type="button" class="solink" @click=${y}>Otra →</button></span></span>`;return p`<div class="ed edphrase edsofia"><span class="edeb sohead"><span>Sofía · Repaso</span><span class="sohr">${_}${$}</span></span>
<span class="somod">${r?"From earlier \xB7 ":""}${w}</span>
<span class="soprompt">${this.soSegs(d)}</span>
${S}</div>`}weekMini(){let t=new Date(this.now);t.setHours(0,0,0,0);let e=a=>`${a.getFullYear()}-${L(a.getMonth()+1)}-${L(a.getDate())}`,i=[...Array(7)].map((a,r)=>{let d=new Date(t);return d.setDate(t.getDate()+r),d}),s=a=>{let r=e(a);return this.calEvents.filter(d=>/T/.test(d.start)?e(new Date(d.start))===r:d.start<=r&&String(d.end||d.start)>r)},n=this.week();return p`<button type="button" class="tile wkmini" @click=${()=>this.openWeekStory()}>
<span class="eb">${H("plans")}This week</span>${n?p`<b class="wkmh">${n.head}</b>`:m}
<div class="wkms">${i.map((a,r)=>{let d=s(a),o=d.some(h=>/\bflight\b/i.test(h.summary));return p`<span class=${"wkmd"+(r===0?" today":"")+(o?" fl":d.length?" on":"")}><i>${a.toLocaleDateString([],{weekday:"narrow"})}</i><b>${a.getDate()}</b><em>${o?H("trip",12):d.length?p`${[...Array(Math.min(3,d.length))].map(()=>p`<u></u>`)}`:m}</em></span>`})}</div></button>`}edH(t,e="",i="edh",s=!1){let n=s&&!!e&&this._accents<2;return n&&this._accents++,p`<h2 class=${i}>${t}${e?p` ${n?p`<em>${e}</em>`:e}`:m}</h2>`}edWrap(t,e,i,s=""){return p`<div class=${"slot hyed "+s+(e===t?" lift":"")}>${i}${e===t?p`<span class="liftbadge">Pik is talking about this</span>`:m}</div>`}edLeaf(){return p`<svg class="edleaf" viewBox="0 0 160 210" aria-hidden="true">${A`<g fill="#e0e6b9"><path d="M74 205Q20 40 148 0Q175 138 74 205Z"></path><path d="M74 205Q-10 169 5 68Q91 91 74 205Z"></path></g><path d="M74 205Q102 78 144 12M74 205Q40 118 12 82" stroke="#eef0d4" stroke-width="1.5" fill="none"></path>`}</svg>`}edSprig(t){let e=t==="off"?"#A7AC9F":t==="dry"?"#F2B37A":t==="next"?"#EFCB93":"#BFD6A8";return p`<svg class="edsprig" viewBox="0 0 28 30" aria-hidden="true">${A`<g fill=${t==="off"?"none":e} stroke=${e} stroke-width="1.6"><path d="M14 27Q-2 15 5 5Q17 10 14 27Z"></path><path d="M14 27Q30 12 23 2Q11 9 14 27Z"></path></g>`}</svg>`}markWatered(t,e){if(t.stopPropagation(),!this.C.plants_quiet)return;let i=this.S(this.C.plants_quiet)?.state||"",s=ut(i),n=Math.round((Date.now()+12*36e5)/1e3)*1e3;e.forEach(h=>{s[h.id]=n}),this.log("plants","tap");let a=this.C.plants_quiet,r=e.map(h=>h.room.toLowerCase()).join(" and "),d=Fe(s),o=Object.fromEntries(e.map(h=>[h.id,ut(i)[h.id]||0]));this.cmds.run("water",{doing:"Marking the "+r+" watered",fail:"Couldn't mark the "+r+" watered",ok:"",needs:[a],timeout:1e4,retry:!0,call:()=>this.H.callService("input_text","set_value",{value:d},{entity_id:a}),confirm:()=>{let h=ut(this.S(a)?.state||"");return e.every(g=>h[g.id]===n)},now:()=>"The list hasn't changed"}),this._watered={ids:e.map(h=>h.id),names:r,at:Date.now(),prev:i,was:o,until:n};try{localStorage.setItem("pik-home-watered",JSON.stringify(this._watered))}catch{}this.requestUpdate()}undoWatered(t){t.stopPropagation();let e=this._watered;if(!e||!this.C.plants_quiet)return;let i=this.C.plants_quiet,s=ut(this.S(i)?.state||"");e.ids.forEach(a=>{s[a]===e.until&&(e.was[a]?s[a]=e.was[a]:delete s[a])});let n=Fe(s);this.cmds.run("water",{doing:"Undoing",fail:"Couldn't undo",ok:"Undone. The "+e.names+" are back on the list.",needs:[i],timeout:1e4,retry:!0,call:()=>this.H.callService("input_text","set_value",{value:n},{entity_id:i}),confirm:()=>{let a=ut(this.S(i)?.state||"");return e.ids.every(r=>a[r]!==e.until)}}),this._watered=null;try{localStorage.removeItem("pik-home-watered")}catch{}this.requestUpdate()}edPlants(t=!1,e=!1,i=!1){let s=this.groups(),n=s.filter(w=>w.dry),a=s.filter(w=>w.state==="offline"),d=s.filter(w=>w.live&&!w.dry).sort((w,v)=>w.m-w.thr-(v.m-v.thr))[0],o=s.length>0&&a.length===s.length,h=()=>this.open("plants",()=>this.openPlants()),g=this._watered&&Date.now()-this._watered.at<10*6e4?this._watered:null,u=n.map(w=>w.room.toLowerCase()),f=u.length>2?u.slice(0,-1).join(", ")+" and "+u.slice(-1):u.join(" and "),b=this.cmds.get("water"),k=b&&b.st!=="ok"?p`<div class="edack">${this.cmdNote("water","dark")}</div>`:g?p`<div class="edack" role="status"><span>Marked the ${g.names} watered · ${z(new Date(g.at))}</span><button type="button" class="edlink" aria-label=${"Undo marking the "+g.names+" watered (on this screen until "+z(new Date(g.at+10*6e4))+")"} @click=${w=>this.undoWatered(w)}>Undo</button></div>`:b?p`<div class="edack">${this.cmdNote("water","dark")}</div>`:m,y=!!(b||g),x=p`<div class="edfoot"><span>${s.length} groups · ${o?"no sensors reporting":a.length?a.length+" not reporting":"all reporting"}</span><span class="edlink">View garden ›</span></div>`;if(n.length){let w=t&&(i||!e&&n.length<2)?s:n.concat(a.filter(_=>!n.includes(_))),v=s.length-w.length,C=!!this.C.plants_quiet&&!y;return p`<div class=${"ed edplant act"+(C?" wb":"")+(t?" feat":"")} role="button" tabindex="0" aria-label="Plants: open the garden" @click=${h}>${this.edLeaf()}
<span class="edeb">The indoor garden · Needs a look</span>
${t?this.edH("Check the",f+".","edh",!0):this.edH("Check the "+f+".","","edh sm")}
<p class="eds">${n.length>1?"Their indicator sensors read":"Its indicator sensor reads"} below the watering line. Check the soil; water if it's dry.</p>
<div class="edbars" role="list">${w.map(_=>p`<div role="listitem" class=${"edbar"+(_.dry?" dry":"")+(_.state==="offline"?" off":"")} aria-label=${_.room+": "+(_.live?_.m+"% moisture, line at "+_.thr+"%":"sensor not reporting")}><span>${_.room}</span>${_.live?p`<span class="edtrack" aria-hidden="true"><i style=${"width: "+Math.min(100,_.m/60*100)+"%"}></i><b style=${"left: "+Math.min(100,_.thr/60*100)+"%"}></b></span>`:m}${_.live?p`<span class="num">${_.m}%</span>`:p`<span class="edoffl">Not reporting</span>`}${C?_.dry?p`<button type="button" class="edwbtn" aria-label=${"Mark "+_.room.toLowerCase()+" watered"} @click=${$=>this.markWatered($,[_])}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5 L6.5 12 L13 4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>Watered</button>`:p`<span></span>`:m}</div>`)}</div>
${t?p`<p class="edscale">${v>0?v+" other groups are above their lines \xB7 ":""}Soil moisture, 0–60% · tick = watering line</p>`:m}
${y?k:p`<div class="edfoot"><span>${n.length===1?"1 group":n.length+" groups"} below the line${a.length?" \xB7 "+a.length+" not reporting":""}</span><span class="edlink">View garden ›</span></div>`}</div>`}return p`<div class="ed edplant" role="button" tabindex="0" aria-label="Plants: open the garden" @click=${h}>${this.edLeaf()}
<span class="edeb">The indoor garden</span>
${o?this.edH("Garden readings unavailable.","","edh sm"):this.edH("No watering due today.","","edh sm")}
<p class="eds">${o?"The plant sensors aren't reporting, so nothing here can say whether they're dry.":d?p`Next to check: <b>${d.room}</b>, ${d.m-d.thr} points above its line.`:"No readings close to a watering line."}</p>
<div class=${"edgroups"+(a.length>1?" one":"")} role="list">${o?m:s.map(w=>{let v=w.state==="offline"?"off":w===d?"next":"ok";return p`<span role="listitem" class=${"edg "+v}>${this.edSprig(v)}<span>${w.room}</span>${v==="off"?p`<i>not reporting</i>`:v==="next"?p`<i>next</i>`:m}</span>`})}</div>
${y?k:x}</div>`}edSrc(t){let e=t.grid!==null&&t.grid<-.05,i=t.solar>.1,s=t.bat<-.05;return t.out?"Grid down \xB7 running on the Powerwall":i&&e?"Solar and grid power":i&&s?"Solar and the Powerwall":i?(t.grid||0)>.05?"Solar \xB7 sending extra to the grid":"Running on solar":s&&e?"Powerwall and grid power":s?"Running on the Powerwall":e?"Running on grid power":t.grid===null?"Grid reading unavailable":"Balanced"}edSpark(){let t=new Date(this.now);t.setHours(6,0,0,0);let e=t.getTime(),i=e+12*36e5,s=320,n=58,a=n-6,r=Math.min(i,this.now),d=(this.hist&&this.hist.solar||[]).filter(C=>C[0]<=r).sort((C,_)=>C[0]-_[0]),h=d.filter(C=>C[0]<e).slice(-1).map(C=>[e,C[1]]).concat(d.filter(C=>C[0]>=e)),g=Math.max(0,...h.filter(C=>isFinite(C[1])).map(C=>C[1])),u=Math.max(1,Math.ceil(g)),f=C=>(C-e)/(i-e)*s,b=C=>a-Math.max(0,C)/u*(n-14),k="",y=!1;h.forEach((C,_)=>{let $=_+1<h.length?h[_+1][0]:r;if(!isFinite(C[1])){y=!1;return}k+=(y?"L":"M")+f(C[0]).toFixed(1)+" "+b(C[1]).toFixed(1)+"L"+f($).toFixed(1)+" "+b(C[1]).toFixed(1),y=!0});let x=this.now>=e&&this.now<i,w=f(r),v=h.length?h[h.length-1][1]:NaN;return p`<div class="edsparkw"><span class="edcap">Solar output · 6 AM–6 PM${x?"":this.now>=i?" \xB7 today":""}</span><span class="edtop num">${u} kW</span>
<div class="edsvgw"><svg class="edspark" viewBox="0 0 ${s} ${n}" preserveAspectRatio="none" role="img" aria-label=${"Solar output today, peak "+g.toFixed(1)+" kilowatts"}>${A`
<defs><linearGradient id="edsun" x2="0" y2="1"><stop stop-color="#f3ce9a" stop-opacity=".3"></stop><stop offset="1" stop-color="#f3ce9a" stop-opacity="0"></stop></linearGradient></defs>
<path d=${"M0 "+a+"H"+s} stroke="rgba(255,255,255,.16)" vector-effect="non-scaling-stroke"></path>
${k?A`<path d=${k+"L"+w.toFixed(1)+" "+a+"L"+f(h[0][0]).toFixed(1)+" "+a+"Z"} fill="url(#edsun)"></path><path d=${k} stroke="#F2D19C" stroke-width="2" fill="none" stroke-linejoin="round" vector-effect="non-scaling-stroke"></path>`:m}
${x?A`<path d=${"M"+w.toFixed(1)+" "+a+"H"+s} stroke="#B9C6D0" opacity=".32" vector-effect="non-scaling-stroke"></path>`:m}`}</svg>
${x&&isFinite(v)?p`<i class="ednow" style=${"left: "+(w/s*100).toFixed(1)+"%; top: "+(b(v)/n*100).toFixed(1)+"%"} aria-hidden="true"></i>`:m}</div>
<div class="edaxis"><span>6 AM</span><span>Noon</span><span>6 PM</span></div></div>`}edEnergy(t){let e=this.energyToday(),i=Math.max(0,Math.min(100,t.pct));return p`<button type="button" class="ed edenergy" aria-label="Energy: open details" @click=${()=>this.open("energy",()=>{this.sheet="energy"})}>
<span class="edeb">The house · Energy</span>
<div class="edrow"><div style="min-width: 0"><div class="edread num">${t.house.toFixed(1)}<small> kW</small></div><p class="eds">House load · ${this.edSrc(t).replace(/^Running on /,"")}</p></div>
<div class="edbat" aria-label=${"Powerwall "+t.pct+"%"}><svg viewBox="0 0 30 58" aria-hidden="true">${A`<rect x="10" y="1" width="10" height="5" rx="2" fill="#bdc9c8"></rect><rect x="3" y="7" width="24" height="48" rx="6" fill="#344c51" stroke="#9fb9b0"></rect><rect x="7" y=${11+40*(1-i/100)} width="16" height=${40*(i/100)} rx="4" fill="#b0cfa6"></rect>`}</svg><span class="num">${t.pct}%</span><small>Powerwall</small></div></div>
${this.edSpark()}
${e?p`<div class="edstats"><span><b class="num">${e.solar.toFixed(1)}<small> kWh</small></b>Solar today</span><span><b class="num">${e.usage.toFixed(1)}<small> kWh</small></b>Used today</span><span><b class="num">${e.self}%</b>From solar or battery</span></div>`:m}</button>`}edCellarPick(){let t=this.wines(),e=this.drinkFirstInfo(),i=e&&t.find(s=>s.name===e.name)||t[0];return{w:i,dfi:e,kind:i?i.kind==="rose"?"ros\xE9":i.kind:"wine"}}edCellar(){let{w:t,dfi:e,kind:i}=this.edCellarPick(),s=a=>a.replace(/^(19|20)\d\d\s+/,""),n=new Date(this.now).getHours()>=14;return p`<button type="button" class="ed edwine" aria-label="Cellar: open the wine list" @click=${()=>this.open("cellar",()=>this.C.cellar&&this.C.cellar.path&&this.navigate(this.C.cellar.path))}>
<span class="edarch">${t&&t.image?p`<img src=${t.image} alt="" referrerpolicy="no-referrer" style=${St(t.image)}>`:t?pt(t,150):m}</span>
<div class="edwtx"><span class="edeb">From the cellar${n?" \xB7 For tonight":""}</span>
${e?this.edH("A "+i+" worth","opening.","edh",!0):this.edH("From the cellar.","","edh")}
<p class="edname">${t?s(t.name):""}</p>
<p class="edmeta">${[t&&t.vintage,e?e.past?"Past its suggested drinking window":e.by?"Drink by "+e.by:"":""].filter(Boolean).join(" \xB7 ")}</p></div><i class="edchev" aria-hidden="true">›</i></button>`}edHikes(){let t=this.hikes(),e=$=>($.miles?$.miles/2.5:0)+($.gain?$.gain/1e3*.5:0),i=$=>{let S=Math.round($*60/15)*15;return S<60?S+" min":Math.floor(S/60)+"h"+(S%60?" "+S%60+"m":"")},s=Date.parse(String(this.S(this.C.sun)?.attributes.next_setting||"")),n=new Date(this.now).getDay(),r=(n===6||n===0)&&isFinite(s)&&s-this.now<14*36e5,d=$=>s-30*6e4-e($)*36e5-($.drive||0)*6e4-10*6e4,o=$=>r&&!$.done&&e($)>0&&d($)>this.now,g=t.filter($=>!$.done).filter(o),u=g.concat(t.filter($=>!g.includes($))),f=g.length>0&&d(g[0])-this.now<45*6e4,[b,k]=r?g.length?f?["One more chance","to get outside."]:g.length>1?["Two ways","to get outside."]:["A good afternoon","for a hike."]:["Too late for a hike","before dark."]:["Trails for","the weekend."],y=new Date(this.now).getHours(),x=y>=17?"evening":y>=12?"afternoon":"morning",w=new Date(this.now).toLocaleDateString([],{weekday:"long"}),v=isFinite(s)&&s-this.now<20*36e5?"Sunset "+z(new Date(s)):"",C=this.mapTrails(u),_=this._mapBox.tile;return p`<div class="ed edhike">
<span class="edeb">The outdoors · ${r?w+" "+x:"This weekend"}</span>
${this.edH(b,k,"edh big",!0)}
<p class="eds">${[this.outTemp()+" and "+this.wxWord().toLowerCase(),v].filter(Boolean).join(" \xB7 ")}</p>
${C.length?p`<div class="hmapw edmap" data-mapbox="tile">${_?oi(C,_[0],_[1],{pad:30,bleed:0,homeEdge:this.homeEdge(t),flat:!0}):m}</div>`:p`<svg class="edridge" viewBox="0 0 400 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${A`<path d="M0 120 L0 78 L46 52 L84 70 L132 30 L176 62 L214 44 L262 74 L300 40 L346 66 L400 48 L400 120Z" fill="#FBE6D2" fill-opacity=".28"></path><path d="M0 120 L0 92 L60 74 L110 90 L168 64 L220 86 L280 70 L330 88 L400 72 L400 120Z" fill="#7A5A58" fill-opacity=".22"></path>`}</svg>`}
<div class="edtrails">${u.map(($,S)=>{let E=o($),B=d($),I=B-this.now<20*6e4,q=S+1,J=S===0&&E,Dt=$.done?m:p`<button type="button" class="edbtn2" aria-label=${"Mark "+$.name+" done"} @click=${()=>{this.rateHike=$.uid,this.requestUpdate()}}>Mark done</button>`;return p`<div class=${"edtrail"+(J?" p":"")+($.done?" done":"")}>
<i class=${"edpin "+($.kind==="moderate"?"mod":"easy")} aria-hidden="true">${q}</i>
<div class="edtm"><button type="button" class="edto" @click=${()=>this.openHike($)} aria-label=${"Trail "+q+", "+$.name+", open in AllTrails"}><b>${$.name.replace(/\s+Trail$/i,"").replace(/\s+and\s+/g," & ").replace(/\s+Loop$/i,"")}</b>
<span>${[$.miles?$.miles+" mi":"",$.gain?$.gain.toLocaleString()+" ft up":"",e($)?"about "+i(e($)):"",$.drive?$.drive+" min drive":""].filter(Boolean).join(" \xB7 ")}${J?m:$.done?p` · <b class="edok">Hiked${$.stars?" "+"\u2605".repeat($.stars):""}</b>`:r&&!E?p` · <span class="edno">too late to finish before dark</span>`:E?p` · leave by ${z(new Date(B))}`:m}</span></button>
${J?p`<div class="edtacts"><span class=${"edtag"+(I?" soon":"")}>${I?"Leave now \xB7 limited daylight":"Leave by "+z(new Date(B))}</span>${Dt}</div>`:m}${this.cmds.get("hike:"+$.uid)?this.cmdNote("hike:"+$.uid):m}</div>${J?m:Dt}</div>`})}</div>
${g.length?p`<p class="edfine">Times are estimates and leave a 30-minute daylight buffer.</p>`:m}${this.hikeRater(t)}</div>`}edRoute(t){let e=Ce(t.e.summary+`
`+(t.e.description||"")),i=o=>{let h=/(\d{1,2}):(\d{2})\s*([AP]M)/i.exec(o);return h?(+h[1]%12+(/p/i.test(h[3])?12:0))*60+ +h[2]:NaN},s=[];e.length?(s.push({code:e[0].from,time:e[0].dep,what:"Departs"}),e.forEach((o,h)=>{let g=e[h+1],u="Arrives";if(g){let f=i(g.dep)-i(o.arr);u=isFinite(f)&&f>0?Math.floor(f/60)+"h "+f%60+"m layover \xB7 out "+g.dep.replace(/\s+/," "):"Connection"}s.push({code:o.to,time:o.arr,what:u})})):(s.push({code:this.C.airport&&this.C.airport.name||"RNO",time:z(new Date(t.dep)),what:"Departs"}),rt(t.e.summary+`
`+(t.e.description||"")).forEach(o=>s.push({code:o.code,time:o.at||"",what:o.final?"Arrives":"Connection"})));let n=s.length,a=o=>n<2?50:9+82*o/(n-1),r=o=>[22,34,18,30][o%4],d=s.map((o,h)=>h?`Q ${(a(h-1)+a(h))/2} ${h%2?-4:52} ${a(h)} ${r(h)}`:`M ${a(0)} ${r(0)}`).join(" ");return p`<div class="edroutew" role="img" aria-label=${s.map(o=>o.code+" "+o.time+" "+o.what).join(", ")}>
<svg class="edridge" viewBox="0 0 470 100" preserveAspectRatio="none" aria-hidden="true">${A`<defs><linearGradient id="edfade" x2="0" y2="1"><stop offset=".3" stop-color="#b6c6d5" stop-opacity=".16"></stop><stop offset="1" stop-color="#b6c6d5" stop-opacity="0"></stop></linearGradient></defs>
<path d="M0 54L64 14L109 45L159 1L212 44L260 26L321 54L381 13L470 52V100H0Z" fill="url(#edfade)"></path><path d="M0 74L66 50L120 72L188 40L240 70L307 44L375 68L435 40L470 56V100H0Z" fill="url(#edfade)"></path>`}</svg>
<svg class="edarc" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${A`<path d=${d} stroke="#F5D0A1" stroke-width="1.6" fill="none" vector-effect="non-scaling-stroke"></path>`}</svg>
${s.map((o,h)=>p`<div class=${"edstop"+(h===0?" first":h===n-1?" last":"")} style=${"left: "+a(h)+"%; top: "+r(h)+"%"}><i></i><b>${o.code}</b><span class="num">${o.time}${(g=>g?" "+g:"")(Zi(o.code,t.dep))}</span><small>${o.what}</small></div>`)}</div>`}edTrip(t){let e=this.trip(),i=new Date(e.leave||e.dep-36e5),s=this.tripWx(e).filter(y=>y.ready),n=rt(e.e.summary+`
`+(e.e.description||"")).slice(-1)[0],r=(this.C.airport&&this.C.airport.lots||[]).map(y=>({n:y.short||y.name,st:this.S(y.entity),v:K(this.S(y.entity))})).filter(y=>y.v!==null&&y.v>0).slice(0,2),d=Math.max(0,...r.map(y=>Date.parse(String(y.st?.last_updated||y.st?.last_changed||""))||0)),o=d>this.now+6e4,h=!!d&&(o||this.now-d>45*6e4),g=!d||o?"":(y=>{let x=new Date(this.now);x.setHours(0,0,0,0);let w=Math.round((x.getTime()-new Date(y).setHours(0,0,0,0))/864e5);return w===0?z(y):w===1?"yesterday "+z(y):y.toLocaleDateString([],{month:"short",day:"numeric"})+" "+z(y)})(new Date(d)),u=Ce(e.e.summary+`
`+(e.e.description||"")),f=this.packNotes(e),b=Wt(e.e.start,this.now).replace(/\s+\d.*$/,""),k=this._accents<2;return k&&this._accents++,p`<button type="button" class=${"ed edtrip"+(t?" big":"")} aria-label="Trip: open the itinerary" @click=${()=>this.openStory("trip")}>
<span class="edeb">${b}${n?" \xB7 "+n.city:""}</span>
<h2 class="edh edleave">Leave at ${k?p`<em>${z(i)}.</em>`:z(i)+"."}</h2>
<p class="eds">${new Date(e.dep).toLocaleDateString([],{weekday:"long",month:"long",day:"numeric"})} · One hour before takeoff${e.drive?" \xB7 "+e.drive+" drive right now":""}</p>
${e.change?p`<p class="edalert">${e.change.title}</p>`:m}
${e.delays.length?p`<p class="edalert">${this.C.airport&&this.C.airport.name||"Airport"}: ${e.delays[0].toLowerCase()}</p>`:m}
${this.edRoute(e)}
${t&&s.length?p`<div class="eddests">${s.map(y=>p`<div class=${"eddest"+(ie(y.code??0)?" rough":"")}><span class="edeb">${y.s.city} ${y.s.final?"arrival":"layover"}</span><b class="num">${y.temp??y.hi}°</b><span>Forecast: ${ht(y.code??0).toLowerCase()} · <span class="nw">H ${y.hi}° / L ${y.lo}°</span></span></div>`)}</div>`:m}
${f.length?p`<div class="edpack"><span>Pik's packing note</span>${f.join(" ")}</div>`:m}
<p class="edtfoot"><span>${u.map(y=>y.flight).join(" \xB7 ")}</span>${r.length?p`<span>${h?"Last known open spaces":"Open spaces"}: ${r.map(y=>y.v+" "+y.n.toLowerCase()).join(" \xB7 ")}${g?" \xB7 "+g:""}</span>`:m}</p></button>`}edAhead(){let t=this.tripAhead(),e=rt(t.e.summary+`
`+(t.e.description||"")).slice(-1)[0];return p`<button type="button" class="ed edahead" aria-label="Upcoming trip" @click=${()=>this.flash((e?e.city+" \xB7 ":"")+z(new Date(t.dep))+" departure")}>
<span class="edeb">Looking ahead · ${this.tripAheadWord()}</span>
<b class="edserif">Leave at ${z(new Date(t.dep-36e5))}</b>
<p class="eds">${e?e.city+" \xB7 ":""}${z(new Date(t.dep))} flight</p><i class="edchev" aria-hidden="true">›</i></button>`}edWhat(t){if(/\bflight\b/i.test(t.summary)){let e=rt(t.summary+`
`+(t.description||"")).slice(-1)[0];if(e)return e.city+(/T/.test(t.start)?" \xB7 "+z(new Date(P(t)))+" flight":" flight")}return t.summary.replace(/\s*\(.*?\)\s*$/,"")}edWeek(){let t=new Date(this.now);t.setHours(0,0,0,0);let e=r=>`${r.getFullYear()}-${L(r.getMonth()+1)}-${L(r.getDate())}`,i=[...Array(7)].map((r,d)=>{let o=new Date(t);return o.setDate(t.getDate()+d),o}),s=r=>{let d=e(r);return this.calEvents.filter(o=>/T/.test(o.start)?e(new Date(o.start))===d:o.start<=d&&String(o.end||o.start)>d)},n=this.week(),a=i.flatMap((r,d)=>s(r).filter(o=>d>0||ft(o)>this.now).map(o=>({d:r,e:o,today:d===0,next:!1})));if(a.length<4){let r=[...Array(7)].map((d,o)=>{let h=new Date(t);return h.setDate(t.getDate()+7+o),h});a=a.concat(r.flatMap(d=>s(d).map(o=>({d,e:o,today:!1,next:!0}))))}return p`<button type="button" class="ed edweek" aria-label="The calendar: open the week" @click=${()=>this.openWeekStory()}>
<span class="edeb">The calendar · this week</span>
${n?this.edH(n.head,"","edh wk"):m}
<div class="eddays" role="list">${i.map((r,d)=>{let o=s(r),h=o.some(g=>/\bflight\b/i.test(g.summary));return p`<span role="listitem" class=${"edday"+(h?" fl":"")+(d===0?" today":"")} aria-label=${r.toLocaleDateString([],{weekday:"long"})+": "+(o.length?o.length+(o.length===1?" plan":" plans"):"nothing planned")}><i>${r.toLocaleDateString([],{weekday:"narrow"})}</i><b class="num">${r.getDate()}</b><u>${h?H("trip",11):o.length?p`${[...Array(Math.min(3,o.length))].map(()=>p`<s></s>`)}`:m}</u></span>`})}</div>
${a.length?p`<div class="edwlist">${a.slice(0,7).map(r=>p`<span class=${r.today?"tdy":r.next?"nxt":""}><i>${r.today?"Today":r.next?r.d.toLocaleDateString([],{month:"short",day:"numeric"}):r.d.toLocaleDateString([],{weekday:"short"})}</i><em>${this.edWhat(r.e)}</em><small>${/T/.test(r.e.start)?z(new Date(P(r.e))):"All day"}</small></span>`)}${a.length>7?p`<span class="more">and ${a.length-7} more</span>`:m}</div>`:this.calFailed&&!this.calEvents.length?p`<p class="eds">The calendar couldn't be reached, so plans may be missing here.</p>`:p`<p class="eds">Nothing else on the calendar this week.</p>`}</button>`}edInside(){let t=this.S(this.C.thermostat),e=["unavailable","unknown"].includes(t.state),i=e?NaN:Number(t.attributes.current_temperature),s=e?NaN:Number(t.attributes.temperature),n=e?"":String(t.attributes.hvac_action||""),a=r=>this.setTemp(r);return p`<div class=${"ed edinside"+(n==="heating"?" heat":n==="cooling"?" cool":"")}><span class="edlb">Inside${n==="heating"?" \xB7 heating":n==="cooling"?" \xB7 cooling":""}</span>
<div class="edctl"><button type="button" class="edbtn" ?disabled=${!isFinite(s)} aria-label=${isFinite(s)?"Cooler: set to "+(s-.5)+"\xB0":"Cooler (thermostat unavailable)"} @click=${()=>a(-.5)}>−</button><button type="button" class="edread num" aria-label=${isFinite(i)?"Thermostat: "+Math.round(i)+"\xB0 inside. More controls":"Thermostat: no reading. More controls"} @click=${()=>this.moreInfo(this.C.thermostat)}>${isFinite(i)?Math.round(i)+"\xB0":"\u2014"}</button><button type="button" class="edbtn" ?disabled=${!isFinite(s)} aria-label=${isFinite(s)?"Warmer: set to "+(s+.5)+"\xB0":"Warmer (thermostat unavailable)"} @click=${()=>a(.5)}>+</button></div>
${this.cmds.get("thermo")?this.cmdNote("thermo","dark"):p`<span class="eds num">${isFinite(s)?(n==="heating"?"Heating to ":n==="cooling"?"Cooling to ":"Set to ")+s+"\xB0":e?"Thermostat unavailable":"Setpoint unavailable"}</span>`}
</div>`}airLine(){let t=this.C.air||Object.keys(this.H.states).find(r=>/^sensor\..*pm2_5(_\d+)?$/.test(r)&&!/average|battery/.test(r)),e=t?this.S(t):void 0,i=e?Number(e.state):NaN;if(!isFinite(i))return m;let s=or(i),[n,a]=s<=50?["Air good","good"]:s<=100?["Air moderate","mod"]:s<=150?["Air poor","poor"]:s<=200?["Air unhealthy","bad"]:s<=300?["Air very unhealthy","vbad"]:["Air hazardous","haz"];return p`<span class=${"edair "+a} role="button" tabindex="0" aria-label=${n+" outside, AQI "+s+" ("+Math.round(i)+" \xB5g/m\xB3 fine particles). More detail"} @click=${r=>{r.stopPropagation(),this.moreInfo(t)}}><i aria-hidden="true"></i>${n}<b class="num">${s}</b></span>`}edOutside(){let t=this.S(this.C.weather),e=t?t.state:"",i=this.S("sun.sun")?.state==="below_horizon",s=/rain|pour|lightning/.test(e)?"rain":/snow|hail/.test(e)?"snow":/cloud|fog/.test(e)?"cloud":i?"night":"sun",n=this.outside()[0],a=this.C.echo&&this.S(this.C.echo.media_player),r=this.hours(14).filter(b=>b.t>this.now).filter((b,k)=>k%2===1).slice(0,this.narrow&&!(a&&a.state==="playing")?6:3),d=this.S(this.C.sun)?.attributes||{},o=Date.parse(String(d.next_setting||"")),h=Date.parse(String(d.next_rising||"")),g=rr(this.now),u=this.airLine(),f=i?[isFinite(h)?"Sunrise "+z(new Date(h)):"",g.name].filter(Boolean).join(" \xB7 "):isFinite(o)?"Sunset "+z(new Date(o)):"";return p`<button type="button" class=${"ed edout "+(i?"night":s)+(n?" warn":"")} aria-label="Weather: open the forecast" @click=${()=>t&&this.moreInfo(this.C.weather)}><span class="edlb">${i?"Tonight":"Outside"}${n?" \xB7 "+n.eb:""}</span>
<div class="edrow"><b class="edread num">${this.outTemp()}</b><svg class="edcloud" viewBox="0 0 90 60" aria-hidden="true">${i&&(s==="night"||s==="sun")?A`<circle cx="52" cy="28" r="15" fill="#3B4766"></circle><path d=${g.path} fill="#F3E7C8"></path>`:s==="sun"&&!i?A`<circle cx="52" cy="28" r="15" fill="#F7D79C"></circle><circle cx="52" cy="28" r="24" fill="#F7D79C" opacity=".25"></circle>`:s==="night"||i&&s==="sun"?A`<path d="M58 10 a18 18 0 1 0 12 30 a14 14 0 1 1 -12 -30z" fill="#F3E7C6"></path>`:A`<ellipse cx="39" cy="36" rx="31" ry="15" fill=${i?"#9FB0C4":"#e4ebed"}></ellipse><ellipse cx="59" cy="26" rx="28" ry="17" fill=${i?"#C3CFDC":"#f7faf6"}></ellipse><ellipse cx="37" cy="29" rx="17" ry="18" fill=${i?"#B3C1D1":"#eff3ee"}></ellipse>${s==="rain"?A`<path d="M30 52l-3 6M46 52l-3 6M62 52l-3 6" stroke="#7E9CB4" stroke-width="2" stroke-linecap="round"></path>`:s==="snow"?A`<circle cx="30" cy="55" r="2" fill="#fff"></circle><circle cx="46" cy="57" r="2" fill="#fff"></circle><circle cx="62" cy="55" r="2" fill="#fff"></circle>`:m}`}</svg></div>
<span class="eds">${n?p`<b class="edwarn">${n.big}</b>`:p`${i&&/^(sunny|clear-night)$/.test(e)?"Clear":jt(e)}${this.hi!==null?" \xB7 H "+this.hi+"\xB0":""}${this.low!==null?" / L "+this.low+"\xB0":""}`}</span>
${u!==m?p`<span class="edairrow">${u}</span>`:m}
${r.length?p`<div class="edhrs">${r.map(b=>p`<span>${new Date(b.t).toLocaleTimeString([],{hour:"numeric"})}<b class="num">${b.temp}°</b></span>`)}</div>`:m}
${f?p`<span class="edsun">${f}</span>`:m}</button>`}edLights(){let t=(this.C.lights||[]).map(y=>({name:y.name,on:y.entities.filter(x=>this.S(x)?.state==="on").length,n:y.entities.length})),e=t.reduce((y,x)=>y+x.on,0),i=t.filter(y=>y.on),s=y=>{this.log("inside","open"),this.lightsRoom=y,this.sheet="lights",this.requestUpdate()},n=e?i.length===1?"Just the "+i[0].name.toLowerCase()+".":"On in "+i.length+" rooms.":"All lights are off.",a=Math.min(t.length,Math.max(3,Math.ceil(Math.sqrt(t.length*2.2)))),r=Math.ceil(t.length/a),d=26,o=18,h=7,g=12,u=30,f=a*d+(a-1)*h+g*2,b=u+r*o+(r-1)*h+12,k=`M-6 ${u-4} L${f/2} 2 L${f+6} ${u-4}`;return p`<div class="ed edlights tap" role="button" tabindex="0" aria-label=${"Lights: "+n+" Open the room controls"} @click=${()=>s("")}><span class="edlb">Lights · ${e?e+" on":"all off"}</span><b class="edserif">${n}</b>
${t.length?p`<svg class="edhouse" viewBox=${`-8 0 ${f+16} ${b}`} role="img" aria-label=${i.length?"Lit: "+i.map(y=>y.name).join(", "):"Every room is dark"}>${A`
<defs><radialGradient id="lwin" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="#FFF1C9"></stop><stop offset=".55" stop-color="#FFC861"></stop><stop offset="1" stop-color="#E8962F"></stop></radialGradient></defs>
<path d=${k} fill="none" stroke="#C9A97F" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="0" y=${u-6} width=${f} height=${b-u+4} rx="6" fill="#3A2D20" stroke="#5E4A35" stroke-width="1.5"></rect>
${t.map((y,x)=>{let w=x%a,v=Math.floor(x/a),C=Math.min(a,t.length-v*a),_=g+(a-C)*(d+h)/2+w*(d+h),$=u+2+v*(o+h);return A`<g><title>${y.name}: ${y.on?y.on+(y.on<y.n?" of "+y.n:"")+" on":"off"}</title>${y.on?A`<rect x=${_-3} y=${$-3} width=${d+6} height=${o+6} rx="6" fill="#FFC861" opacity=".22"></rect>`:m}<rect x=${_} y=${$} width=${d} height=${o} rx="3.5" fill=${y.on?"url(#lwin)":"#251C14"} stroke=${y.on?"#FFE3A3":"#4E3E2E"} stroke-width="1"></rect><path d=${`M${_+d/2} ${$} V${$+o} M${_} ${$+o/2} H${_+d}`} stroke=${y.on?"rgba(140,80,20,.35)":"rgba(255,255,255,.05)"} stroke-width="1"></path></g>`})}`}</svg>`:m}</div>`}edMusic(){let t=this.C.echo.media_player,e=this.S(t);if(e&&e.state==="playing")return this.musicTile();Date.now()-this._lastAt>6e5&&(this._lastAt=Date.now(),this.loadLast(t));let i=this.C.music_device?this.lastPlayed:null,s=e?e.attributes:{},n=i?i.title:String(s.media_title||""),a=i?i.artist:String(s.media_artist||""),r=i?this.artFor(i.title,i.artist):e&&e.state==="paused"&&s.entity_picture?String(s.entity_picture):"",d=()=>{this.log("music","tap"),i?this.playAgain(i):this.mediaCmd("media_play")},o=n.replace(/\s*\(feat\..*?\)/i,"");return p`<div class="ed edmusic"><span class="edlb">${n?"Recently played":"Music"}</span>
<b class="edserif edmtitle">${o||"Nothing yet"}</b>
<div class="edrow">${r?p`<img src=${r} alt="" referrerpolicy="no-referrer">`:p`<span class="edcover" aria-hidden="true"><i>${o}</i></span>`}<span class="edmt"><span title=${[n,a].filter(Boolean).join(" \xB7 ")}>${n?a||"Play again":"Say \u201CHey Luna, play\u2026\u201D"}</span></span>
${n?p`<button type="button" class="edplay" aria-busy=${this.cmds.busy("music")?"true":"false"} aria-label=${"Play "+o+(a?" by "+a:"")+" again"} @click=${d}><svg viewBox="0 0 12 14" aria-hidden="true"><path d="M2 1.5v11l9-5.5z" fill="currentColor"></path></svg></button>`:m}</div>${this.cmdNote("music","dark")}</div>`}smokeProbes(){let t=this.C.smoke,e=this.S("input_datetime.smoke_started"),i=e?Number(e.attributes.timestamp):NaN,s=isFinite(i)&&i>0?i*1e3:NaN;return t.probes.map((n,a)=>{let r=this.S(n),d=r?.attributes||{},o=String(d.food||this.S("input_text.smoke_probe_"+(a+1)+"_food")?.state||""),h=!!o&&!["unknown","unavailable"].includes(o),g=r?parseFloat(r.state):NaN,u=r?Date.parse(r.last_updated||r.last_changed||""):NaN,f=r&&!isFinite(g)?Date.parse(r.last_changed||""):NaN,b=!isFinite(g)&&isFinite(s)&&isFinite(f)&&f<s;return{id:n,n:a+1,food:h?o:"Probe "+(a+1),short:h?er(o):"Probe "+(a+1),rate:Number(d.rate),kind:String(d.kind||(/^(smoker|pit|grill)$/i.test(o)?"smoker":"food")),v:g,target:Number(d.target)||0,age:isFinite(u)?Math.max(0,this.now-u):NaN,eta:Number(d.eta_min),flat:!!d.flat,reading:isFinite(g),named:h&&!b}}).filter(n=>n.reading||n.named)}edSmoker(){let t=this.C.smoke,e=this.smokeProbes(),i=e.find(_=>_.kind==="smoker"),s=e.filter(_=>_.kind!=="smoker"),n=this.S("input_datetime.smoke_started"),a=n?Number(n.attributes.timestamp):NaN,r=isFinite(a)&&a>0?a*1e3:n&&n.state&&!["unknown","unavailable"].includes(n.state)?Date.parse(n.state.replace(" ","T")):NaN,d=isFinite(r)?Math.max(0,Math.round((this.now-r)/6e4)):NaN,o=_=>_>=60?Math.floor(_/60)+"h "+L(_%60)+"m":Math.round(_)+" min",h=3*6e4,g=_=>_.reading&&isFinite(_.age)&&_.age>h,u=_=>{let $=Math.round(_.age/6e4);return $<60?$+" min ago":Math.floor($/60)+" h "+$%60+" min ago"},f=s.filter(_=>_.reading&&!g(_)&&_.target>0&&_.v>=_.target),b=e.filter(_=>!_.reading),k=f[0]||s.filter(_=>_.reading&&_.target).sort((_,$)=>$.v/$.target-_.v/_.target)[0]||s.find(_=>_.reading),y=!!k&&g(k),x=_=>_.short.toLowerCase(),w=f.length?[ne(f[0].short)+" reached",f[0].target+"\xB0."]:k&&y?[ne(k.short)+" last read",Math.round(k.v)+"\xB0."]:k?[ne(k.short)+" at",Math.round(k.v)+"\xB0."]:i&&i.reading?["Smoker at",Math.round(i.v)+"\xB0."]:["Waiting for","the Inkbird."],v=f.length?"That's the target you set. Check it with a thermometer before you pull it.":k&&y?"That reading is "+u(k)+", so there's no time estimate. Check the Inkbird and its connection.":k&&k.target?"Target "+k.target+"\xB0"+(k.flat?" \xB7 holding steady (the stall), so no time estimate":isFinite(k.eta)&&k.eta>0?" \xB7 roughly "+o(k.eta)+" at the last hour's pace":""):k?"No target set for it.":i&&i.reading?"Plug a probe into the food and it shows up here.":"No probe is reading yet.",C=!!i&&g(i);return p`<button type="button" class=${"ed edsmoke"+(f.length?" done":"")+(b.length||C||y?" warn":"")} aria-label="Smoker: open the smoking page" @click=${()=>this.open("smoker",()=>t.path&&this.navigate(t.path))}>
<svg class="edwisp" viewBox="0 0 120 200" aria-hidden="true">${A`${[22,60,98].map((_,$)=>A`<path d=${`M${_} 210 C${_-16} 160 ${_+18} 120 ${_} 76 C${_-12} 46 ${_+8} 24 ${_} -6`} fill="none" stroke="#FFE7CF" stroke-opacity=${.09-$*.02} stroke-width=${9-$*2} stroke-linecap="round"></path>`)}`}</svg>
<span class="edeb">The smoker${isFinite(d)?" \xB7 "+o(d)+" in":""}</span>
${this.edH(w[0],w[1],"edh",!0)}
<p class="eds">${v}</p>
${C?p`<div class="edstale" role="status"><b>Smoker ${Math.round(i.v)}° · last known</b><span>Updated ${u(i)}${i.target?" \xB7 target "+i.target+"\xB0":""} · check the connection</span></div>`:i&&!i.reading?p`<div class="edstale" role="status"><b>Smoker probe not reading</b><span>Check the probe and the Inkbird</span></div>`:m}
<div class="edprobes" role="list">${s.map(_=>{let $=_.reading&&_.target?Math.max(0,Math.min(1,(_.v-40)/(_.target-40))):0,S=_.reading&&!g(_)&&_.target>0&&_.v>=_.target;return p`<div role="listitem" class=${"edprobe"+(S?" fin":"")+(_.reading?g(_)?" stale":"":" lost")} aria-label=${_.food+": "+(_.reading?Math.round(_.v)+"\xB0"+(g(_)?", last known, "+u(_):"")+(_.target?", target "+_.target+"\xB0":""):"probe not reading")}>
<span class="edpn" title=${_.food}>${_.short}</span>
${_.reading?p`<b class=${"num"+(g(_)?" old":"")}>${Math.round(_.v)}°${g(_)?p`<small> last known</small>`:m}</b>`:p`<b class="edpl">Not reading</b>`}
${_.reading&&_.target?p`<span class="edtrack" aria-hidden="true"><i style=${"width: "+$*100+"%"}></i><b style="left: 100%"></b></span>`:p`<span></span>`}
<span class="edpt">${_.reading?g(_)?"Updated "+u(_)+" \xB7 check the connection":S?"Reached your "+_.target+"\xB0 target":(_.target?"target "+_.target+"\xB0":"no target")+(_.flat?" \xB7 holding steady":isFinite(_.rate)&&Math.abs(_.rate)>=1?" \xB7 "+(_.rate>0?"rising ":"falling ")+Math.round(Math.abs(_.rate))+"\xB0/hr":""):"Check the probe and the Inkbird"}</span></div>`})}</div>
<div class="edfoot"><span>${i?i.reading&&!C?"Smoker "+Math.round(i.v)+"\xB0"+(i.target?" \xB7 target "+i.target+"\xB0":""):"Smoker: see above":"No smoker probe set"}${isFinite(r)?" \xB7 started "+z(new Date(r)):""}</span><span class="edlink">Smoking page ›</span></div></button>`}isDelivered(t){let e=(t.title+" "+(t.detail||"")).toLowerCase();return/:\s*delivered\b/.test(t.title.toLowerCase())||/\b(delivered|dropped off|left at|left your order)\b|delivery is complete|order (is )?complete|thanks for using/.test(e)&&!/\b(will be|to be|being|should be|expected to be) delivered\b/.test(e)}edDeliveries(){let t=this.deliveries();if(t.length===1)return this.edDeliveryHero(t[0]);let e=t.filter(d=>this.isDelivered(d)),i=t.filter(d=>!this.isDelivered(d)),s=t.length?e.length?i.length?"Deliveries \xB7 "+t.length:"Delivered \xB7 "+e.length:"On the way \xB7 "+i.length:"Deliveries",n=d=>d===1?"One":d===2?"Two":String(d),a=t.length?t.length===1?(d=>{let o=(d.detail.match(/order from (.{2,50}?)(?:\s+(?:is|has|was|will)\b|[.,]|$)/i)||d.detail.match(/your (.{2,60}?) order/i)||[])[1]||"",h=(d.title.match(/arriving (.+?)\.?$/i)||[])[1]||"";return this.edH(o?o+(e.length?" is here.":h?", arriving "+h+".":" is on the way."):(e.length?"Delivered: ":"On the way: ")+d.title.replace(/^[^:]*:\s*/,"").replace(/\.$/,"")+".","","edh sm")})(t[0]):e.length&&i.length?this.edH(n(i.length)+" on the way,",n(e.length).toLowerCase()+" delivered.","edh",!0):e.length?this.edH(n(e.length)+" deliveries","delivered.","edh",!0):this.edH(n(i.length)+" deliveries","on the way.","edh",!0):this.edH("Nothing on the way.","","edh sm"),r=d=>{let o=this.isDelivered(d),h="feed:"+d.uid,g=(u,f)=>{this.log("deliveries","tap"),this.act(h,u,f,"todo","update_item",{item:d.uid,status:"completed"},{entity_id:this.C.feed_list},{fail:"Couldn't update the list",retry:!0})};return p`<div role="listitem" class=${"eddrow"+(o?" in":"")}><span class="edtx"><b title=${d.title}>${d.title}</b>${d.detail?p`<span title=${d.detail}>${d.detail}</span>`:m}</span>
<span class="edacts">${!o&&d.open?p`<button type="button" class="edbtn2" @click=${()=>{this.log("deliveries","open"),window.open(d.open,"_blank","noopener")}}>Live map</button>`:m}${o?p`<button type="button" class="edpill" ?disabled=${this.cmds.busy(h)} aria-label=${"Got it: clear "+d.title} @click=${()=>g("Clearing it","Cleared")}>Got it</button>`:p`<button type="button" class="edbtn2" ?disabled=${this.cmds.busy(h)} aria-label=${"It's here: mark "+d.title+" as received"} @click=${()=>g("Marking it received","Marked received")}>It's here</button>`}</span>
${this.cmds.get(h)?this.cmdNote(h):m}</div>`};return p`<div class="ed eddel">${this.edParcel()}
<span class="edeb">${s}</span>
${a}
<div class="eddrows" role="list">${i.concat(e).map(r)}</div></div>`}edDeliveryHero(t){let e=t.title.split(":")[0].trim()||"Delivery",i=/grubhub/i.test(e)?"gh":/doordash/i.test(e)?"dd":/instacart/i.test(e)?"ic":"gen",s=(t.detail.match(/order from (.{2,50}?)(?:\s+(?:is|has|was|will)\b|[.,]|$)/i)||t.detail.match(/your (.{2,60}?) order/i)||[])[1]||"",n=i==="ic",a=this.isDelivered(t),r="feed:"+t.uid,d=(t.title+" "+t.detail).toLowerCase(),o=a?3:/on (its|the) way|picked up|heading (to|your)|driver|dasher|out for delivery|almost there|nearby|minutes? away/.test(d)?2:!n||/shopping|shopped|shopper|replac|substitut|out of stock|checking out|checked out/.test(d)?1:0,h=(t.title.match(/arriving (.+?)\.?$/i)||[])[1]||"",g=($,S)=>{let[E,B]=$.split(":").map(Number),I=new Date(this.now);return I.setHours(E%12+(/p/i.test(S)?12:0),B||0,0,0),I.getTime()},u=h.match(/(\d{1,2}:\d{2})\s*(?:(AM|PM))?(?:\s*[–-]\s*(\d{1,2}:\d{2}))?\s*(AM|PM)?/i),f=u?g(u[1],u[2]||u[4]||"PM"):NaN,b=u&&u[3]?g(u[3],u[4]||"PM"):f,k=isFinite(f)?Math.round((f-this.now)/6e4):NaN,y=a?"It's here":isFinite(k)?k>1?String(k):this.now<=b?"Due now":"Late":o>=2?"On its way":n?o?"Shopping":"Ordered":"Being made",x=!a&&isFinite(k)&&k>1?"min":"",w=!a&&isFinite(b)&&this.now>b,v=a?s?s+" was delivered.":"Your order was delivered.":w?"Was due "+h+" \xB7 no newer time yet":h?"Arriving "+h:"No arrival time yet",C=["Ordered",n?"Shopping":"Being made","On the way","Delivered"],_=($,S)=>{this.log("deliveries","tap"),this.act(r,$,S,"todo","update_item",{item:t.uid,status:"completed"},{entity_id:this.C.feed_list},{fail:"Couldn't update the list",retry:!0})};return p`<div class=${"ed eddel dhero "+i+(a?" in":"")}>
<svg class="dbag" viewBox="0 0 120 120" aria-hidden="true">${A`<path d="M30 46 H90 L84 108 H36 Z" fill="currentColor" opacity=".16"></path><path d="M44 46 V36 a16 16 0 0 1 32 0 V46" fill="none" stroke="currentColor" stroke-width="5" opacity=".16"></path><path d="M50 20 q-6 -8 0 -14 M60 22 q-6 -9 0 -17 M70 20 q-6 -8 0 -14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity=".22"></path>`}</svg>
<div class="dtop"><span class="dapp">${e}</span><span class="dplace" title=${s}>${s||"Your order"}</span></div>
<div class="dmain"><b class="dbig">${y}</b>${x?p`<span class="dunit">${x}</span>`:m}<span class="dsub">${v}</span></div>
<div class="dsteps" role="list" aria-label=${"Order status: "+C[o]}>${C.map(($,S)=>p`<span role="listitem" class=${S<o?"dk":S===o?"dn":""}><i></i>${$}</span>`)}</div>
<div class="dacts">${!a&&t.open?p`<button type="button" class="dbtn solid" @click=${()=>{this.log("deliveries","open"),window.open(t.open,"_blank","noopener")}}>${n?"Track order":"Live map"}</button>`:m}${a?p`<button type="button" class="dbtn solid" ?disabled=${this.cmds.busy(r)} @click=${()=>_("Clearing it","Cleared")}>Got it</button>`:p`<button type="button" class="dbtn" ?disabled=${this.cmds.busy(r)} @click=${()=>_("Marking it received","Marked received")}>It's here</button>`}</div>
${this.cmds.get(r)?this.cmdNote(r):m}</div>`}edParcel(){return p`<svg class="edparcel" viewBox="0 0 120 100" aria-hidden="true">${A`<path d="M20 34 L60 16 L100 34 L100 78 L60 96 L20 78 Z" fill="#E9C99D"></path><path d="M20 34 L60 52 L100 34" fill="none" stroke="#C99A69" stroke-width="2"></path><path d="M60 52 V96" stroke="#C99A69" stroke-width="2"></path><path d="M40 25 L80 43 V58" fill="none" stroke="#F6E6CC" stroke-width="7"></path>`}</svg>`}edDinners(){let t=this.dinners(),e=t.find(r=>this.dayWord(r.day)==="Tonight"),i=t.find(r=>this.dayWord(r.day)==="Tomorrow"),s=i&&/thaw|soak|marinat|brine|overnight|defrost/i.test(i.notes)?i.notes:"",n=t.filter(r=>r!==e).slice(0,4),a=r=>{this.log("dinners","open"),r.url?window.open(r.url,"_blank","noopener"):this.openStory("dinners")};return p`<div class="ed eddin2">${this.edPot()}
<span class="edeb">Dinners${e?" \xB7 tonight":""}</span>
${e?this.edH("Tonight:",e.title+".","edh",!0):this.edH("Nothing planned","tonight.","edh sm")}
${e&&e.notes?p`<p class="eds">${e.notes}</p>`:m}
${s?p`<p class="edprep"><b>For tomorrow</b> ${s}</p>`:m}
<div class="eddlist" role="list">${n.map(r=>p`<button type="button" role="listitem" class="eddl" @click=${()=>a(r)}><i>${this.dayWord(r.day)}</i><span title=${r.title}>${r.title}</span>${r.url?p`<u>Recipe ›</u>`:m}</button>`)}</div>
<div class="edfoot">${e&&e.url?p`<button type="button" class="edpill" @click=${()=>a(e)}>Tonight's recipe</button>`:p`<span>${t.length?t.length+(t.length===1?" dinner":" dinners")+" planned":"Plan dinners by asking Pik"}</span>`}<button type="button" class="edlink" @click=${()=>this.openStory("dinners")}>The week's dinners ›</button></div></div>`}edPot(){return p`<svg class="edpot" viewBox="0 0 140 110" aria-hidden="true">${A`<path d="M30 52 H110 V78 Q110 98 90 98 H50 Q30 98 30 78 Z" fill="#C8644A"></path><rect x="24" y="46" width="92" height="9" rx="4.5" fill="#E2896B"></rect><path d="M30 60 H14 M110 60 H126" stroke="#C8644A" stroke-width="6" stroke-linecap="round"></path><path d="M58 38 C52 28 64 22 58 10 M78 38 C72 28 84 22 78 10" fill="none" stroke="#F7D9C4" stroke-width="3" stroke-linecap="round" opacity=".7"></path>`}</svg>`}edStrip(t){if(t==="cellar"){let{w:e,dfi:i,kind:s}=this.edCellarPick(),n=a=>a.replace(/^(19|20)\d\d\s+/,"");return p`<button type="button" class="ed edstrip edwine" aria-label="Cellar: open the wine list" @click=${()=>this.open("cellar",()=>this.C.cellar&&this.C.cellar.path&&this.navigate(this.C.cellar.path))}>
<span class="edarch sm">${e&&e.image?p`<img src=${e.image} alt="" referrerpolicy="no-referrer" style=${St(e.image)}>`:e?pt(e,48):m}</span>
<span class="edstx"><span class="edeb">From the cellar</span><b class="edserif">${i?"A "+s+" worth opening.":"From the cellar."}</b><span>${e?n(e.name):""}</span></span><i class="edchev" aria-hidden="true">›</i></button>`}if(t==="hikes"){let e=this.hikes().filter(i=>!i.done);return p`<button type="button" class="ed edstrip edhike" aria-label="Hikes: open the trails" @click=${()=>this.openStory("hikes")}>
<svg class="edmtn" viewBox="0 0 48 32" aria-hidden="true">${A`<path d="M2 30L16 10L24 20L32 8L46 30Z" fill="rgba(90,60,40,.18)"></path><path d="M2 30L16 10L24 20L32 8L46 30" fill="none" stroke="#5A3C2A" stroke-width="1.6" stroke-linejoin="round"></path>`}</svg>
<span class="edstx"><span class="edeb">Hikes</span><b class="edserif">${e.length>1?e.length+" trails picked for the weekend":"A trail for the weekend"}</b><span>${e.map(i=>i.name.replace(/\s+Trail$/i,"")).slice(0,2).join(" \xB7 ")}</span></span><i class="edchev" aria-hidden="true">›</i></button>`}if(t==="dinners"){let e=this.dinners()[0];return p`<button type="button" class="ed edstrip eddin" @click=${()=>this.openStory("dinners")}><span class="edstx"><span class="edeb">Dinners</span><b class="edserif">${e?this.dayWord(e.day)+": "+e.title:"Dinners this week"}</b></span><i class="edchev" aria-hidden="true">›</i></button>`}return this.edAhead()}hyStrip(t){let e=p`<i class="hyx" aria-hidden="true">›</i>`;if(t==="cellar"){let n=this.wines(),a=this.drinkFirstInfo(),r=a&&n.find(o=>o.name===a.name)||n[0],d=o=>o.replace(/^(19|20)\d\d\s+/,"");return p`<button type="button" class="hys s-cellar" @click=${()=>this.open("cellar",()=>this.C.cellar&&this.C.cellar.path&&this.navigate(this.C.cellar.path))}>
<span class="hyart arch">${r&&r.image?p`<img src=${r.image} alt="" referrerpolicy="no-referrer" style=${St(r.image)}>`:r?pt(r,44):m}</span>
<span class="hytx"><span class="eb">${a?"Open soon":"The cellar"}</span><b>${r?d(r.name):"The cellar"}</b></span>${e}</button>`}if(t==="hikes"){let n=this.hikes().filter(r=>!r.done),a=n[0];return p`<button type="button" class="hys s-hikes" @click=${()=>this.openStory("hikes")}>${Ji()}
<span class="hyart">${a?this.hikeHill(a):m}</span>
<span class="hytx"><span class="eb">${H("hikes")}${n.length>1?n.length+" hikes":"Hike"}</span><b>${a?a.name.replace(/\s+Trail$/i,"")+(a.miles?" \xB7 "+a.miles+" mi":""):""}</b></span>${e}</button>`}if(t==="dinners"){let a=this.dinners()[0];return p`<button type="button" class="hys s-dinners" @click=${()=>this.openStory("dinners")}>
<span class="hyart">${H("plans",22)}</span><span class="hytx"><span class="eb">Dinners</span><b>${a?this.dayWord(a.day)+": "+a.title:""}</b></span>${e}</button>`}let i=this.tripAhead(),s=rt(i.e.summary+`
`+(i.e.description||"")).slice(-1)[0];return p`<button type="button" class="hys s-ahead" @click=${()=>this.flash((s?s.city+" \xB7 ":"")+z(new Date(i.dep))+" departure")}>
<span class="hyart plane">${H("trip",24)}</span>
<span class="hytx"><span class="eb">${this.tripAheadWord()}${s?" \xB7 "+s.city:""}</span><b>Leave at ${z(new Date(i.dep-36e5))}</b></span>${e}</button>`}houseTile(t,e,i){if(t==="timers")return this.timersTile(i);if(t==="smoker")return this.smokeTile();if(t==="deliveries")return this.deliveriesTile();if(t==="outside")return this.outside().length?this.outsideTile():this.weatherTile();if(t==="inside")return this.insideTile();if(t==="lights")return this.lightsTile();if(t==="energy"&&e){this.tsize="S";let s=this.energyTile(e);return this.tsize="W",s}return t==="music"?this.musicTile():p``}weatherTile(){let t=this.S(this.C.weather),e=t?t.state:"",i=this.S("sun.sun")?.state==="below_horizon",s=/rain|pour|lightning/.test(e)?"rain":/snow|hail/.test(e)?"snow":/cloud|fog/.test(e)?"cloud":i?"night":"sun",n=t?t.attributes:{},a=this.low,r=this.hours(14).filter(d=>d.t>this.now).filter((d,o)=>o%2===1).slice(0,5);return p`<button type="button" class=${"tile wtile "+s+(i?" dark":"")} @click=${()=>t&&this.moreInfo(this.C.weather)}>
<svg class="wart" viewBox="0 0 120 90" aria-hidden="true">${s==="sun"?A`<circle cx="86" cy="30" r="17" fill="#FFD48A"></circle><circle cx="86" cy="30" r="26" fill="#FFD48A" opacity=".22"></circle>`:s==="night"?A`<path d="M92 14 a18 18 0 1 0 12 30 a14 14 0 1 1 -12 -30z" fill="#F3E7C6"></path><circle cx="40" cy="20" r="1.4" fill="#F3E7C6"></circle><circle cx="58" cy="10" r="1" fill="#F3E7C6"></circle><circle cx="22" cy="34" r="1.1" fill="#F3E7C6"></circle>`:A`<ellipse cx="78" cy="34" rx="30" ry="14" fill="#FFFFFF" opacity=".85"></ellipse><ellipse cx="62" cy="40" rx="22" ry="11" fill="#FFFFFF" opacity=".7"></ellipse>${s==="rain"?A`<path d="M60 56 l-4 10 M74 56 l-4 10 M88 56 l-4 10" stroke="#BFD8F2" stroke-width="2.4" stroke-linecap="round"></path>`:s==="snow"?A`<circle cx="60" cy="60" r="2.2" fill="#fff"></circle><circle cx="74" cy="66" r="2.2" fill="#fff"></circle><circle cx="88" cy="60" r="2.2" fill="#fff"></circle>`:m}`}</svg>
<span class="eb">${H("weather")}Outside</span>
<div class="wbig">${this.outTemp()}</div>
<div class="wsub">${this.S(this.C.sun)?.state==="below_horizon"&&/^(sunny|clear-night)$/.test(e)?"Clear":jt(e)}${this.hi!==null?" \xB7 high "+this.hi+"\xB0":""}${a!==null?" \xB7 low "+a+"\xB0":""}${typeof n.wind_speed=="number"&&n.wind_speed>=15?" \xB7 windy":""}</div>
${r.length?p`<div class="whrs">${r.map(d=>p`<span><small>${new Date(d.t).toLocaleTimeString([],{hour:"numeric"}).replace(/\s/g,"").toLowerCase()}</small>${d.temp}°</span>`)}</div>`:m}
</button>`}phLead(){let t=new Date(this.now);t.setHours(0,0,0,0);let e=t.getTime()+864e5;return this.calEvents.filter(i=>/T/.test(i.start)&&ft(i)>this.now&&P(i)<e).sort((i,s)=>P(i)-P(s))[0]||null}phLeadCard(t){let e=P(t),i=Math.round((e-this.now)/6e4),s=e<=this.now?"Now \xB7 until "+z(new Date(ft(t))):i<60?"In "+Math.max(1,i)+" min":i<180?"In "+Math.floor(i/60)+" h"+(i%60?" "+i%60+" min":""):"Later today",n=it(t),a=n==="both"?"Both":n?this.person(n)?.name||ne(n):"Unassigned",r=t.location?t.location.split(",")[0]:"";return p`<button type="button" class=${"ed phlead"+(i<=30?" soon":"")} aria-label=${"Up next, "+s+": "+t.summary+" at "+z(new Date(e))+", "+a+(r?", "+r:"")+". Open the whole day"} @click=${()=>this.openStory("day")}>
<span class="edeb">Up next · ${s}</span>
<b class="phltime num">${z(new Date(e))}</b>
<span class="phlwhat">${t.summary}</span>
<span class="phlmeta"><span><i class=${"pdot"+(n?"":" unk")} style=${n?"background: "+this.colorFor(n):""} aria-hidden="true"></i>${a}</span>${r?p`<span>${r}</span>`:m}<span class="phlgo">View the day ›</span></span></button>`}phSummary(t){if(t==="trip"){let e=this.trip();if(!e)return null;let i=e.leave||e.dep-36e5,s=li(e.e.summary+`
`+(e.e.description||"")).slice(-1)[0];return{cls:"edtrip",eb:Wt(e.e.start,this.now).replace(/\s+\d.*$/,"")+(s?" \xB7 "+s.city:""),line:"Leave at "+z(new Date(i)),sub:"One hour before takeoff",urgent:i-this.now<3*36e5}}if(t==="plants"){let e=this.groups(),i=e.filter(n=>n.dry),s=e.filter(n=>n.state==="offline");return i.length?{cls:"edplant",eb:"The indoor garden",line:i.length===1?"Check the "+i[0].room.toLowerCase():i.length+" groups to check",sub:s.length?s.length+(s.length===1?" sensor":" sensors")+" not reporting":"Their sensors read below the line",urgent:!1}:null}if(t==="smoker"){let e=this.smokeProbes(),i=e.filter(r=>r.kind!=="smoker"&&r.reading),s=e.some(r=>r.reading&&isFinite(r.age)&&r.age>3*6e4),n=e.some(r=>!r.reading),a=i[0];return{cls:"edsmoke",eb:"The smoker",line:a?ne(a.short)+" "+(isFinite(a.age)&&a.age>3*6e4?"last read ":"at ")+Math.round(a.v)+"\xB0":"Waiting for the Inkbird",sub:n?"A probe isn't reading":s?"A reading is out of date":a&&a.target?"Target "+a.target+"\xB0":"",urgent:n||s||i.some(r=>r.target&&r.v>=r.target)}}if(t==="deliveries"){let e=this.deliveries();if(!e.length)return null;let i=e.filter(n=>this.isDelivered(n)).length,s=e.length-i;return{cls:"eddel",eb:i&&s?"Deliveries \xB7 "+e.length:i?"Delivered":"On the way",line:i&&s?s+" on the way, "+i+" delivered":i?i===1?"One delivered":i+" delivered":s===1?"One on the way":s+" on the way",sub:e[0].detail||"",urgent:!1}}if(t==="dinners"){let e=this.dinners().find(i=>this.dayWord(i.day)==="Tonight");return{cls:"eddin2",eb:"Dinners",line:e?"Tonight: "+e.title:"Nothing planned tonight",sub:e&&e.notes?e.notes:"",urgent:!1}}if(t==="hikes"){let e=this.hikes().filter(i=>!i.done);return e.length?{cls:"edhike",eb:"The outdoors",line:e.length===1?e[0].name.replace(/\s+Trail$/i,""):e.length+" trails to try",sub:"",urgent:!1}:null}return null}phoneEd(){let t=new Date(this.now);this._accents=0;let e=this.C.people||[],i=this.phLead(),s=this.today().filter(x=>!i||x.key!==i.start+i.summary),n=this.feed().slice(0,10),a=this.moments(),r=this.energy(),d=this.hyPlan(!1),o=this.C.echo&&this.S(this.C.echo.media_player),h=this.rules().filter(x=>x.state==="suggested").length,g=d.feat.filter(x=>x!=="week"&&x!=="ahead"),u=["hikes","dinners"].filter(x=>!g.includes(x)&&(x==="hikes"?this.hikes().some(w=>!w.done):this.dinners().length>0)),f=g.concat(u),b=[...f,"plants","energy","outside","deliveries"],k=x=>x==="trip"?this.edTrip(!1):x==="plants"?this.edPlants(!0,!0):x==="hikes"?this.edHikes():x==="smoker"?this.edSmoker():x==="deliveries"?this.edDeliveries():x==="dinners"?this.edDinners():p``,y=x=>{let w=this.phSummary(x);if(!w)return x==="cellar"?p`<div class="ph-ed">${this.edStrip("cellar")}</div>`:p``;let v=w.urgent||this.phOpen.has(x),C=()=>{this.phOpen.has(x)?this.phOpen.delete(x):this.phOpen.add(x),this.requestUpdate()};return v?p`<div class=${"ph-ed pf-"+x}>${k(x)}</div>${w.urgent?m:p`<button type="button" class="phless" @click=${C} aria-expanded="true">Show less</button>`}`:p`<button type="button" class=${"ed phsum "+w.cls} aria-expanded="false" aria-label=${w.eb+": "+w.line+(w.sub?". "+w.sub:"")+". Show details"} @click=${C}>
<span class="edeb">${w.eb}</span><span class="phsl"><b>${w.line}</b><i aria-hidden="true">›</i></span>${w.sub?p`<span class="phss">${w.sub}</span>`:m}</button>`};return p`<div class="phonewrap phed">
<div class="ph-top">
<div class="halo ph-halo"><button type="button" class="pikbtn pik p-rest" aria-label="Pik">${at("Pik")}</button></div>
<div style="min-width: 0"><div class="ph-clock">${se(t)}<small>${t.toLocaleTimeString([],{hour:"numeric"}).replace(/^\d+\s?/,"")}</small> <span>${t.toLocaleDateString([],{weekday:"short",month:"short",day:"numeric"})}</span></div>
<div class="wxl">${this.outTemp()} ${this.wxWord().toLowerCase()}${this.hi!==null?", high "+this.hi:""}</div></div>
</div>
${a.map(x=>this.banner(x))}
${i?this.phLeadCard(i):m}
<div class="bubble ph-bub"><div class="who"><span>A word from Pik</span></div><div class="line">${this.headline()}</div>${this.weekNote()}</div>
${f.map(y)}
${this.nowPanel(s,n,b,i?"Later today":"Up next")}
<div class="ph-lbl">The house</div>
<div class="ph-edgrid">
${this.S(this.C.thermostat)?p`<div class="ph-ed half">${this.edInside()}</div>`:m}
${this.S(this.C.weather)?p`<div class="ph-ed half">${this.edOutside()}</div>`:m}
${!f.includes("plants")&&this.groups().length?p`<div class="ph-ed full">${this.edPlants()}</div>`:m}
${r?p`<div class="ph-ed full">${this.edEnergy(r)}</div>`:m}
${(this.C.lights||[]).length?p`<div class="ph-ed half">${this.edLights()}</div>`:m}
${o?p`<div class="ph-ed half">${this.edMusic()}</div>`:m}
</div>
${this.calEvents.length||this.cellarItems.length?p`<div class="ph-lbl">Coming up</div>`:m}
${this.calEvents.length?p`<div class="ph-ed full">${this.edWeek()}</div>`:m}
${this.cellarItems.length&&!f.includes("cellar")?p`<div class="ph-ed full">${this.edStrip("cellar")}</div>`:m}
<div style="display: flex; justify-content: center; padding: 10px 0 22px"><button type="button" class="chip" @click=${()=>{this.sheet="notes",this.requestUpdate()}}>Pik's notes${h?p` <b style="color: var(--clay)">· ${h} new</b>`:m}</button></div>
</div>`}phoneLayer(){if(this.hy)return this.phoneEd();let t=new Date(this.now),e=this.C.people||[],i=this.today(),s=this.feed().filter(v=>v.cat!=="package"&&!this.isDelivery(v)).slice(0,10),n=this.moments(),a=this.energy(),r=mt(this.H,this.C.timers||12),d=this.C.echo&&this.S(this.C.echo.media_player),o=!!this.C.smoke&&this.S(this.C.smoke.active)?.state==="on",h=[{id:"timers",show:r.length>0},{id:"smoker",show:o},{id:"deliveries",show:this.deliveries().length>0},{id:"outside",show:!!this.S(this.C.weather)},{id:"inside",show:!!this.S(this.C.thermostat)},{id:"plants",show:this.groups().length>0},{id:"lights",show:(this.C.lights||[]).length>0},{id:"energy",show:!!a},{id:"music",show:!!d}],g=[{id:"trip",score:this.tripScore(),body:()=>this.tripTile()},{id:"dinners",score:this.dinnersScore(),body:()=>this.dinnersTile()},{id:"hikes",score:this.hikes().length?this.rank("hikes",.9+this.hikeBoost()):-99,body:()=>this.hikesTile()},{id:"cellar",score:this.cellarItems.length?this.rank("cellar",1+(this.dayPart==="evening"?1:0)):-99,body:()=>this.cellarTile()}],u=h.filter(v=>v.show).map(v=>v.id),f=g.filter(v=>v.score>-50).sort((v,C)=>C.score-v.score),b=u.map(v=>({id:v})).concat(f.map(v=>({id:v.id}))),k=this.rules().filter(v=>v.state==="suggested").length,y=this.trip(),x=f.find(v=>v.id==="trip"&&!!y&&y.dep-this.now<36*36e5||v.id==="dinners"&&v.score>=5),w=f.filter(v=>v!==x);return p`<div class="phonewrap">
<div class="ph-top">
<div class="halo ph-halo"><button type="button" class="pikbtn pik p-rest" aria-label="Pik">${at("Pik")}</button></div>
<div style="min-width: 0"><div class="ph-clock">${se(t)} <span>${t.toLocaleDateString([],{weekday:"short",month:"short",day:"numeric"})}</span></div>
<div class="wxl">${this.outTemp()} ${this.wxWord().toLowerCase()}${this.hi!==null?", high "+this.hi:""}${this.S(this.C.thermostat)?" \xB7 "+Math.round(Number(this.S(this.C.thermostat).attributes.current_temperature||0))+"\xB0 inside":""}</div></div>
</div>
<div class="bubble ph-bub"><div class="who"><span>Pik</span></div><div class="line">${this.headline()}</div>${this.weekNote()}</div>
${n.map(v=>this.banner(v))}
${x?p`<div class="ph-feat">${x.body()}</div>`:m}
${this.nowPanel(i,s,b.map(v=>v.id))}
<div class="ph-lbl">The house</div>
<div class=${"ph-grid"+(u.filter(v=>["outside","inside","plants","lights","energy"].includes(v)).length%2?" odd":"")}>${u.map(v=>this.phCard(v,a,r))}</div>
${w.length?p`<div class="ph-lbl">Plans and picks</div>
<div class="ph-row">${w.map(v=>p`<div class="ph-card">${v.body()}</div>`)}</div>`:m}
<div style="display: flex; justify-content: center; padding: 4px 0 18px"><button type="button" class="chip" @click=${()=>{this.sheet="notes",this.requestUpdate()}}>Pik's notes${k?p` <b style="color: var(--clay)">· ${k} new</b>`:m}</button></div>
</div>`}get lite(){let t=null;try{t=localStorage.getItem("pik-lite")}catch{}return t==="1"}setLite(t){try{localStorage.setItem("pik-lite",t?"1":"0")}catch{}this.flash(t?"Simpler effects on for this screen":"Full effects on for this screen"),this.requestUpdate()}render(){if(this.toggleAttribute("lite",this.lite),this.narrow&&this.H)return p`<div class="root phone" @keydown=${this.onKey} @pointerdown=${()=>{this.touched=Date.now()}}>${this.phoneLayer()}
${this.pinned?this.phoneStory():m}
${this.sheet==="energy"?this.energySheet():m}
${this.sheet==="notes"?this.notesSheet():m}
${this.sheet==="lights"?this.lightsSheet():m}
${this.sheet==="tonal"?this.tonalSheet():m}
${this.toast?p`<div class="toast" role="status">${this.toast}</div>`:m}${this.cmdToast()}${this.offlineBar()}</div>`;if(!this.H)return p`<div class="root"><div class="empty" style="padding: 60px">Waiting for Home Assistant…</div></div>`;let t=this.moments(),e=t[0],i;if(e)i=e.body();else if(this.layer==="ambient"){let s=this.pinned?this.stories(!0).find(a=>a.id===this.pinned):void 0,n=s?[s]:this.stories();if(!n.length)i=this.homeLayer();else{let a=s?0:this.storyAt0(n),r=n[a],d=["energy","cellar","night","trail","music"].includes(r.theme);i=p`<div class="amb" style=${"background: "+({morning:"linear-gradient(180deg, #F7E3C8 0%, #F3EADD 70%)",energy:"#0F1720",garden:"#EEF0E4",cellar:"radial-gradient(ellipse at 70% 30%, #4A2A22 0%, #2B1A16 55%, #1C110E 100%)",night:"radial-gradient(ellipse at 30% 20%, #26305A 0%, #1B2240 45%, #121730 100%)",music:"#17131F",trail:"linear-gradient(180deg, #F2C48D 0%, #D98E5B 38%, #6E5A6B 70%, #2E3340 100%)"}[r.theme]||"#F3EADD")} @click=${()=>this.wake()}>${r.render()}${r.id!=="night"?this.sfoot(n,a,d):m}</div>`}}else i=this.homeLayer();return p`<div class="root" @keydown=${this.onKey} @pointerdown=${()=>{this.touched=Date.now()}}>
${i}
${e?p`<button type="button" class=${"mexit"+(["leave","storm","doorbell"].includes(e.kind)?" light":"")} @click=${()=>this.dismissMoment(e)} aria-label="Back to home">Home <span aria-hidden="true">×</span></button>`:m}
${e&&t.length>1?p`<div class=${"mqueue"+(["leave","storm","doorbell"].includes(e.kind)?" light":"")} role="status">Also waiting: ${t.slice(1,4).map(s=>ir[s.kind]||s.kind).join(" \xB7 ")}</div>`:m}
${e&&e.kind!=="cooking"?this.voiceBubble():m}
${!e&&this.sheet==="energy"?this.energySheet():m}
${!e&&this.sheet==="notes"?this.notesSheet():m}
${!e&&this.sheet==="lights"?this.lightsSheet():m}
${!e&&this.sheet==="tonal"?this.tonalSheet():m}
${this.toast?p`<div class="toast" role="status">${this.toast}</div>`:m}${this.cmdToast()}${this.offlineBar()}
</div>`}offlineBar(){if(!this.H||this.H.connected!==!1)return m;let t=Math.max(0,Math.round((Date.now()-this._seenAt)/6e4));return p`<div class="offbar" role="alert"><i class="cmdspin" aria-hidden="true"></i><span>Reconnecting to the house. What you see is from ${t<1?"just now":z(new Date(this._seenAt))}; controls are paused.</span></div>`}};W.styles=[cn,Ws],W.DOT="media_player.tyler_s_2nd_echo_dot",W.DOT_AMP="media_player.tyler_s_2nd_echo_dot_2",W._so=null,W._soAt=0,W._soLoading=!1,W.SO_GOAL=10,W._soSeen=null;var Xi=W;function er(c){let l=c.replace(/\s*\(.*?\)\s*/g," ").split(/,| with | from /i)[0].trim();return l.length>26?l.slice(0,25).replace(/\s+\S*$/,"")+"\u2026":l||c}var ir={storm:"a weather alert",leave:"time to leave",timer:"a kitchen timer",doorbell:"the doorbell",cooking:"a cooking step",weather:"the weather"};function ne(c){return c&&c[0].toUpperCase()+c.slice(1)}var Ae="pik-home-layout",Se=null;function sr(){if(Se!==null)return Se;let c="";try{let l=new URLSearchParams(location.search).get("pik_home");l==="new"||l==="classic"?localStorage.setItem(Ae,l):l==="reset"&&localStorage.removeItem(Ae),c=localStorage.getItem(Ae)||""}catch{}return Se=c==="new"||c==="classic"?c:"",Se}function nr(c){try{c?localStorage.setItem(Ae,c):localStorage.removeItem(Ae)}catch{}Se=c}function ar(){if(document.querySelector("link[data-pik-home-fonts]"))return;let c=document.createElement("link");c.rel="stylesheet",c.href=Ka,c.dataset.pikHomeFonts="",document.head.appendChild(c)}if(!customElements.get("pik-home-card")){customElements.define("pik-home-card",Xi);let c=window;c.customCards=c.customCards||[],c.customCards.push({type:"pik-home-card",name:"Pik House system",description:"The kitchen screen: Home, Ambient stories and Moments, and it learns.",preview:!1})}var Dn=[["\xBFQu\xE9 se te antoja?","keh seh teh ahn-TOH-hah","What are you in the mood for?","Deciding on dinner"],["Ya casi llegamos","yah KAH-see yeh-GAH-mohs","We're almost there","In the car"],["\xBFMe pasas la sal?","meh PAH-sahs lah sahl","Can you pass me the salt?","At the table"],["Qu\xE9 rico huele","keh REE-koh WEH-leh","It smells so good","When something's cooking"],["No hay prisa","noh eye PREE-sah","There's no rush","Easing someone's mind"],["\xBFA qu\xE9 hora salimos?","ah keh OH-rah sah-LEE-mohs","What time do we leave?","Before heading out"],["Hace un fr\xEDo tremendo","AH-seh oon FREE-oh treh-MEHN-doh","It's freezing out","A Reno winter morning"],["\xA1Buen provecho!","bwehn proh-VEH-choh","Enjoy your meal!","When food arrives"],["Me da igual","meh dah ee-GWAHL","I don't mind either way","Picking a movie"],["\xBFD\xF3nde dej\xE9 las llaves?","DOHN-deh deh-HEH lahs YAH-vehs","Where did I leave the keys?","Every morning"],["Ahorita vengo","ah-oh-REE-tah VEHN-goh","I'll be right back","Stepping out (Mexico)"],["\xBFMe echas la mano?","meh EH-chahs lah MAH-noh","Can you give me a hand?","Carrying groceries (Mexico)"],["Est\xE1 padr\xEDsimo","ehs-TAH pah-DREE-see-moh","It's awesome","Something great (Mexico)"],["Salud","sah-LOOD","Cheers","Opening a bottle"],["\xBFQu\xE9 onda?","keh OHN-dah","What's up?","Greeting a friend (Mexico)"],["Hay que regar las plantas","eye keh reh-GAHR lahs PLAHN-tahs","We need to water the plants","Around the house"],["Vamos de excursi\xF3n","VAH-mohs deh ex-koor-SYOHN","Let's go on a hike","Weekend plans"],["La cuenta, por favor","lah KWEHN-tah por fah-VOHR","The check, please","At a restaurant"],["\xBFCu\xE1nto cuesta?","KWAHN-toh KWEHS-tah","How much is it?","At the market"],["Estoy muerto de hambre","ehs-TOY MWEHR-toh deh AHM-breh","I'm starving","Before dinner"],["Qu\xE9 flojera","keh floh-HEH-rah","I can't be bothered","A lazy Sunday (Mexico)"],["Con permiso","kohn pehr-MEE-soh","Excuse me (coming through)","Squeezing past someone"],["\xBFMe lo puedes repetir?","meh loh PWEH-dehs reh-peh-TEER","Can you say that again?","When it was too fast"],["M\xE1s despacio, por favor","mahs dehs-PAH-syoh por fah-VOHR","Slower, please","Learning the language"],["Que te vaya bien","keh teh VAH-yah byehn","Have a good one","Saying goodbye"],["Nos vemos al rato","nohs VEH-mohs ahl RAH-toh","See you in a bit","Heading out (Mexico)"],["Est\xE1 nublado","ehs-TAH noo-BLAH-doh","It's cloudy","Looking outside"],["\xBFYa comiste?","yah koh-MEES-teh","Did you eat yet?","Checking in"],["Me encanta esta canci\xF3n","meh ehn-KAHN-tah EHS-tah kahn-SYOHN","I love this song","Music on"],["Abre una botella","AH-breh OO-nah boh-TEH-yah","Open a bottle","Friday night"]];function rr(c){let l=29.530588853,t=Date.UTC(2e3,0,6,18,14),e=((c-t)/864e5/l%1+1)%1,i=52,s=28,n=15,a=Math.abs(Math.cos(2*Math.PI*e))*n,r=e<.5,d=e<.25||e>.75,o=r?1:0,h=r?d?0:1:d?1:0,g=`M ${i} ${s-n} A ${n} ${n} 0 0 ${o} ${i} ${s+n} A ${a.toFixed(2)} ${n} 0 0 ${h} ${i} ${s-n} Z`;return{p:e,path:g,name:["New moon","Waxing crescent","First quarter","Waxing gibbous","Full moon","Waning gibbous","Last quarter","Waning crescent"][Math.round(e*8)%8]}}function or(c){let l=Math.floor(c*10)/10,t=[[0,9,0,50],[9.1,35.4,51,100],[35.5,55.4,101,150],[55.5,125.4,151,200],[125.5,225.4,201,300],[225.5,325.4,301,500]];for(let[e,i,s,n]of t)if(l<=i)return Math.round((n-s)/(i-e)*(Math.max(l,e)-e)+s);return 500}function En(c){let l=c.match(/WO(\d+)\s*\(W(\d+)D(\d+)\)/i);if(!l)return 0;let t=+l[1],e=+l[2],i=+l[3];return e>1?Math.round((t-i)/(e-1)):Math.max(i,1)}function Mn(c,l){let t=c.match(/\(W(\d+)D(\d+)\)/i);if(t)return"Week "+t[1]+" \xB7 Day "+t[2];let e=c.match(/(?:workout|WO)\s*(\d+)/i);if(!e||!l)return"";let i=+e[1];return"Week "+Math.ceil(i/l)+" \xB7 Day "+((i-1)%l+1)}function Qi(c){let l=c.match(/\(W(\d+)D(\d+)\)/i),t=c.replace(/^[A-Z]{1,3}:\s*/,"").split(" - ")[0].replace(/\s*\([^)]*\)\s*$/,"").trim();return l?t+" \xB7 week "+l[1]+", day "+l[2]:t}function Tn(c){return p`<div class="sheet">
<div class="handle"></div>
<div class="shead"><span class="eb">Energy · Tesla</span><h2 class="stitle">Power in motion</h2><button type="button" class="done" @click=${c.goHome}>Done</button></div>
<div class="sbody esb">
<div class=${c.ewinCls}>
<svg class="emap" viewBox="0 0 392 214" width="760" height="415" role="img" aria-label=${c.energyAria}>
<defs>
<radialGradient id="eGlow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#E8B97C" stop-opacity=".18"></stop><stop offset="1" stop-color="#E8B97C" stop-opacity="0"></stop></radialGradient>
<linearGradient id="eBat" x1="0" x2="0" y1="1" y2="0"><stop offset="0" stop-color="#609975"></stop><stop offset="1" stop-color="#C5E5A4"></stop></linearGradient>
<linearGradient id="eRoof" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FEE0A4"></stop><stop offset="1" stop-color="#BC7D4B"></stop></linearGradient>
</defs>
<ellipse cx="196" cy="98" rx="170" ry="96" fill="url(#eGlow)"></ellipse>
<g fill="none" stroke="#E4C29B" opacity=".12"><ellipse cx="196" cy="98" rx="96" ry="62"></ellipse><ellipse cx="196" cy="98" rx="140" ry="86" stroke-dasharray="2 7"></ellipse></g>
<g class=${c.solarFlow}><path class="wire" d="M80 54Q122 60 156 82"></path><path class="pk" d="M80 54Q122 60 156 82"></path></g>
<g class=${c.gridFlow}><path class="wire" d="M80 150Q122 140 156 116"></path><path class="pk" d="M80 150Q122 140 156 116"></path></g>
<g class=${c.batFlow}><path class="wire" d="M312 150Q270 140 236 116"></path><path class="pk" d="M312 150Q270 140 236 116"></path></g>
<g transform="translate(52 46)">
<circle r="28" fill="#23271F" stroke="#7B6A50"></circle>
<g class="sunic" stroke="#FFC580" stroke-width="2" stroke-linecap="round"><circle r="10" fill="#FFC580" fill-opacity=".32"></circle><path d="M0-19v4M0 15v4M-19 0h4M15 0h4M-13-13l3 3M10 10l3 3M13-13l-3 3M-10 10l-3 3"></path></g>
<path class="moon" d="M6 12A13 13 0 0 1-7-10c-1.5 7 3 14 10.5 15.5 3 .7 5.8.4 7.6-.5A13 13 0 0 1 6 12Z" fill="#BCD0DD" stroke="#E0EDF2" stroke-width="1"></path>
</g>
<text class="nlbl" x="90" y="24">${c.solarLbl}</text>
<text class="nval" x="90" y="43">${c.solarVal}</text>
<g transform="translate(196 98)">
<circle r="40" fill="#28291F" stroke="#A88958" stroke-opacity=".75"></circle>
<circle r="34" fill="none" stroke="#E6C086" stroke-opacity=".28" stroke-dasharray="1 5"></circle>
<path d="M-17 0V15H17V0" fill="#8A6448" stroke="#33271E" stroke-width="1.2"></path>
<path d="M-22 2 0-17 22 2Z" fill="url(#eRoof)" stroke="#33271E" stroke-width="1.2"></path>
<rect class="win" x="-11" y="4" width="7" height="6" rx="1"></rect>
<rect class="win" x="4" y="4" width="7" height="6" rx="1"></rect>
<rect x="-3" y="8" width="6" height="7" fill="#4A3628"></rect>
<text class="nlbl" text-anchor="middle" y="29">HOUSE</text>
</g>
<text class="hval" text-anchor="middle" x="196" y="162">${c.houseVal}</text>
<g transform="translate(52 158)">
<circle class="gridnode" r="28" fill="#222820" stroke="#697D75"></circle>
<path d="M-10 16-3-14h6l7 30M-7 2H7M-4-6h8M-14-8h28" fill="none" stroke="#C2D8DD" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"></path>
<path class="cut" d="M-14 14 14-14" stroke="#FAA192" stroke-width="4" stroke-linecap="round"></path>
</g>
<text class="nlbl" text-anchor="middle" x="52" y="200">${c.gridLbl}</text>
<text class="nval" text-anchor="middle" x="52" y="214" style="font-size: 13px">${c.gridVal}</text>
<g transform="translate(340 158)">
<circle r="30" fill="#222820" stroke="#74937A"></circle>
<rect x="-12" y="-20" width="24" height="40" rx="4" fill="#18231D" stroke="#B0D3AC" stroke-width="1.5"></rect>
<path d="M-5-21v-3H5v3" fill="none" stroke="#B0D3AC" stroke-width="1.5"></path>
<rect class="batfill" x="-8.5" width="17" rx="2" fill="url(#eBat)" style=${c.batStyle}></rect>
</g>
<text class="nlbl" text-anchor="middle" x="334" y="200">POWERWALL</text>
<text class="nval" text-anchor="middle" x="334" y="214" style="font-size: 13px">${c.batVal}</text>
</svg>
</div>
<div class="stats">
<div class="lead">${c.e.main}</div>
<div class="leadsub">${c.e.sub}</div>
<div class="stat">Solar right now<b>${c.solarVal}</b></div>
<div class="stat">House is using<b>${c.houseVal}</b></div>
<div class="stat">Powerwall<b>${c.batVal}</b></div>
<div class="stat">Grid<b>${c.gridStat}</b></div>
${c.showEssentials?p`<button type="button" class="bigbtn" @click=${c.essentialsOn}>Switch to essentials only</button>`:m}
</div>
</div>
</div>`}function zn(c){return p`<div class="sheet">
<div class="handle"></div>
<div class="shead"><span class="eb">${c.plantsEb}</span><h2 class="stitle">${c.plHead}</h2><button type="button" class="done" @click=${c.goHome}>Done</button></div>
<div class="sbody psb">
<div class="plist">
${Rt(c.groups,l=>l.id,l=>p`<div class=${l.cls}>
${l.hasStop?p`<span class="stopn">${l.stop}</span>`:p`<span class="okdot"></span>`}
<span class="pname"><b>${l.room}</b><span>${l.sub}</span></span>
<span class="meter"><span class="mfill" style=${l.fill}></span><span class="mtick" style=${l.tick}></span></span>
<span class="ppct">${l.mTxt}</span>
<span class="pst">${l.status}</span>
${l.isDry?p`<button type="button" class="wbtn" @click=${l.tap}>Watered</button>`:p`<span></span>`}
</div>`)}
</div>
<div class="rcol">
<span class="eb">${c.routeLbl}</span>
<div class="lead">${c.routeHead}</div>
${c.routeStops.map(l=>p`<div class="rstop"><span class="stopn">${l.n}</span>${l.room}<span class="rp">${l.plants} plants</span></div>`)}
${c.hasRoute?p`<button type="button" class="bigbtn ink" @click=${c.logRoute}>${c.routeBtn}</button>`:m}
<p class="note">One sensor sits in each group's thirstiest plant. When it dips below its line (the tick on the bar), the whole group gets water.</p>
</div>
</div>
</div>`}function Bn(c){return p`<div class="sheet">
<div class="handle"></div>
<div class="shead"><span class="eb">Around the house</span><h2 class="stitle">Home</h2><button type="button" class="done" @click=${c.goHome}>Done</button></div>
<div class="sbody hsb">
<div class="hpanel"><span class="eb">Heat · Ecobee</span><div class="thermo"><button type="button" class="tbtn" aria-label="Lower the heat" @click=${c.down}>−</button><span class="tset">${c.setpoint}°</span><button type="button" class="tbtn" aria-label="Raise the heat" @click=${c.up}>+</button></div><div class="csub">${c.thermoSub}</div></div>
<div class="hpanel"><span class="eb">${c.lightsEb}</span><div class=${c.lightsCls}>${c.lights.map(l=>p`<button type="button" class=${l.cls} aria-pressed=${l.pressed} @click=${l.toggle}><i></i>${l.name}<small>${l.state}</small></button>`)}</div></div>
<div class="hpanel"><span class="eb">Outside</span>
${c.hasYard?p`<div class="zone"><b>${c.yardName}</b><span>${c.yardTxt}</span>${c.hasYardBtn?p`<button type="button" class="zbtn" @click=${c.toggleYard}>${c.yardBtn}</button>`:m}</div>`:m}
${c.hasGarden?p`<div class="zone"><b>${c.gardenName}</b><span>${c.gardenTxt}</span><button type="button" class="zbtn" @click=${c.toggleGarden}>${c.gardenBtn}</button></div>`:m}
${c.hasCamera?p`<button type="button" class="cam" @click=${c.camera}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="13" height="12" rx="2"></rect><path d="M16 10l5-3v10l-5-3"></path></svg>${c.camLabel}</button>`:m}
</div>
</div>
</div>`}var Gt=[{id:"kitchen",room:"Kitchen",ind:"nerve plant",plants:14,thr:30,m:36},{id:"aroids",room:"Big aroids",ind:"entry monstera",plants:14,thr:28,m:41},{id:"bedroom",room:"Bedroom & office",ind:"spider plant",plants:8,thr:28,m:19},{id:"trees",room:"Trees & palms",ind:"bedroom fiddle leaf fig",plants:12,thr:25,m:21},{id:"tough",room:"Tough guys",ind:"big ZZ in the yellow pot",plants:12,thr:12,m:30},{id:"jungle",room:"Jungle cacti",ind:"blooming Christmas cactus",plants:9,thr:20,m:33},{id:"desert",room:"Desert cacti",ind:"tall euphorbia in the dining room",plants:19,thr:8,m:14}],lr=1,ts=Gt.reduce((c,l)=>c+l.plants,0)+lr,Ut={freeze:{cat:"weather",label:"Weather \xB7 Rachio",title:"First freeze tonight. Low of 28\xB0",detail:"Rachio already skipped tomorrow's yard watering. Bring the 3 patio pots in before dark.",primary:"Done",toast:"Nice. The patio pots are safe."},internet:{cat:"bill",label:"Bills \xB7 from email",title:"Your internet bill went up $12",detail:"The promo rate ended. Want a short script for the call to get it back?",primary:"Write the script",secondary:"Ignore",toast:"Script's ready in this week's report."},doorbell:{cat:"door",urgent:!0,label:"Front door \xB7 Ring",title:"Someone's at the front door",detail:"The doorbell rang just now. It looks like a delivery driver.",primary:"Show camera",secondary:"Dismiss",toast:"Opening the front door camera."},outage:{cat:"energy",urgent:!0,label:"Energy \xB7 Powerwall",title:"The power's out. The Powerwall has it.",detail:"The grid went down a minute ago. Switch to essentials only to stretch the battery?",primary:"Essentials only",secondary:"Keep everything on",fx:"essentials",arrive:"outageOn",toast:"Essentials only. That roughly doubles the time left."},heat:{cat:"home",label:"Heat \xB7 Ecobee",title:"Nobody's home and the heat is at 70\xB0",detail:"Want me to drop it to 64\xB0 until one of you gets back?",primary:"Drop to 64\xB0",secondary:"Leave it",fx:"heat64",toast:"Done. Holding 64\xB0 until someone's home."},restore:{cat:"energy",label:"Energy \xB7 Powerwall",title:"The power's back",detail:"The grid came back. The Powerwall got you through and is topping itself off.",primary:"Nice",arrive:"outageOff",toast:"Back to normal."},garden:{cat:"water",label:"Garden \xB7 B-Hyve",title:"Time to winterize the garden drip?",detail:"Three nights below freezing this week. Pause the garden schedule until March?",primary:"Pause until March",secondary:"Not yet",fx:"gardenOff",toast:"The garden drip is paused until March 1."},smoke:{cat:"air",label:"Air \xB7 outdoor sensor",title:"Smoky air outside",detail:"The air sensor is picking up wood smoke (PM2.5 at 48). Keep the windows closed tonight.",primary:"Got it",arrive:"smokeOn",fx:"smokeOff",toast:"Windows stay shut. I'll tell you when it clears."},soil:{cat:"package",label:"Delivery \xB7 Ring",title:"Your potting soil was delivered",detail:"Ring saw it land on the porch at 2:41 PM. It's 40 pounds, so bring a friend.",primary:"Got it",toast:"I'll stop thinking about the soil now."},lamps:{cat:"light",label:"Lights \xB7 Wemo",title:"The living room lamps are on. Nobody's home.",detail:"They've been keeping an empty room company for 2 hours.",primary:"Turn them off",secondary:"Leave them on",fx:"livingOff",toast:"Lamps off. The room will cope."},trash:{cat:"reminder",label:"Reminder \xB7 every Tuesday, 8 AM",title:"Trash goes out this morning",detail:"Bins to the curb before pickup. This one comes back every Tuesday.",primary:"Done",secondary:"In an hour",toast:"Nice. See you next Tuesday."},report:{cat:"home",label:"Weekly report",title:"Your Sunday house report is ready",detail:"2 bills due, 1 price change, nothing broken. Solar covered 71% of the house this week.",primary:"Open report",toast:"Opening this week's report."}},es=["freeze","plants","internet"],is=["doorbell","trash","ferns","outage","heat","restore","garden","smoke","soil","lamps","report"],ci=["Set a pasta timer for one minute.","Play some Robyn.","What's tonight looking like?","Put Judy Justice back on.","How's the Powerwall doing?","Which plants need water?","Turn off the porch light."],Pn="M8 5v14l11-7z",Ln="M7 5h4v14H7zM13 5h4v14h-4z",ss={rest:"Resting",listen:"Listening",think:"Thinking",speak:"Speaking",muted:"Mic off",alert:"Heads up"},ns=13.5;var dr="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&display=swap";function ae(c){return Math.abs(c||0).toFixed(1)+" kW"}var hi=class extends j{constructor(){super(...arguments);this.config={type:"custom:pik-house-card",mock:!0};this._hass=void 0;this.st={};this.toastN=0;this._hold=0;this._vs="";this.feedItems=[];this.plantItems=[];this.cellarItems=[];this.calEvents=[];this.calAt=0;this.calBusy=!1;this.low=null;this.unsubs=[];this.subscribing=!1;this.rangSeen=new Set;this.size="wide";this.onResize=()=>this.measure()}measure(){let t=this.config.layout&&this.config.layout!=="auto"?this.config.layout:null,e=this.isConnected?this.getBoundingClientRect():null,i=window.innerWidth-(e?Math.max(0,e.left):0),s=window.innerHeight-(e?Math.max(0,e.top+(window.scrollY||0)):0),n=t||(i>=1e3?"wide":i>=600?"mid":"narrow");n!==this.size&&(this.size=n,this.toggleAttribute("flow",n!=="wide"),this.requestUpdate());let a=n==="wide"?Math.min(1,i/1280,Math.max(.6,s/800)):1,r=a<.995?a.toFixed(3):"";this.style.zoom!==r&&(this.style.zoom=r)}setConfig(t){if(!t)throw new Error("pik-house-card: missing config");this.config=t,this.isConnected&&this.measure(),this.requestUpdate()}set hass(t){let e=this.isMock;this._hass=t,this.isMock?e!==this.isMock&&this.requestUpdate():(!this.unsubs.length&&!this.subscribing&&this.subscribe(),this.refreshCal(),this.syncVoice(),this.requestUpdate())}get H(){return this._hass}get C(){return this.config}S(t){return t?this.H.states[t]:void 0}async subscribe(){let t=this.H&&this.H.connection;if(!t)return;this.subscribing=!0;let e=[];this.C.feed_list&&e.push(t.subscribeMessage(n=>{this.feedItems=n.items||[],this.requestUpdate()},{type:"todo/item/subscribe",entity_id:this.C.feed_list})),this.C.plants_list&&e.push(t.subscribeMessage(n=>{this.plantItems=n.items||[],this.requestUpdate()},{type:"todo/item/subscribe",entity_id:this.C.plants_list})),this.C.cellar&&this.C.cellar.list&&e.push(t.subscribeMessage(n=>{this.cellarItems=n.items||[],this.requestUpdate()},{type:"todo/item/subscribe",entity_id:this.C.cellar.list})),this.C.weather&&e.push(t.subscribeMessage(n=>{let a=(n.forecast||[])[0];this.low=a&&typeof a.templow=="number"?Math.round(a.templow):null,this.requestUpdate()},{type:"weather/subscribe_forecast",entity_id:this.C.weather,forecast_type:"daily"}));let i=this.C.voice;i&&i.satellite&&t.subscribeEvents&&e.push(t.subscribeEvents(n=>{let a=n.data||{};!this.V||a.entity_id!==i.satellite||(this.setState({q:a.stt_text||this.st.q||"",a:a.tts_text||"",capIdx:0}),this.st.talk==="speak"&&this.startCaps())},"voice_satellite_chat")),(await Promise.allSettled(e)).forEach(n=>{n.status==="fulfilled"&&this.unsubs.push(n.value)}),this.subscribing=!1}refreshCal(){let t=this.C.calendar;!t||!this.S(t)||this.calBusy||Date.now()-this.calAt<6e5||(this.calBusy=!0,pi(this.H,t).then(e=>{this.calEvents=e,this.calAt=Date.now(),this.requestUpdate()}).catch(()=>{this.calAt=Date.now()-48e4}).finally(()=>{this.calBusy=!1}))}syncVoice(){let t=this.V,e=t&&this.S(t.satellite);if(!e||e.state===this._vs)return;let i=this._vs;this._vs=e.state;let n={listening:"listen",processing:"think",responding:"speak"}[e.state];n?(clearTimeout(this._t3),this.setState(n==="listen"&&i!=="responding"?{talk:n,q:"",a:"",capIdx:0}:{talk:n}),n==="speak"&&this.startCaps()):this.st.talk&&(clearTimeout(this._t3),this.st.talk==="speak"&&this.st.a?this._t3=window.setTimeout(()=>this.setState({talk:null}),7e3):this.setState({talk:null}))}get V(){let t=this.C.voice;if(!(!t||this.isMock))try{return localStorage.getItem("vs-satellite-entity")===t.satellite?t:void 0}catch{return}}get voiceMuted(){let t=this.V,e=t?this.S(t.satellite):void 0;return e?!!(e.attributes&&e.attributes.muted):!!this.st.muted}capText(){let t=this.pages(this.st.a||"");return t.length>1?t[Math.min(this.st.capIdx||0,t.length-1)]:this.st.a||""}capDots(){let t=this.pages(this.st.a||""),e=Math.min(this.st.capIdx||0,t.length-1);return t.length>1?t.map((i,s)=>s===e?"on":""):[]}pages(t){let e=(t||"").match(/[^.!?]+[.!?]+["”’)]*\s*|[^.!?]+$/g)||[t||""],i=[],s="";return e.forEach(n=>{let a=n.trim();a&&(s&&(s+" "+a).length>150?(i.push(s),s=a):s=s?s+" "+a:a)}),s&&i.push(s),i.length?i:[""]}startCaps(){clearTimeout(this._cap),this.setState({capIdx:0}),this.nextCap()}nextCap(){let t=this.pages(this.st.a||""),e=this.st.capIdx||0;if(e>=t.length-1)return;let i=t[e].split(/\s+/).length;this._cap=window.setTimeout(()=>{this.setState({capIdx:e+1}),this.nextCap()},Math.max(2400,i/2.6*1e3))}hideOverlay(t){let e=document.getElementById("voice-satellite-ui");e&&(t&&e.style.display!=="none"&&(e.style.display="none",e.dataset.pikHidden="1"),!t&&e.dataset.pikHidden&&(e.style.display="",delete e.dataset.pikHidden))}svc(t,e,i={},s){this.H.callService(t,e,i,s).catch(n=>this.flash("That didn't work: "+n.message))}get hass(){return this._hass}getCardSize(){return 16}static getStubConfig(){return{type:"custom:pik-house-card",mock:!0}}get isMock(){return this.config.mock===!0||!this._hass}connectedCallback(){super.connectedCallback(),pr(),this.measure(),window.addEventListener("resize",this.onResize),typeof ResizeObserver<"u"&&this.parentElement&&(this._ro=new ResizeObserver(()=>this.measure()),this._ro.observe(this.parentElement)),window.setTimeout(()=>this.measure(),300),this._tick=window.setInterval(()=>this.setState({now:Date.now()}),3e4),this._cycle=window.setInterval(()=>this.autoAdvance(),25e3),this._sec=window.setInterval(()=>this.tickTimers(),1e3),this._hideOv=window.setInterval(()=>{this.V&&this.hideOverlay(!0)},400)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("resize",this.onResize),this._ro&&(this._ro.disconnect(),this._ro=void 0),this.unsubs.forEach(t=>t()),this.unsubs=[],clearInterval(this._tick),clearInterval(this._cycle),clearInterval(this._sec),clearInterval(this._hideOv),clearTimeout(this._cap),this.hideOverlay(!1),this._vs="",clearTimeout(this._toastT),clearTimeout(this._idle),this.clearTalk()}setState(t){this.st=Object.assign({},this.st,t),this.requestUpdate()}tickTimers(){if(!this.isMock){let n=mt(this.H,this.C.timers||12);n.forEach(a=>{let r=a.id+"@"+a.end;a.rang&&!this.rangSeen.has(r)&&(this.rangSeen.add(r),Date.now()-a.end<6e4&&this.chime())}),n.length&&this.setState({sec:Date.now()});return}let t=this.st.timers||[];if(!t.length)return;let e=Date.now(),i=!1,s=t.map(n=>!n.rang&&n.end<=e?(i=!0,Object.assign({},n,{rang:!0})):n);i&&this.chime(),this.setState({timers:s,sec:e})}chime(){try{let t=window.AudioContext||window.webkitAudioContext,e=this._ac||(this._ac=new t);[0,.35,.7].forEach(i=>{let s=e.createOscillator(),n=e.createGain();s.frequency.value=880,s.connect(n),n.connect(e.destination);let a=e.currentTime+i;n.gain.setValueAtTime(1e-4,a),n.gain.exponentialRampToValueAtTime(.25,a+.02),n.gain.exponentialRampToValueAtTime(1e-4,a+.25),s.start(a),s.stop(a+.3)})}catch{}}addTimer(t,e){let i=Date.now(),s=(this.st.timers||[]).concat([{id:i,label:t,total:e,end:i+e,rang:!1}]).slice(-2);this.setState({timers:s})}stopTimer(t){this.setState({timers:(this.st.timers||[]).filter(e=>e.id!==t)})}autoAdvance(){let t=this._last,e=this.st;!t||t.count<2||t.urgent||e.talk||e.page&&e.page!=="home"||Date.now()<this._hold||this.setState({idx:(t.curIdx+1)%t.count,focus:null})}go(t){clearTimeout(this._idle),this.clearTalk(),this.setState({page:t,talk:null}),t!=="home"&&(this._idle=window.setTimeout(()=>this.setState({page:"home"}),9e4))}clearTalk(){clearTimeout(this._t1),clearTimeout(this._t2),clearTimeout(this._t3)}cur(){let t=this.st,e=t.moist;return e||(e={},Gt.forEach(i=>{e[i.id]=i.m})),{cards:t.cards||es.slice(),queue:t.queue||is.slice(),newest:t.newest||null,moist:e,setpoint:t.setpoint||70,lights:t.lights||{living:!0,porch:!0,kitchen:!1},garden:t.garden===void 0?!0:t.garden,outage:!!t.outage,essentials:!!t.essentials,smoky:!!t.smoky,np:t.np===void 0?{kind:"video",title:"Judy Justice",sub:"Prime Video",playing:!0}:t.np}}hour(){let t=this.st;return t.mode==="day"?16:t.mode==="night"?23:new Date(t.now||Date.now()).getHours()}grp(t){return this.isMock?Gt.map(e=>Object.assign({},e,{m:t[e.id],live:!0})):di(this.C,this.H,this.plantItems)}quiet(){return ut(this.S(this.C.plants_quiet)?.state)}thirsty(t){let e=this.isMock?{}:this.quiet(),i=Date.now();return this.grp(t).filter(s=>s.live&&s.m<s.thr&&!((e[s.id]||0)>i))}quietGroups(t,e){if(!this.C.plants_quiet)return;let i=this.quiet(),s=Date.now()+e*36e5;t.forEach(n=>{i[n]=s}),this.svc("input_text","set_value",{value:Fe(i)},{entity_id:this.C.plants_quiet})}energy(t,e){let i;if(t.outage){let s=e?t.essentials?.7:1.4:t.essentials?.9:1.7;i=e?{solar:0,house:s,bat:-s,grid:null,pct:71}:{solar:4.8,house:s,bat:4.8-s,grid:null,pct:82}}else e?i={solar:0,house:1.5,bat:-1.5,grid:0,pct:71}:i={solar:4.8,house:1.6,bat:2.1,grid:1.1,pct:78};return i.hours=i.bat<0?Math.round(i.pct/100*ns/-i.bat):null,t.outage&&e?(i.main="Power's out. The Powerwall has it.",i.sub=(t.essentials?"Essentials only \xB7 about ":"About ")+i.hours+" hours left at this rate"):t.outage?(i.main="Power's out. Solar and the Powerwall have it.",i.sub="Still charging the battery while the grid is down"):e?(i.main="The Powerwall is running the house",i.sub="Solar's asleep until about 7 AM"):(i.main="The sun is running the house",i.sub="Charging the Powerwall \xB7 sending the extra to the grid"),i}liveEnergy(t){let e=this.C.energy;if(!e||!this.S(e.battery_level))return null;let i=a=>K(this.S(a))||0,s=!!e.grid_status&&this.S(e.grid_status)?.state==="off",n={solar:Math.max(0,i(e.solar_power)),house:Math.max(0,i(e.load_power)),bat:-i(e.battery_power),grid:s?null:-i(e.grid_power),pct:Math.round(i(e.battery_level))};return(Math.abs(n.solar)>50||Math.abs(n.house)>50)&&(n.solar/=1e3,n.house/=1e3,n.bat/=1e3,n.grid!==null&&(n.grid/=1e3)),n.hours=n.bat<-.05?Math.round(n.pct/100*(e.capacity_kwh||ns)/-n.bat):null,s?(n.main="Power's out. The Powerwall has it.",n.sub=n.hours?"About "+n.hours+" hours left at this rate":"Solar is keeping it charged"):n.solar>.1&&n.solar>=n.house?(n.main="The sun is running the house",n.sub=n.bat>.05?"Charging the Powerwall"+((n.grid||0)>.05?" \xB7 sending the extra to the grid":""):(n.grid||0)>.05?"Sending the extra to the grid":"Right on balance"):n.bat<-.05?(n.main="The Powerwall is running the house",n.sub=t?"Solar's asleep until morning":"Solar is topping it up a little"):(n.main="The grid is running the house",n.sub="The Powerwall is resting at "+n.pct+"%"),n}navigate(t){history.pushState(null,"",t),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}moreInfo(t){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}liveEntries(t,e){let i=[],s=$n();(this.C.holiday||[]).filter(a=>a.from<=s&&s<=a.to).forEach(a=>{i.push({id:"holiday-"+a.path,urgent:!1,c:{cat:"reminder",label:"Cooking mode",title:a.name+" cooking mode is on",detail:"Today's tasks, timers and recipes are on the "+a.name+" screen.",primary:"Open it",secondary:"Not now",toast:""},onPrimary:()=>this.navigate(a.path),onSecondary:()=>{this.flash("Okay. It's in the sidebar when you need it.")}})});let n=Date.now();if(this.feedItems.filter(a=>a.status==="needs_action"&&!(a.due&&Date.parse(a.due)>n)).forEach(a=>{let r=gt(a.description);if(r.expires&&Date.parse(r.expires)<n)return;let d=r.primary||{},o=r.secondary||null,h=()=>this.svc("todo","update_item",{item:a.uid,status:"completed"},{entity_id:this.C.feed_list}),g={cat:r.category||"home",label:r.label||"",title:a.summary,detail:r.detail||"",primary:d.label||"Got it",secondary:o&&o.label?o.label:void 0,urgent:!!r.urgent,toast:d.toast||""};i.push({id:a.uid,urgent:!!r.urgent,c:g,onPrimary:()=>{if(d.script&&/^script\.[a-z0-9_]+$/.test(d.script)&&this.svc("script",d.script.slice(7)),d.open==="camera"&&this.C.doorbell?.camera)this.moreInfo(this.C.doorbell.camera);else if(d.open==="energy"||d.open==="plants")this.go(d.open);else if(d.open==="home")this.go("controls");else if(d.open&&d.open.startsWith("/"))this.navigate(d.open);else if(d.open&&/^https:\/\//.test(d.open)){window.open(d.open,"_blank","noopener");return}h(),g.toast&&this.flash(g.toast)},onSecondary:()=>{o&&o.kind==="snooze"?(this.svc("todo","update_item",{item:a.uid,due_datetime:_n(n+(o.minutes||60)*6e4)},{entity_id:this.C.feed_list}),this.flash("Okay. I'll bring it back "+((o.minutes||60)>=1440?"tomorrow.":"in "+((o.minutes||60)>=60?Math.round((o.minutes||60)/60)+" hour"+((o.minutes||60)>=120?"s.":"."):(o.minutes||60)+" minutes.")))):(h(),this.flash("Okay, dismissed."))}})}),t.length){let a=e();i.push({id:"plants",urgent:!1,c:a,onPrimary:()=>{this.quietGroups(t.map(r=>r.id),12),this.flash(a.toast)},onSecondary:()=>{this.quietGroups(t.map(r=>r.id),24),this.flash("Snoozed. I'll bring it back tomorrow.")}})}return i}flash(t){clearTimeout(this._toastT),this.toastN++,this.setState({toast:t}),this._toastT=window.setTimeout(()=>this.setState({toast:""}),2600)}water(t){let e=this.cur(),i=Object.assign({},e.moist);return Gt.forEach(s=>{t.indexOf(s.id)>=0&&(i[s.id]=Math.min(60,s.thr+22))}),this.setState({moist:i}),i}applyFx(t){let e=this.cur();t==="heat64"&&this.setState({setpoint:64}),t==="gardenOff"&&this.setState({garden:!1}),t==="livingOff"&&this.setState({lights:Object.assign({},e.lights,{living:!1})}),t==="porchOff"&&this.setState({lights:Object.assign({},e.lights,{porch:!1})}),t==="essentials"&&this.setState({essentials:!0}),t==="outageOn"&&this.setState({outage:!0,essentials:!1}),t==="outageOff"&&this.setState({outage:!1,essentials:!1}),t==="smokeOn"&&this.setState({smoky:!0}),t==="smokeOff"&&this.setState({smoky:!1})}resolve(t,e,i,s){let n=this.cur(),a=i?n.queue.concat([t]):n.queue;this.setState({cards:n.cards.filter(r=>r!==t),queue:a,newest:null,focus:null}),s&&this.applyFx(s),this.flash(e)}next(){let t=this.cur();if(!t.queue.length){let s={};Gt.forEach(n=>{s[n.id]=n.m}),this.setState({cards:es.slice(),queue:is.slice(),newest:null,moist:s,setpoint:70,garden:!0,outage:!1,essentials:!1,smoky:!1,lights:{living:!0,porch:!0,kitchen:!1},timers:[],np:void 0}),this.flash("Demo restarted.");return}let e=t.queue[0],i=t.queue.slice(1);if(e==="ferns"){let s=Gt.find(a=>a.id==="kitchen"),n=Object.assign({},t.moist);n.kitchen=s.thr-12,this.setState({moist:n,cards:["plants"].concat(t.cards.filter(a=>a!=="plants")),queue:i,newest:"plants",focus:"plants"});return}Ut[e]&&Ut[e].arrive&&this.applyFx(Ut[e].arrive),Ut[e]&&Ut[e].urgent&&(clearTimeout(this._idle),this.setState({page:"home"})),this.setState({cards:[e].concat(t.cards.filter(s=>s!==e)),queue:i,newest:e,focus:e})}answer(t){let e=this.cur(),i=this.hour()>=17||this.hour()<7,s=this.energy(e,i),n=ci[t];if(n.indexOf("pasta timer")>=0)return this.addTimer("Pasta",6e4),"Pasta timer, one minute. Starting now.";if(n.indexOf("Robyn")>=0)return this.setState({np:{kind:"music",title:"Robyn",sub:"Amazon Music",playing:!0}}),"Playing Robyn on the Echo Show.";if(n.indexOf("Judy")>=0)return this.setState({np:{kind:"video",title:"Judy Justice",sub:"Prime Video",playing:!0}}),"Judy Justice is back on the Echo Show. Court is in session.";if(n.indexOf("tonight")>=0)return(i?"31\xB0 now":"48\xB0 now")+", down to 28\xB0 tonight. It's the first freeze, so the patio pots should come in.";if(n.indexOf("Powerwall")>=0)return e.outage?"The grid's down. The Powerwall is at "+s.pct+"%"+(s.hours?" with about "+s.hours+" hours left.":" and still charging from solar."):i?"It's at "+s.pct+"% and running the house. Solar picks back up around 7.":"Solar's making 4.8 kW, the house is using 1.6, and the Powerwall is at 78% and charging. Smug, but earned.";if(n.indexOf("plants")>=0){let a=this.thirsty(e.moist);if(!a.length)return"Nobody. All 7 groups are fine.";let r=a.reduce((d,o)=>d+o.plants,0);return a.map(d=>d.room).join(", then ")+". That's "+r+" plants, about "+r+" minutes. The "+a[0].ind+" is doing most of the complaining."}return this.applyFx("porchOff"),"Done. The porch light is off."}talk(){let t=this.st;if(!this.isMock){let i=this.V;if(!i||!this.S(i.satellite)){this.flash("Pik's voice isn't hooked up on this screen. Say the wake word on the kitchen screen.");return}if(this.voiceMuted){this.flash("My mic is off. Tap \u201CMic off\u201D to turn it back on.");return}if(t.talk)return;this.svc("voice_satellite","wake",{},{entity_id:i.satellite});return}if(t.muted){this.flash("My mic is off. Tap \u201CMic off\u201D to turn it back on.");return}if(t.talk)return;let e=(t.qi||0)%ci.length;this.clearTalk(),this.setState({talk:"listen",q:ci[e],a:"",qi:e+1}),this._t1=window.setTimeout(()=>this.setState({talk:"think"}),1600),this._t2=window.setTimeout(()=>this.setState({talk:"speak",a:this.answer(e)}),2900),this._t3=window.setTimeout(()=>this.setState({talk:null}),8e3)}renderVals(){let t=this.cur(),e=this.st,i=this.hour(),s=i>=23||i<7,n=!this.isMock,a=n?this.S(this.C.sun):void 0,r=n&&a&&!e.mode?a.state==="below_horizon":i>=17||i<7,d=new Date(e.now||Date.now()),o=d.getMinutes(),h,g;e.mode==="day"?(h="4:32",g="PM"):e.mode==="night"?(h="11:42",g="PM"):(h=(i%12===0?12:i%12)+":"+(o<10?"0":"")+o,g=i<12?"AM":"PM");let u=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],f=["January","February","March","April","May","June","July","August","September","October","November","December"],b=this.grp(t.moist),k=this.thirsty(t.moist),y=k.map(F=>F.id),x=k.length>=2,w=this.isMock?{}:this.quiet(),v=b.map(F=>{let T=F.m,N=(w[F.id]||0)>Date.now(),G=F.live?T<F.thr&&!N?"dry":T>=55?"wet":"ok":"ok",pe=x?y.indexOf(F.id)+1:0,Vn=F.live?G==="dry"?"Thirsty":T<F.thr?"Just watered":G==="wet"?"Moist":"Steady":"No reading";return{id:F.id,cls:"prow "+G,room:F.room,sub:F.ind.charAt(0).toUpperCase()+F.ind.slice(1)+" \xB7 "+F.plants+" plants",m:F.live?T:0,mTxt:F.live?T+"%":"\u2013",status:Vn,fill:"width:"+Math.min(100,Math.max(0,T)/70*100).toFixed(0)+"%",tick:"left:"+(F.thr/70*100).toFixed(0)+"%",hasStop:pe>0,isDry:G==="dry",stop:pe,tap:()=>{G==="dry"?(this.isMock?this.water([F.id]):this.quietGroups([F.id],12),this.flash("Logged: "+F.room.toLowerCase()+" group watered.")):this.flash(F.room+" is at "+T+"%. No water needed.")}}}),C=k.reduce((F,T)=>F+T.plants,0),_=F=>(b.find(T=>T.id===F)||{m:0}).m,$=()=>{let F=k.length===1;return{cat:"plant",label:"Plants \xB7 soil sensors",title:F?k[0].id==="kitchen"?"The nerve plant has fainted again":"The "+k[0].room.toLowerCase()+" group is thirsty":k.length+" plant groups need water",detail:F?"The "+k[0].ind+" is at "+_(k[0].id)+"%. Water all "+k[0].plants+" plants in the "+k[0].room.toLowerCase()+" group"+(k[0].id==="kitchen"?". It perks up within the hour.":"."):k.map(T=>T.room).join(" \u2192 ")+". "+C+" plants, about "+C+" minutes. Tap Plants for the route.",primary:F?"Watered":"Watered them all",secondary:"Snooze 1 day",toast:F?"Logged: "+k[0].room.toLowerCase()+" group watered.":"Logged: "+k.length+" groups watered."}},S;this.isMock?S=t.cards.filter(F=>F!=="plants"||k.length>0).map(F=>{let T=F==="plants"?$():Ut[F];return{id:F,urgent:!!T.urgent,c:T,onPrimary:()=>{F==="plants"&&this.water(y),this.resolve(F,T.toast,!1,T.fx)},onSecondary:()=>this.resolve(F,T.secondary==="Snooze 1 day"?"Snoozed. I'll bring it back tomorrow.":T.secondary==="In an hour"?"Okay. I'll remind you in an hour.":"Okay, dismissed.",T.secondary==="Snooze 1 day"||T.secondary==="In an hour",null)}}):S=this.liveEntries(k,$);let E={};S.forEach(F=>{E[F.id]=F});let B=F=>!!(E[F]&&E[F].urgent),I=S.map(F=>F.id),q=s?I.filter(B):I;q=q.filter(B).concat(q.filter(F=>!B(F)));let J=I.length-q.length,Dt=q.map(F=>{let T=E[F],N=T.c;return{cat:N.cat,urgent:!!N.urgent,label:N.label,title:N.title,detail:N.detail,primary:N.primary,secondary:N.secondary||"",hasSecondary:!!N.secondary,onPrimary:T.onPrimary,onSecondary:T.onSecondary}}),M=q.length,re=I.some(B),oe=n?this.S(this.C.weather):void 0,Rn=n?oe&&oe.attributes.temperature!=null?Math.round(Number(oe.attributes.temperature))+"\xB0":"":r?"31\xB0":"48\xB0",Hn=n?oe?jt(oe.state)+(this.low!==null?" \xB7 low "+this.low+"\xB0":""):"":(r?"Clear":"Sunny")+" \xB7 low 28\xB0",as=n?K(this.S(this.C.air_pm25)):null,Nn=n?as===null?"":as>35?"air smoky":"air good":t.smoky?"air smoky":"air good",Vt=n?this.S(this.C.thermostat):void 0,Yt=Vt?Vt.attributes:{},rs=!!Vt&&Vt.state==="heat_cool",le=n?Yt.current_temperature!=null?Math.round(Number(Yt.current_temperature))+"\xB0":"":"68\xB0",ui=n?rs?Yt.target_temp_low:Yt.temperature:t.setpoint,De=ui!=null&&ui!==""?Math.round(Number(ui)):null,os=String(Yt.hvac_action||""),Ee=n?Vt?Vt.state==="off"?"off":os==="heating"?"heating":os==="cooling"?"cooling":"holding":"":t.setpoint>68?"heating":"holding",ls=F=>{if(!n){this.setState({setpoint:Math.min(78,Math.max(60,t.setpoint+F))});return}if(De===null||!this.C.thermostat)return;let T=De+F;rs?this.svc("climate","set_temperature",{target_temp_low:T,target_temp_high:Math.max(T+3,Math.round(Number(Yt.target_temp_high||T+4)))},{entity_id:this.C.thermostat}):this.svc("climate","set_temperature",{temperature:T},{entity_id:this.C.thermostat}),this.flash("Set to "+T+"\xB0.")},Me=n?(this.C.lights||[]).map(F=>{let T=F.entities.filter(G=>this.S(G)?.state==="on").length,N=T>0;return{name:F.name,on:N,n:T,of:F.entities.length,toggle:()=>this.svc("homeassistant",N?"turn_off":"turn_on",{},{entity_id:F.entities})}}):[["living","Living room"],["porch","Porch"],["kitchen","Kitchen"]].map(F=>({name:F[1],on:t.lights[F[0]],n:t.lights[F[0]]?1:0,of:1,toggle:()=>{let T=Object.assign({},t.lights);T[F[0]]=!t.lights[F[0]],this.setState({lights:T})}})),st=n?this.C.watering?.yard:void 0,ot=n?this.C.watering?.garden:void 0,bt=F=>!!F&&this.S(F.standby)?.state==="on",In=n?[st?bt(st)?"Yard paused":"Yard on schedule":"",ot?bt(ot)?"garden paused":"garden on":""].filter(Boolean).join(" \xB7 "):t.garden?"Freeze skip \xB7 drip on":"Both paused",xt=n?this.S(this.C.echo?.media_player):void 0,Y=n?xt&&(xt.state==="playing"||xt.state==="paused")&&xt.attributes.media_title?{kind:"music",title:String(xt.attributes.media_title),sub:String(xt.attributes.app_name||xt.attributes.media_artist||""),playing:xt.state==="playing"}:null:t.np,Te=F=>{this.C.echo?.media_player&&this.svc("media_player",F,{},{entity_id:this.C.echo.media_player})},ze=n?this.liveEnergy(r):null,ds=!n||!!ze,nt=n?!!ze&&ze.grid===null:t.outage,R=ze||this.energy(t,r),ps=(R.pct*.34).toFixed(1),On=R.grid===null?"flow w-grid":R.grid>0?"flow w-grid on rev":R.grid<0?"flow w-grid on":"flow w-grid",Et=n&&this.C.cellar?kn(this.cellarItems):null,yt=(n?this.feedItems.filter(F=>F.status==="needs_action").map(F=>({it:F,j:gt(F.description)})):[]).find(F=>(F.j.id||"").startsWith("delivery-")),gi=n&&this.C.airport?this.C.airport.lots.map(F=>({name:F.name,short:F.short,n:K(this.S(F.entity))})).filter(F=>F.n!==null):[],de=Date.now(),cs=n?this.calEvents.filter(F=>Date.parse(F.end||F.start)>de):[],hs=cs.find(F=>/\bflight\b/i.test(F.summary)&&/T/.test(F.start)&&Date.parse(F.start)-de<864e5),jn=n&&!!this.C.calendar&&!!this.S(this.C.calendar),Zt=gi.find(F=>F.n>0),us=yt?(()=>{let F=yt.it.summary.replace(/^[^:]*:\s*/,""),T=(yt.j.label||"Delivery").split(" \xB7 ")[0],N=F.match(/arriving\s+(.+)/i),G=/delivered/i.test(F),pe=yt.j.primary&&yt.j.primary.open&&/^https:\/\//.test(yt.j.primary.open)?yt.j.primary.open:"";return{eb:T+(G?"":" \xB7 on the way"),big:G?"Here":N?N[1]:"On its way",small:G?"delivered":"",line:(pe?"Tap for the live map \xB7 ":"")+(yt.j.detail||F),map:pe}})():gi.length?{eb:(this.C.airport?.name||"RNO")+(hs?" \xB7 flight "+new Date(hs.start).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"}):" parking"),big:Zt?String(Zt.n):"Full",small:Zt?Zt.short||Zt.name:"every lot",line:gi.filter(F=>F!==Zt).map(F=>(F.short||F.name)+" "+(F.n>0?F.n:"full")).join(" \xB7 "),map:""}:null,gs=(Y?1:0)+(ds?1:0)+3+(Et?1:0)+(us?1:0),mi=n?mt(this.H,this.C.timers||12).slice(0,3):e.timers||[],Wn=mi.some(F=>F.end<=de),Kt=this.voiceMuted,Be=e.talk||(re||Wn?"alert":Kt?"muted":"rest"),ms=e.page||"home",qn=Me.reduce((F,T)=>F+T.n,0),Gn=Me.reduce((F,T)=>F+T.of,0),Un=k.map((F,T)=>({n:T+1,room:F.room,plants:F.plants})),fi=q.some(B),Mt=!!e.focus&&q.indexOf(e.focus)>=0&&(!fi||B(e.focus))?q.indexOf(e.focus):fi?0:Math.min(e.idx||0,Math.max(0,M-1));this._last={count:M,curIdx:Mt,urgent:fi};let fs=Dt[Mt]||{cat:"",label:"",title:"",detail:"",primary:"",secondary:"",hasSecondary:!1,urgent:!1,onPrimary:()=>{},onSecondary:()=>{}},Pe=F=>()=>this.go(F);return{appCls:(s?"night ":"")+(r?"dark":""),themeCls:r?"":"light",pik:Be,pikAria:"Pik: "+ss[Be],pikLabel:ss[Be],pillCls:Be==="alert"?"pill alert":"pill",talk:()=>this.talk(),q:e.q||"",a:e.talk==="listen"?"Listening\u2026":e.talk==="think"?"Thinking\u2026":this.capText(),capDots:e.talk==="speak"||e.talk===null?this.capDots():[],showMic:!n||!!(this.V&&this.S(this.V.satellite)),micCls:Kt?"mic off":"mic",micPressed:Kt?"true":"false",micLabel:Kt?"Mic off":"Mic on",micSlash:Kt?"M3 3l18 18":"",toggleMic:()=>{let F=this.V;if(n&&F&&this.S(F.satellite)){this.svc("switch",Kt?"turn_off":"turn_on",{},{entity_id:F.mute||F.satellite.replace("assist_satellite.","switch.")+"_mute"});return}this.clearTalk(),this.setState({muted:!e.muted,talk:null})},clock:h,ampm:g,dayName:u[d.getDay()],monthDay:f[d.getMonth()]+" "+d.getDate(),outTemp:Rn,outLine:Hn,airShort:Nn,inside:le,airCls2:t.smoky?"":"airok",demoLabel:t.queue.length?"Simulate event":"Restart demo",next:()=>this.next(),dayBtnCls:e.mode==="day"?"ghost on":"ghost",dayBtn:e.mode==="day"?"Back to live":"Preview day",previewDay:()=>this.setState({mode:e.mode==="day"?null:"day"}),nightBtnCls:e.mode==="night"?"ghost on":"ghost",nightBtn:e.mode==="night"?"Back to live":"Preview night",previewNight:()=>this.setState({mode:e.mode==="night"?null:"night"}),showTalk:!!e.talk,showCard:!e.talk&&M>0,showEmpty:!e.talk&&M===0,bubbleCls:"bubble"+(!e.talk&&fs.urgent?" urgent":""),cur:fs,pagerTxt:M===1?"1 thing for you":Mt+1+" of "+M,pdots:M>1?q.map((F,T)=>T===Mt?"on":""):[],hasWaiting:s&&J>0,waiting:J,prevCls:M>1?"nbtn":"nbtn dim",nextCls:M>1?"nbtn":"nbtn dim",goPrev:()=>{M>1&&(this._hold=Date.now()+6e4,this.setState({idx:(Mt-1+M)%M,focus:null}))},goNext:()=>{M>1&&(this._hold=Date.now()+6e4,this.setState({idx:(Mt+1)%M,focus:null}))},hasPeek:M>1,peekTitle:M>1?Dt[(Mt+1)%M].title:"",emptyEb:s?"Quiet hours":"Pik's list",emptyT:s?"Nothing urgent":"All caught up",emptyS:s?J>0?J+(J===1?" thing is":" things are")+" waiting for 7 AM. Sleep well.":"Nothing is waiting. Sleep well.":"Even the nerve plant has nothing to say.",tmodeCls:mi.length?"tmode":"",timers:mi.map(F=>{let T=Math.max(0,F.end-de),N=Math.ceil(T/1e3),G=T<=0;return{id:F.id,cls:"tchip"+(G?" tdone":""),left:G?"Done":N>=3600?Math.floor(N/3600)+":"+("0"+Math.floor(N%3600/60)).slice(-2)+":"+("0"+N%60).slice(-2):Math.floor(N/60)+":"+("0"+N%60).slice(-2),label:F.label,dash:"stroke-dashoffset:"+(163.4*(1-T/F.total)).toFixed(1),btn:G?"Stop":"\xD7",aria:G?"Stop the "+F.label+" timer":"Cancel the "+F.label+" timer",stop:()=>{n?this.svc("script","kitchen_timer_stop",{slot:F.id}):this.stopTimer(F.id),G||this.flash(F.label+" timer canceled.")}}}),pebsCls:gs>=6?"pebs five six":gs>=5?"pebs five":"pebs",cel:Et,showUpc:n,upcOn:jn,upc:cs.slice(0,2).map(F=>({when:Wt(F.start,de),what:F.summary,where:(F.location||"").split(",")[0]})),celBig:Et?String(Et.bottles):"",celLine:Et?Et.bottles?"Worth about $"+Math.round(Et.value).toLocaleString():"Send Pik a bottle photo":"",openCellar:()=>this.navigate(this.C.cellar&&this.C.cellar.path||"/dashboard-cellar/cellar"),out:us,np:Y,npTitle:Y?Y.title:"",npSub:Y?(Y.playing?"":"Paused \xB7 ")+"Echo Show"+(Y.sub?" \xB7 "+Y.sub:""):"",eqCls:Y&&Y.playing?"eq on":"eq",npIcon:Y&&Y.playing?Ln:Pn,npToggleLbl:Y&&Y.playing?"Pause":"Play",npToggle:()=>{if(n){Te("media_play_pause");return}t.np&&this.setState({np:Object.assign({},t.np,{playing:!t.np.playing})})},volDown:()=>{if(n){Te("volume_down");return}let F=Math.max(1,(e.vol||5)-1);this.setState({vol:F}),this.flash("Echo volume "+F)},volUp:()=>{if(n){Te("volume_up");return}let F=Math.min(10,(e.vol||5)+1);this.setState({vol:F}),this.flash("Echo volume "+F)},npStop:()=>{if(n){Te("media_stop"),this.flash("Stopped the Echo Show.");return}this.setState({np:null}),this.flash("Stopped the Echo Show.")},hasEnergy:ds,pebEnCls:"peb"+(nt?" out":""),modeTxt:nt?"Grid outage":r?"After dark":"Solar day",bfillCls:"bfill"+(R.bat>0?" chg":R.bat<0?" dis":"")+(nt?" out":""),bfillStyle:"width:"+R.pct+"%",pebEnLine:n?nt?"Grid's down \xB7 tap for details":R.main||"":nt?"Grid's down \xB7 tap for details":r?"The battery is running the house":"Charging from the sun",pebPlCls:"pv"+(k.length?" dry":""),plBig:k.length?String(k.length):String(n?Ki(this.plantItems):ts),plBigSub:k.length?k.length===1?"group thirsty":"groups thirsty":"plants happy",gdots:v.map(F=>F.isDry?"dry":F.cls.endsWith("wet")?"wet":""),groupCount:b.length,plShort:k.length?k.map(F=>F.room).join(" \u2192 "):"Everyone's had a drink",setpoint:De===null?"\u2013":String(De),heatWord:Ee,insideLine:le?"It's "+le+" inside":"",nOn:qn,nLights:Gn,lightsCls:Me.length>4?"lights many":"lights",waterWord:In,page:ms,sheetOpen:ms!=="home",goHome:Pe("home"),openEnergy:Pe("energy"),openPlants:Pe("plants"),openControls:Pe("controls"),e:R,ewinCls:"ewin"+(nt?" out":""),energyAria:R.main+". "+R.sub+".",solarFlow:R.solar>0?"flow w-sun on":"flow w-sun",gridFlow:On,batFlow:R.bat<0?"flow w-bat on":R.bat>0?"flow w-bat on rev":"flow w-bat",solarLbl:r?"SOLAR \xB7 ASLEEP":"SOLAR",solarVal:ae(R.solar),houseVal:ae(R.house),gridLbl:nt?"GRID \xB7 DOWN":(R.grid||0)>0?"GRID \xB7 EXPORT":(R.grid||0)<0?"GRID \xB7 IMPORT":"GRID \xB7 IDLE",gridVal:nt?"Offline":ae(R.grid),batStyle:"height:"+ps+"px;y:"+(17-Number(ps)).toFixed(1)+"px",batVal:R.pct+"% \xB7 "+(R.bat>0?"+":"\u2212")+ae(R.bat),gridStat:nt?"Down":(R.grid||0)>0?"Sending "+ae(R.grid):(R.grid||0)<0?"Using "+ae(R.grid):"Idle",showEssentials:nt&&!t.essentials,essentialsOn:()=>{this.applyFx("essentials"),this.setState({cards:this.cur().cards.filter(F=>F!=="outage")}),this.flash("Essentials only. That roughly doubles the time left.")},groups:v,plantsEb:"Plants \xB7 "+(n?Ki(this.plantItems):ts)+" in "+b.length+" groups",plHead:k.length?k.length+" thirsty":"All happy",routeLbl:k.length?"Watering route":"All caught up",routeHead:k.length>1?k.length+" stops, about "+C+" minutes":k.length?"One stop, about "+C+" minutes":"Nothing to water today",routeStops:Un,hasRoute:k.length>0,routeBtn:x?"Log the whole route":"Log it",logRoute:()=>{this.water(y),this.setState({cards:this.cur().cards.filter(F=>F!=="plants")}),this.flash(x?"Logged: "+k.length+" groups watered.":"Logged: watered.")},down:()=>ls(-1),up:()=>ls(1),thermoSub:(Ee?Ee.charAt(0).toUpperCase()+Ee.slice(1):"")+(le?" \xB7 it's "+le+" inside":""),lightsEb:n?"Lights":"Lights \xB7 Wemo + Leviton",lights:Me.map(F=>({name:F.name,cls:F.on?"lp on":"lp",state:F.on?F.of>1&&F.n<F.of?F.n+" of "+F.of+" on":"On":"Off",pressed:F.on?"true":"false",toggle:F.toggle})),hasYard:!n||!!st,yardName:n?"Yard \xB7 "+(st?.name||"Rachio"):"Yard \xB7 Rachio",yardTxt:n?bt(st)?"On standby \xB7 not watering":"Running its schedule":"Skipping while it's freezing",hasYardBtn:n&&!!st,yardBtn:bt(st)?"Resume":"Pause",toggleYard:()=>{if(!st)return;let F=bt(st);this.svc("switch",F?"turn_off":"turn_on",{},{entity_id:st.standby}),this.flash(F?"The yard sprinklers are back on their schedule.":"The yard sprinklers are on standby.")},hasGarden:!n||!!ot,gardenName:n?"Garden \xB7 "+(ot?.name||"B-Hyve"):"Garden \xB7 B-Hyve",gardenTxt:n?bt(ot)?"Paused":"Running its schedule":t.garden?"Drip runs on its schedule":"Paused until March 1",gardenBtn:n?bt(ot)?"Resume":"Pause":t.garden?"Pause until March":"Resume",toggleGarden:()=>{if(n){if(!ot)return;let F=bt(ot);this.svc("switch",F?"turn_off":"turn_on",{},{entity_id:ot.standby}),this.flash(F?"The garden is back on its schedule.":"The garden watering is paused.");return}this.setState({garden:!t.garden}),this.flash(t.garden?"The garden drip is paused until March 1.":"The garden drip is back on schedule.")},hasCamera:!n||!!this.C.doorbell?.camera,camLabel:n?(this.C.doorbell?.name||"Ring")+" live view":"Ring live view",camera:()=>{n&&this.C.doorbell?.camera?this.moreInfo(this.C.doorbell.camera):this.flash("Opening the front door camera.")},hasToast:!!e.toast,toast:e.toast||""}}render(){let t=this.renderVals(),e=t.cur;return p`<div class="app ${t.appCls} ${t.themeCls}${this.size==="wide"?"":" flow "+this.size}">
<header class="top">
<div class="clock">${t.clock}<span>${t.ampm}</span></div>
<div class="date">${t.dayName}<br>${t.monthDay}</div>
<div class="sep"></div>
${t.outTemp?p`<div class="wx"><b>${t.outTemp}</b>${t.outLine}${t.airShort?p` · <span class=${t.airCls2}>${t.airShort}</span>`:m}</div>
<div class="sep"></div>`:m}
${t.inside?p`<div class="wx"><b>${t.inside}</b>inside</div>`:m}
${t.showUpc?p`<div class=${"upc"+(t.upcOn?"":" ph")}>
<span class="eb">Coming up</span>
${t.upcOn?t.upc.length?t.upc.map(i=>p`<span class="ul"><b>${i.when}</b> ${i.what}${i.where?p`<i> · ${i.where}</i>`:m}</span>`):p`<span class="ul">Nothing on the calendar this week.</span>`:p`<span class="ul">Plans you send Pik show here once the shared calendar is connected.</span>`}
</div>`:m}
${this.isMock?p`<div class="demo">
<button type="button" class="dbtn" @click=${t.next}>＋ ${t.demoLabel}</button>
<button type="button" class=${t.dayBtnCls} @click=${t.previewDay}>${t.dayBtn}</button>
<button type="button" class=${t.nightBtnCls} @click=${t.previewNight}>${t.nightBtn}</button>
</div>`:m}
</header>
<section class="stage">
<div class="pikcol ${t.tmodeCls}">
<button type="button" class="pikbtn pik p-${t.pik}" aria-label="Talk to Pik" @click=${t.talk}>
${at(t.pikAria)}
</button>
<div class="pikname"><b>Pik</b><span class=${t.pillCls}>${t.pikLabel}</span>${t.showMic?p`<button type="button" class=${t.micCls} aria-pressed=${t.micPressed} aria-label=${t.micLabel} @click=${t.toggleMic}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v3"></path><path d=${t.micSlash}></path></svg></button>`:m}</div>
${t.timers.length?p`<div class="timers">${Rt(t.timers,i=>i.id,i=>p`<div class=${i.cls}><svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true"><circle class="tr-bg" cx="32" cy="32" r="26"></circle><circle class="tr-fg" cx="32" cy="32" r="26" style=${i.dash}></circle></svg><div class="tt"><b>${i.left}</b><span>${i.label}</span></div><button type="button" class="tx" aria-label=${i.aria} @click=${i.stop}>${i.btn}</button></div>`)}</div>`:m}
</div>
<div class=${t.bubbleCls} aria-live="polite">
${t.showTalk?p`<div class="btop"><span class="eb">You asked</span>${t.capDots.length?p`<span class="pdots">${t.capDots.map(i=>p`<i class=${i}></i>`)}</span>`:m}</div>
<p class="q">“${t.q}”</p>
<p class=${"ans "+(t.a.length>260?"s4":t.a.length>170?"s3":t.a.length>100?"s2":"s1")}>${t.a}</p>`:m}
${t.showCard?p`<div class="btop"><span class="eb">${t.pagerTxt}</span><span class="pdots">${t.pdots.map(i=>p`<i class=${i}></i>`)}</span>${t.hasWaiting?p`<span class="wait">· ${t.waiting} waiting for morning</span>`:m}
<span class="nav"><button type="button" class=${t.prevCls} aria-label="Previous" @click=${t.goPrev}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"></path></svg></button><button type="button" class=${t.nextCls} aria-label="Next" @click=${t.goNext}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"></path></svg></button></span></div>
<div class="cat"><i class="cd ${e.cat}"></i><span class="eb">${e.urgent?p`<span class="utag">Urgent · </span>`:m}${e.label}</span></div>
<h2 class="btitle">${e.title}</h2>
<p class="bdetail">${e.detail}</p>
<div class="acts"><button type="button" class="pbtn" @click=${e.onPrimary}>${e.primary}</button>${e.hasSecondary?p`<button type="button" class="sbtn" @click=${e.onSecondary}>${e.secondary}</button>`:m}${t.hasPeek?p`<button type="button" class="peek" @click=${t.goNext}><span class="eb">Next</span><span class="pt">${t.peekTitle}</span><span aria-hidden="true">›</span></button>`:m}</div>`:m}
${t.showEmpty?p`<div class="btop"><span class="eb">${t.emptyEb}</span></div>
<h2 class="btitle" style="margin-top: 26px">${t.emptyT}</h2>
<p class="bdetail">${t.emptyS}</p>`:m}
</div>
</section>
<section class=${t.pebsCls}>
${t.np?p`<div class="peb np">
<span class="nphead"><span class=${t.eqCls}><i></i><i></i><i></i></span><span class="eb">Now playing</span></span>
<span class="npt">${t.npTitle}</span>
<span class="ps" style="margin-top: 4px">${t.npSub}</span>
<span class="npc">
<button type="button" class="nc main" aria-label=${t.npToggleLbl} @click=${t.npToggle}><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d=${t.npIcon}></path></svg></button>
<button type="button" class="nc" aria-label="Volume down" @click=${t.volDown}>−</button>
<button type="button" class="nc" aria-label="Volume up" @click=${t.volUp}>+</button>
<button type="button" class="nc" aria-label="Stop" @click=${t.npStop}>×</button>
</span>
</div>`:m}
${t.hasEnergy?p`<button type="button" class=${t.pebEnCls} @click=${t.openEnergy}>
<span class="eb">Energy · ${t.modeTxt}</span>
<span class="pv">${t.e.pct}%<small>Powerwall</small></span>
<span class="bbar"><span class=${t.bfillCls} style=${t.bfillStyle}></span></span>
<span class="ps">${t.pebEnLine}</span>
</button>`:m}
<button type="button" class="peb" @click=${t.openPlants}>
<span class="eb">Plants · ${t.groupCount} groups</span>
<span class=${t.pebPlCls}>${t.plBig}<small>${t.plBigSub}</small></span>
<span class="gd">${t.gdots.map(i=>p`<i class=${i}></i>`)}</span>
<span class="ps">${t.plShort}</span>
</button>
${t.cel?p`<button type="button" class="peb" @click=${t.openCellar}>
<span class="eb">Cellar</span>
<span class="pv">${t.celBig}<small>${t.celBig==="1"?"bottle":"bottles"}</small></span>
<span class="ps">${t.celLine}</span>
</button>`:m}
${t.out?p`<button type="button" class=${"peb outab"+(t.out.map?" map":"")} @click=${()=>{t.out&&t.out.map&&window.open(t.out.map,"_blank","noopener")}}>
<span class="eb">${t.out.eb}</span>
<span class="pv">${t.out.big}<small>${t.out.small}</small></span>
<span class="ps">${t.out.line}</span>
</button>`:m}
<button type="button" class="peb" @click=${t.openControls}>
<span class="eb">Heat · Ecobee</span>
<span class="pv">${t.setpoint}°<small>${t.heatWord}</small></span>
<span class="ps">${t.insideLine}</span>
</button>
<button type="button" class="peb" @click=${t.openControls}>
<span class="eb">Lights &amp; watering</span>
<span class="pv">${t.nOn}<small>of ${t.nLights} lights on</small></span>
<span class="ps">${t.waterWord}</span>
</button>
</section>
${t.sheetOpen?p`<button type="button" class="scrim" aria-label="Close" @click=${t.goHome}></button>`:m}
${t.page==="energy"?Tn(t):m}
${t.page==="plants"?zn(t):m}
${t.page==="controls"?Bn(t):m}
${t.hasToast?Ye(this.toastN,p`<div class="toast" role="status">${t.toast}</div>`):m}
</div>`}};hi.styles=[Os,Is,js];function pr(){if(document.querySelector('link[data-pik-fonts], link[href*="family=Instrument+Serif"]'))return;let c=document.createElement("link");c.rel="stylesheet",c.href=dr,c.dataset.pikFonts="",document.head.appendChild(c)}if(!customElements.get("pik-house-card")){customElements.define("pik-house-card",hi);let c=window;c.customCards=c.customCards||[],c.customCards.push({type:"pik-house-card",name:"Pik House Feed",description:"Pik, the kitchen counter house feed (Daylight design).",preview:!1})}export{hi as PikHouseCard};
