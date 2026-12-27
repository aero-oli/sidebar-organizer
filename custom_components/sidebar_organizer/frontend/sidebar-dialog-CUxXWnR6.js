import{I as e,R as t,z as i,al as s,ap as o,Z as n,T as r,E as a,G as l,_ as h,W as c,F as d,U as u,a5 as f,a0 as p,n as g,V as m,c as v,a4 as b,a8 as _,ad as w,af as y,ac as x,a3 as k,b as C,d as S,q as O,ak as A,f as P,A as T,J as M,l as $,u as I,P as R,p as E,v as D,k as L,X as B,r as N,D as z,aj as H,j as V,M as G,i as W,ai as U,e as j,w as F,Q as q,ab as Q,ao as Y,a1 as X,L as K,O as Z,S as J,Y as ee,a7 as te,o as ie,aa as se,y as oe,t as ne,h as re,x as ae,a6 as le,m as he,N as ce,H as de,C as ue,a as fe,ag as pe,s as ge,am as me,an as ve,g as be,a9 as _e,K as we,B as ye,ae as xe,$ as ke,a2 as Ce}from"./sidebar-organizer-CQzdYCaI.js";import{g as Se,c as Oe,P as Ae,B as Pe,A as Te,q as Me,b as $e,d as Ie,r as Re,p as Ee,a as De,s as Le,t as Be,k as Ne,V as ze,R as He}from"./index-DVfctvoT.js";function Ve(e){return Object.getOwnPropertySymbols(e).filter(t=>Object.prototype.propertyIsEnumerable.call(e,t))}const Ge="[object RegExp]",We="[object String]",Ue="[object Number]",je="[object Boolean]",Fe="[object Arguments]",qe="[object Symbol]",Qe="[object Date]",Ye="[object Map]",Xe="[object Set]",Ke="[object Array]",Ze="[object ArrayBuffer]",Je="[object Object]",et="[object DataView]",tt="[object Uint8Array]",it="[object Uint8ClampedArray]",st="[object Uint16Array]",ot="[object Uint32Array]",nt="[object Int8Array]",rt="[object Int16Array]",at="[object Int32Array]",lt="[object Float32Array]",ht="[object Float64Array]";function ct(e){return null==e||"object"!=typeof e&&"function"!=typeof e}function dt(e,t){return ut(e,void 0,e,new Map,t)}function ut(i,s,o,n=new Map,r=void 0){const a=r?.(i,s,o,n);if(void 0!==a)return a;if(ct(i))return i;if(n.has(i))return n.get(i);if(Array.isArray(i)){const e=new Array(i.length);n.set(i,e);for(let t=0;t<i.length;t++)e[t]=ut(i[t],t,o,n,r);return Object.hasOwn(i,"index")&&(e.index=i.index),Object.hasOwn(i,"input")&&(e.input=i.input),e}if(i instanceof Date)return new Date(i.getTime());if(i instanceof RegExp){const e=new RegExp(i.source,i.flags);return e.lastIndex=i.lastIndex,e}if(i instanceof Map){const e=new Map;n.set(i,e);for(const[t,s]of i)e.set(t,ut(s,t,o,n,r));return e}if(i instanceof Set){const e=new Set;n.set(i,e);for(const t of i)e.add(ut(t,void 0,o,n,r));return e}if(e(i))return i.subarray();if(t(i)){const e=new(Object.getPrototypeOf(i).constructor)(i.length);n.set(i,e);for(let t=0;t<i.length;t++)e[t]=ut(i[t],t,o,n,r);return e}if(i instanceof ArrayBuffer||"undefined"!=typeof SharedArrayBuffer&&i instanceof SharedArrayBuffer)return i.slice(0);if(i instanceof DataView){const e=new DataView(i.buffer.slice(0),i.byteOffset,i.byteLength);return n.set(i,e),ft(e,i,o,n,r),e}if("undefined"!=typeof File&&i instanceof File){const e=new File([i],i.name,{type:i.type});return n.set(i,e),ft(e,i,o,n,r),e}if("undefined"!=typeof Blob&&i instanceof Blob){const e=new Blob([i],{type:i.type});return n.set(i,e),ft(e,i,o,n,r),e}if(i instanceof Error){const e=structuredClone(i);return n.set(i,e),e.message=i.message,e.name=i.name,e.stack=i.stack,e.cause=i.cause,e.constructor=i.constructor,ft(e,i,o,n,r),e}if(i instanceof Boolean){const e=new Boolean(i.valueOf());return n.set(i,e),ft(e,i,o,n,r),e}if(i instanceof Number){const e=new Number(i.valueOf());return n.set(i,e),ft(e,i,o,n,r),e}if(i instanceof String){const e=new String(i.valueOf());return n.set(i,e),ft(e,i,o,n,r),e}if("object"==typeof i&&pt(i)){const e=Object.create(Object.getPrototypeOf(i));return n.set(i,e),ft(e,i,o,n,r),e}return i}function ft(e,t,i=e,s,o){const n=[...Object.keys(t),...Ve(t)];for(let r=0;r<n.length;r++){const a=n[r],l=Object.getOwnPropertyDescriptor(e,a);(null==l||l.writable)&&(e[a]=ut(t[a],a,i,s,o))}}function pt(e){switch(i(e)){case Fe:case Ke:case Ze:case et:case je:case Qe:case lt:case ht:case nt:case rt:case at:case Ye:case Ue:case Je:case Ge:case Xe:case We:case qe:case tt:case it:case st:case ot:return!0;default:return!1}}function gt(e,t){return dt(e,(t,s,o,n)=>{if("object"==typeof e){if("[object Object]"===i(e)&&"function"!=typeof e.constructor){const t={};return n.set(e,t),ft(t,e,o,n),t}switch(Object.prototype.toString.call(e)){case Ue:case We:case je:{const t=new e.constructor(e?.valueOf());return ft(t,e),t}case Fe:{const t={};return ft(t,e),t.length=e.length,t[Symbol.iterator]=e[Symbol.iterator],t}default:return}}})}function mt(e){return gt(e)}function vt(e,t){if("function"!=typeof e||null!=t&&"function"!=typeof t)throw new TypeError("Expected a function");const i=function(...s){const o=t?t.apply(this,s):s[0],n=i.cache;if(n.has(o))return n.get(o);const r=e.apply(this,s);return i.cache=n.set(o,r)||n,r};return i.cache=new(vt.Cache||Map),i}function bt(e){return e.charAt(0).toUpperCase()+e.slice(1).toLowerCase()}function _t(e){return bt(s(e))}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */vt.Cache=Map;const wt=(e,t,i)=>(i.configurable=!0,i.enumerable=!0,Reflect.decorate&&"object"!=typeof t&&Object.defineProperty(e,t,i),i);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function yt(e,t){return(t,i,s)=>wt(t,i,{get(){return(t=>t.renderRoot?.querySelector(e)??null)(this)}})}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let xt;function kt(e){return(t,i)=>wt(t,i,{get(){return(this.renderRoot??(xt??=document.createDocumentFragment())).querySelectorAll(e)}})}const Ct=(e,t,i,s)=>{const n=i??{...e._sidebarConfig},r=e.hass||e._hass;return o` <ha-form
    .hass="${r}"
    .data="${n}"
    .schema="${t}"
    .configKey="${s?.configKey}"
    .computeLabel="${St}"
    .computeHelper="${Ot}"
    @value-changed="${t=>e._valueChanged(t)}"
  ></ha-form>`};function St(e){if("entity"===e.name&&!e.context?.group_entity)return;return _t((e.label||e.name||e.title||"").replace(/_/g," "))}function Ot(e){return e.helper||void 0}var At="M10,21V19H6.41L10.91,14.5L9.5,13.09L5,17.59V14H3V21H10M14.5,10.91L19,6.41V10H21V3H14V5H17.59L13.09,9.5L14.5,10.91Z",Pt="M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z",Tt="M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z",Mt="M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z",$t="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z",It="M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z",Rt="M7,19V17H9V19H7M11,19V17H13V19H11M15,19V17H17V19H15M7,15V13H9V15H7M11,15V13H13V15H11M15,15V13H17V15H15M7,11V9H9V11H7M11,11V9H13V11H11M15,11V9H17V11H15M7,7V5H9V7H7M11,7V5H13V7H11M15,7V5H17V7H15Z",Et="M12,2C6.47,2 2,6.47 2,12C2,17.53 6.47,22 12,22A10,10 0 0,0 22,12C22,6.47 17.5,2 12,2M8.88,7.82L11,9.94L9.94,11L8.88,9.94L7.82,11L6.76,9.94L8.88,7.82M12,17.5C9.67,17.5 7.69,16.04 6.89,14H17.11C16.31,16.04 14.33,17.5 12,17.5M16.18,11L15.12,9.94L14.06,11L13,9.94L15.12,7.82L17.24,9.94L16.18,11Z",Dt="M2,5.27L3.28,4L20,20.72L18.73,22L15.65,18.92C14.5,19.3 13.28,19.5 12,19.5C7,19.5 2.73,16.39 1,12C1.69,10.24 2.79,8.69 4.19,7.46L2,5.27M12,9A3,3 0 0,1 15,12C15,12.35 14.94,12.69 14.83,13L11,9.17C11.31,9.06 11.65,9 12,9M12,4.5C17,4.5 21.27,7.61 23,12C22.18,14.08 20.79,15.88 19,17.19L17.58,15.76C18.94,14.82 20.06,13.54 20.82,12C19.17,8.64 15.76,6.5 12,6.5C10.91,6.5 9.84,6.68 8.84,7L7.3,5.47C8.74,4.85 10.33,4.5 12,4.5M3.18,12C4.83,15.36 8.24,17.5 12,17.5C12.69,17.5 13.37,17.43 14,17.29L11.72,15C10.29,14.85 9.15,13.71 9,12.28L5.6,8.87C4.61,9.72 3.78,10.78 3.18,12Z",Lt="M5,5H10V7H7V10H5V5M14,5H19V10H17V7H14V5M17,14H19V19H14V17H17V14M10,17V19H5V14H7V17H10Z",Bt="M14,14H19V16H16V19H14V14M5,14H10V19H8V16H5V14M8,5H10V10H5V8H8V5M19,8V10H14V5H16V8H19Z",Nt="M10,9A1,1 0 0,1 11,8A1,1 0 0,1 12,9V13.47L13.21,13.6L18.15,15.79C18.68,16.03 19,16.56 19,17.14V21.5C18.97,22.32 18.32,22.97 17.5,23H11C10.62,23 10.26,22.85 10,22.57L5.1,18.37L5.84,17.6C6.03,17.39 6.3,17.28 6.58,17.28H6.8L10,19V9M11,5A4,4 0 0,1 15,9C15,10.5 14.2,11.77 13,12.46V11.24C13.61,10.69 14,9.89 14,9A3,3 0 0,0 11,6A3,3 0 0,0 8,9C8,9.89 8.39,10.69 9,11.24V12.46C7.8,11.77 7,10.5 7,9A4,4 0 0,1 11,5Z",zt="M13,9H11V7H13M13,17H11V11H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z",Ht="M16,12V4H17V2H7V4H8V12L6,14V16H11.2V22H12.8V16H18V14L16,12Z",Vt="M17.65,6.35C16.2,4.9 14.21,4 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20C15.73,20 18.84,17.45 19.73,14H17.65C16.83,16.33 14.61,18 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6C13.66,6 15.14,6.69 16.22,7.78L13,11H20V4L17.65,6.35Z",Gt="M9.25,5L12.5,1.75L15.75,5H9.25M15.75,19L12.5,22.25L9.25,19H15.75M8.89,14.3H6L5.28,17H2.91L6,7H9L12.13,17H9.67L8.89,14.3M6.33,12.68H8.56L7.93,10.56L7.67,9.59L7.42,8.63H7.39L7.17,9.6L6.93,10.58L6.33,12.68M13.05,17V15.74L17.8,8.97V8.91H13.5V7H20.73V8.34L16.09,15V15.08H20.8V17H13.05Z";
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Wt={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4},Ut=e=>(...t)=>({_$litDirective$:e,values:t});let jt=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,i){this._$Ct=e,this._$AM=t,this._$Ci=i}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{I:Ft}=n,qt=e=>void 0===e.strings,Qt=()=>document.createComment(""),Yt=(e,t,i)=>{const s=e._$AA.parentNode,o=void 0===t?e._$AB:t._$AA;if(void 0===i){const t=s.insertBefore(Qt(),o),n=s.insertBefore(Qt(),o);i=new Ft(t,n,e,e.options)}else{const t=i._$AB.nextSibling,n=i._$AM,r=n!==e;if(r){let t;i._$AQ?.(e),i._$AM=e,void 0!==i._$AP&&(t=e._$AU)!==n._$AU&&i._$AP(t)}if(t!==o||r){let e=i._$AA;for(;e!==t;){const t=e.nextSibling;s.insertBefore(e,o),e=t}}}return i},Xt=(e,t,i=e)=>(e._$AI(t,i),e),Kt={},Zt=(e,t=Kt)=>e._$AH=t,Jt=e=>e._$AH,ei=e=>{e._$AR(),e._$AA.remove()},ti=Ut(class extends jt{constructor(e){if(super(e),e.type!==Wt.PROPERTY&&e.type!==Wt.ATTRIBUTE&&e.type!==Wt.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!qt(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===r||t===a)return t;const i=e.element,s=e.name;if(e.type===Wt.PROPERTY){if(t===i[s])return r}else if(e.type===Wt.BOOLEAN_ATTRIBUTE){if(!!t===i.hasAttribute(s))return r}else if(e.type===Wt.ATTRIBUTE&&i.getAttribute(s)===t+"")return r;return Zt(e),t}}),ii="important",si=" !"+ii,oi=Ut(class extends jt{constructor(e){if(super(e),e.type!==Wt.ATTRIBUTE||"style"!==e.name||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,i)=>{const s=e[i];return null==s?t:t+`${i=i.includes("-")?i:i.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${s};`},"")}update(e,[t]){const{style:i}=e.element;if(void 0===this.ft)return this.ft=new Set(Object.keys(t)),this.render(t);for(const e of this.ft)null==t[e]&&(this.ft.delete(e),e.includes("-")?i.removeProperty(e):i[e]=null);for(const e in t){const s=t[e];if(null!=s){this.ft.add(e);const t="string"==typeof s&&s.endsWith(si);e.includes("-")||t?i.setProperty(e,t?s.slice(0,-11):s,t?ii:""):i[e]=s}}return r}}),ni=l`
  :host *[hidden] {
    display: none;
  }
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }
  *::-webkit-scrollbar {
    width: 0.2em;
    height: 0.2em;
  }
  *::-webkit-scrollbar-thumb {
    background: rgba(0, 0, 0, 0.2);
    border-radius: 8px;
  }
  * {
    scrollbar-width: thin;
    scrollbar-color: rgba(0, 0, 0, 0.2) transparent;
  }

  :host ha-expansion-panel .container.expanded {
    background-color: var(--primary-background-color) !important;
  }

  .config-content {
    display: flex;
    flex-direction: column;
    gap: var(--side-dialog-gutter);
    margin-top: 1rem;
    min-height: 250px;
  }

  .group-list {
    /* border-block: solid 1px var(--divider-color); */
    border-block: 0.5px solid var(--divider-color);
    --mdc-icon-button-size: 42px;
  }
  .group-header {
    height: var(--data-table-row-height, 52px);
    padding-left: 12px;
    padding-inline-start: 12px;
    padding-inline-end: initial;
    width: 100%;
    font-weight: var(--ha-font-weight-medium);
    display: flex;
    align-items: center;
    cursor: pointer;
    background-color: var(--primary-background-color);
  }
  .group-header[uncategorized] {
    background-color: var(--disabled-color);
  }
  .group-item-row {
    position: relative;
    /* width: 100%; */
    justify-content: space-between;
    display: flex;
    align-items: center;
    margin-block: var(--side-dialog-gutter);
  }

  .group-item-row .handle {
    cursor: grab;
    color: var(--secondary-text-color);
    margin-inline-end: var(--side-dialog-padding);
    flex: 0 0 42px;
  }
  .group-name {
    flex: 1 1 auto;
    gap: var(--side-dialog-padding);
    display: flex;
    align-items: center;
  }
  .group-name:hover * {
    cursor: pointer;
    color: var(--primary-color) !important;
  }
  .group-name > ha-icon {
    color: var(--secondary-text-color);
  }
  .group-name-items {
    display: flex;
    flex-direction: column;
  }

  .group-name-items span {
    font-size: 0.8rem;
    color: var(--secondary-text-color);
    line-height: 0.8rem;
  }

  .group-actions {
    display: flex;
    /* gap: 8px; */
    align-items: center;
    /* opacity: 1 !important; */
    margin-inline: var(--side-dialog-gutter);
    color: var(--secondary-text-color);
  }

  /* .group-actions > ha-icon-button {
    color: var(--secondary-text-color);
    --mdc-icon-button-size: 36px;
  } */
  .header-row {
    display: inline-flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    --mdc-icon-button-size: 42px;
    height: auto;
  }
  .header-row.center {
    justify-content: center;
  }
  .header-row.flex-end {
    justify-content: flex-end;
  }

  .header-row.flex-icon {
    justify-content: flex-end;
    background-color: var(--divider-color);
    min-height: 42px;
  }
  .header-row.flex-icon > span {
    margin-inline-start: 0.5rem;
    flex: 1;
  }
  .header-row.flex-icon > ha-icon {
    margin-inline-end: 0.5rem;
    flex: 0;
  }

  .sortable-ghost {
    opacity: 0.5;
    background-color: var(--primary-color);
  }

  #items-preview-wrapper {
    display: flex;
    flex-direction: row;
    gap: var(--side-dialog-gutter);
    justify-content: center;
  }
  @media all and (max-width: 700px), all and (max-height: 500px) {
    #items-preview-wrapper {
      flex-wrap: wrap;
    }
  }
  .items-container {
    display: block;
    border: 1px solid var(--divider-color);
    flex: 1 1 100%;
    height: 100%;
  }
  .selector-container {
    display: block;
    max-height: 300px;
    overflow: auto;
    padding: 6px 4px;
  }
  .preview-container {
    min-width: 230px;
    display: flex;
    flex-direction: column;
    width: 100%;
    border: 1px solid var(--divider-color);
    /* display: block; */
  }
  ul.selected-items {
    list-style-type: none;
    padding-inline-start: 0px;
    font-family: monospace;
    color: var(--codemirror-atom);
    text-align: center;
    line-height: 150%;
    margin: 0;
  }
  ul.selected-items li {
    padding: 0.5rem;
    border-bottom: 0.5px solid var(--divider-color);
    display: flex;
    align-items: anchor-center;
  }
  ul.selected-items li:last-child {
    border-bottom: none;
  }

  ul.selected-items li .handle {
    cursor: grab;
    flex: 0 0 42px;
    color: var(--secondary-text-color);
    margin-inline-end: var(--side-dialog-padding);
  }
  ul.selected-items li .handle:hover {
    cursor: grabbing;
  }

  code {
    font-family: monospace;
    background-color: var(--code-editor-background-color);
    color: var(--codemirror-atom);
    border: 0.5px solid var(--divider-color);
    padding: 2px 4px;
    font-size: inherit;
    text-align: center;
    line-height: 150%;
  }

  pre.rendered {
    clear: both;
    white-space: pre-wrap;
    background-color: var(--secondary-background-color);
    padding: 8px;
    margin-top: 0px;
    margin-bottom: 0px;
    direction: ltr;
    overflow: auto;
    max-height: calc(var(--code-mirror-max-height) - 30px);
  }

  .data-table {
    display: flex;
    flex-direction: column;
    width: 100%;
  }

  .item-row {
    display: flex;
    height: 42px;
    width: 100%;
    align-items: center;
    border-top: 0.5px solid var(--divider-color);
    &:hover {
      background-color: var(--secondary-background-color);
      color: var(--primary-text-color);
    }
  }

  .item-row.top {
    border-top: none;
    user-select: none;
    background-color: var(--primary-background-color);
    color: var(--secondary-text-color);
  }
  .top .cell {
    font-weight: var(--ha-font-weight-medium);
  }

  .cell {
    font-family: var(--ha-font-family-body);
    -webkit-font-smoothing: var(--ha-font-smoothing);
    line-height: var(--ha-line-height-condensed);
    font-weight: var(--ha-font-weight-normal);
    letter-spacing: 0.0178571em;
    text-decoration: inherit;
    text-transform: inherit;
    padding-right: 16px;
    padding-left: 16px;
    min-width: 150px;
    align-self: center;
    overflow: hidden;
    text-overflow: ellipsis;
    flex-shrink: 0;
    box-sizing: border-box;
    flex: 1;
  }
  .cell.icon {
    min-width: 56px;
    flex: 0 0 56px !important;
    display: flex;
    justify-content: center;
    color: var(--secondary-text-color);
    text-align: center;
  }

  .grows {
    flex-grow: 1;
    flex-shrink: 1;
  }
  .cell[square] {
    min-width: 80px;
    flex: 0 0 80px !important;
    display: flex;
    justify-content: center;
    color: var(--secondary-text-color);
    text-align: center;
  }
`;
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class ri extends d{constructor(e){super(),this._utils=u,this._getPanelNotification=e=>{const t=this._config?.notification?.[e];return t},this._getPanelInfo=e=>{const t=this.hass,i=t.panels||{},s=this._getPanelNotification(e),o=this._config?.new_items?.find(t=>t.title===e);return o?{...o,component_name:"new-item"}:{...i[e],icon:i[e]?.icon||"mdi:help-circle-outline",title:this._utils.PANEL.getPanelTitleFromUrlPath(t,e)||i[e]?.title||e,notification:s}},this._computePanelInfoList=e=>(e||this._dialog._initCombiPanels).map(e=>({...this._getPanelInfo(e),group:this._dialog._getGroupOfPanel(e)||void 0,show_in_sidebar:!this._config?.hidden_items?.includes(e)})),e&&(this._configArea=e),this._styleManager=new f({namespace:"sidebar-dialog",throwWarnings:!1})}connectedCallback(){super.connectedCallback()}disconnectedCallback(){super.disconnectedCallback()}static get styles(){return ni}get _dialog(){return this._store.editorDialog}get _config(){return this._store.sidebarConfig}get narrow(){return this._dialog._narrow}get _panelsWithoutNewItems(){const e=this._config?.new_items?.map(e=>e.title)||[];return this._dialog._initCombiPanels.filter(t=>!e.includes(t))}_renderSpacerDiv(){return o`<div style="flex: 1;"></div>`}_computeSelectorOptions(e,t="list",i=!0,s=!0){const o=this._utils.PANEL.getDefaultPanelUrlPath(this.hass);return{select:{multiple:!0,mode:t,options:e.map(e=>{const t=e===o,i=!(!t||s);return{value:e,label:(this._utils.PANEL.getPanelTitleFromUrlPath(this.hass,e)||e)+(t?" (default)":""),disabled:i}}),sort:!0,reorder:i}}}_createHaSelector(e,t,i,s){return o`<ha-selector
      .hass=${this.hass}
      .value=${t}
      .selector=${e}
      .required=${!1}
      .key=${i}
      .subKey=${s}
      id=${p(void 0!==i?`selector-${i}`:void 0)}
      @value-changed=${this._handleSelectorChange}
    ></ha-selector>`}_handleSelectorChange(e){e.stopPropagation();const{key:t,subKey:i}=e.target;e.detail.value}_configChanged(e){const t={...this._config,...e};g(this,"sidebar-config-changed",{config:t})}}h([c({attribute:!1})],ri.prototype,"hass",void 0),h([c({attribute:!1})],ri.prototype,"_store",void 0),h([c({attribute:!1})],ri.prototype,"_utils",void 0);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ai=(e,t,i)=>{const s=new Map;for(let o=t;o<=i;o++)s.set(e[o],o);return s},li=Ut(class extends jt{constructor(e){if(super(e),e.type!==Wt.CHILD)throw Error("repeat() can only be used in text expressions")}dt(e,t,i){let s;void 0===i?i=t:void 0!==t&&(s=t);const o=[],n=[];let r=0;for(const t of e)o[r]=s?s(t,r):r,n[r]=i(t,r),r++;return{values:n,keys:o}}render(e,t,i){return this.dt(e,t,i).values}update(e,[t,i,s]){const o=Jt(e),{values:n,keys:a}=this.dt(t,i,s);if(!Array.isArray(o))return this.ut=a,n;const l=this.ut??=[],h=[];let c,d,u=0,f=o.length-1,p=0,g=n.length-1;for(;u<=f&&p<=g;)if(null===o[u])u++;else if(null===o[f])f--;else if(l[u]===a[p])h[p]=Xt(o[u],n[p]),u++,p++;else if(l[f]===a[g])h[g]=Xt(o[f],n[g]),f--,g--;else if(l[u]===a[g])h[g]=Xt(o[u],n[g]),Yt(e,h[g+1],o[u]),u++,g--;else if(l[f]===a[p])h[p]=Xt(o[f],n[p]),Yt(e,o[u],o[f]),f--,p++;else if(void 0===c&&(c=ai(a,p,g),d=ai(l,u,f)),c.has(l[u]))if(c.has(l[f])){const t=d.get(a[p]),i=void 0!==t?o[t]:null;if(null===i){const t=Yt(e,o[u]);Xt(t,n[p]),h[p]=t}else h[p]=Xt(i,n[p]),Yt(e,o[u],i),o[t]=null;p++}else ei(o[f]),f--;else ei(o[u]),u++;for(;p<=g;){const t=Yt(e,h[g+1]);Xt(t,n[p]),h[p++]=t}for(;u<=f;){const e=o[u++];null!==e&&ei(e)}return this.ut=a,Zt(e,h),r}}),hi=[{name:"show_header_toggle",label:"Show expand/collapse button",helper:"Show a header button to open or close all sidebar groups.",default:!0},{name:"animate_groups",label:"Animate groups",helper:"Animate panels when opening and closing groups.",default:!0},{name:"move_settings_from_fixed",label:"Make Settings movable",helper:"Allow Settings to be placed in a group instead of always staying fixed at the bottom.",default:!1},{name:"force_transparent_background",label:"Transparent sidebar background",helper:"Let the dashboard background show through the sidebar."},{name:"accordion_mode",label:"Keep only one group open",helper:"Opening a group automatically closes the other groups."}],ci=e=>{e||(e=hi.map(e=>e.name));const t=[];return e.forEach(e=>{const i=hi.find(t=>t.name===e);i&&t.push({name:i.name,label:i.label,helper:i.helper,default:i.default||!1,type:"boolean"})}),t},di=e=>({...e,show_header_toggle:!e.hide_header_toggle,animate_groups:!e.animation_off}),ui=(e,t)=>{const{show_header_toggle:i,animate_groups:s,...o}=e;return"boolean"==typeof i&&i!==!t.hide_header_toggle&&(o.hide_header_toggle=!i),"boolean"==typeof s&&s!==!t.animation_off&&(o.animation_off=!s),o},fi=m(e=>[{title:"Header",icon:"mdi:format-title",schema:[{name:"header_title",label:"Sidebar title",helper:"Text shown at the top of the sidebar.",type:"string"},...ci(["show_header_toggle"])]},{title:"Group behaviour",icon:"mdi:folder-outline",schema:[...ci(["accordion_mode","animate_groups"]),...e.animation_off?[]:[{name:"animation_delay",label:"Animation delay",selector:{number:{min:0,max:100,step:10,mode:"slider",unit_of_measurement:"ms"}},helper:"Time between each panel appearing when a group opens. Lower is faster.",default:50}],...ci(["move_settings_from_fixed"]),{name:"text_transformation",label:"Group name capitalization",default:"capitalize",selector:{select:{mode:"dropdown",options:v.map(e=>({value:e,label:e.charAt(0).toUpperCase()+e.slice(1)}))}}}]},{title:"Size",icon:"mdi:arrow-expand-horizontal",schema:[{name:"width",label:"Sidebar width",helper:"Optional width, for example 300px or 20%. Leave blank to use Home Assistant’s default.",type:"string"}]}]),pi=()=>ci(["force_transparent_background"]),gi=["light","dark"],mi=(e=!1)=>[{name:"custom_theme",type:"grid",flatten:!0,schema:[{name:"theme",label:"Sidebar theme",required:!1,selector:{theme:{include_default:!1}}},{name:"mode",label:"Theme mode",required:!1,disabled:e,selector:{select:{mode:"dropdown",options:gi.map(e=>({value:e,label:e.charAt(0).toUpperCase()+e.slice(1)}))}}}]}],vi=["more-info","toggle","navigate","url","perform-action","assist","none"],bi={tap_action:"Tap behavior",hold_action:"Hold behavior",double_tap_action:"Double tap behavior",icon_tap_action:"Icon tap behavior",icon_hold_action:"Icon hold behavior",icon_double_tap_action:"Icon double tap behavior"},_i=(e=!1)=>[{name:"",type:"optional_actions",flatten:!0,schema:(e?["hold_action","double_tap_action"]:["tap_action","hold_action","double_tap_action"]).map(e=>({name:e,label:bi[e],selector:{ui_action:{actions:vi,default_action:"none"}}}))}],wi={items:"Individual Items Configuration",groups:"Groups Configuration"},yi={items:"Select an item",groups:"Select a group"},xi={groups:"A group entry applies to all panels in the group.",items:"If a panel is included in a group with a visibility setting, the individual panel setting will be ignored in favor of the group setting."};vt((e,t)=>[{title:wi[e]||e,type:"expandable",expanded:!0,flatten:!1,required:!1,name:e,helper:xi[e]||"",schema:[{name:"",selector:{object:{label_field:"name",description_field:"value",multiple:!0,fields:{name:{label:yi[e]||"Name",selector:t,required:!1},value:{label:"Visibility Template",selector:{template:{preview:!0}},required:!1}}}}}]}]);const ki=e=>e?_t(e.trim()):"Ungrouped";let Ci=class extends ri{constructor(){super(Se.NEW_ITEMS),this.embedded=!1,this._selectedItemIndex=null,this._selectedItem=null,this._yamlMode=!1,this._actionsSchema=[{title:"Interaction",type:"expandable",flatten:!0,iconPath:Nt,schema:[{name:"entity",selector:{entity:{}},helper:"Entity to control when the button is pressed"},..._i()]}],this._iconTemplateSchema=[{type:"expandable",title:"Icon template",iconPath:Et,expanded:!1,schema:[{name:"icon_template",selector:{template:{}}}]}],this._configSchema=m(()=>[{type:"grid",schema:[{name:"icon",label:"Item Icon",selector:{icon:{}}},{name:"url_path",label:"Destination",helper:"Home Assistant path or full URL. Leave blank for an action-only item.",type:"string"},{name:"target",label:"Open in",selector:{select:{mode:"dropdown",options:[{value:"_self",label:"This window"},{value:"_blank",label:"New window"}]}}}]}]),this._computeLabel=e=>{if("entity"===e.name&&!e.context?.group_entity)return;return _t((e.label||e.name||e.title||"").replace(/_/g," "))},this._computeHelper=e=>e.helper||void 0,this._handleDeleteItem=async e=>{const t=this._sidebarConfig.new_items[e].title;if(!await w(this,`Are you sure you want to delete the item "${t}"?`,"Delete"))return;const i=[...this._sidebarConfig.new_items||[]];i.splice(e,1),this._sidebarConfig={...this._sidebarConfig,new_items:i},this._handleRemoveItem(t),this._selectedItemIndex=null,this.dispatchEvent(new CustomEvent("item-deleted",{bubbles:!0,composed:!0})),this._dispatchConfig(this._sidebarConfig),this.requestUpdate()},this._handleRemoveItem=e=>{this._updateItemAssignments(e)},this._toggleRenameItem=async e=>{const t=this._sidebarConfig.new_items[e].title;let i=await y(this,"Enter new item title","Rename Item","Rename","Cancel");if(!i||""===i)return;if(i=i.trim(),!i||i===t)return;if(Object.hasOwn(this.hass.panels||{},i)||this._sidebarConfig.new_items?.some(e=>e.title===i))return void await x(this,"An item with this name already exists. Choose a different name.");this._updateItemAssignments(t,i);const s=[...this._sidebarConfig.new_items||[]];s[e]={...s[e],title:i},this._sidebarConfig={...this._sidebarConfig,new_items:s},this._dispatchConfig(this._sidebarConfig),this._selectedItemIndex=e,this.dispatchEvent(new CustomEvent("item-renamed",{detail:{title:i},bubbles:!0,composed:!0})),this.requestUpdate()},this._togglePromptNewItem=async()=>{let e=await y(this,"Enter new item title","New Item","Add","Cancel");if(!e||""===e)return;if(e=e.trim(),!e)return;if(Object.hasOwn(this.hass.panels||{},e)||this._sidebarConfig.new_items?.some(t=>t.title===e))return void await x(this,"An item with this name already exists. Choose a different name.");const t={title:e,icon:`mdi:alpha-${e.charAt(0).toLowerCase()}-circle`},i=[...this._sidebarConfig.new_items||[]];i.push(t),this._sidebarConfig={...this._sidebarConfig,new_items:i},this._dispatchConfig(this._sidebarConfig),this._selectedItemIndex=i.length-1,this.requestUpdate()}}willUpdate(e){if(this.embedded&&(e.has("itemTitle")||e.has("_sidebarConfig"))){const e=this._sidebarConfig?.new_items?.findIndex(e=>e.title===this.itemTitle)??-1;this._selectedItemIndex=e>=0?e:null}}firstUpdated(e){super.firstUpdated(e)}updated(e){super.updated(e),e.has("_selectedItemIndex")&&(null!==this._selectedItemIndex?(this._selectedItem=this._sidebarConfig.new_items[this._selectedItemIndex],this.embedded||this._toggleItemInPreview(this._selectedItem.title)):(this._selectedItem=null,this._yamlMode=!1,this._dialog._dialogPreview._hightlightItem(null)))}render(){return this.hass&&this._sidebarConfig?null===this._selectedItemIndex?this._renderNewItemsList():this._renderSelectedItem():o`<div>Loading...</div>`}_renderNewItemsList(){if(null!==this._selectedItemIndex)return a;const e=o` <ha-button size="s" @click=${this._togglePromptNewItem}>Add new item </ha-button> `,t=this._sidebarConfig?.new_items||[],i=o`
      ${t.length?o`
            <div class="group-list">
              ${li(t,e=>e.title,(e,t)=>{const{icon:i,title:s}=e;return o`
                    <div class="group-item-row" style="padding-inline-start: 1rem">
                      <button class="group-name" @click=${()=>this._selectedItemIndex=t}>
                        <ha-icon .icon=${i}></ha-icon>
                        <div class="group-name-items">
                          ${s}
                          <span>${ki(this.getGroupKey(s))}</span>
                        </div>
                      </button>
                      <div class="group-actions">
                        <ha-icon-button .label=${"Edit item"} @click=${()=>this._selectedItemIndex=t}>
                          <ha-icon icon="mdi:pencil"></ha-icon
                        ></ha-icon-button>
                        <ha-icon-button .label=${"Delete item"} @click=${this._handleDeleteItem.bind(this,t)}>
                          <ha-icon icon="mdi:trash-can-outline"></ha-icon
                        ></ha-icon-button>
                      </div>
                    </div>
                  `})}
            </div>
          `:o`<div>No new items added yet</div>`}
    `;return o`
      <div class="config-content">
        ${i}
        <div class="header-row flex-end">${e}</div>
      </div>
    `}_renderSelectedItem(){if(null===this._selectedItemIndex)return a;const e=C.BTN_LABEL,t=this._sidebarConfig.new_items[this._selectedItemIndex],i=o` <div class="header-row">
      <ha-icon-button
        .label=${"Back to items"}
        .path=${Tt}
        @click=${()=>this._selectedItemIndex=null}
      >
      </ha-icon-button>
    </div>`,s={...t},n=this.getGroupKey(t.title),r=ki(n),l={icon:s?.icon,url_path:s?.url_path,target:s?.target||"_self"},h=k(s,["entity","tap_action","hold_action","double_tap_action"]),c={icon_template:s.icon_template},d=this._configSchema(),u=this._actionsSchema,f=this._iconTemplateSchema;return o`
      ${this.embedded?a:i}
      <div class="config-content">
        ${this._yamlMode?o`
              <ha-yaml-editor
                .hass=${this.hass}
                .defaultValue=${s}
                .copyToClipboard=${!0}
                .required=${!0}
                @value-changed=${e=>{const{isValid:t,value:i}=e.detail;t&&(this._sidebarConfig.new_items[this._selectedItemIndex]=i,this._dispatchConfig(this._sidebarConfig))}}
              ></ha-yaml-editor>
            `:o`
              <div class="group-item-row item-name-row" ?embedded=${this.embedded}>
                ${this.embedded?a:o`<div class="group-name">
                  <ha-icon .icon=${t.icon}></ha-icon>
                  <div class="group-name-items">${t.title}<span>${r}</span></div>
                </div>`}
                <div class="group-actions">
                  <ha-button
                    appearance="plain"
                    size="s"
                    @click=${this._toggleRenameItem.bind(this,this._selectedItemIndex)}
                    >Rename</ha-button
                  >
                  ${this.embedded?o`<ha-button
                        appearance="plain"
                        destructive
                        @click=${()=>this._handleDeleteItem(this._selectedItemIndex)}
                        >Delete item</ha-button
                      >`:a}
                </div>
              </div>

              ${this._createHaForm(l,d,"base")}
              ${this._createHaForm(h,u,"actions")}
              ${this._createHaForm(c,f,"icon_template","icon-template-form")}
            `}
        <div class="header-row flex-end">
          <ha-button
            appearance="plain"
            size="s"
            @click=${()=>{this._yamlMode=!this._yamlMode}}
            >${this._yamlMode?e.SHOW_VISUAL_EDITOR:e.SHOW_CODE_EDITOR}</ha-button
          >
        </div>
      </div>
    `}getGroupKey(e){return this._dialog._getGroupOfPanel(e)||void 0}_toggleItemInPreview(e){const t=this._dialog._getGroupOfPanel(e);t&&null!==t&&["bottom_items","bottom_grid_items"].includes(t)?this._dialog._dialogPreview._toggleBottomPanel(t):this._dialog._dialogPreview._toggleGroup(t),this._dialog._dialogPreview._hightlightItem(e)}_createHaForm(e,t,i,s){return o`
      <ha-form
        .hass=${this.hass}
        .data=${e}
        .schema=${t}
        .configKey=${i}
        .computeLabel=${this._computeLabel}
        .computeHelper=${this._computeHelper}
        @value-changed=${this._valueChanged}
        id=${p(s||void 0)}
      >
      </ha-form>
    `}_valueChanged(e){if(e.stopPropagation(),null===this._selectedItemIndex)return;const t=this._selectedItemIndex,i={...this._sidebarConfig.new_items[t]},s=e.detail.value,o=e.target.configKey;let n={};if("base"===o)n={...s};else if("actions"===o){const e=k(i,["entity","tap_action","hold_action","double_tap_action"]);JSON.stringify(e)!==JSON.stringify(s)&&(n={...s})}else"icon_template"===o&&JSON.stringify(i.icon_template)!==JSON.stringify(s.icon_template)&&(n={icon_template:s.icon_template});if(Object.keys(n).length>0){const e={...i,...n},s=[...this._sidebarConfig.new_items||[]];s[t]=e,this._sidebarConfig={...this._sidebarConfig,new_items:s},this._selectedItem={...e},this._dispatchConfig(this._sidebarConfig)}}_updateItemAssignments(e,t){const i=i=>i.flatMap(i=>i===e?t?[t]:[]:[i]),s=i=>{if(!i||!Object.hasOwn(i,e))return i;const s={...i};return t&&(s[t]=s[e]),delete s[e],s};this._sidebarConfig={...this._sidebarConfig,...this._sidebarConfig.hidden_items?{hidden_items:i(this._sidebarConfig.hidden_items)}:{},...this._sidebarConfig.notification?{notification:s(this._sidebarConfig.notification)}:{},...this._sidebarConfig.visibility_templates?.items?{visibility_templates:{...this._sidebarConfig.visibility_templates,items:s(this._sidebarConfig.visibility_templates.items)}}:{},...this._sidebarConfig.custom_groups?{custom_groups:Object.fromEntries(Object.entries(this._sidebarConfig.custom_groups).map(([e,t])=>[e,i(t)]))}:{},...this._sidebarConfig.bottom_groups?{bottom_groups:Object.fromEntries(Object.entries(this._sidebarConfig.bottom_groups).map(([e,t])=>[e,i(t)]))}:{},...this._sidebarConfig.bottom_items?{bottom_items:i(this._sidebarConfig.bottom_items)}:{},...this._sidebarConfig.bottom_grid_items?{bottom_grid_items:i(this._sidebarConfig.bottom_grid_items)}:{}}}_dispatchConfig(e){const t=new CustomEvent("sidebar-changed",{detail:e,bubbles:!0,composed:!0});this.dispatchEvent(t)}static get styles(){return[super.styles,l`
        button.group-name {
          background: transparent;
          border: 0;
          color: var(--primary-text-color);
          cursor: pointer;
          font: inherit;
          text-align: start;
        }
        button:focus-visible {
          outline: 2px solid var(--primary-color);
          outline-offset: 2px;
        }
        .config-content {
          margin-top: 0;
          min-height: 0;
        }
        .item-name-row[embedded] { background: transparent; border: 0; padding-inline: 0; justify-content: flex-end; }
        .item-name-row {
          padding: 0.5em;
          border: 1px solid var(--divider-color);
          border-radius: 4px;
          background-color: var(--secondary-background-color);
        }
      `]}};h([c({attribute:!1})],Ci.prototype,"_sidebarConfig",void 0),h([c({type:Boolean})],Ci.prototype,"embedded",void 0),h([c({attribute:!1})],Ci.prototype,"itemTitle",void 0),h([b()],Ci.prototype,"_selectedItemIndex",void 0),h([b()],Ci.prototype,"_selectedItem",void 0),h([b()],Ci.prototype,"_yamlMode",void 0),Ci=h([_("sidebar-dialog-new-items")],Ci);
/*!
 * iro.js v5.5.2
 * 2016-2021 James Daniel
 * Licensed under MPL 2.0
 * github.com/jaames/iro.js
 */
var Si,Oi,Ai,Pi,Ti,Mi={},$i=[],Ii=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|^--/i;function Ri(e,t){for(var i in t)e[i]=t[i];return e}function Ei(e){var t=e.parentNode;t&&t.removeChild(e)}function Di(e,t,i){var s,o,n,r,a=arguments;if(t=Ri({},t),arguments.length>3)for(i=[i],s=3;s<arguments.length;s++)i.push(a[s]);if(null!=i&&(t.children=i),null!=e&&null!=e.defaultProps)for(o in e.defaultProps)void 0===t[o]&&(t[o]=e.defaultProps[o]);return r=t.key,null!=(n=t.ref)&&delete t.ref,null!=r&&delete t.key,Li(e,t,r,n)}function Li(e,t,i,s){var o={type:e,props:t,key:i,ref:s,__k:null,__p:null,__b:0,__e:null,l:null,__c:null,constructor:void 0};return Si.vnode&&Si.vnode(o),o}function Bi(e){return e.children}function Ni(e){if(null==e||"boolean"==typeof e)return null;if("string"==typeof e||"number"==typeof e)return Li(null,e,null,null);if(null!=e.__e||null!=e.__c){var t=Li(e.type,e.props,e.key,null);return t.__e=e.__e,t}return e}function zi(e,t){this.props=e,this.context=t}function Hi(e,t){if(null==t)return e.__p?Hi(e.__p,e.__p.__k.indexOf(e)+1):null;for(var i;t<e.__k.length;t++)if(null!=(i=e.__k[t])&&null!=i.__e)return i.__e;return"function"==typeof e.type?Hi(e):null}function Vi(e){var t,i;if(null!=(e=e.__p)&&null!=e.__c){for(e.__e=e.__c.base=null,t=0;t<e.__k.length;t++)if(null!=(i=e.__k[t])&&null!=i.__e){e.__e=e.__c.base=i.__e;break}return Vi(e)}}function Gi(e){(!e.__d&&(e.__d=!0)&&1===Oi.push(e)||Pi!==Si.debounceRendering)&&(Pi=Si.debounceRendering,(Si.debounceRendering||Ai)(Wi))}function Wi(){var e,t,i,s,o,n,r,a;for(Oi.sort(function(e,t){return t.__v.__b-e.__v.__b});e=Oi.pop();)e.__d&&(i=void 0,s=void 0,n=(o=(t=e).__v).__e,r=t.__P,a=t.u,t.u=!1,r&&(i=[],s=Xi(r,o,Ri({},o),t.__n,void 0!==r.ownerSVGElement,null,i,a,null==n?Hi(o):n),Ki(i,o),s!=n&&Vi(o)))}function Ui(e,t,i,s,o,n,r,a,l){var h,c,d,u,f,p,g,m=i&&i.__k||$i,v=m.length;if(a==Mi&&(a=null!=n?n[0]:v?Hi(i,0):null),h=0,t.__k=ji(t.__k,function(i){if(null!=i){if(i.__p=t,i.__b=t.__b+1,null===(d=m[h])||d&&i.key==d.key&&i.type===d.type)m[h]=void 0;else for(c=0;c<v;c++){if((d=m[c])&&i.key==d.key&&i.type===d.type){m[c]=void 0;break}d=null}if(u=Xi(e,i,d=d||Mi,s,o,n,r,null,a,l),(c=i.ref)&&d.ref!=c&&(g||(g=[])).push(c,i.__c||u,i),null!=u){if(null==p&&(p=u),null!=i.l)u=i.l,i.l=null;else if(n==d||u!=a||null==u.parentNode){e:if(null==a||a.parentNode!==e)e.appendChild(u);else{for(f=a,c=0;(f=f.nextSibling)&&c<v;c+=2)if(f==u)break e;e.insertBefore(u,a)}"option"==t.type&&(e.value="")}a=u.nextSibling,"function"==typeof t.type&&(t.l=u)}}return h++,i}),t.__e=p,null!=n&&"function"!=typeof t.type)for(h=n.length;h--;)null!=n[h]&&Ei(n[h]);for(h=v;h--;)null!=m[h]&&es(m[h],m[h]);if(g)for(h=0;h<g.length;h++)Ji(g[h],g[++h],g[++h])}function ji(e,t,i){if(null==i&&(i=[]),null==e||"boolean"==typeof e)t&&i.push(t(null));else if(Array.isArray(e))for(var s=0;s<e.length;s++)ji(e[s],t,i);else i.push(t?t(Ni(e)):e);return i}function Fi(e,t,i,s,o){var n;for(n in i)n in t||Qi(e,n,null,i[n],s);for(n in t)o&&"function"!=typeof t[n]||"value"===n||"checked"===n||i[n]===t[n]||Qi(e,n,t[n],i[n],s)}function qi(e,t,i){"-"===t[0]?e.setProperty(t,i):e[t]="number"==typeof i&&!1===Ii.test(t)?i+"px":null==i?"":i}function Qi(e,t,i,s,o){var n,r,a,l,h;if("key"===(t=o?"className"===t?"class":t:"class"===t?"className":t)||"children"===t);else if("style"===t)if(n=e.style,"string"==typeof i)n.cssText=i;else{if("string"==typeof s&&(n.cssText="",s=null),s)for(r in s)i&&r in i||qi(n,r,"");if(i)for(a in i)s&&i[a]===s[a]||qi(n,a,i[a])}else"o"===t[0]&&"n"===t[1]?(l=t!==(t=t.replace(/Capture$/,"")),h=t.toLowerCase(),t=(h in e?h:t).slice(2),i?(s||e.addEventListener(t,Yi,l),(e.t||(e.t={}))[t]=i):e.removeEventListener(t,Yi,l)):"list"!==t&&"tagName"!==t&&"form"!==t&&!o&&t in e?e[t]=null==i?"":i:"function"!=typeof i&&"dangerouslySetInnerHTML"!==t&&(t!==(t=t.replace(/^xlink:?/,""))?null==i||!1===i?e.removeAttributeNS("http://www.w3.org/1999/xlink",t.toLowerCase()):e.setAttributeNS("http://www.w3.org/1999/xlink",t.toLowerCase(),i):null==i||!1===i?e.removeAttribute(t):e.setAttribute(t,i))}function Yi(e){return this.t[e.type](Si.event?Si.event(e):e)}function Xi(e,t,i,s,o,n,r,a,l,h){var c,d,u,f,p,g,m,v,b,_,w=t.type;if(void 0!==t.constructor)return null;(c=Si.__b)&&c(t);try{e:if("function"==typeof w){if(v=t.props,b=(c=w.contextType)&&s[c.__c],_=c?b?b.props.value:c.__p:s,i.__c?m=(d=t.__c=i.__c).__p=d.__E:("prototype"in w&&w.prototype.render?t.__c=d=new w(v,_):(t.__c=d=new zi(v,_),d.constructor=w,d.render=ts),b&&b.sub(d),d.props=v,d.state||(d.state={}),d.context=_,d.__n=s,u=d.__d=!0,d.__h=[]),null==d.__s&&(d.__s=d.state),null!=w.getDerivedStateFromProps&&Ri(d.__s==d.state?d.__s=Ri({},d.__s):d.__s,w.getDerivedStateFromProps(v,d.__s)),u)null==w.getDerivedStateFromProps&&null!=d.componentWillMount&&d.componentWillMount(),null!=d.componentDidMount&&r.push(d);else{if(null==w.getDerivedStateFromProps&&null==a&&null!=d.componentWillReceiveProps&&d.componentWillReceiveProps(v,_),!a&&null!=d.shouldComponentUpdate&&!1===d.shouldComponentUpdate(v,d.__s,_)){for(d.props=v,d.state=d.__s,d.__d=!1,d.__v=t,t.__e=null!=l?l!==i.__e?l:i.__e:null,t.__k=i.__k,c=0;c<t.__k.length;c++)t.__k[c]&&(t.__k[c].__p=t);break e}null!=d.componentWillUpdate&&d.componentWillUpdate(v,d.__s,_)}for(f=d.props,p=d.state,d.context=_,d.props=v,d.state=d.__s,(c=Si.__r)&&c(t),d.__d=!1,d.__v=t,d.__P=e,c=d.render(d.props,d.state,d.context),t.__k=ji(null!=c&&c.type==Bi&&null==c.key?c.props.children:c),null!=d.getChildContext&&(s=Ri(Ri({},s),d.getChildContext())),u||null==d.getSnapshotBeforeUpdate||(g=d.getSnapshotBeforeUpdate(f,p)),Ui(e,t,i,s,o,n,r,l,h),d.base=t.__e;c=d.__h.pop();)d.__s&&(d.state=d.__s),c.call(d);u||null==f||null==d.componentDidUpdate||d.componentDidUpdate(f,p,g),m&&(d.__E=d.__p=null)}else t.__e=Zi(i.__e,t,i,s,o,n,r,h);(c=Si.diffed)&&c(t)}catch(e){Si.__e(e,t,i)}return t.__e}function Ki(e,t){for(var i;i=e.pop();)try{i.componentDidMount()}catch(e){Si.__e(e,i.__v)}Si.__c&&Si.__c(t)}function Zi(e,t,i,s,o,n,r,a){var l,h,c,d,u=i.props,f=t.props;if(o="svg"===t.type||o,null==e&&null!=n)for(l=0;l<n.length;l++)if(null!=(h=n[l])&&(null===t.type?3===h.nodeType:h.localName===t.type)){e=h,n[l]=null;break}if(null==e){if(null===t.type)return document.createTextNode(f);e=o?document.createElementNS("http://www.w3.org/2000/svg",t.type):document.createElement(t.type),n=null}return null===t.type?u!==f&&(null!=n&&(n[n.indexOf(e)]=null),e.data=f):t!==i&&(null!=n&&(n=$i.slice.call(e.childNodes)),c=(u=i.props||Mi).dangerouslySetInnerHTML,d=f.dangerouslySetInnerHTML,a||(d||c)&&(d&&c&&d.__html==c.__html||(e.innerHTML=d&&d.__html||"")),Fi(e,f,u,o,a),t.__k=t.props.children,d||Ui(e,t,i,s,"foreignObject"!==t.type&&o,n,r,Mi,a),a||("value"in f&&void 0!==f.value&&f.value!==e.value&&(e.value=null==f.value?"":f.value),"checked"in f&&void 0!==f.checked&&f.checked!==e.checked&&(e.checked=f.checked))),e}function Ji(e,t,i){try{"function"==typeof e?e(t):e.current=t}catch(e){Si.__e(e,i)}}function es(e,t,i){var s,o,n;if(Si.unmount&&Si.unmount(e),(s=e.ref)&&Ji(s,null,t),i||"function"==typeof e.type||(i=null!=(o=e.__e)),e.__e=e.l=null,null!=(s=e.__c)){if(s.componentWillUnmount)try{s.componentWillUnmount()}catch(e){Si.__e(e,t)}s.base=s.__P=null}if(s=e.__k)for(n=0;n<s.length;n++)s[n]&&es(s[n],t,i);null!=o&&Ei(o)}function ts(e,t,i){return this.constructor(e,i)}function is(e,t,i){var s,o,n;Si.__p&&Si.__p(e,t),o=(s=i===Ti)?null:t.__k,e=Di(Bi,null,[e]),n=[],Xi(t,t.__k=e,o||Mi,Mi,void 0!==t.ownerSVGElement,o?null:$i.slice.call(t.childNodes),n,!1,Mi,s),Ki(n,e)}function ss(e,t){for(var i=0;i<t.length;i++){var s=t[i];s.enumerable=s.enumerable||!1,s.configurable=!0,"value"in s&&(s.writable=!0),Object.defineProperty(e,s.key,s)}}function os(e,t,i){return t&&ss(e.prototype,t),e}function ns(){return ns=Object.assign||function(e){for(var t=arguments,i=1;i<arguments.length;i++){var s=t[i];for(var o in s)Object.prototype.hasOwnProperty.call(s,o)&&(e[o]=s[o])}return e},ns.apply(this,arguments)}Si={},zi.prototype.setState=function(e,t){var i=this.__s!==this.state&&this.__s||(this.__s=Ri({},this.state));("function"!=typeof e||(e=e(i,this.props)))&&Ri(i,e),null!=e&&this.__v&&(this.u=!1,t&&this.__h.push(t),Gi(this))},zi.prototype.forceUpdate=function(e){this.__v&&(e&&this.__h.push(e),this.u=!0,Gi(this))},zi.prototype.render=Bi,Oi=[],Ai="function"==typeof Promise?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Pi=Si.debounceRendering,Si.__e=function(e,t,i){for(var s;t=t.__p;)if((s=t.__c)&&!s.__p)try{if(s.constructor&&null!=s.constructor.getDerivedStateFromError)s.setState(s.constructor.getDerivedStateFromError(e));else{if(null==s.componentDidCatch)continue;s.componentDidCatch(e)}return Gi(s.__E=s)}catch(t){e=t}throw e},Ti=Mi;var rs="[-\\+]?\\d+%?",as="[-\\+]?\\d*\\.\\d+%?",ls="(?:"+as+")|(?:"+rs+")",hs="[\\s|\\(]+("+ls+")[,|\\s]+("+ls+")[,|\\s]+("+ls+")\\s*\\)?",cs="[\\s|\\(]+("+ls+")[,|\\s]+("+ls+")[,|\\s]+("+ls+")[,|\\s]+("+ls+")\\s*\\)?",ds=new RegExp("rgb"+hs),us=new RegExp("rgba"+cs),fs=new RegExp("hsl"+hs),ps=new RegExp("hsla"+cs),gs="^(?:#?|0x?)",ms="([0-9a-fA-F]{1})",vs="([0-9a-fA-F]{2})",bs=new RegExp(gs+ms+ms+ms+"$"),_s=new RegExp(gs+ms+ms+ms+ms+"$"),ws=new RegExp(gs+vs+vs+vs+"$"),ys=new RegExp(gs+vs+vs+vs+vs+"$"),xs=2e3,ks=4e4,Cs=Math.log,Ss=Math.round,Os=Math.floor;function As(e,t,i){return Math.min(Math.max(e,t),i)}function Ps(e,t){var i=e.indexOf("%")>-1,s=parseFloat(e);return i?t/100*s:s}function Ts(e){return parseInt(e,16)}function Ms(e){return e.toString(16).padStart(2,"0")}var $s=function(){function e(e,t){this.$={h:0,s:0,v:0,a:1},e&&this.set(e),this.onChange=t,this.initialValue=ns({},this.$)}var t=e.prototype;return t.set=function(t){if("string"==typeof t)/^(?:#?|0x?)[0-9a-fA-F]{3,8}$/.test(t)?this.hexString=t:/^rgba?/.test(t)?this.rgbString=t:/^hsla?/.test(t)&&(this.hslString=t);else{if("object"!=typeof t)throw new Error("Invalid color value");t instanceof e?this.hsva=t.hsva:"r"in t&&"g"in t&&"b"in t?this.rgb=t:"h"in t&&"s"in t&&"v"in t?this.hsv=t:"h"in t&&"s"in t&&"l"in t?this.hsl=t:"kelvin"in t&&(this.kelvin=t.kelvin)}},t.setChannel=function(e,t,i){var s;this[e]=ns({},this[e],((s={})[t]=i,s))},t.reset=function(){this.hsva=this.initialValue},t.clone=function(){return new e(this)},t.unbind=function(){this.onChange=void 0},e.hsvToRgb=function(e){var t=e.h/60,i=e.s/100,s=e.v/100,o=Os(t),n=t-o,r=s*(1-i),a=s*(1-n*i),l=s*(1-(1-n)*i),h=o%6,c=[l,s,s,a,r,r][h],d=[r,r,l,s,s,a][h];return{r:As(255*[s,a,r,r,l,s][h],0,255),g:As(255*c,0,255),b:As(255*d,0,255)}},e.rgbToHsv=function(e){var t=e.r/255,i=e.g/255,s=e.b/255,o=Math.max(t,i,s),n=Math.min(t,i,s),r=o-n,a=0,l=o,h=0===o?0:r/o;switch(o){case n:a=0;break;case t:a=(i-s)/r+(i<s?6:0);break;case i:a=(s-t)/r+2;break;case s:a=(t-i)/r+4}return{h:60*a%360,s:As(100*h,0,100),v:As(100*l,0,100)}},e.hsvToHsl=function(e){var t=e.s/100,i=e.v/100,s=(2-t)*i,o=s<=1?s:2-s,n=o<1e-9?0:t*i/o;return{h:e.h,s:As(100*n,0,100),l:As(50*s,0,100)}},e.hslToHsv=function(e){var t=2*e.l,i=e.s*(t<=100?t:200-t)/100,s=t+i<1e-9?0:2*i/(t+i);return{h:e.h,s:As(100*s,0,100),v:As((t+i)/2,0,100)}},e.kelvinToRgb=function(e){var t,i,s,o=e/100;return o<66?(t=255,i=-155.25485562709179-.44596950469579133*(i=o-2)+104.49216199393888*Cs(i),s=o<20?0:.8274096064007395*(s=o-10)-254.76935184120902+115.67994401066147*Cs(s)):(t=351.97690566805693+.114206453784165*(t=o-55)-40.25366309332127*Cs(t),i=325.4494125711974+.07943456536662342*(i=o-50)-28.0852963507957*Cs(i),s=255),{r:As(Os(t),0,255),g:As(Os(i),0,255),b:As(Os(s),0,255)}},e.rgbToKelvin=function(t){for(var i,s=t.r,o=t.b,n=xs,r=ks;r-n>.4;){i=.5*(r+n);var a=e.kelvinToRgb(i);a.b/a.r>=o/s?r=i:n=i}return i},os(e,[{key:"hsv",get:function(){var e=this.$;return{h:e.h,s:e.s,v:e.v}},set:function(e){var t=this.$;if(e=ns({},t,e),this.onChange){var i={h:!1,v:!1,s:!1,a:!1};for(var s in t)i[s]=e[s]!=t[s];this.$=e,(i.h||i.s||i.v||i.a)&&this.onChange(this,i)}else this.$=e}},{key:"hsva",get:function(){return ns({},this.$)},set:function(e){this.hsv=e}},{key:"hue",get:function(){return this.$.h},set:function(e){this.hsv={h:e}}},{key:"saturation",get:function(){return this.$.s},set:function(e){this.hsv={s:e}}},{key:"value",get:function(){return this.$.v},set:function(e){this.hsv={v:e}}},{key:"alpha",get:function(){return this.$.a},set:function(e){this.hsv=ns({},this.hsv,{a:e})}},{key:"kelvin",get:function(){return e.rgbToKelvin(this.rgb)},set:function(t){this.rgb=e.kelvinToRgb(t)}},{key:"red",get:function(){return this.rgb.r},set:function(e){this.rgb=ns({},this.rgb,{r:e})}},{key:"green",get:function(){return this.rgb.g},set:function(e){this.rgb=ns({},this.rgb,{g:e})}},{key:"blue",get:function(){return this.rgb.b},set:function(e){this.rgb=ns({},this.rgb,{b:e})}},{key:"rgb",get:function(){var t=e.hsvToRgb(this.$),i=t.r,s=t.g,o=t.b;return{r:Ss(i),g:Ss(s),b:Ss(o)}},set:function(t){this.hsv=ns({},e.rgbToHsv(t),{a:void 0===t.a?1:t.a})}},{key:"rgba",get:function(){return ns({},this.rgb,{a:this.alpha})},set:function(e){this.rgb=e}},{key:"hsl",get:function(){var t=e.hsvToHsl(this.$),i=t.h,s=t.s,o=t.l;return{h:Ss(i),s:Ss(s),l:Ss(o)}},set:function(t){this.hsv=ns({},e.hslToHsv(t),{a:void 0===t.a?1:t.a})}},{key:"hsla",get:function(){return ns({},this.hsl,{a:this.alpha})},set:function(e){this.hsl=e}},{key:"rgbString",get:function(){var e=this.rgb;return"rgb("+e.r+", "+e.g+", "+e.b+")"},set:function(e){var t,i,s,o,n=1;if((t=ds.exec(e))?(i=Ps(t[1],255),s=Ps(t[2],255),o=Ps(t[3],255)):(t=us.exec(e))&&(i=Ps(t[1],255),s=Ps(t[2],255),o=Ps(t[3],255),n=Ps(t[4],1)),!t)throw new Error("Invalid rgb string");this.rgb={r:i,g:s,b:o,a:n}}},{key:"rgbaString",get:function(){var e=this.rgba;return"rgba("+e.r+", "+e.g+", "+e.b+", "+e.a+")"},set:function(e){this.rgbString=e}},{key:"hexString",get:function(){var e=this.rgb;return"#"+Ms(e.r)+Ms(e.g)+Ms(e.b)},set:function(e){var t,i,s,o,n=255;if((t=bs.exec(e))?(i=17*Ts(t[1]),s=17*Ts(t[2]),o=17*Ts(t[3])):(t=_s.exec(e))?(i=17*Ts(t[1]),s=17*Ts(t[2]),o=17*Ts(t[3]),n=17*Ts(t[4])):(t=ws.exec(e))?(i=Ts(t[1]),s=Ts(t[2]),o=Ts(t[3])):(t=ys.exec(e))&&(i=Ts(t[1]),s=Ts(t[2]),o=Ts(t[3]),n=Ts(t[4])),!t)throw new Error("Invalid hex string");this.rgb={r:i,g:s,b:o,a:n/255}}},{key:"hex8String",get:function(){var e=this.rgba;return"#"+Ms(e.r)+Ms(e.g)+Ms(e.b)+Ms(Os(255*e.a))},set:function(e){this.hexString=e}},{key:"hslString",get:function(){var e=this.hsl;return"hsl("+e.h+", "+e.s+"%, "+e.l+"%)"},set:function(e){var t,i,s,o,n=1;if((t=fs.exec(e))?(i=Ps(t[1],360),s=Ps(t[2],100),o=Ps(t[3],100)):(t=ps.exec(e))&&(i=Ps(t[1],360),s=Ps(t[2],100),o=Ps(t[3],100),n=Ps(t[4],1)),!t)throw new Error("Invalid hsl string");this.hsl={h:i,s:s,l:o,a:n}}},{key:"hslaString",get:function(){var e=this.hsla;return"hsla("+e.h+", "+e.s+"%, "+e.l+"%, "+e.a+")"},set:function(e){this.hslString=e}}]),e}(),Is={sliderShape:"bar",sliderType:"value",minTemperature:2200,maxTemperature:11e3};function Rs(e){var t,i=e.width,s=e.sliderSize,o=e.borderWidth,n=e.handleRadius,r=e.padding,a=e.sliderShape,l="horizontal"===e.layoutDirection;return s=null!=(t=s)?t:2*r+2*n,"circle"===a?{handleStart:e.padding+e.handleRadius,handleRange:i-2*r-2*n,width:i,height:i,cx:i/2,cy:i/2,radius:i/2-o/2}:{handleStart:s/2,handleRange:i-s,radius:s/2,x:0,y:0,width:l?s:i,height:l?i:s}}function Es(e,t){var i=t.hsva,s=t.rgb;switch(e.sliderType){case"red":return s.r/2.55;case"green":return s.g/2.55;case"blue":return s.b/2.55;case"alpha":return 100*i.a;case"kelvin":var o=e.minTemperature,n=e.maxTemperature-o,r=(t.kelvin-o)/n*100;return Math.max(0,Math.min(r,100));case"hue":return i.h/=3.6;case"saturation":return i.s;default:return i.v}}function Ds(e,t,i){var s,o=Rs(e),n=o.handleRange,r=o.handleStart;s="horizontal"===e.layoutDirection?-1*i+n+r:t-r,s=Math.max(Math.min(s,n),0);var a=Math.round(100/n*s);switch(e.sliderType){case"kelvin":var l=e.minTemperature;return l+(e.maxTemperature-l)*(a/100);case"alpha":return a/100;case"hue":return 3.6*a;case"red":case"blue":case"green":return 2.55*a;default:return a}}function Ls(e,t){var i=Rs(e),s=i.width,o=i.height,n=i.handleRange,r=i.handleStart,a="horizontal"===e.layoutDirection,l=a?s/2:o/2,h=r+Es(e,t)/100*n;return a&&(h=-1*h+n+2*r),{x:a?l:h,y:a?h:l}}function Bs(e,t){var i=t.hsv,s=t.rgb;switch(e.sliderType){case"red":return[[0,"rgb(0,"+s.g+","+s.b+")"],[100,"rgb(255,"+s.g+","+s.b+")"]];case"green":return[[0,"rgb("+s.r+",0,"+s.b+")"],[100,"rgb("+s.r+",255,"+s.b+")"]];case"blue":return[[0,"rgb("+s.r+","+s.g+",0)"],[100,"rgb("+s.r+","+s.g+",255)"]];case"alpha":return[[0,"rgba("+s.r+","+s.g+","+s.b+",0)"],[100,"rgb("+s.r+","+s.g+","+s.b+")"]];case"kelvin":for(var o=[],n=e.minTemperature,r=e.maxTemperature,a=r-n,l=n,h=0;l<r;l+=a/8,h+=1){var c=$s.kelvinToRgb(l),d=c.r,u=c.g,f=c.b;o.push([12.5*h,"rgb("+d+","+u+","+f+")"])}return o;case"hue":return[[0,"#f00"],[16.666,"#ff0"],[33.333,"#0f0"],[50,"#0ff"],[66.666,"#00f"],[83.333,"#f0f"],[100,"#f00"]];case"saturation":var p=$s.hsvToHsl({h:i.h,s:0,v:i.v}),g=$s.hsvToHsl({h:i.h,s:100,v:i.v});return[[0,"hsl("+p.h+","+p.s+"%,"+p.l+"%)"],[100,"hsl("+g.h+","+g.s+"%,"+g.l+"%)"]];default:var m=$s.hsvToHsl({h:i.h,s:i.s,v:100});return[[0,"#000"],[100,"hsl("+m.h+","+m.s+"%,"+m.l+"%)"]]}}var Ns,zs=2*Math.PI,Hs=function(e,t){return(e%t+t)%t},Vs=function(e,t){return Math.sqrt(e*e+t*t)};function Gs(e){return e.width/2-e.padding-e.handleRadius-e.borderWidth}function Ws(e,t,i){var s=Us(e),o=s.cx,n=s.cy,r=e.width/2;return Vs(o-t,n-i)<r}function Us(e){var t=e.width/2;return{width:e.width,radius:t-e.borderWidth,cx:t,cy:t}}function js(e,t,i){var s=e.wheelAngle,o=e.wheelDirection;return i&&"clockwise"===o?t=s+t:"clockwise"===o?t=360-s+t:i&&"anticlockwise"===o?t=s+180-t:"anticlockwise"===o&&(t=s-t),Hs(t,360)}function Fs(e,t){var i=t.hsv,s=Us(e),o=s.cx,n=s.cy,r=Gs(e),a=(180+js(e,i.h,!0))*(zs/360),l=i.s/100*r,h="clockwise"===e.wheelDirection?-1:1;return{x:o+l*Math.cos(a)*h,y:n+l*Math.sin(a)*h}}function qs(e,t,i){var s=Us(e),o=s.cx,n=s.cy,r=Gs(e);t=o-t,i=n-i;var a=js(e,Math.atan2(-i,-t)*(360/zs)),l=Math.min(Vs(t,i),r);return{h:Math.round(a),s:Math.round(100/r*l)}}function Qs(e){var t=e.width,i=e.boxHeight;return{width:t,height:null!=i?i:t,radius:e.padding+e.handleRadius}}function Ys(e,t,i){var s=Qs(e),o=s.width,n=s.height,r=s.radius,a=(t-r)/(o-2*r)*100,l=(i-r)/(n-2*r)*100;return{s:Math.max(0,Math.min(a,100)),v:Math.max(0,Math.min(100-l,100))}}function Xs(e,t){var i=Qs(e),s=i.width,o=i.height,n=i.radius,r=t.hsv,a=n,l=s-2*n,h=o-2*n;return{x:a+r.s/100*l,y:a+(h-r.v/100*h)}}function Ks(e,t){return[[[0,"#fff"],[100,"hsl("+t.hue+",100%,50%)"]],[[0,"rgba(0,0,0,0)"],[100,"#000"]]]}function Zs(e){Ns||(Ns=document.getElementsByTagName("base"));var t=window.navigator.userAgent,i=/^((?!chrome|android).)*safari/i.test(t),s=/iPhone|iPod|iPad/i.test(t),o=window.location;return(i||s)&&Ns.length>0?o.protocol+"//"+o.host+o.pathname+o.search+e:e}function Js(e,t,i,s){for(var o=0;o<s.length;o++){var n=s[o].x-t,r=s[o].y-i;if(Math.sqrt(n*n+r*r)<e.handleRadius)return o}return null}function eo(e){return{boxSizing:"border-box",border:e.borderWidth+"px solid "+e.borderColor}}function to(e,t,i){return e+"-gradient("+t+", "+i.map(function(e){var t=e[0];return e[1]+" "+t+"%"}).join(",")+")"}function io(e){return"string"==typeof e?e:e+"px"}var so={width:300,height:300,color:"#fff",colors:[],padding:6,layoutDirection:"vertical",borderColor:"#fff",borderWidth:0,handleRadius:8,activeHandleRadius:null,handleSvg:null,handleProps:{x:0,y:0},wheelLightness:!0,wheelAngle:0,wheelDirection:"anticlockwise",sliderSize:null,sliderMargin:12,boxHeight:null},oo=["mousemove","touchmove","mouseup","touchend"],no=function(e){function t(t){e.call(this,t),this.uid=(Math.random()+1).toString(36).substring(5)}return e&&(t.__proto__=e),t.prototype=Object.create(e&&e.prototype),t.prototype.constructor=t,t.prototype.render=function(e){var t=this.handleEvent.bind(this),i={onMouseDown:t,ontouchstart:t},s="horizontal"===e.layoutDirection,o=null===e.margin?e.sliderMargin:e.margin,n={overflow:"visible",display:s?"inline-block":"block"};return e.index>0&&(n[s?"marginLeft":"marginTop"]=o),Di(Bi,null,e.children(this.uid,i,n))},t.prototype.handleEvent=function(e){var t=this,i=this.props.onInput,s=this.base.getBoundingClientRect();e.preventDefault();var o=e.touches?e.changedTouches[0]:e,n=o.clientX-s.left,r=o.clientY-s.top;switch(e.type){case"mousedown":case"touchstart":!1!==i(n,r,0)&&oo.forEach(function(e){document.addEventListener(e,t,{passive:!1})});break;case"mousemove":case"touchmove":i(n,r,1);break;case"mouseup":case"touchend":i(n,r,2),oo.forEach(function(e){document.removeEventListener(e,t,{passive:!1})})}},t}(zi);function ro(e){var t=e.r,i=e.url,s=t,o=t;return Di("svg",{className:"IroHandle IroHandle--"+e.index+" "+(e.isActive?"IroHandle--isActive":""),style:{"-webkit-tap-highlight-color":"rgba(0, 0, 0, 0);",transform:"translate("+io(e.x)+", "+io(e.y)+")",willChange:"transform",top:io(-t),left:io(-t),width:io(2*t),height:io(2*t),position:"absolute",overflow:"visible"}},i&&Di("use",Object.assign({xlinkHref:Zs(i)},e.props)),!i&&Di("circle",{cx:s,cy:o,r:t,fill:"none","stroke-width":2,stroke:"#000"}),!i&&Di("circle",{cx:s,cy:o,r:t-2,fill:e.fill,"stroke-width":2,stroke:"#fff"}))}function ao(e){var t=e.activeIndex,i=void 0!==t&&t<e.colors.length?e.colors[t]:e.color,s=Rs(e),o=s.width,n=s.height,r=s.radius,a=Ls(e,i),l=Bs(e,i);return Di(no,Object.assign({},e,{onInput:function(t,s,o){var n=Ds(e,t,s);e.parent.inputActive=!0,i[e.sliderType]=n,e.onInput(o,e.id)}}),function(t,s,h){return Di("div",Object.assign({},s,{className:"IroSlider",style:Object.assign({},{position:"relative",width:io(o),height:io(n),borderRadius:io(r),background:"conic-gradient(#ccc 25%, #fff 0 50%, #ccc 0 75%, #fff 0)",backgroundSize:"8px 8px"},h)}),Di("div",{className:"IroSliderGradient",style:Object.assign({},{position:"absolute",top:0,left:0,width:"100%",height:"100%",borderRadius:io(r),background:to("linear","horizontal"===e.layoutDirection?"to top":"to right",l)},eo(e))}),Di(ro,{isActive:!0,index:i.index,r:e.handleRadius,url:e.handleSvg,props:e.handleProps,x:a.x,y:a.y}))})}function lo(e){var t=Qs(e),i=t.width,s=t.height,o=t.radius,n=e.colors,r=e.parent,a=e.activeIndex,l=void 0!==a&&a<e.colors.length?e.colors[a]:e.color,h=Ks(e,l),c=n.map(function(t){return Xs(e,t)});return Di(no,Object.assign({},e,{onInput:function(t,i,s){if(0===s){var o=Js(e,t,i,c);null!==o?r.setActiveColor(o):(r.inputActive=!0,l.hsv=Ys(e,t,i),e.onInput(s,e.id))}else 1===s&&(r.inputActive=!0,l.hsv=Ys(e,t,i));e.onInput(s,e.id)}}),function(t,r,a){return Di("div",Object.assign({},r,{className:"IroBox",style:Object.assign({},{width:io(i),height:io(s),position:"relative"},a)}),Di("div",{className:"IroBox",style:Object.assign({},{width:"100%",height:"100%",borderRadius:io(o)},eo(e),{background:to("linear","to bottom",h[1])+","+to("linear","to right",h[0])})}),n.filter(function(e){return e!==l}).map(function(t){return Di(ro,{isActive:!1,index:t.index,fill:t.hslString,r:e.handleRadius,url:e.handleSvg,props:e.handleProps,x:c[t.index].x,y:c[t.index].y})}),Di(ro,{isActive:!0,index:l.index,fill:l.hslString,r:e.activeHandleRadius||e.handleRadius,url:e.handleSvg,props:e.handleProps,x:c[l.index].x,y:c[l.index].y}))})}ro.defaultProps={fill:"none",x:0,y:0,r:8,url:null,props:{x:0,y:0}},ao.defaultProps=Object.assign({},Is);var ho="conic-gradient(red, yellow, lime, aqua, blue, magenta, red)",co="conic-gradient(red, magenta, blue, aqua, lime, yellow, red)";function uo(e){var t=Us(e).width,i=e.colors;e.borderWidth;var s=e.parent,o=e.color,n=o.hsv,r=i.map(function(t){return Fs(e,t)}),a={position:"absolute",top:0,left:0,width:"100%",height:"100%",borderRadius:"50%",boxSizing:"border-box"};return Di(no,Object.assign({},e,{onInput:function(t,i,n){if(0===n){if(!Ws(e,t,i))return!1;var a=Js(e,t,i,r);null!==a?s.setActiveColor(a):(s.inputActive=!0,o.hsv=qs(e,t,i),e.onInput(n,e.id))}else 1===n&&(s.inputActive=!0,o.hsv=qs(e,t,i));e.onInput(n,e.id)}}),function(s,l,h){return Di("div",Object.assign({},l,{className:"IroWheel",style:Object.assign({},{width:io(t),height:io(t),position:"relative"},h)}),Di("div",{className:"IroWheelHue",style:Object.assign({},a,{transform:"rotateZ("+(e.wheelAngle+90)+"deg)",background:"clockwise"===e.wheelDirection?ho:co})}),Di("div",{className:"IroWheelSaturation",style:Object.assign({},a,{background:"radial-gradient(circle closest-side, #fff, transparent)"})}),e.wheelLightness&&Di("div",{className:"IroWheelLightness",style:Object.assign({},a,{background:"#000",opacity:1-n.v/100})}),Di("div",{className:"IroWheelBorder",style:Object.assign({},a,eo(e))}),i.filter(function(e){return e!==o}).map(function(t){return Di(ro,{isActive:!1,index:t.index,fill:t.hslString,r:e.handleRadius,url:e.handleSvg,props:e.handleProps,x:r[t.index].x,y:r[t.index].y})}),Di(ro,{isActive:!0,index:o.index,fill:o.hslString,r:e.activeHandleRadius||e.handleRadius,url:e.handleSvg,props:e.handleProps,x:r[o.index].x,y:r[o.index].y}))})}function fo(e){var t=function(t,i){var s,o=document.createElement("div");function n(){var e=t instanceof Element?t:document.querySelector(t);e.appendChild(s.base),s.onMount(e)}return is(Di(e,Object.assign({},{ref:function(e){return s=e}},i)),o),"loading"!==document.readyState?n():document.addEventListener("DOMContentLoaded",n),s};return t.prototype=e.prototype,Object.assign(t,e),t.__component=e,t}var po=function(e){function t(t){var i=this;e.call(this,t),this.colors=[],this.inputActive=!1,this.events={},this.activeEvents={},this.deferredEvents={},this.id=t.id,(t.colors.length>0?t.colors:[t.color]).forEach(function(e){return i.addColor(e)}),this.setActiveColor(0),this.state=Object.assign({},t,{color:this.color,colors:this.colors,layout:t.layout})}return e&&(t.__proto__=e),t.prototype=Object.create(e&&e.prototype),t.prototype.constructor=t,t.prototype.addColor=function(e,t){void 0===t&&(t=this.colors.length);var i=new $s(e,this.onColorChange.bind(this));this.colors.splice(t,0,i),this.colors.forEach(function(e,t){return e.index=t}),this.state&&this.setState({colors:this.colors}),this.deferredEmit("color:init",i)},t.prototype.removeColor=function(e){var t=this.colors.splice(e,1)[0];t.unbind(),this.colors.forEach(function(e,t){return e.index=t}),this.state&&this.setState({colors:this.colors}),t.index===this.color.index&&this.setActiveColor(0),this.emit("color:remove",t)},t.prototype.setActiveColor=function(e){this.color=this.colors[e],this.state&&this.setState({color:this.color}),this.emit("color:setActive",this.color)},t.prototype.setColors=function(e,t){var i=this;void 0===t&&(t=0),this.colors.forEach(function(e){return e.unbind()}),this.colors=[],e.forEach(function(e){return i.addColor(e)}),this.setActiveColor(t),this.emit("color:setAll",this.colors)},t.prototype.on=function(e,t){var i=this,s=this.events;(Array.isArray(e)?e:[e]).forEach(function(e){(s[e]||(s[e]=[])).push(t),i.deferredEvents[e]&&(i.deferredEvents[e].forEach(function(e){t.apply(null,e)}),i.deferredEvents[e]=[])})},t.prototype.off=function(e,t){var i=this;(Array.isArray(e)?e:[e]).forEach(function(e){var s=i.events[e];s&&s.splice(s.indexOf(t),1)})},t.prototype.emit=function(e){for(var t=this,i=[],s=arguments.length-1;s-- >0;)i[s]=arguments[s+1];var o=this.activeEvents;!!o.hasOwnProperty(e)&&o[e]||(o[e]=!0,(this.events[e]||[]).forEach(function(e){return e.apply(t,i)}),o[e]=!1)},t.prototype.deferredEmit=function(e){for(var t,i=[],s=arguments.length-1;s-- >0;)i[s]=arguments[s+1];var o=this.deferredEvents;(t=this).emit.apply(t,[e].concat(i)),(o[e]||(o[e]=[])).push(i)},t.prototype.setOptions=function(e){this.setState(e)},t.prototype.resize=function(e){this.setOptions({width:e})},t.prototype.reset=function(){this.colors.forEach(function(e){return e.reset()}),this.setState({colors:this.colors})},t.prototype.onMount=function(e){this.el=e,this.deferredEmit("mount",this)},t.prototype.onColorChange=function(e,t){this.setState({color:this.color}),this.inputActive&&(this.inputActive=!1,this.emit("input:change",e,t)),this.emit("color:change",e,t)},t.prototype.emitInputEvent=function(e,t){0===e?this.emit("input:start",this.color,t):1===e?this.emit("input:move",this.color,t):2===e&&this.emit("input:end",this.color,t)},t.prototype.render=function(e,t){var i=this,s=t.layout;return Array.isArray(s)||(s=[{component:uo},{component:ao}],t.transparency&&s.push({component:ao,options:{sliderType:"alpha"}})),Di("div",{class:"IroColorPicker",id:t.id,style:{display:t.display}},s.map(function(e,s){var o=e.component,n=e.options;return Di(o,Object.assign({},t,n,{ref:void 0,onInput:i.emitInputEvent.bind(i),parent:i,index:s}))}))},t}(zi);po.defaultProps=Object.assign({},so,{colors:[],display:"block",id:null,layout:"default",margin:null});var go,mo=fo(po);!function(e){var t;e.version="5.5.2",e.Color=$s,e.ColorPicker=mo,(t=e.ui||(e.ui={})).h=Di,t.ComponentBase=no,t.Handle=ro,t.Slider=ao,t.Wheel=uo,t.Box=lo}(go||(go={}));var vo,bo=go;!function(e){e[e.LOADING=1]="LOADING",e[e.READY=2]="READY",e[e.ERROR=3]="ERROR"}(vo||(vo={}));let _o=class extends ri{constructor(){super(Se.APPEARANCE),this._picker=null,this._baseColorFromTheme={},this._state=vo.LOADING,this._initColor="",this._initCustomStyles={},this._supportedModes=[]}connectedCallback(){super.connectedCallback()}firstUpdated(e){if(super.firstUpdated(e),!this._sidebarConfig)return;const t=S(this._sidebarConfig.color_config,this.hass);this._colorConfigMode=t?"dark":"light"}shouldUpdate(e){return!e.has("_colorConfigMode")||void 0===this._colorConfigMode||(this._setTheme(this._colorConfigMode),this._state=vo.LOADING,this._initCustomStyles={...this._sidebarConfig.color_config?.[this._colorConfigMode]?.custom_styles||{}},setTimeout(()=>{this._state=vo.READY},200),!0)}updated(e){if(super.updated(e),e.has("_currentConfigValue")&&void 0!==this._currentConfigValue?setTimeout(()=>{this._initColorPicker()},50):e.has("_currentConfigValue")&&void 0===this._currentConfigValue&&this._destroyColorPicker(),e.has("_state")&&this._state===vo.READY&&this._getYamlEditor(),e.has("_sidebarConfig")&&this._sidebarConfig){const t=e.get("_sidebarConfig")?.color_config?.custom_theme,i=this._sidebarConfig.color_config?.custom_theme;if(t&&i&&t.theme&&t.theme!==i.theme)if(this._supportsMode(i.theme)){const e=this._getSupportedModes(i.theme);this._supportedModes=e,1===e.length?this._colorConfigMode=e[0]:this._colorConfigMode=i.mode||(this.hass.themes.darkMode?"dark":"light")}else{const e=/dark/i,t=/light/i.test(i.theme),s=e.test(i.theme);this._colorConfigMode=t?"light":s||this.hass.themes.darkMode?"dark":"light",this._supportedModes=[]}t&&i&&t.mode!==i.mode&&(this._colorConfigMode=i.mode||(this.hass.themes.darkMode?"dark":"light"))}}_supportsMode(e){return e in this.hass.themes.themes&&(void 0!==this.hass.themes.themes[e].modes&&("modes"in this.hass.themes.themes[e]&&this.hass.themes.themes[e].modes&&Object.keys(this.hass.themes.themes[e].modes).length>0))}_getSupportedModes(e){return this._supportsMode(e)?Object.keys(this.hass.themes.themes[e].modes):[]}_getYamlEditor(){const e=this.shadowRoot?.querySelector("ha-yaml-editor");e&&(this._yamlEditor=e)}_getDefaultColors(){const e=this.shadowRoot?.getElementById("theme-container");if(!e)return;const t=O(e);this._baseColorFromTheme=t}_destroyColorPicker(){this._picker=null;const e=this.shadowRoot?.querySelector(".picker-wrapper"),t=this.shadowRoot?.getElementById("picker");e&&t&&(e.setAttribute("hidden",""),t.innerHTML="")}_initColorPicker(){const e=void 0!==this._currentConfigValue,t=this.shadowRoot?.querySelector(".picker-wrapper"),i=this.shadowRoot?.getElementById("picker");if(!t||!i)return;t.toggleAttribute("hidden",!e);const s=this._colorConfigMode,o=this._sidebarConfig.color_config?.[s]||{},n=this._currentConfigValue,r=o[n]||this._baseColorFromTheme[n],a=A(r),l="hex"===a.getFormat()?a.toHex8String():a.toRgbString();this._initColor=o[n]??void 0,this._picker=bo.ColorPicker(i,{width:150,color:l,borderWidth:1,borderColor:"#fff",layoutDirection:"horizontal",layout:[{component:bo.ui.Wheel,options:{}},{component:bo.ui.Slider,options:{sliderType:"hue"}},{component:bo.ui.Slider,options:{sliderType:"saturation"}},{component:bo.ui.Slider,options:{sliderType:"value"}},{component:bo.ui.Slider,options:{sliderType:"alpha"}}]}),this._picker.on(["color:init","color:change"],e=>{this._currentConfigValue=n;const t=this._picker?.props.color,i="hex"===A(t).getFormat()?e.hex8String:e.rgbaString;this._handleConfigChange(this._currentConfigValue,i)})}_handleConfigChange(e,t){const i=this._colorConfigMode,s={...this._sidebarConfig.color_config||{}},o={...s[i]||{}};o[e]=t,this._sidebarConfig={...this._sidebarConfig,color_config:{...s,[i]:o}},this._dispatchConfig(this._sidebarConfig)}_setTheme(e){const t=this._sidebarConfig?.color_config?.custom_theme?.theme||this.hass.themes.theme,i=this.shadowRoot?.getElementById("theme-container");P(i,this.hass,t,e),setTimeout(()=>{this._getDefaultColors(),this._initCustomStyles=this._sidebarConfig.color_config?.[e]?.custom_styles||[]},0),this._dialog._dialogPreview&&this._dialog._dialogPreview._colorConfigMode!==e&&(this._dialog._dialogPreview._colorConfigMode=e)}render(){const e={...this._sidebarConfig||{}},t=k(e,[...T]);return o`
      <div id="theme-container" style="display: none;"></div>
      ${fi(t).map((e,i)=>o`
          <section class="appearance-section ${0===i?"general-section":""}">
            <div class="section-heading">
              <ha-icon .icon=${e.icon}></ha-icon>
              <h2>${e.title}</h2>
            </div>
            ${Ct(this,e.schema,di(t),{configKey:"appearance"})}
          </section>
        `)}
      <div class="color-container">${this._renderColorConfigFields()}</div>
    `}_renderBorderRadiusField(){return o`
      <div class="color-item">
        <div class="header-row">
          <ha-icon-button
            ?hidden=${void 0===this._sidebarConfig?.color_config?.border_radius}
            .path=${Vt}
            .label=${"Reset border radius"}
            aria-label="Reset border radius"
            @click=${()=>this._resetColorConfig("border_radius")}
          ></ha-icon-button>
          ${this._createPicker({label:"Border radius (px)",value:this._sidebarConfig?.color_config?.border_radius||"",placeHolder:0,configValue:"border_radius",pickerType:"border_radius",modeConfig:"light"})}
        </div>
      </div>
    `}_renderColorConfigFields(){const e=void 0!==this._currentConfigValue,t=this._renderThemePickerRow(),i=this._colorConfigMode,s=this._sidebarConfig?.color_config?.[i],n=s&&Object.keys(s).some(e=>!M(s[e])),r=o`<div class="header-row" ?hidden=${e}>
      <div class="title">
        Theme: ${this._sidebarConfig?.color_config?.custom_theme?.theme||this.hass.themes.theme}
      </div>
      <ha-button
        appearance="plain"
        size="s"
        variant="warning"
        .disabled=${!n}
        @click=${()=>this._resetColorConfig("currentMode")}
        >Reset mode overrides</ha-button
      >
    </div> `,a=o` <div class="header-row">
      <ha-button appearance="plain" size="s" variant="warning" @click=${()=>this._picker?.color.reset()}
        >Reset</ha-button
      >
      <ha-button appearance="plain" size="s" @click=${()=>this._handleColorPicker("cancel")}>Cancel</ha-button>
      <ha-button appearance="outlined" size="s" @click=${()=>this._handleColorPicker("done")}>Done</ha-button>
    </div>`,l=o`
      <div class="config-colors grid">
        ${Oe.map(e=>this._renderDividerColor(e.value,e.label))}
        ${this._renderBorderRadiusField()}
      </div>
      <div class="picker-wrapper" hidden>
        <div id="picker"></div>
        ${a}
      </div>
    `,h=$({content:l,options:{expanded:!1,header:"Custom colours",darkBg:!0}}),c=o`
      <div>${t} ${r}</div>
      ${Ct(this,pi(),di(k(this._sidebarConfig,T)),{configKey:"appearance"})}
      ${h}
      ${$({content:this._renderCustomStylesField(),options:{expanded:!1,header:"Advanced CSS styles",darkBg:!0}})}
    `;return o`
      <section class="appearance-section theme-section">
        <div class="section-heading">
          <ha-icon icon="mdi:palette-outline"></ha-icon>
          <div>
            <h2>Theme</h2>
            <p>Choose a theme and mode, or customize colours.</p>
          </div>
        </div>
        ${c}
      </section>
    `}_renderThemePickerRow(){const e={...this._sidebarConfig?.color_config?.custom_theme||{}},t=this._colorConfigMode,i={custom_theme:{...e}},s=this._supportedModes,n=e=>s.length>0&&!s.includes(e),r=o` <div class="header-row">
      <div class="title">Select mode to edit:</div>
      <div class="inputs">
        <ha-formfield .label=${"Light mode"} .disabled=${n("light")}>
          <ha-radio
            @change=${e=>{this._colorConfigMode=e.target.value}}
            name="light_mode"
            value="light"
            .checked=${"light"===t}
            .disabled=${n("light")}
          >
          </ha-radio>
        </ha-formfield>
        <ha-formfield .label=${"Dark mode"} .disabled=${n("dark")}>
          <ha-radio
            @change=${e=>{this._colorConfigMode=e.target.value}}
            name="dark_mode"
            value="dark"
            .checked=${"dark"===t}
            .disabled=${n("dark")}
          >
          </ha-radio>
        </ha-formfield>
      </div>
    </div>`;return o`${Ct(this,mi(2!==s.length),i,{configKey:"custom_theme"})}
    ${s.length?r:a}`}_handleColorPicker(e){const t=this._picker?.color;if(!t)return;const i=this._currentConfigValue;switch(e){case"cancel":const e=this._initColor;this._toggleColorPicker(i),this._handleConfigChange(i,e),this._initColor="";break;case"done":this._toggleColorPicker(i),this._initColor="";break;case"hex":const s=t.hex8String;this._handleConfigChange(i,s),this._picker?.color.set(s);break;case"rgb":const o=t.rgbaString;this._picker?.color.set(o),this._handleConfigChange(i,o)}}_renderDividerColor(e,t){if(!this._sidebarConfig)return o``;const i=this._colorConfigMode,s=(this._sidebarConfig?.color_config||{})[i]||{},n=this._baseColorFromTheme,r=s[e]??n[e],a=s[e]||"",l=void 0===s[e]||s[e]===n[e],h=e=>{if(!e)return;let t=A(e);const i=t.getAlpha()<=.5,o=s.custom_sidebar_background_color||n.custom_sidebar_background_color;return i&&(t=A(o)),t.isLight()?"#000":"#fff"},c={backgroundColor:r,color:h(r),borderColor:A(h(r)).setAlpha(.2).toString()};return o`
      <div class="color-item" id=${e}>
        <div class="header-row config-item">
          <ha-icon-button
            ?hidden=${l||void 0!==this._currentConfigValue}
            .path=${Vt}
            .label=${`Reset ${t.toLowerCase()}`}
            aria-label=${`Reset ${t.toLowerCase()}`}
            color="var(--sidebar-text-color)"
            @click=${()=>this._resetColorConfig(e)}
          ></ha-icon-button>

          ${this._createPicker({label:t,value:a,configValue:e,placeHolder:n[e],modeConfig:i,pickerType:"text"})}
          ${this._currentConfigValue===e?o` <div class="change-format">
                <ha-button appearance="plain" size="s" @click=${()=>this._handleColorPicker("hex")}>HEX</ha-button>
                <ha-button appearance="plain" size="s" @click=${()=>this._handleColorPicker("rgb")}>RGBA</ha-button>
              </div>`:o` <button
                type="button"
                aria-label=${`Choose ${t.toLowerCase()}`}
                class="color-picker-box"
                style=${oi(c)}
                @click=${()=>this._toggleColorPicker(e)}
              >
                <ha-icon icon="mdi:format-color-fill"></ha-icon>
              </button>`}
        </div>
      </div>
    `}_renderCustomStylesField(){if(!this._sidebarConfig||!this._colorConfigMode)return o``;if(this._state===vo.LOADING)return o`<ha-fade-in .delay=${500}><ha-spinner size="large"></ha-spinner></ha-fade-in>`;const e=this._colorConfigMode,t=this._sidebarConfig?.color_config?.[e]?.custom_styles,i=!M(t),s={custom_styles:this._initCustomStyles};return o`
      <div class="color-item" id="custom_styles">
        ${Ct(this,[{name:"custom_styles",helper:"Define custom CSS styles for the sidebar.",selector:{object:{}}}],s,{configKey:"custom_styles"})}
        <ha-button
          appearance="plain"
          size="s"
          slot="extra-actions"
          .disabled=${!i}
          style="float: inline-end;"
          @click=${()=>this._resetColorConfig("custom_styles")}
          >Reset</ha-button
        >
      </div>
    `}_toggleColorPicker(e){const t=this.shadowRoot?.querySelectorAll(".color-item");t&&(t.forEach(t=>{const i=t.getAttribute("id"),s=t.hasAttribute("selected");i===e?(t.toggleAttribute("selected",!s),this._currentConfigValue=s?void 0:e):t.toggleAttribute("hidden",!s)}),[...t].some(e=>e.hasAttribute("selected"))||t.forEach(e=>e.removeAttribute("hidden")))}_createPicker({label:e,value:t,configValue:i,placeHolder:s,pickerType:n,modeConfig:r}){const a=`${i}_${n}`;return o`
      <ha-selector
        style="width: 100%;"
        .hass=${this.hass}
        .label=${e}
        .placeholder=${s}
        .selector=${{text:{selector:{text:{selector:{text:{}}}},flexStyle:!0,required:!0},border_radius:{selector:{number:{min:0,max:100,step:1,mode:"box"}},flexStyle:!0,required:!1,classList:"color-picker",helper:"Enter a value for border radius (px)"},boolean:{selector:{boolean:{}}}}[n].selector}
        .required=${!1}
        .value=${t}
        .configValue=${i}
        .modeConfig=${r}
        .configType=${a}
        @value-changed=${this._handleColorChange}
      >
      </ha-selector>
    `}_resetColorConfig(e){if(!this._sidebarConfig.color_config)return;const t=this._colorConfigMode,i={...this._sidebarConfig.color_config||{}},s={...i[t]||{}};"border_radius"===e?delete i.border_radius:"currentMode"===e?delete i[t]:"custom_styles"===e?(this._initCustomStyles={},delete s.custom_styles,i[t]=s):(delete s[e],i[t]=s),this._sidebarConfig={...this._sidebarConfig,color_config:i},this._dispatchConfig(this._sidebarConfig)}_dispatchConfig(e){const t=new CustomEvent("sidebar-changed",{detail:e,bubbles:!0,composed:!0});this.dispatchEvent(t)}_handleColorChange(e){e.stopPropagation();const t=e.target.configValue,i=e.target.configType,s=e.target.modeConfig,o=e.detail.value,n={};let r={...this._sidebarConfig.color_config||{}},a={...r[s]||{}};i.includes("_text")?o&&""!==o&&void 0!==o?(a[t]=o,n[s]=a):(delete a[t],n[s]=a):"border_radius"===t&&(o&&""!==o&&void 0!==o?(r[t]=o,n.border_radius=o):delete r[t]),Object.keys(n).length>0&&(this._sidebarConfig={...this._sidebarConfig,color_config:{...r,...n}}),this._dispatchConfig(this._sidebarConfig)}_valueChanged(e){if(e.stopPropagation(),!this._sidebarConfig)return;const t={...this._sidebarConfig||{}},i=e.target.configKey,s={...e.detail.value};let o={};if(i&&"appearance"===i){const e=k(t,T),i=ui(s,e),n=I(e,i);M(n)||Object.keys(n).forEach(e=>{o[e]=i[e]})}else if(i&&"custom_theme"===i){const e={...t.color_config?.custom_theme||{}};if(JSON.stringify(e)!==JSON.stringify(s.custom_theme)){const e={...this._sidebarConfig.color_config||{}};e.custom_theme={...e.custom_theme,...s.custom_theme},o.color_config=e}}else if(i&&"custom_styles"===i){const e=s.custom_styles;return this._initCustomStyles=e||{},void this._handleCustomStylesChange()}Object.keys(o).length>0&&(this._sidebarConfig={...this._sidebarConfig,...o},this._dispatchConfig(this._sidebarConfig))}_handleCustomStylesChange(){const e=this._colorConfigMode,t={...this._sidebarConfig.color_config||{}};let i={...t[e]||{}};i.custom_styles={...this._initCustomStyles||{}},t[e]=i,this._sidebarConfig={...this._sidebarConfig,color_config:{...t}},g(this,"sidebar-config-changed",{config:this._sidebarConfig})}static get styles(){return[l`
        :host *[hidden] {
          display: none !important;
        }
        :host {
          display: flex;
          flex-direction: column;
          gap: 28px;
          --form-grid-column-count: 2;
        }
        .appearance-section {
          border-block-start: 1px solid var(--divider-color);
          display: grid;
          gap: 18px;
          padding-block-start: 22px;
        }
        .general-section {
          border-block-start: 0;
          padding-block-start: 0;
        }
        .section-heading {
          align-items: flex-start;
          display: grid;
          gap: 12px;
          grid-template-columns: 28px minmax(0, 1fr);
        }
        .section-heading ha-icon {
          color: var(--primary-color);
        }
        .section-heading h2 {
          font-size: 1.05rem;
          margin: 0;
        }
        .section-heading p {
          color: var(--secondary-text-color);
          font-size: 0.9rem;
          line-height: 1.4;
          margin: 4px 0 0;
        }
        @media (max-width: 1499px) {
          :host {
            --form-grid-column-count: 1;
          }
        }
        /* .color-container {
          display: flex;
          flex: auto;
          height: 100%;
          flex-direction: column;
          gap: 1em;
        } */

        /* .color-container {
          display: block;
          border: 1px solid var(--divider-color);
          flex: auto;
          height: 100%;
        } */

        .header-row {
          display: inline-flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
          --mdc-icon-button-size: 42px;
          /* padding-block: 0.5rem; */
        }
        .header-row.center {
          justify-content: center;
        }

        .header-row.config-item {
          place-items: anchor-center;
          color: var(--secondary-text-color);
        }
        .header-row.config-item ha-icon:hover {
          cursor: pointer;
          color: var(--primary-color);
        }
        .primary {
          font-size: 1.2rem;
          font-weight: 500;
          background: var(--app-header-background-color);
          padding-block: 0.5rem;
          text-transform: uppercase;
        }
        .title {
          font-size: 1.05rem;
          margin-block: 0.5rem;
          line-height: 100%;
        }

        .config-colors {
          display: grid;
          gap: var(--side-dialog-gutter);
          padding-block: var(--side-dialog-gutter);
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        }

        .config-colors.grid > *:nth-last-child(1) {
          grid-column: 1 / -1; /* Spans all columns */
        }

        .config-colors .color-item {
          display: flex;
        }
        #custom_styles.color-item {
          display: block;
        }
        .change-format {
          display: inline-block;
          flex: 0;
          width: fit-content;
        }

        .color-picker-box {
          width: fit-content;
          position: relative;
          display: inline-block;
          box-sizing: border-box;
          padding: 0.5rem 0.5rem;
          min-height: 2em;
          border: 1px solid;
          outline: none;
          overflow: visible;
          color: var(--sidebar-text-color);
          background-color: var(--divider-bg-color);
          text-align: center;
          cursor: pointer;
          text-decoration: none;
          margin-inline: 0.5rem;
          border-radius: inherit;
          transition: all 0.3s ease;
        }

        .color-picker-box:focus-visible {
          outline: 2px solid var(--primary-color);
          outline-offset: 2px;
        }

        .picker-wrapper {
          display: flex;
          justify-content: center;
          align-items: center;
          margin-top: var(--side-dialog-padding);
          flex-direction: column;
          gap: var(--side-dialog-padding);
        }

        .picker-buttons {
          display: flex;
          width: 100%;
          justify-content: space-around;
          align-items: center;
        }
        .inputs {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          margin: 0 12px;
          flex: 1;
        }
      `]}};h([c({attribute:!1})],_o.prototype,"_sidebarConfig",void 0),h([b()],_o.prototype,"_colorConfigMode",void 0),h([b()],_o.prototype,"_picker",void 0),h([b()],_o.prototype,"_currentConfigValue",void 0),h([b()],_o.prototype,"_baseColorFromTheme",void 0),h([b()],_o.prototype,"_state",void 0),h([b()],_o.prototype,"_initCustomStyles",void 0),h([b()],_o.prototype,"_yamlEditor",void 0),h([b()],_o.prototype,"_colorConfigByMode",void 0),h([b()],_o.prototype,"_supportedModes",void 0),_o=h([_("sidebar-dialog-colors")],_o);const wo=e=>{const t=Object.fromEntries((e.new_items||[]).filter(e=>e.title&&e.notification).map(e=>[e.title,e.notification]));return{...e.notification||{},...t}},yo=(e,t,i)=>{const s=(e.new_items||[]).findIndex(e=>e.title===t);if(s>=0){const t=[...e.new_items||[]],o={...t[s]};return i?o.notification=i:delete o.notification,t[s]=o,{...e,new_items:t}}const o={...e.notification||{}};return i?o[t]=i:delete o[t],{...e,notification:o}},xo=["custom_groups","bottom_groups"],ko=["bottom_items","bottom_grid_items"],Co="uncategorized_items",So=(e,t)=>{for(const i of xo)for(const[s,o]of Object.entries(e[i]||{}))if(Array.isArray(o)&&o.includes(t))return"custom_groups"===i&&s===Co?{section:"ungrouped"}:{section:i,group:s};for(const i of ko)if(e[i]?.includes(t))return{section:i};return{section:"ungrouped"}},Oo=(e,t,i)=>{const{section:s,group:o}=i;if("custom_groups"===s||"bottom_groups"===s){if(void 0===o||!Object.prototype.hasOwnProperty.call(e[s]||{},o)||!Array.isArray(e[s]?.[o]))return e}else if("ungrouped"!==s&&"bottom_items"!==s&&"bottom_grid_items"!==s)return e;const n={...e};for(const i of xo){const s=e[i];if(!s)continue;const o={...s};let r=!1;for(const[e,i]of Object.entries(s))Array.isArray(i)&&i.includes(t)&&(o[e]=i.filter(e=>e!==t),r=!0);r&&(n[i]=o)}for(const i of ko){const s=e[i];Array.isArray(s)&&s.includes(t)&&(n[i]=s.filter(e=>e!==t))}return"custom_groups"===s||"bottom_groups"===s?n[s]={...n[s],[o]:[...n[s][o],t]}:"bottom_items"===s||"bottom_grid_items"===s?n[s]=[...n[s]||[],t]:Array.isArray(n.custom_groups?.[Co])&&(n.custom_groups={...n.custom_groups,[Co]:[...n.custom_groups[Co],t]}),n};let Ao=class extends ri{constructor(){super(Se.PANELS),this._selectedTab=Ae.ALL_ITEMS,this._selectedBottom=Pe.BOTTOM_ITEMS,this._selectedGroup=null,this._selectedNotification=null,this._reloadPanelItems=!1,this._selectedItemId=null,this._search="",this._showHidden=!1,this._creatingItem=!1,this._newTitle="",this._newDestination="",this._newPlacement={section:"ungrouped"},this._listScroll=0,this._prevTab=null,this._createItem=()=>{const e=this._newTitle.trim();if(!e||this._sidebarConfig.new_items?.some(t=>t.title===e)||Object.hasOwn(this.hass.panels||{},e))return;const t={...this._sidebarConfig,new_items:[...this._sidebarConfig.new_items||[],{title:e,icon:"mdi:link",...this._newDestination.trim()?{url_path:this._newDestination.trim()}:{}}]};this._sidebarConfig=Oo(t,e,this._newPlacement),this._dispatchConfig(this._sidebarConfig),this._creatingItem=!1,this.selectItem(e)},this._backToList=()=>{this._selectedItemId=null,this._selectedGroup=null,this._selectedBottomGroup=null,this._creatingItem=!1,this._dialog._dialogPreview?._hightlightItem(null),this.updateComplete.then(()=>{const e=this._dialog.shadowRoot?.querySelector(".editor-canvas");e&&(e.scrollTop=this._listScroll),this.shadowRoot?.querySelector("ha-textfield")?.focus()})},this._handleNavigateSection=e=>{e.stopPropagation(),this._dialog.navigateWorkbench("items")},this._handleGroupActionEvent=async e=>{e.stopPropagation();const{action:t,key:i,type:s}=e.detail;this._handleGroupAction(t,i,s)},this._handleGroupAction=async(e,t,i)=>{const s=[...this._sidebarConfig?.default_collapsed||[]],o={...this._sidebarConfig.custom_groups||{}},n={...this._sidebarConfig.pinned_groups||{}},r=e=>{this._sidebarConfig={...this._sidebarConfig,...e},this._dispatchConfig(this._sidebarConfig),this.requestUpdate()},a=async(e,t)=>{const i=this._selectedTab;i!==this._prevTab&&i===e&&(this._prevTab=i),e===Ae.CUSTOM_GROUPS?(this._selectedTab!==Ae.CUSTOM_GROUPS&&(this._selectedTab=Ae.CUSTOM_GROUPS,await B()),this._selectedGroup=t,this._dialog._dialogPreview._toggleGroup(t,"show")):e===Ae.BOTTOM_PANELS&&(this._selectedTab!==Ae.BOTTOM_PANELS&&(this._selectedTab=Ae.BOTTOM_PANELS,await B()),this._selectedBottom=t,this._dialog._dialogPreview._toggleBottomPanel(t))},l={};switch(e){case"edit-items":!i||i!==Ae.BOTTOM_PANELS&&i!==Ae.CUSTOM_GROUPS||await a(i,t);break;case"rename":let e=await y(this,"Enter new group name",t,"Rename");if(null===e||""===e)return;if(Object.keys(o).includes(e))return void await x(this,`${Te.NAME_EXISTS}`);if(s.includes(t)){const i=s.filter(e=>e!==t);i.push(e),l.default_collapsed=i}const h=Object.fromEntries(Object.entries(o).map(([i,s])=>[i===t?e:i,s]));l.custom_groups=h,Object.hasOwn(n,t)&&(n[e]=n[t],delete n[t],l.pinned_groups=n);const c={...this._sidebarConfig.visibility_templates?.groups||{}};Object.hasOwn(c,t)&&(c[e]=c[t],delete c[t],l.visibility_templates={...this._sidebarConfig.visibility_templates,groups:c}),r(l),this._selectedGroup===t&&(this._selectedGroup=e);break;case"collapsed-group":s.includes(t)?l.default_collapsed=s.filter(e=>e!==t):l.default_collapsed=[...s,t],r(l);break;case"delete":if(!await w(this,`Are you sure you want to delete this group? ${t}`,"Delete"))return;this._removeGroupSettings(t,"custom_groups"),delete o[t],l.custom_groups=o,r(l);break;case"pinned-group":n.hasOwnProperty(t)?delete n[t]:n[t]=!0,l.pinned_groups=n,r(l);break;case"preview":case"preview-item":this._dialog.showPreview(t);break;case"uncategorized-as-group":const d=this._sidebarConfig?.uncategorized_items??!1;if("boolean"==typeof d&&!0===d||!M(o[R.UNCATEGORIZED_ITEMS]))l.uncategorized_items=void 0,o.hasOwnProperty(R.UNCATEGORIZED_ITEMS)&&delete o[R.UNCATEGORIZED_ITEMS],l.custom_groups=o;else{const e=[...this._dialog.ungroupedItems||[]];l.custom_groups={...o,[R.UNCATEGORIZED_ITEMS]:e}}r(l)}},this._selectedBottomGroup=null,this._itemMoved=e=>{if(e.stopPropagation(),!this._sidebarConfig)return;const{oldIndex:t,newIndex:i}=e.detail,s=e.currentTarget.configValue,o=e.currentTarget.customGroup,n=e=>{this._sidebarConfig={...this._sidebarConfig,...e},this._dispatchConfig(this._sidebarConfig)};switch(s){case Pe.BOTTOM_GROUPS:{const e=o;if(!e)return;const s={...this._sidebarConfig.bottom_groups||{}},r=[...s[e]||[]];r.splice(i,0,r.splice(t,1)[0]),s[e]=r,n({bottom_groups:s});break}case Pe.BOTTOM_ITEMS:case Pe.BOTTOM_GRID_ITEMS:{const e=s,o=[...this._sidebarConfig[e]||[]];o.splice(i,0,o.splice(t,1)[0]),n({[e]:o});break}case Ae.CUSTOM_GROUPS:{const e={...this._sidebarConfig.custom_groups||{}},s=o;if(s){const o=[...e[s]||[]].concat();o.splice(i,0,o.splice(t,1)[0]),e[s]=o,n({custom_groups:e})}break}}},this._togglePromptNewGroup=async()=>{const e={...this._sidebarConfig.custom_groups||{}},t=await y(this,"Enter new group name","Some Group Name","Create");var i;null!==t&&(i=(i=t).trim().toLowerCase(),Object.keys(e).map(e=>e.trim().toLowerCase()).includes(i)?await x(this,"Group name already exists. Please choose a different one."):(e[t]=[],this._sidebarConfig={...this._sidebarConfig,custom_groups:e},this._dispatchConfig(this._sidebarConfig),this.requestUpdate()))},this._handlePinGroupChange=e=>{e.stopPropagation();const t=e.target.groupName,i=e.detail.value,s={...this._sidebarConfig?.pinned_groups||{}};i.is_pinned?i.icon?s[t]={icon:i.icon}:s[t]=!0:delete s[t],this._sidebarConfig={...this._sidebarConfig,pinned_groups:s},this._dispatchConfig(this._sidebarConfig)}}willUpdate(e){if(e.has("workbenchMode")&&(this._selectedTab="items"===this.workbenchMode?Ae.VISIBILITY:Ae.CUSTOM_GROUPS,this._selectedGroup=null,this._selectedBottomGroup=null),e.has("_selectedTab")){const t=e.get("_selectedTab");t!==this._selectedTab&&(this._prevTab=t||null)}}updated(e){if(e.has("_selectedTab")&&void 0!==this._selectedTab){this._selectedTab!==Ae.CUSTOM_GROUPS&&(this._selectedGroup=null)}if(e.has("_selectedBottom")&&void 0!==this._selectedBottom&&this._selectedTab===Ae.BOTTOM_PANELS){const e=this._selectedBottom;this._dialog._dialogPreview._toggleBottomPanel(e)}if(e.has("_selectedGroup")&&this._dialog._dialogPreview._toggleGroup(this._selectedGroup),e.has("_selectedNotification")){const e=this._selectedNotification||"";e||this._dialog._dialogPreview._toggleGroup(e);const t=this._sidebarConfig.custom_groups||{},i=this._sidebarConfig.bottom_items||[];let s="";const o=Object.keys(t).find(i=>t[i].includes(e)),n=i.includes(e);o?s=o:n&&(s=Pe.BOTTOM_ITEMS),this._dialog._dialogPreview._toggleGroup(s)}}render(){if("items"===this.workbenchMode)return o`
        <div class="rules-layout">
          <so-panel-visibility
            flattened
            .hass=${this.hass}
            ._store=${this._store}
            ._sidebarConfig=${this._sidebarConfig}
          ></so-panel-visibility>
          <section class="rule-section">
            <div class="rule-heading">
              <h2>Notification badges</h2>
              <p>Show a template result beside any sidebar item.</p>
            </div>
            ${this._renderNotificationConfig()}
          </section>
        </div>
      `;if("layout"===this.workbenchMode)return this._renderLayoutWorkbench();const e=Me,t=o` <ha-control-select
      .value=${this._selectedTab}
      .options=${e}
      @value-changed=${e=>{this._selectedTab=e.detail.value}}
    ></ha-control-select>`,i={[Ae.ALL_ITEMS]:this._renderAllItems(),[Ae.BOTTOM_PANELS]:this._renderBottomItems(),[Ae.CUSTOM_GROUPS]:null===this._selectedGroup?this._renderCustomGroupList():this._renderEditGroup(),[Ae.VISIBILITY]:this._renderHiddenItems(),[Ae.NOTIFICATIONS]:this._renderNotificationConfig()};return o`
      ${this.workbenchMode?a:o`<div class="groups-menu-header">${t}</div>`}
      <div class="config-content">${i[this._selectedTab]}</div>
    `}_renderLayoutWorkbench(){if(this._creatingItem)return this._renderItemCreation();if(this._selectedItemId)return this._renderItemEditor(this._selectedItemId);if(null!==this._selectedGroup)return this._renderGroupEditor("custom_groups",this._selectedGroup);if(null!==this._selectedBottomGroup)return this._renderGroupEditor("bottom_groups",this._selectedBottomGroup);const e=this._sidebarConfig,t=E(this.hass),i=Object.entries(e.custom_groups||{}),s=new Set(this._dialog.pickedItems),n=[...new Set([...this._dialog._initCombiPanels,...e.move_settings_from_fixed&&this.hass.panels.config?["config"]:[]])].filter(i=>!s.has(i)&&i!==t&&(e.move_settings_from_fixed||"config"!==i)),r=i.filter(([e,t])=>this._matchesGroup(e,t)),l=Object.entries(e.bottom_groups||{}).filter(([e,t])=>this._matchesGroup(e,t)),h=o`<div class="organizer-groups">
      ${r.map(([e,t])=>this._renderOrganizerGroup("custom_groups",e,t,i.findIndex(([t])=>t===e)))}
    </div>`;return o`
      <div class="organizer-toolbar">
        <ha-textfield
          label="Search items and groups"
          .value=${this._search}
          @input=${e=>{this._search=e.target.value}}
        ></ha-textfield>
        <label class="check-label">
          <input type="checkbox"
            .checked=${this._showHidden}
            @change=${e=>{this._showHidden=e.target.checked}}
          />Show hidden items
        </label>
      </div>
      <div class="organizer-add-actions">
        <ha-button appearance="accent" @click=${()=>this._startItemCreation()}>Add item</ha-button>
        <ha-button appearance="plain" @click=${this._togglePromptNewGroup}>Add group</ha-button>
      </div>
      <div class="organizer-list" aria-label="Sidebar items in display order" @keydown=${this._jumpToListEdge}>
        ${this._visibleItems([t]).map(e=>this._renderOrganizerItem(e))}
        ${this._search?h:o`<ha-sortable handle-selector=".group-drag" @item-moved=${this._groupMoved}>${h}</ha-sortable>`}
        ${this._visibleItems(n).map(e=>this._renderOrganizerItem(e))}
        ${l.map(([t,i])=>this._renderOrganizerGroup("bottom_groups",t,i,Object.keys(e.bottom_groups||{}).indexOf(t)))}
        ${this._renderFlatSection("bottom_items","Bottom items")}
        ${this._renderFlatSection("bottom_grid_items","Bottom grid")}
        ${e.move_settings_from_fixed?a:this._visibleItems(["config"]).map(e=>this._renderOrganizerItem(e))}
      </div>
      ${!this._search||this._dialog._initCombiPanels.some(e=>this._matchesItem(e))||r.length||l.length?a:o`<p class="empty-state">No matching items. Try another name or destination.</p>`}
      <details class="organizer-extra">
        <summary>Bottom groups</summary>
        <p>Keep utility groups above the fixed Settings item.</p>
        <ha-button appearance="plain" @click=${this._addBottomGroup}>Add bottom group</ha-button>
      </details>
    `}_jumpToListEdge(e){if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||!["Home","End"].includes(e.key))return;if(!e.target.matches(".item-open, .group-open"))return;const t=e.currentTarget.querySelectorAll(".item-open, .group-open");e.preventDefault(),t["Home"===e.key?0:t.length-1]?.focus()}_matchesGroup(e,t){return e.toLocaleLowerCase().includes(this._search.trim().toLocaleLowerCase())||this._visibleItems(t).length>0}_visibleItems(e){return e.filter(e=>(this._showHidden||!this._isItemHidden(e))&&this._matchesItem(e))}_matchesItem(e){const t=this._getPanelInfo(e);return[e,t.title,t.url_path].some(e=>String(e||"").toLocaleLowerCase().includes(this._search.trim().toLocaleLowerCase()))}_isItemHidden(e){return Boolean(this._sidebarConfig.hidden_items?.includes(e)||this._sidebarConfig.new_items?.some(t=>t.title===e&&!1===t.show_in_sidebar))}_renderOrganizerGroup(e,t,i,s){if("custom_groups"===e&&t===R.UNCATEGORIZED_ITEMS)return o`${this._visibleItems(i).map(e=>this._renderOrganizerItem(e))}`;const n=Object.keys(this._sidebarConfig[e]||{});return o`<section class="organizer-group" data-group=${t}>
      <div class="organizer-group-heading">
        ${"custom_groups"!==e||this._search?a:o`<ha-icon-button class="group-drag" .label=${`Drag ${t} group`} .path=${Rt}></ha-icon-button>`}
        <button class="group-open" @click=${()=>this._selectGroup(e,t)}>
          <strong>${t}</strong
          ><small
            >${i.length}
            ${1===i.length?"item":"items"}${"bottom_groups"===e?" · Bottom group":""}${this._isGroupCollapsed(t)?" · Starts collapsed":""}${this._isGroupPinned(t)?" · Pinned":""}</small
          >
        </button>
        <ha-icon-button
          .label=${`Move ${t} group up`}
          .path=${Mt}
          .disabled=${0===s}
          @click=${()=>this._moveOrganizerGroup(e,s,s-1)}
        ></ha-icon-button>
        <ha-icon-button
          .label=${`Move ${t} group down`}
          .path=${Pt}
          .disabled=${s===n.length-1}
          @click=${()=>this._moveOrganizerGroup(e,s,s+1)}
        ></ha-icon-button>
      </div>
      <div class="organizer-group-items">
        ${this._visibleItems(i).map(e=>this._renderOrganizerItem(e))}${i.length?a:o`<button class="empty-group" @click=${()=>this._selectGroup(e,t)}>
              Add items to this group
            </button>`}
      </div>
    </section>`}_renderFlatSection(e,t){const i=this._visibleItems(this._sidebarConfig[e]||[]);return i.length?o`<section class="organizer-group">
          <h2 class="flat-heading">${t}</h2>
          ${i.map(e=>this._renderOrganizerItem(e))}
        </section>`:a}_renderOrganizerItem(e,t,i){const s=this._getPanelInfo(e),n=this._isItemHidden(e),r=wo(this._sidebarConfig)[e],l=this._sidebarConfig.visibility_templates?.items?.[e],h=i?this._placementItems(i):[];return o`<div class="organizer-item" data-item=${e}>
      ${i?o`<ha-icon-button class="item-drag" .label=${`Drag ${s.title}`} .path=${Rt}></ha-icon-button>`:a}
      <button class="item-open" @click=${()=>this.selectItem(e)}>
        <ha-icon icon=${s.icon||"mdi:view-dashboard-outline"}></ha-icon
        ><span
          ><strong>${s.title||e}</strong
          ><small
            >${s.url_path||e}${n?" · Hidden":""}${r?" · Badge":""}${l?" · Conditional":""}</small
          ></span
        >
      </button>
      ${i?o`<ha-icon-button
              .label=${`Move ${s.title} up`}
              .path=${Mt}
              .disabled=${0===t}
              @click=${()=>this._moveOrganizerItem(i,t,t-1)}
            ></ha-icon-button
            ><ha-icon-button
              .label=${`Move ${s.title} down`}
              .path=${Pt}
              .disabled=${t===h.length-1}
              @click=${()=>this._moveOrganizerItem(i,t,t+1)}
            ></ha-icon-button>`:a}
    </div>`}_placementOptions(){return[{label:"Main area · Ungrouped",placement:{section:"ungrouped"}},...Object.keys(this._sidebarConfig.custom_groups||{}).filter(e=>e!==R.UNCATEGORIZED_ITEMS).map(e=>({label:e,placement:{section:"custom_groups",group:e}})),...Object.keys(this._sidebarConfig.bottom_groups||{}).map(e=>({label:`${e} · Bottom group`,placement:{section:"bottom_groups",group:e}})),{label:"Bottom items",placement:{section:"bottom_items"}},{label:"Bottom grid",placement:{section:"bottom_grid_items"}}]}_renderPlacementSelect(e,t){return o`<label class="placement-field"
      ><span>Placement</span
      ><select
        aria-label="Item placement"
        @change=${e=>t(JSON.parse(e.target.value))}
      >
        ${this._placementOptions().map(t=>o`<option
              value=${JSON.stringify(t.placement)}
              ?selected=${JSON.stringify(t.placement)===JSON.stringify(e)}
            >
              ${t.label}
            </option>`)}
      </select></label
    >`}_renderItemEditor(e){const t=this._getPanelInfo(e),i=this._sidebarConfig.new_items?.some(t=>t.title===e),s=So(this._sidebarConfig,e),n=e===E(this.hass)||"config"===e&&!this._sidebarConfig.move_settings_from_fixed,r=s.group&&this._sidebarConfig.visibility_templates?.groups?.[s.group],l=wo(this._sidebarConfig)[e]||"";return o`
      ${this._renderBackButton()}
      <div class="detail-heading">
        <h2 tabindex="-1">${t.title||e}</h2>
        <ha-button appearance="plain" @click=${()=>this._dialog.showPreview(s.group,e)}
          >Show in preview</ha-button
        >
      </div>
      ${n?o`<p class="field-help">Home Assistant keeps this item fixed.</p>`:this._renderPlacementSelect(s,t=>this._moveTo(e,t))}
      <label class="check-label">
        <input type="checkbox"
          .checked=${!this._isItemHidden(e)}
          .disabled=${e===E(this.hass)}
          @change=${t=>this._setItemVisible(e,t.target.checked)}
        />Show in sidebar
      </label>
      ${n||"ungrouped"===s.section?a:o`<div class="item-order-actions">
            <span
              >Order in
              ${s.group||("bottom_items"===s.section?"bottom items":"bottom grid")}</span
            ><ha-button
              appearance="plain"
              .disabled=${this._placementItems(s).indexOf(e)<=0}
              @click=${()=>this._moveOrganizerItem(s,this._placementItems(s).indexOf(e),this._placementItems(s).indexOf(e)-1)}
              >Move up</ha-button
            ><ha-button
              appearance="plain"
              .disabled=${this._placementItems(s).indexOf(e)>=this._placementItems(s).length-1}
              @click=${()=>this._moveOrganizerItem(s,this._placementItems(s).indexOf(e),this._placementItems(s).indexOf(e)+1)}
              >Move down</ha-button
            >
          </div>`}
      ${i?o`<sidebar-dialog-new-items
            embedded
            .itemTitle=${e}
            .hass=${this.hass}
            ._store=${this._store}
            ._sidebarConfig=${this._sidebarConfig}
            @item-renamed=${e=>{this._selectedItemId=e.detail.title}}
            @item-deleted=${this._backToList}
          ></sidebar-dialog-new-items>`:o`<p class="field-help">Destination <strong>${t.url_path||e}</strong> · Home Assistant controls this name.</p>`}
      <details class="organizer-extra">
        <summary>Badge and conditional visibility</summary>
        <ha-selector
          label="Notification badge"
          .hass=${this.hass}
          .selector=${{template:{preview:!0}}}
          .value=${l}
          @value-changed=${t=>{t.stopPropagation(),this._setNotificationSetting(e,t.detail.value||void 0)}}
        ></ha-selector>
        ${r?o`<p class="field-help">
              This group has a visibility rule. The group rule takes priority over the item rule.
            </p>`:a}
        <ha-selector
          label="Show when"
          .hass=${this.hass}
          .selector=${{template:{preview:!0}}}
          .value=${this._sidebarConfig.visibility_templates?.items?.[e]||""}
          @value-changed=${t=>{t.stopPropagation(),this._setVisibilityRule("items",e,t.detail.value)}}
        ></ha-selector>
      </details>
    `}_renderGroupEditor(e,t){const i={section:e,group:t},s=this._placementItems(i),n=E(this.hass),r=this._dialog._initCombiPanels.filter(e=>!s.includes(e)&&e!==n&&(this._sidebarConfig.move_settings_from_fixed||"config"!==e));return o`
      ${this._renderBackButton()}
      <div class="detail-heading">
        <h2 tabindex="-1">${t}</h2>
        <ha-button appearance="plain" @click=${()=>this._dialog.showPreview(t)}>Show in preview</ha-button>
      </div>
      <div class="group-settings">
        <label class="check-label">
          <input type="checkbox"
            .checked=${this._isGroupCollapsed(t)}
            @change=${()=>this._handleGroupAction("collapsed-group",t)}
          />Start collapsed
        </label>
        ${"custom_groups"===e?this._renderPinGroupForms(t):a}
      </div>
      <ha-sortable
        handle-selector=".item-drag"
        .configValue=${e}
        .customGroup=${t}
        @item-moved=${this._itemMoved}
        ><div class="group-editor-items">
          ${s.map((e,t)=>this._renderOrganizerItem(e,t,i))}
        </div></ha-sortable
      >
      ${s.length?a:o`<p class="empty-state">This group is empty. Add an existing item or create a link.</p>`}
      <ha-selector
        label="Add or move an item"
        .hass=${this.hass}
        .selector=${{select:{mode:"dropdown",options:r.map(e=>({value:e,label:`${this._getPanelInfo(e).title||e} · ${this._getPanelInfo(e).url_path||e}`}))}}}
        .value=${""}
        @value-changed=${e=>{e.stopPropagation(),e.detail.value&&this._moveTo(e.detail.value,i)}}
      ></ha-selector>
      <ha-button appearance="plain" @click=${()=>this._startItemCreation(i)}
        >Create new item in this group</ha-button
      >
      <details class="organizer-extra">
        <summary>Group options</summary>
        <ha-selector
          label="Show group when"
          .hass=${this.hass}
          .selector=${{template:{preview:!0}}}
          .value=${this._sidebarConfig.visibility_templates?.groups?.[t]||""}
          @value-changed=${e=>{e.stopPropagation(),this._setVisibilityRule("groups",t,e.detail.value)}}
        ></ha-selector>
        ${"custom_groups"===e?o`<ha-button appearance="plain" @click=${()=>this._handleGroupAction("rename",t)}
                >Rename group</ha-button
              ><ha-button
                appearance="plain"
                destructive
                @click=${async()=>{await this._handleGroupAction("delete",t),Object.hasOwn(this._sidebarConfig.custom_groups||{},t)||this._backToList()}}
                >Delete group</ha-button
              >`:o`<ha-button appearance="plain" destructive @click=${()=>this._deleteBottomGroup(t)}
              >Delete group</ha-button
            >`}
      </details>
    `}_renderItemCreation(){return o`${this._renderBackButton()}
      <h2 tabindex="-1">Add item</h2>
      <ha-textfield
        label="Item name"
        .value=${this._newTitle}
        @input=${e=>{this._newTitle=e.target.value}}
      ></ha-textfield>
      <ha-textfield
        label="Destination"
        .value=${this._newDestination}
        helper="Home Assistant path or full URL. Leave blank for an action."
        @input=${e=>{this._newDestination=e.target.value}}
      ></ha-textfield>
      ${this._renderPlacementSelect(this._newPlacement,e=>{this._newPlacement=e})}
      ${this._sidebarConfig.new_items?.some(e=>e.title===this._newTitle.trim())||Object.hasOwn(this.hass.panels||{},this._newTitle.trim())?o`<p role="alert">An item with this name already exists.</p>`:a}
      <ha-button
        appearance="accent"
        .disabled=${!this._newTitle.trim()||this._sidebarConfig.new_items?.some(e=>e.title===this._newTitle.trim())||Object.hasOwn(this.hass.panels||{},this._newTitle.trim())}
        @click=${this._createItem}
        >Add to sidebar</ha-button
      >`}_placementItems(e){return"custom_groups"===e.section||"bottom_groups"===e.section?this._sidebarConfig[e.section]?.[e.group]||[]:"ungrouped"===e.section?[]:this._sidebarConfig[e.section]||[]}_moveTo(e,t){this._sidebarConfig=Oo(this._sidebarConfig,e,t),this._dispatchConfig(this._sidebarConfig),this._dialog.updateComplete.then(()=>this._dialog._dialogPreview?.revealItem(e))}_moveOrganizerItem(e,t,i){const s=this._placementItems(e);if(i<0||i>=s.length)return;const o=[...s];o.splice(i,0,o.splice(t,1)[0]),this._sidebarConfig="custom_groups"===e.section||"bottom_groups"===e.section?{...this._sidebarConfig,[e.section]:{...this._sidebarConfig[e.section],[e.group]:o}}:{...this._sidebarConfig,[e.section]:o},this._dispatchConfig(this._sidebarConfig)}_moveOrganizerGroup(e,t,i){const s=Object.entries(this._sidebarConfig[e]||{});i<0||i>=s.length||(s.splice(i,0,s.splice(t,1)[0]),this._sidebarConfig={...this._sidebarConfig,[e]:Object.fromEntries(s)},this._dispatchConfig(this._sidebarConfig))}_setItemVisible(e,t){const i=(this._sidebarConfig.hidden_items||[]).filter(t=>t!==e),s=this._sidebarConfig.new_items?.findIndex(t=>t.title===e)??-1;this._sidebarConfig={...this._sidebarConfig,hidden_items:t||s>=0?i:[...i,e]},s>=0&&(this._sidebarConfig={...this._sidebarConfig,new_items:this._sidebarConfig.new_items.map((e,i)=>i===s?{...e,show_in_sidebar:t}:e)}),this._dispatchConfig(this._sidebarConfig)}_setVisibilityRule(e,t,i){const s={...this._sidebarConfig.visibility_templates?.[e]};i?s[t]=i:delete s[t],this._sidebarConfig={...this._sidebarConfig,visibility_templates:{...this._sidebarConfig.visibility_templates,[e]:s}},this._dispatchConfig(this._sidebarConfig)}async selectItem(e){if(this._creatingItem){if((this._newTitle.trim()||this._newDestination.trim())&&!await w(this,"Discard the unfinished item and open the selected item?","Discard item","Keep creating"))return;this._creatingItem=!1}this._rememberListPosition(),this._selectedItemId=e,this._selectedGroup=null,this._selectedBottomGroup=null,this._dialog._dialogPreview?.revealItem(e),this._focusDetail()}revealIssue(e){const[t,i,s]=e;if("new_items"===t&&"number"==typeof i){const e=this._sidebarConfig.new_items?.[i]?.title;e&&this.selectItem(e)}else if("custom_groups"!==t&&"bottom_groups"!==t||"string"!=typeof i){if(("bottom_items"===t||"bottom_grid_items"===t||"hidden_items"===t)&&"number"==typeof i){const e=this._sidebarConfig[t]?.[i];e&&this.selectItem(e)}}else{const e="number"==typeof s?this._sidebarConfig[t]?.[i]?.[s]:void 0;e?this.selectItem(e):this._selectGroup(t,i)}}_selectGroup(e,t){this._rememberListPosition(),this._selectedItemId=null,this._selectedGroup="custom_groups"===e?t:null,this._selectedBottomGroup="bottom_groups"===e?t:null,this._focusDetail()}_startItemCreation(e={section:"ungrouped"}){this._rememberListPosition(),this._newPlacement=e,this._creatingItem=!0,this._newTitle="",this._newDestination="",this._focusDetail()}_renderBackButton(){return o`<ha-button appearance="plain" class="back-to-list" @click=${this._backToList}
      ><ha-icon slot="start" icon="mdi:arrow-left"></ha-icon>Back to sidebar</ha-button
    >`}_rememberListPosition(){this._selectedItemId||null!==this._selectedGroup||null!==this._selectedBottomGroup||this._creatingItem||(this._listScroll=this._dialog.shadowRoot?.querySelector(".editor-canvas")?.scrollTop||0)}_focusDetail(){this.updateComplete.then(()=>{const e=this._dialog.shadowRoot?.querySelector(".editor-canvas");e&&(e.scrollTop=0),this.shadowRoot?.querySelector("h2[tabindex]")?.focus()})}_renderAllItems(){return o`
      <so-panel-all
        .hass=${this.hass}
        ._store=${this._store}
        ._sidebarConfig=${this._sidebarConfig}
        .singleScroll=${Boolean(this.workbenchMode)}
        @group-action=${this._handleGroupActionEvent}
        @navigate-section=${this._handleNavigateSection}
        @item-moved=${this._groupMoved}
      ></so-panel-all>
    `}_renderHiddenItems(){return o`<so-panel-visibility
      .hass=${this.hass}
      ._store=${this._store}
      ._sidebarConfig=${this._sidebarConfig}
    ></so-panel-visibility>`}_renderNotificationConfig(){const e=this.hass?.panels,t=this._dialog._initCombiPanels.map(t=>({value:t,label:D(this.hass,t),icon:e[t]?.icon||"mdi:view-dashboard"})),i=wo(this._sidebarConfig),s=Object.keys(i),n={select:{multiple:!1,custom_value:!1,mode:"dropdown",options:t.filter(e=>!s.includes(e.value)),sort:!0,required:!1}},r=this._sidebarConfig.notification||{},a=t.filter(e=>Object.keys(r).includes(e.value)),l=o`
      <div class="group-list">
        ${li(a,e=>e,e=>o`
              <div class="group-item-row" style="padding-inline-start: 1rem">
                <div class="group-name" @click=${()=>this._selectedNotification=e.value}>
                  <ha-icon icon=${e.icon}></ha-icon>
                  <div class="group-name-items">
                    ${e.label}
                    <span>${e.value}</span>
                  </div>
                </div>
                <div class="group-actions">
                  <ha-icon-button .label=${"Edit item"} @click=${()=>this._selectedNotification=e.value}
                    ><ha-icon icon="mdi:pencil"></ha-icon
                  ></ha-icon-button>
                  <wa-divider orientation="vertical"></wa-divider>
                  <ha-icon-button
                    .label=${"Delete item"}
                    @click=${async()=>{await w(this,`Are you sure you want to delete this notification? ${e.label}`,"Delete")&&this._setNotificationSetting(e.value,void 0)}}
                    ><ha-icon icon="mdi:trash-can-outline"></ha-icon
                  ></ha-icon-button>
                </div>
              </div>
            `)}
      </div>
    `;return null===this._selectedNotification?o`
          <ha-selector
            .hass=${this.hass}
            .selector=${n}
            .value=${this._selectedNotification??""}
            .required=${!1}
            .label=${"Select panel for configuration"}
            .placeholder=${"Select panel"}
            @value-changed=${e=>{this._selectedNotification=e.detail.value}}
          ></ha-selector>
          ${l}
        `:this._renderNotifyConfig()}_renderNotifyConfig(){if(!this._selectedNotification)return a;const e=this._selectedNotification,t=D(this.hass,e)||e,i=wo(this._sidebarConfig)[e]||"",s=o`<div class="header-row ">
      <ha-icon-button .path=${Tt} @click=${()=>this._selectedNotification=null}> </ha-icon-button>
      ${t.toUpperCase()}
      <ha-button
        appearance="plain"
        size="s"
        @click=${()=>{this._selectedNotification=null}}
        >Done</ha-button
      >
    </div>`;return o`
      ${s}
      <ha-selector
        .hass=${this.hass}
        .value=${i}
        .configValue=${e}
        .helper=${"Use Jinja template to configure the notification. Result can be icon or text."}
        .selector=${{template:{preview:!0}}}
        .required=${!1}
        @value-changed=${this._handleNotifyConfigChange}
      ></ha-selector>
    `}_isGroupCollapsed(e){return this._sidebarConfig?.default_collapsed?.includes(e)??!1}_isGroupPinned(e){return this._sidebarConfig?.pinned_groups?.hasOwnProperty(e)??!1}_renderGroupActions(e,t){if(t){const t=this._sidebarConfig?.uncategorized_items??!1,i="boolean"==typeof t&&!0===t||!M(this._sidebarConfig.custom_groups?.[R.UNCATEGORIZED_ITEMS]),s=[{title:"Show in preview",action:"preview-item",icon:"mdi:information-outline"},{title:"Include in group orders",action:"uncategorized-as-group",icon:"mdi:format-list-bulleted"}];return o`<ha-dropdown @wa-select=${this._handleSubItemAction}>
        <ha-icon-button slot="trigger" .label=${`Actions for ${e}`} .path=${It}></ha-icon-button>

        ${s.map(t=>o`
            <ha-dropdown-item
              .value=${e}
              .data=${t}
              .type=${"uncategorized-as-group"===t.action?"checkbox":void 0}
              .checked=${"uncategorized-as-group"===t.action?i:void 0}
            >
              <ha-icon slot="icon" icon=${t.icon}></ha-icon>
              ${t.title}
            </ha-dropdown-item>
          `)}
      </ha-dropdown>`}const i=window.matchMedia("all and (max-width: 450px), all and (max-height: 500px)").matches,s=this._isGroupCollapsed(e),n=this._isGroupPinned(e);return o`
      ${i||this.workbenchMode?null:o`
            <ha-icon-button
              class="action-btn"
              .path=${Dt}
              ?is-selected=${s}
              @click=${()=>this._handleGroupAction("collapsed-group",e)}
            ></ha-icon-button>

            <wa-divider orientation="vertical"></wa-divider>

            <ha-icon-button
              class="action-btn"
              .path=${Ht}
              ?is-selected=${n}
              @click=${()=>this._handleGroupAction("pinned-group",e)}
            ></ha-icon-button>

            <wa-divider orientation="vertical"></wa-divider>
          `}

      <ha-dropdown @wa-select=${this._handleSubItemAction}>
        <ha-icon-button slot="trigger" .label=${`Actions for ${e}`} .path=${It}></ha-icon-button>

        ${[{title:"Edit items",action:"edit-items",icon:"mdi:pencil"},{title:"Rename",action:"rename",icon:"mdi:alphabetical"},{title:"Show in preview",action:"preview-item",icon:"mdi:information-outline"},{title:"Collapse by default",action:"collapsed-group",icon:"mdi:eye-minus-outline"},{title:"Add to pinned groups",action:"pinned-group",icon:"mdi:pin-outline"},{title:"Delete",action:"delete",icon:"mdi:trash-can-outline"}].map(t=>o`
            ${"delete"===t.action?o`<wa-divider></wa-divider>`:a}
            <ha-dropdown-item
              .value=${e}
              .data=${t}
              .type=${"collapsed-group"===t.action||"pinned-group"===t.action?"checkbox":void 0}
              .checked=${"collapsed-group"===t.action?s:"pinned-group"===t.action?n:void 0}
              .variant=${"delete"===t.action?"danger":void 0}
            >
              <ha-icon slot="icon" icon=${t.icon}></ha-icon>
              ${t.title}
            </ha-dropdown-item>
          `)}
      </ha-dropdown>
    `}_renderCustomGroupRow(e,t,i){const s=e,n=s===R.UNCATEGORIZED_ITEMS,r=this._sidebarConfig.custom_groups[s].length;return o`
      <div class="group-item-row" data-group=${s} data-index=${t}>
        <div class="handle">
          <ha-icon-button .label=${`Drag ${s} group`} .path=${Rt}></ha-icon-button>
        </div>

        <button class="group-name" @click=${()=>this._handleGroupAction("edit-items",s,Ae.CUSTOM_GROUPS)}>
          <ha-icon icon=${`mdi:numeric-${t+1}-box`}></ha-icon>

          <div class="group-name-items" style="text-transform: ${i}">
            ${s}
            <span>${r} ${r>1?"items":"item"}</span>
          </div>
        </button>

        <div class="group-actions">${this._renderGroupActions(s,n)}</div>
        <ha-icon-button
          .label=${`Move ${s} up`}
          .path=${Mt}
          .disabled=${0===t}
          @click=${()=>this._moveGroup(t,t-1)}
        ></ha-icon-button>
        <ha-icon-button
          .label=${`Move ${s} down`}
          .path=${Pt}
          .disabled=${t===Object.keys(this._sidebarConfig.custom_groups||{}).length-1}
          @click=${()=>this._moveGroup(t,t+1)}
        ></ha-icon-button>
      </div>
    `}_renderCustomGroupList(){const e=Object.keys(this._sidebarConfig.custom_groups||{}),t=this._sidebarConfig?.text_transformation??"capitalize";return o`
      ${e.length?o`
            <ha-sortable handle-selector=".handle" @item-moved=${this._groupMoved}>
              <div class="group-list" id="group-list">
                ${li(e,e=>e,(e,i)=>this._renderCustomGroupRow(e,i,t))}
              </div>
              ${this._renderSpacer()}
            </ha-sortable>
          `:o`<div>No custom groups found</div>`}

      <div class="header-row flex-end">
        <ha-button appearance="plain" size="s" @click=${this._togglePromptNewGroup}> Add New Group </ha-button>
      </div>
    `}_handleSubItemAction(e){e.stopPropagation();const t=e.detail?.item?.data,i=e.detail?.item?.value;this._handleGroupAction(t.action,i,Ae.CUSTOM_GROUPS)}_groupMoved(e){if(e.stopPropagation(),!this._sidebarConfig)return;const{oldIndex:t,newIndex:i}=e.detail,s=Object.entries(this._sidebarConfig.custom_groups||{}).concat([]),o=s.splice(t,1)[0];s.splice(i,0,o);(e=>{this._sidebarConfig={...this._sidebarConfig,...e},this._dispatchConfig(this._sidebarConfig)})({custom_groups:Object.fromEntries(s)})}_moveGroup(e,t){t<0||this._groupMoved(new CustomEvent("item-moved",{detail:{oldIndex:e,newIndex:t}}))}_handleNotifyConfigChange(e){const t=e.target.configValue,i=e.detail.value;this._setNotificationSetting(t,i||void 0)}_setNotificationSetting(e,t){this._sidebarConfig=yo(this._sidebarConfig,e,t),this._dispatchConfig(this._sidebarConfig)}_renderEditGroup(){if(!this._selectedGroup)return a;const e=o`<div class="header-row ">
      <ha-icon-button
        .label=${"Back to groups"}
        .path=${Tt}
        @click=${()=>(this._selectedGroup=null,this._selectedTab=this._prevTab||Ae.ALL_ITEMS)}
      >
      </ha-icon-button>
      ${this._selectedGroup.toLocaleUpperCase()}
      <ha-button appearance="plain" size="s" @click=${()=>this._handleGroupAction("preview",this._selectedGroup)}>
        PREVIEW
      </ha-button>
    </div>`,t=this._renderPanelSelector(Ae.CUSTOM_GROUPS,this._selectedGroup);return o` ${e} ${t}`}_renderBottomItems(){if(this._selectedTab!==Ae.BOTTOM_PANELS)return a;const e=$e.map(e=>({value:e,label:Ie[e]})),t=o` <ha-control-select
      .value=${this._selectedBottom}
      .options=${e}
      @value-changed=${e=>{this._selectedBottom=e.detail.value}}
    ></ha-control-select>`,i={[Pe.BOTTOM_ITEMS]:this._renderPanelSelector(Pe.BOTTOM_ITEMS),[Pe.BOTTOM_GRID_ITEMS]:this._renderPanelSelector(Pe.BOTTOM_GRID_ITEMS),[Pe.BOTTOM_GROUPS]:this._renderBottomGroupsList()};return o`
      ${t}
      <div class="config-content">${i[this._selectedBottom]}</div>
    `}_renderBottomGroupsList(){const e=Object.keys(this._sidebarConfig.bottom_groups||{}),t=this._sidebarConfig?.text_transformation??"capitalize";return o`
      ${e.length?o`
            <div class="group-list">
              ${li(e,e=>e,e=>{const i=this._sidebarConfig.bottom_groups?.[e]||[];return o`
                    <div class="group-item-row">
                      <div class="group-name" @click=${()=>this._editBottomGroup(e)}>
                        <ha-icon icon="mdi:folder-outline"></ha-icon>
                        <div class="group-name-items">
                          <span style="text-transform: ${t}">${e}</span>
                          <span>${i.length} items</span>
                        </div>
                      </div>
                      <div class="group-actions">
                        <ha-icon-button
                          .path=${"M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z"}
                          @click=${()=>this._deleteBottomGroup(e)}
                        ></ha-icon-button>
                      </div>
                    </div>
                  `})}
            </div>
          `:o`<div>No bottom groups defined</div>`}
      <div class="header-row flex-end">
        <ha-button appearance="plain" size="s" @click=${this._addBottomGroup}> Add New Group </ha-button>
      </div>
      ${this._selectedBottomGroup?o`
            <div style="margin-top: 1rem;">
              ${this._renderPanelSelector(Pe.BOTTOM_GROUPS,this._selectedBottomGroup)}
            </div>
          `:a}
    `}_editBottomGroup(e){this._selectedBottomGroup=this._selectedBottomGroup===e?null:e}async _addBottomGroup(){const e={...this._sidebarConfig.bottom_groups||{}},t=await y(this,"Enter new group name","System","Create");null!==t&&""!==t&&(Object.keys(e).includes(t)?await x(this,"Group name already exists."):(e[t]=[],this._sidebarConfig={...this._sidebarConfig,bottom_groups:e},this._dispatchConfig(this._sidebarConfig),this._selectedBottomGroup=t,this.requestUpdate()))}async _deleteBottomGroup(e){if(!await w(this,`Delete group "${e}"?`,"Delete"))return;const t={...this._sidebarConfig.bottom_groups||{}};delete t[e],this._sidebarConfig={...this._sidebarConfig,bottom_groups:t},Object.keys(t).length||delete this._sidebarConfig.bottom_groups,this._removeGroupSettings(e,"bottom_groups"),this._dispatchConfig(this._sidebarConfig),this._selectedBottomGroup===e&&(this._selectedBottomGroup=null),this.requestUpdate()}_removeGroupSettings(e,t){const i="custom_groups"===t?"bottom_groups":"custom_groups";if(Object.hasOwn(this._sidebarConfig[i]||{},e))return;const s={...this._sidebarConfig};if(s.default_collapsed&&(s.default_collapsed=s.default_collapsed.filter(t=>t!==e)),s.pinned_groups&&(s.pinned_groups={...s.pinned_groups},delete s.pinned_groups[e]),s.visibility_templates?.groups){const t={...s.visibility_templates.groups};delete t[e],s.visibility_templates={...s.visibility_templates,groups:t}}this._sidebarConfig=s}_renderPanelSelector(e,t){const i=!0===this._dialog._uncategorizedIsActive,s=t===R.UNCATEGORIZED_ITEMS,n=E(this.hass),r=this._dialog._initCombiPanels.filter(e=>e!==n),l=i?this._dialog.pickedWithoutUncategorizedFromCustom:this._dialog.pickedItems,h=t||e,c=e===Pe.BOTTOM_GROUPS,d=t?c?this._sidebarConfig.bottom_groups?.[t]||[]:this._sidebarConfig.custom_groups[t]||[]:this._sidebarConfig[e]||[],u=Object.entries(d).map(([,e])=>e),f=l.filter(e=>!u.includes(e)),p=r.filter(e=>!f.includes(e)),g=this._createSelectorOptions(p),m=this._renderSelectedItems(e,t,h,u),v=t?this._renderPinGroupForms(t):a;return o`
      ${s?L(Te.UNCATEGORIZED_GROUP_INFO):v}
      <div id="items-preview-wrapper">
        <div class="items-container" ?hidden=${s}>
          <div class="header-row flex-icon">
            <span>SELECT ITEMS</span>
          </div>
          <div class="selector-container">
            <ha-selector
              .hass=${this.hass}
              .selector=${g}
              .value=${u}
              .label=${"Add item"}
              .configValue=${e}
              .customGroup=${t}
              .required=${!1}
              id="customSelector"
              @value-changed=${this._handleValueChange}
            >
            </ha-selector>
          </div>
          ${this._renderSpacer()}
        </div>
        <div
          class="preview-container"
          ?grid=${e===R.BOTTOM_GRID_ITEMS}
          ?hidden=${!u.length}
        >
          ${m}
        </div>
      </div>
    `}_renderPinGroupForms(e){const t=this._sidebarConfig?.pinned_groups||{},i={is_pinned:t.hasOwnProperty(e),icon:"object"==typeof t[e]?t[e].icon:""},s=[{name:"",type:"grid",schema:[{name:"is_pinned",label:"Pin this group",type:"boolean",default:!1},{name:"icon",label:"Icon (optional)",disabled:!i.is_pinned,selector:{icon:{}}}]}];return o`
      <ha-form
        .hass=${this.hass}
        .schema=${s}
        .data=${i}
        .groupName=${e}
        .computeLabel=${e=>e.label}
        @value-changed=${this._handlePinGroupChange}
      ></ha-form>
    `}_renderSelectedItems(e,t,i,s){const n=this.hass?.panels,r=e=>this._dialog._newItemMap.get(e)?.icon||n[e]?.icon||"",a=s.map(e=>({key:e,title:this.hass.localize(`panel.${n[e]?.title}`)||n[e]?.title||n[e]?.url_path||e,icon:r(e)})),l=i.replace(/_/g," ").toUpperCase();return o`
      <div class="header-row flex-icon">
        <span>GROUP: ${l} - ORDER </span>
        <ha-icon-button
          .label=${"Sort items alphabetically"}
          .path=${Gt}
          @click=${()=>this._sortItems(i,e)}
        >
        </ha-icon-button>
      </div>

      ${this._reloadPanelItems?o`<ha-spinner .size=${"small"}></ha-spinner> `:o` <ha-sortable
            handle-selector=".handle"
            .configValue=${e}
            .customGroup=${t}
            @item-moved=${this._itemMoved}
          >
            <div
              class="selected-items-preview"
              id="selected-items"
              ?grid=${i===R.BOTTOM_GRID_ITEMS}
            >
              ${li(a,e=>e.key,(e,t)=>((e,t)=>o`
        <a data-panel=${e.key} data-index=${t}>
          <div class="icon-item handle" ?grid-item=${i===R.BOTTOM_GRID_ITEMS}>
            <ha-icon .icon=${e.icon}></ha-icon><span class="item-text">${e.title}</span>
          </div>
        </a>
      `)(e,t))}
            </div></ha-sortable
          >`}
    `}_renderSpacer(){return o`<div style="flex: 1"></div>`}_sortItems(e,t=e){const i=this.hass?.panels,s=t===Pe.BOTTOM_ITEMS||t===Pe.BOTTOM_GRID_ITEMS,o=(t===Pe.BOTTOM_GROUPS?this._sidebarConfig.bottom_groups?.[e]||[]:s?this._sidebarConfig[t]||[]:this._sidebarConfig.custom_groups?.[e]||[]).map(e=>({key:e,title:this.hass.localize(`panel.${i[e]?.title}`)||i[e]?.title||i[e]?.url_path||e})),n=[...o].sort((e,t)=>{const i=e.title.toUpperCase(),s=t.title.toUpperCase();return i.localeCompare(s)});let r;r=o.every((e,t)=>e.key===n[t].key)?[...o].sort((e,t)=>{const i=e.title.toUpperCase();return t.title.toUpperCase().localeCompare(i)}):n;const a=r.map(e=>e.key),l={};if(s){const e=t;let i=[...this._sidebarConfig[e]||[]];i=a,l[e]=i}else if(t===Pe.BOTTOM_GROUPS)l.bottom_groups={...this._sidebarConfig.bottom_groups,[e]:a};else{let t={...this._sidebarConfig.custom_groups||{}},i=[...t[e]||[]];i=a,t[e]=i,l.custom_groups=t}Object.keys(l).length>0&&(this._sidebarConfig={...this._sidebarConfig,...l},this._dispatchConfig(this._sidebarConfig))}_createSelectorOptions(e,t="list"){const i=E(this.hass);return{select:{multiple:!0,mode:t,options:e.map(e=>{const t=e===i;return{value:e,label:(D(this.hass,e)||e)+(t?" (default)":"")}}),sort:!0,reorder:!0}}}_handleValueChange(e){e.stopPropagation();const t=e.target.configValue,i=e.target.customGroup,s=e.detail.value,o=!0===this._dialog._uncategorizedIsActive,n={...this._sidebarConfig||{}},r={};if([Pe.BOTTOM_ITEMS,Pe.BOTTOM_GRID_ITEMS].includes(t)){const e=t,i=[...n[e]||[]],a=s.filter(e=>!i.includes(e));let l=[...this._sidebarConfig[e]||[]];if(o&&a.length>0){let e=[...n.custom_groups?.[R.UNCATEGORIZED_ITEMS]||[]];e=e.filter(e=>!a.includes(e)),r.custom_groups={...this._sidebarConfig.custom_groups||{},[R.UNCATEGORIZED_ITEMS]:e}}l=s,r[e]=l}else if(t===Pe.BOTTOM_GROUPS){const e=i,t={...this._sidebarConfig.bottom_groups||{}};t[e]=s,r.bottom_groups=t}else if(t===Ae.CUSTOM_GROUPS){const e=i,t=[...n.custom_groups?.[e]||[]],a=s.filter(e=>!t.includes(e));let l={...this._sidebarConfig.custom_groups||{}},h=[...l[e]||[]];if(o&&a.length>0){let e=[...l[R.UNCATEGORIZED_ITEMS]||[]];e=e.filter(e=>!a.includes(e)),l[R.UNCATEGORIZED_ITEMS]=e}h=s,l[e]=h,r.custom_groups=l}Object.keys(r).length>0&&(this._sidebarConfig={...this._sidebarConfig,...r}),this._dispatchConfig(this._sidebarConfig),this.requestUpdate()}_dispatchConfig(e){const t=new CustomEvent("sidebar-changed",{detail:e,bubbles:!0,composed:!0});this.dispatchEvent(t)}clickedPanelInPreview(e,t){"layout"!==this.workbenchMode?t&&(t===Pe.BOTTOM_GRID_ITEMS||t===Pe.BOTTOM_ITEMS?(this._selectedTab=Ae.BOTTOM_PANELS,this._selectedGroup=null,this._selectedBottom=t===Pe.BOTTOM_GRID_ITEMS?Pe.BOTTOM_GRID_ITEMS:Pe.BOTTOM_ITEMS):Object.hasOwn(this._sidebarConfig.bottom_groups||{},t)?(this._selectedTab=Ae.BOTTOM_PANELS,this._selectedGroup=null,this._selectedBottom=Pe.BOTTOM_GROUPS,this._selectedBottomGroup=t):(this._selectedTab=Ae.CUSTOM_GROUPS,this._selectedGroup=t)):this.selectItem(e)}static get styles(){return[super.styles,l`
        :host {
          scrollbar-width: thin;
          scrollbar-color: rgba(0, 0, 0, 0.2) transparent;
        }
        :host([workbench-mode]) .config-content {
          gap: 0;
          margin-top: 0;
          min-height: 0;
        }
        :host([workbench-mode]) .selected-items-preview,
        :host([workbench-mode]) .selector-container {
          height: auto;
          max-height: none;
          overflow: visible;
        }

        button {
          font: inherit;
          color: var(--primary-text-color);
          background: transparent;
          border: 0;
          cursor: pointer;
          text-align: start;
        }
        button:focus-visible,
        select:focus-visible {
          outline: 2px solid var(--primary-color);
          outline-offset: 2px;
        }
        h2[tabindex]:focus {
          outline: none;
        }
        .check-label {
          display: flex;
          align-items: center;
          gap: 8px;
          min-height: 44px;
        }
        .check-label input { width: 20px; height: 20px; accent-color: var(--primary-color); }
        .organizer-toolbar {
          display: grid;
          gap: 8px;
        }
        .organizer-toolbar ha-textfield {
          width: 100%;
        }
        .organizer-add-actions {
          display: flex;
          gap: 8px;
          margin: 12px 0;
        }
        .organizer-group {
          border-block: 1px solid var(--divider-color);
          margin-block: 8px;
        }
        .organizer-group-heading,
        .organizer-item {
          align-items: center;
          display: flex;
          min-width: 0;
          --mdc-icon-button-size: 40px;
        }
        .organizer-group-heading {
          background: var(--secondary-background-color);
        }
        .group-open {
          display: grid;
          flex: 1;
          gap: 3px;
          min-height: 56px;
          padding: 8px 10px;
          min-width: 0;
        }
        .group-open small,
        .item-open small,
        .field-help,
        .organizer-extra p {
          color: var(--secondary-text-color);
          font-size: 0.8rem;
          line-height: 1.4;
        }
        .organizer-group-items {
          padding-inline-start: 12px;
        }
        .organizer-item + .organizer-item {
          border-block-start: 1px solid var(--divider-color);
        }
        .item-open {
          display: flex;
          align-items: center;
          flex: 1;
          gap: 12px;
          min-height: 58px;
          min-width: 0;
          padding: 8px 10px;
        }
        .item-open > span {
          display: grid;
          gap: 3px;
          min-width: 0;
        }
        .item-open strong {
          font-weight: 400;
        }
        .item-open small,
        .group-open strong {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .item-open ha-icon {
          flex-shrink: 0;
          color: var(--secondary-text-color);
        }
        .item-open:hover,
        .group-open:hover,
        .empty-group:hover {
          background: var(--secondary-background-color);
        }
        .flat-heading {
          font-size: 0.9rem;
          margin: 0;
          padding: 12px;
        }
        .empty-group {
          min-height: 48px;
          padding: 12px;
          color: var(--primary-color);
          width: 100%;
        }
        .detail-heading {
          align-items: center;
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          justify-content: space-between;
        }
        .detail-heading h2 {
          font-size: 1.2rem;
          margin: 12px 0;
        }
        .placement-field {
          display: grid;
          gap: 6px;
          margin: 12px 0;
        }
        .placement-field span {
          font-size: 0.85rem;
          color: var(--secondary-text-color);
        }
        .placement-field select {
          appearance: auto;
          width: 100%;
          box-sizing: border-box;
          background: var(--secondary-background-color);
          color: var(--primary-text-color);
          border: 0;
          border-bottom: 1px solid var(--secondary-text-color);
          border-radius: 4px 4px 0 0;
          font: inherit;
          min-height: 48px;
          padding: 10px;
        }
        .item-order-actions {
          align-items: center;
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-block: 14px;
        }
        .item-order-actions > span {
          flex-basis: 100%;
          color: var(--secondary-text-color);
          font-size: 0.85rem;
        }
        .organizer-extra {
          border-block-start: 1px solid var(--divider-color);
          margin-block: 18px;
          padding-block-start: 8px;
        }
        .organizer-extra summary {
          cursor: pointer;
          min-height: 44px;
          display: flex;
          align-items: center;
          color: var(--primary-color);
        }
        .organizer-extra summary::before {
          content: '▸';
          margin-inline-end: 8px;
        }
        .organizer-extra[open] summary::before {
          content: '▾';
        }
        .organizer-extra ha-selector {
          display: block;
          margin-block: 12px;
        }
        .group-editor-items {
          margin-block: 14px;
        }
        .back-to-list {
          margin-inline-start: -10px;
        }
        :host([workbench-mode='layout']) > ha-textfield {
          width: 100%;
          display: block;
          margin-block: 16px;
        }
        @media (max-width: 600px) {
          .organizer-item,
          .organizer-group-heading {
            --mdc-icon-button-size: 44px;
          }
          .organizer-group-items {
            padding-inline-start: 0;
          }
          .group-editor-items .item-open {
            gap: 6px;
            padding-inline: 0;
          }
        }
        .rules-layout {
          display: grid;
          gap: 28px;
        }
        .layout-workbench,
        .layout-section {
          display: grid;
          gap: 18px;
        }
        .layout-workbench {
          gap: 28px;
        }
        .layout-section + .layout-section {
          border-block-start: 1px solid var(--divider-color);
          padding-block-start: 22px;
        }
        .layout-heading h2,
        .layout-heading p {
          margin: 0;
        }
        .layout-heading h2 {
          font-size: 1.05rem;
        }
        .layout-heading p {
          color: var(--secondary-text-color);
          font-size: 0.9rem;
          line-height: 1.4;
          margin-top: 4px;
        }
        .layout-detail {
          border-block-start: 1px solid var(--divider-color);
          padding-block-start: 8px;
        }
        .layout-detail summary {
          align-items: center;
          cursor: pointer;
          display: flex;
          min-height: 52px;
        }
        .layout-detail summary span {
          display: grid;
          gap: 3px;
        }
        .layout-detail summary small {
          color: var(--secondary-text-color);
          font-size: 0.82rem;
          font-weight: 400;
        }
        .layout-detail[open] summary {
          margin-block-end: 12px;
        }
        .rule-section {
          border-block-start: 1px solid var(--divider-color);
          display: grid;
          gap: 16px;
          padding-block-start: 22px;
        }
        .rule-heading h2,
        .rule-heading p {
          margin: 0;
        }
        .rule-heading h2 {
          font-size: 1.05rem;
        }
        .rule-heading p {
          color: var(--secondary-text-color);
          font-size: 0.9rem;
          line-height: 1.4;
          margin-top: 4px;
        }
        .groups-menu-header {
          top: 0;
          z-index: 10;
          background-color: var(--mdc-theme-surface);
          /* height: 48px; */
          position: sticky;
          display: block;
        }

        .selected-items-preview {
          display: flex;
          flex-direction: column;
          height: 100%;
          width: 100%;
          overflow-y: auto;
          scrollbar-color: var(--scrollbar-thumb-color) transparent;
          scrollbar-width: thin;
        }
        .selected-items-preview[grid] {
          display: grid;
          grid-template-columns: repeat(auto-fit, 25%);
          /* gap: 8px; */
          align-items: center;
          /* justify-content: center; */
          /* align-content: center; */
          overflow: hidden;
        }
        .selected-items-preview[grid] a {
          width: inherit;
        }

        a {
          text-decoration: none;
          color: var(--sidebar-text-color);
          font-weight: 500;
          font-size: 14px;
          position: relative;
          display: block;
          outline: 0;
          border-radius: 4px;
          /* width: 248px; */
          cursor: pointer;
        }
        a:hover > .icon-item {
          background-color: var(--secondary-background-color);
        }
        .icon-item {
          box-sizing: border-box;
          margin: 4px;
          padding-left: 12px;
          padding-inline-start: 12px;
          padding-inline-end: initial;
          border-radius: 4px;
          display: flex;
          min-height: 40px;
          align-items: center;
          padding: 0 16px;
        }
        .icon-item > ha-icon {
          width: 56px;
          color: var(--sidebar-icon-color);
        }
        .icon-item span.item-text {
          display: block;
          max-width: calc(100% - 56px);
        }
        .icon-item[grid-item] {
          /* text-align: center; */
          display: flex;
          width: 100%;
          margin: 8px auto;
          padding: 0;
          max-height: 80px;
          flex-direction: column;
        }
        .icon-item[grid-item] ha-icon {
          /* width: 40px; */
          height: 40px;
          /* margin-bottom: 4px; */
          flex: 0 1 auto;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .icon-item[grid-item] span.item-text {
          display: block;
          white-space: nowrap;
          flex: 1 1 auto;
          text-overflow: ellipsis;
          overflow: clip;
          max-width: 100%;
        }
        ha-icon-button.action-btn {
          opacity: 0.3;
          color: var(--disabled-text-color);
        }
        ha-icon-button.action-btn:hover {
          opacity: 1;
          color: var(--sidebar-text-color);
        }
        ha-icon-button.action-btn[is-selected] {
          color: var(--ha-color-on-primary-normal, var(--primary-color)) !important;
          opacity: 1 !important;
        }
      `]}};h([c({attribute:!1})],Ao.prototype,"_sidebarConfig",void 0),h([c({type:String,attribute:"workbench-mode",reflect:!0})],Ao.prototype,"workbenchMode",void 0),h([b()],Ao.prototype,"_selectedTab",void 0),h([b()],Ao.prototype,"_selectedBottom",void 0),h([b()],Ao.prototype,"_selectedGroup",void 0),h([b()],Ao.prototype,"_selectedNotification",void 0),h([b()],Ao.prototype,"_reloadPanelItems",void 0),h([b()],Ao.prototype,"_selectedItemId",void 0),h([b()],Ao.prototype,"_search",void 0),h([b()],Ao.prototype,"_showHidden",void 0),h([b()],Ao.prototype,"_creatingItem",void 0),h([b()],Ao.prototype,"_newTitle",void 0),h([b()],Ao.prototype,"_newDestination",void 0),h([b()],Ao.prototype,"_newPlacement",void 0),h([b()],Ao.prototype,"_prevTab",void 0),h([yt("so-panel-all")],Ao.prototype,"_panelAll",void 0),h([b()],Ao.prototype,"_selectedBottomGroup",void 0),Ao=h([_("sidebar-dialog-panels")],Ao);const Po=(e,t)=>{if(e===t)return!0;if(e&&t&&"object"==typeof e&&"object"==typeof t){if(e.constructor!==t.constructor)return!1;let i,s;if(Array.isArray(e)){if(s=e.length,s!==t.length)return!1;for(i=s;0!==i--;)if(e[i]!==t[i])return!1;return!0}if(e instanceof Map&&t instanceof Map){if(e.size!==t.size)return!1;for(i of e.entries())if(!t.has(i[0]))return!1;for(i of e.entries())if(i[1]!==t.get(i[0]))return!1;return!0}if(e instanceof Set&&t instanceof Set){if(e.size!==t.size)return!1;for(i of e.entries())if(!t.has(i[0]))return!1;return!0}if(ArrayBuffer.isView(e)&&ArrayBuffer.isView(t)){if(s=e.length,s!==t.length)return!1;for(i=s;0!==i--;)if(e[i]!==t[i])return!1;return!0}if(e.constructor===RegExp)return e.source===t.source&&e.flags===t.flags;if(e.valueOf!==Object.prototype.valueOf)return e.valueOf()===t.valueOf();if(e.toString!==Object.prototype.toString)return e.toString()===t.toString();const o=Object.keys(e);if(s=o.length,s!==Object.keys(t).length)return!1;for(i=s;0!==i--;)if(!Object.prototype.hasOwnProperty.call(t,o[i]))return!1;for(i=s;0!==i--;){const s=o[i];if(e[s]!==t[s])return!1}return!0}return e!=e&&t!=t};let To=class extends ri{constructor(){super(Se.PREVIEW),this._sidebarConfig={},this.invalidConfig=!1,this._colorConfigMode="",this._baseColorFromTheme={},this._previewPanels={},this._collapsedGroups=new Set,this._ready=!1,this._highlightedItem=null,this._duplicateLabels=new Map,this._templateUnsubscribers=new Set,this._subscriptionGeneration=0,this._toggleColapsed=e=>{const t=this._collapsedGroups.has(e);if(this._sidebarConfig?.accordion_mode&&t){const t=[...Object.keys(this._previewPanels?.custom_groups||{}),...Object.keys(this._previewPanels?.bottom_groups||{})].filter(e=>e!==R.UNCATEGORIZED_ITEMS);this._collapsedGroups=new Set(t.filter(t=>t!==e))}else t?this._collapsedGroups.delete(e):this._collapsedGroups.add(e);this.requestUpdate()},this._toggleGroup=(e,t)=>{const i=[...Object.keys(this._sidebarConfig.custom_groups||{}),...Object.keys(this._sidebarConfig.bottom_groups||{})].filter(e=>e!==R.UNCATEGORIZED_ITEMS);return this._collapsedGroups=new Set(i.filter(t=>t!==e)),this.requestUpdate(),this.updateComplete.then(()=>{const i=this.shadowRoot;if(!i)return;const s=Array.from(i.querySelectorAll("div.group-items")),o=s.find(t=>t.getAttribute("group")===e),n=o?.hasAttribute("selected");if(s.forEach(e=>e.removeAttribute("selected")),i.querySelectorAll("[dimmed]").forEach(e=>e.removeAttribute("dimmed")),o)if(o.scrollIntoView({behavior:"smooth",block:"nearest",inline:"nearest"}),t){const i="show"===t||!n;o.toggleAttribute("selected",i),Array.from(o.parentElement?.children||[]).forEach(t=>{const s=t.getAttribute("group")===e;t.toggleAttribute("dimmed",i&&!s)})}else o.classList.add("hight-light"),o.addEventListener("animationend",()=>o.classList.remove("hight-light"),{once:!0})})},window.SoDialogPreview=this}disconnectedCallback(){super.disconnectedCallback(),this._disposeTemplateSubscriptions(),window.SoDialogPreview===this&&(window.SoDialogPreview=void 0)}willUpdate(e){if(!e.has("_sidebarConfig")||!this._sidebarConfig)return;this._duplicateLabels=N(this.hass,this._sidebarConfig);const t=e.get("_sidebarConfig");t?this._updatePanelConfig(t,this._sidebarConfig):this._previewPanels=this._computePreviewPanels()}firstUpdated(){if(this._sidebarConfig){this._collapsedGroups=new Set(this._sidebarConfig.default_collapsed||[]);const e=S(this._sidebarConfig.color_config,this.hass);this._colorConfigMode=e?"dark":"light",setTimeout(()=>{this._setTheme(this._colorConfigMode)},0)}this._addNotification()}shouldUpdate(e){return e.has("invalidConfig")&&!0===this.invalidConfig&&(this.invalidConfig=!0),e.has("_sidebarConfig")&&this._sidebarConfig,!0}updated(e){if(super.updated(e),e.has("_previewPanels")&&this._previewPanels&&(this._ready=!0),e.has("_sidebarConfig")&&this._sidebarConfig){const t=e.get("_sidebarConfig"),i=this._sidebarConfig;t&&i&&(this._updateThemeChange(t,i),this._updateNotificationChange(t,i))}if(e.has("_colorConfigMode")&&this._colorConfigMode){const t=e.get("_colorConfigMode"),i=this._colorConfigMode;t&&i&&t!==i&&this._setTheme(i)}e.has("_ready")&&this._ready&&this._handleNotifyChange()}_updatePanelConfig(e,t){const i=["custom_groups","bottom_groups","bottom_items","bottom_grid_items","hidden_items","new_items"].reduce((i,s)=>(i[s]=!Po(e[s],t[s]),i),{}),s=!Po(Object.keys(e.custom_groups||{}),Object.keys(t.custom_groups||{})),o=!Po(Object.keys(e.bottom_groups||{}),Object.keys(t.bottom_groups||{})),n=e.move_settings_from_fixed!==t.move_settings_from_fixed;(Object.values(i).some(e=>e)||s||o||n)&&this._updateListbox(t)}_updateThemeChange(e,t){const i=e.color_config?.custom_theme?.theme,s=t.color_config?.custom_theme?.theme;if(!Po(i,s))return void 0===s?(this.style="",void setTimeout(()=>this._setTheme("default"),200)):void this._setTheme(this._colorConfigMode)}_updateNotificationChange(e,t){const i=!Po(e.notification,t.notification),s=JSON.parse(JSON.stringify(e.new_items?.every(e=>e.notification)!==t.new_items?.every(e=>e.notification)));(i||s)&&this._handleNotifyChange()}_addNotification(){if(!this._ready)return;const e=this._panelsList.querySelectorAll("a"),{new_items:t,notification:i}=this._sidebarConfig||{},s={...i||{},...Array.from(t||[]).filter(e=>void 0!==e.notification).reduce((e,t)=>(e[t.title]=t.notification,e),{})};s&&Object.keys(s).length>0&&Object.entries(s).forEach(([t,i])=>{const s=Array.from(e).find(e=>e.getAttribute("data-panel")===t);s&&this._subscribeNotification(s,i)})}_subscribeNotification(e,t){let i=e.querySelector("span.notification-badge"),s=e.querySelector("ha-icon.notification-badge");i||(i=document.createElement("span"),i.classList.add("notification-badge"),e.querySelector("div.icon-item")?.appendChild(i)),s||(s=document.createElement("ha-icon"),s.classList.add("notification-badge"),e.querySelector("div.icon-item")?.appendChild(s));this._subscribeTemplate(t,e=>{const t=Boolean(e)&&"string"==typeof e&&G(e);i.hidden=!e||t,s.hidden=!t,t?s.setAttribute("icon",e):e&&(i.textContent=String(e))})}_subscribeTemplate(e,t){if(!this.hass||!z(e))return;const i=this._subscriptionGeneration;H(this.hass.connection,e=>{t(e.result)},{template:e??"",variables:{config:e,user:this.hass.user.name},strict:!0}).then(e=>{i===this._subscriptionGeneration&&this.isConnected?this._templateUnsubscribers.add(e):e()}).catch(e=>console.warn("Preview template subscription failed.",e))}_handleNotifyChange(){this._disposeTemplateSubscriptions();const e=this._panelsList?.querySelectorAll(".notification-badge");e&&(e.forEach(e=>e.remove()),setTimeout(()=>{this._addNotification()},0))}_disposeTemplateSubscriptions(){this._subscriptionGeneration+=1;for(const e of this._templateUnsubscribers)try{e()}catch(e){console.warn("Could not dispose a preview template subscription.",e)}this._templateUnsubscribers.clear()}_updateListbox(e){e||(e=this._sidebarConfig),this._ready=!1,this._previewPanels=this._computePreviewPanels()}_computePreviewPanels(){const e=this._sidebarConfig||{},t=E(this.hass),i=new Set([t]);e.move_settings_from_fixed||i.add("config");const s=new Set(e.hidden_items||[]),o=new Map((e.new_items||[]).map(e=>[e.title,e])),n=e=>e.filter(e=>!(i.has(e)||!(e=>!s.has(e)&&!1!==o.get(e)?.show_in_sidebar)(e))&&(i.add(e),!0)).map(e=>this._getPreviewPanelInfo(e)),r=(e={})=>Object.fromEntries(Object.entries(e).map(([e,t])=>[e,n(t)])),a={custom_groups:r(e.custom_groups),bottom_groups:r(e.bottom_groups),bottom_items:n(e.bottom_items||[]),bottom_grid_items:n(e.bottom_grid_items||[])},l=[...(this._dialog._initCombiPanels||[]).filter(e=>e in this.hass.panels),...o.keys(),...e.move_settings_from_fixed&&this.hass.panels.config?["config"]:[]];return a.ungrouped_items=n(l),a}_getPreviewPanelInfo(e){const t=this._sidebarConfig.new_items?.find(t=>t.title===e);return{...t?{...t,component_name:"new-item"}:this._getPanelInfo(e),previewId:e}}_setTheme(e){let t=this.hass.themes.theme;const i=this._sidebarConfig?.color_config?.custom_theme?.theme||void 0;i&&(t=i),P(this,this.hass,t,e),setTimeout(()=>{this._getDefaultColors()},200)}_getDefaultColors(){const e=O(this);this._baseColorFromTheme=e}render(){const e=E(this.hass);return o` <div class="divider-preview" style=${this._computePreviewStyle()}>
      ${this._renderHeader()}
      <div class="panels-list">
        <div class="wrapper">
          <div class="groups-container before-spacer">
            ${(()=>{const t=this._getPreviewPanelInfo(e);return this._renderPanel(t)})()} ${this._renderCustomGroups()} ${this._renderUngroupedPanels()}
          </div>
        </div>
        <div class="spacer"></div>
        <div class="after-spacer">
          ${M(this._previewPanels?.bottom_groups)?a:o`
                <div class="divider"></div>
                <div class="bottom-groups-panel">${this._renderBottomGroups()}</div>
              `}
          ${M(this._previewPanels?.bottom_items)?a:o`
                <div class="divider"></div>
                <div class="bottom-panel">${this._renderBottomPanels()}</div>
              `}
          ${M(this._previewPanels?.bottom_grid_items)?a:o`
                <div class="divider"></div>
                <div class="bottom-grid-panel">${this._renderBottomGridPanels()}</div>
              `}
          ${this._sidebarConfig.move_settings_from_fixed||this._sidebarConfig.hidden_items?.includes("config")?a:o`<div class="divider"></div>
                ${this._renderPanel(this._getPreviewPanelInfo("config"))}`}
        </div>
      </div>
    </div>`}_renderCustomGroups(){const e=this._previewPanels?.custom_groups;return e?Object.entries(e).map(([e,t])=>{const i=e===R.UNCATEGORIZED_ITEMS,s=this._collapsedGroups.has(e);return o`${i?a:o`<div
              class="divider-container"
              group=${e}
              role="button"
              tabindex="0"
              aria-label=${`Toggle ${e}`}
              aria-expanded=${!s}
              @keydown=${t=>this._activateOnKey(t,()=>this._toggleColapsed(e))}
              @click=${()=>this._toggleColapsed(e)}
            >
              <div class="added-content" group=${e} ?collapsed=${s}>
                <ha-icon icon="mdi:chevron-down"></ha-icon>
                <span>${e.trim()}</span>
              </div>
            </div>`}
        <div
          class="group-items"
          ?inert=${!i&&s}
          ?collapsed=${!i&&s}
          group=${e}
        >
          ${t.map(e=>this._renderPanel(e))}
        </div>`}):[]}_renderBottomGroups(){const e=this._previewPanels?.bottom_groups;return e?Object.entries(e).map(([e,t])=>{const i=this._collapsedGroups.has(e);return o`<div
          class="divider-container"
          group=${e}
          role="button"
          tabindex="0"
          aria-label=${`Toggle ${e}`}
          aria-expanded=${!i}
          @keydown=${t=>this._activateOnKey(t,()=>this._toggleColapsed(e))}
          @click=${()=>this._toggleColapsed(e)}
        >
          <div class="added-content" group=${e} ?collapsed=${i}>
            <ha-icon icon="mdi:chevron-down"></ha-icon>
            <span>${e.trim()}</span>
          </div>
        </div>
        <div class="group-items" ?inert=${i} ?collapsed=${i} group=${e}>
          ${t.map(e=>this._renderPanel(e))}
        </div>`}):[]}_renderBottomPanels(){const e=this._previewPanels?.bottom_items;return e?e.map(e=>this._renderPanel(e)):[]}_renderUngroupedPanels(){return(this._previewPanels.ungrouped_items||[]).map(e=>this._renderPanel(e))}_renderBottomGridPanels(){const e=this._previewPanels?.bottom_grid_items;return e?e.map(e=>this._renderPanel(e,!0)):[]}_renderPanel(e,t=!1){const i=()=>{this._dispatchEvent("item-clicked",e.previewId??("new-item"===e.component_name?e.title:e.url_path??e.title))},{icon:s,title:n,url_path:r}=e,a=e.previewId??("new-item"===e.component_name?n:r??n),l=this._duplicateLabels.get(a)||n;return o`<a
      title=${`Edit ${l}`}
      data-panel=${a}
      ?highlight=${this._highlightedItem===a}
      role="button"
      tabindex="0"
      aria-label=${`Edit ${l}`}
      @click=${i}
      @keydown=${e=>this._activateOnKey(e,i)}
    >
      <div class="icon-item" ?grid-item=${t}>
        <ha-icon .icon=${s}> </ha-icon><span class="item-text" ?data-duplicate=${l!==n}>${l}</span>
      </div>
    </a>`}_renderHeader(){const{header_title:e,hide_header_toggle:t,custom_groups:i,bottom_groups:s}=this._sidebarConfig||{},n=[...Object.keys(i||{}),...Object.keys(s||{})].filter(e=>e!==R.UNCATEGORIZED_ITEMS),r=n.every(e=>this._collapsedGroups.has(e));return o`<div class="menu-title">
      ${e||"Home Assistant"}
      ${t||0===n.length?a:o`<button
            type="button"
            class="collapse-toggle"
            aria-label=${r?"Expand all groups":"Collapse all groups"}
            @click=${()=>this._handleCollapsedToggle()}
          >
            <ha-icon .icon=${r?"mdi:plus":"mdi:minus"}></ha-icon>
          </button>`}
    </div>`}_activateOnKey(e,t){"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),t())}_handleCollapsedToggle(){const e=[...Object.keys(this._sidebarConfig.custom_groups||{}),...Object.keys(this._sidebarConfig.bottom_groups||{})].filter(e=>e!==R.UNCATEGORIZED_ITEMS),t=e.every(e=>this._collapsedGroups.has(e));this._collapsedGroups=t?new Set:new Set(e),this.requestUpdate()}async revealItem(e){this._highlightedItem=e;const t=this._sidebarConfig,i=[...Object.entries(t.custom_groups||{}),...Object.entries(t.bottom_groups||{})].find(([,t])=>t.includes(e))?.[0];i&&this._collapsedGroups.delete(i),this.requestUpdate(),await this.updateComplete;const s=this.shadowRoot;if(!s)return;s.querySelectorAll("[dimmed]").forEach(e=>e.removeAttribute("dimmed"));const o=Array.from(s.querySelectorAll("[data-panel]"));o.forEach(t=>t.toggleAttribute("highlight",t.getAttribute("data-panel")===e)),o.find(t=>t.getAttribute("data-panel")===e)?.scrollIntoView({behavior:"smooth",block:"nearest",inline:"nearest"})}_toggleBottomPanel(e,t=!0){this._collapsedGroups=new Set(Object.keys(this._previewPanels?.custom_groups||{})),this.requestUpdate(),this.updateComplete.then(()=>{const i={[Pe.BOTTOM_ITEMS]:"div.bottom-panel",[Pe.BOTTOM_GRID_ITEMS]:"div.bottom-grid-panel",[Pe.BOTTOM_GROUPS]:"div.bottom-groups-panel"},s=this.shadowRoot?.querySelector(i[e]);s&&(this._groupsContainer.scrollTo(0,this._groupsContainer.scrollHeight-s.scrollHeight),s.scrollIntoView({behavior:"smooth",block:"nearest"}),s.toggleAttribute("selected",e&&!t),e&&t&&(s.classList.add("hight-light"),s.addEventListener("animationend",()=>{s.classList.remove("hight-light")})))})}_hightlightItem(e){this._highlightedItem=e,Array.from(this._itemAnchorList||[]).forEach(t=>{t.toggleAttribute("highlight",null!==e&&t.getAttribute("data-panel")===e)})}_dispatchEvent(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}_computePreviewStyle(){const e=this._sidebarConfig?.text_transformation||"capitalize",t=this._colorConfigMode,i=this._sidebarConfig?.color_config||{},s=i?.border_radius||0,o=i?.[t]||{},n=V(o?.custom_styles||{}),r=e=>o?.[e]?`${o[e]} !important`:this._baseColorFromTheme[e],a=!0===this._sidebarConfig?.force_transparent_background,l={"--divider-color":r("divider_color"),"--divider-bg-color":r("background_color"),"--divider-border-top-color":r("border_top_color"),"--scrollbar-thumb-color":r("scrollbar_thumb_color"),"--sidebar-background-color":a?"transparent":r("custom_sidebar_background_color"),"--divider-border-radius":`${s}px`,"--sidebar-text-color":r("divider_text_color"),"--sidebar-icon-color":r("sidebar_icon_color"),"--sidebar-text-transform":e,...n};return oi(l)}_setCustomTheme(e,t){this.style="",P(this,this.hass,e,t),setTimeout(()=>{this._getDefaultColors()},200)}static get styles(){return[l`
        :host([invalid-config]) {
          filter: blur(5px) grayscale(1);
          pointer-events: none;
        }

        :host *[hidden] {
          display: none !important;
        }
        :host *[dimmed] {
          opacity: 0.1;
          pointer-events: none;
        }

        :host {
          --preview-header-height: 56px;
          --selected-container-color: rgb(from var(--primary-color) r g b / 0.4);
          /* background-color: var(--clear-background-color, rgba(0, 0, 0, 0.2)); */
          min-height: 100%;
          display: flex;
          width: 100%;
          height: 100%;
          justify-content: center;
          box-sizing: border-box;
          /* max-height: calc(var(--mdc-dialog-min-height, 700px) - 40px); */
        }

        :host ha-spinner {
          display: flex;
          place-self: center;
        }
        .menu-title {
          display: flex;
          height: var(--preview-header-height);
          width: 100%;
          color: var(--sidebar-text-color);
          border-bottom: 1px solid var(--divider-color);
          font-size: 20px;
          align-items: center;
          padding-inline-start: 0.5em;
          justify-content: space-between;
          box-sizing: border-box;
        }

        .collapse-toggle {
          border: 0;
          background: transparent;
          color: inherit;
          cursor: pointer;
          min-width: 44px;
          min-height: 44px;
        }
        .collapse-toggle:focus-visible,
        .divider-container:focus-visible,
        a:focus-visible {
          outline: 2px solid var(--primary-color);
          outline-offset: -2px;
        }

        .panels-list {
          display: flex;
          flex-direction: column;
          height: calc(
            var(--config-section-height, var(--mdc-dialog-min-height, 700px)) - var(--preview-header-height)
          );
          max-height: calc(100% - var(--preview-header-height));
        }
        .wrapper {
          position: relative;
          display: flex;
          flex-direction: column;
          min-height: 0;
          flex: 1;
        }
        .groups-container {
          display: flex;
          flex-direction: column;
          height: 100%;
          width: 100%;
          overflow-y: auto;
          overflow-x: hidden;
          scrollbar-color: var(--scrollbar-thumb-color) transparent;
          scrollbar-width: thin;
        }
        .groups-container.before-spacer {
          padding-bottom: 0;
        }
        .after-spacer {
          padding-top: 0;
          flex-shrink: 0;
          min-height: 0;
          /* Cap the bottom area so the top section stays visible; scroll internally when it overflows */
          max-height: 60%;
          overflow-y: auto;
          overflow-x: hidden;
          scrollbar-color: var(--scrollbar-thumb-color) transparent;
          scrollbar-width: thin;
        }

        .divider-preview {
          display: block;
          position: relative;
          align-items: center;
          max-width: 260px;
          height: auto;
          width: 100%;
          background-color: var(--sidebar-background-color);
          overflow: hidden;
          margin: 0.5rem auto;
          /* border: 1px solid var(--theme-border-color); */
        }
        .divider-preview::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          border: 1px solid var(--theme-border-color);
          pointer-events: none;
          background-color: var(--drawer-background-color);
          z-index: -1;
        }

        @media all and (max-width: 800px), all and (max-height: 500px) {
          .divider-preview {
            margin: 10px auto 0;
            max-height: 580px;
          }
        }

        .divider-container {
          padding: 0;
          margin-top: 1px;
          box-sizing: border-box;
        }

        .added-content {
          display: flex;
          justify-content: flex-start;
          align-items: center;
          color: var(--sidebar-text-color);
          background-color: var(--divider-bg-color);
          letter-spacing: 1px;
          font-size: 1.1rem;
          cursor: pointer;
          transition: all 0.3s ease;
          border-top: 1px solid var(--divider-border-top-color);
          border-radius: var(--divider-border-radius, none);
          box-sizing: border-box;
          padding-left: 12px;
          padding-inline-end: initial;
          min-height: 40px;
          text-transform: var(--sidebar-text-transform, capitalize);
          &:hover {
            color: var(--primary-color);
            background-color: rgb(from var(--primary-color) r g b / 0.1);
          }
        }

        .added-content > span,
        .added-content > ha-icon {
          pointer-events: none;
          transition: all 150ms ease;
        }

        .divider-container:hover .added-content > span {
          transform: translateX(30px);
          transition: all 150ms ease;
        }

        .added-content > span {
          transform: translateX(30px);
        }
        .added-content[collapsed] > span,
        .added-content.collapsed > span {
          transform: translateX(10px);
        }
        .added-content[collapsed] > ha-icon,
        .added-content.collapsed > ha-icon {
          transform: rotate(-90deg);
        }

        .group-items {
          max-height: 1000px;
          display: block;
          /* transition: all 0.3s ease; */
        }
        .bottom-panel,
        .bottom-groups-panel {
          display: block;
        }
        .bottom-panel[selected],
        .bottom-groups-panel[selected],
        .group-items[selected] {
          border: 1px solid var(--selected-container-color);
        }
        .group-items[collapsed],
        .group-items.collapsed {
          max-height: 0px;
          overflow: hidden;
        }

        .divider {
          /* padding: 10px 0; */
          display: block;
        }

        .divider::before {
          content: '';
          display: block;
          height: 1px;
          background-color: var(--divider-color);
        }
        .spacer {
          margin-top: auto;
          pointer-events: none;
          /* flex: 1; */
        }
        a {
          text-decoration: none;
          color: var(--sidebar-text-color);
          font-weight: 500;
          font-size: 14px;
          position: relative;
          display: block;
          outline: 0;
          border-radius: 4px;
          /* width: 248px; */
          cursor: pointer;
        }
        a:hover > .icon-item {
          background-color: var(--secondary-background-color);
        }
        a[highlight] {
          background-color: rgb(from var(--primary-color) r g b / 0.1);
          border: 1px solid var(--selected-container-color);
        }

        .icon-item {
          box-sizing: border-box;
          margin: 4px;
          padding-inline-start: 12px;
          border-radius: 4px;
          display: flex;
          min-height: 40px;
          align-items: center;
          flex: 1 1 0%;
          overflow: var(--md-item-overflow, hidden);
          /* align-items: var(--md-item-align-items,center); */
          gap: var(--ha-md-list-item-gap, 16px);
          padding-inline-end: 12px;
        }
        .icon-item > ha-icon {
          width: 24px;
          color: var(--sidebar-icon-color);
        }
        .icon-item span.item-text {
          /* display: block;
          max-width: 100%; */
          text-transform: capitalize;
          max-width: 100%;
          opacity: 1;
          transition-delay: 0s, 80ms;
          display: flex;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          height: 100%;
          align-items: center;
          width: 100%;
        }

        .icon-item span.item-text[data-duplicate] {
          text-transform: none;
          white-space: normal;
          overflow-wrap: anywhere;
        }
        .hight-light {
          animation: highLight 1s ease-in-out infinite;
          animation-iteration-count: 3;
          animation-fill-mode: forwards;
        }

        @keyframes highLight {
          0% {
            box-shadow: 0 0 10px 0 var(--selected-container-color);
          }

          50% {
            box-shadow: 0 0 20px 0 var(--selected-container-color);
          }

          100% {
            box-shadow: 0 0 10px 0 var(--selected-container-color);
          }
        }
        .collapse-toggle {
          color: var(--primary-color);
          transition: transform 0.3s ease;
          cursor: pointer;
          opacity: 0.5;
          margin-right: 4px;
        }
        .collapse-toggle.active {
          color: var(--sidebar-icon-color);
          transform: rotate(90deg);
          transition: transform 0.3s ease;
        }
        .collapse-toggle:hover {
          color: var(--primary-color);
          opacity: 1;
        }

        .bottom-grid-panel {
          display: grid;
          grid-template-columns: repeat(auto-fit, calc(25% - 0px));
          padding: 0;
          max-height: fit-content;
        }
        .bottom-grid-panel a {
          width: calc(249px / 4 - 0px);
          display: flex;
        }
        .icon-item[grid-item] {
          padding: 0;
          padding-inline-start: 0;
          /* margin: auto auto; */
          width: 100%;
          display: flex;
          height: 48px;
        }
        .icon-item[grid-item] > ha-icon {
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .icon-item[grid-item] > span.item-text {
          display: none !important;
        }

        .icon-item[grid-item] > .notification-badge {
          left: 32px;
          top: 8px;
          width: fit-content;
          min-width: 8px;
          max-width: 28px;
        }

        .notification-badge[hidden] {
          display: none !important;
        }
        .notification-badge {
          position: absolute;
          left: calc(var(--app-drawer-width, 248px) - 26px);
          inset-inline-start: calc(var(--app-drawer-width, 248px) - 26px);
          inset-inline-end: initial;
          min-width: 20px;
          box-sizing: border-box;
          border-radius: 20px;
          font-weight: 400;
          background-color: var(--accent-color);
          line-height: 20px;
          text-align: center;
          padding: 0px 4px;
          color: var(--text-accent-color, var(--text-primary-color));
        }
        ha-icon.notification-badge {
          padding: 0 !important;
          color: var(--accent-color);
          background-color: transparent;
          width: auto;
        }
      `]}};h([c({attribute:!1})],To.prototype,"_sidebarConfig",void 0),h([c({type:Boolean,reflect:!0,attribute:"invalid-config"})],To.prototype,"invalidConfig",void 0),h([b()],To.prototype,"_colorConfigMode",void 0),h([b()],To.prototype,"_baseColorFromTheme",void 0),h([b()],To.prototype,"_previewPanels",void 0),h([b()],To.prototype,"_collapsedGroups",void 0),h([b()],To.prototype,"_ready",void 0),h([b()],To.prototype,"_highlightedItem",void 0),h([yt(".divider-preview")],To.prototype,"_previewContainer",void 0),h([yt(".panels-list")],To.prototype,"_panelsList",void 0),h([yt(".groups-container")],To.prototype,"_groupsContainer",void 0),h([kt("a")],To.prototype,"_itemAnchorList",void 0),To=h([_("sidebar-dialog-preview")],To);const Mo={title:"Title",url_path:"URL Path",component_name:"Component Name",group:"Group",show_in_sidebar:"Hidden",notification:"Notification"};let $o=class extends d{constructor(){super(...arguments),this.items=[],this.columns=[],this.hideHeader=!1,this.narrow=!1}createRenderRoot(){return this}render(){const e=o`
      <div class="item-row top">
        <div class="cell icon"></div>
        <div class="cell grows">${Mo.title}</div>
        ${this.columns.length>0&&!this.narrow?this.columns.map(e=>o`<div class="cell" ?square=${["show_in_sidebar","notification"].includes(e)}>
                  ${Mo[e]||e}
                </div>`):a}
        <div class="cell icon"></div>
      </div>
    `;return o` <div class="data-table">
      ${this.hideHeader?a:e}
      ${this.items.map(e=>{const t=!1===e.show_in_sidebar?o`<ha-icon icon="mdi:eye-off"></ha-icon>`:a,i=e.notification?o`<ha-icon icon="mdi:check"></ha-icon>`:a;return o`
          <div class="item-row">
            <div class="cell icon">
              <ha-icon icon=${e.icon??"mdi:help-circle-outline"}></ha-icon>
            </div>
            <div class="cell grows">${e.title}</div>
            ${this.columns.length>0&&!this.narrow?this.columns.map(s=>o`<div class="cell" ?square=${["show_in_sidebar","notification"].includes(s)}>
                      ${"show_in_sidebar"===s?t:"notification"===s?i:e[s]??"-"}
                    </div>`):a}
            <div class="cell icon">${this.itemActionRenderer?this.itemActionRenderer(e):a}</div>
          </div>
        `})}
    </div>`}};h([c({type:Array})],$o.prototype,"items",void 0),h([c({attribute:!1})],$o.prototype,"columns",void 0),h([c({attribute:!1})],$o.prototype,"itemActionRenderer",void 0),h([c({type:Boolean,attribute:"hide-header"})],$o.prototype,"hideHeader",void 0),h([c({type:Boolean,reflect:!0})],$o.prototype,"narrow",void 0),$o=h([_("so-data-item-table")],$o);const Io=l`
  :host {
    --ha-card-border-radius: var(--ha-border-radius-md);
    --expansion-panel-content-padding: 0;
  }
  :host .top {
    background-color: var(--secondary-background-color) !important;
    color: var(--secondary-text-color);
  }
  :host(.uncategorized) .top {
    background-color: transparent !important;
    border: 0.5px solid var(--divider-color);
  }
`.toString();let Ro=class extends ri{constructor(){super(Ae.ALL_ITEMS),this.singleScroll=!1,this._showByGroup=!1,this._search="",this._renderGroupActionDropdown=(e,t)=>{let i=["edit-items","preview-item"];e===Ae.CUSTOM_GROUPS&&t!==R.UNCATEGORIZED_ITEMS?i.push("divider","delete"):t===R.UNCATEGORIZED_ITEMS&&i.push("divider","uncategorized-as-group");const s=W(i);return o`
      <ha-dropdown
        slot="icons"
        @click=${U}
        @wa-select=${this._handleActionGroupClick}
        .section=${e}
        .groupName=${t}
      >
        <ha-button size="s" variant="neutral" appearance="filled" with-caret slot="trigger">more</ha-button>
        ${s.map(i=>j({item:i,option:{groupName:t,section:e,checked:this._dialog._uncategorizedIsActive}}))}
      </ha-dropdown>
    `},this._computeExpansionOptions=e=>({...e,noStyle:!0,outlined:!1,class:`group-data-wrapper ${e.class??""}`}),this._toggleUncategorizedItemsActive=()=>{g(this,"group-action",{action:"uncategorized-as-group",key:R.UNCATEGORIZED_ITEMS})},window.SoPanelAll=this}connectedCallback(){super.connectedCallback(),this._showByGroup="true"===F(Re.SHOW_BY_GROUP)}updated(e){super.updated(e),(e.has("_showByGroup")||e.has("_sidebarConfig"))&&this._expansionPanels.forEach(e=>{this._styleManager.addStyle(Io,e.shadowRoot)})}render(){return o`
      <div class="all-panels-wrapper">
        <ha-textfield
          class="panel-search"
          .label=${"Search panels and items"}
          .value=${this._search}
          clear-button-visible
          @input=${e=>this._search=e.target.value}
        ></ha-textfield>
        <div class="group-title">
          <div></div>
          <ha-dropdown @wa-select=${this._handleGroupByPanelType}>
            <ha-button with-caret size="s" slot="trigger" appearance="outline"
              >Display by: ${this._showByGroup?"Groups":"Type"}</ha-button
            >
            <ha-dropdown-item .value=${"groups"} ?selected=${this._showByGroup}>Groups</ha-dropdown-item>
            <ha-dropdown-item .value=${"type"} ?selected=${!this._showByGroup}>Type</ha-dropdown-item>
            <wa-divider></wa-divider>
            <ha-dropdown-item @click=${()=>this._toggleExpansionPanels()}>Expand/Collapse All</ha-dropdown-item>
          </ha-dropdown>
        </div>
        ${this._showByGroup?this._renderByGroupType():this._renderPanelsByType()}
      </div>
    `}_renderPanelsByType(){const e=this._dialog._newItems,t=e=>{const t=this._search.trim().toLocaleLowerCase();if(!t)return!0;const i=this._getPanelInfo(e);return[e,i.title,i.url_path].some(e=>String(e||"").toLocaleLowerCase().includes(t))},i=this._dialog._initCombiPanels.filter(i=>!e.includes(i)&&t(i)),s=e.filter(t),n={data:{items:i,columns:["url_path","group"]},expansionOptions:this._computeExpansionOptions({id:"system-panels",header:"System Panels"})};return o`
      ${this._renderTableGrouped(n)}
      ${0===i.length&&0===s.length?o`<div class="panel-empty-state">No panels match “${this._search}”. Clear the search to see every item.</div>`:a}
      ${s.length>0?this._renderTableGrouped({data:{items:s,columns:["group"]},expansionOptions:this._computeExpansionOptions({id:"new-items",header:"User Created",iconSlot:o`<ha-button
                size="s"
                variant="brand"
                appearance="filled"
                slot="icons"
                @click=${()=>g(this,"navigate-section",{section:Se.NEW_ITEMS})}
                >Edit items</ha-button
              >`})}):a}
    `}_computeGroupData(e,t,i,s,o,n){if(!i||"object"==typeof i&&M(i)||Array.isArray(i)&&!i.length)return null;!n&&Ee.includes(e)&&(n=this._renderGroupActionDropdown(e,t));return{data:{items:Array.isArray(i)?i:Object.values(i).flat(),columns:o,itemActionRenderer:s},expansionOptions:this._computeExpansionOptions({id:e,header:t,iconSlot:n,class:t===R.UNCATEGORIZED_ITEMS?"uncategorized":void 0})}}_renderByGroupType(){const{custom_groups:e={},bottom_items:t=[],bottom_grid_items:i=[]}=k(this._sidebarConfig,[R.CUSTOM_GROUPS,R.BOTTOM_ITEMS,R.BOTTOM_GRID_ITEMS]),s=this._dialog._uncategorizedIsActive?[]:this._dialog.uncategorizedItems,n=Object.entries(e).map(([e,t])=>this._computeGroupData(Ae.CUSTOM_GROUPS,e,t)).filter(Boolean),r=[t.length?this._computeGroupData(Ae.BOTTOM_PANELS,R.BOTTOM_ITEMS,t):null,i.length?this._computeGroupData(Ae.BOTTOM_PANELS,R.BOTTOM_GRID_ITEMS,i):null].filter(Boolean),l=s.length?this._computeGroupData(R.UNCATEGORIZED_ITEMS,R.UNCATEGORIZED_ITEMS,s):null;return o`
      ${this._renderGroupSection(Ae.CUSTOM_GROUPS,n,!0)}
      ${l?this._renderSectionContent(R.UNCATEGORIZED_ITEMS,this._renderTableGrouped(l),{label:"Set items to grouped",onClick:this._toggleUncategorizedItemsActive,hightLight:!0}):a}
      ${this._renderGroupSection(Ae.BOTTOM_PANELS,r,!1,!1)}
    `}_renderGroupSection(e,t,i=!0,s=!0){return t.length?this._renderSectionContent(e,o`${t.map(e=>this._renderTableGrouped(e,i))}`,void 0,s):a}_renderSectionContent(e,t,i,s=!0){return!i&&Ee.includes(e)&&(i={label:"Expand/Collapse All",onClick:()=>this._toggleExpansionPanels(e)}),o`
      <div class="group-title">
        <div>${Ie[e]??e}</div>
        ${i?o`<ha-button
              size="s"
              variant=${i.hightLight?"brand":"neutral"}
              appearance="plain"
              @click=${i.onClick}
              >${i.label}</ha-button
            >`:a}
      </div>
      <ha-sortable handle-selector=".sortable-table" .disabled=${q||!s}>
        <section class="group-wrapper">${t}</section>
      </ha-sortable>
    `}_renderTableGrouped(e,t=!1){const i=e.data.columns??["url_path","component_name"],s=o` <so-data-item-table
      .items=${this._computePanelInfoList(e.data.items)}
      .columns=${i}
      .narrow=${this.narrow}
      .itemActionRenderer=${e.data.itemActionRenderer}
    ></so-data-item-table>`,n=e.expansionOptions?$({options:e.expansionOptions,content:s}):s,r=o`
      <div class="sortable-table">
        <ha-icon-button class="drag-handle" .path=${Rt} title="Drag to reorder"></ha-icon-button>
        ${n}
      </div>
    `;return e.expansionOptions?t?r:n:s}_handleActionGroupClick(e){if(e.stopPropagation(),!e.detail||void 0===e.detail.item?.value)return;const{section:t,groupName:i}=e.target,s=e.detail.item.value;g(this,"group-action",{action:s,key:i,type:t})}_toggleExpansionPanels(e){if(!this._expansionPanels.length)return;let t=Array.from(this._expansionPanels);e&&(t=Array.from(this._expansionPanels).filter(t=>t.id===e));const i=t.some(e=>e.hasAttribute(De.EXPANDED));t.forEach(e=>{i?e.removeAttribute(De.EXPANDED):e.setAttribute(De.EXPANDED,"")})}_handleGroupByPanelType(e){if(e.stopPropagation(),!e.detail||void 0===e.detail.item?.value)return;const t=e.detail.item.value;this._showByGroup="groups"===t,Q(Re.SHOW_BY_GROUP,this._showByGroup)}static get styles(){return[super.styles,l`
        *::-webkit-scrollbar {
          width: 0.2em;
          height: 0.2em;
        }
        *::-webkit-scrollbar-thumb {
          background: rgba(0, 0, 0, 0.2);
          border-radius: 8px;
        }
        * {
          scrollbar-width: thin;
          scrollbar-color: rgba(0, 0, 0, 0.2) transparent;
        }

        .all-panels-wrapper {
          display: block;
          position: relative;
          max-height: calc(var(--so-content-fullscreen-max-height) - 48px);
          overflow: auto;
        }
        :host([single-scroll]) .all-panels-wrapper,
        :host([single-scroll]) .group-wrapper {
          max-height: none;
          overflow: visible;
        }
        :host([single-scroll]) .group-title {
          position: static;
        }
        .panel-search {
          box-sizing: border-box;
          margin-block-end: var(--side-dialog-gutter);
          width: 100%;
        }
        .panel-empty-state {
          color: var(--secondary-text-color);
          padding: 24px 12px;
          text-align: center;
        }
        .group-title {
          scroll-snap-align: start;
          position: sticky;
          top: 0;
          z-index: 1;
          background-color: var(--mdc-theme-surface);
          display: flex;
          align-items: center;
          height: 40px;
          flex-direction: row;
          padding-bottom: var(--side-dialog-gutter);
        }
        .group-title div {
          font-size: var(--ha-font-size-l);
          margin-inline-start: var(--ha-space-2);
          line-height: var(--ha-line-height-normal);
          color: var(--secondary-text-color);
          flex-grow: 1;
          text-overflow: ellipsis;
          overflow: hidden;
          white-space: nowrap;
          min-width: 0;
        }
        .group-wrapper {
          overflow: auto;
          max-height: calc(var(--so-content-fullscreen-max-height) - 48px);
          scroll-snap-type: y mandatory;
        }
        .group-data-wrapper {
          scroll-snap-align: start;
          margin-bottom: var(--side-dialog-gutter);
        }
        .group-data-wrapper .uncategorized {
          background-color: var(--disabled-background-color);
        }
        .group-data-wrapper so-item-row:not(:first-child) > .item-row {
          border-top: 0.5px solid var(--divider-color);
        }
        .sortable-table {
          display: flex;
          flex-direction: row;
          width: 100%;
          align-items: center;
          margin-bottom: var(--side-dialog-gutter);
        }
        .sortable-table .drag-handle {
          align-self: start;
          cursor: grab;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .sortable-table .group-data-wrapper {
          width: 100%;
          margin-bottom: 0;
        }
      `]}};h([c({attribute:!1})],Ro.prototype,"_sidebarConfig",void 0),h([c({type:Boolean,attribute:"single-scroll",reflect:!0})],Ro.prototype,"singleScroll",void 0),h([kt("ha-expansion-panel")],Ro.prototype,"_expansionPanels",void 0),h([c({attribute:!1})],Ro.prototype,"_showByGroup",void 0),h([b()],Ro.prototype,"_search",void 0),Ro=h([_("so-panel-all")],Ro);const Eo=l`
  :host > div {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 16px;
  }
`.toString();var Do;!function(e){e.GROUPS="groups",e.ITEMS="items"}(Do||(Do={}));const Lo={items:"Individual Items Configuration",groups:"Groups Configuration"},Bo={items:"Select an item",groups:"Select a group"},No={groups:"A group entry applies to all panels in the group.",items:"If a panel is included in a group with a visibility setting, the individual panel setting will be ignored in favor of the group setting."};let zo=class extends ri{constructor(){super(Ae.VISIBILITY),this.flattened=!1,this._selectedSection=Le.HIDDEN_ITEMS,window.SoPanelVisibility=this}updated(e){e.has("_selectedSection")&&this._selectedSection===Le.HIDDEN_ITEMS&&this._changeSelectorGridStyle()}async _changeSelectorGridStyle(){await new Promise(e=>setTimeout(e,50));const e=this.shadowRoot?.querySelector("ha-selector#selector-hidden_items")?.shadowRoot?.querySelector("ha-selector-select");e&&this._styleManager.addStyle(Eo,e.shadowRoot||e)}get _visibilityTemplatesData(){const e=this._sidebarConfig?.visibility_templates||{};return{items:[...Array.from(Object.entries(e?.items||{})).map(([e,t])=>({name:e,value:t}))],groups:[...Array.from(Object.entries(e?.groups||{})).map(([e,t])=>({name:e,value:t}))]}}render(){if(this.flattened)return o`
        <section class="visibility-section">
          <div class="section-heading">
            <h2>Hidden items</h2>
            <p>Remove items from the sidebar without changing their layout.</p>
          </div>
          ${this._renderHiddenItems()}
        </section>
        <section class="visibility-section">
          <div class="section-heading">
            <h2>Conditional visibility</h2>
            <p>Use templates when an item or an entire group should only appear in certain conditions.</p>
          </div>
          ${this._renderVisibilityTemplates()}
        </section>
      `;const e=Be.map(e=>({value:e,label:Ie[e]})),t=o` <ha-control-select
      .value=${this._selectedSection}
      .options=${e}
      @value-changed=${e=>{this._selectedSection=e.detail.value}}
    ></ha-control-select>`,i={[Le.HIDDEN_ITEMS]:this._renderHiddenItems(),[Le.VISIBILITY_TEMPLATES]:this._renderVisibilityTemplates()};return o`
      ${t}
      <div class="config-content">${i[this._selectedSection]}</div>
    `}_renderHiddenItems(){const e=this._sidebarConfig?.hidden_items||[],t=this._panelsWithoutNewItems,i=this._computeSelectorOptions(t,"list",!1,!1),s=Object.entries(e).map(([,e])=>e);return this.flattened?this._createHaSelector(i,s,"hidden_items"):o` <div class="items-container" style="flex: none">
      <div class="header-row flex-icon"><span>HIDDEN ITEMS</span></div>
      ${this._createHaSelector(i,s,"hidden_items")} ${this._renderSpacerDiv()}
    </div>`}_renderVisibilityTemplates(){const e=this._visibilityTemplatesData;return o`
      ${Object.values(Do).map(t=>{const i=this._computeOptionsSelector(t),s=e[t];return this._renderTemplateConfig(t,this._createHaSelectorObject(i,s,t))})}
    `}_renderTemplateConfig(e,t){if(this.flattened)return o`<div class="template-section"><h3>${e===Do.ITEMS?"Items":"Groups"}</h3>${t}</div>`;return $({options:{header:Lo[e],noStyle:!0,expanded:!0},content:t})}_createHaSelectorObject(e,t,i,s){const n={object:{label_field:"name",description_field:"value",multiple:!0,fields:{name:{label:Bo[i]||"Name",selector:e,required:!1},value:{label:"Visibility Template",selector:{template:{preview:!0}},required:!1}}}};return o`<ha-selector
      .hass=${this.hass}
      .value=${t}
      .selector=${n}
      .required=${!1}
      .key=${i}
      .subKey=${s}
      .label=${No[i]||""}
      id=${p(void 0!==i?`selector-${i}`:void 0)}
      @value-changed=${this._valueChanged}
    ></ha-selector>`}_valueChanged(e){e.stopPropagation();const t=e.target?.key,i=e.detail.value,s=Array.isArray(i)?i.reduce((e,t)=>(t.name&&(e[t.name]=t.value),e),{}):{};this._sidebarConfig={...this._sidebarConfig,visibility_templates:{...this._sidebarConfig.visibility_templates,[t||""]:s}},g(this,"sidebar-config-changed",{config:this._sidebarConfig})}_computeOptionsSelector(e){const t=Object.keys(this._sidebarConfig?.custom_groups||{})||[],{groups:i={},items:s={}}=k(this._sidebarConfig?.visibility_templates||{},["groups","items"]),o=(e===Do.GROUPS?t.filter(e=>"uncategorized_items"!==e):this._panelsWithoutNewItems).map(e=>({value:e,label:this._utils.PANEL.getPanelTitleFromUrlPath(this.hass,e)||e})),n=e===Do.GROUPS?Object.keys(i):Object.keys(s);return{select:{multiple:!1,custom_value:!1,mode:"dropdown",options:o.filter(e=>!n.includes(e.value)),sort:!0,required:!1}}}_handleSelectorChange(e){e.stopPropagation();const{key:t,subKey:i}=e.target,s=e.detail.value;if("hidden_items"===t){this._updateInitPanels(s);const e=this._utils.CONFIG.validateConfig(this._sidebarConfig,s);return void this._configChanged({...e})}}_updateInitPanels(e){const t=this._dialog._initCombiPanels;let i=[...this._dialog._initPanelOrder||[]];i=t.filter(t=>!e.includes(t)),this._dialog._initPanelOrder=i}static get styles(){return[super.styles,l`
        :host([flattened]) {
          display: grid;
          gap: 28px;
        }
        .visibility-section {
          display: grid;
          gap: 16px;
        }
        .visibility-section + .visibility-section {
          border-block-start: 1px solid var(--divider-color);
          padding-block-start: 22px;
        }
        .section-heading h2,
        .section-heading p,
        .template-section h3 {
          margin: 0;
        }
        .section-heading h2 {
          font-size: 1.05rem;
        }
        .section-heading p {
          color: var(--secondary-text-color);
          font-size: .9rem;
          line-height: 1.4;
          margin-top: 4px;
        }
        .template-section {
          display: grid;
          gap: 10px;
        }
        .template-section + .template-section {
          margin-top: 8px;
        }
        .template-section h3 {
          font-size: .95rem;
        }
      `]}};h([c({attribute:!1})],zo.prototype,"_sidebarConfig",void 0),h([c({type:Boolean,reflect:!0})],zo.prototype,"flattened",void 0),h([b()],zo.prototype,"_selectedSection",void 0),zo=h([_("so-panel-visibility")],zo);let Ho=[],Vo=[];function Go(e){if(e<768)return!1;for(let t=0,i=Ho.length;;){let s=t+i>>1;if(e<Ho[s])i=s;else{if(!(e>=Vo[s]))return!0;t=s+1}if(t==i)return!1}}function Wo(e){return e>=127462&&e<=127487}(()=>{let e="lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map(e=>e?parseInt(e,36):1);for(let t=0,i=0;t<e.length;t++)(t%2?Vo:Ho).push(i+=e[t])})();const Uo=8205;function jo(e,t,i=!0,s=!0){return(i?Fo:qo)(e,t,s)}function Fo(e,t,i){if(t==e.length)return t;t&&Yo(e.charCodeAt(t))&&Xo(e.charCodeAt(t-1))&&t--;let s=Qo(e,t);for(t+=Ko(s);t<e.length;){let o=Qo(e,t);if(s==Uo||o==Uo||i&&Go(o))t+=Ko(o),s=o;else{if(!Wo(o))break;{let i=0,s=t-2;for(;s>=0&&Wo(Qo(e,s));)i++,s-=2;if(i%2==0)break;t+=2}}}return t}function qo(e,t,i){for(;t>1;){let s=Fo(e,t-2,i);if(s<t)return s;t--}return 0}function Qo(e,t){let i=e.charCodeAt(t);if(!Xo(i)||t+1==e.length)return i;let s=e.charCodeAt(t+1);return Yo(s)?s-56320+(i-55296<<10)+65536:i}function Yo(e){return e>=56320&&e<57344}function Xo(e){return e>=55296&&e<56320}function Ko(e){return e<65536?1:2}class Zo{lineAt(e){if(e<0||e>this.length)throw new RangeError(`Invalid position ${e} in document of length ${this.length}`);return this.lineInner(e,!1,1,0)}line(e){if(e<1||e>this.lines)throw new RangeError(`Invalid line number ${e} in ${this.lines}-line document`);return this.lineInner(e,!0,1,0)}replace(e,t,i){[e,t]=hn(this,e,t);let s=[];return this.decompose(0,e,s,2),i.length&&i.decompose(0,i.length,s,3),this.decompose(t,this.length,s,1),en.from(s,this.length-(t-e)+i.length)}append(e){return this.replace(this.length,this.length,e)}slice(e,t=this.length){[e,t]=hn(this,e,t);let i=[];return this.decompose(e,t,i,0),en.from(i,t-e)}eq(e){if(e==this)return!0;if(e.length!=this.length||e.lines!=this.lines)return!1;let t=this.scanIdentical(e,1),i=this.length-this.scanIdentical(e,-1),s=new nn(this),o=new nn(e);for(let e=t,n=t;;){if(s.next(e),o.next(e),e=0,s.lineBreak!=o.lineBreak||s.done!=o.done||s.value!=o.value)return!1;if(n+=s.value.length,s.done||n>=i)return!0}}iter(e=1){return new nn(this,e)}iterRange(e,t=this.length){return new rn(this,e,t)}iterLines(e,t){let i;if(null==e)i=this.iter();else{null==t&&(t=this.lines+1);let s=this.line(e).from;i=this.iterRange(s,Math.max(s,t==this.lines+1?this.length:t<=1?0:this.line(t-1).to))}return new an(i)}toString(){return this.sliceString(0)}toJSON(){let e=[];return this.flatten(e),e}constructor(){}static of(e){if(0==e.length)throw new RangeError("A document must have at least one line");return 1!=e.length||e[0]?e.length<=32?new Jo(e):en.from(Jo.split(e,[])):Zo.empty}}class Jo extends Zo{constructor(e,t=tn(e)){super(),this.text=e,this.length=t}get lines(){return this.text.length}get children(){return null}lineInner(e,t,i,s){for(let o=0;;o++){let n=this.text[o],r=s+n.length;if((t?i:r)>=e)return new ln(s,r,i,n);s=r+1,i++}}decompose(e,t,i,s){let o=e<=0&&t>=this.length?this:new Jo(on(this.text,e,t),Math.min(t,this.length)-Math.max(0,e));if(1&s){let e=i.pop(),t=sn(o.text,e.text.slice(),0,o.length);if(t.length<=32)i.push(new Jo(t,e.length+o.length));else{let e=t.length>>1;i.push(new Jo(t.slice(0,e)),new Jo(t.slice(e)))}}else i.push(o)}replace(e,t,i){if(!(i instanceof Jo))return super.replace(e,t,i);[e,t]=hn(this,e,t);let s=sn(this.text,sn(i.text,on(this.text,0,e)),t),o=this.length+i.length-(t-e);return s.length<=32?new Jo(s,o):en.from(Jo.split(s,[]),o)}sliceString(e,t=this.length,i="\n"){[e,t]=hn(this,e,t);let s="";for(let o=0,n=0;o<=t&&n<this.text.length;n++){let r=this.text[n],a=o+r.length;o>e&&n&&(s+=i),e<a&&t>o&&(s+=r.slice(Math.max(0,e-o),t-o)),o=a+1}return s}flatten(e){for(let t of this.text)e.push(t)}scanIdentical(){return 0}static split(e,t){let i=[],s=-1;for(let o of e)i.push(o),s+=o.length+1,32==i.length&&(t.push(new Jo(i,s)),i=[],s=-1);return s>-1&&t.push(new Jo(i,s)),t}}class en extends Zo{constructor(e,t){super(),this.children=e,this.length=t,this.lines=0;for(let t of e)this.lines+=t.lines}lineInner(e,t,i,s){for(let o=0;;o++){let n=this.children[o],r=s+n.length,a=i+n.lines-1;if((t?a:r)>=e)return n.lineInner(e,t,i,s);s=r+1,i=a+1}}decompose(e,t,i,s){for(let o=0,n=0;n<=t&&o<this.children.length;o++){let r=this.children[o],a=n+r.length;if(e<=a&&t>=n){let o=s&((n<=e?1:0)|(a>=t?2:0));n>=e&&a<=t&&!o?i.push(r):r.decompose(e-n,t-n,i,o)}n=a+1}}replace(e,t,i){if([e,t]=hn(this,e,t),i.lines<this.lines)for(let s=0,o=0;s<this.children.length;s++){let n=this.children[s],r=o+n.length;if(e>=o&&t<=r){let a=n.replace(e-o,t-o,i),l=this.lines-n.lines+a.lines;if(a.lines<l>>4&&a.lines>l>>6){let o=this.children.slice();return o[s]=a,new en(o,this.length-(t-e)+i.length)}return super.replace(o,r,a)}o=r+1}return super.replace(e,t,i)}sliceString(e,t=this.length,i="\n"){[e,t]=hn(this,e,t);let s="";for(let o=0,n=0;o<this.children.length&&n<=t;o++){let r=this.children[o],a=n+r.length;n>e&&o&&(s+=i),e<a&&t>n&&(s+=r.sliceString(e-n,t-n,i)),n=a+1}return s}flatten(e){for(let t of this.children)t.flatten(e)}scanIdentical(e,t){if(!(e instanceof en))return 0;let i=0,[s,o,n,r]=t>0?[0,0,this.children.length,e.children.length]:[this.children.length-1,e.children.length-1,-1,-1];for(;;s+=t,o+=t){if(s==n||o==r)return i;let a=this.children[s],l=e.children[o];if(a!=l)return i+a.scanIdentical(l,t);i+=a.length+1}}static from(e,t=e.reduce((e,t)=>e+t.length+1,-1)){let i=0;for(let t of e)i+=t.lines;if(i<32){let i=[];for(let t of e)t.flatten(i);return new Jo(i,t)}let s=Math.max(32,i>>5),o=s<<1,n=s>>1,r=[],a=0,l=-1,h=[];function c(e){let t;if(e.lines>o&&e instanceof en)for(let t of e.children)c(t);else e.lines>n&&(a>n||!a)?(d(),r.push(e)):e instanceof Jo&&a&&(t=h[h.length-1])instanceof Jo&&e.lines+t.lines<=32?(a+=e.lines,l+=e.length+1,h[h.length-1]=new Jo(t.text.concat(e.text),t.length+1+e.length)):(a+e.lines>s&&d(),a+=e.lines,l+=e.length+1,h.push(e))}function d(){0!=a&&(r.push(1==h.length?h[0]:en.from(h,l)),l=-1,a=h.length=0)}for(let t of e)c(t);return d(),1==r.length?r[0]:new en(r,t)}}function tn(e){let t=-1;for(let i of e)t+=i.length+1;return t}function sn(e,t,i=0,s=1e9){for(let o=0,n=0,r=!0;n<e.length&&o<=s;n++){let a=e[n],l=o+a.length;l>=i&&(l>s&&(a=a.slice(0,s-o)),o<i&&(a=a.slice(i-o)),r?(t[t.length-1]+=a,r=!1):t.push(a)),o=l+1}return t}function on(e,t,i){return sn(e,[""],t,i)}Zo.empty=new Jo([""],0);class nn{constructor(e,t=1){this.dir=t,this.done=!1,this.lineBreak=!1,this.value="",this.nodes=[e],this.offsets=[t>0?1:(e instanceof Jo?e.text.length:e.children.length)<<1]}nextInner(e,t){for(this.done=this.lineBreak=!1;;){let i=this.nodes.length-1,s=this.nodes[i],o=this.offsets[i],n=o>>1,r=s instanceof Jo?s.text.length:s.children.length;if(n==(t>0?r:0)){if(0==i)return this.done=!0,this.value="",this;t>0&&this.offsets[i-1]++,this.nodes.pop(),this.offsets.pop()}else if((1&o)==(t>0?0:1)){if(this.offsets[i]+=t,0==e)return this.lineBreak=!0,this.value="\n",this;e--}else if(s instanceof Jo){let o=s.text[n+(t<0?-1:0)];if(this.offsets[i]+=t,o.length>Math.max(0,e))return this.value=0==e?o:t>0?o.slice(e):o.slice(0,o.length-e),this;e-=o.length}else{let o=s.children[n+(t<0?-1:0)];e>o.length?(e-=o.length,this.offsets[i]+=t):(t<0&&this.offsets[i]--,this.nodes.push(o),this.offsets.push(t>0?1:(o instanceof Jo?o.text.length:o.children.length)<<1))}}}next(e=0){return e<0&&(this.nextInner(-e,-this.dir),e=this.value.length),this.nextInner(e,this.dir)}}class rn{constructor(e,t,i){this.value="",this.done=!1,this.cursor=new nn(e,t>i?-1:1),this.pos=t>i?e.length:0,this.from=Math.min(t,i),this.to=Math.max(t,i)}nextInner(e,t){if(t<0?this.pos<=this.from:this.pos>=this.to)return this.value="",this.done=!0,this;e+=Math.max(0,t<0?this.pos-this.to:this.from-this.pos);let i=t<0?this.pos-this.from:this.to-this.pos;e>i&&(e=i),i-=e;let{value:s}=this.cursor.next(e);return this.pos+=(s.length+e)*t,this.value=s.length<=i?s:t<0?s.slice(s.length-i):s.slice(0,i),this.done=!this.value,this}next(e=0){return e<0?e=Math.max(e,this.from-this.pos):e>0&&(e=Math.min(e,this.to-this.pos)),this.nextInner(e,this.cursor.dir)}get lineBreak(){return this.cursor.lineBreak&&""!=this.value}}class an{constructor(e){this.inner=e,this.afterBreak=!0,this.value="",this.done=!1}next(e=0){let{done:t,lineBreak:i,value:s}=this.inner.next(e);return t&&this.afterBreak?(this.value="",this.afterBreak=!1):t?(this.done=!0,this.value=""):i?this.afterBreak?this.value="":(this.afterBreak=!0,this.next()):(this.value=s,this.afterBreak=!1),this}get lineBreak(){return!1}}"undefined"!=typeof Symbol&&(Zo.prototype[Symbol.iterator]=function(){return this.iter()},nn.prototype[Symbol.iterator]=rn.prototype[Symbol.iterator]=an.prototype[Symbol.iterator]=function(){return this});class ln{constructor(e,t,i,s){this.from=e,this.to=t,this.number=i,this.text=s}get length(){return this.to-this.from}}function hn(e,t,i){return[t=Math.max(0,Math.min(e.length,t)),Math.max(t,Math.min(e.length,i))]}function cn(e,t,i=!0,s=!0){return jo(e,t,i,s)}function dn(e){return e>=56320&&e<57344}function un(e){return e>=55296&&e<56320}function fn(e,t){let i=e.charCodeAt(t);if(!un(i)||t+1==e.length)return i;let s=e.charCodeAt(t+1);return dn(s)?s-56320+(i-55296<<10)+65536:i}function pn(e){return e<=65535?String.fromCharCode(e):(e-=65536,String.fromCharCode(55296+(e>>10),56320+(1023&e)))}function gn(e){return e<65536?1:2}const mn=/\r\n?|\n/;var vn=function(e){return e[e.Simple=0]="Simple",e[e.TrackDel=1]="TrackDel",e[e.TrackBefore=2]="TrackBefore",e[e.TrackAfter=3]="TrackAfter",e}(vn||(vn={}));class bn{constructor(e){this.sections=e}get length(){let e=0;for(let t=0;t<this.sections.length;t+=2)e+=this.sections[t];return e}get newLength(){let e=0;for(let t=0;t<this.sections.length;t+=2){let i=this.sections[t+1];e+=i<0?this.sections[t]:i}return e}get empty(){return 0==this.sections.length||2==this.sections.length&&this.sections[1]<0}iterGaps(e){for(let t=0,i=0,s=0;t<this.sections.length;){let o=this.sections[t++],n=this.sections[t++];n<0?(e(i,s,o),s+=o):s+=n,i+=o}}iterChangedRanges(e,t=!1){xn(this,e,t)}get invertedDesc(){let e=[];for(let t=0;t<this.sections.length;){let i=this.sections[t++],s=this.sections[t++];s<0?e.push(i,s):e.push(s,i)}return new bn(e)}composeDesc(e){return this.empty?e:e.empty?this:Cn(this,e)}mapDesc(e,t=!1){return e.empty?this:kn(this,e,t)}mapPos(e,t=-1,i=vn.Simple){let s=0,o=0;for(let n=0;n<this.sections.length;){let r=this.sections[n++],a=this.sections[n++],l=s+r;if(a<0){if(l>e)return o+(e-s);o+=r}else{if(i!=vn.Simple&&l>=e&&(i==vn.TrackDel&&s<e&&l>e||i==vn.TrackBefore&&s<e||i==vn.TrackAfter&&l>e))return null;if(l>e||l==e&&t<0&&!r)return e==s||t<0?o:o+a;o+=a}s=l}if(e>s)throw new RangeError(`Position ${e} is out of range for changeset of length ${s}`);return o}touchesRange(e,t=e){for(let i=0,s=0;i<this.sections.length&&s<=t;){let o=s+this.sections[i++];if(this.sections[i++]>=0&&s<=t&&o>=e)return!(s<e&&o>t)||"cover";s=o}return!1}toString(){let e="";for(let t=0;t<this.sections.length;){let i=this.sections[t++],s=this.sections[t++];e+=(e?" ":"")+i+(s>=0?":"+s:"")}return e}toJSON(){return this.sections}static fromJSON(e){if(!Array.isArray(e)||e.length%2||e.some(e=>"number"!=typeof e))throw new RangeError("Invalid JSON representation of ChangeDesc");return new bn(e)}static create(e){return new bn(e)}}class _n extends bn{constructor(e,t){super(e),this.inserted=t}apply(e){if(this.length!=e.length)throw new RangeError("Applying change set to a document with the wrong length");return xn(this,(t,i,s,o,n)=>e=e.replace(s,s+(i-t),n),!1),e}mapDesc(e,t=!1){return kn(this,e,t,!0)}invert(e){let t=this.sections.slice(),i=[];for(let s=0,o=0;s<t.length;s+=2){let n=t[s],r=t[s+1];if(r>=0){t[s]=r,t[s+1]=n;let a=s>>1;for(;i.length<a;)i.push(Zo.empty);i.push(n?e.slice(o,o+n):Zo.empty)}o+=n}return new _n(t,i)}compose(e){return this.empty?e:e.empty?this:Cn(this,e,!0)}map(e,t=!1){return e.empty?this:kn(this,e,t,!0)}iterChanges(e,t=!1){xn(this,e,t)}get desc(){return bn.create(this.sections)}filter(e){let t=[],i=[],s=[],o=new Sn(this);e:for(let n=0,r=0;;){let a=n==e.length?1e9:e[n++];for(;r<a||r==a&&0==o.len;){if(o.done)break e;let e=Math.min(o.len,a-r);wn(s,e,-1);let n=-1==o.ins?-1:0==o.off?o.ins:0;wn(t,e,n),n>0&&yn(i,t,o.text),o.forward(e),r+=e}let l=e[n++];for(;r<l;){if(o.done)break e;let e=Math.min(o.len,l-r);wn(t,e,-1),wn(s,e,-1==o.ins?-1:0==o.off?o.ins:0),o.forward(e),r+=e}}return{changes:new _n(t,i),filtered:bn.create(s)}}toJSON(){let e=[];for(let t=0;t<this.sections.length;t+=2){let i=this.sections[t],s=this.sections[t+1];s<0?e.push(i):0==s?e.push([i]):e.push([i].concat(this.inserted[t>>1].toJSON()))}return e}static of(e,t,i){let s=[],o=[],n=0,r=null;function a(e=!1){if(!e&&!s.length)return;n<t&&wn(s,t-n,-1);let i=new _n(s,o);r=r?r.compose(i.map(r)):i,s=[],o=[],n=0}return function e(l){if(Array.isArray(l))for(let t of l)e(t);else if(l instanceof _n){if(l.length!=t)throw new RangeError(`Mismatched change set length (got ${l.length}, expected ${t})`);a(),r=r?r.compose(l.map(r)):l}else{let{from:e,to:r=e,insert:h}=l;if(e>r||e<0||r>t)throw new RangeError(`Invalid change range ${e} to ${r} (in doc of length ${t})`);let c=h?"string"==typeof h?Zo.of(h.split(i||mn)):h:Zo.empty,d=c.length;if(e==r&&0==d)return;e<n&&a(),e>n&&wn(s,e-n,-1),wn(s,r-e,d),yn(o,s,c),n=r}}(e),a(!r),r}static empty(e){return new _n(e?[e,-1]:[],[])}static fromJSON(e){if(!Array.isArray(e))throw new RangeError("Invalid JSON representation of ChangeSet");let t=[],i=[];for(let s=0;s<e.length;s++){let o=e[s];if("number"==typeof o)t.push(o,-1);else{if(!Array.isArray(o)||"number"!=typeof o[0]||o.some((e,t)=>t&&"string"!=typeof e))throw new RangeError("Invalid JSON representation of ChangeSet");if(1==o.length)t.push(o[0],0);else{for(;i.length<s;)i.push(Zo.empty);i[s]=Zo.of(o.slice(1)),t.push(o[0],i[s].length)}}}return new _n(t,i)}static createSet(e,t){return new _n(e,t)}}function wn(e,t,i,s=!1){if(0==t&&i<=0)return;let o=e.length-2;o>=0&&i<=0&&i==e[o+1]?e[o]+=t:o>=0&&0==t&&0==e[o]?e[o+1]+=i:s?(e[o]+=t,e[o+1]+=i):e.push(t,i)}function yn(e,t,i){if(0==i.length)return;let s=t.length-2>>1;if(s<e.length)e[e.length-1]=e[e.length-1].append(i);else{for(;e.length<s;)e.push(Zo.empty);e.push(i)}}function xn(e,t,i){let s=e.inserted;for(let o=0,n=0,r=0;r<e.sections.length;){let a=e.sections[r++],l=e.sections[r++];if(l<0)o+=a,n+=a;else{let h=o,c=n,d=Zo.empty;for(;h+=a,c+=l,l&&s&&(d=d.append(s[r-2>>1])),!(i||r==e.sections.length||e.sections[r+1]<0);)a=e.sections[r++],l=e.sections[r++];t(o,h,n,c,d),o=h,n=c}}}function kn(e,t,i,s=!1){let o=[],n=s?[]:null,r=new Sn(e),a=new Sn(t);for(let e=-1;;){if(r.done&&a.len||a.done&&r.len)throw new Error("Mismatched change set lengths");if(-1==r.ins&&-1==a.ins){let e=Math.min(r.len,a.len);wn(o,e,-1),r.forward(e),a.forward(e)}else if(a.ins>=0&&(r.ins<0||e==r.i||0==r.off&&(a.len<r.len||a.len==r.len&&!i))){let t=a.len;for(wn(o,a.ins,-1);t;){let i=Math.min(r.len,t);r.ins>=0&&e<r.i&&r.len<=i&&(wn(o,0,r.ins),n&&yn(n,o,r.text),e=r.i),r.forward(i),t-=i}a.next()}else{if(!(r.ins>=0)){if(r.done&&a.done)return n?_n.createSet(o,n):bn.create(o);throw new Error("Mismatched change set lengths")}{let t=0,i=r.len;for(;i;)if(-1==a.ins){let e=Math.min(i,a.len);t+=e,i-=e,a.forward(e)}else{if(!(0==a.ins&&a.len<i))break;i-=a.len,a.next()}wn(o,t,e<r.i?r.ins:0),n&&e<r.i&&yn(n,o,r.text),e=r.i,r.forward(r.len-i)}}}}function Cn(e,t,i=!1){let s=[],o=i?[]:null,n=new Sn(e),r=new Sn(t);for(let e=!1;;){if(n.done&&r.done)return o?_n.createSet(s,o):bn.create(s);if(0==n.ins)wn(s,n.len,0,e),n.next();else if(0!=r.len||r.done){if(n.done||r.done)throw new Error("Mismatched change set lengths");{let t=Math.min(n.len2,r.len),i=s.length;if(-1==n.ins){let i=-1==r.ins?-1:r.off?0:r.ins;wn(s,t,i,e),o&&i&&yn(o,s,r.text)}else-1==r.ins?(wn(s,n.off?0:n.len,t,e),o&&yn(o,s,n.textBit(t))):(wn(s,n.off?0:n.len,r.off?0:r.ins,e),o&&!r.off&&yn(o,s,r.text));e=(n.ins>t||r.ins>=0&&r.len>t)&&(e||s.length>i),n.forward2(t),r.forward(t)}}else wn(s,0,r.ins,e),o&&yn(o,s,r.text),r.next()}}class Sn{constructor(e){this.set=e,this.i=0,this.next()}next(){let{sections:e}=this.set;this.i<e.length?(this.len=e[this.i++],this.ins=e[this.i++]):(this.len=0,this.ins=-2),this.off=0}get done(){return-2==this.ins}get len2(){return this.ins<0?this.len:this.ins}get text(){let{inserted:e}=this.set,t=this.i-2>>1;return t>=e.length?Zo.empty:e[t]}textBit(e){let{inserted:t}=this.set,i=this.i-2>>1;return i>=t.length&&!e?Zo.empty:t[i].slice(this.off,null==e?void 0:this.off+e)}forward(e){e==this.len?this.next():(this.len-=e,this.off+=e)}forward2(e){-1==this.ins?this.forward(e):e==this.ins?this.next():(this.ins-=e,this.off+=e)}}class On{constructor(e,t,i,s){this.from=e,this.to=t,this.flags=i,this.goalColumn=s}get anchor(){return 32&this.flags?this.to:this.from}get head(){return 32&this.flags?this.from:this.to}get empty(){return this.from==this.to}get assoc(){return 8&this.flags?-1:16&this.flags?1:0}get undirectional(){return(64&this.flags)>0}get bidiLevel(){let e=7&this.flags;return 7==e?null:e}map(e,t=-1){let i,s;return this.empty?i=s=e.mapPos(this.from,t):(i=e.mapPos(this.from,1),s=e.mapPos(this.to,-1)),i==this.from&&s==this.to?this:new On(i,s,this.flags,this.goalColumn)}extend(e,t=e,i=0){if(e<=this.anchor&&t>=this.anchor)return An.range(e,t,void 0,void 0,i);let s=Math.abs(e-this.anchor)>Math.abs(t-this.anchor)?e:t;return An.range(this.anchor,s,void 0,void 0,i)}eq(e,t=!1){return!(this.anchor!=e.anchor||this.head!=e.head||this.goalColumn!=e.goalColumn||t&&this.empty&&this.assoc!=e.assoc)}toJSON(){return{anchor:this.anchor,head:this.head}}static fromJSON(e){if(!e||"number"!=typeof e.anchor||"number"!=typeof e.head)throw new RangeError("Invalid JSON representation for SelectionRange");return An.range(e.anchor,e.head)}static create(e,t,i,s){return new On(e,t,i,s)}}class An{constructor(e,t){this.ranges=e,this.mainIndex=t}map(e,t=-1){return e.empty?this:An.create(this.ranges.map(i=>i.map(e,t)),this.mainIndex)}eq(e,t=!1){if(this.ranges.length!=e.ranges.length||this.mainIndex!=e.mainIndex)return!1;for(let i=0;i<this.ranges.length;i++)if(!this.ranges[i].eq(e.ranges[i],t))return!1;return!0}get main(){return this.ranges[this.mainIndex]}asSingle(){return 1==this.ranges.length?this:new An([this.main],0)}addRange(e,t=!0){return An.create([e].concat(this.ranges),t?0:this.mainIndex+1)}replaceRange(e,t=this.mainIndex){let i=this.ranges.slice();return i[t]=e,An.create(i,this.mainIndex)}toJSON(){return{ranges:this.ranges.map(e=>e.toJSON()),main:this.mainIndex}}static fromJSON(e){if(!e||!Array.isArray(e.ranges)||"number"!=typeof e.main||e.main>=e.ranges.length)throw new RangeError("Invalid JSON representation for EditorSelection");return new An(e.ranges.map(e=>On.fromJSON(e)),e.main)}static single(e,t=e){return new An([An.range(e,t)],0)}static create(e,t=0){if(0==e.length)throw new RangeError("A selection needs at least one range");for(let i=0,s=0;s<e.length;s++){let o=e[s];if(o.empty?o.from<=i:o.from<i)return An.normalized(e.slice(),t);i=o.to}return new An(e,t)}static cursor(e,t=0,i,s){return On.create(e,e,(0==t?0:t<0?8:16)|(null==i?7:Math.min(6,i)),s)}static range(e,t,i,s,o){let n=null==s?7:Math.min(6,s);return o||e==t||(o=t<e?1:-1),o&&(n|=o<0?8:16),t<e?On.create(t,e,32|n,i):On.create(e,t,n,i)}static undirectionalRange(e,t){return On.create(e,t,64,void 0)}static normalized(e,t=0){let i=e[t];e.sort((e,t)=>e.from-t.from),t=e.indexOf(i);for(let i=1;i<e.length;i++){let s=e[i],o=e[i-1];if(s.empty?s.from<=o.to:s.from<o.to){let n=o.from,r=Math.max(s.to,o.to);i<=t&&t--,e.splice(--i,2,s.anchor>s.head?An.range(r,n):An.range(n,r))}}return new An(e,t)}}function Pn(e,t){for(let i of e.ranges)if(i.to>t)throw new RangeError("Selection points outside of document")}let Tn=0;class Mn{constructor(e,t,i,s,o){this.combine=e,this.compareInput=t,this.compare=i,this.isStatic=s,this.id=Tn++,this.default=e([]),this.extensions="function"==typeof o?o(this):o}get reader(){return this}static define(e={}){return new Mn(e.combine||(e=>e),e.compareInput||((e,t)=>e===t),e.compare||(e.combine?(e,t)=>e===t:$n),!!e.static,e.enables)}of(e){return new In([],this,0,e)}compute(e,t){if(this.isStatic)throw new Error("Can't compute a static facet");return new In(e,this,1,t)}computeN(e,t){if(this.isStatic)throw new Error("Can't compute a static facet");return new In(e,this,2,t)}from(e,t){return t||(t=e=>e),this.compute([e],i=>t(i.field(e)))}}function $n(e,t){return e==t||e.length==t.length&&e.every((e,i)=>e===t[i])}class In{constructor(e,t,i,s){this.dependencies=e,this.facet=t,this.type=i,this.value=s,this.id=Tn++}dynamicSlot(e){var t;let i=this.value,s=this.facet.compareInput,o=this.id,n=e[o]>>1,r=2==this.type,a=!1,l=!1,h=[];for(let i of this.dependencies)"doc"==i?a=!0:"selection"==i?l=!0:1&(null!==(t=e[i.id])&&void 0!==t?t:1)||h.push(e[i.id]);return{create:e=>(e.values[n]=i(e),1),update(e,t){if(a&&t.docChanged||l&&(t.docChanged||t.selection)||En(e,h)){let t=i(e);if(r?!Rn(t,e.values[n],s):!s(t,e.values[n]))return e.values[n]=t,1}return 0},reconfigure:(e,t)=>{let a,l=t.config.address[o];if(null!=l){let o=qn(t,l);if(this.dependencies.every(i=>i instanceof Mn?t.facet(i)===e.facet(i):!(i instanceof Bn)||t.field(i,!1)==e.field(i,!1))||(r?Rn(a=i(e),o,s):s(a=i(e),o)))return e.values[n]=o,0}else a=i(e);return e.values[n]=a,1}}}get extension(){return this}}function Rn(e,t,i){if(e.length!=t.length)return!1;for(let s=0;s<e.length;s++)if(!i(e[s],t[s]))return!1;return!0}function En(e,t){let i=!1;for(let s of t)1&Fn(e,s)&&(i=!0);return i}function Dn(e,t,i){let s=i.map(t=>e[t.id]),o=i.map(e=>e.type),n=s.filter(e=>!(1&e)),r=e[t.id]>>1;function a(e){let i=[];for(let t=0;t<s.length;t++){let n=qn(e,s[t]);if(2==o[t])for(let e of n)i.push(e);else i.push(n)}return t.combine(i)}return{create(e){for(let t of s)Fn(e,t);return e.values[r]=a(e),1},update(e,i){if(!En(e,n))return 0;let s=a(e);return t.compare(s,e.values[r])?0:(e.values[r]=s,1)},reconfigure(e,o){let n=En(e,s),l=o.config.facets[t.id],h=o.facet(t);if(l&&!n&&$n(i,l))return e.values[r]=h,0;let c=a(e);return t.compare(c,h)?(e.values[r]=h,0):(e.values[r]=c,1)}}}const Ln=Mn.define({static:!0});class Bn{constructor(e,t,i,s,o){this.id=e,this.createF=t,this.updateF=i,this.compareF=s,this.spec=o,this.provides=void 0}static define(e){let t=new Bn(Tn++,e.create,e.update,e.compare||((e,t)=>e===t),e);return e.provide&&(t.provides=e.provide(t)),t}create(e){let t=e.facet(Ln).find(e=>e.field==this);return((null==t?void 0:t.create)||this.createF)(e)}slot(e){let t=e[this.id]>>1;return{create:e=>(e.values[t]=this.create(e),1),update:(e,i)=>{let s=e.values[t],o=this.updateF(s,i);return this.compareF(s,o)?0:(e.values[t]=o,1)},reconfigure:(e,i)=>{let s,o=e.facet(Ln),n=i.facet(Ln);return(s=o.find(e=>e.field==this))&&s!=n.find(e=>e.field==this)?(e.values[t]=s.create(e),1):null!=i.config.address[this.id]?(e.values[t]=i.field(this),0):(e.values[t]=this.create(e),1)}}}init(e){return[this,Ln.of({field:this,create:e})]}get extension(){return this}}const Nn={lowest:4,low:3,default:2,high:1,highest:0};function zn(e){return t=>new Vn(t,e)}const Hn={highest:zn(Nn.highest),high:zn(Nn.high),default:zn(Nn.default),low:zn(Nn.low),lowest:zn(Nn.lowest)};class Vn{constructor(e,t){this.inner=e,this.prec=t}get extension(){return this}}class Gn{of(e){return new Wn(this,e)}reconfigure(e){return Gn.reconfigure.of({compartment:this,extension:e})}get(e){return e.config.compartments.get(this)}}class Wn{constructor(e,t){this.compartment=e,this.inner=t}get extension(){return this}}class Un{constructor(e,t,i,s,o,n){for(this.base=e,this.compartments=t,this.dynamicSlots=i,this.address=s,this.staticValues=o,this.facets=n,this.statusTemplate=[];this.statusTemplate.length<i.length;)this.statusTemplate.push(0)}staticFacet(e){let t=this.address[e.id];return null==t?e.default:this.staticValues[t>>1]}static resolve(e,t,i){let s=[],o=Object.create(null),n=new Map;for(let i of jn(e,t,n))i instanceof Bn?s.push(i):(o[i.facet.id]||(o[i.facet.id]=[])).push(i);let r=Object.create(null),a=[],l=[];for(let e of s)r[e.id]=l.length<<1,l.push(t=>e.slot(t));let h=null==i?void 0:i.config.facets;for(let e in o){let t=o[e],s=t[0].facet,n=h&&h[e]||[];if(t.every(e=>0==e.type))if(r[s.id]=a.length<<1|1,$n(n,t))a.push(i.facet(s));else{let e=s.combine(t.map(e=>e.value));a.push(i&&s.compare(e,i.facet(s))?i.facet(s):e)}else{for(let e of t)0==e.type?(r[e.id]=a.length<<1|1,a.push(e.value)):(r[e.id]=l.length<<1,l.push(t=>e.dynamicSlot(t)));r[s.id]=l.length<<1,l.push(e=>Dn(e,s,t))}}let c=l.map(e=>e(r));return new Un(e,n,c,r,a,o)}}function jn(e,t,i){let s=[[],[],[],[],[]],o=new Map;return function e(n,r){let a=o.get(n);if(null!=a){if(a<=r)return;let e=s[a].indexOf(n);e>-1&&s[a].splice(e,1),n instanceof Wn&&i.delete(n.compartment)}if(o.set(n,r),Array.isArray(n))for(let t of n)e(t,r);else if(n instanceof Wn){if(i.has(n.compartment))throw new RangeError("Duplicate use of compartment in extensions");let s=t.get(n.compartment)||n.inner;i.set(n.compartment,s),e(s,r)}else if(n instanceof Vn)e(n.inner,n.prec);else if(n instanceof Bn)s[r].push(n),n.provides&&e(n.provides,r);else if(n instanceof In)s[r].push(n),n.facet.extensions&&e(n.facet.extensions,Nn.default);else{let t=n.extension;if(!t)throw new Error(`Unrecognized extension value in extension set (${n}).`);if(t==n)throw new Error(`Unrecognized extension value in extension set (${n}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);e(t,r)}}(e,Nn.default),s.reduce((e,t)=>e.concat(t))}function Fn(e,t){if(1&t)return 2;let i=t>>1,s=e.status[i];if(4==s)throw new Error("Cyclic dependency between fields and/or facets");if(2&s)return s;e.status[i]=4;let o=e.computeSlot(e,e.config.dynamicSlots[i]);return e.status[i]=2|o}function qn(e,t){return 1&t?e.config.staticValues[t>>1]:e.values[t>>1]}const Qn=Mn.define(),Yn=Mn.define({combine:e=>e.some(e=>e),static:!0}),Xn=Mn.define({combine:e=>e.length?e[0]:void 0,static:!0}),Kn=Mn.define(),Zn=Mn.define(),Jn=Mn.define(),er=Mn.define({combine:e=>!!e.length&&e[0]});class tr{constructor(e,t){this.type=e,this.value=t}static define(){return new ir}}class ir{of(e){return new tr(this,e)}}class sr{constructor(e){this.map=e}of(e){return new or(this,e)}}class or{constructor(e,t){this.type=e,this.value=t}map(e){let t=this.type.map(this.value,e);return void 0===t?void 0:t==this.value?this:new or(this.type,t)}is(e){return this.type==e}static define(e={}){return new sr(e.map||(e=>e))}static mapEffects(e,t){if(!e.length)return e;let i=[];for(let s of e){let e=s.map(t);e&&i.push(e)}return i}}or.reconfigure=or.define(),or.appendConfig=or.define();class nr{constructor(e,t,i,s,o,n){this.startState=e,this.changes=t,this.selection=i,this.effects=s,this.annotations=o,this.scrollIntoView=n,this._doc=null,this._state=null,i&&Pn(i,t.newLength),o.some(e=>e.type==nr.time)||(this.annotations=o.concat(nr.time.of(Date.now())))}static create(e,t,i,s,o,n){return new nr(e,t,i,s,o,n)}get newDoc(){return this._doc||(this._doc=this.changes.apply(this.startState.doc))}get newSelection(){return this.selection||this.startState.selection.map(this.changes)}get state(){return this._state||this.startState.applyTransaction(this),this._state}annotation(e){for(let t of this.annotations)if(t.type==e)return t.value}get docChanged(){return!this.changes.empty}get reconfigured(){return this.startState.config!=this.state.config}isUserEvent(e){let t=this.annotation(nr.userEvent);return!(!t||!(t==e||t.length>e.length&&t.slice(0,e.length)==e&&"."==t[e.length]))}}function rr(e,t){let i=[];for(let s=0,o=0;;){let n,r;if(s<e.length&&(o==t.length||t[o]>=e[s]))n=e[s++],r=e[s++];else{if(!(o<t.length))return i;n=t[o++],r=t[o++]}!i.length||i[i.length-1]<n?i.push(n,r):i[i.length-1]<r&&(i[i.length-1]=r)}}function ar(e,t,i){var s;let o,n,r;return i?(o=t.changes,n=_n.empty(t.changes.length),r=e.changes.compose(t.changes)):(o=t.changes.map(e.changes),n=e.changes.mapDesc(t.changes,!0),r=e.changes.compose(o)),{changes:r,selection:t.selection?t.selection.map(n):null===(s=e.selection)||void 0===s?void 0:s.map(o),effects:or.mapEffects(e.effects,o).concat(or.mapEffects(t.effects,n)),annotations:e.annotations.length?e.annotations.concat(t.annotations):t.annotations,scrollIntoView:e.scrollIntoView||t.scrollIntoView}}function lr(e,t,i){let s=t.selection,o=fr(t.annotations);return t.userEvent&&(o=o.concat(nr.userEvent.of(t.userEvent))),{changes:t.changes instanceof _n?t.changes:_n.of(t.changes||[],i,e.facet(Xn)),selection:s&&(s instanceof An?s:An.single(s.anchor,s.head)),effects:fr(t.effects),annotations:o,scrollIntoView:!!t.scrollIntoView}}function hr(e,t,i){let s=lr(e,t.length?t[0]:{},e.doc.length);t.length&&!1===t[0].filter&&(i=!1);for(let o=1;o<t.length;o++){!1===t[o].filter&&(i=!1);let n=!!t[o].sequential;s=ar(s,lr(e,t[o],n?s.changes.newLength:e.doc.length),n)}let o=nr.create(e,s.changes,s.selection,s.effects,s.annotations,s.scrollIntoView);return dr(i?cr(o):o)}function cr(e){let t=e.startState,i=!0;for(let s of t.facet(Kn)){let t=s(e);if(!1===t){i=!1;break}Array.isArray(t)&&(i=!0===i?t:rr(i,t))}if(!0!==i){let s,o;if(!1===i)o=e.changes.invertedDesc,s=_n.empty(t.doc.length);else{let t=e.changes.filter(i);s=t.changes,o=t.filtered.mapDesc(t.changes).invertedDesc}e=nr.create(t,s,e.selection&&e.selection.map(o),or.mapEffects(e.effects,o),e.annotations,e.scrollIntoView)}let s=t.facet(Zn);for(let i=s.length-1;i>=0;i--){let o=s[i](e);e=o instanceof nr?o:Array.isArray(o)&&1==o.length&&o[0]instanceof nr?o[0]:hr(t,fr(o),!1)}return e}function dr(e){let t=e.startState,i=t.facet(Jn),s=e;for(let o=i.length-1;o>=0;o--){let n=i[o](e);n&&Object.keys(n).length&&(s=ar(s,lr(t,n,e.changes.newLength),!0))}return s==e?e:nr.create(t,e.changes,e.selection,s.effects,s.annotations,s.scrollIntoView)}nr.time=tr.define(),nr.userEvent=tr.define(),nr.addToHistory=tr.define(),nr.remote=tr.define();const ur=[];function fr(e){return null==e?ur:Array.isArray(e)?e:[e]}var pr=function(e){return e[e.Word=0]="Word",e[e.Space=1]="Space",e[e.Other=2]="Other",e}(pr||(pr={}));const gr=/[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;let mr;try{mr=new RegExp("[\\p{Alphabetic}\\p{Number}_]","u")}catch(Wi){}function vr(e){if(mr)return mr.test(e);for(let t=0;t<e.length;t++){let i=e[t];if(/\w/.test(i)||i>""&&(i.toUpperCase()!=i.toLowerCase()||gr.test(i)))return!0}return!1}function br(e){return t=>{if(!/\S/.test(t))return pr.Space;if(vr(t))return pr.Word;for(let i=0;i<e.length;i++)if(t.indexOf(e[i])>-1)return pr.Word;return pr.Other}}class _r{constructor(e,t,i,s,o,n){this.config=e,this.doc=t,this.selection=i,this.values=s,this.status=e.statusTemplate.slice(),this.computeSlot=o,n&&(n._state=this);for(let e=0;e<this.config.dynamicSlots.length;e++)Fn(this,e<<1);this.computeSlot=null}field(e,t=!0){let i=this.config.address[e.id];if(null!=i)return Fn(this,i),qn(this,i);if(t)throw new RangeError("Field is not present in this state")}update(...e){return hr(this,e,!0)}applyTransaction(e){let t,i=this.config,{base:s,compartments:o}=i;for(let t of e.effects)t.is(Gn.reconfigure)?(i&&(o=new Map,i.compartments.forEach((e,t)=>o.set(t,e)),i=null),o.set(t.value.compartment,t.value.extension)):t.is(or.reconfigure)?(i=null,s=t.value):t.is(or.appendConfig)&&(i=null,s=fr(s).concat(t.value));if(i)t=e.startState.values.slice();else{i=Un.resolve(s,o,this),t=new _r(i,this.doc,this.selection,i.dynamicSlots.map(()=>null),(e,t)=>t.reconfigure(e,this),null).values}let n=e.startState.facet(Yn)?e.newSelection:e.newSelection.asSingle();new _r(i,e.newDoc,n,t,(t,i)=>i.update(t,e),e)}replaceSelection(e){return"string"==typeof e&&(e=this.toText(e)),this.changeByRange(t=>({changes:{from:t.from,to:t.to,insert:e},range:An.cursor(t.from+e.length)}))}changeByRange(e){let t=this.selection,i=e(t.ranges[0]),s=this.changes(i.changes),o=[i.range],n=fr(i.effects);for(let i=1;i<t.ranges.length;i++){let r=e(t.ranges[i]),a=this.changes(r.changes),l=a.map(s);for(let e=0;e<i;e++)o[e]=o[e].map(l);let h=s.mapDesc(a,!0);o.push(r.range.map(h)),s=s.compose(l),n=or.mapEffects(n,l).concat(or.mapEffects(fr(r.effects),h))}return{changes:s,selection:An.create(o,t.mainIndex),effects:n}}changes(e=[]){return e instanceof _n?e:_n.of(e,this.doc.length,this.facet(_r.lineSeparator))}toText(e){return Zo.of(e.split(this.facet(_r.lineSeparator)||mn))}sliceDoc(e=0,t=this.doc.length){return this.doc.sliceString(e,t,this.lineBreak)}facet(e){let t=this.config.address[e.id];return null==t?e.default:(Fn(this,t),qn(this,t))}toJSON(e){let t={doc:this.sliceDoc(),selection:this.selection.toJSON()};if(e)for(let i in e){let s=e[i];s instanceof Bn&&null!=this.config.address[s.id]&&(t[i]=s.spec.toJSON(this.field(e[i]),this))}return t}static fromJSON(e,t={},i){if(!e||"string"!=typeof e.doc)throw new RangeError("Invalid JSON representation for EditorState");let s=[];if(i)for(let t in i)if(Object.prototype.hasOwnProperty.call(e,t)){let o=i[t],n=e[t];s.push(o.init(e=>o.spec.fromJSON(n,e)))}return _r.create({doc:e.doc,selection:An.fromJSON(e.selection),extensions:t.extensions?s.concat([t.extensions]):s})}static create(e={}){let t=Un.resolve(e.extensions||[],new Map),i=e.doc instanceof Zo?e.doc:Zo.of((e.doc||"").split(t.staticFacet(_r.lineSeparator)||mn)),s=e.selection?e.selection instanceof An?e.selection:An.single(e.selection.anchor,e.selection.head):An.single(0);return Pn(s,i.length),t.staticFacet(Yn)||(s=s.asSingle()),new _r(t,i,s,t.dynamicSlots.map(()=>null),(e,t)=>t.create(e),null)}get tabSize(){return this.facet(_r.tabSize)}get lineBreak(){return this.facet(_r.lineSeparator)||"\n"}get readOnly(){return this.facet(er)}phrase(e,...t){for(let t of this.facet(_r.phrases))if(Object.prototype.hasOwnProperty.call(t,e)){e=t[e];break}return t.length&&(e=e.replace(/\$(\$|\d*)/g,(e,i)=>{if("$"==i)return"$";let s=+(i||1);return!s||s>t.length?e:t[s-1]})),e}languageDataAt(e,t,i=-1){let s=[];for(let o of this.facet(Qn))for(let n of o(this,t,i))Object.prototype.hasOwnProperty.call(n,e)&&s.push(n[e]);return s}charCategorizer(e){let t=this.languageDataAt("wordChars",e);return br(t.length?t[0]:"")}wordAt(e){let{text:t,from:i,length:s}=this.doc.lineAt(e),o=this.charCategorizer(e),n=e-i,r=e-i;for(;n>0;){let e=cn(t,n,!1);if(o(t.slice(e,n))!=pr.Word)break;n=e}for(;r<s;){let e=cn(t,r);if(o(t.slice(r,e))!=pr.Word)break;r=e}return n==r?null:An.range(n+i,r+i)}}function wr(e,t,i={}){let s={};for(let t of e)for(let e of Object.keys(t)){let o=t[e],n=s[e];if(void 0===n)s[e]=o;else if(n===o||void 0===o);else{if(!Object.hasOwnProperty.call(i,e))throw new Error("Config merge conflict for field "+e);s[e]=i[e](n,o)}}for(let e in t)void 0===s[e]&&(s[e]=t[e]);return s}_r.allowMultipleSelections=Yn,_r.tabSize=Mn.define({combine:e=>e.length?e[0]:4}),_r.lineSeparator=Xn,_r.readOnly=er,_r.phrases=Mn.define({compare(e,t){let i=Object.keys(e),s=Object.keys(t);return i.length==s.length&&i.every(i=>e[i]==t[i])}}),_r.languageData=Qn,_r.changeFilter=Kn,_r.transactionFilter=Zn,_r.transactionExtender=Jn,Gn.reconfigure=or.define();class yr{eq(e){return this==e}range(e,t=e){return kr.create(e,t,this)}}function xr(e,t){return e==t||e.constructor==t.constructor&&e.eq(t)}yr.prototype.startSide=yr.prototype.endSide=0,yr.prototype.point=!1,yr.prototype.mapMode=vn.TrackDel;let kr=class e{constructor(e,t,i){this.from=e,this.to=t,this.value=i}static create(t,i,s){return new e(t,i,s)}};function Cr(e,t){return e.from-t.from||e.value.startSide-t.value.startSide}class Sr{constructor(e,t,i,s){this.from=e,this.to=t,this.value=i,this.maxPoint=s}get length(){return this.to[this.to.length-1]}findIndex(e,t,i,s=0){let o=i?this.to:this.from;for(let n=s,r=o.length;;){if(n==r)return n;let s=n+r>>1,a=o[s]-e||(i?this.value[s].endSide:this.value[s].startSide)-t;if(s==n)return a>=0?n:r;a>=0?r=s:n=s+1}}between(e,t,i,s){for(let o=this.findIndex(t,-1e9,!0),n=this.findIndex(i,1e9,!1,o);o<n;o++)if(!1===s(this.from[o]+e,this.to[o]+e,this.value[o]))return!1}map(e,t){let i=[],s=[],o=[],n=-1,r=-1;for(let a=0;a<this.value.length;a++){let l,h,c=this.value[a],d=this.from[a]+e,u=this.to[a]+e;if(d==u){let e=t.mapPos(d,c.startSide,c.mapMode);if(null==e)continue;if(l=h=e,c.startSide!=c.endSide&&(h=t.mapPos(d,c.endSide),h<l))continue}else if(l=t.mapPos(d,c.startSide),h=t.mapPos(u,c.endSide),l>h||l==h&&c.startSide>0&&c.endSide<=0)continue;(h-l||c.endSide-c.startSide)<0||(n<0&&(n=l),c.point&&(r=Math.max(r,h-l)),i.push(c),s.push(l-n),o.push(h-n))}return{mapped:i.length?new Sr(s,o,i,r):null,pos:n}}}class Or{constructor(e,t,i,s){this.chunkPos=e,this.chunk=t,this.nextLayer=i,this.maxPoint=s}static create(e,t,i,s){return new Or(e,t,i,s)}get length(){let e=this.chunk.length-1;return e<0?0:Math.max(this.chunkEnd(e),this.nextLayer.length)}get size(){if(this.isEmpty)return 0;let e=this.nextLayer.size;for(let t of this.chunk)e+=t.value.length;return e}chunkEnd(e){return this.chunkPos[e]+this.chunk[e].length}update(e){let{add:t=[],sort:i=!1,filterFrom:s=0,filterTo:o=this.length}=e,n=e.filter;if(0==t.length&&!n)return this;if(i&&(t=t.slice().sort(Cr)),this.isEmpty)return t.length?Or.of(t):this;let r=new Mr(this,null,-1).goto(0),a=0,l=[],h=new Pr;for(;r.value||a<t.length;)if(a<t.length&&(r.from-t[a].from||r.startSide-t[a].value.startSide)>=0){let e=t[a++];h.addInner(e.from,e.to,e.value)||l.push(e)}else 1==r.rangeIndex&&r.chunkIndex<this.chunk.length&&(a==t.length||this.chunkEnd(r.chunkIndex)<t[a].from)&&(!n||s>this.chunkEnd(r.chunkIndex)||o<this.chunkPos[r.chunkIndex])&&h.addChunk(this.chunkPos[r.chunkIndex],this.chunk[r.chunkIndex])?r.nextChunk():((!n||s>r.to||o<r.from||n(r.from,r.to,r.value))&&(h.addInner(r.from,r.to,r.value)||l.push(kr.create(r.from,r.to,r.value))),r.next());return h.finishInner(this.nextLayer.isEmpty&&!l.length?Or.empty:this.nextLayer.update({add:l,filter:n,filterFrom:s,filterTo:o}))}map(e){if(e.empty||this.isEmpty)return this;let t=[],i=[],s=-1;for(let o=0;o<this.chunk.length;o++){let n=this.chunkPos[o],r=this.chunk[o],a=e.touchesRange(n,n+r.length);if(!1===a)s=Math.max(s,r.maxPoint),t.push(r),i.push(e.mapPos(n));else if(!0===a){let{mapped:o,pos:a}=r.map(n,e);o&&(s=Math.max(s,o.maxPoint),t.push(o),i.push(a))}}let o=this.nextLayer.map(e);return 0==t.length?o:new Or(i,t,o||Or.empty,s)}between(e,t,i){if(!this.isEmpty){for(let s=0;s<this.chunk.length;s++){let o=this.chunkPos[s],n=this.chunk[s];if(t>=o&&e<=o+n.length&&!1===n.between(o,e-o,t-o,i))return}this.nextLayer.between(e,t,i)}}iter(e=0){return $r.from([this]).goto(e)}get isEmpty(){return this.nextLayer==this}static iter(e,t=0){return $r.from(e).goto(t)}static compare(e,t,i,s,o=-1){let n=e.filter(e=>e.maxPoint>0||!e.isEmpty&&e.maxPoint>=o),r=t.filter(e=>e.maxPoint>0||!e.isEmpty&&e.maxPoint>=o),a=Tr(n,r,i),l=new Rr(n,a,o),h=new Rr(r,a,o);i.iterGaps((e,t,i)=>Er(l,e,h,t,i,s)),i.empty&&0==i.length&&Er(l,0,h,0,0,s)}static eq(e,t,i=0,s){null==s&&(s=999999999);let o=e.filter(e=>!e.isEmpty&&t.indexOf(e)<0),n=t.filter(t=>!t.isEmpty&&e.indexOf(t)<0);if(o.length!=n.length)return!1;if(!o.length)return!0;let r=Tr(o,n),a=new Rr(o,r,0).goto(i),l=new Rr(n,r,0).goto(i);for(;;){if(a.to!=l.to||!Dr(a.active,l.active)||a.point&&(!l.point||!xr(a.point,l.point)))return!1;if(a.to>s)return!0;a.next(),l.next()}}static spans(e,t,i,s,o=-1){let n=new Rr(e,null,o).goto(t),r=t,a=n.openStart;for(;;){let e=Math.min(n.to,i);if(n.point){let i=n.activeForPoint(n.to),o=n.pointFrom<t?i.length+1:n.point.startSide<0?i.length:Math.min(i.length,a);s.point(r,e,n.point,i,o,n.pointRank),a=Math.min(n.openEnd(e),i.length)}else e>r&&(s.span(r,e,n.active,a),a=n.openEnd(e));if(n.to>i)return a+(n.point&&n.to>i?1:0);r=n.to,n.next()}}static of(e,t=!1){let i=new Pr;for(let s of e instanceof kr?[e]:t?Ar(e):e)i.add(s.from,s.to,s.value);return i.finish()}static join(e){if(!e.length)return Or.empty;let t=e[e.length-1];for(let i=e.length-2;i>=0;i--)for(let s=e[i];s!=Or.empty;s=s.nextLayer)t=new Or(s.chunkPos,s.chunk,t,Math.max(s.maxPoint,t.maxPoint));return t}}function Ar(e){if(e.length>1)for(let t=e[0],i=1;i<e.length;i++){let s=e[i];if(Cr(t,s)>0)return e.slice().sort(Cr);t=s}return e}Or.empty=new Or([],[],null,-1),Or.empty.nextLayer=Or.empty;class Pr{finishChunk(e){this.chunks.push(new Sr(this.from,this.to,this.value,this.maxPoint)),this.chunkPos.push(this.chunkStart),this.chunkStart=-1,this.setMaxPoint=Math.max(this.setMaxPoint,this.maxPoint),this.maxPoint=-1,e&&(this.from=[],this.to=[],this.value=[])}constructor(){this.chunks=[],this.chunkPos=[],this.chunkStart=-1,this.last=null,this.lastFrom=-1e9,this.lastTo=-1e9,this.from=[],this.to=[],this.value=[],this.maxPoint=-1,this.setMaxPoint=-1,this.nextLayer=null}add(e,t,i){this.addInner(e,t,i)||(this.nextLayer||(this.nextLayer=new Pr)).add(e,t,i)}addInner(e,t,i){let s=e-this.lastTo||i.startSide-this.last.endSide;if(s<=0&&(e-this.lastFrom||i.startSide-this.last.startSide)<0)throw new Error("Ranges must be added sorted by `from` position and `startSide`");return!(s<0)&&(250==this.from.length&&this.finishChunk(!0),this.chunkStart<0&&(this.chunkStart=e),this.from.push(e-this.chunkStart),this.to.push(t-this.chunkStart),this.last=i,this.lastFrom=e,this.lastTo=t,this.value.push(i),i.point&&(this.maxPoint=Math.max(this.maxPoint,t-e)),!0)}addChunk(e,t){if((e-this.lastTo||t.value[0].startSide-this.last.endSide)<0)return!1;this.from.length&&this.finishChunk(!0),this.setMaxPoint=Math.max(this.setMaxPoint,t.maxPoint),this.chunks.push(t),this.chunkPos.push(e);let i=t.value.length-1;return this.last=t.value[i],this.lastFrom=t.from[i]+e,this.lastTo=t.to[i]+e,!0}finish(){return this.finishInner(Or.empty)}finishInner(e){if(this.from.length&&this.finishChunk(!1),0==this.chunks.length)return e;let t=Or.create(this.chunkPos,this.chunks,this.nextLayer?this.nextLayer.finishInner(e):e,this.setMaxPoint);return this.from=null,t}}function Tr(e,t,i){let s=new Map;for(let t of e)for(let e=0;e<t.chunk.length;e++)t.chunk[e].maxPoint<=0&&s.set(t.chunk[e],t.chunkPos[e]);let o=new Set;for(let e of t)for(let t=0;t<e.chunk.length;t++){let n=s.get(e.chunk[t]);null==n||(i?i.mapPos(n):n)!=e.chunkPos[t]||(null==i?void 0:i.touchesRange(n,n+e.chunk[t].length))||o.add(e.chunk[t])}return o}class Mr{constructor(e,t,i,s=0){this.layer=e,this.skip=t,this.minPoint=i,this.rank=s}get startSide(){return this.value?this.value.startSide:0}get endSide(){return this.value?this.value.endSide:0}goto(e,t=-1e9){return this.chunkIndex=this.rangeIndex=0,this.gotoInner(e,t,!1),this}gotoInner(e,t,i){for(;this.chunkIndex<this.layer.chunk.length;){let t=this.layer.chunk[this.chunkIndex];if(!(this.skip&&this.skip.has(t)||this.layer.chunkEnd(this.chunkIndex)<e||t.maxPoint<this.minPoint))break;this.chunkIndex++,i=!1}if(this.chunkIndex<this.layer.chunk.length){let s=this.layer.chunk[this.chunkIndex].findIndex(e-this.layer.chunkPos[this.chunkIndex],t,!0);(!i||this.rangeIndex<s)&&this.setRangeIndex(s)}this.next()}forward(e,t){(this.to-e||this.endSide-t)<0&&this.gotoInner(e,t,!0)}next(){for(;;){if(this.chunkIndex==this.layer.chunk.length){this.from=this.to=1e9,this.value=null;break}{let e=this.layer.chunkPos[this.chunkIndex],t=this.layer.chunk[this.chunkIndex],i=e+t.from[this.rangeIndex];if(this.from=i,this.to=e+t.to[this.rangeIndex],this.value=t.value[this.rangeIndex],this.setRangeIndex(this.rangeIndex+1),this.minPoint<0||this.value.point&&this.to-this.from>=this.minPoint)break}}}setRangeIndex(e){if(e==this.layer.chunk[this.chunkIndex].value.length){if(this.chunkIndex++,this.skip)for(;this.chunkIndex<this.layer.chunk.length&&this.skip.has(this.layer.chunk[this.chunkIndex]);)this.chunkIndex++;this.rangeIndex=0}else this.rangeIndex=e}nextChunk(){this.chunkIndex++,this.rangeIndex=0,this.next()}compare(e){return this.from-e.from||this.startSide-e.startSide||this.rank-e.rank||this.to-e.to||this.endSide-e.endSide}}class $r{constructor(e){this.heap=e}static from(e,t=null,i=-1){let s=[];for(let o=0;o<e.length;o++)for(let n=e[o];!n.isEmpty;n=n.nextLayer)n.maxPoint>=i&&s.push(new Mr(n,t,i,o));return 1==s.length?s[0]:new $r(s)}get startSide(){return this.value?this.value.startSide:0}goto(e,t=-1e9){for(let i of this.heap)i.goto(e,t);for(let e=this.heap.length>>1;e>=0;e--)Ir(this.heap,e);return this.next(),this}forward(e,t){for(let i of this.heap)i.forward(e,t);for(let e=this.heap.length>>1;e>=0;e--)Ir(this.heap,e);(this.to-e||this.value.endSide-t)<0&&this.next()}next(){if(0==this.heap.length)this.from=this.to=1e9,this.value=null,this.rank=-1;else{let e=this.heap[0];this.from=e.from,this.to=e.to,this.value=e.value,this.rank=e.rank,e.value&&e.next(),Ir(this.heap,0)}}}function Ir(e,t){for(let i=e[t];;){let s=1+(t<<1);if(s>=e.length)break;let o=e[s];if(s+1<e.length&&o.compare(e[s+1])>=0&&(o=e[s+1],s++),i.compare(o)<0)break;e[s]=i,e[t]=o,t=s}}class Rr{constructor(e,t,i){this.minPoint=i,this.active=[],this.activeTo=[],this.activeRank=[],this.minActive=-1,this.point=null,this.pointFrom=0,this.pointRank=0,this.to=-1e9,this.endSide=0,this.openStart=-1,this.cursor=$r.from(e,t,i)}goto(e,t=-1e9){return this.cursor.goto(e,t),this.active.length=this.activeTo.length=this.activeRank.length=0,this.minActive=-1,this.to=e,this.endSide=t,this.openStart=-1,this.next(),this}forward(e,t){for(;this.minActive>-1&&(this.activeTo[this.minActive]-e||this.active[this.minActive].endSide-t)<0;)this.removeActive(this.minActive);this.cursor.forward(e,t)}removeActive(e){Lr(this.active,e),Lr(this.activeTo,e),Lr(this.activeRank,e),this.minActive=Nr(this.active,this.activeTo)}addActive(e){let t=0,{value:i,to:s,rank:o}=this.cursor;for(;t<this.activeRank.length&&(o-this.activeRank[t]||s-this.activeTo[t])>0;)t++;Br(this.active,t,i),Br(this.activeTo,t,s),Br(this.activeRank,t,o),e&&Br(e,t,this.cursor.from),this.minActive=Nr(this.active,this.activeTo)}next(){let e=this.to,t=this.point;this.point=null;let i=this.openStart<0?[]:null;for(;;){let s=this.minActive;if(s>-1&&(this.activeTo[s]-this.cursor.from||this.active[s].endSide-this.cursor.startSide)<0){if(this.activeTo[s]>e){this.to=this.activeTo[s],this.endSide=this.active[s].endSide;break}this.removeActive(s),i&&Lr(i,s)}else{if(!this.cursor.value){this.to=this.endSide=1e9;break}if(this.cursor.from>e){this.to=this.cursor.from,this.endSide=this.cursor.startSide;break}{let e=this.cursor.value;if(e.point){if(!(t&&this.cursor.to==this.to&&this.cursor.from<this.cursor.to)){this.point=e,this.pointFrom=this.cursor.from,this.pointRank=this.cursor.rank,this.to=this.cursor.to,this.endSide=e.endSide,this.cursor.next(),this.forward(this.to,this.endSide);break}this.cursor.next()}else this.addActive(i),this.cursor.next()}}}if(i){this.openStart=0;for(let t=i.length-1;t>=0&&i[t]<e;t--)this.openStart++}}activeForPoint(e){if(!this.active.length)return this.active;let t=[];for(let i=this.active.length-1;i>=0&&!(this.activeRank[i]<this.pointRank);i--)(this.activeTo[i]>e||this.activeTo[i]==e&&this.active[i].endSide>=this.point.endSide)&&t.push(this.active[i]);return t.reverse()}openEnd(e){let t=0;for(let i=this.activeTo.length-1;i>=0&&this.activeTo[i]>e;i--)t++;return t}}function Er(e,t,i,s,o,n){e.goto(t),i.goto(s);let r=s+o,a=s,l=s-t,h=!!n.boundChange;for(let t=!1;;){let s=e.to+l-i.to,o=s||e.endSide-i.endSide,c=o<0?e.to+l:i.to,d=Math.min(c,r);if(e.point||i.point?(e.point&&i.point&&xr(e.point,i.point)&&Dr(e.activeForPoint(e.to),i.activeForPoint(i.to))||n.comparePoint(a,d,e.point,i.point),t=!1):(t&&n.boundChange(a),d>a&&!Dr(e.active,i.active)&&n.compareRange(a,d,e.active,i.active),h&&d<r&&(s||e.openEnd(c)!=i.openEnd(c))&&(t=!0)),c>r)break;a=c,o<=0&&e.next(),o>=0&&i.next()}}function Dr(e,t){if(e.length!=t.length)return!1;for(let i=0;i<e.length;i++)if(e[i]!=t[i]&&!xr(e[i],t[i]))return!1;return!0}function Lr(e,t){for(let i=t,s=e.length-1;i<s;i++)e[i]=e[i+1];e.pop()}function Br(e,t,i){for(let i=e.length-1;i>=t;i--)e[i+1]=e[i];e[t]=i}function Nr(e,t){let i=-1,s=1e9;for(let o=0;o<t.length;o++)(t[o]-s||e[o].endSide-e[i].endSide)<0&&(i=o,s=t[o]);return i}function zr(e,t,i=e.length){let s=0;for(let o=0;o<i&&o<e.length;)9==e.charCodeAt(o)?(s+=t-s%t,o++):(s++,o=cn(e,o));return s}function Hr(e,t,i,s){for(let s=0,o=0;;){if(o>=t)return s;if(s==e.length)break;o+=9==e.charCodeAt(s)?i-o%i:1,s=cn(e,s)}return e.length}const Vr="ͼ",Gr="undefined"==typeof Symbol?"__ͼ":Symbol.for(Vr),Wr="undefined"==typeof Symbol?"__styleSet"+Math.floor(1e8*Math.random()):Symbol("styleSet"),Ur="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof window?window:{};class jr{constructor(e,t){this.rules=[];let{finish:i}=t||{};function s(e){return/^@/.test(e)?[e]:e.split(/,\s*/)}function o(e,t,n,r){let a=[],l=/^@(\w+)\b/.exec(e[0]),h=l&&"keyframes"==l[1];if(l&&null==t)return n.push(e[0]+";");for(let i in t){let r=t[i];if(/&/.test(i))o(i.split(/,\s*/).map(t=>e.map(e=>t.replace(/&/,e))).reduce((e,t)=>e.concat(t)),r,n);else if(r&&"object"==typeof r){if(!l)throw new RangeError("The value of a property ("+i+") should be a primitive value.");o(s(i),r,a,h)}else null!=r&&a.push(i.replace(/_.*/,"").replace(/[A-Z]/g,e=>"-"+e.toLowerCase())+": "+r+";")}(a.length||h)&&n.push((!i||l||r?e:e.map(i)).join(", ")+" {"+a.join(" ")+"}")}for(let t in e)o(s(t),e[t],this.rules)}getRules(){return this.rules.join("\n")}static newName(){let e=Ur[Gr]||1;return Ur[Gr]=e+1,Vr+e.toString(36)}static mount(e,t,i){let s=e[Wr],o=i&&i.nonce;s?o&&s.setNonce(o):s=new qr(e,o),s.mount(Array.isArray(t)?t:[t],e)}}let Fr=new Map;class qr{constructor(e,t){let i=e.ownerDocument||e,s=i.defaultView;if(!e.head&&e.adoptedStyleSheets&&s.CSSStyleSheet){let t=Fr.get(i);if(t)return e[Wr]=t;this.sheet=new s.CSSStyleSheet,Fr.set(i,this)}else this.styleTag=i.createElement("style"),t&&this.styleTag.setAttribute("nonce",t);this.modules=[],e[Wr]=this}mount(e,t){let i=this.sheet,s=0,o=0;for(let t=0;t<e.length;t++){let n=e[t],r=this.modules.indexOf(n);if(r<o&&r>-1&&(this.modules.splice(r,1),o--,r=-1),-1==r){if(this.modules.splice(o++,0,n),i)for(let e=0;e<n.rules.length;e++)i.insertRule(n.rules[e],s++)}else{for(;o<r;)s+=this.modules[o++].rules.length;s+=n.rules.length,o++}}if(i)t.adoptedStyleSheets.indexOf(this.sheet)<0&&(t.adoptedStyleSheets=[this.sheet,...t.adoptedStyleSheets]);else{let e="";for(let t=0;t<this.modules.length;t++)e+=this.modules[t].getRules()+"\n";this.styleTag.textContent=e;let i=t.head||t;this.styleTag.parentNode!=i&&i.insertBefore(this.styleTag,i.firstChild)}}setNonce(e){this.styleTag&&this.styleTag.getAttribute("nonce")!=e&&this.styleTag.setAttribute("nonce",e)}}for(var Qr={8:"Backspace",9:"Tab",10:"Enter",12:"NumLock",13:"Enter",16:"Shift",17:"Control",18:"Alt",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",44:"PrintScreen",45:"Insert",46:"Delete",59:";",61:"=",91:"Meta",92:"Meta",106:"*",107:"+",108:",",109:"-",110:".",111:"/",144:"NumLock",145:"ScrollLock",160:"Shift",161:"Shift",162:"Control",163:"Control",164:"Alt",165:"Alt",173:"-",186:";",187:"=",188:",",189:"-",190:".",191:"/",192:"`",219:"[",220:"\\",221:"]",222:"'"},Yr={48:")",49:"!",50:"@",51:"#",52:"$",53:"%",54:"^",55:"&",56:"*",57:"(",59:":",61:"+",173:"_",186:":",187:"+",188:"<",189:"_",190:">",191:"?",192:"~",219:"{",220:"|",221:"}",222:'"'},Xr="undefined"!=typeof navigator&&/Mac/.test(navigator.platform),Kr="undefined"!=typeof navigator&&/MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent),Zr=0;Zr<10;Zr++)Qr[48+Zr]=Qr[96+Zr]=String(Zr);for(Zr=1;Zr<=24;Zr++)Qr[Zr+111]="F"+Zr;for(Zr=65;Zr<=90;Zr++)Qr[Zr]=String.fromCharCode(Zr+32),Yr[Zr]=String.fromCharCode(Zr);for(var Jr in Qr)Yr.hasOwnProperty(Jr)||(Yr[Jr]=Qr[Jr]);function ea(e){var t=!(Xr&&e.metaKey&&e.shiftKey&&!e.ctrlKey&&!e.altKey||Kr&&e.shiftKey&&e.key&&1==e.key.length||"Unidentified"==e.key)&&e.key||(e.shiftKey?Yr:Qr)[e.keyCode]||e.key||"Unidentified";return"Esc"==t&&(t="Escape"),"Del"==t&&(t="Delete"),"Left"==t&&(t="ArrowLeft"),"Up"==t&&(t="ArrowUp"),"Right"==t&&(t="ArrowRight"),"Down"==t&&(t="ArrowDown"),t}function ta(){var e=arguments[0];"string"==typeof e&&(e=document.createElement(e));var t=1,i=arguments[1];if(i&&"object"==typeof i&&null==i.nodeType&&!Array.isArray(i)){for(var s in i)if(Object.prototype.hasOwnProperty.call(i,s)){var o=i[s];"string"==typeof o?e.setAttribute(s,o):null!=o&&(e[s]=o)}t++}for(;t<arguments.length;t++)ia(e,arguments[t]);return e}function ia(e,t){if("string"==typeof t)e.appendChild(document.createTextNode(t));else if(null==t);else if(null!=t.nodeType)e.appendChild(t);else{if(!Array.isArray(t))throw new RangeError("Unsupported child node: "+t);for(var i=0;i<t.length;i++)ia(e,t[i])}}let sa="undefined"!=typeof navigator?navigator:{userAgent:"",vendor:"",platform:""},oa="undefined"!=typeof document?document:{documentElement:{style:{}}};const na=/Edge\/(\d+)/.exec(sa.userAgent),ra=/MSIE \d/.test(sa.userAgent),aa=/Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(sa.userAgent),la=!!(ra||aa||na),ha=!la&&/gecko\/(\d+)/i.test(sa.userAgent),ca=!la&&/Chrome\/(\d+)/.exec(sa.userAgent),da="webkitFontSmoothing"in oa.documentElement.style,ua=!la&&/Apple Computer/.test(sa.vendor),fa=ua&&(/Mobile\/\w+/.test(sa.userAgent)||sa.maxTouchPoints>2);var pa={mac:fa||/Mac/.test(sa.platform),windows:/Win/.test(sa.platform),linux:/Linux|X11/.test(sa.platform),ie:la,ie_version:ra?oa.documentMode||6:aa?+aa[1]:na?+na[1]:0,gecko:ha,gecko_version:ha?+(/Firefox\/(\d+)/.exec(sa.userAgent)||[0,0])[1]:0,chrome:!!ca,chrome_version:ca?+ca[1]:0,ios:fa,android:/Android\b/.test(sa.userAgent),webkit:da,webkit_version:da?+(/\bAppleWebKit\/(\d+)/.exec(sa.userAgent)||[0,0])[1]:0,safari:ua,safari_version:ua?+(/\bVersion\/(\d+(\.\d+)?)/.exec(sa.userAgent)||[0,0])[1]:0,tabSize:null!=oa.documentElement.style.tabSize?"tab-size":"-moz-tab-size"};function ga(e,t){for(let i in e)"class"==i&&t.class?t.class+=" "+e.class:"style"==i&&t.style?t.style+=";"+e.style:t[i]=e[i];return t}const ma=Object.create(null);function va(e,t,i){if(e==t)return!0;e||(e=ma),t||(t=ma);let s=Object.keys(e),o=Object.keys(t);if(s.length-0!=o.length-0)return!1;for(let n of s)if(n!=i&&(-1==o.indexOf(n)||e[n]!==t[n]))return!1;return!0}function ba(e,t){for(let i=e.attributes.length-1;i>=0;i--){let s=e.attributes[i].name;null==t[s]&&e.removeAttribute(s)}for(let i in t){let s=t[i];"style"==i?e.style.cssText=s:e.getAttribute(i)!=s&&e.setAttribute(i,s)}}function _a(e,t,i){let s=!1;if(t)for(let o in t)i&&o in i||(s=!0,"style"==o?e.style.cssText="":e.removeAttribute(o));if(i)for(let o in i)t&&t[o]==i[o]||(s=!0,"style"==o?e.style.cssText=i[o]:e.setAttribute(o,i[o]));return s}function wa(e){let t=Object.create(null);for(let i=0;i<e.attributes.length;i++){let s=e.attributes[i];t[s.name]=s.value}return t}class ya{eq(e){return!1}updateDOM(e,t,i){return!1}compare(e){return this==e||this.constructor==e.constructor&&this.eq(e)}get estimatedHeight(){return-1}get lineBreaks(){return 0}ignoreEvent(e){return!0}coordsAt(e,t,i){return null}get isHidden(){return!1}get editable(){return!1}destroy(e){}}var xa=function(e){return e[e.Text=0]="Text",e[e.WidgetBefore=1]="WidgetBefore",e[e.WidgetAfter=2]="WidgetAfter",e[e.WidgetRange=3]="WidgetRange",e}(xa||(xa={}));class ka extends yr{constructor(e,t,i,s){super(),this.startSide=e,this.endSide=t,this.widget=i,this.spec=s}get heightRelevant(){return!1}static mark(e){return new Ca(e)}static widget(e){let t=Math.max(-1e4,Math.min(1e4,e.side||0)),i=!!e.block;return t+=i&&!e.inlineOrder?t>0?3e8:-4e8:t>0?1e8:-1e8,new Oa(e,t,t,i,e.widget||null,!1)}static replace(e){let t,i,s=!!e.block;if(e.isBlockGap)t=-5e8,i=4e8;else{let{start:o,end:n}=Aa(e,s);t=(o?s?-3e8:-1:5e8)-1,i=1+(n?s?2e8:1:-6e8)}return new Oa(e,t,i,s,e.widget||null,!0)}static line(e){return new Sa(e)}static set(e,t=!1){return Or.of(e,t)}hasHeight(){return!!this.widget&&this.widget.estimatedHeight>-1}}ka.none=Or.empty;class Ca extends ka{constructor(e){let{start:t,end:i}=Aa(e);super(t?-1:5e8,i?1:-6e8,null,e),this.tagName=e.tagName||"span",this.attrs=e.class&&e.attributes?ga(e.attributes,{class:e.class}):e.class?{class:e.class}:e.attributes||ma}eq(e){return this==e||e instanceof Ca&&this.tagName==e.tagName&&va(this.attrs,e.attrs)}range(e,t=e){if(e>=t)throw new RangeError("Mark decorations may not be empty");return super.range(e,t)}}Ca.prototype.point=!1;class Sa extends ka{constructor(e){super(-2e8,-2e8,null,e)}eq(e){return e instanceof Sa&&this.spec.class==e.spec.class&&va(this.spec.attributes,e.spec.attributes)}range(e,t=e){if(t!=e)throw new RangeError("Line decoration ranges must be zero-length");return super.range(e,t)}}Sa.prototype.mapMode=vn.TrackBefore,Sa.prototype.point=!0;class Oa extends ka{constructor(e,t,i,s,o,n){super(t,i,o,e),this.block=s,this.isReplace=n,this.mapMode=s?t<=0?vn.TrackBefore:vn.TrackAfter:vn.TrackDel}get type(){return this.startSide!=this.endSide?xa.WidgetRange:this.startSide<=0?xa.WidgetBefore:xa.WidgetAfter}get heightRelevant(){return this.block||!!this.widget&&(this.widget.estimatedHeight>=5||this.widget.lineBreaks>0)}eq(e){return e instanceof Oa&&Pa(this.widget,e.widget)&&this.block==e.block&&this.startSide==e.startSide&&this.endSide==e.endSide}range(e,t=e){if(this.isReplace&&(e>t||e==t&&this.startSide>0&&this.endSide<=0))throw new RangeError("Invalid range for replacement decoration");if(!this.isReplace&&t!=e)throw new RangeError("Widget decorations can only have zero-length ranges");return super.range(e,t)}}function Aa(e,t=!1){let{inclusiveStart:i,inclusiveEnd:s}=e;return null==i&&(i=e.inclusive),null==s&&(s=e.inclusive),{start:null!=i?i:t,end:null!=s?s:t}}function Pa(e,t){return e==t||!!(e&&t&&e.compare(t))}function Ta(e,t,i,s=0){let o=i.length-1;o>=0&&i[o]+s>=e?i[o]=Math.max(i[o],t):i.push(e,t)}Oa.prototype.point=!0;class Ma extends yr{constructor(e,t,i){super(),this.tagName=e,this.attributes=t,this.rank=i}eq(e){return e==this||e instanceof Ma&&this.tagName==e.tagName&&va(this.attributes,e.attributes)}static create(e){return new Ma(e.tagName,e.attributes||ma,null==e.rank?50:Math.max(0,Math.min(e.rank,100)))}static set(e,t=!1){return Or.of(e,t)}}function $a(e){let t;return t=11==e.nodeType?e.getSelection?e:e.ownerDocument:e,t.getSelection()}function Ia(e,t){return!!t&&(e==t||e.contains(1!=t.nodeType?t.parentNode:t))}function Ra(e,t){if(!t.anchorNode)return!1;try{return Ia(e,t.anchorNode)}catch(e){return!1}}function Ea(e){return 3==e.nodeType?Ka(e,0,e.nodeValue.length).getClientRects():1==e.nodeType?e.getClientRects():[]}function Da(e,t,i,s){return!!i&&(Na(e,t,i,s,-1)||Na(e,t,i,s,1))}function La(e){for(var t=0;;t++)if(!(e=e.previousSibling))return t}function Ba(e){return 1==e.nodeType&&/^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(e.nodeName)}function Na(e,t,i,s,o){for(;;){if(e==i&&t==s)return!0;if(t==(o<0?0:za(e))){if("DIV"==e.nodeName)return!1;let i=e.parentNode;if(!i||1!=i.nodeType)return!1;t=La(e)+(o<0?0:1),e=i}else{if(1!=e.nodeType)return!1;if(1==(e=e.childNodes[t+(o<0?-1:0)]).nodeType&&"false"==e.contentEditable)return!1;t=o<0?za(e):0}}}function za(e){return 3==e.nodeType?e.nodeValue.length:e.childNodes.length}function Ha(e,t){let{left:i,right:s}=e;if(i==s)return e;let o=t?i:s;return{left:o,right:o,top:e.top,bottom:e.bottom}}function Va(e){let t=e.visualViewport;return t?{left:0,right:t.width,top:0,bottom:t.height}:{left:0,right:e.innerWidth,top:0,bottom:e.innerHeight}}function Ga(e,t){let i=t.width/e.offsetWidth,s=t.height/e.offsetHeight;return(i>.995&&i<1.005||!isFinite(i)||Math.abs(t.width-e.offsetWidth)<1)&&(i=1),(s>.995&&s<1.005||!isFinite(s)||Math.abs(t.height-e.offsetHeight)<1)&&(s=1),{scaleX:i,scaleY:s}}function Wa(e,t,i,s,o,n,r,a){let l=e.ownerDocument,h=l.defaultView||window;for(let c=e,d=!1;c&&!d;)if(1==c.nodeType){let e,u=c==l.body,f=1,p=1;if(u)e=Va(h);else{if(/^(fixed|sticky)$/.test(getComputedStyle(c).position)&&(d=!0),c.scrollHeight<=c.clientHeight&&c.scrollWidth<=c.clientWidth){c=c.assignedSlot||c.parentNode;continue}let t=c.getBoundingClientRect();({scaleX:f,scaleY:p}=Ga(c,t)),e={left:t.left,right:t.left+c.clientWidth*f,top:t.top,bottom:t.top+c.clientHeight*p}}let g=0,m=0;if("nearest"==o)t.top<e.top+r?(m=t.top-(e.top+r),i>0&&t.bottom>e.bottom+m&&(m=t.bottom-e.bottom+r)):t.bottom>e.bottom-r&&(m=t.bottom-e.bottom+r,i<0&&t.top-m<e.top&&(m=t.top-(e.top+r)));else{let s=t.bottom-t.top,n=e.bottom-e.top;m=("center"==o&&s<=n?t.top+s/2-n/2:"start"==o||"center"==o&&i<0?t.top-r:t.bottom-n+r)-e.top}if("nearest"==s)t.left<e.left+n?(g=t.left-(e.left+n),i>0&&t.right>e.right+g&&(g=t.right-e.right+n)):t.right>e.right-n&&(g=t.right-e.right+n,i<0&&t.left<e.left+g&&(g=t.left-(e.left+n)));else{g=("center"==s?t.left+(t.right-t.left)/2-(e.right-e.left)/2:"start"==s==a?t.left-n:t.right-(e.right-e.left)+n)-e.left}if(g||m)if(u)h.scrollBy(g,m);else{let e=0,i=0;if(m){let e=c.scrollTop;c.scrollTop+=m/p,i=(c.scrollTop-e)*p}if(g){let t=c.scrollLeft;c.scrollLeft+=g/f,e=(c.scrollLeft-t)*f}t={left:t.left-e,top:t.top-i,right:t.right-e,bottom:t.bottom-i},e&&Math.abs(e-g)<1&&(s="nearest"),i&&Math.abs(i-m)<1&&(o="nearest")}if(u)break;(t.top<e.top||t.bottom>e.bottom||t.left<e.left||t.right>e.right)&&(t={left:Math.max(t.left,e.left),right:Math.min(t.right,e.right),top:Math.max(t.top,e.top),bottom:Math.min(t.bottom,e.bottom)}),c=c.assignedSlot||c.parentNode}else{if(11!=c.nodeType)break;c=c.host}}function Ua(e,t=!0){let i=e.ownerDocument,s=null,o=null;for(let n=e.parentNode;n&&(n!=i.body&&(t&&!s||!o));)if(1==n.nodeType)!o&&n.scrollHeight>n.clientHeight&&(o=n),t&&!s&&n.scrollWidth>n.clientWidth&&(s=n),n=n.assignedSlot||n.parentNode;else{if(11!=n.nodeType)break;n=n.host}return{x:s,y:o}}Ma.prototype.startSide=Ma.prototype.endSide=-1;class ja{constructor(){this.anchorNode=null,this.anchorOffset=0,this.focusNode=null,this.focusOffset=0}eq(e){return this.anchorNode==e.anchorNode&&this.anchorOffset==e.anchorOffset&&this.focusNode==e.focusNode&&this.focusOffset==e.focusOffset}setRange(e){let{anchorNode:t,focusNode:i}=e;this.set(t,Math.min(e.anchorOffset,t?za(t):0),i,Math.min(e.focusOffset,i?za(i):0))}set(e,t,i,s){this.anchorNode=e,this.anchorOffset=t,this.focusNode=i,this.focusOffset=s}}function Fa(e){let t=[];for(let i=e;i;i=11==i.nodeType?i.host:i.parentNode)1==i.nodeType&&t.push({node:i,left:i.scrollLeft,top:i.scrollTop});return t}function qa(e,t=!0){for(let{node:i,left:s,top:o}of e)t&&i.scrollTop!=o&&(i.scrollTop=o),i.scrollLeft!=s&&(i.scrollLeft=s)}let Qa,Ya=null;function Xa(e){if(e.setActive)return e.setActive();if(Ya)return e.focus(Ya);let t=Fa(e);e.focus(null==Ya?{get preventScroll(){return Ya={preventScroll:!0},!0}}:void 0),Ya||(Ya=!1,qa(t))}function Ka(e,t,i=t){let s=Qa||(Qa=document.createRange());return s.setEnd(e,i),s.setStart(e,t),s}function Za(e,t,i,s){let o={key:t,code:t,keyCode:i,which:i,cancelable:!0};s&&({altKey:o.altKey,ctrlKey:o.ctrlKey,shiftKey:o.shiftKey,metaKey:o.metaKey}=s);let n=new KeyboardEvent("keydown",o);n.synthetic=!0,e.dispatchEvent(n);let r=new KeyboardEvent("keyup",o);return r.synthetic=!0,e.dispatchEvent(r),n.defaultPrevented||r.defaultPrevented}function Ja(e){for(;e;){if(e&&(9==e.nodeType||11==e.nodeType&&e.host))return e;e=e.assignedSlot||e.parentNode}return null}function el(e,t){let i=t.focusNode,s=t.focusOffset;if(!i||t.anchorNode!=i||t.anchorOffset!=s)return!1;for(s=Math.min(s,za(i));;)if(s){if(1!=i.nodeType)return!1;let e=i.childNodes[s-1];"false"==e.contentEditable?s--:(i=e,s=za(i))}else{if(i==e)return!0;s=La(i),i=i.parentNode}}function tl(e){return e instanceof Window?e.pageYOffset>Math.max(0,e.document.documentElement.scrollHeight-e.innerHeight-4):e.scrollTop>Math.max(1,e.scrollHeight-e.clientHeight-4)}function il(e,t){for(let i=e,s=t;;){if(3==i.nodeType&&s>0)return{node:i,offset:s};if(1==i.nodeType&&s>0){if("false"==i.contentEditable)return null;i=i.childNodes[s-1],s=za(i)}else{if(!i.parentNode||Ba(i))return null;s=La(i),i=i.parentNode}}}function sl(e,t){for(let i=e,s=t;;){if(3==i.nodeType&&s<i.nodeValue.length)return{node:i,offset:s};if(1==i.nodeType&&s<i.childNodes.length){if("false"==i.contentEditable)return null;i=i.childNodes[s],s=0}else{if(!i.parentNode||Ba(i))return null;s=La(i)+1,i=i.parentNode}}}pa.safari&&pa.safari_version>=26&&(Ya=!1);class ol{constructor(e,t,i=!0){this.node=e,this.offset=t,this.precise=i}static before(e,t){return new ol(e.parentNode,La(e),t)}static after(e,t){return new ol(e.parentNode,La(e)+1,t)}}var nl=function(e){return e[e.LTR=0]="LTR",e[e.RTL=1]="RTL",e}(nl||(nl={}));const rl=nl.LTR,al=nl.RTL;function ll(e){let t=[];for(let i=0;i<e.length;i++)t.push(1<<+e[i]);return t}const hl=ll("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),cl=ll("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),dl=Object.create(null),ul=[];for(let e of["()","[]","{}"]){let t=e.charCodeAt(0),i=e.charCodeAt(1);dl[t]=i,dl[i]=-t}function fl(e){return e<=247?hl[e]:1424<=e&&e<=1524?2:1536<=e&&e<=1785?cl[e-1536]:1774<=e&&e<=2220?4:8192<=e&&e<=8204?256:64336<=e&&e<=65023?4:1}const pl=/[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;class gl{get dir(){return this.level%2?al:rl}constructor(e,t,i){this.from=e,this.to=t,this.level=i}side(e,t){return this.dir==t==e?this.to:this.from}forward(e,t){return e==(this.dir==t)}static find(e,t,i,s){let o=-1;for(let n=0;n<e.length;n++){let r=e[n];if(r.from<=t&&r.to>=t){if(r.level==i)return n;(o<0||(0!=s?s<0?r.from<t:r.to>t:e[o].level>r.level))&&(o=n)}}if(o<0)throw new RangeError("Index out of range");return o}}function ml(e,t){if(e.length!=t.length)return!1;for(let i=0;i<e.length;i++){let s=e[i],o=t[i];if(s.from!=o.from||s.to!=o.to||s.direction!=o.direction||!ml(s.inner,o.inner))return!1}return!0}const vl=[];function bl(e,t,i,s,o){for(let n=0;n<=s.length;n++){let r=n?s[n-1].to:t,a=n<s.length?s[n].from:i,l=n?256:o;for(let t=r,i=l,s=l;t<a;t++){let o=fl(e.charCodeAt(t));512==o?o=i:8==o&&4==s&&(o=16),vl[t]=4==o?2:o,7&o&&(s=o),i=o}for(let e=r,t=l,s=l;e<a;e++){let o=vl[e];if(128==o)e<a-1&&t==vl[e+1]&&24&t?o=vl[e]=t:vl[e]=256;else if(64==o){let o=e+1;for(;o<a&&64==vl[o];)o++;let n=e&&8==t||o<i&&8==vl[o]?1==s?1:8:256;for(let t=e;t<o;t++)vl[t]=n;e=o-1}else 8==o&&1==s&&(vl[e]=1);t=o,7&o&&(s=o)}}}function _l(e,t,i,s,o){let n=1==o?2:1;for(let r=0,a=0,l=0;r<=s.length;r++){let h=r?s[r-1].to:t,c=r<s.length?s[r].from:i;for(let t,i,s,r=h;r<c;r++)if(i=dl[t=e.charCodeAt(r)])if(i<0){for(let e=a-3;e>=0;e-=3)if(ul[e+1]==-i){let t=ul[e+2],i=2&t?o:4&t?1&t?n:o:0;i&&(vl[r]=vl[ul[e]]=i),a=e;break}}else{if(189==ul.length)break;ul[a++]=r,ul[a++]=t,ul[a++]=l}else if(2==(s=vl[r])||1==s){let e=s==o;l=e?0:1;for(let t=a-3;t>=0;t-=3){let i=ul[t+2];if(2&i)break;if(e)ul[t+2]|=2;else{if(4&i)break;ul[t+2]|=4}}}}}function wl(e,t,i,s){for(let o=0,n=s;o<=i.length;o++){let r=o?i[o-1].to:e,a=o<i.length?i[o].from:t;for(let l=r;l<a;){let r=vl[l];if(256==r){let r=l+1;for(;;)if(r==a){if(o==i.length)break;r=i[o++].to,a=o<i.length?i[o].from:t}else{if(256!=vl[r])break;r++}let h=1==n,c=h==(1==(r<t?vl[r]:s))?h?1:2:s;for(let t=r,s=o,n=s?i[s-1].to:e;t>l;)t==n&&(t=i[--s].from,n=s?i[s-1].to:e),vl[--t]=c;l=r}else n=r,l++}}}function yl(e,t,i,s,o,n,r){let a=s%2?2:1;if(s%2==o%2)for(let l=t,h=0;l<i;){let t=!0,c=!1;if(h==n.length||l<n[h].from){let e=vl[l];e!=a&&(t=!1,c=16==e)}let d=t||1!=a?null:[],u=t?s:s+1,f=l;e:for(;;)if(h<n.length&&f==n[h].from){if(c)break e;let p=n[h];if(!t)for(let e=p.to,t=h+1;;){if(e==i)break e;if(!(t<n.length&&n[t].from==e)){if(vl[e]==a)break e;break}e=n[t++].to}if(h++,d)d.push(p);else{p.from>l&&r.push(new gl(l,p.from,u)),xl(e,p.direction==rl!=!(u%2)?s+1:s,o,p.inner,p.from,p.to,r),l=p.to}f=p.to}else{if(f==i||(t?vl[f]!=a:vl[f]==a))break;f++}d?yl(e,l,f,s+1,o,d,r):l<f&&r.push(new gl(l,f,u)),l=f}else for(let l=i,h=n.length;l>t;){let i=!0,c=!1;if(!h||l>n[h-1].to){let e=vl[l-1];e!=a&&(i=!1,c=16==e)}let d=i||1!=a?null:[],u=i?s:s+1,f=l;e:for(;;)if(h&&f==n[h-1].to){if(c)break e;let p=n[--h];if(!i)for(let e=p.from,i=h;;){if(e==t)break e;if(!i||n[i-1].to!=e){if(vl[e-1]==a)break e;break}e=n[--i].from}if(d)d.push(p);else{p.to<l&&r.push(new gl(p.to,l,u)),xl(e,p.direction==rl!=!(u%2)?s+1:s,o,p.inner,p.from,p.to,r),l=p.from}f=p.from}else{if(f==t||(i?vl[f-1]!=a:vl[f-1]==a))break;f--}d?yl(e,f,l,s+1,o,d,r):f<l&&r.push(new gl(f,l,u)),l=f}}function xl(e,t,i,s,o,n,r){let a=t%2?2:1;bl(e,o,n,s,a),_l(e,o,n,s,a),wl(o,n,s,a),yl(e,o,n,t,i,s,r)}function kl(e,t,i){if(!e)return[new gl(0,0,t==al?1:0)];if(t==rl&&!i.length&&!pl.test(e))return Cl(e.length);if(i.length)for(;e.length>vl.length;)vl[vl.length]=256;let s=[],o=t==rl?0:1;return xl(e,o,o,i,0,e.length,s),s}function Cl(e){return[new gl(0,e,0)]}let Sl="";function Ol(e,t,i,s,o){var n;let r=s.head-e.from,a=gl.find(t,r,null!==(n=s.bidiLevel)&&void 0!==n?n:-1,s.assoc),l=t[a],h=l.side(o,i);if(r==h){let e=a+=o?1:-1;if(e<0||e>=t.length)return null;l=t[a=e],r=l.side(!o,i),h=l.side(o,i)}let c=cn(e.text,r,l.forward(o,i));(c<l.from||c>l.to)&&(c=h),Sl=e.text.slice(Math.min(r,c),Math.max(r,c));let d=a==(o?t.length-1:0)?null:t[a+(o?1:-1)];return d&&c==h&&d.level+(o?0:1)<l.level?An.cursor(d.side(!o,i)+e.from,d.forward(o,i)?1:-1,d.level):An.cursor(c+e.from,l.forward(o,i)?-1:1,l.level)}function Al(e,t,i){for(let s=t;s<i;s++){let t=fl(e.charCodeAt(s));if(1==t)return rl;if(2==t||4==t)return al}return rl}const Pl=Mn.define(),Tl=Mn.define(),Ml=Mn.define(),$l=Mn.define(),Il=Mn.define(),Rl=Mn.define(),El=Mn.define(),Dl=Mn.define(),Ll=Mn.define(),Bl=Mn.define({combine:e=>e.some(e=>e)}),Nl=Mn.define({combine:e=>e.some(e=>e)}),zl=Mn.define();class Hl{constructor(e,t,i,s,o,n=!1){this.range=e,this.y=t,this.x=i,this.yMargin=s,this.xMargin=o,this.isSnapshot=n}map(e){return e.empty?this:new Hl(this.range.map(e),this.y,this.x,this.yMargin,this.xMargin,this.isSnapshot)}clip(e){return this.range.to<=e.doc.length?this:new Hl(An.cursor(e.doc.length),this.y,this.x,this.yMargin,this.xMargin,this.isSnapshot)}}const Vl=or.define({map:(e,t)=>e.map(t)}),Gl=or.define();function Wl(e,t,i){let s=e.facet($l);s.length?s[0](t):window.onerror&&window.onerror(String(t),i,void 0,void 0,t)||(i?console.error(i+":",t):console.error(t))}const Ul=Mn.define({combine:e=>!e.length||e[0]});let jl=0;const Fl=Mn.define({combine:e=>e.filter((t,i)=>{for(let s=0;s<i;s++)if(e[s].plugin==t.plugin)return!1;return!0})});class ql{constructor(e,t,i,s,o){this.id=e,this.create=t,this.domEventHandlers=i,this.domEventObservers=s,this.baseExtensions=o(this),this.extension=this.baseExtensions.concat(Fl.of({plugin:this,arg:void 0}))}of(e){return this.baseExtensions.concat(Fl.of({plugin:this,arg:e}))}static define(e,t){const{eventHandlers:i,eventObservers:s,provide:o,decorations:n}=t||{};return new ql(jl++,e,i,s,e=>{let t=[];return n&&t.push(Kl.of(t=>{let i=t.plugin(e);return i?n(i):ka.none})),o&&t.push(o(e)),t})}static fromClass(e,t){return ql.define((t,i)=>new e(t,i),t)}}class Ql{constructor(e){this.spec=e,this.mustUpdate=null,this.value=null}get plugin(){return this.spec&&this.spec.plugin}update(e){if(this.value){if(this.mustUpdate){let e=this.mustUpdate;if(this.mustUpdate=null,this.value.update)try{this.value.update(e)}catch(t){if(Wl(e.state,t,"CodeMirror plugin crashed"),this.value.destroy)try{this.value.destroy()}catch(e){}this.deactivate()}}}else if(this.spec)try{this.value=this.spec.plugin.create(e,this.spec.arg)}catch(t){Wl(e.state,t,"CodeMirror plugin crashed"),this.deactivate()}return this}destroy(e){var t;if(null===(t=this.value)||void 0===t?void 0:t.destroy)try{this.value.destroy()}catch(t){Wl(e.state,t,"CodeMirror plugin crashed")}}deactivate(){this.spec=this.value=null}}const Yl=Mn.define(),Xl=Mn.define(),Kl=Mn.define(),Zl=Mn.define(),Jl=Mn.define(),eh=Mn.define(),th=Mn.define();function ih(e,t){let i=e.state.facet(th);if(!i.length)return i;let s=i.map(t=>t instanceof Function?t(e):t),o=[];return Or.spans(s,t.from,t.to,{point(){},span(e,i,s,n){let r=e-t.from,a=i-t.from,l=o;for(let e=s.length-1;e>=0;e--,n--){let i,o=s[e].spec.bidiIsolate;if(null==o&&(o=Al(t.text,r,a)),n>0&&l.length&&(i=l[l.length-1]).to==r&&i.direction==o)i.to=a,l=i.inner;else{let e={from:r,to:a,direction:o,inner:[]};l.push(e),l=e.inner}}}}),o}const sh=Mn.define();function oh(e){let t=0,i=0,s=0,o=0;for(let n of e.state.facet(sh)){let r=n(e);r&&(null!=r.left&&(t=Math.max(t,r.left)),null!=r.right&&(i=Math.max(i,r.right)),null!=r.top&&(s=Math.max(s,r.top)),null!=r.bottom&&(o=Math.max(o,r.bottom)))}return{left:t,right:i,top:s,bottom:o}}const nh=Mn.define();class rh{constructor(e,t,i,s){this.fromA=e,this.toA=t,this.fromB=i,this.toB=s}join(e){return new rh(Math.min(this.fromA,e.fromA),Math.max(this.toA,e.toA),Math.min(this.fromB,e.fromB),Math.max(this.toB,e.toB))}addToSet(e){let t=e.length,i=this;for(;t>0;t--){let s=e[t-1];if(!(s.fromA>i.toA)){if(s.toA<i.fromA)break;i=i.join(s),e.splice(t-1,1)}}return e.splice(t,0,i),e}static extendWithRanges(e,t){if(0==t.length)return e;let i=[];for(let s=0,o=0,n=0;;){let r=s<e.length?e[s].fromB:1e9,a=o<t.length?t[o]:1e9,l=Math.min(r,a);if(1e9==l)break;let h=l+n,c=l,d=h;for(;;)if(o<t.length&&t[o]<=c){let i=t[o+1];o+=2,c=Math.max(c,i);for(let t=s;t<e.length&&e[t].fromB<=c;t++)n=e[t].toA-e[t].toB;d=Math.max(d,i+n)}else{if(!(s<e.length&&e[s].fromB<=c))break;{let t=e[s++];c=Math.max(c,t.toB),d=Math.max(d,t.toA),n=t.toA-t.toB}}i.push(new rh(h,d,l,c))}return i}}class ah{constructor(e,t,i){this.view=e,this.state=t,this.transactions=i,this.flags=0,this.startState=e.state,this.changes=_n.empty(this.startState.doc.length);for(let e of i)this.changes=this.changes.compose(e.changes);let s=[];this.changes.iterChangedRanges((e,t,i,o)=>s.push(new rh(e,t,i,o))),this.changedRanges=s}static create(e,t,i){return new ah(e,t,i)}get viewportChanged(){return(4&this.flags)>0}get viewportMoved(){return(8&this.flags)>0}get heightChanged(){return(2&this.flags)>0}get geometryChanged(){return this.docChanged||(18&this.flags)>0}get focusChanged(){return(1&this.flags)>0}get docChanged(){return!this.changes.empty}get selectionSet(){return this.transactions.some(e=>e.selection)}get empty(){return 0==this.flags&&0==this.transactions.length}}const lh=[];class hh{constructor(e,t,i=0){this.dom=e,this.length=t,this.flags=i,this.parent=null,e.cmTile=this}get breakAfter(){return 1&this.flags}get children(){return lh}isWidget(){return!1}get isHidden(){return!1}isComposite(){return!1}isLine(){return!1}isText(){return!1}isBlock(){return!1}get domAttrs(){return null}sync(e){if(this.flags|=2,4&this.flags){this.flags&=-5;let e=this.domAttrs;e&&ba(this.dom,e)}}toString(){return this.constructor.name+(this.children.length?`(${this.children})`:"")+(this.breakAfter?"#":"")}destroy(){this.parent=null}setDOM(e){this.dom=e,e.cmTile=this}get posAtStart(){return this.parent?this.parent.posBefore(this):0}get posAtEnd(){return this.posAtStart+this.length}posBefore(e,t=this.posAtStart){let i=t;for(let t of this.children){if(t==e)return i;i+=t.length+t.breakAfter}throw new RangeError("Invalid child in posBefore")}posAfter(e){return this.posBefore(e)+e.length}covers(e){return!0}coordsIn(e,t,i){return null}domPosFor(e,t){let i=La(this.dom),s=this.length?e>0:t>0;return new ol(this.parent.dom,i+(s?1:0),0==e||e==this.length)}markDirty(e){this.flags&=-3,e&&(this.flags|=4),this.parent&&2&this.parent.flags&&this.parent.markDirty(!1)}get overrideDOMText(){return null}get root(){for(let e=this;e;e=e.parent)if(e instanceof uh)return e;return null}static get(e){return e.cmTile}}class ch extends hh{constructor(e){super(e,0),this._children=[]}isComposite(){return!0}get children(){return this._children}get lastChild(){return this.children.length?this.children[this.children.length-1]:null}append(e){this.children.push(e),e.parent=this}sync(e){if(2&this.flags)return;super.sync(e);let t,i=this.dom,s=null,o=(null==e?void 0:e.node)==i?e:null,n=0;for(let r of this.children){if(r.sync(e),n+=r.length+r.breakAfter,t=s?s.nextSibling:i.firstChild,o&&t!=r.dom&&(o.written=!0),r.dom.parentNode==i)for(;t&&t!=r.dom;)t=dh(t);else i.insertBefore(r.dom,t);s=r.dom}for(t=s?s.nextSibling:i.firstChild,o&&t&&(o.written=!0);t;)t=dh(t);this.length=n}}function dh(e){let t=e.nextSibling;return e.parentNode.removeChild(e),t}class uh extends ch{constructor(e,t){super(t),this.view=e}owns(e){for(;e;e=e.parent)if(e==this)return!0;return!1}isBlock(){return!0}nearest(e){for(;;){if(!e)return null;let t=hh.get(e);if(t&&this.owns(t))return t;e=e.parentNode}}blockTiles(e){for(let t=[],i=this,s=0,o=0;;)if(s==i.children.length){if(!t.length)return;i=i.parent,i.breakAfter&&o++,s=t.pop()}else{let n=i.children[s++];if(n instanceof fh)t.push(s),i=n,s=0;else{let t=o+n.length,i=e(n,o);if(void 0!==i)return i;o=t+n.breakAfter}}}resolveBlock(e,t){let i,s,o=-1,n=-1;if(this.blockTiles((r,a)=>{let l=a+r.length;if(e>=a&&e<=l){if(r.isWidget()&&t>=-1&&t<=1){if(32&r.flags)return!0;16&r.flags&&(i=void 0)}(a<e||e==l&&(t<-1?r.length:r.covers(1)))&&(!i||!r.isWidget()&&i.isWidget())&&(i=r,o=e-a),(l>e||e==a&&(t>1?r.length:r.covers(-1)))&&(!s||!r.isWidget()&&s.isWidget())&&(s=r,n=e-a)}}),!i&&!s)throw new Error("No tile at position "+e);return i&&t<0||!s?{tile:i,offset:o}:{tile:s,offset:n}}}class fh extends ch{constructor(e,t){super(e),this.wrapper=t}isBlock(){return!0}covers(e){return!!this.children.length&&(e<0?this.children[0].covers(-1):this.lastChild.covers(1))}get domAttrs(){return this.wrapper.attributes}static of(e,t){let i=new fh(t||document.createElement(e.tagName),e);return t||(i.flags|=4),i}}class ph extends ch{constructor(e,t){super(e),this.attrs=t}isLine(){return!0}static start(e,t,i){let s=new ph(t||document.createElement("div"),e);return t&&i||(s.flags|=4),s}get domAttrs(){return this.attrs}resolveInline(e,t,i){let s=null,o=-1,n=null,r=-1;!function e(a,l){for(let h=0,c=0;h<a.children.length&&c<=l;h++){let d=a.children[h],u=c+d.length;u>=l&&(d.isComposite()?e(d,l-c):(!n||n.isHidden&&(t>0&&!(32&n.flags)||i&&mh(n,d)))&&(u>l||32&d.flags&&t<=1)?(n=d,r=l-c):(c<l||16&d.flags&&!d.isHidden&&t>=-1)&&(s=d,o=l-c)),c=u}}(this,e);let a=(t<0?s:n)||s||n;return a?{tile:a,offset:a==s?o:r}:null}coordsIn(e,t,i){let s=this.resolveInline(e,t,!0);return s?s.tile.coordsIn(Math.max(0,s.offset),t,i):gh(this)}domIn(e,t){let i=this.resolveInline(e,t);if(i){let{tile:e,offset:s}=i;if(this.dom.contains(e.dom))return e.isText()?new ol(e.dom,Math.min(e.dom.nodeValue.length,s)):e.domPosFor(s,16&e.flags?1:32&e.flags?-1:t);let o=i.tile.parent,n=!1;for(let e of o.children){if(n)return new ol(e.dom,0);e==i.tile&&(n=!0)}}return new ol(this.dom,0)}}function gh(e){let t=e.dom.lastChild;if(!t)return e.dom.getBoundingClientRect();let i=Ea(t);return i[i.length-1]||null}function mh(e,t){let i=e.coordsIn(0,1),s=t.coordsIn(0,1);return i&&s&&s.top<i.bottom}class vh extends ch{constructor(e,t){super(e),this.mark=t}get domAttrs(){return this.mark.attrs}static of(e,t){let i=new vh(t||document.createElement(e.tagName),e);return t||(i.flags|=4),i}}class bh extends hh{constructor(e,t){super(e,t.length),this.text=t}sync(e){2&this.flags||(super.sync(e),this.dom.nodeValue!=this.text&&(e&&e.node==this.dom&&(e.written=!0),this.dom.nodeValue=this.text))}isText(){return!0}toString(){return JSON.stringify(this.text)}coordsIn(e,t,i){let s=this.dom.nodeValue.length;e>s&&(e=s);let o=e,n=e,r=0;0==e&&t<0||e==s&&t>=0?pa.chrome||pa.gecko||(e?(o--,r=1):n<s&&(n++,r=-1)):t<0?o--:n<s&&n++;let a=Ka(this.dom,o,n).getClientRects();if(!a.length)return null;let l=a[(r?r<0:t>=0)?0:a.length-1];return pa.safari&&!r&&0==l.width&&(l=Array.prototype.find.call(a,e=>e.width)||l),null==i?l:Ha(l,(r?r>0:t<0)==i)}static of(e,t){let i=new bh(t||document.createTextNode(e),e);return t||(i.flags|=2),i}}class _h extends hh{constructor(e,t,i,s){super(e,t,s),this.widget=i}isWidget(){return!0}get isHidden(){return this.widget.isHidden}covers(e){return!(48&this.flags)&&(this.flags&(e<0?64:128))>0}coordsIn(e,t){return this.coordsInWidget(e,t,!1)}coordsInWidget(e,t,i){let s=this.widget.coordsAt(this.dom,e,t);if(s)return s;if(i)return Ha(this.dom.getBoundingClientRect(),this.length?0==e:t<=0);{let t=this.dom.getClientRects(),i=null;if(!t.length)return null;let s=!!(16&this.flags)||!(32&this.flags)&&e>0;for(let o=s?t.length-1:0;i=t[o],!(e>0?0==o:o==t.length-1||i.top<i.bottom);o+=s?-1:1);return Ha(i,!s)}}get overrideDOMText(){if(!this.length)return Zo.empty;let{root:e}=this;if(!e)return Zo.empty;let t=this.posAtStart;return e.view.state.doc.slice(t,t+this.length)}destroy(){super.destroy(),this.widget.destroy(this.dom)}static of(e,t,i,s,o){return o||(o=e.toDOM(t),e.editable||(o.contentEditable="false")),new _h(o,i,e,s)}}class wh extends hh{constructor(e){let t=document.createElement("img");t.className="cm-widgetBuffer",t.setAttribute("aria-hidden","true"),super(t,0,e)}get isHidden(){return!0}get overrideDOMText(){return Zo.empty}coordsIn(e,t,i){let s=this.dom.getBoundingClientRect();return null==i?s:Ha(s,t>0==i)}}class yh{constructor(e){this.index=0,this.beforeBreak=!1,this.parents=[],this.tile=e}advance(e,t,i){let{tile:s,index:o,beforeBreak:n,parents:r}=this;for(;e||t>0;)if(s.isComposite())if(n){if(!e)break;i&&i.break(),e--,n=!1}else if(o==s.children.length){if(!e&&!r.length)break;i&&i.leave(s),n=!!s.breakAfter,({tile:s,index:o}=r.pop()),o++}else{let a=s.children[o],l=a.breakAfter;!(t>0?a.length<=e:a.length<e)||i&&!1===i.skip(a,0,a.length)&&a.isComposite?(r.push({tile:s,index:o}),s=a,o=0,i&&a.isComposite()&&i.enter(a)):(n=!!l,o++,e-=a.length)}else{let t=s.length;if(o<t&&e){let n=Math.min(e,t-o);i&&i.skip(s,o,o+n),e-=n,o+=n}if(o==t)n=!!s.breakAfter,({tile:s,index:o}=r.pop()),o++;else if(!e)break}return this.tile=s,this.index=o,this.beforeBreak=n,this}get root(){return this.parents.length?this.parents[0].tile:this.tile}}class xh{constructor(e,t,i,s){this.from=e,this.to=t,this.wrapper=i,this.rank=s}}class kh{constructor(e,t,i){this.cache=e,this.root=t,this.blockWrappers=i,this.curLine=null,this.lastBlock=null,this.afterWidget=null,this.pos=0,this.wrappers=[],this.wrapperPos=0}addText(e,t,i,s){var o;this.flushBuffer();let n=this.ensureMarks(t,i),r=n.lastChild;if(r&&r.isText()&&!(8&r.flags)&&r.length+e.length<512){this.cache.reused.set(r,2),(n.children[n.children.length-1]=new bh(r.dom,r.text+e)).parent=n}else n.append(s||bh.of(e,null===(o=this.cache.find(bh))||void 0===o?void 0:o.dom));this.pos+=e.length,this.afterWidget=null}addComposition(e,t){let i=this.curLine;i.dom!=t.line.dom&&(i.setDOM(this.cache.reused.has(t.line)?Rh(t.line.dom):t.line.dom),this.cache.reused.set(t.line,2));let s=i;for(let e=t.marks.length-1;e>=0;e--){let i=t.marks[e],o=s.lastChild;if(o instanceof vh&&o.mark.eq(i.mark))o.dom!=i.dom&&o.setDOM(Rh(i.dom)),s=o;else{if(this.cache.reused.get(i)){let e=hh.get(i.dom);e&&e.setDOM(Rh(i.dom))}let e=vh.of(i.mark,i.dom);s.append(e),s=e}this.cache.reused.set(i,2)}let o=hh.get(e.text);o&&this.cache.reused.set(o,2);let n=new bh(e.text,e.text.nodeValue);n.flags|=8,this.pos=e.range.toB,s.append(n)}addInlineWidget(e,t,i){let s=this.afterWidget&&48&e.flags&&(48&this.afterWidget.flags)==(48&e.flags);s||this.flushBuffer();let o=this.ensureMarks(t,i);s||16&e.flags||o.append(this.getBuffer(1)),o.append(e),this.pos+=e.length,this.afterWidget=e}addMark(e,t,i){this.flushBuffer(),this.ensureMarks(t,i).append(e),this.pos+=e.length,this.afterWidget=null}addBlockWidget(e){this.getBlockPos().append(e),this.pos+=e.length,this.lastBlock=e,this.endLine()}continueWidget(e){(this.afterWidget||this.lastBlock).length+=e,this.pos+=e}addLineStart(e,t){var i;e||(e=Mh);let s=ph.start(e,t||(null===(i=this.cache.find(ph))||void 0===i?void 0:i.dom),!!t);this.getBlockPos().append(this.lastBlock=this.curLine=s)}addLine(e){this.getBlockPos().append(e),this.pos+=e.length,this.lastBlock=e,this.endLine()}addBreak(){this.lastBlock.flags|=1,this.endLine(),this.pos++}addLineStartIfNotCovered(e){this.blockPosCovered()||this.addLineStart(e)}ensureLine(e){this.curLine||this.addLineStart(e)}ensureMarks(e,t){var i;let s=this.curLine;for(let o=e.length-1;o>=0;o--){let n,r=e[o];if(t>0&&(n=s.lastChild)&&n instanceof vh&&n.mark.eq(r))s=n,t--;else{let e=vh.of(r,null===(i=this.cache.find(vh,e=>e.mark.eq(r)))||void 0===i?void 0:i.dom);s.append(e),s=e,t=0}}return s}endLine(){if(this.curLine){this.flushBuffer();let e=this.curLine.lastChild;e&&Ph(this.curLine,!1)&&("BR"==e.dom.nodeName||!e.isWidget()||pa.ios&&Ph(this.curLine,!0))||this.curLine.append(this.cache.findWidget(Dh,0,32)||new _h(Dh.toDOM(),0,Dh,32)),this.curLine=this.afterWidget=null}}updateBlockWrappers(){this.wrapperPos>this.pos+1e4&&(this.blockWrappers.goto(this.pos),this.wrappers.length=0);for(let e=this.wrappers.length-1;e>=0;e--)this.wrappers[e].to<this.pos&&this.wrappers.splice(e,1);for(let e=this.blockWrappers;e.value&&e.from<=this.pos;e.next())if(e.to>=this.pos){let t=102*e.rank+e.value.rank,i=new xh(e.from,e.to,e.value,t),s=this.wrappers.length;for(;s>0&&(this.wrappers[s-1].rank-i.rank||this.wrappers[s-1].to-i.to)<0;)s--;this.wrappers.splice(s,0,i)}this.wrapperPos=this.pos}getBlockPos(){var e;this.updateBlockWrappers();let t=this.root;for(let i of this.wrappers){let s=t.lastChild;if(i.from<this.pos&&s instanceof fh&&s.wrapper.eq(i.wrapper))t=s;else{let s=fh.of(i.wrapper,null===(e=this.cache.find(fh,e=>e.wrapper.eq(i.wrapper)))||void 0===e?void 0:e.dom);t.append(s),t=s}}return t}blockPosCovered(){let e=this.lastBlock;return null!=e&&!e.breakAfter&&(!e.isWidget()||(160&e.flags)>0)}getBuffer(e){let t=2|(e<0?16:32),i=this.cache.find(wh,void 0,1);return i&&(i.flags=t),i||new wh(t)}flushBuffer(){!this.afterWidget||32&this.afterWidget.flags||(this.afterWidget.parent.append(this.getBuffer(-1)),this.afterWidget=null)}}class Ch{constructor(e){this.skipCount=0,this.text="",this.textOff=0,this.cursor=e.iter()}skip(e){this.textOff+e<=this.text.length?this.textOff+=e:(this.skipCount+=e-(this.text.length-this.textOff),this.text="",this.textOff=0)}next(e){if(this.textOff==this.text.length){let{value:t,lineBreak:i,done:s}=this.cursor.next(this.skipCount);if(this.skipCount=0,s)throw new Error("Ran out of text content when drawing inline views");this.text=t;let o=this.textOff=Math.min(e,t.length);return i?null:t.slice(0,o)}let t=Math.min(this.text.length,this.textOff+e),i=this.text.slice(this.textOff,t);return this.textOff=t,i}}const Sh=[_h,ph,bh,vh,wh,fh,uh];for(let e=0;e<Sh.length;e++)Sh[e].bucket=e;class Oh{constructor(e){this.view=e,this.buckets=Sh.map(()=>[]),this.index=Sh.map(()=>0),this.reused=new Map}add(e){let t=e.constructor.bucket,i=this.buckets[t];i.length<6?i.push(e):i[this.index[t]=(this.index[t]+1)%6]=e}find(e,t,i=2){let s=e.bucket,o=this.buckets[s],n=this.index[s];for(let e=0;e<o.length;e++){let r=(e+n)%o.length,a=o[r];if((!t||t(a))&&!this.reused.has(a))return o.splice(r,1),r<n&&this.index[s]--,this.reused.set(a,i),a}return null}findWidget(e,t,i){let s=this.buckets[0];if(s.length)for(let o=0,n=0;;o++){if(o==s.length){if(n)return null;n=1,o=0}let r=s[o];if(!this.reused.has(r)&&(0==n?r.widget.compare(e):r.widget.constructor==e.constructor&&e.updateDOM(r.dom,this.view,r.widget)))return s.splice(o,1),o<this.index[0]&&this.index[0]--,r.widget==e&&r.length==t&&(497&r.flags)==i?(this.reused.set(r,1),r):(this.reused.set(r,2),new _h(r.dom,t,e,-498&r.flags|i))}}reuse(e){return this.reused.set(e,1),e}maybeReuse(e,t=2){if(!this.reused.has(e))return this.reused.set(e,t),e.dom}clear(){for(let e=0;e<this.buckets.length;e++)this.buckets[e].length=this.index[e]=0}}class Ah{constructor(e,t,i,s,o){this.view=e,this.decorations=s,this.disallowBlockEffectsFor=o,this.openWidget=!1,this.openMarks=0,this.cache=new Oh(e),this.text=new Ch(e.state.doc),this.builder=new kh(this.cache,new uh(e,e.contentDOM),Or.iter(i)),this.cache.reused.set(t,2),this.old=new yh(t),this.reuseWalker={skip:(e,t,i)=>{if(this.cache.add(e),e.isComposite())return!1},enter:e=>this.cache.add(e),leave:()=>{},break:()=>{}}}run(e,t){let i=t&&this.getCompositionContext(t.text);for(let s=0,o=0,n=0;;){let r=n<e.length?e[n++]:null,a=r?r.fromA:this.old.root.length;if(a>s){let e=a-s;this.preserve(e,!n,!r),s=a,o+=e}if(!r)break;t&&r.fromA<=t.range.fromA&&r.toA>=t.range.toA?(this.forward(r.fromA,t.range.fromA,t.range.fromA<t.range.toA?1:-1),this.emit(o,t.range.fromB),this.builder.flushBuffer(),this.cache.clear(),this.builder.addComposition(t,i),this.text.skip(t.range.toB-t.range.fromB),this.forward(t.range.fromA,r.toA),this.emit(t.range.toB,r.toB)):(this.forward(r.fromA,r.toA),this.emit(o,r.toB)),o=r.toB,s=r.toA}return this.builder.curLine&&this.builder.endLine(),this.builder.root}preserve(e,t,i){let s=Ih(this.old),o=this.openMarks;this.old.advance(e,i?1:-1,{skip:(e,t,i)=>{if(e.isWidget())if(this.openWidget)this.builder.continueWidget(i-t);else{let n=i>0||t<e.length?_h.of(e.widget,this.view,i-t,496&e.flags,this.cache.maybeReuse(e)):this.cache.reuse(e);256&n.flags?(n.flags&=-2,this.builder.addBlockWidget(n)):(this.builder.ensureLine(null),this.builder.addInlineWidget(n,s,o),o=s.length)}else if(e.isText())this.builder.ensureLine(null),t||i!=e.length||this.cache.reused.has(e)?(this.cache.add(e),this.builder.addText(e.text.slice(t,i),s,o)):this.builder.addText(e.text,s,o,this.cache.reuse(e)),o=s.length;else if(e.isLine())e.flags&=-2,this.cache.reused.set(e,1),this.builder.addLine(e);else if(e instanceof wh)this.cache.add(e);else{if(!(e instanceof vh))return!1;this.builder.ensureLine(null),this.builder.addMark(e,s,o),this.cache.reused.set(e,1),o=s.length}this.openWidget=!1},enter:e=>{e.isLine()?this.builder.addLineStart(e.attrs,this.cache.maybeReuse(e)):(this.cache.add(e),e instanceof vh&&s.unshift(e.mark)),this.openWidget=!1},leave:e=>{e.isLine()?s.length&&(s.length=o=0):e instanceof vh&&(s.shift(),o=Math.min(o,s.length))},break:()=>{this.builder.addBreak(),this.openWidget=!1}}),this.text.skip(e)}emit(e,t){let i=null,s=this.builder,o=-1,n=Or.spans(this.decorations,e,t,{point:(e,t,n,r,a,l)=>{if(n instanceof Oa){if(this.disallowBlockEffectsFor[l]){if(n.block)throw new RangeError("Block decorations may not be specified via plugins");if(t>this.view.state.doc.lineAt(e).to)throw new RangeError("Decorations that replace line breaks may not be specified via plugins")}if(o=r.length,a>r.length)s.continueWidget(t-e);else{let o=n.widget||(n.block?Eh.block:Eh.inline),l=Th(n),h=this.cache.findWidget(o,t-e,l)||_h.of(o,this.view,t-e,l);n.block?(n.startSide>0&&s.addLineStartIfNotCovered(i),s.addBlockWidget(h)):(s.ensureLine(i),s.addInlineWidget(h,r,a))}i=null}else i=$h(i,n);t>e&&this.text.skip(t-e)},span:(e,t,n,r)=>{for(let o=e;o<t;){let a=this.text.next(Math.min(512,t-o));null==a?(s.addLineStartIfNotCovered(i),s.addBreak(),o++):(s.ensureLine(i),s.addText(a,n,o==e?r:n.length),o+=a.length),i=null}o=n.length}});o>-1&&(this.openWidget=n>o),this.openWidget||s.addLineStartIfNotCovered(i),this.openMarks=n}forward(e,t,i=1){t-e<=10?this.old.advance(t-e,i,this.reuseWalker):(this.old.advance(5,-1,this.reuseWalker),this.old.advance(t-e-10,-1),this.old.advance(5,i,this.reuseWalker))}getCompositionContext(e){let t=[],i=null;for(let s=e.parentNode;;s=s.parentNode){let e=hh.get(s);if(s==this.view.contentDOM)break;e instanceof vh?t.push(e):(null==e?void 0:e.isLine())?i=e:e instanceof fh||("DIV"!=s.nodeName||i||s==this.view.contentDOM?i||t.push(vh.of(new Ca({tagName:s.nodeName.toLowerCase(),attributes:wa(s)}),s)):i=new ph(s,Mh))}return{line:i,marks:t}}}function Ph(e,t){let i=e=>{for(let s of e.children)if((t?s.isText():s.length)||i(s))return!0;return!1};return i(e)}function Th(e){let t=e.isReplace?(e.startSide<0?64:0)|(e.endSide>0?128:0):e.startSide>0?32:16;return e.block&&(t|=256),t}const Mh={class:"cm-line"};function $h(e,t){let i=t.spec.attributes,s=t.spec.class;return i||s?(e||(e={class:"cm-line"}),i&&ga(i,e),s&&(e.class+=" "+s),e):e}function Ih(e){let t=[];for(let i=e.parents.length;i>1;i--){let s=i==e.parents.length?e.tile:e.parents[i].tile;s instanceof vh&&t.push(s.mark)}return t}function Rh(e){let t=hh.get(e);return t&&t.setDOM(e.cloneNode()),e}class Eh extends ya{constructor(e){super(),this.tag=e}eq(e){return e.tag==this.tag}toDOM(){return document.createElement(this.tag)}updateDOM(e){return e.nodeName.toLowerCase()==this.tag}get isHidden(){return!0}}Eh.inline=new Eh("span"),Eh.block=new Eh("div");const Dh=new class extends ya{toDOM(){return document.createElement("br")}get isHidden(){return!0}get editable(){return!0}};class Lh{constructor(e){this.view=e,this.decorations=[],this.blockWrappers=[],this.dynamicDecorationMap=[!1],this.domChanged=null,this.hasComposition=null,this.editContextFormatting=ka.none,this.lastCompositionAfterCursor=!1,this.minWidth=0,this.minWidthFrom=0,this.minWidthTo=0,this.impreciseAnchor=null,this.impreciseHead=null,this.forceSelection=!1,this.lastUpdate=Date.now(),this.updateDeco(),this.tile=new uh(e,e.contentDOM),this.updateInner([new rh(0,0,0,e.state.doc.length)],null)}update(e){var t;let i=e.changedRanges;this.minWidth>0&&i.length&&(i.every(({fromA:e,toA:t})=>t<this.minWidthFrom||e>this.minWidthTo)?(this.minWidthFrom=e.changes.mapPos(this.minWidthFrom,1),this.minWidthTo=e.changes.mapPos(this.minWidthTo,1)):this.minWidth=this.minWidthFrom=this.minWidthTo=0),this.updateEditContextFormatting(e);let s=-1;this.view.inputState.composing>=0&&!this.view.observer.editContext&&((null===(t=this.domChanged)||void 0===t?void 0:t.newSel)?s=this.domChanged.newSel.head:qh(e.changes,this.hasComposition)||e.selectionSet||(s=e.state.selection.main.head));let o=s>-1?Hh(this.view,e.changes,s):null;if(this.domChanged=null,this.hasComposition){let{from:t,to:s}=this.hasComposition;i=new rh(t,s,e.changes.mapPos(t,-1),e.changes.mapPos(s,1)).addToSet(i.slice())}this.hasComposition=o?{from:o.range.fromB,to:o.range.toB}:null,(pa.ie||pa.chrome)&&!o&&e&&e.state.doc.lines!=e.startState.doc.lines&&(this.forceSelection=!0);let n=this.decorations,r=this.blockWrappers;this.updateDeco();let a=Wh(n,this.decorations,e.changes);a.length&&(i=rh.extendWithRanges(i,a));let l=jh(r,this.blockWrappers,e.changes);return l.length&&(i=rh.extendWithRanges(i,l)),o&&!i.some(e=>e.fromA<=o.range.fromA&&e.toA>=o.range.toA)&&(i=o.range.addToSet(i.slice())),!(2&this.tile.flags&&0==i.length)&&(this.updateInner(i,o),e.transactions.length&&(this.lastUpdate=Date.now()),!0)}updateInner(e,t){this.view.viewState.mustMeasureContent=!0;let{observer:i}=this.view;i.ignore(()=>{if(t||e.length){let i=this.tile,s=new Ah(this.view,i,this.blockWrappers,this.decorations,this.dynamicDecorationMap);t&&hh.get(t.text)&&s.cache.reused.set(hh.get(t.text),2),this.tile=s.run(e,t),Bh(i,s.cache.reused)}this.tile.dom.style.height=this.view.viewState.contentHeight/this.view.scaleY+"px",this.tile.dom.style.flexBasis=this.minWidth?this.minWidth+"px":"";let s=pa.chrome||pa.ios?{node:i.selectionRange.focusNode,written:!1}:void 0;this.tile.sync(s),!s||!s.written&&i.selectionRange.focusNode==s.node&&this.tile.dom.contains(s.node)||(this.forceSelection=!0),this.tile.dom.style.height=""});let s=[];if(this.view.viewport.from||this.view.viewport.to<this.view.state.doc.length)for(let e of this.tile.children)e.isWidget()&&e.widget instanceof Qh&&s.push(e.dom);i.updateGaps(s)}updateEditContextFormatting(e){this.editContextFormatting=this.editContextFormatting.map(e.changes);for(let t of e.transactions)for(let e of t.effects)e.is(Gl)&&(this.editContextFormatting=e.value)}updateSelection(e=!1,t=!1){!e&&this.view.observer.selectionRange.focusNode||this.view.observer.readSelectionRange();let{dom:i}=this.tile,s=this.view.root.activeElement,o=s==i,n=!o&&!(this.view.state.facet(Ul)||i.tabIndex>-1)&&Ra(i,this.view.observer.selectionRange)&&!(s&&i.contains(s));if(!(o||t||n))return;let r=this.forceSelection;this.forceSelection=!1;let a,l,h=this.view.state.selection.main;if(h.empty?l=a=this.inlineDOMNearPos(h.anchor,h.assoc||1):(l=this.inlineDOMNearPos(h.head,h.head==h.from?1:-1),a=this.inlineDOMNearPos(h.anchor,h.anchor==h.from?1:-1)),pa.gecko&&h.empty&&!this.hasComposition&&Nh(a)){let e=document.createTextNode("");this.view.observer.ignore(()=>a.node.insertBefore(e,a.node.childNodes[a.offset]||null)),a=l=new ol(e,0),r=!0}let c=this.view.observer.selectionRange;!r&&c.focusNode&&(Da(a.node,a.offset,c.anchorNode,c.anchorOffset)&&Da(l.node,l.offset,c.focusNode,c.focusOffset)||this.suppressWidgetCursorChange(c,h))||(this.view.observer.ignore(()=>{pa.android&&pa.chrome&&i.contains(c.focusNode)&&Fh(c.focusNode,i)&&(i.blur(),i.focus({preventScroll:!0}));let e=$a(this.view.root);if(e)if(h.empty){if(pa.gecko){let e=Vh(a.node,a.offset);if(e&&3!=e){let t=(1==e?il:sl)(a.node,a.offset);t&&(a=new ol(t.node,t.offset))}}e.collapse(a.node,a.offset),null!=h.bidiLevel&&void 0!==e.caretBidiLevel&&(e.caretBidiLevel=h.bidiLevel)}else if(e.extend){e.collapse(a.node,a.offset);try{e.extend(l.node,l.offset)}catch(e){}}else{let t=document.createRange();h.anchor>h.head&&([a,l]=[l,a]),t.setEnd(l.node,l.offset),t.setStart(a.node,a.offset),e.removeAllRanges(),e.addRange(t)}else;n&&this.view.root.activeElement==i&&(i.blur(),s&&s.focus())}),this.view.observer.setSelectionRange(a,l)),this.impreciseAnchor=a.precise?null:new ol(c.anchorNode,c.anchorOffset),this.impreciseHead=l.precise?null:new ol(c.focusNode,c.focusOffset)}suppressWidgetCursorChange(e,t){return this.hasComposition&&t.empty&&Da(e.focusNode,e.focusOffset,e.anchorNode,e.anchorOffset)&&this.posFromDOM(e.focusNode,e.focusOffset)==t.head}enforceCursorAssoc(){if(this.hasComposition)return;let{view:e}=this,t=e.state.selection.main,i=$a(e.root),{anchorNode:s,anchorOffset:o}=e.observer.selectionRange;if(!(i&&t.empty&&t.assoc&&i.modify))return;let n=this.lineAt(t.head,t.assoc);if(!n)return;let r=n.posAtStart;if(t.head==r||t.head==r+n.length)return;let a=this.coordsAt(t.head,-1),l=this.coordsAt(t.head,1);if(!a||!l||a.bottom>l.top)return;let h=this.domAtPos(t.head+t.assoc,t.assoc);i.collapse(h.node,h.offset),i.modify("move",t.assoc<0?"forward":"backward","lineboundary"),e.observer.readSelectionRange();let c=e.observer.selectionRange;e.docView.posFromDOM(c.anchorNode,c.anchorOffset)!=t.from&&i.collapse(s,o)}posFromDOM(e,t){let i=this.tile.nearest(e);if(!i)return 2&this.tile.dom.compareDocumentPosition(e)?0:this.view.state.doc.length;let s=i.posAtStart;if(!i.isComposite())return i.isText()?e==i.dom?s+t:s+(t?i.length:0):s;{let o;if(e==i.dom)o=i.dom.childNodes[t];else{let s=0==za(e)?0:0==t?-1:1;for(;;){let t=e.parentNode;if(t==i.dom)break;0==s&&t.firstChild!=t.lastChild&&(s=e==t.firstChild?-1:1),e=t}o=s<0?e:e.nextSibling}if(o==i.dom.firstChild)return s;for(;o&&!hh.get(o);)o=o.nextSibling;if(!o)return s+i.length;for(let e=0,t=s;;e++){let s=i.children[e];if(s.dom==o)return t;t+=s.length+s.breakAfter}}}domAtPos(e,t){let{tile:i,offset:s}=this.tile.resolveBlock(e,t);return i.isWidget()?i.domPosFor(s,t):i.domIn(s,t)}inlineDOMNearPos(e,t){let i,s,o=-1,n=!1,r=-1,a=!1;return this.tile.blockTiles((t,l)=>{if(t.isWidget()){if(32&t.flags&&l>=e)return!0;16&t.flags&&(n=!0)}else{let h=l+t.length;if(l<=e&&(i=t,o=e-l,n=h<e),h>=e&&!s&&(s=t,r=e-l,a=l>e),l>e&&s)return!0}}),i||s?(n&&s?i=null:a&&i&&(s=null),i&&t<0||!s?i.domIn(o,t):s.domIn(r,t)):this.domAtPos(e,t)}coordsAt(e,t,i){let{tile:s,offset:o}=this.tile.resolveBlock(e,t);return s.isWidget()?s.widget instanceof Qh?null:s.coordsInWidget(o,t,!0):s.coordsIn(o,t,i)}lineAt(e,t){let{tile:i}=this.tile.resolveBlock(e,t);return i.isLine()?i:null}coordsForChar(e){let{tile:t,offset:i}=this.tile.resolveBlock(e,1);if(!t.isLine())return null;return function e(t,i){if(t.isComposite())for(let s of t.children){if(s.length>=i){let t=e(s,i);if(t)return t}if((i-=s.length)<0)break}else if(t.isText()&&i<t.length){let e=cn(t.text,i);if(e==i)return null;let s=Ka(t.dom,i,e).getClientRects();for(let e=0;e<s.length;e++){let t=s[e];if(e==s.length-1||t.top<t.bottom&&t.left<t.right)return t}}return null}(t,i)}measureVisibleLineHeights(e){let t=[],{from:i,to:s}=e,o=this.view.contentDOM.clientWidth,n=o>Math.max(this.view.scrollDOM.clientWidth,this.minWidth)+1,r=-1,a=this.view.textDirection==nl.LTR,l=0,h=(e,c,d)=>{for(let u=0;u<e.children.length&&!(c>s);u++){let s=e.children[u],f=c+s.length,p=s.dom.getBoundingClientRect(),{height:g}=p;if(d&&!u&&(l+=p.top-d.top),s instanceof fh)f>i&&h(s,c,p);else if(c>=i&&(l>0&&t.push(-l),t.push(g+l),l=0,n)){let e=s.dom.lastChild,t=e?Ea(e):[];if(t.length){let e=t[t.length-1],i=a?e.right-p.left:p.right-e.left;i>r&&(r=i,this.minWidth=o,this.minWidthFrom=c,this.minWidthTo=f)}}d&&u==e.children.length-1&&(l+=d.bottom-p.bottom),c=f+s.breakAfter}};return h(this.tile,0,null),t}textDirectionAt(e){let{tile:t}=this.tile.resolveBlock(e,1);return"rtl"==getComputedStyle(t.dom).direction?nl.RTL:nl.LTR}measureTextSize(){let e=this.tile.blockTiles(e=>{if(e.isLine()&&e.children.length&&e.length<=20){let t,i=0;for(let s of e.children){if(!s.isText()||/[^ -~]/.test(s.text))return;let e=Ea(s.dom);if(1!=e.length)return;i+=e[0].width,t=e[0].height}if(i)return{lineHeight:e.dom.getBoundingClientRect().height,charWidth:i/e.length,textHeight:t}}});if(e)return e;let t,i,s,o=document.createElement("div");return o.className="cm-line",o.style.width="99999px",o.style.position="absolute",o.textContent="abc def ghi jkl mno pqr stu",this.view.observer.ignore(()=>{this.tile.dom.appendChild(o);let e=Ea(o.firstChild)[0];t=o.getBoundingClientRect().height,i=e&&e.width?e.width/27:7,s=e&&e.height?e.height:t,o.remove()}),{lineHeight:t,charWidth:i,textHeight:s}}computeBlockGapDeco(){let e=[],t=this.view.viewState;for(let i=0,s=0;;s++){let o=s==t.viewports.length?null:t.viewports[s],n=o?o.from-1:this.view.state.doc.length;if(n>i){let s=(t.lineBlockAt(n).bottom-t.lineBlockAt(i).top)/this.view.scaleY;e.push(ka.replace({widget:new Qh(s),block:!0,inclusive:!0,isBlockGap:!0}).range(i,n))}if(!o)break;i=o.to+1}return ka.set(e)}updateDeco(){let e=1,t=this.view.state.facet(Kl).map(t=>(this.dynamicDecorationMap[e++]="function"==typeof t)?t(this.view):t),i=!1,s=this.view.state.facet(Jl).map((e,t)=>{let s="function"==typeof e;return s&&(i=!0),s?e(this.view):e});for(s.length&&(this.dynamicDecorationMap[e++]=i,t.push(Or.join(s))),this.decorations=[this.editContextFormatting,...t,this.computeBlockGapDeco(),this.view.viewState.lineGapDeco];e<this.decorations.length;)this.dynamicDecorationMap[e++]=!1;this.blockWrappers=this.view.state.facet(Zl).map(e=>"function"==typeof e?e(this.view):e)}scrollIntoView(e){if(e.isSnapshot){let t=this.view.viewState.lineBlockAt(e.range.head);return this.view.scrollDOM.scrollTop=t.top-e.yMargin,void(this.view.scrollDOM.scrollLeft=e.xMargin)}for(let t of this.view.state.facet(zl))try{if(t(this.view,e.range,e))return!0}catch(e){Wl(this.view.state,e,"scroll handler")}let t,{range:i}=e,s=this.coordsAt(i.head,i.assoc||(i.head>i.anchor?-1:1));if(!s)return;!i.empty&&(t=this.coordsAt(i.anchor,i.anchor>i.head?-1:1))&&(s={left:Math.min(s.left,t.left),top:Math.min(s.top,t.top),right:Math.max(s.right,t.right),bottom:Math.max(s.bottom,t.bottom)});let o=oh(this.view),n={left:s.left-o.left,top:s.top-o.top,right:s.right+o.right,bottom:s.bottom+o.bottom},{offsetWidth:r,offsetHeight:a}=this.view.scrollDOM;if(Wa(this.view.scrollDOM,n,i.head<i.anchor?-1:1,e.x,e.y,Math.max(Math.min(e.xMargin,r),-r),Math.max(Math.min(e.yMargin,a),-a),this.view.textDirection==nl.LTR),window.visualViewport&&window.innerHeight-window.visualViewport.height>1&&(s.top>window.visualViewport.offsetTop+window.visualViewport.height||s.bottom<window.visualViewport.offsetTop)){let e=this.view.docView.lineAt(i.head,1);if(e){let t=Fa(e.dom);e.dom.scrollIntoView({block:"nearest"}),qa(t,!1)}}}lineHasWidget(e){let t=e=>e.isWidget()||e.children.some(t);return t(this.tile.resolveBlock(e,1).tile)}destroy(){Bh(this.tile)}}function Bh(e,t){let i=null==t?void 0:t.get(e);if(1!=i){null==i&&e.destroy();for(let i of e.children)Bh(i,t)}}function Nh(e){return 1==e.node.nodeType&&e.node.firstChild&&(0==e.offset||"false"==e.node.childNodes[e.offset-1].contentEditable)&&(e.offset==e.node.childNodes.length||"false"==e.node.childNodes[e.offset].contentEditable)}function zh(e,t){let i=e.observer.selectionRange;if(!i.focusNode)return null;let s=il(i.focusNode,i.focusOffset),o=sl(i.focusNode,i.focusOffset),n=s||o;if(o&&s&&o.node!=s.node){let t=hh.get(o.node);if(!t||t.isText()&&t.text!=o.node.nodeValue)n=o;else if(e.docView.lastCompositionAfterCursor){let e=hh.get(s.node);!e||e.isText()&&e.text!=s.node.nodeValue||(n=o)}}if(e.docView.lastCompositionAfterCursor=n!=s,!n)return null;let r=t-n.offset;return{from:r,to:r+n.node.nodeValue.length,node:n.node}}function Hh(e,t,i){let s=zh(e,i);if(!s)return null;let{node:o,from:n,to:r}=s,a=o.nodeValue;if(/[\n\r]/.test(a))return null;if(e.state.doc.sliceString(s.from,s.to)!=a)return null;let l=t.invertedDesc;return{range:new rh(l.mapPos(n),l.mapPos(r),n,r),text:o}}function Vh(e,t){return 1!=e.nodeType?0:(t&&"false"==e.childNodes[t-1].contentEditable?1:0)|(t<e.childNodes.length&&"false"==e.childNodes[t].contentEditable?2:0)}let Gh=class{constructor(){this.changes=[]}compareRange(e,t){Ta(e,t,this.changes)}comparePoint(e,t){Ta(e,t,this.changes)}boundChange(e){Ta(e,e,this.changes)}};function Wh(e,t,i){let s=new Gh;return Or.compare(e,t,i,s),s.changes}class Uh{constructor(){this.changes=[]}compareRange(e,t){Ta(e,t,this.changes)}comparePoint(){}boundChange(e){Ta(e,e,this.changes)}}function jh(e,t,i){let s=new Uh;return Or.compare(e,t,i,s),s.changes}function Fh(e,t){for(let i=e;i&&i!=t;i=i.assignedSlot||i.parentNode)if(1==i.nodeType&&"false"==i.contentEditable)return!0;return!1}function qh(e,t){let i=!1;return t&&e.iterChangedRanges((e,s)=>{e<t.to&&s>t.from&&(i=!0)}),i}class Qh extends ya{constructor(e){super(),this.height=e}toDOM(){let e=document.createElement("div");return e.className="cm-gap",this.updateDOM(e),e}eq(e){return e.height==this.height}updateDOM(e){return e.style.height=this.height+"px",!0}get editable(){return!0}get estimatedHeight(){return this.height}ignoreEvent(){return!1}}function Yh(e,t,i=1){let s=e.charCategorizer(t),o=e.doc.lineAt(t),n=t-o.from;if(0==o.length)return An.cursor(t);0==n?i=1:n==o.length&&(i=-1);let r=n,a=n;i<0?r=cn(o.text,n,!1):a=cn(o.text,n);let l=s(o.text.slice(r,a));for(;r>0;){let e=cn(o.text,r,!1);if(s(o.text.slice(e,r))!=l)break;r=e}for(;a<o.length;){let e=cn(o.text,a);if(s(o.text.slice(a,e))!=l)break;a=e}return An.undirectionalRange(r+o.from,a+o.from)}function Xh(e,t,i,s,o){let n=Math.round((s-t.left)*e.defaultCharacterWidth);if(e.lineWrapping&&i.height>1.5*e.defaultLineHeight){let t=e.viewState.heightOracle.textHeight;n+=Math.floor((o-i.top-.5*(e.defaultLineHeight-t))/t)*e.viewState.heightOracle.lineLength}let r=e.state.sliceDoc(i.from,i.to);return i.from+Hr(r,n,e.state.tabSize)}function Kh(e,t,i){let s=e.lineBlockAt(t);if(Array.isArray(s.type)){let e;for(let o of s.type){if(o.from>t)break;if(!(o.to<t)){if(o.from<t&&o.to>t)return o;e&&(o.type!=xa.Text||e.type==o.type&&!(i<0?o.from<t:o.to>t))||(e=o)}}return e||s}return s}function Zh(e,t,i,s){let o=Kh(e,t.head,t.assoc||-1),n=s&&o.type==xa.Text&&(e.lineWrapping||o.widgetLineBreaks)?e.coordsAtPos(t.assoc<0&&t.head>o.from?t.head-1:t.head):null;if(n){let t=e.dom.getBoundingClientRect(),s=e.textDirectionAt(o.from),r=e.posAtCoords({x:i==(s==nl.LTR)?t.right-1:t.left+1,y:(n.top+n.bottom)/2});if(null!=r)return An.cursor(r,i?-1:1)}return An.cursor(i?o.to:o.from,i?-1:1)}function Jh(e,t,i,s){let o=e.state.doc.lineAt(t.head),n=e.bidiSpans(o),r=e.textDirectionAt(o.from);for(let a=t,l=null;;){let t=Ol(o,n,r,a,i),h=Sl;if(!t){if(o.number==(i?e.state.doc.lines:1))return a;h="\n",o=e.state.doc.line(o.number+(i?1:-1)),n=e.bidiSpans(o),t=e.visualLineSide(o,!i)}if(l){if(!l(h))return a}else{if(!s)return t;l=s(h)}a=t}}function ec(e,t,i){let s=e.state.charCategorizer(t),o=s(i);return e=>{let t=s(e);return o==pr.Space&&(o=t),o==t}}function tc(e,t,i,s){let o=t.head,n=i?1:-1;if(o==(i?e.state.doc.length:0))return An.cursor(o,t.assoc);let r,a=t.goalColumn,l=e.contentDOM.getBoundingClientRect(),h=e.coordsAtPos(o,t.assoc||((t.empty?i:t.head==t.from)?1:-1)),c=e.documentTop;if(h)null==a&&(a=h.left-l.left),r=n<0?h.top:h.bottom;else{let t=e.viewState.lineBlockAt(o);null==a&&(a=Math.min(l.right-l.left,e.defaultCharacterWidth*(o-t.from))),r=(n<0?t.top:t.bottom)+c}let d=l.left+a,u=e.viewState.heightOracle.textHeight>>1,f=null!=s?s:u;for(let t=0;;t+=u){let s=r+(f+t)*n,o=rc(e,{x:d,y:s},!1,n);if(i?s>l.bottom:s<l.top)return An.cursor(o.pos,o.assoc);let h=e.coordsAtPos(o.pos,o.assoc),c=h?(h.top+h.bottom)/2:0;if(!h||(i?c>r:c<r))return An.cursor(o.pos,o.assoc,void 0,a)}}function ic(e,t,i){for(;;){let s=0;for(let o of e)o.between(t-1,t+1,(e,o,n)=>{if(t>e&&t<o){let n=s||i||(t-e<o-t?-1:1);t=n<0?e:o,s=n}});if(!s)return t}}function sc(e,t){let i=null;for(let s=0;s<t.ranges.length;s++){let o=t.ranges[s],n=null;if(o.empty){let t=ic(e,o.from,0);t!=o.from&&(n=An.cursor(t,-1))}else{let t=ic(e,o.from,-1),i=ic(e,o.to,1);t==o.from&&i==o.to||(n=o.undirectional?An.undirectionalRange(o.from,o.to):An.range(o.from==o.anchor?t:i,o.from==o.head?t:i))}n&&(i||(i=t.ranges.slice()),i[s]=n)}return i?An.create(i,t.mainIndex):t}function oc(e,t,i){let s=ic(e.state.facet(eh).map(t=>t(e)),i.from,t.head>i.from?-1:1);return s==i.from?i:An.cursor(s,s<i.from?1:-1)}class nc{constructor(e,t){this.pos=e,this.assoc=t}}function rc(e,t,i,s){let o,n=e.contentDOM.getBoundingClientRect(),r=n.top+e.viewState.paddingTop,{x:a,y:l}=t,h=l-r;for(;;){if(h<0)return new nc(0,1);if(h>e.viewState.docHeight)return new nc(e.state.doc.length,-1);if(o=e.elementAtHeight(h),null==s)break;if(o.type==xa.Text){if(s<0?o.to<e.viewport.from:o.from>e.viewport.to)break;let t=e.docView.coordsAt(s<0?o.from:o.to,s>0?-1:1);if(t&&(s<0?t.top<=h+r:t.bottom>=h+r))break}let t=e.viewState.heightOracle.textHeight/2;h=s>0?o.bottom+t:o.top-t}if(e.viewport.from>=o.to||e.viewport.to<=o.from){if(i)return null;if(o.type==xa.Text){let t=Xh(e,n,o,a,l);return new nc(t,t==o.from?1:-1)}}if(o.type!=xa.Text)return h<(o.top+o.bottom)/2?new nc(o.from,1):new nc(o.to,-1);let c=e.docView.lineAt(o.from,2);return c&&c.length==o.length||(c=e.docView.lineAt(o.from,-2)),new ac(e,a,l,e.textDirectionAt(o.from)).scanTile(c,o.from)}class ac{constructor(e,t,i,s){this.view=e,this.x=t,this.y=i,this.baseDir=s,this.line=null,this.spans=null}bidiSpansAt(e){return(!this.line||this.line.from>e||this.line.to<e)&&(this.line=this.view.state.doc.lineAt(e),this.spans=this.view.bidiSpans(this.line)),this}baseDirAt(e,t){let{line:i,spans:s}=this.bidiSpansAt(e);return s[gl.find(s,e-i.from,-1,t)].level==this.baseDir}dirAt(e,t){let{line:i,spans:s}=this.bidiSpansAt(e);return s[gl.find(s,e-i.from,-1,t)].dir}bidiIn(e,t){let{spans:i,line:s}=this.bidiSpansAt(e);return i.length>1||i.length&&(i[0].level!=this.baseDir||i[0].to+s.from<t)}scan(e,t,i=!1){let s,o,n,r=0,a=e.length-1,l=new Set,h=this.bidiIn(e[0],e[a]),c=-1,d=1e9;e:for(;r<a;){let i=a-r,u=r+a>>1;t:if(l.has(u)){for(let e=1;e<i;e++){let t=u+e;if(t>=a&&(t-=i),!l.has(t)){u=t;break t}}break e}l.add(u);let f=t(u),p=0;if(f)for(let e=0;e<f.length;e++){let t=f[e];if(!(0==t.width&&f.length>1))if(t.bottom<this.y)(!s||s.bottom<t.bottom)&&(s=t),p=1;else if(t.top>this.y)(!o||o.top>t.top)&&(o=t),p=-1;else{let e=t.left>this.x?this.x-t.left:t.right<this.x?this.x-t.right:0,i=Math.abs(e);i<d&&(c=u,d=i,n=t),e&&(p=e<0==(this.baseDir==nl.LTR)?-1:1)}}-1!=p||h&&!this.baseDirAt(e[u],1)?1!=p||h&&!this.baseDirAt(e[u+1],-1)||(r=u+1):a=u}if(!n){if(!o&&!s)return{i:e[0],after:!1};let i=s&&(!o||this.y-s.bottom<o.top-this.y)?s:o;return this.y=(i.top+i.bottom)/2,this.scan(e,t,!0)}if(d&&!i){let{top:i,bottom:r}=n;if(s&&s.bottom>(i+i+r)/3)return this.y=s.bottom-1,this.scan(e,t,!0);if(o&&o.top<(i+r+r)/3)return this.y=o.top+1,this.scan(e,t,!0)}let u=(h?this.dirAt(e[c],1):this.baseDir)==nl.LTR;return{i:c,after:this.x>(n.left+n.right)/2==u}}scanText(e,t){let i=[];for(let s=0;s<e.length;s=cn(e.text,s))i.push(t+s);i.push(t+e.length);let s=this.scan(i,s=>{let o=i[s]-t,n=i[s+1]-t;return Ka(e.dom,o,n).getClientRects()});return s.after?new nc(i[s.i+1],-1):new nc(i[s.i],1)}scanTile(e,t){if(!e.length)return new nc(t,1);if(1==e.children.length){let i=e.children[0];if(i.isText())return this.scanText(i,t);if(i.isComposite())return this.scanTile(i,t)}let i=[t];for(let s=0,o=t;s<e.children.length;s++)i.push(o+=e.children[s].length);let s=this.scan(i,t=>{let i=e.children[t];return 48&i.flags?null:(1==i.dom.nodeType?i.dom:Ka(i.dom,0,i.length)).getClientRects()}),o=e.children[s.i],n=i[s.i];return o.isText()?this.scanText(o,n):o.isComposite()?this.scanTile(o,n):s.after?new nc(i[s.i+1],-1):new nc(n,1)}}const lc="￿";class hc{constructor(e,t){this.points=e,this.view=t,this.text="",this.lineSeparator=t.state.facet(_r.lineSeparator)}append(e){this.text+=e}lineBreak(){this.text+=lc}readRange(e,t){if(!e)return this;let i=e.parentNode;for(let s=e;;){this.findPointBefore(i,s);let e=this.text.length;this.readNode(s);let o=hh.get(s),n=s.nextSibling;if(n==t){(null==o?void 0:o.breakAfter)&&!n&&i!=this.view.contentDOM&&this.lineBreak();break}let r=hh.get(n);(o&&r?o.breakAfter:(o?o.breakAfter:Ba(s))||Ba(n)&&("BR"!=s.nodeName||(null==o?void 0:o.isWidget()))&&this.text.length>e)&&!dc(n,t)&&this.lineBreak(),s=n}return this.findPointBefore(i,t),this}readTextNode(e){let t=e.nodeValue;for(let i of this.points)i.node==e&&(i.pos=this.text.length+Math.min(i.offset,t.length));for(let i=0,s=this.lineSeparator?null:/\r\n?|\n/g;;){let o,n=-1,r=1;if(this.lineSeparator?(n=t.indexOf(this.lineSeparator,i),r=this.lineSeparator.length):(o=s.exec(t))&&(n=o.index,r=o[0].length),this.append(t.slice(i,n<0?t.length:n)),n<0)break;if(this.lineBreak(),r>1)for(let t of this.points)t.node==e&&t.pos>this.text.length&&(t.pos-=r-1);i=n+r}}readNode(e){let t=hh.get(e),i=t&&t.overrideDOMText;if(null!=i){this.findPointInside(e,i.length);for(let e=i.iter();!e.next().done;)e.lineBreak?this.lineBreak():this.append(e.value)}else 3==e.nodeType?this.readTextNode(e):"BR"==e.nodeName?e.nextSibling&&this.lineBreak():1==e.nodeType&&this.readRange(e.firstChild,null)}findPointBefore(e,t){for(let i of this.points)i.node==e&&e.childNodes[i.offset]==t&&(i.pos=this.text.length)}findPointInside(e,t){for(let i of this.points)(3==e.nodeType?i.node==e:e.contains(i.node))&&(i.pos=this.text.length+(cc(e,i.node,i.offset)?t:0))}}function cc(e,t,i){for(;;){if(!t||i<za(t))return!1;if(t==e)return!0;i=La(t)+1,t=t.parentNode}}function dc(e,t){let i;for(;e!=t&&e;e=e.nextSibling){let t=hh.get(e);if(!(null==t?void 0:t.isWidget()))return!1;t&&(i||(i=[])).push(t)}if(i)for(let e of i){let t=e.overrideDOMText;if(null==t?void 0:t.length)return!1}return!0}class uc{constructor(e,t){this.node=e,this.offset=t,this.pos=-1}}class fc{constructor(e,t,i,s){this.typeOver=s,this.bounds=null,this.text="",this.domChanged=t>-1;let{impreciseHead:o,impreciseAnchor:n}=e.docView,r=e.state.selection;if(e.state.readOnly&&t>-1)this.newSel=null;else if(t>-1&&(this.bounds=pc(e.docView.tile,t,i,0))){let t=o||n?[]:_c(e),i=new hc(t,e);i.readRange(this.bounds.startDOM,this.bounds.endDOM),this.text=i.text,this.newSel=wc(t,this.bounds.from)}else{let t=e.observer.selectionRange,i=o&&o.node==t.focusNode&&o.offset==t.focusOffset||!Ia(e.contentDOM,t.focusNode)?r.main.head:e.docView.posFromDOM(t.focusNode,t.focusOffset),s=n&&n.node==t.anchorNode&&n.offset==t.anchorOffset||!Ia(e.contentDOM,t.anchorNode)?r.main.anchor:e.docView.posFromDOM(t.anchorNode,t.anchorOffset),a=e.viewport;if((pa.ios||pa.chrome)&&i!=s&&Math.min(i,s)<=r.main.from&&Math.max(i,s)>=r.main.to&&(a.from>0||a.to<e.state.doc.length)){let t=Math.min(i,s),o=Math.max(i,s),n=a.from-t,r=a.to-o;0!=n&&1!=n&&0!=t||0!=r&&-1!=r&&o!=e.state.doc.length||(i=0,s=e.state.doc.length)}if(e.inputState.composing>-1&&r.ranges.length>1)this.newSel=r.replaceRange(An.range(s,i));else if(e.lineWrapping&&s==i&&(!r.main.empty||r.main.head!=i)&&e.inputState.lastTouchTime>Date.now()-100){let t=e.coordsAtPos(i,-1),s=0;t&&(s=e.inputState.lastTouchY<=t.bottom?-1:1),this.newSel=An.create([An.cursor(i,s)])}else this.newSel=An.single(s,i)}}}function pc(e,t,i,s){if(e.isComposite()){let o=-1,n=-1,r=-1,a=-1;for(let l=0,h=s,c=s;l<e.children.length;l++){let s=e.children[l],d=h+s.length;if(h<t&&d>i)return pc(s,t,i,h);if(d>=t&&-1==o&&(o=l,n=h),h>i&&s.dom.parentNode==e.dom){r=l,a=c;break}c=d,h=d+s.breakAfter}return{from:n,to:a<0?s+e.length:a,startDOM:(o?e.children[o-1].dom.nextSibling:null)||e.dom.firstChild,endDOM:r<e.children.length&&r>=0?e.children[r].dom:null}}return e.isText()?{from:s,to:s+e.length,startDOM:e.dom,endDOM:e.dom.nextSibling}:null}function gc(e,t){let i,{newSel:s}=t,{state:o}=e,n=o.selection.main,r=e.inputState.lastKeyTime>Date.now()-100?e.inputState.lastKeyCode:-1;if(t.bounds){let{from:e,to:s}=t.bounds,a=n.from,l=null;(8===r||pa.android&&t.text.length<s-e)&&(a=n.to,l="end");let h,c,d=o.doc.sliceString(e,s,lc);!n.empty&&n.from>=e&&n.to<=s&&(t.typeOver||d!=t.text)&&d.slice(0,n.from-e)==t.text.slice(0,n.from-e)&&d.slice(n.to-e)==t.text.slice(h=t.text.length-(d.length-(n.to-e)))?i={from:n.from,to:n.to,insert:Zo.of(t.text.slice(n.from-e,h).split(lc))}:(c=bc(d,t.text,a-e,l))&&(pa.chrome&&13==r&&c.toB==c.from+2&&t.text.slice(c.from,c.toB)==lc+lc&&c.toB--,i={from:e+c.from,to:e+c.toA,insert:Zo.of(t.text.slice(c.from,c.toB).split(lc))})}else s&&(!e.hasFocus&&o.facet(Ul)||yc(s,n))&&(s=null);if(!i&&!s)return!1;if((pa.mac||pa.android)&&i&&i.from==i.to&&i.from==n.head-1&&/^\. ?$/.test(i.insert.toString())&&"off"==e.contentDOM.getAttribute("autocorrect")?(s&&2==i.insert.length&&(s=An.single(s.main.anchor-1,s.main.head-1)),i={from:i.from,to:i.to,insert:Zo.of([i.insert.toString().replace("."," ")])}):o.doc.lineAt(n.from).to<n.to&&e.docView.lineHasWidget(n.to)&&e.inputState.insertingTextAt>Date.now()-50?i={from:n.from,to:n.to,insert:o.toText(e.inputState.insertingText)}:pa.chrome&&i&&i.from==i.to&&i.from==n.head&&"\n "==i.insert.toString()&&e.lineWrapping&&(s&&(s=An.single(s.main.anchor-1,s.main.head-1)),i={from:n.from,to:n.to,insert:Zo.of([" "])}),i)return mc(e,i,s,r);if(s&&!yc(s,n)){let t=!1,i="select";return e.inputState.lastSelectionTime>Date.now()-50&&("select"==e.inputState.lastSelectionOrigin&&(t=!0),i=e.inputState.lastSelectionOrigin,"select.pointer"==i&&(s=sc(o.facet(eh).map(t=>t(e)),s))),e.dispatch({selection:s,scrollIntoView:t,userEvent:i}),!0}return!1}function mc(e,t,i,s=-1){if(pa.ios&&e.inputState.flushIOSKey(t))return!0;let o=e.state.selection.main;if(pa.android&&(t.to==o.to&&(t.from==o.from||t.from==o.from-1&&" "==e.state.sliceDoc(t.from,o.from))&&1==t.insert.length&&2==t.insert.lines&&Za(e.contentDOM,"Enter",13)||(t.from==o.from-1&&t.to==o.to&&0==t.insert.length||8==s&&t.insert.length<t.to-t.from&&t.to>o.head)&&Za(e.contentDOM,"Backspace",8)||t.from==o.from&&t.to==o.to+1&&0==t.insert.length&&Za(e.contentDOM,"Delete",46)))return!0;let n,r=t.insert.toString();e.inputState.composing>=0&&e.inputState.composing++;let a=()=>n||(n=vc(e,t,i));return e.state.facet(Rl).some(i=>i(e,t.from,t.to,r,a))||e.dispatch(a()),!0}function vc(e,t,i){let s,o=e.state,n=o.selection.main,r=-1;if(t.from==t.to&&t.from<n.from||t.from>n.to){let i=t.from<n.from?-1:1,s=i<0?n.from:n.to,a=ic(o.facet(eh).map(t=>t(e)),s,i);t.from==a&&(r=a)}if(r>-1)s={changes:t,selection:An.cursor(t.from+t.insert.length,-1)};else if(t.from>=n.from&&t.to<=n.to&&t.to-t.from>=(n.to-n.from)/3&&(!i||i.main.empty&&i.main.from==t.from+t.insert.length)&&e.inputState.composing<0){let i=n.from<t.from?o.sliceDoc(n.from,t.from):"",r=n.to>t.to?o.sliceDoc(t.to,n.to):"";s=o.replaceSelection(e.state.toText(i+t.insert.sliceString(0,void 0,e.state.lineBreak)+r))}else{let r=o.changes(t),a=i&&i.main.to<=r.newLength?i.main:void 0;if(o.selection.ranges.length>1&&(e.inputState.composing>=0||e.inputState.compositionPendingChange)&&t.to<=n.to+10&&t.to>=n.to-10){let l,h=e.state.sliceDoc(t.from,t.to),c=i&&zh(e,i.main.head);if(c){let e=t.insert.length-(t.to-t.from);l={from:c.from,to:c.to-e}}else l=e.state.doc.lineAt(n.head);let d=n.to-t.to;s=o.changeByRange(i=>{if(i.from==n.from&&i.to==n.to)return{changes:r,range:a||i.map(r)};let s=i.to-d,c=s-h.length;if(e.state.sliceDoc(c,s)!=h||s>=l.from&&c<=l.to)return{range:i};let u=o.changes({from:c,to:s,insert:t.insert}),f=i.to-n.to;return{changes:u,range:a?An.range(Math.max(0,a.anchor+f),Math.max(0,a.head+f)):i.map(u)}})}else s={changes:r,selection:a&&o.selection.replaceRange(a)}}let a="input.type";return(e.composing||e.inputState.compositionPendingChange&&e.inputState.compositionEndedAt>Date.now()-50)&&(e.inputState.compositionPendingChange=!1,a+=".compose",e.inputState.compositionFirstChange&&(a+=".start",e.inputState.compositionFirstChange=!1)),o.update(s,{userEvent:a,scrollIntoView:!0})}function bc(e,t,i,s){let o=Math.min(e.length,t.length),n=0;for(;n<o&&e.charCodeAt(n)==t.charCodeAt(n);)n++;if(n==o&&e.length==t.length)return null;let r=e.length,a=t.length;for(;r>0&&a>0&&e.charCodeAt(r-1)==t.charCodeAt(a-1);)r--,a--;if("end"==s){i-=r+Math.max(0,n-Math.min(r,a))-n}if(r<n&&e.length<t.length){n-=i<=n&&i>=r?n-i:0,a=n+(a-r),r=n}else if(a<n){n-=i<=n&&i>=a?n-i:0,r=n+(r-a),a=n}return{from:n,toA:r,toB:a}}function _c(e){let t=[];if(e.root.activeElement!=e.contentDOM)return t;let{anchorNode:i,anchorOffset:s,focusNode:o,focusOffset:n}=e.observer.selectionRange;return i&&(t.push(new uc(i,s)),o==i&&n==s||t.push(new uc(o,n))),t}function wc(e,t){if(0==e.length)return null;let i=e[0].pos,s=2==e.length?e[1].pos:i;return i>-1&&s>-1?An.single(i+t,s+t):null}function yc(e,t){return t.head==e.main.head&&t.anchor==e.main.anchor}class xc{setSelectionOrigin(e){this.lastSelectionOrigin=e,this.lastSelectionTime=Date.now()}constructor(e){this.view=e,this.lastKeyCode=0,this.lastKeyTime=0,this.touchActive=!1,this.lastTouchTime=0,this.lastTouchX=0,this.lastTouchY=0,this.lastFocusTime=0,this.lastScrollTop=0,this.lastScrollLeft=0,this.lastWheelEvent=0,this.pendingIOSKey=void 0,this.lastIOSMomentumScroll=0,this.tabFocusMode=-1,this.lastSelectionOrigin=null,this.lastSelectionTime=0,this.lastContextMenu=0,this.scrollHandlers=[],this.handlers=Object.create(null),this.composing=-1,this.compositionFirstChange=null,this.compositionEndedAt=0,this.compositionPendingKey=!1,this.compositionPendingChange=!1,this.insertingText="",this.insertingTextAt=0,this.mouseSelection=null,this.draggedContent=null,this.handleEvent=this.handleEvent.bind(this),this.notifiedFocused=e.hasFocus,pa.safari&&e.contentDOM.addEventListener("input",()=>null),pa.gecko&&nd(e.contentDOM.ownerDocument)}handleEvent(e){Lc(this.view,e)&&!this.ignoreDuringComposition(e)&&("keydown"==e.type&&this.keydown(e)||(0!=this.view.updateState?Promise.resolve().then(()=>this.runHandlers(e.type,e)):this.runHandlers(e.type,e)))}runHandlers(e,t){let i=this.handlers[e];if(i){for(let e of i.observers)e(this.view,t);for(let e of i.handlers){if(t.defaultPrevented)break;if(e(this.view,t)){t.preventDefault();break}}}}ensureHandlers(e){let t=Sc(e),i=this.handlers,s=this.view.contentDOM;for(let e in t)if("scroll"!=e){let o=!t[e].handlers.length,n=i[e];n&&o!=!n.handlers.length&&(s.removeEventListener(e,this.handleEvent),n=null),n||s.addEventListener(e,this.handleEvent,{passive:o})}for(let e in i)"scroll"==e||t[e]||s.removeEventListener(e,this.handleEvent);this.handlers=t}keydown(e){if(this.lastKeyCode=e.keyCode,this.lastKeyTime=Date.now(),9==e.keyCode&&this.tabFocusMode>-1&&(!this.tabFocusMode||Date.now()<=this.tabFocusMode))return!0;if(this.tabFocusMode>0&&27!=e.keyCode&&Pc.indexOf(e.keyCode)<0&&(this.tabFocusMode=-1),pa.android&&pa.chrome&&!e.synthetic&&(13==e.keyCode||8==e.keyCode))return this.view.observer.delayAndroidKey(e.key,e.keyCode),!0;if(pa.ios&&!e.synthetic&&!e.altKey&&!e.metaKey&&(Oc.some(t=>t.keyCode==e.keyCode)&&!e.ctrlKey||Ac.indexOf(e.key)>-1&&e.ctrlKey)){let t={ctrlKey:e.ctrlKey,altKey:e.altKey,metaKey:e.metaKey,shiftKey:e.shiftKey};return t.shiftKey&&pa.ios&&!/^(off|none)$/.test(this.view.contentDOM.autocapitalize)&&kc(this.view.win)&&(t.shiftKey=!1),this.pendingIOSKey={key:e.key,keyCode:e.keyCode,mods:t},setTimeout(()=>this.flushIOSKey(),250),!0}return 229!=e.keyCode&&this.view.observer.forceFlush(),!1}flushIOSKey(e){let t=this.pendingIOSKey;return!!t&&(!("Enter"==t.key&&e&&e.from<e.to&&/^\S+$/.test(e.insert.toString()))&&(this.pendingIOSKey=void 0,Za(this.view.contentDOM,t.key,t.keyCode,t.mods)))}ignoreDuringComposition(e){return!(!/^key/.test(e.type)||e.synthetic)&&(this.composing>0||!!(pa.safari&&!pa.ios&&this.compositionPendingKey&&Date.now()-this.compositionEndedAt<100)&&(this.compositionPendingKey=!1,!0))}startMouseSelection(e){this.mouseSelection&&this.mouseSelection.destroy(),this.mouseSelection=e}update(e){this.view.observer.update(e),this.mouseSelection&&this.mouseSelection.update(e),this.draggedContent&&e.docChanged&&(this.draggedContent=this.draggedContent.map(e.changes)),e.transactions.length&&(this.lastKeyCode=this.lastSelectionTime=0)}destroy(){this.mouseSelection&&this.mouseSelection.destroy()}}function kc(e){return!!e.visualViewport&&e.visualViewport.height*e.visualViewport.scale/e.document.documentElement.clientHeight<.85}function Cc(e,t){return(i,s)=>{try{return t.call(e,s,i)}catch(e){Wl(i.state,e)}}}function Sc(e){let t=Object.create(null);function i(e){return t[e]||(t[e]={observers:[],handlers:[]})}for(let t of e){let e=t.spec,s=e&&e.plugin.domEventHandlers,o=e&&e.plugin.domEventObservers;if(s)for(let e in s){let o=s[e];o&&i(e).handlers.push(Cc(t.value,o))}if(o)for(let e in o){let s=o[e];s&&i(e).observers.push(Cc(t.value,s))}}for(let e in Bc)i(e).handlers.push(Bc[e]);for(let e in Nc)i(e).observers.push(Nc[e]);return t}const Oc=[{key:"Backspace",keyCode:8,inputType:"deleteContentBackward"},{key:"Enter",keyCode:13,inputType:"insertParagraph"},{key:"Enter",keyCode:13,inputType:"insertLineBreak"},{key:"Delete",keyCode:46,inputType:"deleteContentForward"}],Ac="dthko",Pc=[16,17,18,20,91,92,224,225],Tc=6;function Mc(e){return.7*Math.max(0,e)+8}function $c(e,t){return Math.max(Math.abs(e.clientX-t.clientX),Math.abs(e.clientY-t.clientY))}class Ic{constructor(e,t,i,s){this.view=e,this.startEvent=t,this.style=i,this.mustSelect=s,this.scrollSpeed={x:0,y:0},this.scrolling=-1,this.lastEvent=t,this.scrollParents=Ua(e.contentDOM),this.atoms=e.state.facet(eh).map(t=>t(e));let o=e.contentDOM.ownerDocument;o.addEventListener("mousemove",this.move=this.move.bind(this)),o.addEventListener("mouseup",this.up=this.up.bind(this)),this.extend=t.shiftKey,this.multiple=e.state.facet(_r.allowMultipleSelections)&&Rc(e,t),this.dragging=!(!Dc(e,t)||1!=Qc(t))&&null}start(e){!1===this.dragging&&this.select(e)}move(e){if(0==e.buttons)return this.destroy();if(this.dragging||null==this.dragging&&$c(this.startEvent,e)<10)return;this.select(this.lastEvent=e);let t=0,i=0,s=0,o=0,n=this.view.win.innerWidth,r=this.view.win.innerHeight;this.scrollParents.x&&({left:s,right:n}=this.scrollParents.x.getBoundingClientRect()),this.scrollParents.y&&({top:o,bottom:r}=this.scrollParents.y.getBoundingClientRect());let a=oh(this.view);e.clientX-a.left<=s+6?t=-Mc(s-e.clientX):e.clientX+a.right>=n-6&&(t=Mc(e.clientX-n)),e.clientY-a.top<=o+6?i=-Mc(o-e.clientY):e.clientY+a.bottom>=r-6&&(i=Mc(e.clientY-r)),this.setScrollSpeed(t,i)}up(e){null==this.dragging&&this.select(this.lastEvent),this.dragging||e.preventDefault(),this.destroy()}destroy(){this.setScrollSpeed(0,0);let e=this.view.contentDOM.ownerDocument;e.removeEventListener("mousemove",this.move),e.removeEventListener("mouseup",this.up),this.view.inputState.mouseSelection=this.view.inputState.draggedContent=null}setScrollSpeed(e,t){this.scrollSpeed={x:e,y:t},e||t?this.scrolling<0&&(this.scrolling=setInterval(()=>this.scroll(),50)):this.scrolling>-1&&(clearInterval(this.scrolling),this.scrolling=-1)}scroll(){let{x:e,y:t}=this.scrollSpeed;e&&this.scrollParents.x&&(this.scrollParents.x.scrollLeft+=e,e=0),t&&this.scrollParents.y&&(this.scrollParents.y.scrollTop+=t,t=0),(e||t)&&this.view.win.scrollBy(e,t),!1===this.dragging&&this.select(this.lastEvent)}select(e){let{view:t}=this,i=sc(this.atoms,this.style.get(e,this.extend,this.multiple));!this.mustSelect&&i.eq(t.state.selection,!1===this.dragging)||this.view.dispatch({selection:i,userEvent:"select.pointer"}),this.mustSelect=!1}update(e){e.transactions.some(e=>e.isUserEvent("input.type"))?this.destroy():this.style.update(e)&&setTimeout(()=>this.select(this.lastEvent),20)}}function Rc(e,t){let i=e.state.facet(Pl);return i.length?i[0](t):pa.mac?t.metaKey:t.ctrlKey}function Ec(e,t){let i=e.state.facet(Tl);return i.length?i[0](t):pa.mac?!t.altKey:!t.ctrlKey}function Dc(e,t){let{main:i}=e.state.selection;if(i.empty)return!1;let s=$a(e.root);if(!s||0==s.rangeCount)return!0;let o=s.getRangeAt(0).getClientRects();for(let e=0;e<o.length;e++){let i=o[e];if(i.left<=t.clientX&&i.right>=t.clientX&&i.top<=t.clientY&&i.bottom>=t.clientY)return!0}return!1}function Lc(e,t){if(!t.bubbles)return!0;if(t.defaultPrevented)return!1;for(let i,s=t.target;s!=e.contentDOM;s=s.parentNode)if(!s||11==s.nodeType||(i=hh.get(s))&&i.isWidget()&&!i.isHidden&&i.widget.ignoreEvent(t))return!1;return!0}const Bc=Object.create(null),Nc=Object.create(null),zc=pa.ie&&pa.ie_version<15||pa.ios&&pa.webkit_version<604;function Hc(e){let t=e.dom.parentNode;if(!t)return;let i=t.appendChild(document.createElement("textarea"));i.style.cssText="position: fixed; left: -10000px; top: 10px",i.focus(),setTimeout(()=>{e.focus(),i.remove(),Gc(e,i.value)},50)}function Vc(e,t,i){for(let s of e.facet(t))i=s(i,e);return i}function Gc(e,t){t=Vc(e.state,Dl,t);let i,{state:s}=e,o=1,n=s.toText(t),r=n.lines==s.selection.ranges.length,a=null!=ed&&s.selection.ranges.every(e=>e.empty)&&ed==n.toString();if(a){let e=-1;i=s.changeByRange(i=>{let a=s.doc.lineAt(i.from);if(a.from==e)return{range:i};e=a.from;let l=s.toText((r?n.line(o++).text:t)+s.lineBreak);return{changes:{from:a.from,insert:l},range:An.cursor(i.from+l.length)}})}else i=r?s.changeByRange(e=>{let t=n.line(o++);return{changes:{from:e.from,to:e.to,insert:t.text},range:An.cursor(e.from+t.length)}}):s.replaceSelection(n);e.dispatch(i,{userEvent:"input.paste",scrollIntoView:!0})}function Wc(e,t,i,s){if(1==s)return An.cursor(t,i);if(2==s)return Yh(e.state,t,i);{let s=e.docView.lineAt(t,i),o=e.state.doc.lineAt(s?s.posAtEnd:t),n=s?s.posAtStart:o.from,r=s?s.posAtEnd:o.to;return r<e.state.doc.length&&r==o.to&&r++,An.undirectionalRange(n,r)}}Nc.scroll=e=>{let t=e.inputState;t.lastScrollTop=e.scrollDOM.scrollTop,t.lastScrollLeft=e.scrollDOM.scrollLeft,pa.ios&&!t.touchActive&&(t.lastIOSMomentumScroll=Date.now())},Nc.wheel=Nc.mousewheel=e=>{e.inputState.lastWheelEvent=Date.now()},Bc.keydown=(e,t)=>(e.inputState.setSelectionOrigin("select"),27==t.keyCode&&0!=e.inputState.tabFocusMode&&(e.inputState.tabFocusMode=Date.now()+2e3),!1),Nc.touchstart=(e,t)=>{let i=e.inputState,s=t.targetTouches[0];i.touchActive=!0,i.lastTouchTime=Date.now(),s&&(i.lastTouchX=s.clientX,i.lastTouchY=s.clientY),i.setSelectionOrigin("select.pointer")},Nc.touchmove=e=>{e.inputState.setSelectionOrigin("select.pointer")},Nc.touchend=(e,t)=>{e.inputState.touchActive=!1},Bc.mousedown=(e,t)=>{if(e.observer.flush(),e.inputState.lastTouchTime>Date.now()-2e3)return!1;let i=null;for(let s of e.state.facet(Ml))if(i=s(e,t),i)break;if(i||0!=t.button||(i=Yc(e,t)),i){let s=!e.hasFocus;e.inputState.startMouseSelection(new Ic(e,t,i,s)),s&&e.observer.ignore(()=>{Xa(e.contentDOM);let t=e.root.activeElement;t&&!t.contains(e.contentDOM)&&t.blur()});let o=e.inputState.mouseSelection;if(o)return o.start(t),!1===o.dragging}else e.inputState.setSelectionOrigin("select.pointer");return!1};const Uc=pa.ie&&pa.ie_version<=11;let jc=null,Fc=0,qc=0;function Qc(e){if(!Uc)return e.detail;let t=jc,i=qc;return jc=e,qc=Date.now(),Fc=!t||i>Date.now()-400&&Math.abs(t.clientX-e.clientX)<2&&Math.abs(t.clientY-e.clientY)<2?(Fc+1)%3:1}function Yc(e,t){let i=e.posAndSideAtCoords({x:t.clientX,y:t.clientY},!1),s=Qc(t),o=e.state.selection;return{update(e){e.docChanged&&(i.pos=e.changes.mapPos(i.pos),o=o.map(e.changes))},get(t,n,r){let a,l=e.posAndSideAtCoords({x:t.clientX,y:t.clientY},!1),h=Wc(e,l.pos,l.assoc,s);if(i.pos!=l.pos&&!n){let t=Wc(e,i.pos,i.assoc,s),o=Math.min(t.from,h.from),n=Math.max(t.to,h.to);h=o<h.from?An.range(o,n,h.assoc):An.range(n,o,h.assoc)}return n?o.replaceRange(o.main.extend(h.from,h.to,h.assoc)):r&&1==s&&o.ranges.length>1&&(a=Xc(o,l.pos))?a:r?o.addRange(h):An.create([h])}}}function Xc(e,t){for(let i=0;i<e.ranges.length;i++){let{from:s,to:o}=e.ranges[i];if(s<=t&&o>=t)return An.create(e.ranges.slice(0,i).concat(e.ranges.slice(i+1)),e.mainIndex==i?0:e.mainIndex-(e.mainIndex>i?1:0))}return null}function Kc(e,t,i,s){if(!(i=Vc(e.state,Dl,i)))return;let o=e.posAtCoords({x:t.clientX,y:t.clientY},!1),{draggedContent:n}=e.inputState,r=s&&n&&Ec(e,t)?{from:n.from,to:n.to}:null,a={from:o,insert:i},l=e.state.changes(r?[r,a]:a);e.focus(),e.dispatch({changes:l,selection:{anchor:l.mapPos(o,-1),head:l.mapPos(o,1)},userEvent:r?"move.drop":"input.drop"}),e.inputState.draggedContent=null}function Zc(e,t){let i=e.dom.parentNode;if(!i)return;let s=i.appendChild(document.createElement("textarea"));s.style.cssText="position: fixed; left: -10000px; top: 10px",s.value=t,s.focus(),s.selectionEnd=t.length,s.selectionStart=0,setTimeout(()=>{s.remove(),e.focus()},50)}function Jc(e){let t=[],i=[],s=!1;for(let s of e.selection.ranges)s.empty||(t.push(e.sliceDoc(s.from,s.to)),i.push(s));if(!t.length){let o=-1;for(let{from:s}of e.selection.ranges){let n=e.doc.lineAt(s);n.number>o&&(t.push(n.text),i.push({from:n.from,to:Math.min(e.doc.length,n.to+1)})),o=n.number}s=!0}return{text:Vc(e,Ll,t.join(e.lineBreak)),ranges:i,linewise:s}}Bc.dragstart=(e,t)=>{let{selection:{main:i}}=e.state;if(t.target.draggable){let s=e.docView.tile.nearest(t.target);if(s&&s.isWidget()){let e=s.posAtStart,t=e+s.length;(e>=i.to||t<=i.from)&&(i=An.undirectionalRange(e,t))}}let{inputState:s}=e;return s.mouseSelection&&(s.mouseSelection.dragging=!0),s.draggedContent=i,t.dataTransfer&&(t.dataTransfer.setData("Text",Vc(e.state,Ll,e.state.sliceDoc(i.from,i.to))),t.dataTransfer.effectAllowed="copyMove"),!1},Bc.dragend=e=>(e.inputState.draggedContent=null,!1),Bc.drop=(e,t)=>{if(!t.dataTransfer)return!1;if(e.state.readOnly)return!0;let i=t.dataTransfer.files;if(i&&i.length){let s=Array(i.length),o=0,n=()=>{++o==i.length&&Kc(e,t,s.filter(e=>null!=e).join(e.state.lineBreak),!1)};for(let e=0;e<i.length;e++){let t=new FileReader;t.onerror=n,t.onload=()=>{/[\x00-\x08\x0e-\x1f]{2}/.test(t.result)||(s[e]=t.result),n()},t.readAsText(i[e])}return!0}{let i=t.dataTransfer.getData("Text");if(i)return Kc(e,t,i,!0),!0}return!1},Bc.paste=(e,t)=>{if(e.state.readOnly)return!0;e.observer.flush();let i=zc?null:t.clipboardData;return i?(Gc(e,i.getData("text/plain")||i.getData("text/uri-list")),!0):(Hc(e),!1)};let ed=null;Bc.copy=Bc.cut=(e,t)=>{if(!Ra(e.contentDOM,e.observer.selectionRange))return!1;let{text:i,ranges:s,linewise:o}=Jc(e.state);if(!i&&!o)return!1;ed=o?i:null,"cut"!=t.type||e.state.readOnly||e.dispatch({changes:s,scrollIntoView:!0,userEvent:"delete.cut"});let n=zc?null:t.clipboardData;return n?(n.clearData(),n.setData("text/plain",i),!0):(Zc(e,i),!1)};const td=tr.define();function id(e,t){let i=[];for(let s of e.facet(El)){let o=s(e,t);o&&i.push(o)}return i.length?e.update({effects:i,annotations:td.of(!0)}):null}function sd(e){setTimeout(()=>{let t=e.hasFocus;if(t!=e.inputState.notifiedFocused){let i=id(e.state,t);i?e.dispatch(i):e.update([])}},10)}Nc.focus=e=>{e.inputState.lastFocusTime=Date.now(),e.scrollDOM.scrollTop||!e.inputState.lastScrollTop&&!e.inputState.lastScrollLeft||(e.scrollDOM.scrollTop=e.inputState.lastScrollTop,e.scrollDOM.scrollLeft=e.inputState.lastScrollLeft),sd(e)},Nc.blur=e=>{e.observer.clearSelectionRange(),sd(e)},Nc.compositionstart=Nc.compositionupdate=e=>{e.observer.editContext||(null==e.inputState.compositionFirstChange&&(e.inputState.compositionFirstChange=!0),e.inputState.composing<0&&(e.inputState.composing=0))},Nc.compositionend=e=>{e.observer.editContext||(e.inputState.composing=-1,e.inputState.compositionEndedAt=Date.now(),e.inputState.compositionPendingKey=!0,e.inputState.compositionPendingChange=e.observer.pendingRecords().length>0,e.inputState.compositionFirstChange=null,pa.chrome&&pa.android?e.observer.flushSoon():e.inputState.compositionPendingChange?Promise.resolve().then(()=>e.observer.flush()):setTimeout(()=>{e.inputState.composing<0&&e.docView.hasComposition&&e.update([])},50))},Nc.contextmenu=e=>{e.inputState.lastContextMenu=Date.now()},Bc.beforeinput=(e,t)=>{var i,s;if("insertText"!=t.inputType&&"insertCompositionText"!=t.inputType||(e.inputState.insertingText=t.data,e.inputState.insertingTextAt=Date.now()),"insertReplacementText"==t.inputType&&e.observer.editContext){let s=null===(i=t.dataTransfer)||void 0===i?void 0:i.getData("text/plain"),o=t.getTargetRanges();if(s&&o.length){let t=o[0],i=e.posAtDOM(t.startContainer,t.startOffset),n=e.posAtDOM(t.endContainer,t.endOffset);return mc(e,{from:i,to:n,insert:e.state.toText(s)},null),!0}}let o;if(pa.chrome&&pa.android&&(o=Oc.find(e=>e.inputType==t.inputType))&&(e.observer.delayAndroidKey(o.key,o.keyCode),"Backspace"==o.key||"Delete"==o.key)){let t=(null===(s=window.visualViewport)||void 0===s?void 0:s.height)||0;setTimeout(()=>{var i;((null===(i=window.visualViewport)||void 0===i?void 0:i.height)||0)>t+10&&e.hasFocus&&(e.contentDOM.blur(),e.focus())},100)}return pa.ios&&"deleteContentForward"==t.inputType&&e.observer.flushSoon(),pa.safari&&"insertText"==t.inputType&&e.inputState.composing>=0&&setTimeout(()=>Nc.compositionend(e,t),20),!1};const od=new Set;function nd(e){od.has(e)||(od.add(e),e.addEventListener("copy",()=>{}),e.addEventListener("cut",()=>{}))}const rd=["pre-wrap","normal","pre-line","break-spaces"];let ad=!1;function ld(){ad=!1}class hd{constructor(e){this.lineWrapping=e,this.doc=Zo.empty,this.heightSamples={},this.lineHeight=14,this.charWidth=7,this.textHeight=14,this.lineLength=30}heightForGap(e,t){let i=this.doc.lineAt(t).number-this.doc.lineAt(e).number+1;return this.lineWrapping&&(i+=Math.max(0,Math.ceil((t-e-i*this.lineLength*.5)/this.lineLength))),this.lineHeight*i}heightForLine(e){if(!this.lineWrapping)return this.lineHeight;return(1+Math.max(0,Math.ceil((e-this.lineLength)/Math.max(1,this.lineLength-5))))*this.lineHeight}setDoc(e){return this.doc=e,this}mustRefreshForWrapping(e){return rd.indexOf(e)>-1!=this.lineWrapping}mustRefreshForHeights(e){let t=!1;for(let i=0;i<e.length;i++){let s=e[i];s<0?i++:this.heightSamples[Math.floor(10*s)]||(t=!0,this.heightSamples[Math.floor(10*s)]=!0)}return t}refresh(e,t,i,s,o,n){let r=rd.indexOf(e)>-1,a=Math.abs(t-this.lineHeight)>.3||this.lineWrapping!=r;if(this.lineWrapping=r,this.lineHeight=t,this.charWidth=i,this.textHeight=s,this.lineLength=o,a){this.heightSamples={};for(let e=0;e<n.length;e++){let t=n[e];t<0?e++:this.heightSamples[Math.floor(10*t)]=!0}}return a}}class cd{constructor(e,t){this.from=e,this.heights=t,this.index=0}get more(){return this.index<this.heights.length}}class dd{constructor(e,t,i,s,o){this.from=e,this.length=t,this.top=i,this.height=s,this._content=o}get type(){return"number"==typeof this._content?xa.Text:Array.isArray(this._content)?this._content:this._content.type}get to(){return this.from+this.length}get bottom(){return this.top+this.height}get widget(){return this._content instanceof Oa?this._content.widget:null}get widgetLineBreaks(){return"number"==typeof this._content?this._content:0}join(e){let t=(Array.isArray(this._content)?this._content:[this]).concat(Array.isArray(e._content)?e._content:[e]);return new dd(this.from,this.length+e.length,this.top,this.height+e.height,t)}}var ud=function(e){return e[e.ByPos=0]="ByPos",e[e.ByHeight=1]="ByHeight",e[e.ByPosNoHeight=2]="ByPosNoHeight",e}(ud||(ud={}));const fd=.001;class pd{constructor(e,t,i=2){this.length=e,this.height=t,this.flags=i}get outdated(){return(2&this.flags)>0}set outdated(e){this.flags=(e?2:0)|-3&this.flags}setHeight(e){this.height!=e&&(Math.abs(this.height-e)>fd&&(ad=!0),this.height=e)}replace(e,t,i){return pd.of(i)}decomposeLeft(e,t){t.push(this)}decomposeRight(e,t){t.push(this)}applyChanges(e,t,i,s){let o=this,n=i.doc;for(let r=s.length-1;r>=0;r--){let{fromA:a,toA:l,fromB:h,toB:c}=s[r],d=o.lineAt(a,ud.ByPosNoHeight,i.setDoc(t),0,0),u=d.to>=l?d:o.lineAt(l,ud.ByPosNoHeight,i,0,0);for(c+=u.to-l,l=u.to;r>0&&d.from<=s[r-1].toA;)a=s[r-1].fromA,h=s[r-1].fromB,r--,a<d.from&&(d=o.lineAt(a,ud.ByPosNoHeight,i,0,0));h+=d.from-a,a=d.from;let f=kd.build(i.setDoc(n),e,h,c);o=gd(o,o.replace(a,l,f))}return o.updateHeight(i,0)}static empty(){return new bd(0,0,0)}static of(e){if(1==e.length)return e[0];let t=0,i=e.length,s=0,o=0;for(;;)if(t==i)if(s>2*o){let o=e[t-1];o.break?e.splice(--t,1,o.left,null,o.right):e.splice(--t,1,o.left,o.right),i+=1+o.break,s-=o.size}else{if(!(o>2*s))break;{let t=e[i];t.break?e.splice(i,1,t.left,null,t.right):e.splice(i,1,t.left,t.right),i+=2+t.break,o-=t.size}}else if(s<o){let i=e[t++];i&&(s+=i.size)}else{let t=e[--i];t&&(o+=t.size)}let n=0;return null==e[t-1]?(n=1,t--):null==e[t]&&(n=1,i++),new wd(pd.of(e.slice(0,t)),n,pd.of(e.slice(i)))}}function gd(e,t){return e==t?e:(e.constructor!=t.constructor&&(ad=!0),t)}pd.prototype.size=1;const md=ka.replace({});class vd extends pd{constructor(e,t,i){super(e,t),this.deco=i,this.spaceAbove=0}mainBlock(e,t){return new dd(t,this.length,e+this.spaceAbove,this.height-this.spaceAbove,this.deco||0)}blockAt(e,t,i,s){return this.spaceAbove&&e<i+this.spaceAbove?new dd(s,0,i,this.spaceAbove,md):this.mainBlock(i,s)}lineAt(e,t,i,s,o){let n=this.mainBlock(s,o);return this.spaceAbove?this.blockAt(0,i,s,o).join(n):n}forEachLine(e,t,i,s,o,n){e<=o+this.length&&t>=o&&n(this.lineAt(0,ud.ByPos,i,s,o))}setMeasuredHeight(e){let t=e.heights[e.index++];t<0?(this.spaceAbove=-t,t=e.heights[e.index++]):this.spaceAbove=0,this.setHeight(t)}updateHeight(e,t=0,i=!1,s){return s&&s.from<=t&&s.more&&this.setMeasuredHeight(s),this.outdated=!1,this}toString(){return`block(${this.length})`}}class bd extends vd{constructor(e,t,i){super(e,t,null),this.collapsed=0,this.widgetHeight=0,this.breaks=0,this.spaceAbove=i}mainBlock(e,t){return new dd(t,this.length,e+this.spaceAbove,this.height-this.spaceAbove,this.breaks)}replace(e,t,i){let s=i[0];return 1==i.length&&(s instanceof bd||s instanceof _d&&4&s.flags)&&Math.abs(this.length-s.length)<10?(s instanceof _d?s=new bd(s.length,this.height,this.spaceAbove):s.height=this.height,this.outdated||(s.outdated=!1),s):pd.of(i)}updateHeight(e,t=0,i=!1,s){return s&&s.from<=t&&s.more?this.setMeasuredHeight(s):(i||this.outdated)&&(this.spaceAbove=0,this.setHeight(Math.max(this.widgetHeight,e.heightForLine(this.length-this.collapsed))+this.breaks*e.lineHeight)),this.outdated=!1,this}toString(){return`line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`}}class _d extends pd{constructor(e){super(e,0)}heightMetrics(e,t){let i,s=e.doc.lineAt(t).number,o=e.doc.lineAt(t+this.length).number,n=o-s+1,r=0;if(e.lineWrapping){let t=Math.min(this.height,e.lineHeight*n);i=t/n,this.length>n+1&&(r=(this.height-t)/(this.length-n-1))}else i=this.height/n;return{firstLine:s,lastLine:o,perLine:i,perChar:r}}blockAt(e,t,i,s){let{firstLine:o,lastLine:n,perLine:r,perChar:a}=this.heightMetrics(t,s);if(t.lineWrapping){let o=s+(e<t.lineHeight?0:Math.round(Math.max(0,Math.min(1,(e-i)/this.height))*this.length)),n=t.doc.lineAt(o),l=r+n.length*a,h=Math.max(i,e-l/2);return new dd(n.from,n.length,h,l,0)}{let s=Math.max(0,Math.min(n-o,Math.floor((e-i)/r))),{from:a,length:l}=t.doc.line(o+s);return new dd(a,l,i+r*s,r,0)}}lineAt(e,t,i,s,o){if(t==ud.ByHeight)return this.blockAt(e,i,s,o);if(t==ud.ByPosNoHeight){let{from:t,to:s}=i.doc.lineAt(e);return new dd(t,s-t,0,0,0)}let{firstLine:n,perLine:r,perChar:a}=this.heightMetrics(i,o),l=i.doc.lineAt(e),h=r+l.length*a,c=l.number-n,d=s+r*c+a*(l.from-o-c);return new dd(l.from,l.length,Math.max(s,Math.min(d,s+this.height-h)),h,0)}forEachLine(e,t,i,s,o,n){e=Math.max(e,o),t=Math.min(t,o+this.length);let{firstLine:r,perLine:a,perChar:l}=this.heightMetrics(i,o);for(let h=e,c=s;h<=t;){let t=i.doc.lineAt(h);if(h==e){let i=t.number-r;c+=a*i+l*(e-o-i)}let s=a+l*t.length;n(new dd(t.from,t.length,c,s,0)),c+=s,h=t.to+1}}replace(e,t,i){let s=this.length-t;if(s>0){let e=i[i.length-1];e instanceof _d?i[i.length-1]=new _d(e.length+s):i.push(null,new _d(s-1))}if(e>0){let t=i[0];t instanceof _d?i[0]=new _d(e+t.length):i.unshift(new _d(e-1),null)}return pd.of(i)}decomposeLeft(e,t){t.push(new _d(e-1),null)}decomposeRight(e,t){t.push(null,new _d(this.length-e-1))}updateHeight(e,t=0,i=!1,s){let o=t+this.length;if(s&&s.from<=t+this.length&&s.more){let i=[],n=Math.max(t,s.from),r=-1;for(s.from>t&&i.push(new _d(s.from-t-1).updateHeight(e,t));n<=o&&s.more;){let t=e.doc.lineAt(n).length;i.length&&i.push(null);let o=s.heights[s.index++],a=0;o<0&&(a=-o,o=s.heights[s.index++]),-1==r?r=o:Math.abs(o-r)>=fd&&(r=-2);let l=new bd(t,o,a);l.outdated=!1,i.push(l),n+=t+1}n<=o&&i.push(null,new _d(o-n).updateHeight(e,n));let a=pd.of(i);return(r<0||Math.abs(a.height-this.height)>=fd||Math.abs(r-this.heightMetrics(e,t).perLine)>=fd)&&(ad=!0),gd(this,a)}return(i||this.outdated)&&(this.setHeight(e.heightForGap(t,t+this.length)),this.outdated=!1),this}toString(){return`gap(${this.length})`}}class wd extends pd{constructor(e,t,i){super(e.length+t+i.length,e.height+i.height,t|(e.outdated||i.outdated?2:0)),this.left=e,this.right=i,this.size=e.size+i.size}get break(){return 1&this.flags}blockAt(e,t,i,s){let o=i+this.left.height;return e<o?this.left.blockAt(e,t,i,s):this.right.blockAt(e,t,o,s+this.left.length+this.break)}lineAt(e,t,i,s,o){let n=s+this.left.height,r=o+this.left.length+this.break,a=t==ud.ByHeight?e<n:e<r,l=a?this.left.lineAt(e,t,i,s,o):this.right.lineAt(e,t,i,n,r);if(this.break||(a?l.to<r:l.from>r))return l;let h=t==ud.ByPosNoHeight?ud.ByPosNoHeight:ud.ByPos;return a?l.join(this.right.lineAt(r,h,i,n,r)):this.left.lineAt(r,h,i,s,o).join(l)}forEachLine(e,t,i,s,o,n){let r=s+this.left.height,a=o+this.left.length+this.break;if(this.break)e<a&&this.left.forEachLine(e,t,i,s,o,n),t>=a&&this.right.forEachLine(e,t,i,r,a,n);else{let l=this.lineAt(a,ud.ByPos,i,s,o);e<l.from&&this.left.forEachLine(e,l.from-1,i,s,o,n),l.to>=e&&l.from<=t&&n(l),t>l.to&&this.right.forEachLine(l.to+1,t,i,r,a,n)}}replace(e,t,i){let s=this.left.length+this.break;if(t<s)return this.balanced(this.left.replace(e,t,i),this.right);if(e>this.left.length)return this.balanced(this.left,this.right.replace(e-s,t-s,i));let o=[];e>0&&this.decomposeLeft(e,o);let n=o.length;for(let e of i)o.push(e);if(e>0&&yd(o,n-1),t<this.length){let e=o.length;this.decomposeRight(t,o),yd(o,e)}return pd.of(o)}decomposeLeft(e,t){let i=this.left.length;if(e<=i)return this.left.decomposeLeft(e,t);t.push(this.left),this.break&&(i++,e>=i&&t.push(null)),e>i&&this.right.decomposeLeft(e-i,t)}decomposeRight(e,t){let i=this.left.length,s=i+this.break;if(e>=s)return this.right.decomposeRight(e-s,t);e<i&&this.left.decomposeRight(e,t),this.break&&e<s&&t.push(null),t.push(this.right)}balanced(e,t){return e.size>2*t.size||t.size>2*e.size?pd.of(this.break?[e,null,t]:[e,t]):(this.left=gd(this.left,e),this.right=gd(this.right,t),this.setHeight(e.height+t.height),this.outdated=e.outdated||t.outdated,this.size=e.size+t.size,this.length=e.length+this.break+t.length,this)}updateHeight(e,t=0,i=!1,s){let{left:o,right:n}=this,r=t+o.length+this.break,a=null;return s&&s.from<=t+o.length&&s.more?a=o=o.updateHeight(e,t,i,s):o.updateHeight(e,t,i),s&&s.from<=r+n.length&&s.more?a=n=n.updateHeight(e,r,i,s):n.updateHeight(e,r,i),a?this.balanced(o,n):(this.height=this.left.height+this.right.height,this.outdated=!1,this)}toString(){return this.left+(this.break?" ":"-")+this.right}}function yd(e,t){let i,s;null==e[t]&&(i=e[t-1])instanceof _d&&(s=e[t+1])instanceof _d&&e.splice(t-1,3,new _d(i.length+1+s.length))}const xd=5;class kd{constructor(e,t){this.pos=e,this.oracle=t,this.nodes=[],this.lineStart=-1,this.lineEnd=-1,this.covering=null,this.writtenTo=e}get isCovered(){return this.covering&&this.nodes[this.nodes.length-1]==this.covering}span(e,t){if(this.lineStart>-1){let e=Math.min(t,this.lineEnd),i=this.nodes[this.nodes.length-1];i instanceof bd?i.length+=e-this.pos:(e>this.pos||!this.isCovered)&&this.nodes.push(new bd(e-this.pos,-1,0)),this.writtenTo=e,t>e&&(this.nodes.push(null),this.writtenTo++,this.lineStart=-1)}this.pos=t}point(e,t,i){if(e<t||i.heightRelevant){let s=i.widget?i.widget.estimatedHeight:0,o=i.widget?i.widget.lineBreaks:0;s<0&&(s=this.oracle.lineHeight);let n=t-e;i.block?this.addBlock(new vd(n,s,i)):(n||o||s>=5)&&this.addLineDeco(s,o,n)}else t>e&&this.span(e,t);this.lineEnd>-1&&this.lineEnd<this.pos&&(this.lineEnd=this.oracle.doc.lineAt(this.pos).to)}enterLine(){if(this.lineStart>-1)return;let{from:e,to:t}=this.oracle.doc.lineAt(this.pos);this.lineStart=e,this.lineEnd=t,this.writtenTo<e&&((this.writtenTo<e-1||null==this.nodes[this.nodes.length-1])&&this.nodes.push(this.blankContent(this.writtenTo,e-1)),this.nodes.push(null)),this.pos>e&&this.nodes.push(new bd(this.pos-e,-1,0)),this.writtenTo=this.pos}blankContent(e,t){let i=new _d(t-e);return this.oracle.doc.lineAt(e).to==t&&(i.flags|=4),i}ensureLine(){this.enterLine();let e=this.nodes.length?this.nodes[this.nodes.length-1]:null;if(e instanceof bd)return e;let t=new bd(0,-1,0);return this.nodes.push(t),t}addBlock(e){this.enterLine();let t=e.deco;t&&t.startSide>0&&!this.isCovered&&this.ensureLine(),this.nodes.push(e),this.writtenTo=this.pos=this.pos+e.length,t&&t.endSide>0&&(this.covering=e)}addLineDeco(e,t,i){let s=this.ensureLine();s.length+=i,s.collapsed+=i,s.widgetHeight=Math.max(s.widgetHeight,e),s.breaks+=t,this.writtenTo=this.pos=this.pos+i}finish(e){let t=0==this.nodes.length?null:this.nodes[this.nodes.length-1];!(this.lineStart>-1)||t instanceof bd||this.isCovered?(this.writtenTo<this.pos||null==t)&&this.nodes.push(this.blankContent(this.writtenTo,this.pos)):this.nodes.push(new bd(0,-1,0));let i=e;for(let e of this.nodes)e instanceof bd&&e.updateHeight(this.oracle,i),i+=e?e.length:1;return this.nodes}static build(e,t,i,s){let o=new kd(i,e);return Or.spans(t,i,s,o,0),o.finish(i)}}function Cd(e,t,i){let s=new Sd;return Or.compare(e,t,i,s,0),s.changes}class Sd{constructor(){this.changes=[]}compareRange(){}comparePoint(e,t,i,s){(e<t||i&&i.heightRelevant||s&&s.heightRelevant)&&Ta(e,t,this.changes,5)}}function Od(e,t){let i=e.getBoundingClientRect(),s=e.ownerDocument,o=s.defaultView||window,n=Math.max(0,i.left),r=Math.min(o.innerWidth,i.right),a=Math.max(0,i.top),l=Math.min(o.innerHeight,i.bottom);for(let t=e.parentNode;t&&t!=s.body;)if(1==t.nodeType){let i=t,s=window.getComputedStyle(i);if((i.scrollHeight>i.clientHeight||i.scrollWidth>i.clientWidth)&&"visible"!=s.overflow){let s=i.getBoundingClientRect();n=Math.max(n,s.left),r=Math.min(r,s.right),a=Math.max(a,s.top),l=Math.min(t==e.parentNode?o.innerHeight:l,s.bottom)}t="absolute"==s.position||"fixed"==s.position?i.offsetParent:i.parentNode}else{if(11!=t.nodeType)break;t=t.host}return{left:n-i.left,right:Math.max(n,r)-i.left,top:a-(i.top+t),bottom:Math.max(a,l)-(i.top+t)}}function Ad(e){let t=e.getBoundingClientRect(),i=e.ownerDocument.defaultView||window;return t.left<i.innerWidth&&t.right>0&&t.top<i.innerHeight&&t.bottom>0}function Pd(e,t){let i=e.getBoundingClientRect();return{left:0,right:i.right-i.left,top:t,bottom:i.bottom-(i.top+t)}}class Td{constructor(e,t,i,s){this.from=e,this.to=t,this.size=i,this.displaySize=s}static same(e,t){if(e.length!=t.length)return!1;for(let i=0;i<e.length;i++){let s=e[i],o=t[i];if(s.from!=o.from||s.to!=o.to||s.size!=o.size)return!1}return!0}draw(e,t){return ka.replace({widget:new Md(this.displaySize*(t?e.scaleY:e.scaleX),t)}).range(this.from,this.to)}}class Md extends ya{constructor(e,t){super(),this.size=e,this.vertical=t}eq(e){return e.size==this.size&&e.vertical==this.vertical}toDOM(){let e=document.createElement("div");return this.vertical?e.style.height=this.size+"px":(e.style.width=this.size+"px",e.style.height="2px",e.style.display="inline-block"),e}get estimatedHeight(){return this.vertical?this.size:-1}}class $d{constructor(e,t){this.view=e,this.state=t,this.pixelViewport={left:0,right:window.innerWidth,top:0,bottom:0},this.inView=!0,this.paddingTop=0,this.paddingBottom=0,this.contentDOMWidth=0,this.contentDOMHeight=0,this.editorHeight=0,this.editorWidth=0,this.scaleX=1,this.scaleY=1,this.scrollOffset=0,this.scrolledToBottom=!1,this.scrollAnchorPos=0,this.scrollAnchorHeight=-1,this.scaler=Bd,this.scrollTarget=null,this.printing=!1,this.mustMeasureContent=!0,this.defaultTextDirection=nl.LTR,this.visibleRanges=[],this.mustEnforceCursorAssoc=!1;let i=t.facet(Xl).some(e=>"function"!=typeof e&&"cm-lineWrapping"==e.class);this.heightOracle=new hd(i),this.stateDeco=Nd(t),this.heightMap=pd.empty().applyChanges(this.stateDeco,Zo.empty,this.heightOracle.setDoc(t.doc),[new rh(0,0,0,t.doc.length)]);for(let e=0;e<2&&(this.viewport=this.getViewport(0,null),this.updateForViewport());e++);this.updateViewportLines(),this.lineGaps=this.ensureLineGaps([]),this.lineGapDeco=ka.set(this.lineGaps.map(e=>e.draw(this,!1))),this.scrollParent=e.scrollDOM,this.computeVisibleRanges()}updateForViewport(){let e=[this.viewport],{main:t}=this.state.selection;for(let i=0;i<=1;i++){let s=i?t.head:t.anchor;if(!e.some(({from:e,to:t})=>s>=e&&s<=t)){let{from:t,to:i}=this.lineBlockAt(s);e.push(new Id(t,i))}}return this.viewports=e.sort((e,t)=>e.from-t.from),this.updateScaler()}updateScaler(){let e=this.scaler;return this.scaler=this.heightMap.height<=7e6?Bd:new zd(this.heightOracle,this.heightMap,this.viewports),e.eq(this.scaler)?0:2}updateViewportLines(){this.viewportLines=[],this.heightMap.forEachLine(this.viewport.from,this.viewport.to,this.heightOracle.setDoc(this.state.doc),0,0,e=>{this.viewportLines.push(Hd(e,this.scaler))})}update(e,t=null){this.state=e.state;let i=this.stateDeco;this.stateDeco=Nd(this.state);let s=e.changedRanges,o=rh.extendWithRanges(s,Cd(i,this.stateDeco,e?e.changes:_n.empty(this.state.doc.length))),n=this.heightMap.height,r=this.scrolledToBottom?null:this.scrollAnchorAt(this.scrollOffset);ld(),this.heightMap=this.heightMap.applyChanges(this.stateDeco,e.startState.doc,this.heightOracle.setDoc(this.state.doc),o),(this.heightMap.height!=n||ad)&&(e.flags|=2),r?(this.scrollAnchorPos=e.changes.mapPos(r.from,-1),this.scrollAnchorHeight=r.top):(this.scrollAnchorPos=-1,this.scrollAnchorHeight=n);let a=o.length?this.mapViewport(this.viewport,e.changes):this.viewport;(t&&(t.range.head<a.from||t.range.head>a.to)||!this.viewportIsAppropriate(a))&&(a=this.getViewport(0,t));let l=a.from!=this.viewport.from||a.to!=this.viewport.to;this.viewport=a,e.flags|=this.updateForViewport(),(l||!e.changes.empty||2&e.flags)&&this.updateViewportLines(),(this.lineGaps.length||this.viewport.to-this.viewport.from>4e3)&&this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps,e.changes))),e.flags|=this.computeVisibleRanges(e.changes),t&&(this.scrollTarget=t),!this.mustEnforceCursorAssoc&&(e.selectionSet||e.focusChanged)&&e.view.lineWrapping&&e.state.selection.main.empty&&e.state.selection.main.assoc&&!e.state.facet(Nl)&&(this.mustEnforceCursorAssoc=!0)}measure(){let{view:e}=this,t=e.contentDOM,i=window.getComputedStyle(t),s=this.heightOracle,o=i.whiteSpace;this.defaultTextDirection="rtl"==i.direction?nl.RTL:nl.LTR;let n=this.heightOracle.mustRefreshForWrapping(o)||"refresh"===this.mustMeasureContent,r=t.getBoundingClientRect(),a=n||this.mustMeasureContent||this.contentDOMHeight!=r.height;this.contentDOMHeight=r.height,this.mustMeasureContent=!1;let l=0,h=0;if(r.width&&r.height){let{scaleX:e,scaleY:i}=Ga(t,r);(e>.005&&Math.abs(this.scaleX-e)>.005||i>.005&&Math.abs(this.scaleY-i)>.005)&&(this.scaleX=e,this.scaleY=i,l|=16,n=a=!0)}let c=(parseInt(i.paddingTop)||0)*this.scaleY,d=(parseInt(i.paddingBottom)||0)*this.scaleY;this.paddingTop==c&&this.paddingBottom==d||(this.paddingTop=c,this.paddingBottom=d,l|=18),this.editorWidth!=e.scrollDOM.clientWidth&&(s.lineWrapping&&(a=!0),this.editorWidth=e.scrollDOM.clientWidth,l|=16);let u=Ua(this.view.contentDOM,!1).y;u!=this.scrollParent&&(this.scrollParent=u,this.scrollAnchorHeight=-1,this.scrollOffset=0);let f=this.getScrollOffset();this.scrollOffset!=f&&(this.scrollAnchorHeight=-1,this.scrollOffset=f),this.scrolledToBottom=tl(this.scrollParent||e.win);let p=(this.printing?Pd:Od)(t,this.paddingTop),g=p.top-this.pixelViewport.top,m=p.bottom-this.pixelViewport.bottom;this.pixelViewport=p;let v=this.pixelViewport.bottom>this.pixelViewport.top&&this.pixelViewport.right>this.pixelViewport.left;if(v!=this.inView&&(this.inView=v,v&&(a=!0)),!this.inView&&!this.scrollTarget&&!Ad(e.dom))return 0;let b=r.width;if(this.contentDOMWidth==b&&this.editorHeight==e.scrollDOM.clientHeight||(this.contentDOMWidth=r.width,this.editorHeight=e.scrollDOM.clientHeight,l|=16),a){let t=e.docView.measureVisibleLineHeights(this.viewport);if(s.mustRefreshForHeights(t)&&(n=!0),n||s.lineWrapping&&Math.abs(b-this.contentDOMWidth)>s.charWidth){let{lineHeight:i,charWidth:r,textHeight:a}=e.docView.measureTextSize();n=i>0&&s.refresh(o,i,r,a,Math.max(5,b/r),t),n&&(e.docView.minWidth=0,l|=16)}g>0&&m>0?h=Math.max(g,m):g<0&&m<0&&(h=Math.min(g,m)),ld();for(let i of this.viewports){let o=i.from==this.viewport.from?t:e.docView.measureVisibleLineHeights(i);this.heightMap=(n?pd.empty().applyChanges(this.stateDeco,Zo.empty,this.heightOracle,[new rh(0,0,0,e.state.doc.length)]):this.heightMap).updateHeight(s,0,n,new cd(i.from,o))}ad&&(l|=2)}let _=!this.viewportIsAppropriate(this.viewport,h)||this.scrollTarget&&(this.scrollTarget.range.head<this.viewport.from||this.scrollTarget.range.head>this.viewport.to);return _&&(2&l&&(l|=this.updateScaler()),this.viewport=this.getViewport(h,this.scrollTarget),l|=this.updateForViewport()),(2&l||_)&&this.updateViewportLines(),(this.lineGaps.length||this.viewport.to-this.viewport.from>4e3)&&this.updateLineGaps(this.ensureLineGaps(n?[]:this.lineGaps,e)),l|=this.computeVisibleRanges(),this.mustEnforceCursorAssoc&&(this.mustEnforceCursorAssoc=!1,e.docView.enforceCursorAssoc()),l}get visibleTop(){return this.scaler.fromDOM(this.pixelViewport.top)}get visibleBottom(){return this.scaler.fromDOM(this.pixelViewport.bottom)}getViewport(e,t){let i=.5-Math.max(-.5,Math.min(.5,e/1e3/2)),s=this.heightMap,o=this.heightOracle,{visibleTop:n,visibleBottom:r}=this,a=new Id(s.lineAt(n-1e3*i,ud.ByHeight,o,0,0).from,s.lineAt(r+1e3*(1-i),ud.ByHeight,o,0,0).to);if(t){let{head:e}=t.range;if(e<a.from||e>a.to){let i,n=Math.min(this.editorHeight,this.pixelViewport.bottom-this.pixelViewport.top),r=s.lineAt(e,ud.ByPos,o,0,0);i="center"==t.y?(r.top+r.bottom)/2-n/2:"start"==t.y||"nearest"==t.y&&e<a.from?r.top:r.bottom-n,a=new Id(s.lineAt(i-500,ud.ByHeight,o,0,0).from,s.lineAt(i+n+500,ud.ByHeight,o,0,0).to)}}return a}mapViewport(e,t){let i=t.mapPos(e.from,-1),s=t.mapPos(e.to,1);return new Id(this.heightMap.lineAt(i,ud.ByPos,this.heightOracle,0,0).from,this.heightMap.lineAt(s,ud.ByPos,this.heightOracle,0,0).to)}viewportIsAppropriate({from:e,to:t},i=0){if(!this.inView)return!0;let{top:s}=this.heightMap.lineAt(e,ud.ByPos,this.heightOracle,0,0),{bottom:o}=this.heightMap.lineAt(t,ud.ByPos,this.heightOracle,0,0),{visibleTop:n,visibleBottom:r}=this;return(0==e||s<=n-Math.max(10,Math.min(-i,250)))&&(t==this.state.doc.length||o>=r+Math.max(10,Math.min(i,250)))&&s>n-2e3&&o<r+2e3}mapLineGaps(e,t){if(!e.length||t.empty)return e;let i=[];for(let s of e)t.touchesRange(s.from,s.to)||i.push(new Td(t.mapPos(s.from),t.mapPos(s.to),s.size,s.displaySize));return i}ensureLineGaps(e,t){let i=this.heightOracle.lineWrapping,s=i?1e4:2e3,o=s>>1,n=s<<1;if(this.defaultTextDirection!=nl.LTR&&!i)return[];let r=[],a=(s,n,l,h)=>{if(n-s<o)return;let c=this.state.selection.main,d=[c.from];c.empty||d.push(c.to);for(let e of d)if(e>s&&e<n)return a(s,e-10,l,h),void a(e+10,n,l,h);let u=Ld(e,e=>e.from>=l.from&&e.to<=l.to&&Math.abs(e.from-s)<o&&Math.abs(e.to-n)<o&&!d.some(t=>e.from<t&&e.to>t));if(!u){if(n<l.to&&t&&i&&t.visibleRanges.some(e=>e.from<=n&&e.to>=n)){let e=t.moveToLineBoundary(An.cursor(n),!1,!0).head;e>s&&(n=e)}let e=this.gapSize(l,s,n,h);u=new Td(s,n,e,i||e<2e6?e:2e6)}r.push(u)},l=t=>{if(t.length<n||t.type!=xa.Text)return;let o=Rd(t.from,t.to,this.stateDeco);if(o.total<n)return;let r,l,h=this.scrollTarget?this.scrollTarget.range.head:null;if(i){let e,i,n=s/this.heightOracle.lineLength*this.heightOracle.lineHeight;if(null!=h){let s=Dd(o,h),r=((this.visibleBottom-this.visibleTop)/2+n)/t.height;e=s-r,i=s+r}else e=(this.visibleTop-t.top-n)/t.height,i=(this.visibleBottom-t.top+n)/t.height;r=Ed(o,e),l=Ed(o,i)}else{let i=o.total*this.heightOracle.charWidth,n=s*this.heightOracle.charWidth,a=0;if(i>2e6)for(let i of e)i.from>=t.from&&i.from<t.to&&i.size!=i.displaySize&&i.from*this.heightOracle.charWidth+a<this.pixelViewport.left&&(a=i.size-i.displaySize);let c,d,u=this.pixelViewport.left+a,f=this.pixelViewport.right+a;if(null!=h){let e=Dd(o,h),t=((f-u)/2+n)/i;c=e-t,d=e+t}else c=(u-n)/i,d=(f+n)/i;r=Ed(o,c),l=Ed(o,d)}r>t.from&&a(t.from,r,t,o),l<t.to&&a(l,t.to,t,o)};for(let e of this.viewportLines)Array.isArray(e.type)?e.type.forEach(l):l(e);return r}gapSize(e,t,i,s){let o=Dd(s,i)-Dd(s,t);return this.heightOracle.lineWrapping?e.height*o:s.total*this.heightOracle.charWidth*o}updateLineGaps(e){Td.same(e,this.lineGaps)||(this.lineGaps=e,this.lineGapDeco=ka.set(e.map(e=>e.draw(this,this.heightOracle.lineWrapping))))}computeVisibleRanges(e){let t=this.stateDeco;this.lineGaps.length&&(t=t.concat(this.lineGapDeco));let i=[];Or.spans(t,this.viewport.from,this.viewport.to,{span(e,t){i.push({from:e,to:t})},point(){}},20);let s=0;if(i.length!=this.visibleRanges.length)s=12;else for(let t=0;t<i.length&&!(8&s);t++){let o=this.visibleRanges[t],n=i[t];o.from==n.from&&o.to==n.to||(s|=4,e&&e.mapPos(o.from,-1)==n.from&&e.mapPos(o.to,1)==n.to||(s|=8))}return this.visibleRanges=i,s}lineBlockAt(e){return e>=this.viewport.from&&e<=this.viewport.to&&this.viewportLines.find(t=>t.from<=e&&t.to>=e)||Hd(this.heightMap.lineAt(e,ud.ByPos,this.heightOracle,0,0),this.scaler)}lineBlockAtHeight(e){return e>=this.viewportLines[0].top&&e<=this.viewportLines[this.viewportLines.length-1].bottom&&this.viewportLines.find(t=>t.top<=e&&t.bottom>=e)||Hd(this.heightMap.lineAt(this.scaler.fromDOM(e),ud.ByHeight,this.heightOracle,0,0),this.scaler)}getScrollOffset(){return(this.scrollParent==this.view.scrollDOM?this.scrollParent.scrollTop:(this.scrollParent?this.scrollParent.getBoundingClientRect().top:0)-this.view.contentDOM.getBoundingClientRect().top)*this.scaleY}scrollAnchorAt(e){let t=this.lineBlockAtHeight(e+8);return t.from>=this.viewport.from||this.viewportLines[0].top-e>200?t:this.viewportLines[0]}elementAtHeight(e){return Hd(this.heightMap.blockAt(this.scaler.fromDOM(e),this.heightOracle,0,0),this.scaler)}get docHeight(){return this.scaler.toDOM(this.heightMap.height)}get contentHeight(){return this.docHeight+this.paddingTop+this.paddingBottom}}class Id{constructor(e,t){this.from=e,this.to=t}}function Rd(e,t,i){let s=[],o=e,n=0;return Or.spans(i,e,t,{span(){},point(e,t){e>o&&(s.push({from:o,to:e}),n+=e-o),o=t}},20),o<t&&(s.push({from:o,to:t}),n+=t-o),{total:n,ranges:s}}function Ed({total:e,ranges:t},i){if(i<=0)return t[0].from;if(i>=1)return t[t.length-1].to;let s=Math.floor(e*i);for(let e=0;;e++){let{from:i,to:o}=t[e],n=o-i;if(s<=n)return i+s;s-=n}}function Dd(e,t){let i=0;for(let{from:s,to:o}of e.ranges){if(t<=o){i+=t-s;break}i+=o-s}return i/e.total}function Ld(e,t){for(let i of e)if(t(i))return i}const Bd={toDOM:e=>e,fromDOM:e=>e,scale:1,eq(e){return e==this}};function Nd(e){let t=e.facet(Kl).filter(e=>"function"!=typeof e),i=e.facet(Jl).filter(e=>"function"!=typeof e);return i.length&&t.push(Or.join(i)),t}class zd{constructor(e,t,i){let s=0,o=0,n=0;this.viewports=i.map(({from:i,to:o})=>{let n=t.lineAt(i,ud.ByPos,e,0,0).top,r=t.lineAt(o,ud.ByPos,e,0,0).bottom;return s+=r-n,{from:i,to:o,top:n,bottom:r,domTop:0,domBottom:0}}),this.scale=(7e6-s)/(t.height-s);for(let e of this.viewports)e.domTop=n+(e.top-o)*this.scale,n=e.domBottom=e.domTop+(e.bottom-e.top),o=e.bottom}toDOM(e){for(let t=0,i=0,s=0;;t++){let o=t<this.viewports.length?this.viewports[t]:null;if(!o||e<o.top)return s+(e-i)*this.scale;if(e<=o.bottom)return o.domTop+(e-o.top);i=o.bottom,s=o.domBottom}}fromDOM(e){for(let t=0,i=0,s=0;;t++){let o=t<this.viewports.length?this.viewports[t]:null;if(!o||e<o.domTop)return i+(e-s)/this.scale;if(e<=o.domBottom)return o.top+(e-o.domTop);i=o.bottom,s=o.domBottom}}eq(e){return e instanceof zd&&(this.scale==e.scale&&this.viewports.length==e.viewports.length&&this.viewports.every((t,i)=>t.from==e.viewports[i].from&&t.to==e.viewports[i].to))}}function Hd(e,t){if(1==t.scale)return e;let i=t.toDOM(e.top),s=t.toDOM(e.bottom);return new dd(e.from,e.length,i,s-i,Array.isArray(e._content)?e._content.map(e=>Hd(e,t)):e._content)}const Vd=Mn.define({combine:e=>e.join(" ")}),Gd=Mn.define({combine:e=>e.indexOf(!0)>-1}),Wd=jr.newName(),Ud=jr.newName(),jd=jr.newName(),Fd={"&light":"."+Ud,"&dark":"."+jd};function qd(e,t,i){return new jr(t,{finish:t=>/&/.test(t)?t.replace(/&\w*/,t=>{if("&"==t)return e;if(!i||!i[t])throw new RangeError(`Unsupported selector: ${t}`);return i[t]}):e+" "+t})}const Qd=qd("."+Wd,{"&":{position:"relative !important",boxSizing:"border-box","&.cm-focused":{outline:"1px dotted #212121"},display:"flex !important",flexDirection:"column"},".cm-scroller":{display:"flex !important",alignItems:"flex-start !important",fontFamily:"monospace",lineHeight:1.4,height:"100%",overflowX:"auto",position:"relative",zIndex:0,overflowAnchor:"none"},".cm-content":{margin:0,flexGrow:2,flexShrink:0,display:"block",whiteSpace:"pre",wordWrap:"normal",boxSizing:"border-box",minHeight:"100%",padding:"4px 0",outline:"none","&[contenteditable=true]":{WebkitUserModify:"read-write-plaintext-only"}},".cm-lineWrapping":{whiteSpace_fallback:"pre-wrap",whiteSpace:"break-spaces",wordBreak:"break-word",overflowWrap:"anywhere",flexShrink:1},"&light .cm-content":{caretColor:"black"},"&dark .cm-content":{caretColor:"white"},".cm-line":{display:"block",padding:"0 2px 0 6px"},".cm-layer":{userSelect:"none",position:"absolute",left:0,top:0,contain:"size style","& > *":{position:"absolute"}},"&light .cm-selectionBackground":{background:"#d9d9d9"},"&dark .cm-selectionBackground":{background:"#222"},"&light.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground":{background:"#d7d4f0"},"&dark.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground":{background:"#233"},".cm-cursorLayer":{pointerEvents:"none"},"&.cm-focused > .cm-scroller > .cm-cursorLayer":{animation:"steps(1) cm-blink 1.2s infinite"},"@keyframes cm-blink":{"0%":{},"50%":{opacity:0},"100%":{}},"@keyframes cm-blink2":{"0%":{},"50%":{opacity:0},"100%":{}},".cm-cursor, .cm-dropCursor":{borderLeft:"1.2px solid black",marginLeft:"-0.6px",pointerEvents:"none"},".cm-cursor":{display:"none"},"&dark .cm-cursor":{borderLeftColor:"#ddd"},".cm-selectionHandle":{backgroundColor:"currentColor",width:"1.5px"},".cm-selectionHandle-start::before, .cm-selectionHandle-end::before":{content:'""',backgroundColor:"inherit",borderRadius:"50%",width:"8px",height:"8px",position:"absolute",left:"-3.25px"},".cm-selectionHandle-start::before":{top:"-8px"},".cm-selectionHandle-end::before":{bottom:"-8px"},".cm-dropCursor":{position:"absolute"},"&.cm-focused > .cm-scroller > .cm-cursorLayer .cm-cursor":{display:"block"},".cm-iso":{unicodeBidi:"isolate"},".cm-announced":{position:"fixed",top:"-10000px"},"@media print":{".cm-announced":{display:"none"}},"&light .cm-activeLine":{backgroundColor:"#cceeff44"},"&dark .cm-activeLine":{backgroundColor:"#99eeff33"},"&light .cm-specialChar":{color:"red"},"&dark .cm-specialChar":{color:"#f78"},".cm-gutters":{flexShrink:0,display:"flex",height:"100%",boxSizing:"border-box",zIndex:200},".cm-gutters-before":{insetInlineStart:0},".cm-gutters-after":{insetInlineEnd:0},"&light .cm-gutters":{backgroundColor:"#f5f5f5",color:"#6c6c6c",border:"0px solid #ddd","&.cm-gutters-before":{borderRightWidth:"1px"},"&.cm-gutters-after":{borderLeftWidth:"1px"}},"&dark .cm-gutters":{backgroundColor:"#333338",color:"#ccc"},".cm-gutter":{display:"flex !important",flexDirection:"column",flexShrink:0,boxSizing:"border-box",minHeight:"100%",overflow:"hidden"},".cm-gutterElement":{boxSizing:"border-box"},".cm-lineNumbers .cm-gutterElement":{padding:"0 3px 0 5px",minWidth:"20px",textAlign:"right",whiteSpace:"nowrap"},"&light .cm-activeLineGutter":{backgroundColor:"#e2f2ff"},"&dark .cm-activeLineGutter":{backgroundColor:"#222227"},".cm-panels":{boxSizing:"border-box",position:"sticky",left:0,right:0,zIndex:300},"&light .cm-panels":{backgroundColor:"#f5f5f5",color:"black"},".cm-panels-top":{top:"0"},".cm-panels-bottom":{bottom:"0"},"&light .cm-panels-top":{borderBottom:"1px solid #ddd"},"&light .cm-panels-bottom":{borderTop:"1px solid #ddd"},"&dark .cm-panels":{backgroundColor:"#333338",color:"white"},".cm-dialog":{padding:"2px 19px 4px 6px",position:"relative","& label":{fontSize:"80%"}},".cm-dialog-close":{position:"absolute",top:"3px",right:"4px",backgroundColor:"inherit",border:"none",font:"inherit",fontSize:"14px",padding:"0"},".cm-tab":{display:"inline-block",overflow:"hidden",verticalAlign:"bottom"},".cm-widgetBuffer":{verticalAlign:"text-top",height:"1em",width:0,display:"inline"},".cm-placeholder":{color:"#888",display:"inline-block",verticalAlign:"top",userSelect:"none"},".cm-highlightSpace":{backgroundImage:"radial-gradient(circle at 50% 55%, #aaa 20%, transparent 5%)",backgroundPosition:"center"},".cm-highlightTab":{backgroundImage:'url(\'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="20"><path stroke="%23888" stroke-width="1" fill="none" d="M1 10H196L190 5M190 15L196 10M197 4L197 16"/></svg>\')',backgroundSize:"auto 100%",backgroundPosition:"right 90%",backgroundRepeat:"no-repeat"},".cm-trailingSpace":{backgroundColor:"#ff332255"},".cm-button":{verticalAlign:"middle",color:"inherit",fontSize:"70%",padding:".2em 1em",borderRadius:"1px"},"&light .cm-button":{backgroundImage:"linear-gradient(#eff1f5, #d9d9df)",border:"1px solid #888","&:active":{backgroundImage:"linear-gradient(#b4b4b4, #d0d3d6)"}},"&dark .cm-button":{backgroundImage:"linear-gradient(#393939, #111)",border:"1px solid #888","&:active":{backgroundImage:"linear-gradient(#111, #333)"}},".cm-textfield":{verticalAlign:"middle",color:"inherit",fontSize:"70%",border:"1px solid silver",padding:".2em .5em"},"&light .cm-textfield":{backgroundColor:"white"},"&dark .cm-textfield":{border:"1px solid #555",backgroundColor:"inherit"}},Fd),Yd={childList:!0,characterData:!0,subtree:!0,attributes:!0,characterDataOldValue:!0},Xd=pa.ie&&pa.ie_version<=11;class Kd{constructor(e){this.view=e,this.active=!1,this.editContext=null,this.selectionRange=new ja,this.selectionChanged=!1,this.delayedFlush=-1,this.resizeTimeout=-1,this.queue=[],this.delayedAndroidKey=null,this.flushingAndroidKey=-1,this.lastChange=0,this.scrollTargets=[],this.intersection=null,this.resizeScroll=null,this.intersecting=!1,this.gapIntersection=null,this.gaps=[],this.printQuery=null,this.parentCheck=-1,this.dom=e.contentDOM,this.observer=new MutationObserver(t=>{for(let e of t)this.queue.push(e);(pa.ie&&pa.ie_version<=11||pa.ios&&e.composing)&&t.some(e=>"childList"==e.type&&e.removedNodes.length||"characterData"==e.type&&e.oldValue.length>e.target.nodeValue.length)?this.flushSoon():this.flush()}),!window.EditContext||!pa.android||!1===e.constructor.EDIT_CONTEXT||pa.chrome&&pa.chrome_version<126||(this.editContext=new tu(e),e.state.facet(Ul)&&(e.contentDOM.editContext=this.editContext.editContext)),Xd&&(this.onCharData=e=>{this.queue.push({target:e.target,type:"characterData",oldValue:e.prevValue}),this.flushSoon()}),this.onSelectionChange=this.onSelectionChange.bind(this),this.onResize=this.onResize.bind(this),this.onPrint=this.onPrint.bind(this),this.onScroll=this.onScroll.bind(this),window.matchMedia&&(this.printQuery=window.matchMedia("print")),"function"==typeof ResizeObserver&&(this.resizeScroll=new ResizeObserver(()=>{var e;(null===(e=this.view.docView)||void 0===e?void 0:e.lastUpdate)<Date.now()-75&&this.onResize()}),this.resizeScroll.observe(e.scrollDOM)),this.addWindowListeners(this.win=e.win),this.start(),"function"==typeof IntersectionObserver&&(this.intersection=new IntersectionObserver(e=>{this.parentCheck<0&&(this.parentCheck=setTimeout(this.listenForScroll.bind(this),1e3)),e.length>0&&e[e.length-1].intersectionRatio>0!=this.intersecting&&(this.intersecting=!this.intersecting,this.intersecting!=this.view.inView&&this.onScrollChanged(document.createEvent("Event")))},{threshold:[0,.001]}),this.intersection.observe(this.dom),this.gapIntersection=new IntersectionObserver(e=>{e.length>0&&e[e.length-1].intersectionRatio>0&&this.onScrollChanged(document.createEvent("Event"))},{})),this.listenForScroll(),this.readSelectionRange()}onScrollChanged(e){this.view.inputState.runHandlers("scroll",e),this.intersecting&&this.view.measure()}onScroll(e){this.intersecting&&this.flush(!1),this.editContext&&this.view.requestMeasure(this.editContext.measureReq),this.onScrollChanged(e)}onResize(){this.resizeTimeout<0&&(this.resizeTimeout=setTimeout(()=>{this.resizeTimeout=-1,this.view.requestMeasure()},50))}onPrint(e){("change"!=e.type&&e.type||e.matches)&&(this.view.viewState.printing=!0,this.view.measure(),setTimeout(()=>{this.view.viewState.printing=!1,this.view.requestMeasure()},500))}updateGaps(e){if(this.gapIntersection&&(e.length!=this.gaps.length||this.gaps.some((t,i)=>t!=e[i]))){this.gapIntersection.disconnect();for(let t of e)this.gapIntersection.observe(t);this.gaps=e}}onSelectionChange(e){let t=this.selectionChanged;if(!this.readSelectionRange()||this.delayedAndroidKey)return;let{view:i}=this,s=this.selectionRange;if(i.state.facet(Ul)?i.root.activeElement!=this.dom:!Ra(this.dom,s))return;let o=s.anchorNode&&i.docView.tile.nearest(s.anchorNode);o&&o.isWidget()&&o.widget.ignoreEvent(e)?t||(this.selectionChanged=!1):(pa.ie&&pa.ie_version<=11||pa.android&&pa.chrome)&&!i.state.selection.main.empty&&s.focusNode&&Da(s.focusNode,s.focusOffset,s.anchorNode,s.anchorOffset)?this.flushSoon():this.flush(!1)}readSelectionRange(){let{view:e}=this,t=$a(e.root);if(!t)return!1;let i=pa.safari&&11==e.root.nodeType&&e.root.activeElement==this.dom&&eu(this.view,t)||t;if(!i||this.selectionRange.eq(i))return!1;let s=Ra(this.dom,i);return s&&!this.selectionChanged&&e.inputState.lastFocusTime>Date.now()-200&&e.inputState.lastTouchTime<Date.now()-300&&el(this.dom,i)?(this.view.inputState.lastFocusTime=0,e.docView.updateSelection(),!1):(this.selectionRange.setRange(i),s&&(this.selectionChanged=!0),!0)}setSelectionRange(e,t){this.selectionRange.set(e.node,e.offset,t.node,t.offset),this.selectionChanged=!1}clearSelectionRange(){this.selectionRange.set(null,0,null,0)}listenForScroll(){this.parentCheck=-1;let e=0,t=null;for(let i=this.dom;i;)if(1==i.nodeType)!t&&e<this.scrollTargets.length&&this.scrollTargets[e]==i?e++:t||(t=this.scrollTargets.slice(0,e)),t&&t.push(i),i=i.assignedSlot||i.parentNode;else{if(11!=i.nodeType)break;i=i.host}if(e<this.scrollTargets.length&&!t&&(t=this.scrollTargets.slice(0,e)),t){for(let e of this.scrollTargets)e.removeEventListener("scroll",this.onScroll);for(let e of this.scrollTargets=t)e.addEventListener("scroll",this.onScroll)}}ignore(e){if(!this.active)return e();try{return this.stop(),e()}finally{this.start(),this.clear()}}start(){this.active||(this.observer.observe(this.dom,Yd),Xd&&this.dom.addEventListener("DOMCharacterDataModified",this.onCharData),this.active=!0)}stop(){this.active&&(this.active=!1,this.observer.disconnect(),Xd&&this.dom.removeEventListener("DOMCharacterDataModified",this.onCharData))}clear(){this.processRecords(),this.queue.length=0,this.selectionChanged=!1}delayAndroidKey(e,t){var i;if(!this.delayedAndroidKey){let e=()=>{let e=this.delayedAndroidKey;if(e){this.clearDelayedAndroidKey(),this.view.inputState.lastKeyCode=e.keyCode,this.view.inputState.lastKeyTime=Date.now(),!this.flush()&&e.force&&Za(this.dom,e.key,e.keyCode)}};this.flushingAndroidKey=this.view.win.requestAnimationFrame(e)}this.delayedAndroidKey&&"Enter"!=e||(this.delayedAndroidKey={key:e,keyCode:t,force:this.lastChange<Date.now()-50||!!(null===(i=this.delayedAndroidKey)||void 0===i?void 0:i.force)})}clearDelayedAndroidKey(){this.win.cancelAnimationFrame(this.flushingAndroidKey),this.delayedAndroidKey=null,this.flushingAndroidKey=-1}flushSoon(){this.delayedFlush<0&&(this.delayedFlush=this.view.win.requestAnimationFrame(()=>{this.delayedFlush=-1,this.flush()}))}forceFlush(){this.delayedFlush>=0&&(this.view.win.cancelAnimationFrame(this.delayedFlush),this.delayedFlush=-1),this.flush()}pendingRecords(){for(let e of this.observer.takeRecords())this.queue.push(e);return this.queue}processRecords(){let e=this.pendingRecords();e.length&&(this.queue=[]);let t=-1,i=-1,s=!1;for(let o of e){let e=this.readMutation(o);e&&(e.typeOver&&(s=!0),-1==t?({from:t,to:i}=e):(t=Math.min(e.from,t),i=Math.max(e.to,i)))}return{from:t,to:i,typeOver:s}}readChange(){let{from:e,to:t,typeOver:i}=this.processRecords(),s=this.selectionChanged&&Ra(this.dom,this.selectionRange);if(e<0&&!s)return null;e>-1&&(this.lastChange=Date.now()),this.view.inputState.lastFocusTime=0,this.selectionChanged=!1;let o=new fc(this.view,e,t,i);return this.view.docView.domChanged={newSel:o.newSel?o.newSel.main:null},o}flush(e=!0){if(this.delayedFlush>=0||this.delayedAndroidKey)return!1;e&&this.readSelectionRange();let t=this.readChange();if(!t)return this.view.requestMeasure(),!1;let i=this.view.state,s=gc(this.view,t);return this.view.state==i&&(t.domChanged||t.newSel&&!yc(this.view.state.selection,t.newSel.main))&&this.view.update([]),s}readMutation(e){let t=this.view.docView.tile.nearest(e.target);if(!t||t.isWidget())return null;if(t.markDirty("attributes"==e.type),"childList"==e.type){let i=Zd(t,e.previousSibling||e.target.previousSibling,-1),s=Zd(t,e.nextSibling||e.target.nextSibling,1);return{from:i?t.posAfter(i):t.posAtStart,to:s?t.posBefore(s):t.posAtEnd,typeOver:!1}}return"characterData"==e.type?{from:t.posAtStart,to:t.posAtEnd,typeOver:e.target.nodeValue==e.oldValue}:null}setWindow(e){e!=this.win&&(this.removeWindowListeners(this.win),this.win=e,this.addWindowListeners(this.win))}addWindowListeners(e){e.addEventListener("resize",this.onResize),this.printQuery?this.printQuery.addEventListener?this.printQuery.addEventListener("change",this.onPrint):this.printQuery.addListener(this.onPrint):e.addEventListener("beforeprint",this.onPrint),e.addEventListener("scroll",this.onScroll),e.document.addEventListener("selectionchange",this.onSelectionChange)}removeWindowListeners(e){e.removeEventListener("scroll",this.onScroll),e.removeEventListener("resize",this.onResize),this.printQuery?this.printQuery.removeEventListener?this.printQuery.removeEventListener("change",this.onPrint):this.printQuery.removeListener(this.onPrint):e.removeEventListener("beforeprint",this.onPrint),e.document.removeEventListener("selectionchange",this.onSelectionChange)}update(e){this.editContext&&(this.editContext.update(e),e.startState.facet(Ul)!=e.state.facet(Ul)&&(e.view.contentDOM.editContext=e.state.facet(Ul)?this.editContext.editContext:null))}destroy(){var e,t,i;this.stop(),null===(e=this.intersection)||void 0===e||e.disconnect(),null===(t=this.gapIntersection)||void 0===t||t.disconnect(),null===(i=this.resizeScroll)||void 0===i||i.disconnect();for(let e of this.scrollTargets)e.removeEventListener("scroll",this.onScroll);this.removeWindowListeners(this.win),clearTimeout(this.parentCheck),clearTimeout(this.resizeTimeout),this.win.cancelAnimationFrame(this.delayedFlush),this.win.cancelAnimationFrame(this.flushingAndroidKey),this.editContext&&(this.view.contentDOM.editContext=null,this.editContext.destroy())}}function Zd(e,t,i){for(;t;){let s=hh.get(t);if(s&&s.parent==e)return s;let o=t.parentNode;t=o!=e.dom?o:i>0?t.nextSibling:t.previousSibling}return null}function Jd(e,t){let i=t.startContainer,s=t.startOffset,o=t.endContainer,n=t.endOffset,r=e.docView.domAtPos(e.state.selection.main.anchor,1);return Da(r.node,r.offset,o,n)&&([i,s,o,n]=[o,n,i,s]),{anchorNode:i,anchorOffset:s,focusNode:o,focusOffset:n}}function eu(e,t){if(t.getComposedRanges){let i=t.getComposedRanges(e.root)[0];if(i)return Jd(e,i)}let i=null;function s(e){e.preventDefault(),e.stopImmediatePropagation(),i=e.getTargetRanges()[0]}return e.contentDOM.addEventListener("beforeinput",s,!0),e.dom.ownerDocument.execCommand("indent"),e.contentDOM.removeEventListener("beforeinput",s,!0),i?Jd(e,i):null}class tu{constructor(e){this.from=0,this.to=0,this.pendingContextChange=null,this.handlers=Object.create(null),this.composing=null,this.resetRange(e.state);let t=this.editContext=new window.EditContext({text:e.state.doc.sliceString(this.from,this.to),selectionStart:this.toContextPos(Math.max(this.from,Math.min(this.to,e.state.selection.main.anchor))),selectionEnd:this.toContextPos(e.state.selection.main.head)});this.handlers.textupdate=i=>{let s=e.state.selection.main,{anchor:o,head:n}=s,r=this.toEditorPos(i.updateRangeStart),a=this.toEditorPos(i.updateRangeEnd);e.inputState.composing>=0&&!this.composing&&(this.composing={contextBase:i.updateRangeStart,editorBase:r,drifted:!1});let l=a-r>i.text.length;r==this.from&&o<this.from?r=o:a==this.to&&o>this.to&&(a=o);let h=bc(e.state.sliceDoc(r,a),i.text,(l?s.from:s.to)-r,l?"end":null);if(!h){let t=An.single(this.toEditorPos(i.selectionStart),this.toEditorPos(i.selectionEnd));return void(yc(t,s)||e.dispatch({selection:t,userEvent:"select"}))}let c={from:h.from+r,to:h.toA+r,insert:Zo.of(i.text.slice(h.from,h.toB).split("\n"))};if((pa.mac||pa.android)&&c.from==n-1&&/^\. ?$/.test(i.text)&&"off"==e.contentDOM.getAttribute("autocorrect")&&(c={from:r,to:a,insert:Zo.of([i.text.replace("."," ")])}),this.pendingContextChange=c,!e.state.readOnly){let t=this.to-this.from+(c.to-c.from+c.insert.length);mc(e,c,An.single(this.toEditorPos(i.selectionStart,t),this.toEditorPos(i.selectionEnd,t)))}this.pendingContextChange&&(this.revertPending(e.state),this.setSelection(e.state)),c.from<c.to&&!c.insert.length&&e.inputState.composing>=0&&!/[\\p{Alphabetic}\\p{Number}_]/.test(t.text.slice(Math.max(0,i.updateRangeStart-1),Math.min(t.text.length,i.updateRangeStart+1)))&&this.handlers.compositionend(i)},this.handlers.characterboundsupdate=i=>{let s=[],o=null;for(let t=this.toEditorPos(i.rangeStart),n=this.toEditorPos(i.rangeEnd);t<n;t++){let i=e.coordsForChar(t);o=i&&new DOMRect(i.left,i.top,i.right-i.left,i.bottom-i.top)||o||new DOMRect,s.push(o)}t.updateCharacterBounds(i.rangeStart,s)},this.handlers.textformatupdate=t=>{let i=[];for(let e of t.getTextFormats()){let t=e.underlineStyle,s=e.underlineThickness;if(!/none/i.test(t)&&!/none/i.test(s)){let o=this.toEditorPos(e.rangeStart),n=this.toEditorPos(e.rangeEnd);if(o<n){let e=`text-decoration: underline ${/^[a-z]/.test(t)?t+" ":"Dashed"==t?"dashed ":"Squiggle"==t?"wavy ":""}${/thin/i.test(s)?1:2}px`;i.push(ka.mark({attributes:{style:e}}).range(o,n))}}}e.dispatch({effects:Gl.of(ka.set(i))})},this.handlers.compositionstart=()=>{e.inputState.composing<0&&(e.inputState.composing=0,e.inputState.compositionFirstChange=!0)},this.handlers.compositionend=()=>{if(e.inputState.composing=-1,e.inputState.compositionFirstChange=null,this.composing){let{drifted:t}=this.composing;this.composing=null,t&&this.reset(e.state)}};for(let e in this.handlers)t.addEventListener(e,this.handlers[e]);this.measureReq={read:e=>{let t=$a(e.root);t&&t.rangeCount&&this.editContext.updateSelectionBounds(t.getRangeAt(0).getBoundingClientRect())}}}applyEdits(e){let t=0,i=!1,s=this.pendingContextChange;return e.changes.iterChanges((o,n,r,a,l)=>{if(i)return;let h=l.length-(n-o);if(s&&n>=s.to){if(s.from==o&&s.to==n&&s.insert.eq(l))return s=this.pendingContextChange=null,t+=h,void(this.to+=h);s=null,this.revertPending(e.state)}if(o+=t,(n+=t)<=this.from)this.from+=h,this.to+=h;else if(o<this.to){if(o<this.from||n>this.to||this.to-this.from+l.length>3e4)return void(i=!0);this.editContext.updateText(this.toContextPos(o),this.toContextPos(n),l.toString()),this.to+=h}t+=h}),s&&!i&&this.revertPending(e.state),!i}update(e){let t=this.pendingContextChange,i=e.startState.selection.main;this.composing&&(this.composing.drifted||!e.changes.touchesRange(i.from,i.to)&&e.transactions.some(e=>!e.isUserEvent("input.type")&&e.changes.touchesRange(this.from,this.to)))?(this.composing.drifted=!0,this.composing.editorBase=e.changes.mapPos(this.composing.editorBase)):this.applyEdits(e)&&this.rangeIsValid(e.state)?(e.docChanged||e.selectionSet||t)&&this.setSelection(e.state):(this.pendingContextChange=null,this.reset(e.state)),(e.geometryChanged||e.docChanged||e.selectionSet)&&e.view.requestMeasure(this.measureReq)}resetRange(e){let{head:t}=e.selection.main;this.from=Math.max(0,t-1e4),this.to=Math.min(e.doc.length,t+1e4)}reset(e){this.resetRange(e),this.editContext.updateText(0,this.editContext.text.length,e.doc.sliceString(this.from,this.to)),this.setSelection(e)}revertPending(e){let t=this.pendingContextChange;this.pendingContextChange=null,this.editContext.updateText(this.toContextPos(t.from),this.toContextPos(t.from+t.insert.length),e.doc.sliceString(t.from,t.to))}setSelection(e){let{main:t}=e.selection,i=this.toContextPos(Math.max(this.from,Math.min(this.to,t.anchor))),s=this.toContextPos(t.head);this.editContext.selectionStart==i&&this.editContext.selectionEnd==s||this.editContext.updateSelection(i,s)}rangeIsValid(e){let{head:t}=e.selection.main;return!(this.from>0&&t-this.from<500||this.to<e.doc.length&&this.to-t<500||this.to-this.from>3e4)}toEditorPos(e,t=this.to-this.from){e=Math.min(e,t);let i=this.composing;return i&&i.drifted?i.editorBase+(e-i.contextBase):e+this.from}toContextPos(e){let t=this.composing;return t&&t.drifted?t.contextBase+(e-t.editorBase):e-this.from}destroy(){for(let e in this.handlers)this.editContext.removeEventListener(e,this.handlers[e])}}class iu{get state(){return this.viewState.state}get viewport(){return this.viewState.viewport}get visibleRanges(){return this.viewState.visibleRanges}get inView(){return this.viewState.inView}get composing(){return!!this.inputState&&this.inputState.composing>0}get compositionStarted(){return!!this.inputState&&this.inputState.composing>=0}get root(){return this._root}get win(){return this.dom.ownerDocument.defaultView||window}constructor(e={}){var t;this.plugins=[],this.pluginMap=new Map,this.editorAttrs={},this.contentAttrs={},this.bidiCache=[],this.destroyed=!1,this.updateState=2,this.measureScheduled=-1,this.measureRequests=[],this.contentDOM=document.createElement("div"),this.scrollDOM=document.createElement("div"),this.scrollDOM.tabIndex=-1,this.scrollDOM.className="cm-scroller",this.scrollDOM.appendChild(this.contentDOM),this.announceDOM=document.createElement("div"),this.announceDOM.className="cm-announced",this.announceDOM.setAttribute("aria-live","polite"),this.dom=document.createElement("div"),this.dom.appendChild(this.announceDOM),this.dom.appendChild(this.scrollDOM),e.parent&&e.parent.appendChild(this.dom);let{dispatch:i}=e;this.dispatchTransactions=e.dispatchTransactions||i&&(e=>e.forEach(e=>i(e,this)))||(e=>this.update(e)),this.dispatch=this.dispatch.bind(this),this._root=e.root||Ja(e.parent)||document,this.viewState=new $d(this,e.state||_r.create(e)),e.scrollTo&&e.scrollTo.is(Vl)&&(this.viewState.scrollTarget=e.scrollTo.value.clip(this.viewState.state)),this.plugins=this.state.facet(Fl).map(e=>new Ql(e));for(let e of this.plugins)e.update(this);this.observer=new Kd(this),this.inputState=new xc(this),this.inputState.ensureHandlers(this.plugins),this.docView=new Lh(this),this.mountStyles(),this.updateAttrs(),this.updateState=0,this.requestMeasure(),(null===(t=document.fonts)||void 0===t?void 0:t.ready)&&document.fonts.ready.then(()=>{this.viewState.mustMeasureContent="refresh",this.requestMeasure()})}dispatch(...e){let t=1==e.length&&e[0]instanceof nr?e:1==e.length&&Array.isArray(e[0])?e[0]:[this.state.update(...e)];this.dispatchTransactions(t,this)}update(e){if(0!=this.updateState)throw new Error("Calls to EditorView.update are not allowed while an update is in progress");let t,i=!1,s=!1,o=this.state;for(let t of e){if(t.startState!=o)throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");o=t.state}if(this.destroyed)return void(this.viewState.state=o);let n=this.hasFocus,r=0,a=null;e.some(e=>e.annotation(td))?(this.inputState.notifiedFocused=n,r=1):n!=this.inputState.notifiedFocused&&(this.inputState.notifiedFocused=n,a=id(o,n),a||(r=1));let l=this.observer.delayedAndroidKey,h=null;if(l?(this.observer.clearDelayedAndroidKey(),h=this.observer.readChange(),(h&&!this.state.doc.eq(o.doc)||!this.state.selection.eq(o.selection))&&(h=null)):this.observer.clear(),o.facet(_r.phrases)!=this.state.facet(_r.phrases))return this.setState(o);t=ah.create(this,o,e),t.flags|=r;let c=this.viewState.scrollTarget;try{this.updateState=2;for(let t of e){if(c&&(c=c.map(t.changes)),t.scrollIntoView){let{main:e}=t.state.selection,{x:i,y:s}=this.state.facet(iu.cursorScrollMargin);c=new Hl(e.empty?e:An.cursor(e.head,e.head>e.anchor?-1:1),"nearest","nearest",s,i)}for(let e of t.effects)e.is(Vl)&&(c=e.value.clip(this.state))}this.viewState.update(t,c),this.bidiCache=nu.update(this.bidiCache,t.changes),t.empty||(this.updatePlugins(t),this.inputState.update(t)),i=this.docView.update(t),this.state.facet(nh)!=this.styleModules&&this.mountStyles(),s=this.updateAttrs(),this.showAnnouncements(e),this.docView.updateSelection(i,e.some(e=>e.isUserEvent("select.pointer")))}finally{this.updateState=0}if(t.startState.facet(Vd)!=t.state.facet(Vd)&&(this.viewState.mustMeasureContent=!0),(i||s||c||this.viewState.mustEnforceCursorAssoc||this.viewState.mustMeasureContent)&&this.requestMeasure(),i&&this.docViewUpdate(),!t.empty)for(let e of this.state.facet(Il))try{e(t)}catch(e){Wl(this.state,e,"update listener")}(a||h)&&Promise.resolve().then(()=>{a&&this.state==a.startState&&this.dispatch(a),h&&!gc(this,h)&&l.force&&Za(this.contentDOM,l.key,l.keyCode)})}setState(e){if(0!=this.updateState)throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");if(this.destroyed)return void(this.viewState.state=e);this.updateState=2;let t=this.hasFocus;try{for(let e of this.plugins)e.destroy(this);this.viewState=new $d(this,e),this.plugins=e.facet(Fl).map(e=>new Ql(e)),this.pluginMap.clear();for(let e of this.plugins)e.update(this);this.docView.destroy(),this.docView=new Lh(this),this.inputState.ensureHandlers(this.plugins),this.mountStyles(),this.updateAttrs(),this.bidiCache=[]}finally{this.updateState=0}t&&this.focus(),this.requestMeasure()}updatePlugins(e){let t=e.startState.facet(Fl),i=e.state.facet(Fl);if(t!=i){let s=[];for(let o of i){let i=t.indexOf(o);if(i<0)s.push(new Ql(o));else{let t=this.plugins[i];t.mustUpdate=e,s.push(t)}}for(let t of this.plugins)t.mustUpdate!=e&&t.destroy(this);this.plugins=s,this.pluginMap.clear()}else for(let t of this.plugins)t.mustUpdate=e;for(let e=0;e<this.plugins.length;e++)this.plugins[e].update(this);t!=i&&this.inputState.ensureHandlers(this.plugins)}docViewUpdate(){for(let e of this.plugins){let t=e.value;if(t&&t.docViewUpdate)try{t.docViewUpdate(this)}catch(e){Wl(this.state,e,"doc view update listener")}}}measure(e=!0){if(this.destroyed)return;if(this.measureScheduled>-1&&this.win.cancelAnimationFrame(this.measureScheduled),this.observer.delayedAndroidKey)return this.measureScheduled=-1,void this.requestMeasure();this.measureScheduled=0,e&&this.observer.forceFlush();let t=null,i=this.viewState.scrollParent,s=this.viewState.getScrollOffset(),{scrollAnchorPos:o,scrollAnchorHeight:n}=this.viewState;Math.abs(s-this.viewState.scrollOffset)>1&&(n=-1),this.viewState.scrollAnchorHeight=-1;try{for(let e=0;;e++){if(n<0)if(tl(i||this.win))o=-1,n=this.viewState.heightMap.height;else{let e=this.viewState.scrollAnchorAt(s);o=e.from,n=e.top}this.updateState=1;let r=this.viewState.measure();if(!r&&!this.measureRequests.length&&null==this.viewState.scrollTarget)break;if(e>5){console.warn(this.measureRequests.length?"Measure loop restarted more than 5 times":"Viewport failed to stabilize");break}let a=[];4&r||([this.measureRequests,a]=[a,this.measureRequests]);let l=a.map(e=>{try{return e.read(this)}catch(e){return Wl(this.state,e),ou}}),h=ah.create(this,this.state,[]),c=!1;h.flags|=r,t?t.flags|=r:t=h,this.updateState=2,h.empty||(this.updatePlugins(h),this.inputState.update(h),this.updateAttrs(),c=this.docView.update(h),c&&this.docViewUpdate());for(let e=0;e<a.length;e++)if(l[e]!=ou)try{let t=a[e];t.write&&t.write(l[e],this)}catch(e){Wl(this.state,e)}if(c&&this.docView.updateSelection(!0),!h.viewportChanged&&0==this.measureRequests.length){if(this.viewState.editorHeight){if(this.viewState.scrollTarget){this.docView.scrollIntoView(this.viewState.scrollTarget),this.viewState.scrollTarget=null,n=-1;continue}{let e=((o<0?this.viewState.heightMap.height:this.viewState.lineBlockAt(o).top)-n)/this.scaleY;if((e>1||e<-1)&&!(pa.ios&&this.inputState.lastIOSMomentumScroll>Date.now()-100)&&(i==this.scrollDOM||this.hasFocus||Math.max(this.inputState.lastWheelEvent,this.inputState.lastTouchTime)>Date.now()-100)){s+=e,i?i.scrollTop+=e:this.win.scrollBy(0,e),n=-1;continue}}}break}}}finally{this.updateState=0,this.measureScheduled=-1}if(t&&!t.empty)for(let e of this.state.facet(Il))e(t)}get themeClasses(){return Wd+" "+(this.state.facet(Gd)?jd:Ud)+" "+this.state.facet(Vd)}updateAttrs(){let e=ru(this,Yl,{class:"cm-editor"+(this.hasFocus?" cm-focused ":" ")+this.themeClasses}),t={spellcheck:"false",autocorrect:"off",autocapitalize:"off",writingsuggestions:"false",translate:"no",contenteditable:this.state.facet(Ul)?"true":"false",class:"cm-content",style:`${pa.tabSize}: ${this.state.tabSize}`,role:"textbox","aria-multiline":"true"};this.state.readOnly&&(t["aria-readonly"]="true"),ru(this,Xl,t);let i=this.observer.ignore(()=>{let i=_a(this.contentDOM,this.contentAttrs,t),s=_a(this.dom,this.editorAttrs,e);return i||s});return this.editorAttrs=e,this.contentAttrs=t,i}showAnnouncements(e){let t=!0;for(let i of e)for(let e of i.effects)if(e.is(iu.announce)){t&&(this.announceDOM.textContent=""),t=!1,this.announceDOM.appendChild(document.createElement("div")).textContent=e.value}}mountStyles(){this.styleModules=this.state.facet(nh);let e=this.state.facet(iu.cspNonce);jr.mount(this.root,this.styleModules.concat(Qd).reverse(),e?{nonce:e}:void 0)}readMeasured(){if(2==this.updateState)throw new Error("Reading the editor layout isn't allowed during an update");0==this.updateState&&this.measureScheduled>-1&&this.measure(!1)}requestMeasure(e){if(this.measureScheduled<0&&(this.measureScheduled=this.win.requestAnimationFrame(()=>this.measure())),e){if(this.measureRequests.indexOf(e)>-1)return;if(null!=e.key)for(let t=0;t<this.measureRequests.length;t++)if(this.measureRequests[t].key===e.key)return void(this.measureRequests[t]=e);this.measureRequests.push(e)}}plugin(e){let t=this.pluginMap.get(e);return(void 0===t||t&&t.plugin!=e)&&this.pluginMap.set(e,t=this.plugins.find(t=>t.plugin==e)||null),t&&t.update(this).value}get documentTop(){return this.contentDOM.getBoundingClientRect().top+this.viewState.paddingTop}get documentPadding(){return{top:this.viewState.paddingTop,bottom:this.viewState.paddingBottom}}get scaleX(){return this.viewState.scaleX}get scaleY(){return this.viewState.scaleY}elementAtHeight(e){return this.readMeasured(),this.viewState.elementAtHeight(e)}lineBlockAtHeight(e){return this.readMeasured(),this.viewState.lineBlockAtHeight(e)}get viewportLineBlocks(){return this.viewState.viewportLines}lineBlockAt(e){return this.viewState.lineBlockAt(e)}get contentHeight(){return this.viewState.contentHeight}moveByChar(e,t,i){return oc(this,e,Jh(this,e,t,i))}moveByGroup(e,t){return oc(this,e,Jh(this,e,t,t=>ec(this,e.head,t)))}visualLineSide(e,t){let i=this.bidiSpans(e),s=this.textDirectionAt(e.from),o=i[t?i.length-1:0];return An.cursor(o.side(t,s)+e.from,o.forward(!t,s)?1:-1)}moveToLineBoundary(e,t,i=!0){return Zh(this,e,t,i)}moveVertically(e,t,i){return oc(this,e,tc(this,e,t,i))}domAtPos(e,t=1){return this.docView.domAtPos(e,t)}posAtDOM(e,t=0){return this.docView.posFromDOM(e,t)}posAtCoords(e,t=!0){this.readMeasured();let i=rc(this,e,t);return i&&i.pos}posAndSideAtCoords(e,t=!0){return this.readMeasured(),rc(this,e,t)}coordsAtPos(e,t=1){this.readMeasured();let i=this.state.doc.lineAt(e),s=this.bidiSpans(i),o=s[gl.find(s,e-i.from,-1,t)];return this.docView.coordsAt(e,t,o.dir==nl.RTL)}coordsForChar(e){return this.readMeasured(),this.docView.coordsForChar(e)}get defaultCharacterWidth(){return this.viewState.heightOracle.charWidth}get defaultLineHeight(){return this.viewState.heightOracle.lineHeight}get textDirection(){return this.viewState.defaultTextDirection}textDirectionAt(e){return!this.state.facet(Bl)||e<this.viewport.from||e>this.viewport.to?this.textDirection:(this.readMeasured(),this.docView.textDirectionAt(e))}get lineWrapping(){return this.viewState.heightOracle.lineWrapping}bidiSpans(e){if(e.length>su)return Cl(e.length);let t,i=this.textDirectionAt(e.from);for(let s of this.bidiCache)if(s.from==e.from&&s.dir==i&&(s.fresh||ml(s.isolates,t=ih(this,e))))return s.order;t||(t=ih(this,e));let s=kl(e.text,i,t);return this.bidiCache.push(new nu(e.from,e.to,i,t,!0,s)),s}get hasFocus(){var e;return(this.dom.ownerDocument.hasFocus()||pa.safari&&(null===(e=this.inputState)||void 0===e?void 0:e.lastContextMenu)>Date.now()-3e4)&&this.root.activeElement==this.contentDOM}focus(){this.observer.ignore(()=>{Xa(this.contentDOM),this.docView.updateSelection()})}setRoot(e){this._root!=e&&(this._root=e,this.observer.setWindow((9==e.nodeType?e:e.ownerDocument).defaultView||window),this.mountStyles())}destroy(){this.root.activeElement==this.contentDOM&&this.contentDOM.blur();for(let e of this.plugins)e.destroy(this);this.plugins=[],this.inputState.destroy(),this.docView.destroy(),this.dom.remove(),this.observer.destroy(),this.measureScheduled>-1&&this.win.cancelAnimationFrame(this.measureScheduled),this.destroyed=!0}static scrollIntoView(e,t={}){var i,s,o,n;return Vl.of(new Hl("number"==typeof e?An.cursor(e):e,null!==(i=t.y)&&void 0!==i?i:"nearest",null!==(s=t.x)&&void 0!==s?s:"nearest",null!==(o=t.yMargin)&&void 0!==o?o:5,null!==(n=t.xMargin)&&void 0!==n?n:5))}scrollSnapshot(){let{scrollTop:e,scrollLeft:t}=this.scrollDOM,i=this.viewState.scrollAnchorAt(e);return Vl.of(new Hl(An.cursor(i.from),"start","start",i.top-e,t,!0))}setTabFocusMode(e){null==e?this.inputState.tabFocusMode=this.inputState.tabFocusMode<0?0:-1:"boolean"==typeof e?this.inputState.tabFocusMode=e?0:-1:0!=this.inputState.tabFocusMode&&(this.inputState.tabFocusMode=Date.now()+e)}static domEventHandlers(e){return ql.define(()=>({}),{eventHandlers:e})}static domEventObservers(e){return ql.define(()=>({}),{eventObservers:e})}static theme(e,t){let i=jr.newName(),s=[Vd.of(i),nh.of(qd(`.${i}`,e))];return t&&t.dark&&s.push(Gd.of(!0)),s}static baseTheme(e){return Hn.lowest(nh.of(qd("."+Wd,e,Fd)))}static findFromDOM(e){var t;let i=e.querySelector(".cm-content"),s=i&&hh.get(i)||hh.get(e);return(null===(t=null==s?void 0:s.root)||void 0===t?void 0:t.view)||null}}iu.styleModule=nh,iu.inputHandler=Rl,iu.clipboardInputFilter=Dl,iu.clipboardOutputFilter=Ll,iu.scrollHandler=zl,iu.focusChangeEffect=El,iu.perLineTextDirection=Bl,iu.exceptionSink=$l,iu.updateListener=Il,iu.editable=Ul,iu.mouseSelectionStyle=Ml,iu.dragMovesSelection=Tl,iu.clickAddsSelectionRange=Pl,iu.decorations=Kl,iu.blockWrappers=Zl,iu.outerDecorations=Jl,iu.atomicRanges=eh,iu.bidiIsolatedRanges=th,iu.cursorScrollMargin=Mn.define({combine:e=>{let t=5,i=5;for(let s of e)"number"==typeof s?t=i=s:({x:t,y:i}=s);return{x:t,y:i}}}),iu.scrollMargins=sh,iu.darkTheme=Gd,iu.cspNonce=Mn.define({combine:e=>e.length?e[0]:""}),iu.contentAttributes=Xl,iu.editorAttributes=Yl,iu.lineWrapping=iu.contentAttributes.of({class:"cm-lineWrapping"}),iu.announce=or.define();const su=4096,ou={};class nu{constructor(e,t,i,s,o,n){this.from=e,this.to=t,this.dir=i,this.isolates=s,this.fresh=o,this.order=n}static update(e,t){if(t.empty&&!e.some(e=>e.fresh))return e;let i=[],s=e.length?e[e.length-1].dir:nl.LTR;for(let o=Math.max(0,e.length-10);o<e.length;o++){let n=e[o];n.dir!=s||t.touchesRange(n.from,n.to)||i.push(new nu(t.mapPos(n.from,1),t.mapPos(n.to,-1),n.dir,n.isolates,!1,n.order))}return i}}function ru(e,t,i){for(let s=e.state.facet(t),o=s.length-1;o>=0;o--){let t=s[o],n="function"==typeof t?t(e):t;n&&ga(n,i)}return i}const au=pa.mac?"mac":pa.windows?"win":pa.linux?"linux":"key";function lu(e,t){const i=e.split(/-(?!$)/);let s,o,n,r,a=i[i.length-1];"Space"==a&&(a=" ");for(let e=0;e<i.length-1;++e){const a=i[e];if(/^(cmd|meta|m)$/i.test(a))r=!0;else if(/^a(lt)?$/i.test(a))s=!0;else if(/^(c|ctrl|control)$/i.test(a))o=!0;else if(/^s(hift)?$/i.test(a))n=!0;else{if(!/^mod$/i.test(a))throw new Error("Unrecognized modifier name: "+a);"mac"==t?r=!0:o=!0}}return s&&(a="Alt-"+a),o&&(a="Ctrl-"+a),r&&(a="Meta-"+a),n&&(a="Shift-"+a),a}function hu(e,t,i){return t.altKey&&(e="Alt-"+e),t.ctrlKey&&(e="Ctrl-"+e),t.metaKey&&(e="Meta-"+e),!1!==i&&t.shiftKey&&(e="Shift-"+e),e}const cu=Hn.default(iu.domEventHandlers({keydown:(e,t)=>_u(fu(t.state),e,t,"editor")})),du=Mn.define({enables:cu}),uu=new WeakMap;function fu(e){let t=e.facet(du),i=uu.get(t);return i||uu.set(t,i=vu(t.reduce((e,t)=>e.concat(t),[]))),i}function pu(e,t,i){return _u(fu(e.state),t,e,i)}let gu=null;const mu=4e3;function vu(e,t=au){let i=Object.create(null),s=Object.create(null),o=(e,t)=>{let i=s[e];if(null==i)s[e]=t;else if(i!=t)throw new Error("Key binding "+e+" is used both as a regular binding and as a multi-stroke prefix")},n=(e,s,n,r,a)=>{var l,h;let c=i[e]||(i[e]=Object.create(null)),d=s.split(/ (?!$)/).map(e=>lu(e,t));for(let t=1;t<d.length;t++){let i=d.slice(0,t).join(" ");o(i,!0),c[i]||(c[i]={preventDefault:!0,stopPropagation:!1,run:[t=>{let s=gu={view:t,prefix:i,scope:e};return setTimeout(()=>{gu==s&&(gu=null)},mu),!0}]})}let u=d.join(" ");o(u,!1);let f=c[u]||(c[u]={preventDefault:!1,stopPropagation:!1,run:(null===(h=null===(l=c._any)||void 0===l?void 0:l.run)||void 0===h?void 0:h.slice())||[]});n&&f.run.push(n),r&&(f.preventDefault=!0),a&&(f.stopPropagation=!0)};for(let s of e){let e=s.scope?s.scope.split(" "):["editor"];if(s.any)for(let t of e){let e=i[t]||(i[t]=Object.create(null));e._any||(e._any={preventDefault:!1,stopPropagation:!1,run:[]});let{any:o}=s;for(let t in e)e[t].run.push(e=>o(e,bu))}let o=s[t]||s.key;if(o)for(let t of e)n(t,o,s.run,s.preventDefault,s.stopPropagation),s.shift&&n(t,"Shift-"+o,s.shift,s.preventDefault,s.stopPropagation)}return i}let bu=null;function _u(e,t,i,s){bu=t;let o=ea(t),n=gn(fn(o,0))==o.length&&" "!=o,r="",a=!1,l=!1,h=!1;gu&&gu.view==i&&gu.scope==s&&(r=gu.prefix+" ",Pc.indexOf(t.keyCode)<0&&(l=!0,gu=null));let c,d,u=new Set,f=e=>{if(e){for(let t of e.run)if(!u.has(t)&&(u.add(t),t(i)))return e.stopPropagation&&(h=!0),!0;e.preventDefault&&(e.stopPropagation&&(h=!0),l=!0)}return!1},p=e[s];return p&&(f(p[r+hu(o,t,!n)])?a=!0:!n||!(t.altKey||t.metaKey||t.ctrlKey)||pa.windows&&t.ctrlKey&&t.altKey||pa.mac&&t.altKey&&!t.ctrlKey&&!t.metaKey||!(c=Qr[t.keyCode])||c==o?n&&t.shiftKey&&f(p[r+hu(o,t,!0)])&&(a=!0):(f(p[r+hu(c,t,!0)])||t.shiftKey&&(d=Yr[t.keyCode])!=o&&d!=c&&f(p[r+hu(d,t,!1)]))&&(a=!0),!a&&f(p._any)&&(a=!0)),l&&(a=!0),a&&h&&t.stopPropagation(),bu=null,a}const wu="-10000px";class yu{constructor(e,t,i,s){this.facet=t,this.createTooltipView=i,this.removeTooltipView=s,this.input=e.state.facet(t),this.tooltips=this.input.filter(e=>e);let o=null;this.tooltipViews=this.tooltips.map(e=>o=i(e,o))}update(e,t){var i;let s=e.state.facet(this.facet),o=s.filter(e=>e);if(s===this.input){for(let t of this.tooltipViews)t.update&&t.update(e);return!1}let n=[],r=t?[]:null;for(let i=0;i<o.length;i++){let s=o[i],a=-1;if(s){for(let e=0;e<this.tooltips.length;e++){let t=this.tooltips[e];t&&t.create==s.create&&(a=e)}if(a<0)n[i]=this.createTooltipView(s,i?n[i-1]:null),r&&(r[i]=!!s.above);else{let s=n[i]=this.tooltipViews[a];r&&(r[i]=t[a]),s.update&&s.update(e)}}}for(let e of this.tooltipViews)n.indexOf(e)<0&&(this.removeTooltipView(e),null===(i=e.destroy)||void 0===i||i.call(e));return t&&(r.forEach((e,i)=>t[i]=e),t.length=r.length),this.input=s,this.tooltips=o,this.tooltipViews=n,!0}}function xu(e){let t=e.dom.ownerDocument.documentElement;return{top:0,left:0,bottom:t.clientHeight,right:t.clientWidth}}const ku=Mn.define({combine:e=>{var t,i,s;return{position:pa.ios?"absolute":(null===(t=e.find(e=>e.position))||void 0===t?void 0:t.position)||"fixed",parent:(null===(i=e.find(e=>e.parent))||void 0===i?void 0:i.parent)||null,tooltipSpace:(null===(s=e.find(e=>e.tooltipSpace))||void 0===s?void 0:s.tooltipSpace)||xu}}}),Cu=new WeakMap,Su=ql.fromClass(class{constructor(e){this.view=e,this.above=[],this.inView=!0,this.madeAbsolute=!1,this.lastTransaction=0,this.measureTimeout=-1;let t=e.state.facet(ku);this.position=t.position,this.parent=t.parent,this.classes=e.themeClasses,this.createContainer(),this.measureReq={read:this.readMeasure.bind(this),write:this.writeMeasure.bind(this),key:this},this.resizeObserver="function"==typeof ResizeObserver?new ResizeObserver(()=>this.measureSoon()):null,this.manager=new yu(e,Tu,(e,t)=>this.createTooltip(e,t),e=>{this.resizeObserver&&this.resizeObserver.unobserve(e.dom),e.dom.remove()}),this.above=this.manager.tooltips.map(e=>!!e.above),this.intersectionObserver="function"==typeof IntersectionObserver?new IntersectionObserver(e=>{Date.now()>this.lastTransaction-50&&e.length>0&&e[e.length-1].intersectionRatio<1&&this.measureSoon()},{threshold:[1]}):null,this.observeIntersection(),e.win.addEventListener("resize",this.measureSoon=this.measureSoon.bind(this)),this.maybeMeasure()}createContainer(){this.parent?(this.container=document.createElement("div"),this.container.style.position="relative",this.container.className=this.view.themeClasses,this.parent.appendChild(this.container)):this.container=this.view.dom}observeIntersection(){if(this.intersectionObserver){this.intersectionObserver.disconnect();for(let e of this.manager.tooltipViews)this.intersectionObserver.observe(e.dom)}}measureSoon(){this.measureTimeout<0&&(this.measureTimeout=setTimeout(()=>{this.measureTimeout=-1,this.maybeMeasure()},50))}update(e){e.transactions.length&&(this.lastTransaction=Date.now());let t=this.manager.update(e,this.above);t&&this.observeIntersection();let i=t||e.geometryChanged,s=e.state.facet(ku);if(s.position!=this.position&&!this.madeAbsolute){this.position=s.position;for(let e of this.manager.tooltipViews)e.dom.style.position=this.position;i=!0}if(s.parent!=this.parent){this.parent&&this.container.remove(),this.parent=s.parent,this.createContainer();for(let e of this.manager.tooltipViews)this.container.appendChild(e.dom);i=!0}else this.parent&&this.view.themeClasses!=this.classes&&(this.classes=this.container.className=this.view.themeClasses);i&&this.maybeMeasure()}createTooltip(e,t){let i=e.create(this.view),s=t?t.dom:null;if(i.dom.classList.add("cm-tooltip"),e.arrow&&!i.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")){let e=document.createElement("div");e.className="cm-tooltip-arrow",i.dom.appendChild(e)}return i.dom.style.position=this.position,i.dom.style.top=wu,i.dom.style.left="0px",this.container.insertBefore(i.dom,s),i.mount&&i.mount(this.view),this.resizeObserver&&this.resizeObserver.observe(i.dom),i}destroy(){var e,t,i;this.view.win.removeEventListener("resize",this.measureSoon);for(let t of this.manager.tooltipViews)t.dom.remove(),null===(e=t.destroy)||void 0===e||e.call(t);this.parent&&this.container.remove(),null===(t=this.resizeObserver)||void 0===t||t.disconnect(),null===(i=this.intersectionObserver)||void 0===i||i.disconnect(),clearTimeout(this.measureTimeout)}readMeasure(){let e=1,t=1,i=!1;if("fixed"==this.position&&this.manager.tooltipViews.length){let{dom:e}=this.manager.tooltipViews[0];if(pa.safari){let t=e.getBoundingClientRect();i=Math.abs(t.top+1e4)>1||Math.abs(t.left)>1}else i=!!e.offsetParent&&e.offsetParent!=this.container.ownerDocument.body}if(i||"absolute"==this.position)if(this.parent){let i=this.parent.getBoundingClientRect();i.width&&i.height&&(e=i.width/this.parent.offsetWidth,t=i.height/this.parent.offsetHeight)}else({scaleX:e,scaleY:t}=this.view.viewState);let s=this.view.scrollDOM.getBoundingClientRect(),o=oh(this.view);return{visible:{left:s.left+o.left,top:s.top+o.top,right:s.right-o.right,bottom:s.bottom-o.bottom},parent:this.parent?this.container.getBoundingClientRect():this.view.dom.getBoundingClientRect(),pos:this.manager.tooltips.map((e,t)=>{let i=this.manager.tooltipViews[t];return i.getCoords?i.getCoords(e.pos):this.view.coordsAtPos(e.pos)}),size:this.manager.tooltipViews.map(({dom:e})=>e.getBoundingClientRect()),space:this.view.state.facet(ku).tooltipSpace(this.view),scaleX:e,scaleY:t,makeAbsolute:i}}writeMeasure(e){var t;if(e.makeAbsolute){this.madeAbsolute=!0,this.position="absolute";for(let e of this.manager.tooltipViews)e.dom.style.position="absolute"}let{visible:i,space:s,scaleX:o,scaleY:n}=e,r=[];for(let a=0;a<this.manager.tooltips.length;a++){let l=this.manager.tooltips[a],h=this.manager.tooltipViews[a],{dom:c}=h,d=e.pos[a],u=e.size[a];if(!d||!1!==l.clip&&(d.bottom<=Math.max(i.top,s.top)||d.top>=Math.min(i.bottom,s.bottom)||d.right<Math.max(i.left,s.left)-.1||d.left>Math.min(i.right,s.right)+.1)){c.style.top=wu;continue}let f=l.arrow?h.dom.querySelector(".cm-tooltip-arrow"):null,p=f?7:0,g=u.right-u.left,m=null!==(t=Cu.get(h))&&void 0!==t?t:u.bottom-u.top,v=h.offset||Pu,b=this.view.textDirection==nl.LTR,_=u.width>s.right-s.left?b?s.left:s.right-u.width:b?Math.max(s.left,Math.min(d.left-(f?14:0)+v.x,s.right-g)):Math.min(Math.max(s.left,d.left-g+(f?14:0)-v.x),s.right-g),w=this.above[a];!l.strictSide&&(w?d.top-m-p-v.y<s.top:d.bottom+m+p+v.y>s.bottom)&&w==s.bottom-d.bottom>d.top-s.top&&(w=this.above[a]=!w);let y=(w?d.top-s.top:s.bottom-d.bottom)-p;if(y<m&&!1!==h.resize){if(y<this.view.defaultLineHeight){c.style.top=wu;continue}Cu.set(h,m),c.style.height=(m=y)/n+"px"}else c.style.height&&(c.style.height="");let x=w?d.top-m-p-v.y:d.bottom+p+v.y,k=_+g;if(!0!==h.overlap)for(let e of r)e.left<k&&e.right>_&&e.top<x+m&&e.bottom>x&&(x=w?e.top-m-2-p:e.bottom+p+2);if("absolute"==this.position?(c.style.top=(x-e.parent.top)/n+"px",Ou(c,(_-e.parent.left)/o)):(c.style.top=x/n+"px",Ou(c,_/o)),f){let e=d.left+(b?v.x:-v.x)-(_+14-7);f.style.left=e/o+"px"}!0!==h.overlap&&r.push({left:_,top:x,right:k,bottom:x+m}),c.classList.toggle("cm-tooltip-above",w),c.classList.toggle("cm-tooltip-below",!w),h.positioned&&h.positioned(e.space)}}maybeMeasure(){if(this.manager.tooltips.length&&(this.view.inView&&this.view.requestMeasure(this.measureReq),this.inView!=this.view.inView&&(this.inView=this.view.inView,!this.inView)))for(let e of this.manager.tooltipViews)e.dom.style.top=wu}},{eventObservers:{scroll(){this.maybeMeasure()}}});function Ou(e,t){let i=parseInt(e.style.left,10);(isNaN(i)||Math.abs(t-i)>1)&&(e.style.left=t+"px")}const Au=iu.baseTheme({".cm-tooltip":{zIndex:500,boxSizing:"border-box"},"&light .cm-tooltip":{border:"1px solid #bbb",backgroundColor:"#f5f5f5"},"&light .cm-tooltip-section:not(:first-child)":{borderTop:"1px solid #bbb"},"&dark .cm-tooltip":{backgroundColor:"#333338",color:"white"},".cm-tooltip-arrow":{height:"7px",width:"14px",position:"absolute",zIndex:-1,overflow:"hidden","&:before, &:after":{content:"''",position:"absolute",width:0,height:0,borderLeft:"7px solid transparent",borderRight:"7px solid transparent"},".cm-tooltip-above &":{bottom:"-7px","&:before":{borderTop:"7px solid #bbb"},"&:after":{borderTop:"7px solid #f5f5f5",bottom:"1px"}},".cm-tooltip-below &":{top:"-7px","&:before":{borderBottom:"7px solid #bbb"},"&:after":{borderBottom:"7px solid #f5f5f5",top:"1px"}}},"&dark .cm-tooltip .cm-tooltip-arrow":{"&:before":{borderTopColor:"#333338",borderBottomColor:"#333338"},"&:after":{borderTopColor:"transparent",borderBottomColor:"transparent"}}}),Pu={x:0,y:0},Tu=Mn.define({enables:[Su,Au]}),Mu=Mn.define({combine:e=>e.reduce((e,t)=>e.concat(t),[])});class $u{static create(e){return new $u(e)}constructor(e){this.view=e,this.mounted=!1,this.dom=document.createElement("div"),this.dom.classList.add("cm-tooltip-hover"),this.manager=new yu(e,Mu,(e,t)=>this.createHostedView(e,t),e=>e.dom.remove())}createHostedView(e,t){let i=e.create(this.view);return i.dom.classList.add("cm-tooltip-section"),this.dom.insertBefore(i.dom,t?t.dom.nextSibling:this.dom.firstChild),this.mounted&&i.mount&&i.mount(this.view),i}mount(e){for(let t of this.manager.tooltipViews)t.mount&&t.mount(e);this.mounted=!0}positioned(e){for(let t of this.manager.tooltipViews)t.positioned&&t.positioned(e)}update(e){this.manager.update(e)}destroy(){var e;for(let t of this.manager.tooltipViews)null===(e=t.destroy)||void 0===e||e.call(t)}passProp(e){let t;for(let i of this.manager.tooltipViews){let s=i[e];if(void 0!==s)if(void 0===t)t=s;else if(t!==s)return}return t}get offset(){return this.passProp("offset")}get getCoords(){return this.passProp("getCoords")}get overlap(){return this.passProp("overlap")}get resize(){return this.passProp("resize")}}const Iu=Tu.compute([Mu],e=>{let t=e.facet(Mu);return 0===t.length?null:{pos:Math.min(...t.map(e=>e.pos)),end:Math.max(...t.map(e=>{var t;return null!==(t=e.end)&&void 0!==t?t:e.pos})),create:$u.create,above:t[0].above,arrow:t.some(e=>e.arrow)}}),Ru=Mn.define();class Eu{constructor(e,t,i,s,o,n){this.view=e,this.source=t,this.field=i,this.locked=s,this.setHover=o,this.hoverTime=n,this.hoverTimeout=-1,this.restartTimeout=-1,this.pending=null,this.lastMove={x:0,y:0,target:e.dom,time:0},this.checkHover=this.checkHover.bind(this),e.dom.addEventListener("mouseleave",this.mouseleave=this.mouseleave.bind(this)),e.dom.addEventListener("mousemove",this.mousemove=this.mousemove.bind(this))}update(e){this.pending&&(this.pending=null,clearTimeout(this.restartTimeout),this.restartTimeout=setTimeout(()=>this.startHover(),20))}get active(){return this.view.state.field(this.field)}checkHover(){if(this.hoverTimeout=-1,this.active.length)return;let e=Date.now()-this.lastMove.time;e<this.hoverTime?this.hoverTimeout=setTimeout(this.checkHover,this.hoverTime-e):this.startHover()}startHover(){clearTimeout(this.restartTimeout);let{view:e,lastMove:t}=this,i=e.docView.tile.nearest(t.target);if(!i)return;let s,o=1;if(i.isWidget())s=i.posAtStart;else{if(s=e.posAtCoords(t),null==s)return;let i=e.coordsAtPos(s);if(!i||t.y<i.top||t.y>i.bottom||t.x<i.left-e.defaultCharacterWidth||t.x>i.right+e.defaultCharacterWidth)return;let n=e.bidiSpans(e.state.doc.lineAt(s)).find(e=>e.from<=s&&e.to>=s),r=n&&n.dir==nl.RTL?-1:1;o=t.x<i.left?-r:r}this.activateHover(e,s,o)}activateHover(e,t,i,s){let o=this.source(e,t,i),n=t=>{if(t&&(!Array.isArray(t)||t.length)){let i=Array.isArray(t)?t:[t];s&&this.locked.set(i,s),e.dispatch({effects:this.setHover.of(i)})}};if(o&&"then"in o){let i=this.pending={pos:t};o.then(e=>{this.pending==i&&(this.pending=null,n(e))},t=>Wl(e.state,t,"hover tooltip"))}else n(o)}get tooltip(){let e=this.view.plugin(Su),t=e?e.manager.tooltips.findIndex(e=>e.create==$u.create):-1;return t>-1?e.manager.tooltipViews[t]:null}mousemove(e){var t,i;this.lastMove={x:e.clientX,y:e.clientY,target:e.target,time:Date.now()},this.hoverTimeout<0&&(this.hoverTimeout=setTimeout(this.checkHover,this.hoverTime));let{active:s,tooltip:o}=this;if(s.length&&!this.locked.has(s)&&o&&!Lu(o.dom,e)||this.pending){let{pos:o}=s[0]||this.pending,n=null!==(i=null===(t=s[0])||void 0===t?void 0:t.end)&&void 0!==i?i:o;(o==n?this.view.posAtCoords(this.lastMove)==o:Bu(this.view,o,n,e.clientX,e.clientY))||(this.view.dispatch({effects:this.setHover.of([])}),this.pending=null)}}mouseleave(e){clearTimeout(this.hoverTimeout),this.hoverTimeout=-1;let{active:t}=this;if(t.length&&!this.locked.has(t)){let{tooltip:t}=this;t&&t.dom.contains(e.relatedTarget)?this.watchTooltipLeave(t.dom):this.view.dispatch({effects:this.setHover.of([])})}}watchTooltipLeave(e){let t=i=>{e.removeEventListener("mouseleave",t);let{active:s}=this;!s.length||this.locked.has(s)||this.view.dom.contains(i.relatedTarget)||this.view.dispatch({effects:this.setHover.of([])})};e.addEventListener("mouseleave",t)}destroy(){clearTimeout(this.hoverTimeout),clearTimeout(this.restartTimeout),this.view.dom.removeEventListener("mouseleave",this.mouseleave),this.view.dom.removeEventListener("mousemove",this.mousemove)}}const Du=4;function Lu(e,t){let i,{left:s,right:o,top:n,bottom:r}=e.getBoundingClientRect();if(i=e.querySelector(".cm-tooltip-arrow")){let e=i.getBoundingClientRect();n=Math.min(e.top,n),r=Math.max(e.bottom,r)}return t.clientX>=s-Du&&t.clientX<=o+Du&&t.clientY>=n-Du&&t.clientY<=r+Du}function Bu(e,t,i,s,o,n){let r=e.scrollDOM.getBoundingClientRect(),a=e.documentTop+e.documentPadding.top+e.contentHeight;if(r.left>s||r.right<s||r.top>o||Math.min(r.bottom,a)<o)return!1;let l=e.posAtCoords({x:s,y:o},!1);return l>=t&&l<=i}function Nu(e,t={}){let i=or.define(),s=new WeakMap,o=Bn.define({create:()=>[],update(e,n){let r=s.get(e);if(e.length&&(t.hideOnChange&&(n.docChanged||n.selection)||r&&r(n)?e=[]:t.hideOn&&(e=e.filter(e=>!t.hideOn(n,e)))),n.docChanged&&e.length){let t=[];for(let i of e){let e=n.changes.mapPos(i.pos,-1,vn.TrackDel);if(null!=e){let s=Object.assign(Object.create(null),i);s.pos=e,null!=s.end&&(s.end=n.changes.mapPos(s.end)),t.push(s)}}e=t}for(let t of n.effects)t.is(i)&&(e=t.value,r=void 0),(t.is(zu)&&!t.value||t.value==o)&&(e=[]);return e.length&&r&&s.set(e,r),e},provide:e=>Mu.from(e)});const n=ql.define(n=>new Eu(n,e,o,s,i,t.hoverTime||300));return{active:o,extension:[o,n,Ru.of(n),Iu]}}const zu=or.define(),Hu=Mn.define({combine(e){let t,i;for(let s of e)t=t||s.topContainer,i=i||s.bottomContainer;return{topContainer:t,bottomContainer:i}}});function Vu(e,t){let i=e.plugin(Gu),s=i?i.specs.indexOf(t):-1;return s>-1?i.panels[s]:null}const Gu=ql.fromClass(class{constructor(e){this.input=e.state.facet(ju),this.specs=this.input.filter(e=>e),this.panels=this.specs.map(t=>t(e));let t=e.state.facet(Hu);this.top=new Wu(e,!0,t.topContainer),this.bottom=new Wu(e,!1,t.bottomContainer),this.top.sync(this.panels.filter(e=>e.top)),this.bottom.sync(this.panels.filter(e=>!e.top));for(let e of this.panels)e.dom.classList.add("cm-panel"),e.mount&&e.mount()}update(e){let t=e.state.facet(Hu);this.top.container!=t.topContainer&&(this.top.sync([]),this.top=new Wu(e.view,!0,t.topContainer)),this.bottom.container!=t.bottomContainer&&(this.bottom.sync([]),this.bottom=new Wu(e.view,!1,t.bottomContainer)),this.top.syncClasses(),this.bottom.syncClasses();let i=e.state.facet(ju);if(i!=this.input){let t=i.filter(e=>e),s=[],o=[],n=[],r=[];for(let i of t){let t,a=this.specs.indexOf(i);a<0?(t=i(e.view),r.push(t)):(t=this.panels[a],t.update&&t.update(e)),s.push(t),(t.top?o:n).push(t)}this.specs=t,this.panels=s,this.top.sync(o),this.bottom.sync(n);for(let e of r)e.dom.classList.add("cm-panel"),e.mount&&e.mount()}else for(let t of this.panels)t.update&&t.update(e)}destroy(){this.top.sync([]),this.bottom.sync([])}},{provide:e=>iu.scrollMargins.of(t=>{let i=t.plugin(e);return i&&{top:i.top.scrollMargin(),bottom:i.bottom.scrollMargin()}})});class Wu{constructor(e,t,i){this.view=e,this.top=t,this.container=i,this.dom=void 0,this.classes="",this.panels=[],this.syncClasses()}sync(e){for(let t of this.panels)t.destroy&&e.indexOf(t)<0&&t.destroy();this.panels=e,this.syncDOM()}syncDOM(){if(0==this.panels.length)return void(this.dom&&(this.dom.remove(),this.dom=void 0));if(!this.dom){this.dom=document.createElement("div"),this.dom.className=this.top?"cm-panels cm-panels-top":"cm-panels cm-panels-bottom";let e=this.container||this.view.dom;e.insertBefore(this.dom,this.top?e.firstChild:null)}let e=this.dom.firstChild;for(let t of this.panels)if(t.dom.parentNode==this.dom){for(;e!=t.dom;)e=Uu(e);e=e.nextSibling}else this.dom.insertBefore(t.dom,e);for(;e;)e=Uu(e)}scrollMargin(){return!this.dom||this.container?0:Math.max(0,this.top?this.dom.getBoundingClientRect().bottom-Math.max(0,this.view.scrollDOM.getBoundingClientRect().top):Math.min(innerHeight,this.view.scrollDOM.getBoundingClientRect().bottom)-this.dom.getBoundingClientRect().top)}syncClasses(){if(this.container&&this.classes!=this.view.themeClasses){for(let e of this.classes.split(" "))e&&this.container.classList.remove(e);for(let e of(this.classes=this.view.themeClasses).split(" "))e&&this.container.classList.add(e)}}}function Uu(e){let t=e.nextSibling;return e.remove(),t}const ju=Mn.define({enables:Gu});function Fu(e,t){let i,s=new Promise(e=>i=e),o=e=>Xu(e,t,i);e.state.field(qu,!1)?e.dispatch({effects:Qu.of(o)}):e.dispatch({effects:or.appendConfig.of(qu.init(()=>[o]))});let n=Yu.of(o);return{close:n,result:s.then(t=>{let i=e.win.queueMicrotask||(t=>e.win.setTimeout(t,10));return i(()=>{e.state.field(qu).indexOf(o)>-1&&e.dispatch({effects:n})}),t})}}const qu=Bn.define({create:()=>[],update(e,t){for(let i of t.effects)i.is(Qu)?e=[i.value].concat(e):i.is(Yu)&&(e=e.filter(e=>e!=i.value));return e},provide:e=>ju.computeN([e],t=>t.field(e))}),Qu=or.define(),Yu=or.define();function Xu(e,t,i){let s=t.content?t.content(e,()=>r(null)):null;if(!s){if(s=ta("form"),t.input){let e=ta("input",t.input);/^(text|password|number|email|tel|url)$/.test(e.type)&&e.classList.add("cm-textfield"),e.name||(e.name="input"),s.appendChild(ta("label",(t.label||"")+": ",e))}else s.appendChild(document.createTextNode(t.label||""));s.appendChild(document.createTextNode(" ")),s.appendChild(ta("button",{class:"cm-button",type:"submit"},t.submitLabel||"OK"))}let o="FORM"==s.nodeName?[s]:s.querySelectorAll("form");for(let e=0;e<o.length;e++){let t=o[e];t.addEventListener("keydown",e=>{27==e.keyCode?(e.preventDefault(),r(null)):13==e.keyCode&&(e.preventDefault(),r(t))}),t.addEventListener("submit",e=>{e.preventDefault(),r(t)})}let n=ta("div",s,ta("button",{onclick:()=>r(null),"aria-label":e.state.phrase("close"),class:"cm-dialog-close",type:"button"},["×"]));function r(t){n.contains(n.ownerDocument.activeElement)&&e.focus(),i(t)}return t.class&&(n.className=t.class),n.classList.add("cm-dialog"),{dom:n,top:t.top,mount:()=>{if(t.focus){let e;e="string"==typeof t.focus?s.querySelector(t.focus):s.querySelector("input")||s.querySelector("button"),e&&"select"in e?e.select():e&&"focus"in e&&e.focus()}}}}class Ku extends yr{compare(e){return this==e||this.constructor==e.constructor&&this.eq(e)}eq(e){return!1}destroy(e){}}Ku.prototype.elementClass="",Ku.prototype.toDOM=void 0,Ku.prototype.mapMode=vn.TrackBefore,Ku.prototype.startSide=Ku.prototype.endSide=-1,Ku.prototype.point=!0;const Zu=Mn.define(),Ju=Mn.define(),ef={class:"",renderEmptyElements:!1,elementStyle:"",markers:()=>Or.empty,lineMarker:()=>null,widgetMarker:()=>null,lineMarkerChange:null,initialSpacer:null,updateSpacer:null,domEventHandlers:{},side:"before"},tf=Mn.define();function sf(e){return[nf(),tf.of({...ef,...e})]}const of=Mn.define({combine:e=>e.some(e=>e)});function nf(e){return[rf]}const rf=ql.fromClass(class{constructor(e){this.view=e,this.domAfter=null,this.prevViewport=e.viewport,this.dom=document.createElement("div"),this.dom.className="cm-gutters cm-gutters-before",this.dom.setAttribute("aria-hidden","true"),this.dom.style.minHeight=this.view.contentHeight/this.view.scaleY+"px",this.gutters=e.state.facet(tf).map(t=>new cf(e,t)),this.fixed=!e.state.facet(of);for(let e of this.gutters)"after"==e.config.side?this.getDOMAfter().appendChild(e.dom):this.dom.appendChild(e.dom);this.fixed&&(this.dom.style.position="sticky"),this.syncGutters(!1),e.scrollDOM.insertBefore(this.dom,e.contentDOM)}getDOMAfter(){return this.domAfter||(this.domAfter=document.createElement("div"),this.domAfter.className="cm-gutters cm-gutters-after",this.domAfter.setAttribute("aria-hidden","true"),this.domAfter.style.minHeight=this.view.contentHeight/this.view.scaleY+"px",this.domAfter.style.position=this.fixed?"sticky":"",this.view.scrollDOM.appendChild(this.domAfter)),this.domAfter}update(e){if(this.updateGutters(e)){let t=this.prevViewport,i=e.view.viewport,s=Math.min(t.to,i.to)-Math.max(t.from,i.from);this.syncGutters(s<.8*(i.to-i.from))}if(e.geometryChanged){let e=this.view.contentHeight/this.view.scaleY+"px";this.dom.style.minHeight=e,this.domAfter&&(this.domAfter.style.minHeight=e)}this.view.state.facet(of)!=!this.fixed&&(this.fixed=!this.fixed,this.dom.style.position=this.fixed?"sticky":"",this.domAfter&&(this.domAfter.style.position=this.fixed?"sticky":"")),this.prevViewport=e.view.viewport}syncGutters(e){let t=this.dom.nextSibling;e&&(this.dom.remove(),this.domAfter&&this.domAfter.remove());let i=Or.iter(this.view.state.facet(Zu),this.view.viewport.from),s=[],o=this.gutters.map(e=>new hf(e,this.view.viewport,-this.view.documentPadding.top));for(let e of this.view.viewportLineBlocks)if(s.length&&(s=[]),Array.isArray(e.type)){let t=!0;for(let n of e.type)if(n.type==xa.Text&&t){lf(i,s,n.from);for(let e of o)e.line(this.view,n,s);t=!1}else if(n.widget)for(let e of o)e.widget(this.view,n)}else if(e.type==xa.Text){lf(i,s,e.from);for(let t of o)t.line(this.view,e,s)}else if(e.widget)for(let t of o)t.widget(this.view,e);for(let e of o)e.finish();e&&(this.view.scrollDOM.insertBefore(this.dom,t),this.domAfter&&this.view.scrollDOM.appendChild(this.domAfter))}updateGutters(e){let t=e.startState.facet(tf),i=e.state.facet(tf),s=e.docChanged||e.heightChanged||e.viewportChanged||!Or.eq(e.startState.facet(Zu),e.state.facet(Zu),e.view.viewport.from,e.view.viewport.to);if(t==i)for(let t of this.gutters)t.update(e)&&(s=!0);else{s=!0;let o=[];for(let s of i){let i=t.indexOf(s);i<0?o.push(new cf(this.view,s)):(this.gutters[i].update(e),o.push(this.gutters[i]))}for(let e of this.gutters)e.dom.remove(),o.indexOf(e)<0&&e.destroy();for(let e of o)"after"==e.config.side?this.getDOMAfter().appendChild(e.dom):this.dom.appendChild(e.dom);this.gutters=o}return s}destroy(){for(let e of this.gutters)e.destroy();this.dom.remove(),this.domAfter&&this.domAfter.remove()}},{provide:e=>iu.scrollMargins.of(t=>{let i=t.plugin(e);if(!i||0==i.gutters.length||!i.fixed)return null;let s=i.dom.offsetWidth*t.scaleX,o=i.domAfter?i.domAfter.offsetWidth*t.scaleX:0;return t.textDirection==nl.LTR?{left:s,right:o}:{right:s,left:o}})});function af(e){return Array.isArray(e)?e:[e]}function lf(e,t,i){for(;e.value&&e.from<=i;)e.from==i&&t.push(e.value),e.next()}class hf{constructor(e,t,i){this.gutter=e,this.height=i,this.i=0,this.cursor=Or.iter(e.markers,t.from)}addElement(e,t,i){let{gutter:s}=this,o=(t.top-this.height)/e.scaleY,n=t.height/e.scaleY;if(this.i==s.elements.length){let t=new df(e,n,o,i);s.elements.push(t),s.dom.appendChild(t.dom)}else s.elements[this.i].update(e,n,o,i);this.height=t.bottom,this.i++}line(e,t,i){let s=[];lf(this.cursor,s,t.from),i.length&&(s=s.concat(i));let o=this.gutter.config.lineMarker(e,t,s);o&&s.unshift(o);let n=this.gutter;(0!=s.length||n.config.renderEmptyElements)&&this.addElement(e,t,s)}widget(e,t){let i=this.gutter.config.widgetMarker(e,t.widget,t),s=i?[i]:null;for(let i of e.state.facet(Ju)){let o=i(e,t.widget,t);o&&(s||(s=[])).push(o)}s&&this.addElement(e,t,s)}finish(){let e=this.gutter;for(;e.elements.length>this.i;){let t=e.elements.pop();e.dom.removeChild(t.dom),t.destroy()}}}class cf{constructor(e,t){this.view=e,this.config=t,this.elements=[],this.spacer=null,this.dom=document.createElement("div"),this.dom.className="cm-gutter"+(this.config.class?" "+this.config.class:"");for(let i in t.domEventHandlers)this.dom.addEventListener(i,s=>{let o,n=s.target;if(n!=this.dom&&this.dom.contains(n)){for(;n.parentNode!=this.dom;)n=n.parentNode;let e=n.getBoundingClientRect();o=(e.top+e.bottom)/2}else o=s.clientY;let r=e.lineBlockAtHeight(o-e.documentTop);t.domEventHandlers[i](e,r,s)&&s.preventDefault()});this.markers=af(t.markers(e)),t.initialSpacer&&(this.spacer=new df(e,0,0,[t.initialSpacer(e)]),this.dom.appendChild(this.spacer.dom),this.spacer.dom.style.cssText+="visibility: hidden; pointer-events: none")}update(e){let t=this.markers;if(this.markers=af(this.config.markers(e.view)),this.spacer&&this.config.updateSpacer){let t=this.config.updateSpacer(this.spacer.markers[0],e);t!=this.spacer.markers[0]&&this.spacer.update(e.view,0,0,[t])}let i=e.view.viewport;return!Or.eq(this.markers,t,i.from,i.to)||!!this.config.lineMarkerChange&&this.config.lineMarkerChange(e)}destroy(){for(let e of this.elements)e.destroy()}}class df{constructor(e,t,i,s){this.height=-1,this.above=0,this.markers=[],this.dom=document.createElement("div"),this.dom.className="cm-gutterElement",this.update(e,t,i,s)}update(e,t,i,s){this.height!=t&&(this.height=t,this.dom.style.height=t+"px"),this.above!=i&&(this.dom.style.marginTop=(this.above=i)?i+"px":""),uf(this.markers,s)||this.setMarkers(e,s)}setMarkers(e,t){let i="cm-gutterElement",s=this.dom.firstChild;for(let o=0,n=0;;){let r=n,a=o<t.length?t[o++]:null,l=!1;if(a){let e=a.elementClass;e&&(i+=" "+e);for(let e=n;e<this.markers.length;e++)if(this.markers[e].compare(a)){r=e,l=!0;break}}else r=this.markers.length;for(;n<r;){let e=this.markers[n++];if(e.toDOM){e.destroy(s);let t=s.nextSibling;s.remove(),s=t}}if(!a)break;a.toDOM&&(l?s=s.nextSibling:this.dom.insertBefore(a.toDOM(e),s)),l&&n++}this.dom.className=i,this.markers=t}destroy(){this.setMarkers(null,[])}}function uf(e,t){if(e.length!=t.length)return!1;for(let i=0;i<e.length;i++)if(!e[i].compare(t[i]))return!1;return!0}const ff=Mn.define(),pf=Mn.define(),gf=Mn.define({combine:e=>wr(e,{formatNumber:String,domEventHandlers:{}},{domEventHandlers(e,t){let i=Object.assign({},e);for(let e in t){let s=i[e],o=t[e];i[e]=s?(e,t,i)=>s(e,t,i)||o(e,t,i):o}return i}})});class mf extends Ku{constructor(e){super(),this.number=e}eq(e){return this.number==e.number}toDOM(){return document.createTextNode(this.number)}}function vf(e,t){return e.state.facet(gf).formatNumber(t,e.state)}const bf=tf.compute([gf],e=>({class:"cm-lineNumbers",renderEmptyElements:!1,markers:e=>e.state.facet(ff),lineMarker:(e,t,i)=>i.some(e=>e.toDOM)?null:new mf(vf(e,e.state.doc.lineAt(t.from).number)),widgetMarker:(e,t,i)=>{for(let s of e.state.facet(pf)){let o=s(e,t,i);if(o)return o}return null},lineMarkerChange:e=>e.startState.facet(gf)!=e.state.facet(gf),initialSpacer:e=>new mf(vf(e,wf(e.state.doc.lines))),updateSpacer(e,t){let i=vf(t.view,wf(t.view.state.doc.lines));return i==e.number?e:new mf(i)},domEventHandlers:e.facet(gf).domEventHandlers,side:"before"}));function _f(e={}){return[gf.of(e),nf(),bf]}function wf(e){let t=9;for(;t<e;)t=10*t+9;return t}const yf=1024;let xf=0;class kf{constructor(e,t){this.from=e,this.to=t}}class Cf{constructor(e={}){this.id=xf++,this.perNode=!!e.perNode,this.deserialize=e.deserialize||(()=>{throw new Error("This node type doesn't define a deserialize function")}),this.combine=e.combine||null}add(e){if(this.perNode)throw new RangeError("Can't add per-node props to node types");return"function"!=typeof e&&(e=Af.match(e)),t=>{let i=e(t);return void 0===i?null:[this,i]}}}Cf.closedBy=new Cf({deserialize:e=>e.split(" ")}),Cf.openedBy=new Cf({deserialize:e=>e.split(" ")}),Cf.group=new Cf({deserialize:e=>e.split(" ")}),Cf.isolate=new Cf({deserialize:e=>{if(e&&"rtl"!=e&&"ltr"!=e&&"auto"!=e)throw new RangeError("Invalid value for isolate: "+e);return e||"auto"}}),Cf.contextHash=new Cf({perNode:!0}),Cf.lookAhead=new Cf({perNode:!0}),Cf.mounted=new Cf({perNode:!0});class Sf{constructor(e,t,i,s=!1){this.tree=e,this.overlay=t,this.parser=i,this.bracketed=s}static get(e){return e&&e.props&&e.props[Cf.mounted.id]}}const Of=Object.create(null);class Af{constructor(e,t,i,s=0){this.name=e,this.props=t,this.id=i,this.flags=s}static define(e){let t=e.props&&e.props.length?Object.create(null):Of,i=(e.top?1:0)|(e.skipped?2:0)|(e.error?4:0)|(null==e.name?8:0),s=new Af(e.name||"",t,e.id,i);if(e.props)for(let i of e.props)if(Array.isArray(i)||(i=i(s)),i){if(i[0].perNode)throw new RangeError("Can't store a per-node prop on a node type");t[i[0].id]=i[1]}return s}prop(e){return this.props[e.id]}get isTop(){return(1&this.flags)>0}get isSkipped(){return(2&this.flags)>0}get isError(){return(4&this.flags)>0}get isAnonymous(){return(8&this.flags)>0}is(e){if("string"==typeof e){if(this.name==e)return!0;let t=this.prop(Cf.group);return!!t&&t.indexOf(e)>-1}return this.id==e}static match(e){let t=Object.create(null);for(let i in e)for(let s of i.split(" "))t[s]=e[i];return e=>{for(let i=e.prop(Cf.group),s=-1;s<(i?i.length:0);s++){let o=t[s<0?e.name:i[s]];if(o)return o}}}}Af.none=new Af("",Object.create(null),0,8);class Pf{constructor(e){this.types=e;for(let t=0;t<e.length;t++)if(e[t].id!=t)throw new RangeError("Node type ids should correspond to array positions when creating a node set")}extend(...e){let t=[];for(let i of this.types){let s=null;for(let t of e){let e=t(i);if(e){s||(s=Object.assign({},i.props));let t=e[1],o=e[0];o.combine&&o.id in s&&(t=o.combine(s[o.id],t)),s[o.id]=t}}t.push(s?new Af(i.name,s,i.id,i.flags):i)}return new Pf(t)}}const Tf=new WeakMap,Mf=new WeakMap;var $f;!function(e){e[e.ExcludeBuffers=1]="ExcludeBuffers",e[e.IncludeAnonymous=2]="IncludeAnonymous",e[e.IgnoreMounts=4]="IgnoreMounts",e[e.IgnoreOverlays=8]="IgnoreOverlays",e[e.EnterBracketed=16]="EnterBracketed"}($f||($f={}));class If{constructor(e,t,i,s,o){if(this.type=e,this.children=t,this.positions=i,this.length=s,this.props=null,o&&o.length){this.props=Object.create(null);for(let[e,t]of o)this.props["number"==typeof e?e:e.id]=t}}toString(){let e=Sf.get(this);if(e&&!e.overlay)return e.tree.toString();let t="";for(let e of this.children){let i=e.toString();i&&(t&&(t+=","),t+=i)}return this.type.name?(/\W/.test(this.type.name)&&!this.type.isError?JSON.stringify(this.type.name):this.type.name)+(t.length?"("+t+")":""):t}cursor(e=0){return new Ff(this.topNode,e)}cursorAt(e,t=0,i=0){let s=Tf.get(this)||this.topNode,o=new Ff(s);return o.moveTo(e,t),Tf.set(this,o._tree),o}get topNode(){return new Nf(this,0,0,null)}resolve(e,t=0){let i=Lf(Tf.get(this)||this.topNode,e,t,!1);return Tf.set(this,i),i}resolveInner(e,t=0){let i=Lf(Mf.get(this)||this.topNode,e,t,!0);return Mf.set(this,i),i}resolveStack(e,t=0){return jf(this,e,t)}iterate(e){let{enter:t,leave:i,from:s=0,to:o=this.length}=e,n=e.mode||0,r=(n&$f.IncludeAnonymous)>0;for(let e=this.cursor(n|$f.IncludeAnonymous);;){let n=!1;if(e.from<=o&&e.to>=s&&(!r&&e.type.isAnonymous||!1!==t(e))){if(e.firstChild())continue;n=!0}for(;n&&i&&(r||!e.type.isAnonymous)&&i(e),!e.nextSibling();){if(!e.parent())return;n=!0}}}prop(e){return e.perNode?this.props?this.props[e.id]:void 0:this.type.prop(e)}get propValues(){let e=[];if(this.props)for(let t in this.props)e.push([+t,this.props[t]]);return e}balance(e={}){return this.children.length<=8?this:Kf(Af.none,this.children,this.positions,0,this.children.length,0,this.length,(e,t,i)=>new If(this.type,e,t,i,this.propValues),e.makeTree||((e,t,i)=>new If(Af.none,e,t,i)))}static build(e){return Qf(e)}}If.empty=new If(Af.none,[],[],0);class Rf{constructor(e,t){this.buffer=e,this.index=t}get id(){return this.buffer[this.index-4]}get start(){return this.buffer[this.index-3]}get end(){return this.buffer[this.index-2]}get size(){return this.buffer[this.index-1]}get pos(){return this.index}next(){this.index-=4}fork(){return new Rf(this.buffer,this.index)}}class Ef{constructor(e,t,i){this.buffer=e,this.length=t,this.set=i}get type(){return Af.none}toString(){let e=[];for(let t=0;t<this.buffer.length;)e.push(this.childString(t)),t=this.buffer[t+3];return e.join(",")}childString(e){let t=this.buffer[e],i=this.buffer[e+3],s=this.set.types[t],o=s.name;if(/\W/.test(o)&&!s.isError&&(o=JSON.stringify(o)),i==(e+=4))return o;let n=[];for(;e<i;)n.push(this.childString(e)),e=this.buffer[e+3];return o+"("+n.join(",")+")"}findChild(e,t,i,s,o){let{buffer:n}=this,r=-1;for(let a=e;a!=t&&!(Df(o,s,n[a+1],n[a+2])&&(r=a,i>0));a=n[a+3]);return r}slice(e,t,i){let s=this.buffer,o=new Uint16Array(t-e),n=0;for(let r=e,a=0;r<t;){o[a++]=s[r++],o[a++]=s[r++]-i;let t=o[a++]=s[r++]-i;o[a++]=s[r++]-e,n=Math.max(n,t)}return new Ef(o,n,this.set)}}function Df(e,t,i,s){switch(e){case-2:return i<t;case-1:return s>=t&&i<t;case 0:return i<t&&s>t;case 1:return i<=t&&s>t;case 2:return s>t;case 4:return!0}}function Lf(e,t,i,s){for(var o;e.from==e.to||(i<1?e.from>=t:e.from>t)||(i>-1?e.to<=t:e.to<t);){let t=!s&&e instanceof Nf&&e.index<0?null:e.parent;if(!t)return e;e=t}let n=s?0:$f.IgnoreOverlays;if(s)for(let s=e,r=s.parent;r;s=r,r=s.parent)s instanceof Nf&&s.index<0&&(null===(o=r.enter(t,i,n))||void 0===o?void 0:o.from)!=s.from&&(e=r);for(;;){let s=e.enter(t,i,n);if(!s)return e;e=s}}class Bf{cursor(e=0){return new Ff(this,e)}getChild(e,t=null,i=null){let s=zf(this,e,t,i);return s.length?s[0]:null}getChildren(e,t=null,i=null){return zf(this,e,t,i)}resolve(e,t=0){return Lf(this,e,t,!1)}resolveInner(e,t=0){return Lf(this,e,t,!0)}matchContext(e){return Hf(this.parent,e)}enterUnfinishedNodesBefore(e){let t=this.childBefore(e),i=this;for(;t;){let e=t.lastChild;if(!e||e.to!=t.to)break;e.type.isError&&e.from==e.to?(i=t,t=e.prevSibling):t=e}return i}get node(){return this}get next(){return this.parent}}class Nf extends Bf{constructor(e,t,i,s){super(),this._tree=e,this.from=t,this.index=i,this._parent=s}get type(){return this._tree.type}get name(){return this._tree.type.name}get to(){return this.from+this._tree.length}nextChild(e,t,i,s,o=0){for(let n=this;;){for(let{children:r,positions:a}=n._tree,l=t>0?r.length:-1;e!=l;e+=t){let l,h=r[e],c=a[e]+n.from;if(o&$f.EnterBracketed&&h instanceof If&&(l=Sf.get(h))&&!l.overlay&&l.bracketed&&i>=c&&i<=c+h.length||Df(s,i,c,c+h.length))if(h instanceof Ef){if(o&$f.ExcludeBuffers)continue;let r=h.findChild(0,h.buffer.length,t,i-c,s);if(r>-1)return new Gf(new Vf(n,h,e,c),null,r)}else if(o&$f.IncludeAnonymous||!h.type.isAnonymous||qf(h)){let r;if(!(o&$f.IgnoreMounts)&&(r=Sf.get(h))&&!r.overlay)return new Nf(r.tree,c,e,n);let a=new Nf(h,c,e,n);return o&$f.IncludeAnonymous||!a.type.isAnonymous?a:a.nextChild(t<0?h.children.length-1:0,t,i,s,o)}}if(o&$f.IncludeAnonymous||!n.type.isAnonymous)return null;if(e=n.index>=0?n.index+t:t<0?-1:n._parent._tree.children.length,n=n._parent,!n)return null}}get firstChild(){return this.nextChild(0,1,0,4)}get lastChild(){return this.nextChild(this._tree.children.length-1,-1,0,4)}childAfter(e){return this.nextChild(0,1,e,2)}childBefore(e){return this.nextChild(this._tree.children.length-1,-1,e,-2)}prop(e){return this._tree.prop(e)}enter(e,t,i=0){let s;if(!(i&$f.IgnoreOverlays)&&(s=Sf.get(this._tree))&&s.overlay){let o=e-this.from,n=i&$f.EnterBracketed&&s.bracketed;for(let{from:e,to:i}of s.overlay)if((t>0||n?e<=o:e<o)&&(t<0||n?i>=o:i>o))return new Nf(s.tree,s.overlay[0].from+this.from,-1,this)}return this.nextChild(0,1,e,t,i)}nextSignificantParent(){let e=this;for(;e.type.isAnonymous&&e._parent;)e=e._parent;return e}get parent(){return this._parent?this._parent.nextSignificantParent():null}get nextSibling(){return this._parent&&this.index>=0?this._parent.nextChild(this.index+1,1,0,4):null}get prevSibling(){return this._parent&&this.index>=0?this._parent.nextChild(this.index-1,-1,0,4):null}get tree(){return this._tree}toTree(){return this._tree}toString(){return this._tree.toString()}}function zf(e,t,i,s){let o=e.cursor(),n=[];if(!o.firstChild())return n;if(null!=i)for(let e=!1;!e;)if(e=o.type.is(i),!o.nextSibling())return n;for(;;){if(null!=s&&o.type.is(s))return n;if(o.type.is(t)&&n.push(o.node),!o.nextSibling())return null==s?n:[]}}function Hf(e,t,i=t.length-1){for(let s=e;i>=0;s=s.parent){if(!s)return!1;if(!s.type.isAnonymous){if(t[i]&&t[i]!=s.name)return!1;i--}}return!0}class Vf{constructor(e,t,i,s){this.parent=e,this.buffer=t,this.index=i,this.start=s}}class Gf extends Bf{get name(){return this.type.name}get from(){return this.context.start+this.context.buffer.buffer[this.index+1]}get to(){return this.context.start+this.context.buffer.buffer[this.index+2]}constructor(e,t,i){super(),this.context=e,this._parent=t,this.index=i,this.type=e.buffer.set.types[e.buffer.buffer[i]]}child(e,t,i){let{buffer:s}=this.context,o=s.findChild(this.index+4,s.buffer[this.index+3],e,t-this.context.start,i);return o<0?null:new Gf(this.context,this,o)}get firstChild(){return this.child(1,0,4)}get lastChild(){return this.child(-1,0,4)}childAfter(e){return this.child(1,e,2)}childBefore(e){return this.child(-1,e,-2)}prop(e){return this.type.prop(e)}enter(e,t,i=0){if(i&$f.ExcludeBuffers)return null;let{buffer:s}=this.context,o=s.findChild(this.index+4,s.buffer[this.index+3],t>0?1:-1,e-this.context.start,t);return o<0?null:new Gf(this.context,this,o)}get parent(){return this._parent||this.context.parent.nextSignificantParent()}externalSibling(e){return this._parent?null:this.context.parent.nextChild(this.context.index+e,e,0,4)}get nextSibling(){let{buffer:e}=this.context,t=e.buffer[this.index+3];return t<(this._parent?e.buffer[this._parent.index+3]:e.buffer.length)?new Gf(this.context,this._parent,t):this.externalSibling(1)}get prevSibling(){let{buffer:e}=this.context,t=this._parent?this._parent.index+4:0;return this.index==t?this.externalSibling(-1):new Gf(this.context,this._parent,e.findChild(t,this.index,-1,0,4))}get tree(){return null}toTree(){let e=[],t=[],{buffer:i}=this.context,s=this.index+4,o=i.buffer[this.index+3];if(o>s){let n=i.buffer[this.index+1];e.push(i.slice(s,o,n)),t.push(0)}return new If(this.type,e,t,this.to-this.from)}toString(){return this.context.buffer.childString(this.index)}}function Wf(e){if(!e.length)return null;let t=0,i=e[0];for(let s=1;s<e.length;s++){let o=e[s];(o.from>i.from||o.to<i.to)&&(i=o,t=s)}let s=i instanceof Nf&&i.index<0?null:i.parent,o=e.slice();return s?o[t]=s:o.splice(t,1),new Uf(o,i)}class Uf{constructor(e,t){this.heads=e,this.node=t}get next(){return Wf(this.heads)}}function jf(e,t,i){let s=e.resolveInner(t,i),o=null;for(let e=s instanceof Nf?s:s.context.parent;e;e=e.parent)if(e.index<0){let n=e.parent;(o||(o=[s])).push(n.resolve(t,i)),e=n}else{let n=Sf.get(e.tree);if(n&&n.overlay&&n.overlay[0].from<=t&&n.overlay[n.overlay.length-1].to>=t){let r=new Nf(n.tree,n.overlay[0].from+e.from,-1,e);(o||(o=[s])).push(Lf(r,t,i,!1))}}return o?Wf(o):s}class Ff{get name(){return this.type.name}constructor(e,t=0){if(this.buffer=null,this.stack=[],this.index=0,this.bufferNode=null,this.mode=t&~$f.EnterBracketed,e instanceof Nf)this.yieldNode(e);else{this._tree=e.context.parent,this.buffer=e.context;for(let t=e._parent;t;t=t._parent)this.stack.unshift(t.index);this.bufferNode=e,this.yieldBuf(e.index)}}yieldNode(e){return!!e&&(this._tree=e,this.type=e.type,this.from=e.from,this.to=e.to,!0)}yieldBuf(e,t){this.index=e;let{start:i,buffer:s}=this.buffer;return this.type=t||s.set.types[s.buffer[e]],this.from=i+s.buffer[e+1],this.to=i+s.buffer[e+2],!0}yield(e){return!!e&&(e instanceof Nf?(this.buffer=null,this.yieldNode(e)):(this.buffer=e.context,this.yieldBuf(e.index,e.type)))}toString(){return this.buffer?this.buffer.buffer.childString(this.index):this._tree.toString()}enterChild(e,t,i){if(!this.buffer)return this.yield(this._tree.nextChild(e<0?this._tree._tree.children.length-1:0,e,t,i,this.mode));let{buffer:s}=this.buffer,o=s.findChild(this.index+4,s.buffer[this.index+3],e,t-this.buffer.start,i);return!(o<0)&&(this.stack.push(this.index),this.yieldBuf(o))}firstChild(){return this.enterChild(1,0,4)}lastChild(){return this.enterChild(-1,0,4)}childAfter(e){return this.enterChild(1,e,2)}childBefore(e){return this.enterChild(-1,e,-2)}enter(e,t,i=this.mode){return this.buffer?!(i&$f.ExcludeBuffers)&&this.enterChild(1,e,t):this.yield(this._tree.enter(e,t,i))}parent(){if(!this.buffer)return this.yieldNode(this.mode&$f.IncludeAnonymous?this._tree._parent:this._tree.parent);if(this.stack.length)return this.yieldBuf(this.stack.pop());let e=this.mode&$f.IncludeAnonymous?this.buffer.parent:this.buffer.parent.nextSignificantParent();return this.buffer=null,this.yieldNode(e)}sibling(e){if(!this.buffer)return!!this._tree._parent&&this.yield(this._tree.index<0?null:this._tree._parent.nextChild(this._tree.index+e,e,0,4,this.mode));let{buffer:t}=this.buffer,i=this.stack.length-1;if(e<0){let e=i<0?0:this.stack[i]+4;if(this.index!=e)return this.yieldBuf(t.findChild(e,this.index,-1,0,4))}else{let e=t.buffer[this.index+3];if(e<(i<0?t.buffer.length:t.buffer[this.stack[i]+3]))return this.yieldBuf(e)}return i<0&&this.yield(this.buffer.parent.nextChild(this.buffer.index+e,e,0,4,this.mode))}nextSibling(){return this.sibling(1)}prevSibling(){return this.sibling(-1)}atLastNode(e){let t,i,{buffer:s}=this;if(s){if(e>0){if(this.index<s.buffer.buffer.length)return!1}else for(let e=0;e<this.index;e++)if(s.buffer.buffer[e+3]<this.index)return!1;({index:t,parent:i}=s)}else({index:t,_parent:i}=this._tree);for(;i;({index:t,_parent:i}=i))if(t>-1)for(let s=t+e,o=e<0?-1:i._tree.children.length;s!=o;s+=e){let e=i._tree.children[s];if(this.mode&$f.IncludeAnonymous||e instanceof Ef||!e.type.isAnonymous||qf(e))return!1}return!0}move(e,t){if(t&&this.enterChild(e,0,4))return!0;for(;;){if(this.sibling(e))return!0;if(this.atLastNode(e)||!this.parent())return!1}}next(e=!0){return this.move(1,e)}prev(e=!0){return this.move(-1,e)}moveTo(e,t=0){for(;(this.from==this.to||(t<1?this.from>=e:this.from>e)||(t>-1?this.to<=e:this.to<e))&&this.parent(););for(;this.enterChild(1,e,t););return this}get node(){if(!this.buffer)return this._tree;let e=this.bufferNode,t=null,i=0;if(e&&e.context==this.buffer)e:for(let s=this.index,o=this.stack.length;o>=0;){for(let n=e;n;n=n._parent)if(n.index==s){if(s==this.index)return n;t=n,i=o+1;break e}s=this.stack[--o]}for(let e=i;e<this.stack.length;e++)t=new Gf(this.buffer,t,this.stack[e]);return this.bufferNode=new Gf(this.buffer,t,this.index)}get tree(){return this.buffer?null:this._tree._tree}iterate(e,t){for(let i=0;;){let s=!1;if(this.type.isAnonymous||!1!==e(this)){if(this.firstChild()){i++;continue}this.type.isAnonymous||(s=!0)}for(;;){if(s&&t&&t(this),s=this.type.isAnonymous,!i)return;if(this.nextSibling())break;this.parent(),i--,s=!0}}}matchContext(e){if(!this.buffer)return Hf(this.node.parent,e);let{buffer:t}=this.buffer,{types:i}=t.set;for(let s=e.length-1,o=this.stack.length-1;s>=0;o--){if(o<0)return Hf(this._tree,e,s);let n=i[t.buffer[this.stack[o]]];if(!n.isAnonymous){if(e[s]&&e[s]!=n.name)return!1;s--}}return!0}}function qf(e){return e.children.some(e=>e instanceof Ef||!e.type.isAnonymous||qf(e))}function Qf(e){var t;let{buffer:i,nodeSet:s,maxBufferLength:o=yf,reused:n=[],minRepeatType:r=s.types.length}=e,a=Array.isArray(i)?new Rf(i,i.length):i,l=s.types,h=0,c=0;function d(e,t,i,m,v,b){let{id:_,start:w,end:y,size:x}=a,k=c,C=h;if(x<0){if(a.next(),-1==x){let t=n[_];return i.push(t),void m.push(w-e)}if(-3==x)return void(h=_);if(-4==x)return void(c=_);throw new RangeError(`Unrecognized record size: ${x}`)}let S,O,A=l[_],P=w-e;if(y-w<=o&&(O=function(e,t){let i=a.fork(),s=0,n=0,l=0,h=i.end-o,c={size:0,start:0,skip:0};e:for(let o=i.pos-e;i.pos>o;){let e=i.size;if(i.id==t&&e>=0){c.size=s,c.start=n,c.skip=l,l+=4,s+=4,i.next();continue}let a=i.pos-e;if(e<0||a<o||i.start<h)break;let d=i.id>=r?4:0,u=i.start;for(i.next();i.pos>a;){if(i.size<0){if(-3!=i.size&&-4!=i.size)break e;d+=4}else i.id>=r&&(d+=4);i.next()}n=u,s+=e,l+=d}(t<0||s==e)&&(c.size=s,c.start=n,c.skip=l);return c.size>4?c:void 0}(a.pos-t,v))){let t=new Uint16Array(O.size-O.skip),i=a.pos-O.size,o=t.length;for(;a.pos>i;)o=g(O.start,t,o);S=new Ef(t,y-O.start,s),P=O.start-e}else{let e=a.pos-x;a.next();let t=[],i=[],s=_>=r?_:-1,n=0,l=y;for(;a.pos>e;)s>=0&&a.id==s&&a.size>=0?(a.end<=l-o&&(f(t,i,w,n,a.end,l,s,k,C),n=t.length,l=a.end),a.next()):b>2500?u(w,e,t,i):d(w,e,t,i,s,b+1);if(s>=0&&n>0&&n<t.length&&f(t,i,w,n,w,l,s,k,C),t.reverse(),i.reverse(),s>-1&&n>0){let e=function(e,t){return(i,s,o)=>{let n,r,a=0,l=i.length-1;if(l>=0&&(n=i[l])instanceof If){if(!l&&n.type==e&&n.length==o)return n;(r=n.prop(Cf.lookAhead))&&(a=s[l]+n.length+r)}return p(e,i,s,o,a,t)}}(A,C);S=Kf(A,t,i,0,t.length,0,y-w,e,e)}else S=p(A,t,i,y-w,k-y,C)}i.push(S),m.push(P)}function u(e,t,i,n){let r=[],l=0,h=-1;for(;a.pos>t;){let{id:e,start:t,end:i,size:s}=a;if(s>4)a.next();else{if(h>-1&&t<h)break;h<0&&(h=i-o),r.push(e,t,i),l++,a.next()}}if(l){let t=new Uint16Array(4*l),o=r[r.length-2];for(let e=r.length-3,i=0;e>=0;e-=3)t[i++]=r[e],t[i++]=r[e+1]-o,t[i++]=r[e+2]-o,t[i++]=i;i.push(new Ef(t,r[2]-o,s)),n.push(o-e)}}function f(e,t,i,o,n,r,a,l,h){let c=[],d=[];for(;e.length>o;)c.push(e.pop()),d.push(t.pop()+i-n);e.push(p(s.types[a],c,d,r-n,l-r,h)),t.push(n-i)}function p(e,t,i,s,o,n,r){if(n){let e=[Cf.contextHash,n];r=r?[e].concat(r):[e]}if(o>25){let e=[Cf.lookAhead,o];r=r?[e].concat(r):[e]}return new If(e,t,i,s,r)}function g(e,t,i){let{id:s,start:o,end:n,size:l}=a;if(a.next(),l>=0&&s<r){let r=i;if(l>4){let s=a.pos-(l-4);for(;a.pos>s;)i=g(e,t,i)}t[--i]=r,t[--i]=n-e,t[--i]=o-e,t[--i]=s}else-3==l?h=s:-4==l&&(c=s);return i}let m=[],v=[];for(;a.pos>0;)d(e.start||0,e.bufferStart||0,m,v,-1,0);let b=null!==(t=e.length)&&void 0!==t?t:m.length?v[0]+m[0].length:0;return new If(l[e.topID],m.reverse(),v.reverse(),b)}const Yf=new WeakMap;function Xf(e,t){if(!e.isAnonymous||t instanceof Ef||t.type!=e)return 1;let i=Yf.get(t);if(null==i){i=1;for(let s of t.children){if(s.type!=e||!(s instanceof If)){i=1;break}i+=Xf(e,s)}Yf.set(t,i)}return i}function Kf(e,t,i,s,o,n,r,a,l){let h=0;for(let i=s;i<o;i++)h+=Xf(e,t[i]);let c=Math.ceil(1.5*h/8),d=[],u=[];return function t(i,s,o,r,a){for(let h=o;h<r;){let o=h,f=s[h],p=Xf(e,i[h]);for(h++;h<r;h++){let t=Xf(e,i[h]);if(p+t>=c)break;p+=t}if(h==o+1){if(p>c){let e=i[o];t(e.children,e.positions,0,e.children.length,s[o]+a);continue}d.push(i[o])}else{let t=s[h-1]+i[h-1].length-f;d.push(Kf(e,i,s,o,h,f,t,null,l))}u.push(f+a-n)}}(t,i,s,o,0),(a||l)(d,u,r)}class Zf{constructor(e,t,i,s,o=!1,n=!1){this.from=e,this.to=t,this.tree=i,this.offset=s,this.open=(o?1:0)|(n?2:0)}get openStart(){return(1&this.open)>0}get openEnd(){return(2&this.open)>0}static addTree(e,t=[],i=!1){let s=[new Zf(0,e.length,e,0,!1,i)];for(let i of t)i.to>e.length&&s.push(i);return s}static applyChanges(e,t,i=128){if(!t.length)return e;let s=[],o=1,n=e.length?e[0]:null;for(let r=0,a=0,l=0;;r++){let h=r<t.length?t[r]:null,c=h?h.fromA:1e9;if(c-a>=i)for(;n&&n.from<c;){let t=n;if(a>=t.from||c<=t.to||l){let e=Math.max(t.from,a)-l,i=Math.min(t.to,c)-l;t=e>=i?null:new Zf(e,i,t.tree,t.offset+l,r>0,!!h)}if(t&&s.push(t),n.to>c)break;n=o<e.length?e[o++]:null}if(!h)break;a=h.toA,l=h.toA-h.toB}return s}}class Jf{startParse(e,t,i){return"string"==typeof e&&(e=new ep(e)),i=i?i.length?i.map(e=>new kf(e.from,e.to)):[new kf(0,0)]:[new kf(0,e.length)],this.createParse(e,t||[],i)}parse(e,t,i){let s=this.startParse(e,t,i);for(;;){let e=s.advance();if(e)return e}}}class ep{constructor(e){this.string=e}get length(){return this.string.length}chunk(e){return this.string.slice(e)}get lineChunks(){return!1}read(e,t){return this.string.slice(e,t)}}new Cf({perNode:!0});let tp=0,ip=class e{constructor(e,t,i,s){this.name=e,this.set=t,this.base=i,this.modified=s,this.id=tp++}toString(){let{name:e}=this;for(let t of this.modified)t.name&&(e=`${t.name}(${e})`);return e}static define(t,i){let s="string"==typeof t?t:"?";if(t instanceof e&&(i=t),null==i?void 0:i.base)throw new Error("Can not derive from a modified tag");let o=new e(s,[],null,[]);if(o.set.push(o),i)for(let e of i.set)o.set.push(e);return o}static defineModifier(e){let t=new op(e);return e=>e.modified.indexOf(t)>-1?e:op.get(e.base||e,e.modified.concat(t).sort((e,t)=>e.id-t.id))}},sp=0;class op{constructor(e){this.name=e,this.instances=[],this.id=sp++}static get(e,t){if(!t.length)return e;let i=t[0].instances.find(i=>i.base==e&&np(t,i.modified));if(i)return i;let s=[],o=new ip(e.name,s,e,t);for(let e of t)e.instances.push(o);let n=rp(t);for(let t of e.set)if(!t.modified.length)for(let e of n)s.push(op.get(t,e));return o}}function np(e,t){return e.length==t.length&&e.every((e,i)=>e==t[i])}function rp(e){let t=[[]];for(let i=0;i<e.length;i++)for(let s=0,o=t.length;s<o;s++)t.push(t[s].concat(e[i]));return t.sort((e,t)=>t.length-e.length)}function ap(e){let t=Object.create(null);for(let i in e){let s=e[i];Array.isArray(s)||(s=[s]);for(let e of i.split(" "))if(e){let i=[],o=2,n=e;for(let t=0;;){if("..."==n&&t>0&&t+3==e.length){o=1;break}let s=/^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(n);if(!s)throw new RangeError("Invalid path: "+e);if(i.push("*"==s[0]?"":'"'==s[0][0]?JSON.parse(s[0]):s[0]),t+=s[0].length,t==e.length)break;let r=e[t++];if(t==e.length&&"!"==r){o=0;break}if("/"!=r)throw new RangeError("Invalid path: "+e);n=e.slice(t)}let r=i.length-1,a=i[r];if(!a)throw new RangeError("Invalid path: "+e);let l=new hp(s,o,r>0?i.slice(0,r):null);t[a]=l.sort(t[a])}}return lp.add(t)}const lp=new Cf({combine(e,t){let i,s,o;for(;e||t;){if(!e||t&&e.depth>=t.depth?(o=t,t=t.next):(o=e,e=e.next),i&&i.mode==o.mode&&!o.context&&!i.context)continue;let n=new hp(o.tags,o.mode,o.context);i?i.next=n:s=n,i=n}return s}});class hp{constructor(e,t,i,s){this.tags=e,this.mode=t,this.context=i,this.next=s}get opaque(){return 0==this.mode}get inherit(){return 1==this.mode}sort(e){return!e||e.depth<this.depth?(this.next=e,this):(e.next=this.sort(e.next),e)}get depth(){return this.context?this.context.length:0}}function cp(e,t){let i=Object.create(null);for(let t of e)if(Array.isArray(t.tag))for(let e of t.tag)i[e.id]=t.class;else i[t.tag.id]=t.class;let{scope:s,all:o=null}=t||{};return{style:e=>{let t=o;for(let s of e)for(let e of s.set){let s=i[e.id];if(s){t=t?t+" "+s:s;break}}return t},scope:s}}function dp(e,t){let i=null;for(let s of e){let e=s.style(t);e&&(i=i?i+" "+e:e)}return i}function up(e,t,i,s=0,o=e.length){let n=new fp(s,Array.isArray(t)?t:[t],i);n.highlightRange(e.cursor(),s,o,"",n.highlighters),n.flush(o)}hp.empty=new hp([],2,null);class fp{constructor(e,t,i){this.at=e,this.highlighters=t,this.span=i,this.class=""}startSpan(e,t){t!=this.class&&(this.flush(e),e>this.at&&(this.at=e),this.class=t)}flush(e){e>this.at&&this.class&&this.span(this.at,e,this.class)}highlightRange(e,t,i,s,o){let{type:n,from:r,to:a}=e;if(r>=i||a<=t)return;n.isTop&&(o=this.highlighters.filter(e=>!e.scope||e.scope(n)));let l=s,h=pp(e)||hp.empty,c=dp(o,h.tags);if(c&&(l&&(l+=" "),l+=c,1==h.mode&&(s+=(s?" ":"")+c)),this.startSpan(Math.max(t,r),l),h.opaque)return;let d=e.tree&&e.tree.prop(Cf.mounted);if(d&&d.overlay){let n=e.node.enter(d.overlay[0].from+r,1),h=this.highlighters.filter(e=>!e.scope||e.scope(d.tree.type)),c=e.firstChild();for(let u=0,f=r;;u++){let p=u<d.overlay.length?d.overlay[u]:null,g=p?p.from+r:a,m=Math.max(t,f),v=Math.min(i,g);if(m<v&&c)for(;e.from<v&&(this.highlightRange(e,m,v,s,o),this.startSpan(Math.min(v,e.to),l),!(e.to>=g)&&e.nextSibling()););if(!p||g>i)break;f=p.to+r,f>t&&(this.highlightRange(n.cursor(),Math.max(t,p.from+r),Math.min(i,f),"",h),this.startSpan(Math.min(i,f),l))}c&&e.parent()}else if(e.firstChild()){d&&(s="");do{if(!(e.to<=t)){if(e.from>=i)break;this.highlightRange(e,t,i,s,o),this.startSpan(Math.min(i,e.to),l)}}while(e.nextSibling());e.parent()}}}function pp(e){let t=e.type.prop(lp);for(;t&&t.context&&!e.matchContext(t.context);)t=t.next;return t||null}const gp=ip.define,mp=gp(),vp=gp(),bp=gp(vp),_p=gp(vp),wp=gp(),yp=gp(wp),xp=gp(wp),kp=gp(),Cp=gp(kp),Sp=gp(),Op=gp(),Ap=gp(),Pp=gp(Ap),Tp=gp(),Mp={comment:mp,lineComment:gp(mp),blockComment:gp(mp),docComment:gp(mp),name:vp,variableName:gp(vp),typeName:bp,tagName:gp(bp),propertyName:_p,attributeName:gp(_p),className:gp(vp),labelName:gp(vp),namespace:gp(vp),macroName:gp(vp),literal:wp,string:yp,docString:gp(yp),character:gp(yp),attributeValue:gp(yp),number:xp,integer:gp(xp),float:gp(xp),bool:gp(wp),regexp:gp(wp),escape:gp(wp),color:gp(wp),url:gp(wp),keyword:Sp,self:gp(Sp),null:gp(Sp),atom:gp(Sp),unit:gp(Sp),modifier:gp(Sp),operatorKeyword:gp(Sp),controlKeyword:gp(Sp),definitionKeyword:gp(Sp),moduleKeyword:gp(Sp),operator:Op,derefOperator:gp(Op),arithmeticOperator:gp(Op),logicOperator:gp(Op),bitwiseOperator:gp(Op),compareOperator:gp(Op),updateOperator:gp(Op),definitionOperator:gp(Op),typeOperator:gp(Op),controlOperator:gp(Op),punctuation:Ap,separator:gp(Ap),bracket:Pp,angleBracket:gp(Pp),squareBracket:gp(Pp),paren:gp(Pp),brace:gp(Pp),content:kp,heading:Cp,heading1:gp(Cp),heading2:gp(Cp),heading3:gp(Cp),heading4:gp(Cp),heading5:gp(Cp),heading6:gp(Cp),contentSeparator:gp(kp),list:gp(kp),quote:gp(kp),emphasis:gp(kp),strong:gp(kp),link:gp(kp),monospace:gp(kp),strikethrough:gp(kp),inserted:gp(),deleted:gp(),changed:gp(),invalid:gp(),meta:Tp,documentMeta:gp(Tp),annotation:gp(Tp),processingInstruction:gp(Tp),definition:ip.defineModifier("definition"),constant:ip.defineModifier("constant"),function:ip.defineModifier("function"),standard:ip.defineModifier("standard"),local:ip.defineModifier("local"),special:ip.defineModifier("special")};for(let e in Mp){let t=Mp[e];t instanceof ip&&(t.name=e)}var $p;cp([{tag:Mp.link,class:"tok-link"},{tag:Mp.heading,class:"tok-heading"},{tag:Mp.emphasis,class:"tok-emphasis"},{tag:Mp.strong,class:"tok-strong"},{tag:Mp.keyword,class:"tok-keyword"},{tag:Mp.atom,class:"tok-atom"},{tag:Mp.bool,class:"tok-bool"},{tag:Mp.url,class:"tok-url"},{tag:Mp.labelName,class:"tok-labelName"},{tag:Mp.inserted,class:"tok-inserted"},{tag:Mp.deleted,class:"tok-deleted"},{tag:Mp.literal,class:"tok-literal"},{tag:Mp.string,class:"tok-string"},{tag:Mp.number,class:"tok-number"},{tag:[Mp.regexp,Mp.escape,Mp.special(Mp.string)],class:"tok-string2"},{tag:Mp.variableName,class:"tok-variableName"},{tag:Mp.local(Mp.variableName),class:"tok-variableName tok-local"},{tag:Mp.definition(Mp.variableName),class:"tok-variableName tok-definition"},{tag:Mp.special(Mp.variableName),class:"tok-variableName2"},{tag:Mp.definition(Mp.propertyName),class:"tok-propertyName tok-definition"},{tag:Mp.typeName,class:"tok-typeName"},{tag:Mp.namespace,class:"tok-namespace"},{tag:Mp.className,class:"tok-className"},{tag:Mp.macroName,class:"tok-macroName"},{tag:Mp.propertyName,class:"tok-propertyName"},{tag:Mp.operator,class:"tok-operator"},{tag:Mp.comment,class:"tok-comment"},{tag:Mp.meta,class:"tok-meta"},{tag:Mp.invalid,class:"tok-invalid"},{tag:Mp.punctuation,class:"tok-punctuation"}]);const Ip=new Cf;function Rp(e){return Mn.define({combine:e?t=>t.concat(e):void 0})}const Ep=new Cf;class Dp{constructor(e,t,i=[],s=""){this.data=e,this.name=s,_r.prototype.hasOwnProperty("tree")||Object.defineProperty(_r.prototype,"tree",{get(){return Np(this)}}),this.parser=t,this.extension=[qp.of(this),_r.languageData.of((e,t,i)=>{let s=Lp(e,t,i),o=s.type.prop(Ip);if(!o)return[];let n=e.facet(o),r=s.type.prop(Ep);if(r){let o=s.resolve(t-s.from,i);for(let t of r)if(t.test(o,e)){let i=e.facet(t.facet);return"replace"==t.type?i:i.concat(n)}}return n})].concat(i)}isActiveAt(e,t,i=-1){return Lp(e,t,i).type.prop(Ip)==this.data}findRegions(e){let t=e.facet(qp);if((null==t?void 0:t.data)==this.data)return[{from:0,to:e.doc.length}];if(!t||!t.allowsNesting)return[];let i=[],s=(e,t)=>{if(e.prop(Ip)==this.data)return void i.push({from:t,to:t+e.length});let o=e.prop(Cf.mounted);if(o){if(o.tree.prop(Ip)==this.data){if(o.overlay)for(let e of o.overlay)i.push({from:e.from+t,to:e.to+t});else i.push({from:t,to:t+e.length});return}if(o.overlay){let e=i.length;if(s(o.tree,o.overlay[0].from+t),i.length>e)return}}for(let i=0;i<e.children.length;i++){let o=e.children[i];o instanceof If&&s(o,e.positions[i]+t)}};return s(Np(e),0),i}get allowsNesting(){return!0}}function Lp(e,t,i){let s=e.facet(qp),o=Np(e).topNode;if(!s||s.allowsNesting)for(let e=o;e;e=e.enter(t,i,$f.ExcludeBuffers|$f.EnterBracketed))e.type.isTop&&(o=e);return o}Dp.setState=or.define();class Bp extends Dp{constructor(e,t,i){super(e,t,[],i),this.parser=t}static define(e){let t=Rp(e.languageData);return new Bp(t,e.parser.configure({props:[Ip.add(e=>e.isTop?t:void 0)]}),e.name)}configure(e,t){return new Bp(this.data,this.parser.configure(e),t||this.name)}get allowsNesting(){return this.parser.hasWrappers()}}function Np(e){let t=e.field(Dp.state,!1);return t?t.tree:If.empty}class zp{constructor(e){this.doc=e,this.cursorPos=0,this.string="",this.cursor=e.iter()}get length(){return this.doc.length}syncTo(e){return this.string=this.cursor.next(e-this.cursorPos).value,this.cursorPos=e+this.string.length,this.cursorPos-this.string.length}chunk(e){return this.syncTo(e),this.string}get lineChunks(){return!0}read(e,t){let i=this.cursorPos-this.string.length;return e<i||t>=this.cursorPos?this.doc.sliceString(e,t):this.string.slice(e-i,t-i)}}let Hp=null;class Vp{constructor(e,t,i=[],s,o,n,r,a){this.parser=e,this.state=t,this.fragments=i,this.tree=s,this.treeLen=o,this.viewport=n,this.skipped=r,this.scheduleOn=a,this.parse=null,this.tempSkipped=[]}static create(e,t,i){return new Vp(e,t,[],If.empty,0,i,[],null)}startParse(){return this.parser.startParse(new zp(this.state.doc),this.fragments)}work(e,t){return null!=t&&t>=this.state.doc.length&&(t=void 0),this.tree!=If.empty&&this.isDone(null!=t?t:this.state.doc.length)?(this.takeTree(),!0):this.withContext(()=>{var i;if("number"==typeof e){let t=Date.now()+e;e=()=>Date.now()>t}for(this.parse||(this.parse=this.startParse()),null!=t&&(null==this.parse.stoppedAt||this.parse.stoppedAt>t)&&t<this.state.doc.length&&this.parse.stopAt(t);;){let s=this.parse.advance();if(s){if(this.fragments=this.withoutTempSkipped(Zf.addTree(s,this.fragments,null!=this.parse.stoppedAt)),this.treeLen=null!==(i=this.parse.stoppedAt)&&void 0!==i?i:this.state.doc.length,this.tree=s,this.parse=null,!(this.treeLen<(null!=t?t:this.state.doc.length)))return!0;this.parse=this.startParse()}if(e())return!1}})}takeTree(){let e,t;this.parse&&(e=this.parse.parsedPos)>=this.treeLen&&((null==this.parse.stoppedAt||this.parse.stoppedAt>e)&&this.parse.stopAt(e),this.withContext(()=>{for(;!(t=this.parse.advance()););}),this.treeLen=e,this.tree=t,this.fragments=this.withoutTempSkipped(Zf.addTree(this.tree,this.fragments,!0)),this.parse=null)}withContext(e){let t=Hp;Hp=this;try{return e()}finally{Hp=t}}withoutTempSkipped(e){for(let t;t=this.tempSkipped.pop();)e=Gp(e,t.from,t.to);return e}changes(e,t){let{fragments:i,tree:s,treeLen:o,viewport:n,skipped:r}=this;if(this.takeTree(),!e.empty){let t=[];if(e.iterChangedRanges((e,i,s,o)=>t.push({fromA:e,toA:i,fromB:s,toB:o})),i=Zf.applyChanges(i,t),s=If.empty,o=0,n={from:e.mapPos(n.from,-1),to:e.mapPos(n.to,1)},this.skipped.length){r=[];for(let t of this.skipped){let i=e.mapPos(t.from,1),s=e.mapPos(t.to,-1);i<s&&r.push({from:i,to:s})}}}return new Vp(this.parser,t,i,s,o,n,r,this.scheduleOn)}updateViewport(e){if(this.viewport.from==e.from&&this.viewport.to==e.to)return!1;this.viewport=e;let t=this.skipped.length;for(let t=0;t<this.skipped.length;t++){let{from:i,to:s}=this.skipped[t];i<e.to&&s>e.from&&(this.fragments=Gp(this.fragments,i,s),this.skipped.splice(t--,1))}return!(this.skipped.length>=t)&&(this.reset(),!0)}reset(){this.parse&&(this.takeTree(),this.parse=null)}skipUntilInView(e,t){this.skipped.push({from:e,to:t})}static getSkippingParser(e){return new class extends Jf{createParse(t,i,s){let o=s[0].from,n=s[s.length-1].to,r={parsedPos:o,advance(){let t=Hp;if(t){for(let e of s)t.tempSkipped.push(e);e&&(t.scheduleOn=t.scheduleOn?Promise.all([t.scheduleOn,e]):e)}return this.parsedPos=n,new If(Af.none,[],[],n-o)},stoppedAt:null,stopAt(){}};return r}}}isDone(e){e=Math.min(e,this.state.doc.length);let t=this.fragments;return this.treeLen>=e&&t.length&&0==t[0].from&&t[0].to>=e}static get(){return Hp}}function Gp(e,t,i){return Zf.applyChanges(e,[{fromA:t,toA:i,fromB:t,toB:i}])}class Wp{constructor(e){this.context=e,this.tree=e.tree}apply(e){if(!e.docChanged&&this.tree==this.context.tree)return this;let t=this.context.changes(e.changes,e.state),i=this.context.treeLen==e.startState.doc.length?void 0:Math.max(e.changes.mapPos(this.context.treeLen),t.viewport.to);return t.work(20,i)||t.takeTree(),new Wp(t)}static init(e){let t=Math.min(3e3,e.doc.length),i=Vp.create(e.facet(qp).parser,e,{from:0,to:t});return i.work(20,t)||i.takeTree(),new Wp(i)}}Dp.state=Bn.define({create:Wp.init,update(e,t){for(let e of t.effects)if(e.is(Dp.setState))return e.value;return t.startState.facet(qp)!=t.state.facet(qp)?Wp.init(t.state):e.apply(t)}});let Up=e=>{let t=setTimeout(()=>e(),500);return()=>clearTimeout(t)};"undefined"!=typeof requestIdleCallback&&(Up=e=>{let t=-1,i=setTimeout(()=>{t=requestIdleCallback(e,{timeout:400})},100);return()=>t<0?clearTimeout(i):cancelIdleCallback(t)});const jp="undefined"!=typeof navigator&&(null===($p=navigator.scheduling)||void 0===$p?void 0:$p.isInputPending)?()=>navigator.scheduling.isInputPending():null,Fp=ql.fromClass(class{constructor(e){this.view=e,this.working=null,this.workScheduled=0,this.chunkEnd=-1,this.chunkBudget=-1,this.work=this.work.bind(this),this.scheduleWork()}update(e){let t=this.view.state.field(Dp.state).context;(t.updateViewport(e.view.viewport)||this.view.viewport.to>t.treeLen)&&this.scheduleWork(),(e.docChanged||e.selectionSet)&&(this.view.hasFocus&&(this.chunkBudget+=50),this.scheduleWork()),this.checkAsyncSchedule(t)}scheduleWork(){if(this.working)return;let{state:e}=this.view,t=e.field(Dp.state);t.tree==t.context.tree&&t.context.isDone(e.doc.length)||(this.working=Up(this.work))}work(e){this.working=null;let t=Date.now();if(this.chunkEnd<t&&(this.chunkEnd<0||this.view.hasFocus)&&(this.chunkEnd=t+3e4,this.chunkBudget=3e3),this.chunkBudget<=0)return;let{state:i,viewport:{to:s}}=this.view,o=i.field(Dp.state);if(o.tree==o.context.tree&&o.context.isDone(s+1e5))return;let n=Date.now()+Math.min(this.chunkBudget,100,e&&!jp?Math.max(25,e.timeRemaining()-5):1e9),r=o.context.treeLen<s&&i.doc.length>s+1e3,a=o.context.work(()=>jp&&jp()||Date.now()>n,s+(r?0:1e5));this.chunkBudget-=Date.now()-t,(a||this.chunkBudget<=0)&&(o.context.takeTree(),this.view.dispatch({effects:Dp.setState.of(new Wp(o.context))})),this.chunkBudget>0&&(!a||r)&&this.scheduleWork(),this.checkAsyncSchedule(o.context)}checkAsyncSchedule(e){e.scheduleOn&&(this.workScheduled++,e.scheduleOn.then(()=>this.scheduleWork()).catch(e=>Wl(this.view.state,e)).then(()=>this.workScheduled--),e.scheduleOn=null)}destroy(){this.working&&this.working()}isWorking(){return!!(this.working||this.workScheduled>0)}},{eventHandlers:{focus(){this.scheduleWork()}}}),qp=Mn.define({combine:e=>e.length?e[0]:null,enables:e=>[Dp.state,Fp,iu.contentAttributes.compute([e],t=>{let i=t.facet(e);return i&&i.name?{"data-language":i.name}:{}})]});class Qp{constructor(e,t=[]){this.language=e,this.support=t,this.extension=[e,t]}}const Yp=Mn.define(),Xp=Mn.define({combine:e=>{if(!e.length)return"  ";let t=e[0];if(!t||/\S/.test(t)||Array.from(t).some(e=>e!=t[0]))throw new Error("Invalid indent unit: "+JSON.stringify(e[0]));return t}});function Kp(e){let t=e.facet(Xp);return 9==t.charCodeAt(0)?e.tabSize*t.length:t.length}function Zp(e,t){let i="",s=e.tabSize,o=e.facet(Xp)[0];if("\t"==o){for(;t>=s;)i+="\t",t-=s;o=" "}for(let e=0;e<t;e++)i+=o;return i}function Jp(e,t){e instanceof _r&&(e=new eg(e));for(let i of e.state.facet(Yp)){let s=i(e,t);if(void 0!==s)return s}let i=Np(e.state);return i.length>=t?ig(e,i,t):null}class eg{constructor(e,t={}){this.state=e,this.options=t,this.unit=Kp(e)}lineAt(e,t=1){let i=this.state.doc.lineAt(e),{simulateBreak:s,simulateDoubleBreak:o}=this.options;return null!=s&&s>=i.from&&s<=i.to?o&&s==e?{text:"",from:e}:(t<0?s<e:s<=e)?{text:i.text.slice(s-i.from),from:s}:{text:i.text.slice(0,s-i.from),from:i.from}:i}textAfterPos(e,t=1){if(this.options.simulateDoubleBreak&&e==this.options.simulateBreak)return"";let{text:i,from:s}=this.lineAt(e,t);return i.slice(e-s,Math.min(i.length,e+100-s))}column(e,t=1){let{text:i,from:s}=this.lineAt(e,t),o=this.countColumn(i,e-s),n=this.options.overrideIndentation?this.options.overrideIndentation(s):-1;return n>-1&&(o+=n-this.countColumn(i,i.search(/\S|$/))),o}countColumn(e,t=e.length){return zr(e,this.state.tabSize,t)}lineIndent(e,t=1){let{text:i,from:s}=this.lineAt(e,t),o=this.options.overrideIndentation;if(o){let e=o(s);if(e>-1)return e}return this.countColumn(i,i.search(/\S|$/))}get simulatedBreak(){return this.options.simulateBreak||null}}const tg=new Cf;function ig(e,t,i){let s=t.resolveStack(i),o=t.resolveInner(i,-1).resolve(i,0).enterUnfinishedNodesBefore(i);if(o!=s.node){let e=[];for(let t=o;t&&!(t.from<s.node.from||t.to>s.node.to||t.from==s.node.from&&t.type==s.node.type);t=t.parent)e.push(t);for(let t=e.length-1;t>=0;t--)s={node:e[t],next:s}}return sg(s,e,i)}function sg(e,t,i){for(let s=e;s;s=s.next){let e=ng(s.node);if(e)return e(ag.create(t,i,s))}return 0}function og(e){return e.pos==e.options.simulateBreak&&e.options.simulateDoubleBreak}function ng(e){let t=e.type.prop(tg);if(t)return t;let i,s=e.firstChild;if(s&&(i=s.type.prop(Cf.closedBy))){let t=e.lastChild,s=t&&i.indexOf(t.name)>-1;return e=>dg(e,!0,1,void 0,s&&!og(e)?t.from:void 0)}return null==e.parent?rg:null}function rg(){return 0}class ag extends eg{constructor(e,t,i){super(e.state,e.options),this.base=e,this.pos=t,this.context=i}get node(){return this.context.node}static create(e,t,i){return new ag(e,t,i)}get textAfter(){return this.textAfterPos(this.pos)}get baseIndent(){return this.baseIndentFor(this.node)}baseIndentFor(e){let t=this.state.doc.lineAt(e.from);for(;;){let i=e.resolve(t.from);for(;i.parent&&i.parent.from==i.from;)i=i.parent;if(lg(i,e))break;t=this.state.doc.lineAt(i.from)}return this.lineIndent(t.from)}continue(){return sg(this.context.next,this.base,this.pos)}}function lg(e,t){for(let i=t;i;i=i.parent)if(e==i)return!0;return!1}function hg(e){let t=e.node,i=t.childAfter(t.from),s=t.lastChild;if(!i)return null;let o=e.options.simulateBreak,n=e.state.doc.lineAt(i.from),r=null==o||o<=n.from?n.to:Math.min(n.to,o);for(let e=i.to;;){let o=t.childAfter(e);if(!o||o==s)return null;if(!o.type.isSkipped){if(o.from>=r)return null;let e=/^ */.exec(n.text.slice(i.to-n.from))[0].length;return{from:i.from,to:i.to+e}}e=o.to}}function cg({closing:e,align:t=!0,units:i=1}){return s=>dg(s,t,i,e)}function dg(e,t,i,s,o){let n=e.textAfter,r=n.match(/^\s*/)[0].length,a=s&&n.slice(r,r+s.length)==s||o==e.pos+r,l=t?hg(e):null;return l?a?e.column(l.from):e.column(l.to):e.baseIndent+(a?0:e.unit*i)}const ug=new Cf;function fg(e){let t=e.firstChild,i=e.lastChild;return t&&t.to<i.from?{from:t.to,to:i.type.isError?e.to:i.from}:null}class pg{constructor(e,t){let i;function s(e){let t=jr.newName();return(i||(i=Object.create(null)))["."+t]=e,t}this.specs=e;const o="string"==typeof t.all?t.all:t.all?s(t.all):void 0,n=t.scope;this.scope=n instanceof Dp?e=>e.prop(Ip)==n.data:n?e=>e==n:void 0,this.style=cp(e.map(e=>({tag:e.tag,class:e.class||s(Object.assign({},e,{tag:null}))})),{all:o}).style,this.module=i?new jr(i):null,this.themeType=t.themeType}static define(e,t){return new pg(e,t||{})}}const gg=Mn.define(),mg=Mn.define({combine:e=>e.length?[e[0]]:null});function vg(e){let t=e.facet(gg);return t.length?t:e.facet(mg)}function bg(e,t){let i,s=[wg];return e instanceof pg&&(e.module&&s.push(iu.styleModule.of(e.module)),i=e.themeType),i?s.push(gg.computeN([iu.darkTheme],t=>t.facet(iu.darkTheme)==("dark"==i)?[e]:[])):s.push(gg.of(e)),s}class _g{constructor(e){this.markCache=Object.create(null),this.tree=Np(e.state),this.decorations=this.buildDeco(e,vg(e.state)),this.decoratedTo=e.viewport.to}update(e){let t=Np(e.state),i=vg(e.state),s=i!=vg(e.startState),{viewport:o}=e.view,n=e.changes.mapPos(this.decoratedTo,1);t.length<o.to&&!s&&t.type==this.tree.type&&n>=o.to?(this.decorations=this.decorations.map(e.changes),this.decoratedTo=n):(t!=this.tree||e.viewportChanged||s)&&(this.tree=t,this.decorations=this.buildDeco(e.view,i),this.decoratedTo=o.to)}buildDeco(e,t){if(!t||!this.tree.length)return ka.none;let i=new Pr;for(let{from:s,to:o}of e.visibleRanges)up(this.tree,t,(e,t,s)=>{i.add(e,t,this.markCache[s]||(this.markCache[s]=ka.mark({class:s})))},s,o);return i.finish()}}const wg=Hn.high(ql.fromClass(_g,{decorations:e=>e.decorations})),yg=iu.baseTheme({"&.cm-focused .cm-matchingBracket":{backgroundColor:"#328c8252"},"&.cm-focused .cm-nonmatchingBracket":{backgroundColor:"#bb555544"}}),xg=1e4,kg="()[]{}",Cg=Mn.define({combine:e=>wr(e,{afterCursor:!0,brackets:kg,maxScanDistance:xg,renderMatch:Ag})}),Sg=ka.mark({class:"cm-matchingBracket"}),Og=ka.mark({class:"cm-nonmatchingBracket"});function Ag(e){let t=[],i=e.matched?Sg:Og;return t.push(i.range(e.start.from,e.start.to)),e.end&&t.push(i.range(e.end.from,e.end.to)),t}function Pg(e){let t=[],i=e.facet(Cg);for(let s of e.selection.ranges){if(!s.empty)continue;let o=Dg(e,s.head,-1,i)||s.head>0&&Dg(e,s.head-1,1,i)||i.afterCursor&&(Dg(e,s.head,1,i)||s.head<e.doc.length&&Dg(e,s.head+1,-1,i));o&&(t=t.concat(i.renderMatch(o,e)))}return ka.set(t,!0)}const Tg=ql.fromClass(class{constructor(e){this.paused=!1,this.decorations=Pg(e.state)}update(e){(e.docChanged||e.selectionSet||this.paused)&&(e.view.composing?(this.decorations=this.decorations.map(e.changes),this.paused=!0):(this.decorations=Pg(e.state),this.paused=!1))}},{decorations:e=>e.decorations}),Mg=[Tg,yg];function $g(e={}){return[Cg.of(e),Mg]}const Ig=new Cf;function Rg(e,t,i){let s=e.prop(t<0?Cf.openedBy:Cf.closedBy);if(s)return s;if(1==e.name.length){let s=i.indexOf(e.name);if(s>-1&&s%2==(t<0?1:0))return[i[s+t]]}return null}function Eg(e){let t=e.type.prop(Ig);return t?t(e.node):e}function Dg(e,t,i,s={}){let o=s.maxScanDistance||xg,n=s.brackets||kg,r=Np(e),a=r.resolveInner(t,i);for(let s=a;s;s=s.parent){let o=Rg(s.type,i,n);if(o&&s.from<s.to){let r=Eg(s);if(r&&(i>0?t>=r.from&&t<r.to:t>r.from&&t<=r.to))return Lg(e,t,i,s,r,o,n)}}return Bg(e,t,i,r,a.type,o,n)}function Lg(e,t,i,s,o,n,r){let a=s.parent,l={from:o.from,to:o.to},h=0,c=null==a?void 0:a.cursor();if(c&&(i<0?c.childBefore(s.from):c.childAfter(s.to)))do{if(i<0?c.to<=s.from:c.from>=s.to){if(0==h&&n.indexOf(c.type.name)>-1&&c.from<c.to){let e=Eg(c);return{start:l,end:e?{from:e.from,to:e.to}:void 0,matched:!0}}if(Rg(c.type,i,r))h++;else if(Rg(c.type,-i,r)){if(0==h){let e=Eg(c);return{start:l,end:e&&e.from<e.to?{from:e.from,to:e.to}:void 0,matched:!1}}h--}}}while(i<0?c.prevSibling():c.nextSibling());return{start:l,matched:!1}}function Bg(e,t,i,s,o,n,r){if(i<0?!t:t==e.doc.length)return null;let a=i<0?e.sliceDoc(t-1,t):e.sliceDoc(t,t+1),l=r.indexOf(a);if(l<0||l%2==0!=i>0)return null;let h={from:i<0?t-1:t,to:i>0?t+1:t},c=e.doc.iterRange(t,i>0?e.doc.length:0),d=0;for(let e=0;!c.next().done&&e<=n;){let n=c.value;i<0&&(e+=n.length);let a=t+e*i;for(let e=i>0?0:n.length-1,t=i>0?n.length:-1;e!=t;e+=i){let t=r.indexOf(n[e]);if(!(t<0||s.resolveInner(a+e,1).type!=o))if(t%2==0==i>0)d++;else{if(1==d)return{start:h,end:{from:a+e,to:a+e+1},matched:t>>1==l>>1};d--}}i>0&&(e+=n.length)}return c.done?{start:h,matched:!1}:null}const Ng=Object.create(null),zg=[Af.none],Hg=[],Vg=Object.create(null),Gg=Object.create(null);for(let[e,t]of[["variable","variableName"],["variable-2","variableName.special"],["string-2","string.special"],["def","variableName.definition"],["tag","tagName"],["attribute","attributeName"],["type","typeName"],["builtin","variableName.standard"],["qualifier","modifier"],["error","invalid"],["header","heading"],["property","propertyName"]])Gg[e]=Ug(Ng,t);function Wg(e,t){Hg.indexOf(e)>-1||(Hg.push(e),console.warn(t))}function Ug(e,t){let i=[];for(let s of t.split(" ")){let t=[];for(let i of s.split(".")){let s=e[i]||Mp[i];s?"function"==typeof s?t.length?t=t.map(s):Wg(i,`Modifier ${i} used at start of tag`):t.length?Wg(i,`Tag ${i} used as modifier`):t=Array.isArray(s)?s:[s]:Wg(i,`Unknown highlighting tag ${i}`)}for(let e of t)i.push(e)}if(!i.length)return 0;let s=t.replace(/ /g,"_"),o=s+" "+i.map(e=>e.id),n=Vg[o];if(n)return n.id;let r=Vg[o]=Af.define({id:zg.length,name:s,props:[ap({[s]:i})]});return zg.push(r),r.id}nl.RTL,nl.LTR;const jg=e=>{let{state:t}=e,i=t.doc.lineAt(t.selection.main.from),s=Xg(e.state,i.from);return s.line?qg(e):!!s.block&&Yg(e)};function Fg(e,t){return({state:i,dispatch:s})=>{if(i.readOnly)return!1;let o=e(t,i);return!!o&&(s(i.update(o)),!0)}}const qg=Fg(tm,0),Qg=Fg(em,0),Yg=Fg((e,t)=>em(e,t,Jg(t)),0);function Xg(e,t){let i=e.languageDataAt("commentTokens",t,1);return i.length?i[0]:{}}const Kg=50;function Zg(e,{open:t,close:i},s,o){let n,r,a=e.sliceDoc(s-Kg,s),l=e.sliceDoc(o,o+Kg),h=/\s*$/.exec(a)[0].length,c=/^\s*/.exec(l)[0].length,d=a.length-h;if(a.slice(d-t.length,d)==t&&l.slice(c,c+i.length)==i)return{open:{pos:s-h,margin:h&&1},close:{pos:o+c,margin:c&&1}};o-s<=100?n=r=e.sliceDoc(s,o):(n=e.sliceDoc(s,s+Kg),r=e.sliceDoc(o-Kg,o));let u=/^\s*/.exec(n)[0].length,f=/\s*$/.exec(r)[0].length,p=r.length-f-i.length;return n.slice(u,u+t.length)==t&&r.slice(p,p+i.length)==i?{open:{pos:s+u+t.length,margin:/\s/.test(n.charAt(u+t.length))?1:0},close:{pos:o-f-i.length,margin:/\s/.test(r.charAt(p-1))?1:0}}:null}function Jg(e){let t=[];for(let i of e.selection.ranges){let s=e.doc.lineAt(i.from),o=i.to<=s.to?s:e.doc.lineAt(i.to);o.from>s.from&&o.from==i.to&&(o=i.to==s.to+1?s:e.doc.lineAt(i.to-1));let n=t.length-1;n>=0&&t[n].to>s.from?t[n].to=o.to:t.push({from:s.from+/^\s*/.exec(s.text)[0].length,to:o.to})}return t}function em(e,t,i=t.selection.ranges){let s=i.map(e=>Xg(t,e.from).block);if(!s.every(e=>e))return null;let o=i.map((e,i)=>Zg(t,s[i],e.from,e.to));if(2!=e&&!o.every(e=>e))return{changes:t.changes(i.map((e,t)=>o[t]?[]:[{from:e.from,insert:s[t].open+" "},{from:e.to,insert:" "+s[t].close}]))};if(1!=e&&o.some(e=>e)){let e=[];for(let t,i=0;i<o.length;i++)if(t=o[i]){let o=s[i],{open:n,close:r}=t;e.push({from:n.pos-o.open.length,to:n.pos+n.margin},{from:r.pos-r.margin,to:r.pos+o.close.length})}return{changes:e}}return null}function tm(e,t,i=t.selection.ranges){let s=[],o=-1;e:for(let{from:e,to:n}of i){let i,r=s.length,a=1e9;for(let r=e;r<=n;){let l=t.doc.lineAt(r);if(null==i&&(i=Xg(t,l.from).line,!i))continue e;if(l.from>o&&(e==n||n>l.from)){o=l.from;let e=/^\s*/.exec(l.text)[0].length,t=e==l.length,n=l.text.slice(e,e+i.length)==i?e:-1;e<l.text.length&&e<a&&(a=e),s.push({line:l,comment:n,token:i,indent:e,empty:t,single:!1})}r=l.to+1}if(a<1e9)for(let e=r;e<s.length;e++)s[e].indent<s[e].line.text.length&&(s[e].indent=a);s.length==r+1&&(s[r].single=!0)}if(2!=e&&s.some(e=>e.comment<0&&(!e.empty||e.single))){let e=[];for(let{line:t,token:i,indent:o,empty:n,single:r}of s)!r&&n||e.push({from:t.from+o,insert:i+" "});let i=t.changes(e);return{changes:i,selection:t.selection.map(i,1)}}if(1!=e&&s.some(e=>e.comment>=0)){let e=[];for(let{line:t,comment:i,token:o}of s)if(i>=0){let s=t.from+i,n=s+o.length;" "==t.text[n-t.from]&&n++,e.push({from:s,to:n})}return{changes:e}}return null}const im=tr.define(),sm=tr.define(),om=Mn.define(),nm=Mn.define({combine:e=>wr(e,{minDepth:100,newGroupDelay:500,joinToEvent:(e,t)=>t},{minDepth:Math.max,newGroupDelay:Math.min,joinToEvent:(e,t)=>(i,s)=>e(i,s)||t(i,s)})}),rm=Bn.define({create:()=>Sm.empty,update(e,t){let i=t.state.facet(nm),s=t.annotation(im);if(s){let o=fm.fromTransaction(t,s.selection),n=s.side,r=0==n?e.undone:e.done;return r=o?pm(r,r.length,i.minDepth,o):wm(r,t.startState.selection),new Sm(0==n?s.rest:r,0==n?r:s.rest)}let o=t.annotation(sm);if("full"!=o&&"before"!=o||(e=e.isolate()),!1===t.annotation(nr.addToHistory))return t.changes.empty?e:e.addMapping(t.changes.desc);let n=fm.fromTransaction(t),r=t.annotation(nr.time),a=t.annotation(nr.userEvent);return n?e=e.addChanges(n,r,a,i,t):t.selection&&(e=e.addSelection(t.startState.selection,r,a,i.newGroupDelay)),"full"!=o&&"after"!=o||(e=e.isolate()),e},toJSON:e=>({done:e.done.map(e=>e.toJSON()),undone:e.undone.map(e=>e.toJSON())}),fromJSON:e=>new Sm(e.done.map(fm.fromJSON),e.undone.map(fm.fromJSON))});function am(e={}){return[rm,nm.of(e),iu.domEventHandlers({beforeinput(e,t){let i="historyUndo"==e.inputType?hm:"historyRedo"==e.inputType?cm:null;return!!i&&(e.preventDefault(),i(t))}})]}function lm(e,t){return function({state:i,dispatch:s}){if(!t&&i.readOnly)return!1;let o=i.field(rm,!1);if(!o)return!1;let n=o.pop(e,i,t);return!!n&&(s(n),!0)}}const hm=lm(0,!1),cm=lm(1,!1),dm=lm(0,!0),um=lm(1,!0);class fm{constructor(e,t,i,s,o){this.changes=e,this.effects=t,this.mapped=i,this.startSelection=s,this.selectionsAfter=o}setSelAfter(e){return new fm(this.changes,this.effects,this.mapped,this.startSelection,e)}toJSON(){var e,t,i;return{changes:null===(e=this.changes)||void 0===e?void 0:e.toJSON(),mapped:null===(t=this.mapped)||void 0===t?void 0:t.toJSON(),startSelection:null===(i=this.startSelection)||void 0===i?void 0:i.toJSON(),selectionsAfter:this.selectionsAfter.map(e=>e.toJSON())}}static fromJSON(e){return new fm(e.changes&&_n.fromJSON(e.changes),[],e.mapped&&bn.fromJSON(e.mapped),e.startSelection&&An.fromJSON(e.startSelection),e.selectionsAfter.map(An.fromJSON))}static fromTransaction(e,t){let i=bm;for(let t of e.startState.facet(om)){let s=t(e);s.length&&(i=i.concat(s))}return!i.length&&e.changes.empty?null:new fm(e.changes.invert(e.startState.doc),i,void 0,t||e.startState.selection,bm)}static selection(e){return new fm(void 0,bm,void 0,void 0,e)}}function pm(e,t,i,s){let o=t+1>i+20?t-i-1:0,n=e.slice(o,t);return n.push(s),n}function gm(e,t){let i=[],s=!1;return e.iterChangedRanges((e,t)=>i.push(e,t)),t.iterChangedRanges((e,t,o,n)=>{for(let e=0;e<i.length;){let t=i[e++],r=i[e++];n>=t&&o<=r&&(s=!0)}}),s}function mm(e,t){return e.ranges.length==t.ranges.length&&0===e.ranges.filter((e,i)=>e.empty!=t.ranges[i].empty).length}function vm(e,t){return e.length?t.length?e.concat(t):e:t}const bm=[],_m=200;function wm(e,t){if(e.length){let i=e[e.length-1],s=i.selectionsAfter.slice(Math.max(0,i.selectionsAfter.length-_m));return s.length&&s[s.length-1].eq(t)?e:(s.push(t),pm(e,e.length-1,1e9,i.setSelAfter(s)))}return[fm.selection([t])]}function ym(e){let t=e[e.length-1],i=e.slice();return i[e.length-1]=t.setSelAfter(t.selectionsAfter.slice(0,t.selectionsAfter.length-1)),i}function xm(e,t){if(!e.length)return e;let i=e.length,s=bm;for(;i;){let o=km(e[i-1],t,s);if(o.changes&&!o.changes.empty||o.effects.length){let t=e.slice(0,i);return t[i-1]=o,t}t=o.mapped,i--,s=o.selectionsAfter}return s.length?[fm.selection(s)]:bm}function km(e,t,i){let s=vm(e.selectionsAfter.length?e.selectionsAfter.map(e=>e.map(t)):bm,i);if(!e.changes)return fm.selection(s);let o=e.changes.map(t),n=t.mapDesc(e.changes,!0),r=e.mapped?e.mapped.composeDesc(n):n;return new fm(o,or.mapEffects(e.effects,t),r,e.startSelection.map(n),s)}const Cm=/^(input\.type|delete)($|\.)/;class Sm{constructor(e,t,i=0,s=void 0){this.done=e,this.undone=t,this.prevTime=i,this.prevUserEvent=s}isolate(){return this.prevTime?new Sm(this.done,this.undone):this}addChanges(e,t,i,s,o){let n=this.done,r=n[n.length-1];return n=r&&r.changes&&!r.changes.empty&&e.changes&&(!i||Cm.test(i))&&(!r.selectionsAfter.length&&t-this.prevTime<s.newGroupDelay&&s.joinToEvent(o,gm(r.changes,e.changes))||"input.type.compose"==i)?pm(n,n.length-1,s.minDepth,new fm(e.changes.compose(r.changes),vm(or.mapEffects(e.effects,r.changes),r.effects),r.mapped,r.startSelection,bm)):pm(n,n.length,s.minDepth,e),new Sm(n,bm,t,i)}addSelection(e,t,i,s){let o=this.done.length?this.done[this.done.length-1].selectionsAfter:bm;return o.length>0&&t-this.prevTime<s&&i==this.prevUserEvent&&i&&/^select($|\.)/.test(i)&&mm(o[o.length-1],e)?this:new Sm(wm(this.done,e),this.undone,t,i)}addMapping(e){return new Sm(xm(this.done,e),xm(this.undone,e),this.prevTime,this.prevUserEvent)}pop(e,t,i){let s=0==e?this.done:this.undone;if(0==s.length)return null;let o=s[s.length-1],n=o.selectionsAfter[0]||(o.startSelection?o.startSelection.map(o.changes.invertedDesc,1):t.selection);if(i&&o.selectionsAfter.length)return t.update({selection:o.selectionsAfter[o.selectionsAfter.length-1],annotations:im.of({side:e,rest:ym(s),selection:n}),userEvent:0==e?"select.undo":"select.redo",scrollIntoView:!0});if(o.changes){let i=1==s.length?bm:s.slice(0,s.length-1);return o.mapped&&(i=xm(i,o.mapped)),t.update({changes:o.changes,selection:o.startSelection,effects:o.effects,annotations:im.of({side:e,rest:i,selection:n}),filter:!1,userEvent:0==e?"undo":"redo",scrollIntoView:!0})}return null}}Sm.empty=new Sm(bm,bm);const Om=[{key:"Mod-z",run:hm,preventDefault:!0},{key:"Mod-y",mac:"Mod-Shift-z",run:cm,preventDefault:!0},{linux:"Ctrl-Shift-z",run:cm,preventDefault:!0},{key:"Mod-u",run:dm,preventDefault:!0},{key:"Alt-u",mac:"Mod-Shift-u",run:um,preventDefault:!0}];function Am(e,t){return An.create(e.ranges.map(t),e.mainIndex)}function Pm(e,t){return e.update({selection:t,scrollIntoView:!0,userEvent:"select"})}function Tm({state:e,dispatch:t},i){let s=Am(e.selection,i);return!s.eq(e.selection,!0)&&(t(Pm(e,s)),!0)}function Mm(e,t){return An.cursor(t?e.to:e.from)}function $m(e,t){return Tm(e,i=>i.empty?e.moveByChar(i,t):Mm(i,t))}function Im(e){return e.textDirectionAt(e.state.selection.main.head)==nl.LTR}const Rm=e=>$m(e,!Im(e)),Em=e=>$m(e,Im(e));function Dm(e,t){return Tm(e,i=>i.empty?e.moveByGroup(i,t):Mm(i,t))}const Lm=e=>Dm(e,!Im(e)),Bm=e=>Dm(e,Im(e));function Nm(e,t,i){if(t.type.prop(i))return!0;let s=t.to-t.from;return s&&(s>2||/[^\s,.;:]/.test(e.sliceDoc(t.from,t.to)))||t.firstChild}function zm(e,t,i){let s,o,n=Np(e).resolveInner(t.head),r=i?Cf.closedBy:Cf.openedBy;for(let s=t.head;;){let t=i?n.childAfter(s):n.childBefore(s);if(!t)break;Nm(e,t,r)?n=t:s=i?t.to:t.from}return o=n.type.prop(r)&&(s=i?Dg(e,n.from,1):Dg(e,n.to,-1))&&s.matched?i?s.end.to:s.end.from:i?n.to:n.from,An.cursor(o,i?-1:1)}const Hm=e=>Tm(e,t=>zm(e.state,t,!Im(e))),Vm=e=>Tm(e,t=>zm(e.state,t,Im(e)));function Gm(e,t){return Tm(e,i=>{if(!i.empty)return Mm(i,t);let s=e.moveVertically(i,t);return s.head!=i.head?s:e.moveToLineBoundary(i,t)})}const Wm=e=>Gm(e,!1),Um=e=>Gm(e,!0);function jm(e){let t,i=e.scrollDOM.clientHeight<e.scrollDOM.scrollHeight-2,s=0,o=0;if(i){for(let t of e.state.facet(iu.scrollMargins)){let i=t(e);(null==i?void 0:i.top)&&(s=Math.max(null==i?void 0:i.top,s)),(null==i?void 0:i.bottom)&&(o=Math.max(null==i?void 0:i.bottom,o))}t=e.scrollDOM.clientHeight-s-o}else t=(e.dom.ownerDocument.defaultView||window).innerHeight;return{marginTop:s,marginBottom:o,selfScroll:i,height:Math.max(e.defaultLineHeight,t-5)}}function Fm(e,t){let i,s=jm(e),{state:o}=e,n=Am(o.selection,i=>i.empty?e.moveVertically(i,t,s.height):Mm(i,t));if(n.eq(o.selection))return!1;if(s.selfScroll){let t=e.coordsAtPos(o.selection.main.head),r=e.scrollDOM.getBoundingClientRect(),a=r.top+s.marginTop,l=r.bottom-s.marginBottom;t&&t.top>a&&t.bottom<l&&(i=iu.scrollIntoView(n.main.head,{y:"start",yMargin:t.top-a}))}return e.dispatch(Pm(o,n),{effects:i}),!0}const qm=e=>Fm(e,!1),Qm=e=>Fm(e,!0);function Ym(e,t,i){let s=e.lineBlockAt(t.head),o=e.moveToLineBoundary(t,i);if(o.head==t.head&&o.head!=(i?s.to:s.from)&&(o=e.moveToLineBoundary(t,i,!1)),!i&&o.head==s.from&&s.length){let i=/^\s*/.exec(e.state.sliceDoc(s.from,Math.min(s.from+100,s.to)))[0].length;i&&t.head!=s.from+i&&(o=An.cursor(s.from+i))}return o}const Xm=e=>Tm(e,t=>Ym(e,t,!0)),Km=e=>Tm(e,t=>Ym(e,t,!1)),Zm=e=>Tm(e,t=>Ym(e,t,!Im(e))),Jm=e=>Tm(e,t=>Ym(e,t,Im(e))),ev=e=>Tm(e,t=>An.cursor(e.lineBlockAt(t.head).from,1)),tv=e=>Tm(e,t=>An.cursor(e.lineBlockAt(t.head).to,-1));function iv(e,t,i){let s=!1,o=Am(e.selection,t=>{let i=Dg(e,t.head,-1)||Dg(e,t.head,1)||t.head>0&&Dg(e,t.head-1,1)||t.head<e.doc.length&&Dg(e,t.head+1,-1);if(!i||!i.end)return t;s=!0;let o=i.start.from==t.head?i.end.to:i.end.from;return An.cursor(o)});return!!s&&(t(Pm(e,o)),!0)}const sv=({state:e,dispatch:t})=>iv(e,t);function ov(e,t,i){let s=Am(e.state.selection,e=>{e.undirectional&&e.head>=e.anchor!=t&&(e=An.range(e.head,e.anchor));let s=i(e);return An.range(e.anchor,s.head,s.goalColumn,s.bidiLevel||void 0,s.assoc)});return!s.eq(e.state.selection)&&(e.dispatch(Pm(e.state,s)),!0)}function nv(e,t){return ov(e,t,i=>e.moveByChar(i,t))}const rv=e=>nv(e,!Im(e)),av=e=>nv(e,Im(e));function lv(e,t){return ov(e,t,i=>e.moveByGroup(i,t))}const hv=e=>lv(e,!Im(e)),cv=e=>lv(e,Im(e)),dv=e=>{let t=!Im(e);return ov(e,t,i=>zm(e.state,i,t))},uv=e=>{let t=Im(e);return ov(e,t,i=>zm(e.state,i,t))};function fv(e,t){return ov(e,t,i=>e.moveVertically(i,t))}const pv=e=>fv(e,!1),gv=e=>fv(e,!0);function mv(e,t){return ov(e,t,i=>e.moveVertically(i,t,jm(e).height))}const vv=e=>mv(e,!1),bv=e=>mv(e,!0),_v=e=>ov(e,!0,t=>Ym(e,t,!0)),wv=e=>ov(e,!1,t=>Ym(e,t,!1)),yv=e=>{let t=!Im(e);return ov(e,t,i=>Ym(e,i,t))},xv=e=>{let t=Im(e);return ov(e,t,i=>Ym(e,i,t))},kv=e=>ov(e,!1,t=>An.cursor(e.lineBlockAt(t.head).from)),Cv=e=>ov(e,!0,t=>An.cursor(e.lineBlockAt(t.head).to)),Sv=({state:e,dispatch:t})=>(t(Pm(e,{anchor:0})),!0),Ov=({state:e,dispatch:t})=>(t(Pm(e,{anchor:e.doc.length})),!0),Av=({state:e,dispatch:t})=>(t(Pm(e,{anchor:e.selection.main.anchor,head:0})),!0),Pv=({state:e,dispatch:t})=>(t(Pm(e,{anchor:e.selection.main.anchor,head:e.doc.length})),!0),Tv=({state:e,dispatch:t})=>(t(e.update({selection:{anchor:0,head:e.doc.length},userEvent:"select"})),!0),Mv=({state:e,dispatch:t})=>{let i=Yv(e).map(({from:t,to:i})=>An.range(t,Math.min(i+1,e.doc.length)));return t(e.update({selection:An.create(i),userEvent:"select"})),!0},$v=({state:e,dispatch:t})=>{let i=Am(e.selection,t=>{let i=Np(e),s=i.resolveStack(t.from,1);if(t.empty){let e=i.resolveStack(t.from,-1);e.node.from>=s.node.from&&e.node.to<=s.node.to&&(s=e)}for(let e=s;e;e=e.next){let{node:i}=e;if((i.from<t.from&&i.to>=t.to||i.to>t.to&&i.from<=t.from)&&e.next)return An.range(i.to,i.from)}return t});return!i.eq(e.selection)&&(t(Pm(e,i)),!0)};function Iv(e,t){let{state:i}=e,s=i.selection,o=i.selection.ranges.slice();for(let s of i.selection.ranges){let n=i.doc.lineAt(s.head);if(t?n.to<e.state.doc.length:n.from>0)for(let i=s;;){let s=e.moveVertically(i,t);if(s.head<n.from||s.head>n.to){o.some(e=>e.head==s.head)||o.push(s);break}if(s.head==i.head)break;i=s}}return o.length!=s.ranges.length&&(e.dispatch(Pm(i,An.create(o,o.length-1))),!0)}const Rv=e=>Iv(e,!1),Ev=e=>Iv(e,!0),Dv=({state:e,dispatch:t})=>{let i=e.selection,s=null;return i.ranges.length>1?s=An.create([i.main]):i.main.empty||(s=An.create([An.cursor(i.main.head)])),!!s&&(t(Pm(e,s)),!0)};function Lv(e,t){if(e.state.readOnly)return!1;let i="delete.selection",{state:s}=e,o=s.changeByRange(s=>{let{from:o,to:n}=s;if(o==n){let r=t(s);r<o?(i="delete.backward",r=Bv(e,r,!1)):r>o&&(i="delete.forward",r=Bv(e,r,!0)),o=Math.min(o,r),n=Math.max(n,r)}else o=Bv(e,o,!1),n=Bv(e,n,!0);return o==n?{range:s}:{changes:{from:o,to:n},range:An.cursor(o,o<s.head?-1:1)}});return!o.changes.empty&&(e.dispatch(s.update(o,{scrollIntoView:!0,userEvent:i,effects:"delete.selection"==i?iu.announce.of(s.phrase("Selection deleted")):void 0})),!0)}function Bv(e,t,i){if(e instanceof iu)for(let s of e.state.facet(iu.atomicRanges).map(t=>t(e)))s.between(t,t,(e,s)=>{e<t&&s>t&&(t=i?s:e)});return t}const Nv=(e,t,i)=>Lv(e,s=>{let o,n,r=s.from,{state:a}=e,l=a.doc.lineAt(r);if(i&&!t&&r>l.from&&r<l.from+200&&!/[^ \t]/.test(o=l.text.slice(0,r-l.from))){if("\t"==o[o.length-1])return r-1;let e=zr(o,a.tabSize)%Kp(a)||Kp(a);for(let t=0;t<e&&" "==o[o.length-1-t];t++)r--;n=r}else n=cn(l.text,r-l.from,t,t)+l.from,n==r&&l.number!=(t?a.doc.lines:1)?n+=t?1:-1:!t&&/[\ufe00-\ufe0f]/.test(l.text.slice(n-l.from,r-l.from))&&(n=cn(l.text,n-l.from,!1,!1)+l.from);return n}),zv=e=>Nv(e,!1,!0),Hv=e=>Nv(e,!0,!1),Vv=(e,t)=>Lv(e,i=>{let s=i.head,{state:o}=e,n=o.doc.lineAt(s),r=o.charCategorizer(s);for(let e=null;;){if(s==(t?n.to:n.from)){s==i.head&&n.number!=(t?o.doc.lines:1)&&(s+=t?1:-1);break}let a=cn(n.text,s-n.from,t)+n.from,l=n.text.slice(Math.min(s,a)-n.from,Math.max(s,a)-n.from),h=r(l);if(null!=e&&h!=e)break;" "==l&&s==i.head||(e=h),s=a}return s}),Gv=e=>Vv(e,!1),Wv=e=>Vv(e,!0),Uv=e=>Lv(e,t=>{let i=e.lineBlockAt(t.head).to;return t.head<i?i:Math.min(e.state.doc.length,t.head+1)}),jv=e=>Lv(e,t=>{let i=e.moveToLineBoundary(t,!1).head;return t.head>i?i:Math.max(0,t.head-1)}),Fv=e=>Lv(e,t=>{let i=e.moveToLineBoundary(t,!0).head;return t.head<i?i:Math.min(e.state.doc.length,t.head+1)}),qv=({state:e,dispatch:t})=>{if(e.readOnly)return!1;let i=e.changeByRange(e=>({changes:{from:e.from,to:e.to,insert:Zo.of(["",""])},range:An.cursor(e.from)}));return t(e.update(i,{scrollIntoView:!0,userEvent:"input"})),!0},Qv=({state:e,dispatch:t})=>{if(e.readOnly)return!1;let i=e.changeByRange(t=>{if(!t.empty||0==t.from||t.from==e.doc.length)return{range:t};let i=t.from,s=e.doc.lineAt(i),o=i==s.from?i-1:cn(s.text,i-s.from,!1)+s.from,n=i==s.to?i+1:cn(s.text,i-s.from,!0)+s.from;return{changes:{from:o,to:n,insert:e.doc.slice(i,n).append(e.doc.slice(o,i))},range:An.cursor(n)}});return!i.changes.empty&&(t(e.update(i,{scrollIntoView:!0,userEvent:"move.character"})),!0)};function Yv(e){let t=[],i=-1;for(let s of e.selection.ranges){let o=e.doc.lineAt(s.from),n=e.doc.lineAt(s.to);if(s.empty||s.to!=n.from||(n=e.doc.lineAt(s.to-1)),i>=o.number){let e=t[t.length-1];e.to=n.to,e.ranges.push(s)}else t.push({from:o.from,to:n.to,ranges:[s]});i=n.number+1}return t}function Xv(e,t,i){if(e.readOnly)return!1;let s=[],o=[];for(let t of Yv(e)){if(i?t.to==e.doc.length:0==t.from)continue;let n=e.doc.lineAt(i?t.to+1:t.from-1),r=n.length+1;if(i){s.push({from:t.to,to:n.to},{from:t.from,insert:n.text+e.lineBreak});for(let i of t.ranges)o.push(An.range(Math.min(e.doc.length,i.anchor+r),Math.min(e.doc.length,i.head+r)))}else{s.push({from:n.from,to:t.from},{from:t.to,insert:e.lineBreak+n.text});for(let e of t.ranges)o.push(An.range(e.anchor-r,e.head-r))}}return!!s.length&&(t(e.update({changes:s,scrollIntoView:!0,selection:An.create(o,e.selection.mainIndex),userEvent:"move.line"})),!0)}const Kv=({state:e,dispatch:t})=>Xv(e,t,!1),Zv=({state:e,dispatch:t})=>Xv(e,t,!0);function Jv(e,t,i){if(e.readOnly)return!1;let s=[];for(let t of Yv(e))i?s.push({from:t.from,insert:e.doc.slice(t.from,t.to)+e.lineBreak}):s.push({from:t.to,insert:e.lineBreak+e.doc.slice(t.from,t.to)});let o=e.changes(s);return t(e.update({changes:o,selection:e.selection.map(o,i?1:-1),scrollIntoView:!0,userEvent:"input.copyline"})),!0}const eb=({state:e,dispatch:t})=>Jv(e,t,!1),tb=({state:e,dispatch:t})=>Jv(e,t,!0),ib=e=>{if(e.state.readOnly)return!1;let{state:t}=e,i=t.changes(Yv(t).map(({from:e,to:i})=>(e>0?e--:i<t.doc.length&&i++,{from:e,to:i}))),s=Am(t.selection,t=>{let i;if(e.lineWrapping){let s=e.lineBlockAt(t.head),o=e.coordsAtPos(t.head,t.assoc||1);o&&(i=s.bottom+e.documentTop-o.bottom+e.defaultLineHeight/2)}return e.moveVertically(t,!0,i)}).map(i);return e.dispatch({changes:i,selection:s,scrollIntoView:!0,userEvent:"delete.line"}),!0};function sb(e,t){if(/\(\)|\[\]|\{\}/.test(e.sliceDoc(t-1,t+1)))return{from:t,to:t};let i,s=Np(e).resolveInner(t),o=s.childBefore(t),n=s.childAfter(t);return o&&n&&o.to<=t&&n.from>=t&&(i=o.type.prop(Cf.closedBy))&&i.indexOf(n.name)>-1&&e.doc.lineAt(o.to).from==e.doc.lineAt(n.from).from&&!/\S/.test(e.sliceDoc(o.to,n.from))?{from:o.to,to:n.from}:null}const ob=rb(!1),nb=rb(!0);function rb(e){return({state:t,dispatch:i})=>{if(t.readOnly)return!1;let s=t.changeByRange(i=>{let{from:s,to:o}=i,n=t.doc.lineAt(s),r=!e&&s==o&&sb(t,s);e&&(s=o=(o<=n.to?n:t.doc.lineAt(o)).to);let a=new eg(t,{simulateBreak:s,simulateDoubleBreak:!!r}),l=Jp(a,s);for(null==l&&(l=zr(/^\s*/.exec(t.doc.lineAt(s).text)[0],t.tabSize));o<n.to&&/\s/.test(n.text[o-n.from]);)o++;r?({from:s,to:o}=r):s>n.from&&s<n.from+100&&!/\S/.test(n.text.slice(0,s))&&(s=n.from);let h=["",Zp(t,l)];return r&&h.push(Zp(t,a.lineIndent(n.from,-1))),{changes:{from:s,to:o,insert:Zo.of(h)},range:An.cursor(s+1+h[1].length)}});return i(t.update(s,{scrollIntoView:!0,userEvent:"input"})),!0}}function ab(e,t){let i=-1;return e.changeByRange(s=>{let o=[];for(let n=s.from;n<=s.to;){let r=e.doc.lineAt(n);r.number>i&&(s.empty||s.to>r.from)&&(t(r,o,s),i=r.number),n=r.to+1}let n=e.changes(o);return{changes:o,range:An.range(n.mapPos(s.anchor,1),n.mapPos(s.head,1))}})}const lb=({state:e,dispatch:t})=>{if(e.readOnly)return!1;let i=Object.create(null),s=new eg(e,{overrideIndentation:e=>{let t=i[e];return null==t?-1:t}}),o=ab(e,(t,o,n)=>{let r=Jp(s,t.from);if(null==r)return;/\S/.test(t.text)||(r=0);let a=/^\s*/.exec(t.text)[0],l=Zp(e,r);(a!=l||n.from<t.from+a.length)&&(i[t.from]=r,o.push({from:t.from,to:t.from+a.length,insert:l}))});return o.changes.empty||t(e.update(o,{userEvent:"indent"})),!0},hb=({state:e,dispatch:t})=>!e.readOnly&&(t(e.update(ab(e,(t,i)=>{i.push({from:t.from,insert:e.facet(Xp)})}),{userEvent:"input.indent"})),!0),cb=({state:e,dispatch:t})=>!e.readOnly&&(t(e.update(ab(e,(t,i)=>{let s=/^\s*/.exec(t.text)[0];if(!s)return;let o=zr(s,e.tabSize),n=0,r=Zp(e,Math.max(0,o-Kp(e)));for(;n<s.length&&n<r.length&&s.charCodeAt(n)==r.charCodeAt(n);)n++;i.push({from:t.from+n,to:t.from+s.length,insert:r.slice(n)})}),{userEvent:"delete.dedent"})),!0),db=e=>(e.setTabFocusMode(),!0),ub=[{key:"Ctrl-b",run:Rm,shift:rv,preventDefault:!0},{key:"Ctrl-f",run:Em,shift:av},{key:"Ctrl-p",run:Wm,shift:pv},{key:"Ctrl-n",run:Um,shift:gv},{key:"Ctrl-a",run:ev,shift:kv},{key:"Ctrl-e",run:tv,shift:Cv},{key:"Ctrl-d",run:Hv},{key:"Ctrl-h",run:zv},{key:"Ctrl-k",run:Uv},{key:"Ctrl-Alt-h",run:Gv},{key:"Ctrl-o",run:qv},{key:"Ctrl-t",run:Qv},{key:"Ctrl-v",run:Qm}],fb=[{key:"ArrowLeft",run:Rm,shift:rv,preventDefault:!0},{key:"Mod-ArrowLeft",mac:"Alt-ArrowLeft",run:Lm,shift:hv,preventDefault:!0},{mac:"Cmd-ArrowLeft",run:Zm,shift:yv,preventDefault:!0},{key:"ArrowRight",run:Em,shift:av,preventDefault:!0},{key:"Mod-ArrowRight",mac:"Alt-ArrowRight",run:Bm,shift:cv,preventDefault:!0},{mac:"Cmd-ArrowRight",run:Jm,shift:xv,preventDefault:!0},{key:"ArrowUp",run:Wm,shift:pv,preventDefault:!0},{mac:"Cmd-ArrowUp",run:Sv,shift:Av},{mac:"Ctrl-ArrowUp",run:qm,shift:vv},{key:"ArrowDown",run:Um,shift:gv,preventDefault:!0},{mac:"Cmd-ArrowDown",run:Ov,shift:Pv},{mac:"Ctrl-ArrowDown",run:Qm,shift:bv},{key:"PageUp",run:qm,shift:vv},{key:"PageDown",run:Qm,shift:bv},{key:"Home",run:Km,shift:wv,preventDefault:!0},{key:"Mod-Home",run:Sv,shift:Av},{key:"End",run:Xm,shift:_v,preventDefault:!0},{key:"Mod-End",run:Ov,shift:Pv},{key:"Enter",run:ob,shift:ob},{key:"Mod-a",run:Tv},{key:"Backspace",run:zv,shift:zv,preventDefault:!0},{key:"Delete",run:Hv,preventDefault:!0},{key:"Mod-Backspace",mac:"Alt-Backspace",run:Gv,preventDefault:!0},{key:"Mod-Delete",mac:"Alt-Delete",run:Wv,preventDefault:!0},{mac:"Mod-Backspace",run:jv,preventDefault:!0},{mac:"Mod-Delete",run:Fv,preventDefault:!0}].concat(ub.map(e=>({mac:e.key,run:e.run,shift:e.shift}))),pb=[{key:"Alt-ArrowLeft",mac:"Ctrl-ArrowLeft",run:Hm,shift:dv},{key:"Alt-ArrowRight",mac:"Ctrl-ArrowRight",run:Vm,shift:uv},{key:"Alt-ArrowUp",run:Kv},{key:"Shift-Alt-ArrowUp",run:eb},{key:"Alt-ArrowDown",run:Zv},{key:"Shift-Alt-ArrowDown",run:tb},{key:"Mod-Alt-ArrowUp",run:Rv},{key:"Mod-Alt-ArrowDown",run:Ev},{key:"Escape",run:Dv},{key:"Mod-Enter",run:nb},{key:"Alt-l",mac:"Ctrl-l",run:Mv},{key:"Mod-i",run:$v,preventDefault:!0},{key:"Mod-[",run:cb},{key:"Mod-]",run:hb},{key:"Mod-Alt-\\",run:lb},{key:"Shift-Mod-k",run:ib},{key:"Shift-Mod-\\",run:sv},{key:"Mod-/",run:jg},{key:"Alt-A",run:Qg},{key:"Ctrl-m",mac:"Shift-Alt-m",run:db}].concat(fb),gb={key:"Tab",run:hb,shift:cb};class mb{constructor(e,t,i,s,o,n,r,a,l,h=0,c){this.p=e,this.stack=t,this.state=i,this.reducePos=s,this.pos=o,this.score=n,this.buffer=r,this.bufferBase=a,this.curContext=l,this.lookAhead=h,this.parent=c}toString(){return`[${this.stack.filter((e,t)=>t%3==0).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`}static start(e,t,i=0){let s=e.parser.context;return new mb(e,[],t,i,i,0,[],0,s?new vb(s,s.start):null,0,null)}get context(){return this.curContext?this.curContext.context:null}pushState(e,t){this.stack.push(this.state,t,this.bufferBase+this.buffer.length),this.state=e}reduce(e){var t;let i=e>>19,s=65535&e,{parser:o}=this.p,n=this.reducePos<this.pos-25&&this.setLookAhead(this.pos),r=o.dynamicPrecedence(s);if(r&&(this.score+=r),0==i)return s<o.minRepeatTerm&&this.reducePos<this.pos&&(this.reducePos=this.pos),this.pushState(o.getGoto(this.state,s,!0),this.reducePos),s<o.minRepeatTerm&&this.storeNode(s,this.reducePos,this.reducePos,n?8:4,!0),void this.reduceContext(s,this.reducePos);let a=this.stack.length-3*(i-1)-(262144&e?6:0),l=a?this.stack[a-2]:this.p.ranges[0].from;s<o.minRepeatTerm&&l==this.reducePos&&this.reducePos<this.pos&&(this.reducePos=this.pos);let h=this.reducePos-l;h>=2e3&&!(null===(t=this.p.parser.nodeSet.types[s])||void 0===t?void 0:t.isAnonymous)&&(l==this.p.lastBigReductionStart?(this.p.bigReductionCount++,this.p.lastBigReductionSize=h):this.p.lastBigReductionSize<h&&(this.p.bigReductionCount=1,this.p.lastBigReductionStart=l,this.p.lastBigReductionSize=h));let c=a?this.stack[a-1]:0,d=this.bufferBase+this.buffer.length-c;if(s<o.minRepeatTerm||131072&e){let e=o.stateFlag(this.state,1)?this.pos:this.reducePos;this.storeNode(s,l,e,d+4,!0)}if(262144&e)this.state=this.stack[a];else{let e=this.stack[a-3];this.state=o.getGoto(e,s,!0)}for(;this.stack.length>a;)this.stack.pop();this.reduceContext(s,l)}storeNode(e,t,i,s=4,o=!1){if(0==e&&(!this.stack.length||this.stack[this.stack.length-1]<this.buffer.length+this.bufferBase)){let e=this.buffer.length;if(e>0&&0==this.buffer[e-4]&&this.buffer[e-1]>-1){if(t==i)return;if(this.buffer[e-2]>=t)return void(this.buffer[e-2]=i)}}if(o&&this.pos!=i){let o=this.buffer.length;if(o>0&&(0!=this.buffer[o-4]||this.buffer[o-1]<0)){let e=!1;for(let t=o;t>0&&this.buffer[t-2]>i;t-=4)if(this.buffer[t-1]>=0){e=!0;break}if(e)for(;o>0&&this.buffer[o-2]>i;)this.buffer[o]=this.buffer[o-4],this.buffer[o+1]=this.buffer[o-3],this.buffer[o+2]=this.buffer[o-2],this.buffer[o+3]=this.buffer[o-1],o-=4,s>4&&(s-=4)}this.buffer[o]=e,this.buffer[o+1]=t,this.buffer[o+2]=i,this.buffer[o+3]=s}else this.buffer.push(e,t,i,s)}shift(e,t,i,s){if(131072&e)this.pushState(65535&e,this.pos);else if(262144&e)this.pos=s,this.shiftContext(t,i),t<=this.p.parser.maxNode&&this.buffer.push(t,i,s,4);else{let o=e,{parser:n}=this.p;this.pos=s;let r=n.stateFlag(o,1);!r&&(s>i||t<=n.maxNode)&&(this.reducePos=s),this.pushState(o,r?i:Math.min(i,this.reducePos)),this.shiftContext(t,i),t<=n.maxNode&&this.buffer.push(t,i,s,4)}}apply(e,t,i,s){65536&e?this.reduce(e):this.shift(e,t,i,s)}useNode(e,t){let i=this.p.reused.length-1;(i<0||this.p.reused[i]!=e)&&(this.p.reused.push(e),i++);let s=this.pos;this.reducePos=this.pos=s+e.length,this.pushState(t,s),this.buffer.push(i,s,this.reducePos,-1),this.curContext&&this.updateContext(this.curContext.tracker.reuse(this.curContext.context,e,this,this.p.stream.reset(this.pos-e.length)))}split(){let e=this,t=e.buffer.length;for(t&&0==e.buffer[t-4]&&(t-=4);t>0&&e.buffer[t-2]>e.reducePos;)t-=4;let i=e.buffer.slice(t),s=e.bufferBase+t;for(;e&&s==e.bufferBase;)e=e.parent;return new mb(this.p,this.stack.slice(),this.state,this.reducePos,this.pos,this.score,i,s,this.curContext,this.lookAhead,e)}recoverByDelete(e,t){let i=e<=this.p.parser.maxNode;i&&this.storeNode(e,this.pos,t,4),this.storeNode(0,this.pos,t,i?8:4),this.pos=this.reducePos=t,this.score-=190}canShift(e){for(let t=new bb(this);;){let i=this.p.parser.stateSlot(t.state,4)||this.p.parser.hasAction(t.state,e);if(0==i)return!1;if(!(65536&i))return!0;t.reduce(i)}}recoverByInsert(e){if(this.stack.length>=300)return[];let t=this.p.parser.nextStates(this.state);if(t.length>8||this.stack.length>=120){let i=[];for(let s,o=0;o<t.length;o+=2)(s=t[o+1])!=this.state&&this.p.parser.hasAction(s,e)&&i.push(t[o],s);if(this.stack.length<120)for(let e=0;i.length<8&&e<t.length;e+=2){let s=t[e+1];i.some((e,t)=>1&t&&e==s)||i.push(t[e],s)}t=i}let i=[];for(let e=0;e<t.length&&i.length<4;e+=2){let s=t[e+1];if(s==this.state)continue;let o=this.split();o.pushState(s,this.pos),o.storeNode(0,o.pos,o.pos,4,!0),o.shiftContext(t[e],this.pos),o.reducePos=this.pos,o.score-=200,i.push(o)}return i}forceReduce(){let{parser:e}=this.p,t=e.stateSlot(this.state,5);if(!(65536&t))return!1;if(!e.validAction(this.state,t)){let i=t>>19,s=65535&t,o=this.stack.length-3*i;if(o<0||e.getGoto(this.stack[o],s,!1)<0){let e=this.findForcedReduction();if(null==e)return!1;t=e}this.storeNode(0,this.pos,this.pos,4,!0),this.score-=100}return this.reducePos=this.pos,this.reduce(t),!0}findForcedReduction(){let{parser:e}=this.p,t=[],i=(s,o)=>{if(!t.includes(s))return t.push(s),e.allActions(s,t=>{if(393216&t);else if(65536&t){let i=(t>>19)-o;if(i>1){let s=65535&t,o=this.stack.length-3*i;if(o>=0&&e.getGoto(this.stack[o],s,!1)>=0)return i<<19|65536|s}}else{let e=i(t,o+1);if(null!=e)return e}})};return i(this.state,0)}forceAll(){for(;!this.p.parser.stateFlag(this.state,2);)if(!this.forceReduce()){this.storeNode(0,this.pos,this.pos,4,!0);break}return this}get deadEnd(){if(3!=this.stack.length)return!1;let{parser:e}=this.p;return 65535==e.data[e.stateSlot(this.state,1)]&&!e.stateSlot(this.state,4)}restart(){this.storeNode(0,this.pos,this.pos,4,!0),this.state=this.stack[0],this.stack.length=0}sameState(e){if(this.state!=e.state||this.stack.length!=e.stack.length)return!1;for(let t=0;t<this.stack.length;t+=3)if(this.stack[t]!=e.stack[t])return!1;return!0}get parser(){return this.p.parser}dialectEnabled(e){return this.p.parser.dialect.flags[e]}shiftContext(e,t){this.curContext&&this.updateContext(this.curContext.tracker.shift(this.curContext.context,e,this,this.p.stream.reset(t)))}reduceContext(e,t){this.curContext&&this.updateContext(this.curContext.tracker.reduce(this.curContext.context,e,this,this.p.stream.reset(t)))}emitContext(){let e=this.buffer.length-1;(e<0||-3!=this.buffer[e])&&this.buffer.push(this.curContext.hash,this.pos,this.pos,-3)}emitLookAhead(){let e=this.buffer.length-1;(e<0||-4!=this.buffer[e])&&this.buffer.push(this.lookAhead,this.pos,this.pos,-4)}updateContext(e){if(e!=this.curContext.context){let t=new vb(this.curContext.tracker,e);t.hash!=this.curContext.hash&&this.emitContext(),this.curContext=t}}setLookAhead(e){return!(e<=this.lookAhead)&&(this.emitLookAhead(),this.lookAhead=e,!0)}close(){this.curContext&&this.curContext.tracker.strict&&this.emitContext(),this.lookAhead>0&&this.emitLookAhead()}}class vb{constructor(e,t){this.tracker=e,this.context=t,this.hash=e.strict?e.hash(t):0}}class bb{constructor(e){this.start=e,this.state=e.state,this.stack=e.stack,this.base=this.stack.length}reduce(e){let t=65535&e,i=e>>19;0==i?(this.stack==this.start.stack&&(this.stack=this.stack.slice()),this.stack.push(this.state,0,0),this.base+=3):this.base-=3*(i-1);let s=this.start.p.parser.getGoto(this.stack[this.base-3],t,!0);this.state=s}}class _b{constructor(e,t,i){this.stack=e,this.pos=t,this.index=i,this.buffer=e.buffer,0==this.index&&this.maybeNext()}static create(e,t=e.bufferBase+e.buffer.length){return new _b(e,t,t-e.bufferBase)}maybeNext(){let e=this.stack.parent;null!=e&&(this.index=this.stack.bufferBase-e.bufferBase,this.stack=e,this.buffer=e.buffer)}get id(){return this.buffer[this.index-4]}get start(){return this.buffer[this.index-3]}get end(){return this.buffer[this.index-2]}get size(){return this.buffer[this.index-1]}next(){this.index-=4,this.pos-=4,0==this.index&&this.maybeNext()}fork(){return new _b(this.stack,this.pos,this.index)}}function wb(e,t=Uint16Array){if("string"!=typeof e)return e;let i=null;for(let s=0,o=0;s<e.length;){let n=0;for(;;){let t=e.charCodeAt(s++),i=!1;if(126==t){n=65535;break}t>=92&&t--,t>=34&&t--;let o=t-32;if(o>=46&&(o-=46,i=!0),n+=o,i)break;n*=46}i?i[o++]=n:i=new t(n)}return i}class yb{constructor(){this.start=-1,this.value=-1,this.end=-1,this.extended=-1,this.lookAhead=0,this.mask=0,this.context=0}}const xb=new yb;class kb{constructor(e,t){this.input=e,this.ranges=t,this.chunk="",this.chunkOff=0,this.chunk2="",this.chunk2Pos=0,this.next=-1,this.token=xb,this.rangeIndex=0,this.pos=this.chunkPos=t[0].from,this.range=t[0],this.end=t[t.length-1].to,this.readNext()}resolveOffset(e,t){let i=this.range,s=this.rangeIndex,o=this.pos+e;for(;o<i.from;){if(!s)return null;let e=this.ranges[--s];o-=i.from-e.to,i=e}for(;t<0?o>i.to:o>=i.to;){if(s==this.ranges.length-1)return null;let e=this.ranges[++s];o+=e.from-i.to,i=e}return o}clipPos(e){if(e>=this.range.from&&e<this.range.to)return e;for(let t of this.ranges)if(t.to>e)return Math.max(e,t.from);return this.end}peek(e){let t,i,s=this.chunkOff+e;if(s>=0&&s<this.chunk.length)t=this.pos+e,i=this.chunk.charCodeAt(s);else{let s=this.resolveOffset(e,1);if(null==s)return-1;if(t=s,t>=this.chunk2Pos&&t<this.chunk2Pos+this.chunk2.length)i=this.chunk2.charCodeAt(t-this.chunk2Pos);else{let e=this.rangeIndex,s=this.range;for(;s.to<=t;)s=this.ranges[++e];this.chunk2=this.input.chunk(this.chunk2Pos=t),t+this.chunk2.length>s.to&&(this.chunk2=this.chunk2.slice(0,s.to-t)),i=this.chunk2.charCodeAt(0)}}return t>=this.token.lookAhead&&(this.token.lookAhead=t+1),i}acceptToken(e,t=0){let i=t?this.resolveOffset(t,-1):this.pos;if(null==i||i<this.token.start)throw new RangeError("Token end out of bounds");this.token.value=e,this.token.end=i}acceptTokenTo(e,t){this.token.value=e,this.token.end=t}getChunk(){if(this.pos>=this.chunk2Pos&&this.pos<this.chunk2Pos+this.chunk2.length){let{chunk:e,chunkPos:t}=this;this.chunk=this.chunk2,this.chunkPos=this.chunk2Pos,this.chunk2=e,this.chunk2Pos=t,this.chunkOff=this.pos-this.chunkPos}else{this.chunk2=this.chunk,this.chunk2Pos=this.chunkPos;let e=this.input.chunk(this.pos),t=this.pos+e.length;this.chunk=t>this.range.to?e.slice(0,this.range.to-this.pos):e,this.chunkPos=this.pos,this.chunkOff=0}}readNext(){return this.chunkOff>=this.chunk.length&&(this.getChunk(),this.chunkOff==this.chunk.length)?this.next=-1:this.next=this.chunk.charCodeAt(this.chunkOff)}advance(e=1){for(this.chunkOff+=e;this.pos+e>=this.range.to;){if(this.rangeIndex==this.ranges.length-1)return this.setDone();e-=this.range.to-this.pos,this.range=this.ranges[++this.rangeIndex],this.pos=this.range.from}return this.pos+=e,this.pos>=this.token.lookAhead&&(this.token.lookAhead=this.pos+1),this.readNext()}setDone(){return this.pos=this.chunkPos=this.end,this.range=this.ranges[this.rangeIndex=this.ranges.length-1],this.chunk="",this.next=-1}reset(e,t){if(t?(this.token=t,t.start=e,t.lookAhead=e+1,t.value=t.extended=-1):this.token=xb,this.pos!=e){if(this.pos=e,e==this.end)return this.setDone(),this;for(;e<this.range.from;)this.range=this.ranges[--this.rangeIndex];for(;e>=this.range.to;)this.range=this.ranges[++this.rangeIndex];e>=this.chunkPos&&e<this.chunkPos+this.chunk.length?this.chunkOff=e-this.chunkPos:(this.chunk="",this.chunkOff=0),this.readNext()}return this}read(e,t){if(e>=this.chunkPos&&t<=this.chunkPos+this.chunk.length)return this.chunk.slice(e-this.chunkPos,t-this.chunkPos);if(e>=this.chunk2Pos&&t<=this.chunk2Pos+this.chunk2.length)return this.chunk2.slice(e-this.chunk2Pos,t-this.chunk2Pos);if(e>=this.range.from&&t<=this.range.to)return this.input.read(e,t);let i="";for(let s of this.ranges){if(s.from>=t)break;s.to>e&&(i+=this.input.read(Math.max(s.from,e),Math.min(s.to,t)))}return i}}class Cb{constructor(e,t){this.data=e,this.id=t}token(e,t){let{parser:i}=t.p;Ob(this.data,e,t,this.id,i.data,i.tokenPrecTable)}}Cb.prototype.contextual=Cb.prototype.fallback=Cb.prototype.extend=!1,Cb.prototype.fallback=Cb.prototype.extend=!1;class Sb{constructor(e,t={}){this.token=e,this.contextual=!!t.contextual,this.fallback=!!t.fallback,this.extend=!!t.extend}}function Ob(e,t,i,s,o,n){let r=0,a=1<<s,{dialect:l}=i.p.parser;e:for(;0!=(a&e[r]);){let i=e[r+1];for(let s=r+3;s<i;s+=2)if((e[s+1]&a)>0){let i=e[s];if(l.allows(i)&&(-1==t.token.value||t.token.value==i||Pb(i,t.token.value,o,n))){t.acceptToken(i);break}}let s=t.next,h=0,c=e[r+2];if(!(t.next<0&&c>h&&65535==e[i+3*c-3])){for(;h<c;){let o=h+c>>1,n=i+o+(o<<1),a=e[n],l=e[n+1]||65536;if(s<a)c=o;else{if(!(s>=l)){r=e[n+2],t.advance();continue e}h=o+1}}break}r=e[i+3*c-1]}}function Ab(e,t,i){for(let s,o=t;65535!=(s=e[o]);o++)if(s==i)return o-t;return-1}function Pb(e,t,i,s){let o=Ab(i,s,t);return o<0||Ab(i,s,e)<o}const Tb="undefined"!=typeof process&&process.env&&/\bparse\b/.test(process.env.LOG);let Mb=null;function $b(e,t,i){let s=e.cursor($f.IncludeAnonymous);for(s.moveTo(t);;)if(!(i<0?s.childBefore(t):s.childAfter(t)))for(;;){if((i<0?s.to<t:s.from>t)&&!s.type.isError)return i<0?Math.max(0,Math.min(s.to-1,t-25)):Math.min(e.length,Math.max(s.from+1,t+25));if(i<0?s.prevSibling():s.nextSibling())break;if(!s.parent())return i<0?0:e.length}}class Ib{constructor(e,t){this.fragments=e,this.nodeSet=t,this.i=0,this.fragment=null,this.safeFrom=-1,this.safeTo=-1,this.trees=[],this.start=[],this.index=[],this.nextFragment()}nextFragment(){let e=this.fragment=this.i==this.fragments.length?null:this.fragments[this.i++];if(e){for(this.safeFrom=e.openStart?$b(e.tree,e.from+e.offset,1)-e.offset:e.from,this.safeTo=e.openEnd?$b(e.tree,e.to+e.offset,-1)-e.offset:e.to;this.trees.length;)this.trees.pop(),this.start.pop(),this.index.pop();this.trees.push(e.tree),this.start.push(-e.offset),this.index.push(0),this.nextStart=this.safeFrom}else this.nextStart=1e9}nodeAt(e){if(e<this.nextStart)return null;for(;this.fragment&&this.safeTo<=e;)this.nextFragment();if(!this.fragment)return null;for(;;){let t=this.trees.length-1;if(t<0)return this.nextFragment(),null;let i=this.trees[t],s=this.index[t];if(s==i.children.length){this.trees.pop(),this.start.pop(),this.index.pop();continue}let o=i.children[s],n=this.start[t]+i.positions[s];if(n>e)return this.nextStart=n,null;if(o instanceof If){if(n==e){if(n<this.safeFrom)return null;let e=n+o.length;if(e<=this.safeTo){let t=o.prop(Cf.lookAhead);if(!t||e+t<this.fragment.to)return o}}this.index[t]++,n+o.length>=Math.max(this.safeFrom,e)&&(this.trees.push(o),this.start.push(n),this.index.push(0))}else this.index[t]++,this.nextStart=n+o.length}}}class Rb{constructor(e,t){this.stream=t,this.tokens=[],this.mainToken=null,this.actions=[],this.tokens=e.tokenizers.map(e=>new yb)}getActions(e){let t=0,i=null,{parser:s}=e.p,{tokenizers:o}=s,n=s.stateSlot(e.state,3),r=e.curContext?e.curContext.hash:0,a=0;for(let s=0;s<o.length;s++){if(!(1<<s&n))continue;let l=o[s],h=this.tokens[s];if((!i||l.fallback)&&((l.contextual||h.start!=e.pos||h.mask!=n||h.context!=r)&&(this.updateCachedToken(h,l,e),h.mask=n,h.context=r),h.lookAhead>h.end+25&&(a=Math.max(h.lookAhead,a)),0!=h.value)){let s=t;if(h.extended>-1&&(t=this.addActions(e,h.extended,h.end,t)),t=this.addActions(e,h.value,h.end,t),!l.extend&&(i=h,t>s))break}}for(;this.actions.length>t;)this.actions.pop();return a&&e.setLookAhead(a),i||e.pos!=this.stream.end||(i=new yb,i.value=e.p.parser.eofTerm,i.start=i.end=e.pos,t=this.addActions(e,i.value,i.end,t)),this.mainToken=i,this.actions}getMainToken(e){if(this.mainToken)return this.mainToken;let t=new yb,{pos:i,p:s}=e;return t.start=i,t.end=Math.min(i+1,s.stream.end),t.value=i==s.stream.end?s.parser.eofTerm:0,t}updateCachedToken(e,t,i){let s=this.stream.clipPos(i.pos);if(t.token(this.stream.reset(s,e),i),e.value>-1){let{parser:t}=i.p;for(let s=0;s<t.specialized.length;s++)if(t.specialized[s]==e.value){let o=t.specializers[s](this.stream.read(e.start,e.end),i);if(o>=0&&i.p.parser.dialect.allows(o>>1)){1&o?e.extended=o>>1:e.value=o>>1;break}}}else e.value=0,e.end=this.stream.clipPos(s+1)}putAction(e,t,i,s){for(let t=0;t<s;t+=3)if(this.actions[t]==e)return s;return this.actions[s++]=e,this.actions[s++]=t,this.actions[s++]=i,s}addActions(e,t,i,s){let{state:o}=e,{parser:n}=e.p,{data:r}=n;for(let e=0;e<2;e++)for(let a=n.stateSlot(o,e?2:1);;a+=3){if(65535==r[a]){if(1!=r[a+1]){0==s&&2==r[a+1]&&(s=this.putAction(Hb(r,a+2),t,i,s));break}a=Hb(r,a+2)}r[a]==t&&(s=this.putAction(Hb(r,a+1),t,i,s))}return s}}class Eb{constructor(e,t,i,s){this.parser=e,this.input=t,this.ranges=s,this.recovering=0,this.nextStackID=9812,this.minStackPos=0,this.reused=[],this.stoppedAt=null,this.lastBigReductionStart=-1,this.lastBigReductionSize=0,this.bigReductionCount=0,this.stream=new kb(t,s),this.tokens=new Rb(e,this.stream),this.topTerm=e.top[1];let{from:o}=s[0];this.stacks=[mb.start(this,e.top[0],o)],this.fragments=i.length&&this.stream.end-o>4*e.bufferLength?new Ib(i,e.nodeSet):null}get parsedPos(){return this.minStackPos}advance(){let e,t,i=this.stacks,s=this.minStackPos,o=this.stacks=[];if(this.bigReductionCount>300&&1==i.length){let[e]=i;for(;e.forceReduce()&&e.stack.length&&e.stack[e.stack.length-2]>=this.lastBigReductionStart;);this.bigReductionCount=this.lastBigReductionSize=0}for(let n=0;n<i.length;n++){let r=i[n];for(;;){if(this.tokens.mainToken=null,r.pos>s)o.push(r);else{if(this.advanceStack(r,o,i))continue;{e||(e=[],t=[]),e.push(r);let i=this.tokens.getMainToken(r);t.push(i.value,i.end)}}break}}if(!o.length){let t=e&&Vb(e);if(t)return this.stackToTree(t);if(this.parser.strict)throw new SyntaxError("No parse at "+s);this.recovering||(this.recovering=5)}if(this.recovering&&e){let i=null!=this.stoppedAt&&e[0].pos>this.stoppedAt?e[0]:this.runRecovery(e,t,o);if(i)return this.stackToTree(i.forceAll())}if(this.recovering){let e=1==this.recovering?1:3*this.recovering;if(o.length>e)for(o.sort((e,t)=>t.score-e.score);o.length>e;)o.pop();o.some(e=>e.reducePos>s)&&this.recovering--}else if(o.length>1){e:for(let e=0;e<o.length-1;e++){let t=o[e];for(let i=e+1;i<o.length;i++){let s=o[i];if(t.sameState(s)||t.buffer.length>500&&s.buffer.length>500){if(!((t.score-s.score||t.buffer.length-s.buffer.length)>0)){o.splice(e--,1);continue e}o.splice(i--,1)}}}o.length>12&&(o.sort((e,t)=>t.score-e.score),o.splice(12,o.length-12))}this.minStackPos=o[0].pos;for(let e=1;e<o.length;e++)o[e].pos<this.minStackPos&&(this.minStackPos=o[e].pos);return null}stopAt(e){if(null!=this.stoppedAt&&this.stoppedAt<e)throw new RangeError("Can't move stoppedAt forward");this.stoppedAt=e}advanceStack(e,t,i){let s=e.pos,{parser:o}=this;Tb&&this.stackID(e);if(null!=this.stoppedAt&&s>this.stoppedAt)return e.forceReduce()?e:null;if(this.fragments){let t=e.curContext&&e.curContext.tracker.strict,i=t?e.curContext.hash:0;for(let n=this.fragments.nodeAt(s);n;){let s=this.parser.nodeSet.types[n.type.id]==n.type?o.getGoto(e.state,n.type.id):-1;if(s>-1&&n.length&&(!t||(n.prop(Cf.contextHash)||0)==i))return e.useNode(n,s),!0;if(!(n instanceof If)||0==n.children.length||n.positions[0]>0)break;let r=n.children[0];if(!(r instanceof If&&0==n.positions[0]))break;n=r}}let n=o.stateSlot(e.state,4);if(n>0)return e.reduce(n),!0;if(e.stack.length>=8400)for(;e.stack.length>6e3&&e.forceReduce(););let r=this.tokens.getActions(e);for(let o=0;o<r.length;){let n=r[o++],a=r[o++],l=r[o++],h=o==r.length||!i,c=h?e:e.split(),d=this.tokens.mainToken;if(c.apply(n,a,d?d.start:c.pos,l),h)return!0;c.pos>s?t.push(c):i.push(c)}return!1}advanceFully(e,t){let i=e.pos;for(;;){if(!this.advanceStack(e,null,null))return!1;if(e.pos>i)return Db(e,t),!0}}runRecovery(e,t,i){let s=null,o=!1;for(let n=0;n<e.length;n++){let r=e[n],a=t[n<<1],l=t[1+(n<<1)],h=Tb?this.stackID(r)+" -> ":"";if(r.deadEnd){if(o)continue;if(o=!0,r.restart(),this.advanceFully(r,i))continue}let c=r.split(),d=h;for(let e=0;e<10&&c.forceReduce();e++){if(this.advanceFully(c,i))break;Tb&&(d=this.stackID(c)+" -> ")}for(let e of r.recoverByInsert(a))this.advanceFully(e,i);this.stream.end>r.pos?(l==r.pos&&(l++,a=0),r.recoverByDelete(a,l),Db(r,i)):(!s||s.score<c.score)&&(s=c)}return s}stackToTree(e){return e.close(),If.build({buffer:_b.create(e),nodeSet:this.parser.nodeSet,topID:this.topTerm,maxBufferLength:this.parser.bufferLength,reused:this.reused,start:this.ranges[0].from,length:e.pos-this.ranges[0].from,minRepeatType:this.parser.minRepeatTerm})}stackID(e){let t=(Mb||(Mb=new WeakMap)).get(e);return t||Mb.set(e,t=String.fromCodePoint(this.nextStackID++)),t+e}}function Db(e,t){for(let i=0;i<t.length;i++){let s=t[i];if(s.pos==e.pos&&s.sameState(e))return void(t[i].score<e.score&&(t[i]=e))}t.push(e)}class Lb{constructor(e,t,i){this.source=e,this.flags=t,this.disabled=i}allows(e){return!this.disabled||0==this.disabled[e]}}const Bb=e=>e;class Nb{constructor(e){this.start=e.start,this.shift=e.shift||Bb,this.reduce=e.reduce||Bb,this.reuse=e.reuse||Bb,this.hash=e.hash||(()=>0),this.strict=!1!==e.strict}}class zb extends Jf{constructor(e){if(super(),this.wrappers=[],14!=e.version)throw new RangeError(`Parser version (${e.version}) doesn't match runtime version (14)`);let t=e.nodeNames.split(" ");this.minRepeatTerm=t.length;for(let i=0;i<e.repeatNodeCount;i++)t.push("");let i=Object.keys(e.topRules).map(t=>e.topRules[t][1]),s=[];for(let e=0;e<t.length;e++)s.push([]);function o(e,t,i){s[e].push([t,t.deserialize(String(i))])}if(e.nodeProps)for(let t of e.nodeProps){let e=t[0];"string"==typeof e&&(e=Cf[e]);for(let i=1;i<t.length;){let s=t[i++];if(s>=0)o(s,e,t[i++]);else{let n=t[i+-s];for(let r=-s;r>0;r--)o(t[i++],e,n);i++}}}this.nodeSet=new Pf(t.map((t,o)=>Af.define({name:o>=this.minRepeatTerm?void 0:t,id:o,props:s[o],top:i.indexOf(o)>-1,error:0==o,skipped:e.skippedNodes&&e.skippedNodes.indexOf(o)>-1}))),e.propSources&&(this.nodeSet=this.nodeSet.extend(...e.propSources)),this.strict=!1,this.bufferLength=yf;let n=wb(e.tokenData);this.context=e.context,this.specializerSpecs=e.specialized||[],this.specialized=new Uint16Array(this.specializerSpecs.length);for(let e=0;e<this.specializerSpecs.length;e++)this.specialized[e]=this.specializerSpecs[e].term;this.specializers=this.specializerSpecs.map(Gb),this.states=wb(e.states,Uint32Array),this.data=wb(e.stateData),this.goto=wb(e.goto),this.maxTerm=e.maxTerm,this.tokenizers=e.tokenizers.map(e=>"number"==typeof e?new Cb(n,e):e),this.topRules=e.topRules,this.dialects=e.dialects||{},this.dynamicPrecedences=e.dynamicPrecedences||null,this.tokenPrecTable=e.tokenPrec,this.termNames=e.termNames||null,this.maxNode=this.nodeSet.types.length-1,this.dialect=this.parseDialect(),this.top=this.topRules[Object.keys(this.topRules)[0]]}createParse(e,t,i){let s=new Eb(this,e,t,i);for(let o of this.wrappers)s=o(s,e,t,i);return s}getGoto(e,t,i=!1){let s=this.goto;if(t>=s[0])return-1;for(let o=s[t+1];;){let t=s[o++],n=1&t,r=s[o++];if(n&&i)return r;for(let i=o+(t>>1);o<i;o++)if(s[o]==e)return r;if(n)return-1}}hasAction(e,t){let i=this.data;for(let s=0;s<2;s++)for(let o,n=this.stateSlot(e,s?2:1);;n+=3){if(65535==(o=i[n])){if(1!=i[n+1]){if(2==i[n+1])return Hb(i,n+2);break}o=i[n=Hb(i,n+2)]}if(o==t||0==o)return Hb(i,n+1)}return 0}stateSlot(e,t){return this.states[6*e+t]}stateFlag(e,t){return(this.stateSlot(e,0)&t)>0}validAction(e,t){return!!this.allActions(e,e=>e==t||null)}allActions(e,t){let i=this.stateSlot(e,4),s=i?t(i):void 0;for(let i=this.stateSlot(e,1);null==s;i+=3){if(65535==this.data[i]){if(1!=this.data[i+1])break;i=Hb(this.data,i+2)}s=t(Hb(this.data,i+1))}return s}nextStates(e){let t=[];for(let i=this.stateSlot(e,1);;i+=3){if(65535==this.data[i]){if(1!=this.data[i+1])break;i=Hb(this.data,i+2)}if(!(1&this.data[i+2])){let e=this.data[i+1];t.some((t,i)=>1&i&&t==e)||t.push(this.data[i],e)}}return t}configure(e){let t=Object.assign(Object.create(zb.prototype),this);if(e.props&&(t.nodeSet=this.nodeSet.extend(...e.props)),e.top){let i=this.topRules[e.top];if(!i)throw new RangeError(`Invalid top rule name ${e.top}`);t.top=i}return e.tokenizers&&(t.tokenizers=this.tokenizers.map(t=>{let i=e.tokenizers.find(e=>e.from==t);return i?i.to:t})),e.specializers&&(t.specializers=this.specializers.slice(),t.specializerSpecs=this.specializerSpecs.map((i,s)=>{let o=e.specializers.find(e=>e.from==i.external);if(!o)return i;let n=Object.assign(Object.assign({},i),{external:o.to});return t.specializers[s]=Gb(n),n})),e.contextTracker&&(t.context=e.contextTracker),e.dialect&&(t.dialect=this.parseDialect(e.dialect)),null!=e.strict&&(t.strict=e.strict),e.wrap&&(t.wrappers=t.wrappers.concat(e.wrap)),null!=e.bufferLength&&(t.bufferLength=e.bufferLength),t}hasWrappers(){return this.wrappers.length>0}getName(e){return this.termNames?this.termNames[e]:String(e<=this.maxNode&&this.nodeSet.types[e].name||e)}get eofTerm(){return this.maxNode+1}get topNode(){return this.nodeSet.types[this.top[1]]}dynamicPrecedence(e){let t=this.dynamicPrecedences;return null==t?0:t[e]||0}parseDialect(e){let t=Object.keys(this.dialects),i=t.map(()=>!1);if(e)for(let s of e.split(" ")){let e=t.indexOf(s);e>=0&&(i[e]=!0)}let s=null;for(let e=0;e<t.length;e++)if(!i[e])for(let i,o=this.dialects[t[e]];65535!=(i=this.data[o++]);)(s||(s=new Uint8Array(this.maxTerm+1)))[i]=1;return new Lb(e,i,s)}static deserialize(e){return new zb(e)}}function Hb(e,t){return e[t]|e[t+1]<<16}function Vb(e){let t=null;for(let i of e){let e=i.p.stoppedAt;(i.pos==i.p.stream.end||null!=e&&i.pos>e)&&i.p.parser.stateFlag(i.state,2)&&(!t||t.score<i.score)&&(t=i)}return t}function Gb(e){if(e.external){let t=e.extend?1:0;return(i,s)=>e.external(i,s)<<1|t}return e.get}const Wb=63,Ub=64,jb=1,Fb=2,qb=3,Qb=4,Yb=5,Xb=6,Kb=7,Zb=65,Jb=66,e_=8,t_=9,i_=10,s_=11,o_=12,n_=13,r_=19,a_=20,l_=29,h_=33,c_=34,d_=47,u_=0,f_=1,p_=2,g_=3,m_=4;class v_{constructor(e,t,i){this.parent=e,this.depth=t,this.type=i,this.hash=(e?e.hash+e.hash<<8:0)+t+(t<<4)+i}}function b_(e,t){for(let i=0,s=t-e.pos-1;;s--,i++){let t=e.peek(s);if(w_(t)||-1==t)return i}}function __(e){return 32==e||9==e}function w_(e){return 10==e||13==e}function y_(e){return __(e)||w_(e)}function x_(e){return e<0||y_(e)}v_.top=new v_(null,-1,0);const k_=new Nb({start:v_.top,reduce:(e,t)=>3!=e.type||t!=a_&&t!=c_?e:e.parent,shift(e,t,i,s){if(3==t)return new v_(e,b_(s,s.pos),1);if(t==Zb||5==t)return new v_(e,b_(s,s.pos),2);if(t==Wb)return e.parent;if(t==r_||t==h_)return new v_(e,0,3);if(t==n_&&4==e.type)return e.parent;if(t==d_){let t=/[1-9]/.exec(s.read(s.pos,i.pos));if(t)return new v_(e,e.depth+ +t[0],4)}return e},hash:e=>e.hash});function C_(e,t,i=0){return e.peek(i)==t&&e.peek(i+1)==t&&e.peek(i+2)==t&&x_(e.peek(i+3))}const S_=new Sb((e,t)=>{if(-1==e.next&&t.canShift(Ub))return e.acceptToken(Ub);let i=e.peek(-1);if((w_(i)||i<0)&&3!=t.context.type){if(C_(e,45)){if(!t.canShift(Wb))return e.acceptToken(1,3);e.acceptToken(Wb)}if(C_(e,46)){if(!t.canShift(Wb))return e.acceptToken(2,3);e.acceptToken(Wb)}let i=0;for(;32==e.next;)i++,e.advance();!(i<t.context.depth)&&(i!=t.context.depth||1!=t.context.type||45==e.next&&x_(e.peek(1)))||-1==e.next||w_(e.next)||35==e.next||e.acceptToken(Wb,-i)}},{contextual:!0}),O_=new Sb((e,t)=>{if(3!=t.context.type)if(45==e.next)e.advance(),x_(e.next)&&e.acceptToken(1==t.context.type&&t.context.depth==b_(e,e.pos-1)?4:3);else if(63==e.next)e.advance(),x_(e.next)&&e.acceptToken(2==t.context.type&&t.context.depth==b_(e,e.pos-1)?6:5);else{let i=e.pos;for(;;)if(__(e.next)){if(e.pos==i)return;e.advance()}else if(33==e.next)M_(e);else{if(38!=e.next){if(42==e.next){$_(e);break}if(39==e.next||34==e.next){if(I_(e,!0))break;return}if(91==e.next||123==e.next){if(!R_(e))return;break}B_(e,!0,!1,0);break}$_(e)}for(;__(e.next);)e.advance();if(58==e.next){if(e.pos==i&&t.canShift(l_))return;x_(e.peek(1))&&e.acceptTokenTo(2==t.context.type&&t.context.depth==b_(e,i)?Jb:Zb,i)}}else 63==e.next&&(e.advance(),x_(e.next)&&e.acceptToken(7))},{contextual:!0});function A_(e){return e>32&&e<127&&34!=e&&37!=e&&44!=e&&60!=e&&62!=e&&92!=e&&94!=e&&96!=e&&123!=e&&124!=e&&125!=e}function P_(e){return e>=48&&e<=57||e>=97&&e<=102||e>=65&&e<=70}function T_(e,t){return 37==e.next?(e.advance(),P_(e.next)&&e.advance(),P_(e.next)&&e.advance(),!0):!!(A_(e.next)||t&&44==e.next)&&(e.advance(),!0)}function M_(e){if(e.advance(),60==e.next){for(e.advance();;)if(!T_(e,!0)){62==e.next&&e.advance();break}}else for(;T_(e,!1););}function $_(e){for(e.advance();!x_(e.next)&&"f"!=D_(e.next);)e.advance()}function I_(e,t){let i=e.next,s=!1,o=e.pos;for(e.advance();;){let n=e.next;if(n<0)break;if(e.advance(),n==i){if(39!=n)break;if(39!=e.next)break;e.advance()}else if(92==n&&34==i)e.next>=0&&e.advance();else if(w_(n)){if(t)return!1;s=!0}else if(t&&e.pos>=o+1024)return!1}return!s}function R_(e){for(let t=[],i=e.pos+1024;;)if(91==e.next||123==e.next)t.push(e.next),e.advance();else if(39==e.next||34==e.next){if(!I_(e,!0))return!1}else if(93==e.next||125==e.next){if(t[t.length-1]!=e.next-2)return!1;if(t.pop(),e.advance(),!t.length)return!0}else{if(e.next<0||e.pos>i||w_(e.next))return!1;e.advance()}}const E_="iiisiiissisfissssssssssssisssiiissssssssssssssssssssssssssfsfssissssssssssssssssssssssssssfif";function D_(e){return e<33?"u":e>125?"s":E_[e-33]}function L_(e,t){let i=D_(e);return"u"!=i&&!(t&&"f"==i)}function B_(e,t,i,s){if("s"!=D_(e.next)&&(63!=e.next&&58!=e.next&&45!=e.next||!L_(e.peek(1),i)))return!1;e.advance();let o=e.pos;for(;;){let n=e.next,r=0,a=s+1;for(;y_(n);){if(w_(n)){if(t)return!1;a=0}else a++;n=e.peek(++r)}if(!(n>=0&&(58==n?L_(e.peek(r+1),i):35==n?32!=e.peek(r-1):L_(n,i)))||!i&&a<=s||0==a&&!i&&(C_(e,45,r)||C_(e,46,r)))break;if(t&&"f"==D_(n))return!1;for(let t=r;t>=0;t--)e.advance();if(t&&e.pos>o+1024)return!1}return!0}const N_=new Sb((e,t)=>{if(33==e.next)M_(e),e.acceptToken(o_);else if(38==e.next||42==e.next){let t=38==e.next?i_:s_;$_(e),e.acceptToken(t)}else 39==e.next||34==e.next?(I_(e,!1),e.acceptToken(9)):B_(e,!1,3==t.context.type,t.context.depth)&&e.acceptToken(8)}),z_=new Sb((e,t)=>{let i=4==t.context.type?t.context.depth:-1,s=e.pos;e:for(;;){let o=0,n=e.next;for(;32==n;)n=e.peek(++o);if(!o&&(C_(e,45,o)||C_(e,46,o)))break;if(!w_(n)&&(i<0&&(i=Math.max(t.context.depth+1,o)),o<i))break;for(;;){if(e.next<0)break e;let t=w_(e.next);if(e.advance(),t)continue e;s=e.pos}}e.acceptTokenTo(n_,s)}),H_=ap({DirectiveName:Mp.keyword,DirectiveContent:Mp.attributeValue,"DirectiveEnd DocEnd":Mp.meta,QuotedLiteral:Mp.string,BlockLiteralHeader:Mp.special(Mp.string),BlockLiteralContent:Mp.content,Literal:Mp.content,"Key/Literal Key/QuotedLiteral":Mp.definition(Mp.propertyName),"Anchor Alias":Mp.labelName,Tag:Mp.typeName,Comment:Mp.lineComment,": , -":Mp.separator,"?":Mp.punctuation,"[ ]":Mp.squareBracket,"{ }":Mp.brace}),V_=zb.deserialize({version:14,states:"5lQ!ZQgOOO#PQfO'#CpO#uQfO'#DOOOQR'#Dv'#DvO$qQgO'#DRO%gQdO'#DUO%nQgO'#DUO&ROaO'#D[OOQR'#Du'#DuO&{QgO'#D^O'rQgO'#D`OOQR'#Dt'#DtO(iOqO'#DbOOQP'#Dj'#DjO(zQaO'#CmO)YQgO'#CmOOQP'#Cm'#CmQ)jQaOOQ)uQgOOQ]QgOOO*PQdO'#CrO*nQdO'#CtOOQO'#Dw'#DwO+]Q`O'#CxO+hQdO'#CwO+rQ`O'#CwOOQO'#Cv'#CvO+wQdO'#CvOOQO'#Cq'#CqO,UQ`O,59[O,^QfO,59[OOQR,59[,59[OOQO'#Cx'#CxO,eQ`O'#DPO,pQdO'#DPOOQO'#Dx'#DxO,zQdO'#DxO-XQ`O,59jO-aQfO,59jOOQR,59j,59jOOQR'#DS'#DSO-hQcO,59mO-sQgO'#DVO.TQ`O'#DVO.YQcO,59pOOQR'#DX'#DXO#|QfO'#DWO.hQcO'#DWOOQR,59v,59vO.yOWO,59vO/OOaO,59vO/WOaO,59vO/cQgO'#D_OOQR,59x,59xO0VQgO'#DaOOQR,59z,59zOOQP,59|,59|O0yOaO,59|O1ROaO,59|O1aOqO,59|OOQP-E7h-E7hO1oQgO,59XOOQP,59X,59XO2PQaO'#DeO2_QgO'#DeO2oQgO'#DkOOQP'#Dk'#DkQ)jQaOOO3PQdO'#CsOOQO,59^,59^O3kQdO'#CuOOQO,59`,59`OOQO,59c,59cO4VQdO,59cO4aQdO'#CzO4kQ`O'#CzOOQO,59b,59bOOQU,5:Q,5:QOOQR1G.v1G.vO4pQ`O1G.vOOQU-E7d-E7dO4xQdO,59kOOQO,59k,59kO5SQdO'#DQO5^Q`O'#DQOOQO,5:d,5:dOOQU,5:R,5:ROOQR1G/U1G/UO5cQ`O1G/UOOQU-E7e-E7eO5kQgO'#DhO5xQcO1G/XOOQR1G/X1G/XOOQR,59q,59qO6TQgO,59qO6eQdO'#DiO6lQgO'#DiO7PQcO1G/[OOQR1G/[1G/[OOQR,59r,59rO#|QfO,59rOOQR1G/b1G/bO7_OWO1G/bO7dOaO1G/bOOQR,59y,59yOOQR,59{,59{OOQP1G/h1G/hO7lOaO1G/hO7tOaO1G/hO8POaO1G/hOOQP1G.s1G.sO8_QgO,5:POOQP,5:P,5:POOQP,5:V,5:VOOQP-E7i-E7iOOQO,59_,59_OOQO,59a,59aOOQO1G.}1G.}OOQO,59f,59fO8oQdO,59fOOQR7+$b7+$bP,XQ`O'#DfOOQO1G/V1G/VOOQO,59l,59lO8yQdO,59lOOQR7+$p7+$pP9TQ`O'#DgOOQR'#DT'#DTOOQR,5:S,5:SOOQR-E7f-E7fOOQR7+$s7+$sOOQR1G/]1G/]O9YQgO'#DYO9jQ`O'#DYOOQR,5:T,5:TO#|QfO'#DZO9oQcO'#DZOOQR-E7g-E7gOOQR7+$v7+$vOOQR1G/^1G/^OOQR7+$|7+$|O:QOWO7+$|OOQP7+%S7+%SO:VOaO7+%SO:_OaO7+%SOOQP1G/k1G/kOOQO1G/Q1G/QOOQO1G/W1G/WOOQR,59t,59tO:jQgO,59tOOQR,59u,59uO#|QfO,59uOOQR<<Hh<<HhOOQP<<Hn<<HnO:zOaO<<HnOOQR1G/`1G/`OOQR1G/a1G/aOOQPAN>YAN>Y",stateData:";S~O!fOS!gOS^OS~OP_OQbORSOTUOWROXROYYOZZO[XOcPOqQO!PVO!V[O!cTO~O`cO~P]OVkOWROXROYeOZfO[dOcPOmhOqQO~OboO~P!bOVtOWROXROYeOZfO[dOcPOmrOqQO~OpwO~P#WORSOTUOWROXROYYOZZO[XOcPOqQO!PVO!cTO~OSvP!avP!bvP~P#|OWROXROYeOZfO[dOcPOqQO~OmzO~P%OOm!OOUzP!azP!bzP!dzP~P#|O^!SO!b!QO!f!TO!g!RO~ORSOTUOWROXROcPOqQO!PVO!cTO~OY!UOP!QXQ!QX!V!QX!`!QXS!QX!a!QX!b!QXU!QXm!QX!d!QX~P&aO[!WOP!SXQ!SX!V!SX!`!SXS!SX!a!SX!b!SXU!SXm!SX!d!SX~P&aO^!ZO!W![O!b!YO!f!]O!g!YO~OP!_O!V[OQaX!`aX~OPaXQaX!VaX!`aX~P#|OP!bOQ!cO!V[O~OP_O!V[O~P#|OWROXROY!fOcPOqQObfXmfXofXpfX~OWROXRO[!hOcPOqQObhXmhXohXphX~ObeXmlXoeX~ObkXokX~P%OOm!kO~Om!lObnPonP~P%OOb!pOo!oO~Ob!pO~P!bOm!sOosXpsX~OosXpsX~P%OOm!uOotPptP~P%OOo!xOp!yO~Op!yO~P#WOS!|O!a#OO!b#OO~OUyX!ayX!byX!dyX~P#|Om#QO~OU#SO!a#UO!b#UO!d#RO~Om#WOUzX!azX!bzX!dzX~O]#XO~O!b#XO!g#YO~O^#ZO!b#XO!g#YO~OP!RXQ!RX!V!RX!`!RXS!RX!a!RX!b!RXU!RXm!RX!d!RX~P&aOP!TXQ!TX!V!TX!`!TXS!TX!a!TX!b!TXU!TXm!TX!d!TX~P&aO!b#^O!g#^O~O^#_O!b#^O!f#`O!g#^O~O^#_O!W#aO!b#^O!g#^O~OPaaQaa!Vaa!`aa~P#|OP#cO!V[OQ!XX!`!XX~OP!XXQ!XX!V!XX!`!XX~P#|OP_O!V[OQ!_X!`!_X~P#|OWROXROcPOqQObgXmgXogXpgX~OWROXROcPOqQObiXmiXoiXpiX~Obkaoka~P%OObnXonX~P%OOm#kO~Ob#lOo!oO~Oosapsa~P%OOotXptX~P%OOm#pO~Oo!xOp#qO~OSwP!awP!bwP~P#|OS!|O!a#vO!b#vO~OUya!aya!bya!dya~P#|Om#xO~P%OOm#{OU}P!a}P!b}P!d}P~P#|OU#SO!a$OO!b$OO!d#RO~O]$QO~O!b$QO!g$RO~O!b$SO!g$SO~O^$TO!b$SO!g$SO~O^$TO!b$SO!f$UO!g$SO~OP!XaQ!Xa!V!Xa!`!Xa~P#|Obnaona~P%OOotapta~P%OOo!xO~OU|X!a|X!b|X!d|X~P#|Om$ZO~Om$]OU}X!a}X!b}X!d}X~O]$^O~O!b$_O!g$_O~O^$`O!b$_O!g$_O~OU|a!a|a!b|a!d|a~P#|O!b$cO!g$cO~O",goto:",]!mPPPPPPPPPPPPPPPPP!nPP!v#v#|$`#|$c$f$j$nP%VPPP!v%Y%^%a%{&O%a&R&U&X&_&b%aP&e&{&e'O'RPP']'a'g'm's'y(XPPPPPPPP(_)e*X+c,VUaObcR#e!c!{ROPQSTUXY_bcdehknrtvz!O!U!W!_!b!c!f!h!k!l!s!u!|#Q#R#S#W#c#k#p#x#{$Z$]QmPR!qnqfPQThknrtv!k!l!s!u#R#k#pR!gdR!ieTlPnTjPnSiPnSqQvQ{TQ!mkQ!trQ!vtR#y#RR!nkTsQvR!wt!RWOSUXY_bcz!O!U!W!_!b!c!|#Q#S#W#c#x#{$Z$]RySR#t!|R|TR|UQ!PUR#|#SR#z#RR#z#SyZOSU_bcz!O!_!b!c!|#Q#S#W#c#x#{$Z$]R!VXR!XYa]O^abc!a!c!eT!da!eQnPR!rnQvQR!{vQ!}yR#u!}Q#T|R#}#TW^Obc!cS!^^!aT!aa!eQ!eaR#f!eW`Obc!cQxSS}U#SQ!`_Q#PzQ#V!OQ#b!_Q#d!bQ#s!|Q#w#QQ$P#WQ$V#cQ$Y#xQ$[#{Q$a$ZR$b$]xZOSU_bcz!O!_!b!c!|#Q#S#W#c#x#{$Z$]Q!VXQ!XYQ#[!UR#]!W!QWOSUXY_bcz!O!U!W!_!b!c!|#Q#S#W#c#x#{$Z$]pfPQThknrtv!k!l!s!u#R#k#pQ!gdQ!ieQ#g!fR#h!hSgPn^pQTkrtv#RQ!jhQ#i!kQ#j!lQ#n!sQ#o!uQ$W#kR$X#pQuQR!zv",nodeNames:"⚠ DirectiveEnd DocEnd - - ? ? ? Literal QuotedLiteral Anchor Alias Tag BlockLiteralContent Comment Stream BOM Document ] [ FlowSequence Item Tagged Anchored Anchored Tagged FlowMapping Pair Key : Pair , } { FlowMapping Pair Pair BlockSequence Item Item BlockMapping Pair Pair Key Pair Pair BlockLiteral BlockLiteralHeader Tagged Anchored Anchored Tagged Directive DirectiveName DirectiveContent Document",maxTerm:74,context:k_,nodeProps:[["isolate",-3,8,9,14,""],["openedBy",18,"[",32,"{"],["closedBy",19,"]",33,"}"]],propSources:[H_],skippedNodes:[0],repeatNodeCount:6,tokenData:"-Y~RnOX#PXY$QYZ$]Z]#P]^$]^p#Ppq$Qqs#Pst$btu#Puv$yv|#P|}&e}![#P![!]'O!]!`#P!`!a'i!a!}#P!}#O*g#O#P#P#P#Q+Q#Q#o#P#o#p+k#p#q'i#q#r,U#r;'S#P;'S;=`#z<%l?HT#P?HT?HU,o?HUO#PQ#UU!WQOY#PZp#Ppq#hq;'S#P;'S;=`#z<%lO#PQ#kTOY#PZs#Pt;'S#P;'S;=`#z<%lO#PQ#}P;=`<%l#P~$VQ!f~XY$Qpq$Q~$bO!g~~$gS^~OY$bZ;'S$b;'S;=`$s<%lO$b~$vP;=`<%l$bR%OX!WQOX%kXY#PZ]%k]^#P^p%kpq#hq;'S%k;'S;=`&_<%lO%kR%rX!WQ!VPOX%kXY#PZ]%k]^#P^p%kpq#hq;'S%k;'S;=`&_<%lO%kR&bP;=`<%l%kR&lUoP!WQOY#PZp#Ppq#hq;'S#P;'S;=`#z<%lO#PR'VUmP!WQOY#PZp#Ppq#hq;'S#P;'S;=`#z<%lO#PR'p[!PP!WQOY#PZp#Ppq#hq{#P{|(f|}#P}!O(f!O!R#P!R![)p![;'S#P;'S;=`#z<%lO#PR(mW!PP!WQOY#PZp#Ppq#hq!R#P!R![)V![;'S#P;'S;=`#z<%lO#PR)^U!PP!WQOY#PZp#Ppq#hq;'S#P;'S;=`#z<%lO#PR)wY!PP!WQOY#PZp#Ppq#hq{#P{|)V|}#P}!O)V!O;'S#P;'S;=`#z<%lO#PR*nUcP!WQOY#PZp#Ppq#hq;'S#P;'S;=`#z<%lO#PR+XUbP!WQOY#PZp#Ppq#hq;'S#P;'S;=`#z<%lO#PR+rUqP!WQOY#PZp#Ppq#hq;'S#P;'S;=`#z<%lO#PR,]UpP!WQOY#PZp#Ppq#hq;'S#P;'S;=`#z<%lO#PR,vU`P!WQOY#PZp#Ppq#hq;'S#P;'S;=`#z<%lO#P",tokenizers:[S_,O_,N_,z_,0,1],topRules:{Stream:[0,15]},tokenPrec:0}),G_=Bp.define({name:"yaml",parser:V_.configure({props:[tg.add({Stream:e=>{for(let t=e.node.resolve(e.pos,-1);t&&t.to>=e.pos;t=t.parent){if("BlockLiteralContent"==t.name&&t.from<t.to)return e.baseIndentFor(t);if("BlockLiteral"==t.name)return e.baseIndentFor(t)+e.unit;if("BlockSequence"==t.name||"BlockMapping"==t.name)return e.column(t.firstChild.from,1);if("QuotedLiteral"==t.name)return null;if("Literal"==t.name){let i=e.column(t.from,1);if(i==e.lineIndent(t.from,1))return i;if(t.to>e.pos)return null}}return null},FlowMapping:cg({closing:"}"}),FlowSequence:cg({closing:"]"})}),ug.add({"FlowMapping FlowSequence":fg,"Item Pair BlockLiteral":(e,t)=>({from:t.doc.lineAt(e.from).to,to:e.to})})]}),languageData:{commentTokens:{line:"#"},indentOnInput:/^\s*[\]\}]$/}});function W_(){return new Qp(G_)}class U_{constructor(e,t,i){this.from=e,this.to=t,this.diagnostic=i}}class j_{constructor(e,t,i){this.diagnostics=e,this.panel=t,this.selected=i}static init(e,t,i){let s=i.facet(ow).markerFilter;s&&(e=s(e,i));let o=e.slice().sort((e,t)=>e.from-t.from||e.to-t.to),n=new Pr,r=[],a=0,l=i.doc.iter(),h=0,c=i.doc.length;for(let e=0;;){let t,i,s=e==o.length?null:o[e];if(!s&&!r.length)break;if(r.length)t=a,i=r.reduce((e,t)=>Math.min(e,t.to),s&&s.from>t?s.from:1e8);else{if(t=s.from,t>c)break;i=s.to,r.push(s),e++}for(;e<o.length;){let s=o[e];if(s.from!=t||!(s.to>s.from||s.to==t)){i=Math.min(s.from,i);break}r.push(s),e++,i=Math.min(s.to,i)}i=Math.min(i,c);let d=!1;if(r.some(e=>e.from==t&&(e.to==i||i==c))&&(d=t==i,!d&&i-t<10)){let e=t-(h+l.value.length);e>0&&(l.next(e),h=t);for(let e=t;;){if(e>=i){d=!0;break}if(!l.lineBreak&&h+l.value.length>e)break;e=h+l.value.length,h+=l.value.length,l.next()}}let u=gw(r);if(d)n.add(t,t,ka.widget({widget:new lw(u),diagnostics:r.slice()}));else{let e=r.reduce((e,t)=>t.markClass?e+" "+t.markClass:e,"");n.add(t,i,ka.mark({class:"cm-lintRange cm-lintRange-"+u+e,diagnostics:r.slice(),inclusiveEnd:r.some(e=>e.to>i)}))}if(a=i,a==c)break;for(let e=0;e<r.length;e++)r[e].to<=a&&r.splice(e--,1)}let d=n.finish();return new j_(d,t,F_(d))}}function F_(e,t=null,i=0){let s=null;return e.between(i,1e9,(e,i,{spec:o})=>{if(!(t&&o.diagnostics.indexOf(t)<0))if(s){if(o.diagnostics.indexOf(s.diagnostic)<0)return!1;s=new U_(s.from,i,s.diagnostic)}else s=new U_(e,i,t||o.diagnostics[0])}),s}function q_(e,t){let i=t.pos,s=t.end||i,o=e.state.facet(ow).hideOn(e,i,s);if(null!=o)return o;let n=e.startState.doc.lineAt(t.pos);return!(!e.effects.some(e=>e.is(X_))&&!e.changes.touchesRange(n.from,Math.max(n.to,s)))}function Q_(e,t){return e.field(J_,!1)?t:t.concat(or.appendConfig.of(Ow))}function Y_(e,t){return{effects:Q_(e,[X_.of(t)])}}const X_=or.define(),K_=or.define(),Z_=or.define(),J_=Bn.define({create:()=>new j_(ka.none,null,null),update(e,t){if(t.docChanged&&e.diagnostics.size){let i=e.diagnostics.map(t.changes),s=null,o=e.panel;if(e.selected){let o=t.changes.mapPos(e.selected.from,1);s=F_(i,e.selected.diagnostic,o)||F_(i,null,o)}!i.size&&o&&t.state.facet(ow).autoPanel&&(o=null),e=new j_(i,o,s)}for(let i of t.effects)if(i.is(X_)){let s=t.state.facet(ow).autoPanel?i.value.length?cw.open:null:e.panel;e=j_.init(i.value,s,t.state)}else i.is(K_)?e=new j_(e.diagnostics,i.value?cw.open:null,e.selected):i.is(Z_)&&(e=new j_(e.diagnostics,e.panel,i.value));return e},provide:e=>[ju.from(e,e=>e.panel),iu.decorations.from(e,e=>e.diagnostics)]}),ew=ka.mark({class:"cm-lintRange cm-lintRange-active"});function tw(e,t,i){let s,{diagnostics:o}=e.state.field(J_),n=-1,r=-1;o.between(t-(i<0?1:0),t+(i>0?1:0),(e,o,{spec:a})=>{if(t>=e&&t<=o&&(e==o||(t>e||i>0)&&(t<o||i<0)))return s=a.diagnostics,n=e,r=o,!1});let a=e.state.facet(ow).tooltipFilter;return s&&a&&(s=a(s,e.state)),s?{pos:n,end:r,above:!0,create:()=>({dom:iw(e,s)})}:null}function iw(e,t){return ta("ul",{class:"cm-tooltip-lint"},t.map(t=>aw(e,t,!1)))}const sw=e=>{let t=e.state.field(J_,!1);return!(!t||!t.panel)&&(e.dispatch({effects:K_.of(!1)}),!0)},ow=Mn.define({combine:e=>({sources:e.map(e=>e.source).filter(e=>null!=e),...wr(e.map(e=>e.config),{delay:750,markerFilter:null,tooltipFilter:null,needsRefresh:null,hideOn:()=>null},{delay:Math.max,markerFilter:nw,tooltipFilter:nw,needsRefresh:(e,t)=>e?t?i=>e(i)||t(i):e:t,hideOn:(e,t)=>e?t?(i,s,o)=>e(i,s,o)||t(i,s,o):e:t,autoPanel:(e,t)=>e||t})})});function nw(e,t){return e?t?(i,s)=>t(e(i,s),s):e:t}function rw(e){let t=[];if(e)e:for(let{name:i}of e){for(let e=0;e<i.length;e++){let s=i[e];if(/[a-zA-Z]/.test(s)&&!t.some(e=>e.toLowerCase()==s.toLowerCase())){t.push(s);continue e}}t.push("")}return t}function aw(e,t,i){var s;let o=i?rw(t.actions):[];return ta("li",{class:"cm-diagnostic cm-diagnostic-"+t.severity},ta("span",{class:"cm-diagnosticText"},t.renderMessage?t.renderMessage(e):t.message),null===(s=t.actions)||void 0===s?void 0:s.map((i,s)=>{let n=!1,r=s=>{if(s.preventDefault(),n)return;n=!0;let o=F_(e.state.field(J_).diagnostics,t);o&&i.apply(e,o.from,o.to)},{name:a}=i,l=o[s]?a.indexOf(o[s]):-1,h=l<0?a:[a.slice(0,l),ta("u",a.slice(l,l+1)),a.slice(l+1)];return ta("button",{type:"button",class:"cm-diagnosticAction"+(i.markClass?" "+i.markClass:""),onclick:r,onmousedown:r,"aria-label":` Action: ${a}${l<0?"":` (access key "${o[s]})"`}.`},h)}),t.source&&ta("div",{class:"cm-diagnosticSource"},t.source))}class lw extends ya{constructor(e){super(),this.sev=e}eq(e){return e.sev==this.sev}toDOM(){return ta("span",{class:"cm-lintPoint cm-lintPoint-"+this.sev})}}class hw{constructor(e,t){this.diagnostic=t,this.id="item_"+Math.floor(4294967295*Math.random()).toString(16),this.dom=aw(e,t,!0),this.dom.id=this.id,this.dom.setAttribute("role","option")}}class cw{constructor(e){this.view=e,this.items=[];this.list=ta("ul",{tabIndex:0,role:"listbox","aria-label":this.view.state.phrase("Diagnostics"),onkeydown:t=>{if(!(t.ctrlKey||t.altKey||t.metaKey)){if(27==t.keyCode)sw(this.view),this.view.focus();else if(38==t.keyCode||33==t.keyCode)this.moveSelection((this.selectedIndex-1+this.items.length)%this.items.length);else if(40==t.keyCode||34==t.keyCode)this.moveSelection((this.selectedIndex+1)%this.items.length);else if(36==t.keyCode)this.moveSelection(0);else if(35==t.keyCode)this.moveSelection(this.items.length-1);else if(13==t.keyCode)this.view.focus();else{if(!(t.keyCode>=65&&t.keyCode<=90&&this.selectedIndex>=0))return;{let{diagnostic:i}=this.items[this.selectedIndex],s=rw(i.actions);for(let o=0;o<s.length;o++)if(s[o].toUpperCase().charCodeAt(0)==t.keyCode){let t=F_(this.view.state.field(J_).diagnostics,i);t&&i.actions[o].apply(e,t.from,t.to)}}}t.preventDefault()}},onclick:e=>{for(let t=0;t<this.items.length;t++)this.items[t].dom.contains(e.target)&&this.moveSelection(t)}}),this.dom=ta("div",{class:"cm-panel-lint"},this.list,ta("button",{type:"button",name:"close","aria-label":this.view.state.phrase("close"),onclick:()=>sw(this.view)},"×")),this.update()}get selectedIndex(){let e=this.view.state.field(J_).selected;if(!e)return-1;for(let t=0;t<this.items.length;t++)if(this.items[t].diagnostic==e.diagnostic)return t;return-1}update(){let{diagnostics:e,selected:t}=this.view.state.field(J_),i=0,s=!1,o=null,n=new Set;for(e.between(0,this.view.state.doc.length,(e,r,{spec:a})=>{for(let e of a.diagnostics){if(n.has(e))continue;n.add(e);let r,a=-1;for(let t=i;t<this.items.length;t++)if(this.items[t].diagnostic==e){a=t;break}a<0?(r=new hw(this.view,e),this.items.splice(i,0,r),s=!0):(r=this.items[a],a>i&&(this.items.splice(i,a-i),s=!0)),t&&r.diagnostic==t.diagnostic?r.dom.hasAttribute("aria-selected")||(r.dom.setAttribute("aria-selected","true"),o=r):r.dom.hasAttribute("aria-selected")&&r.dom.removeAttribute("aria-selected"),i++}});i<this.items.length&&!(1==this.items.length&&this.items[0].diagnostic.from<0);)s=!0,this.items.pop();0==this.items.length&&(this.items.push(new hw(this.view,{from:-1,to:-1,severity:"info",message:this.view.state.phrase("No diagnostics")})),s=!0),o?(this.list.setAttribute("aria-activedescendant",o.id),this.view.requestMeasure({key:this,read:()=>({sel:o.dom.getBoundingClientRect(),panel:this.list.getBoundingClientRect()}),write:({sel:e,panel:t})=>{let i=t.height/this.list.offsetHeight;e.top<t.top?this.list.scrollTop-=(t.top-e.top)/i:e.bottom>t.bottom&&(this.list.scrollTop+=(e.bottom-t.bottom)/i)}})):this.selectedIndex<0&&this.list.removeAttribute("aria-activedescendant"),s&&this.sync()}sync(){let e=this.list.firstChild;function t(){let t=e;e=t.nextSibling,t.remove()}for(let i of this.items)if(i.dom.parentNode==this.list){for(;e!=i.dom;)t();e=i.dom.nextSibling}else this.list.insertBefore(i.dom,e);for(;e;)t()}moveSelection(e){if(this.selectedIndex<0)return;let t=F_(this.view.state.field(J_).diagnostics,this.items[e].diagnostic);t&&this.view.dispatch({selection:{anchor:t.from,head:t.to},scrollIntoView:!0,effects:Z_.of(t)})}static open(e){return new cw(e)}}function dw(e,t='viewBox="0 0 40 40"'){return`url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${t}>${encodeURIComponent(e)}</svg>')`}function uw(e){return dw(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${e}" fill="none" stroke-width=".7"/>`,'width="6" height="3"')}const fw=iu.baseTheme({".cm-diagnostic":{padding:"3px 6px 3px 8px",marginLeft:"-1px",display:"block",whiteSpace:"pre-wrap"},".cm-diagnostic-error":{borderLeft:"5px solid #d11"},".cm-diagnostic-warning":{borderLeft:"5px solid orange"},".cm-diagnostic-info":{borderLeft:"5px solid #999"},".cm-diagnostic-hint":{borderLeft:"5px solid #66d"},".cm-diagnosticAction":{font:"inherit",border:"none",padding:"2px 4px",backgroundColor:"#444",color:"white",borderRadius:"3px",marginLeft:"8px",cursor:"pointer"},".cm-diagnosticSource":{fontSize:"70%",opacity:.7},".cm-lintRange":{backgroundPosition:"left bottom",backgroundRepeat:"repeat-x",paddingBottom:"0.7px"},".cm-lintRange-error":{backgroundImage:uw("#f11")},".cm-lintRange-warning":{backgroundImage:uw("orange")},".cm-lintRange-info":{backgroundImage:uw("#999")},".cm-lintRange-hint":{backgroundImage:uw("#66d")},".cm-lintRange-active":{backgroundColor:"#ffdd9980"},".cm-tooltip-lint":{padding:0,margin:0},".cm-lintPoint":{position:"relative","&:after":{content:'""',position:"absolute",bottom:0,left:"-2px",borderLeft:"3px solid transparent",borderRight:"3px solid transparent",borderBottom:"4px solid #d11"}},".cm-lintPoint-warning":{"&:after":{borderBottomColor:"orange"}},".cm-lintPoint-info":{"&:after":{borderBottomColor:"#999"}},".cm-lintPoint-hint":{"&:after":{borderBottomColor:"#66d"}},".cm-panel.cm-panel-lint":{position:"relative","& ul":{maxHeight:"100px",overflowY:"auto","& [aria-selected]":{backgroundColor:"#ddd","& u":{textDecoration:"underline"}},"&:focus [aria-selected]":{background_fallback:"#bdf",backgroundColor:"Highlight",color_fallback:"white",color:"HighlightText"},"& u":{textDecoration:"none"},padding:0,margin:0},"& [name=close]":{position:"absolute",top:"0",right:"2px",background:"inherit",border:"none",font:"inherit",padding:0,margin:0}},"&dark .cm-lintRange-active":{backgroundColor:"#86714a80"},"&dark .cm-panel.cm-panel-lint ul":{"& [aria-selected]":{backgroundColor:"#2e343e"}}});function pw(e){return"error"==e?4:"warning"==e?3:"info"==e?2:1}function gw(e){let t="hint",i=1;for(let s of e){let e=pw(s.severity);e>i&&(i=e,t=s.severity)}return t}class mw extends Ku{constructor(e){super(),this.diagnostics=e,this.severity=gw(e)}toDOM(e){let t=document.createElement("div");t.className="cm-lint-marker cm-lint-marker-"+this.severity;let i=this.diagnostics,s=e.state.facet(Aw).tooltipFilter;return s&&(i=s(i,e.state)),i.length&&(t.onmouseover=()=>bw(e,t,i)),t}}function vw(e,t){let i=s=>{let o=t.getBoundingClientRect();if(!(s.clientX>o.left-10&&s.clientX<o.right+10&&s.clientY>o.top-10&&s.clientY<o.bottom+10)){for(let e=s.target;e;e=e.parentNode)if(1==e.nodeType&&e.classList.contains("cm-tooltip-lint"))return;window.removeEventListener("mousemove",i),e.state.field(kw)&&e.dispatch({effects:xw.of(null)})}};window.addEventListener("mousemove",i)}function bw(e,t,i){function s(){let s=e.elementAtHeight(t.getBoundingClientRect().top+5-e.documentTop);e.coordsAtPos(s.from)&&e.dispatch({effects:xw.of({pos:s.from,above:!1,clip:!1,create:()=>({dom:iw(e,i),getCoords:()=>t.getBoundingClientRect()})})}),t.onmouseout=t.onmousemove=null,vw(e,t)}let{hoverTime:o}=e.state.facet(Aw),n=setTimeout(s,o);t.onmouseout=()=>{clearTimeout(n),t.onmouseout=t.onmousemove=null},t.onmousemove=()=>{clearTimeout(n),n=setTimeout(s,o)}}function _w(e,t){let i=Object.create(null);for(let s of t){let t=e.lineAt(s.from);(i[t.from]||(i[t.from]=[])).push(s)}let s=[];for(let e in i)s.push(new mw(i[e]).range(+e));return Or.of(s,!0)}const ww=sf({class:"cm-gutter-lint",markers:e=>e.state.field(yw),widgetMarker:(e,t,i)=>{let s=[];return e.state.field(yw).between(i.from,i.to,(e,t,o)=>{e>i.from&&e<i.to&&s.push(...o.diagnostics)}),s.length?new mw(s):null}}),yw=Bn.define({create:()=>Or.empty,update(e,t){e=e.map(t.changes);let i=t.state.facet(Aw).markerFilter;for(let s of t.effects)if(s.is(X_)){let o=s.value;i&&(o=i(o||[],t.state)),e=_w(t.state.doc,o.slice(0))}return e}}),xw=or.define(),kw=Bn.define({create:()=>null,update:(e,t)=>(e&&t.docChanged&&(e=q_(t,e)?null:{...e,pos:t.changes.mapPos(e.pos)}),t.effects.reduce((e,t)=>t.is(xw)?t.value:e,e)),provide:e=>Tu.from(e)}),Cw=iu.baseTheme({".cm-gutter-lint":{width:"1.4em","& .cm-gutterElement":{padding:".2em"}},".cm-lint-marker":{width:"1em",height:"1em"},".cm-lint-marker-info":{content:dw('<path fill="#aaf" stroke="#77e" stroke-width="6" stroke-linejoin="round" d="M5 5L35 5L35 35L5 35Z"/>')},".cm-lint-marker-warning":{content:dw('<path fill="#fe8" stroke="#fd7" stroke-width="6" stroke-linejoin="round" d="M20 6L37 35L3 35Z"/>')},".cm-lint-marker-error":{content:dw('<circle cx="20" cy="20" r="15" fill="#f87" stroke="#f43" stroke-width="6"/>')}}),Sw=Nu(tw,{hideOn:q_}),Ow=[J_,iu.decorations.compute([J_],e=>{let{selected:t,panel:i}=e.field(J_);return t&&i&&t.from!=t.to?ka.set([ew.range(t.from,t.to)]):ka.none}),Sw,fw],Aw=Mn.define({combine:e=>wr(e,{hoverTime:300,markerFilter:null,tooltipFilter:null})});function Pw(e={}){return[Aw.of(e),yw,ww,Cw,kw]}const Tw="function"==typeof String.prototype.normalize?e=>e.normalize("NFKD"):e=>e;class Mw{constructor(e,t,i=0,s=e.length,o,n){this.test=n,this.value={from:0,to:0,precise:!1},this.done=!1,this.matches=[],this.buffer="",this.bufferPos=0,this.iter=e.iterRange(i,s),this.bufferStart=i,this.normalize=o?e=>o(Tw(e)):Tw,this.query=this.normalize(t)}peek(){if(this.bufferPos==this.buffer.length){if(this.bufferStart+=this.buffer.length,this.iter.next(),this.iter.done)return-1;this.bufferPos=0,this.buffer=this.iter.value}return fn(this.buffer,this.bufferPos)}next(){for(;this.matches.length;)this.matches.pop();return this.nextOverlapping()}nextOverlapping(){for(;;){let e=this.peek();if(e<0)return this.done=!0,this;let t=pn(e),i=this.bufferStart+this.bufferPos;this.bufferPos+=gn(e);let s=this.normalize(t);if(s.length)for(let e=0,o=i,n=!0;;e++){let i=s.charCodeAt(e),r=this.match(i,o,n,this.bufferPos+this.bufferStart,e==s.length-1);if(r)return this.value=r,this;if(e==s.length-1)break;n&&e<t.length&&t.charCodeAt(e)==i?o++:n=!1}}}match(e,t,i,s,o){let n=null;for(let t=0;t<this.matches.length;){let i=this.matches[t],r=!1;this.query.charCodeAt(i.index)==e&&(i.index==this.query.length-1?n={from:i.from,to:s,precise:o&&i.precise}:(i.index++,r=!0)),r?t++:this.matches.splice(t,1)}return this.query.charCodeAt(0)==e&&(1==this.query.length?n={from:t,to:s,precise:i&&o}:this.matches.push({from:t,index:1,precise:i})),n&&this.test&&!this.test(n.from,n.to,this.buffer,this.bufferStart)&&(n=null),n}}"undefined"!=typeof Symbol&&(Mw.prototype[Symbol.iterator]=function(){return this});const $w={from:-1,to:-1,match:/.*/.exec(""),precise:!0},Iw="gm"+(null==/x/.unicode?"":"u");class Rw{constructor(e,t,i,s=0,o=e.length){if(this.text=e,this.to=o,this.curLine="",this.done=!1,this.value=$w,/\\[sWDnr]|\n|\r|\[\^/.test(t))return new Lw(e,t,i,s,o);this.re=new RegExp(t,Iw+((null==i?void 0:i.ignoreCase)?"i":"")),this.test=null==i?void 0:i.test,this.iter=e.iter();let n=e.lineAt(s);this.curLineStart=n.from,this.matchPos=Nw(e,s),this.getLine(this.curLineStart)}getLine(e){this.iter.next(e),this.iter.lineBreak?this.curLine="":(this.curLine=this.iter.value,this.curLineStart+this.curLine.length>this.to&&(this.curLine=this.curLine.slice(0,this.to-this.curLineStart)),this.iter.next())}nextLine(){this.curLineStart=this.curLineStart+this.curLine.length+1,this.curLineStart>this.to?this.curLine="":this.getLine(0)}next(){for(let e=this.matchPos-this.curLineStart;;){this.re.lastIndex=e;let t=this.matchPos<=this.to&&this.re.exec(this.curLine);if(t){let i=this.curLineStart+t.index,s=i+t[0].length;if(this.matchPos=Nw(this.text,s+(i==s?1:0)),i==this.curLineStart+this.curLine.length&&this.nextLine(),(i<s||i>this.value.to)&&(!this.test||this.test(i,s,t)))return this.value={from:i,to:s,precise:!0,match:t},this;e=this.matchPos-this.curLineStart}else{if(!(this.curLineStart+this.curLine.length<this.to))return this.done=!0,this;this.nextLine(),e=0}}}}const Ew=new WeakMap;class Dw{constructor(e,t){this.from=e,this.text=t}get to(){return this.from+this.text.length}static get(e,t,i){let s=Ew.get(e);if(!s||s.from>=i||s.to<=t){let s=new Dw(t,e.sliceString(t,i));return Ew.set(e,s),s}if(s.from==t&&s.to==i)return s;let{text:o,from:n}=s;return n>t&&(o=e.sliceString(t,n)+o,n=t),s.to<i&&(o+=e.sliceString(s.to,i)),Ew.set(e,new Dw(n,o)),new Dw(t,o.slice(t-n,i-n))}}class Lw{constructor(e,t,i,s,o){this.text=e,this.to=o,this.done=!1,this.value=$w,this.matchPos=Nw(e,s),this.re=new RegExp(t,Iw+((null==i?void 0:i.ignoreCase)?"i":"")),this.test=null==i?void 0:i.test,this.flat=Dw.get(e,s,this.chunkEnd(s+5e3))}chunkEnd(e){return e>=this.to?this.to:this.text.lineAt(e).to}next(){for(;;){let e=this.re.lastIndex=this.matchPos-this.flat.from,t=this.re.exec(this.flat.text);if(t&&!t[0]&&t.index==e&&(this.re.lastIndex=e+1,t=this.re.exec(this.flat.text)),t){let e=this.flat.from+t.index,i=e+t[0].length;if((this.flat.to>=this.to||t.index+t[0].length<=this.flat.text.length-10)&&(!this.test||this.test(e,i,t)))return this.value={from:e,to:i,precise:!0,match:t},this.matchPos=Nw(this.text,i+(e==i?1:0)),this}if(this.flat.to==this.to)return this.done=!0,this;this.flat=Dw.get(this.text,this.flat.from,this.chunkEnd(this.flat.from+2*this.flat.text.length))}}}function Bw(e){try{return new RegExp(e,Iw),!0}catch(e){return!1}}function Nw(e,t){if(t>=e.length)return t;let i,s=e.lineAt(t);for(;t<s.to&&(i=s.text.charCodeAt(t-s.from))>=56320&&i<57344;)t++;return t}"undefined"!=typeof Symbol&&(Rw.prototype[Symbol.iterator]=Lw.prototype[Symbol.iterator]=function(){return this});const zw=e=>{let{state:t}=e,i=String(t.doc.lineAt(e.state.selection.main.head).number),{close:s,result:o}=Fu(e,{label:t.phrase("Go to line"),input:{type:"text",name:"line",value:i},focus:!0,submitLabel:t.phrase("go")});return o.then(i=>{let o=i&&/^([+-])?(\d+)?(:\d+)?(%)?$/.exec(i.elements.line.value);if(!o)return void e.dispatch({effects:s});let n=t.doc.lineAt(t.selection.main.head),[,r,a,l,h]=o,c=l?+l.slice(1):0,d=a?+a:n.number;if(a&&h){let e=d/100;r&&(e=e*("-"==r?-1:1)+n.number/t.doc.lines),d=Math.round(t.doc.lines*e)}else a&&r&&(d=d*("-"==r?-1:1)+n.number);let u=t.doc.line(Math.max(1,Math.min(t.doc.lines,d))),f=An.cursor(u.from+Math.max(0,Math.min(c,u.length)));e.dispatch({effects:[s,iu.scrollIntoView(f.from,{y:"center"})],selection:f})}),!0},Hw=({state:e,dispatch:t})=>{let{selection:i}=e,s=An.create(i.ranges.map(t=>e.wordAt(t.head)||An.cursor(t.head)),i.mainIndex);return!s.eq(i)&&(t(e.update({selection:s})),!0)};function Vw(e,t){let{main:i,ranges:s}=e.selection,o=e.wordAt(i.head),n=o&&o.from==i.from&&o.to==i.to;for(let i=!1,o=new Mw(e.doc,t,s[s.length-1].to);;){if(o.next(),!o.done){if(i&&s.some(e=>e.from==o.value.from))continue;if(n){let t=e.wordAt(o.value.from);if(!t||t.from!=o.value.from||t.to!=o.value.to)continue}return o.value}if(i)return null;o=new Mw(e.doc,t,0,Math.max(0,s[s.length-1].from-1)),i=!0}}const Gw=({state:e,dispatch:t})=>{let{ranges:i}=e.selection;if(i.some(e=>e.from===e.to))return Hw({state:e,dispatch:t});let s=e.sliceDoc(i[0].from,i[0].to);if(e.selection.ranges.some(t=>e.sliceDoc(t.from,t.to)!=s))return!1;let o=Vw(e,s);return!!o&&(t(e.update({selection:e.selection.addRange(An.range(o.from,o.to),!1),effects:iu.scrollIntoView(o.to)})),!0)},Ww=Mn.define({combine:e=>wr(e,{top:!1,caseSensitive:!1,literal:!1,regexp:!1,wholeWord:!1,createPanel:e=>new ky(e),scrollToMatch:e=>iu.scrollIntoView(e)})});class Uw{constructor(e){this.search=e.search,this.caseSensitive=!!e.caseSensitive,this.literal=!!e.literal,this.regexp=!!e.regexp,this.replace=e.replace||"",this.valid=!!this.search&&(!this.regexp||Bw(this.search)),this.unquoted=this.unquote(this.search),this.wholeWord=!!e.wholeWord,this.test=e.test}unquote(e){return this.literal?e:e.replace(/\\([nrt\\])/g,(e,t)=>"n"==t?"\n":"r"==t?"\r":"t"==t?"\t":"\\")}eq(e){return this.search==e.search&&this.replace==e.replace&&this.caseSensitive==e.caseSensitive&&this.regexp==e.regexp&&this.wholeWord==e.wholeWord&&this.test==e.test}create(){return this.regexp?new ty(this):new Yw(this)}getCursor(e,t=0,i){let s=e.doc?e:_r.create({doc:e});return null==i&&(i=s.doc.length),this.regexp?Kw(this,s,t,i):qw(this,s,t,i)}}class jw{constructor(e){this.spec=e}}function Fw(e,t,i){return(s,o,n,r)=>{if(i&&!i(s,o,n,r))return!1;let a=s>=r&&o<=r+n.length?n.slice(s-r,o-r):t.doc.sliceString(s,o);return e(a,t,s,o)}}function qw(e,t,i,s){let o;return e.wholeWord&&(o=Qw(t.doc,t.charCategorizer(t.selection.main.head))),e.test&&(o=Fw(e.test,t,o)),new Mw(t.doc,e.unquoted,i,s,e.caseSensitive?void 0:e=>e.toLowerCase(),o)}function Qw(e,t){return(i,s,o,n)=>((n>i||n+o.length<s)&&(n=Math.max(0,i-2),o=e.sliceString(n,Math.min(e.length,s+2))),!(t(Zw(o,i-n))==pr.Word&&t(Jw(o,i-n))==pr.Word||t(Jw(o,s-n))==pr.Word&&t(Zw(o,s-n))==pr.Word))}class Yw extends jw{constructor(e){super(e)}nextMatch(e,t,i){let s=qw(this.spec,e,i,e.doc.length).nextOverlapping();if(s.done){let i=Math.min(e.doc.length,t+this.spec.unquoted.length);s=qw(this.spec,e,0,i).nextOverlapping()}return s.done||s.value.from==t&&s.value.to==i?null:s.value}prevMatchInRange(e,t,i){for(let s=i;;){let i=Math.max(t,s-1e4-this.spec.unquoted.length),o=qw(this.spec,e,i,s),n=null;for(;!o.nextOverlapping().done;)n=o.value;if(n)return n;if(i==t)return null;s-=1e4}}prevMatch(e,t,i){let s=this.prevMatchInRange(e,0,t);return s||(s=this.prevMatchInRange(e,Math.max(0,i-this.spec.unquoted.length),e.doc.length)),!s||s.from==t&&s.to==i?null:s}getReplacement(e){return this.spec.unquote(this.spec.replace)}matchAll(e,t){let i=qw(this.spec,e,0,e.doc.length),s=[];for(;!i.next().done;){if(s.length>=t)return null;s.push(i.value)}return s}highlight(e,t,i,s){let o=qw(this.spec,e,Math.max(0,t-this.spec.unquoted.length),Math.min(i+this.spec.unquoted.length,e.doc.length));for(;!o.next().done;)s(o.value.from,o.value.to)}}function Xw(e,t,i){return(s,o,n)=>(!i||i(s,o,n))&&e(n[0],t,s,o)}function Kw(e,t,i,s){let o;return e.wholeWord&&(o=ey(t.charCategorizer(t.selection.main.head))),e.test&&(o=Xw(e.test,t,o)),new Rw(t.doc,e.search,{ignoreCase:!e.caseSensitive,test:o},i,s)}function Zw(e,t){return e.slice(cn(e,t,!1),t)}function Jw(e,t){return e.slice(t,cn(e,t))}function ey(e){return(t,i,s)=>!s[0].length||(e(Zw(s.input,s.index))!=pr.Word||e(Jw(s.input,s.index))!=pr.Word)&&(e(Jw(s.input,s.index+s[0].length))!=pr.Word||e(Zw(s.input,s.index+s[0].length))!=pr.Word)}class ty extends jw{nextMatch(e,t,i){let s=Kw(this.spec,e,i,e.doc.length).next();return s.done&&(s=Kw(this.spec,e,0,t).next()),s.done?null:s.value}prevMatchInRange(e,t,i){for(let s=1;;s++){let o=Math.max(t,i-1e4*s),n=Kw(this.spec,e,o,i),r=null;for(;!n.next().done;)r=n.value;if(r&&(o==t||r.from>o+10))return r;if(o==t)return null}}prevMatch(e,t,i){return this.prevMatchInRange(e,0,t)||this.prevMatchInRange(e,i,e.doc.length)}getReplacement(e){return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g,(t,i)=>{if("&"==i)return e.match[0];if("$"==i)return"$";for(let t=i.length;t>0;t--){let s=+i.slice(0,t);if(s>0&&s<e.match.length)return e.match[s]+i.slice(t)}return t})}matchAll(e,t){let i=Kw(this.spec,e,0,e.doc.length),s=[];for(;!i.next().done;){if(s.length>=t)return null;s.push(i.value)}return s}highlight(e,t,i,s){let o=Kw(this.spec,e,Math.max(0,t-250),Math.min(i+250,e.doc.length));for(;!o.next().done;)s(o.value.from,o.value.to)}}const iy=or.define(),sy=or.define(),oy=Bn.define({create:e=>new ny(vy(e).create(),null),update(e,t){for(let i of t.effects)i.is(iy)?e=new ny(i.value.create(),e.panel):i.is(sy)&&(e=new ny(e.query,i.value?my:null));return e},provide:e=>ju.from(e,e=>e.panel)});class ny{constructor(e,t){this.query=e,this.panel=t}}const ry=ka.mark({class:"cm-searchMatch"}),ay=ka.mark({class:"cm-searchMatch cm-searchMatch-selected"}),ly=ql.fromClass(class{constructor(e){this.view=e,this.decorations=this.highlight(e.state.field(oy))}update(e){let t=e.state.field(oy);(t!=e.startState.field(oy)||e.docChanged||e.selectionSet||e.viewportChanged)&&(this.decorations=this.highlight(t))}highlight({query:e,panel:t}){if(!t||!e.spec.valid)return ka.none;let{view:i}=this,s=new Pr;for(let t=0,o=i.visibleRanges,n=o.length;t<n;t++){let{from:r,to:a}=o[t];for(;t<n-1&&a>o[t+1].from-500;)a=o[++t].to;e.highlight(i.state,r,a,(e,t)=>{let o=i.state.selection.ranges.some(i=>i.from==e&&i.to==t);s.add(e,t,o?ay:ry)})}return s.finish()}},{decorations:e=>e.decorations});function hy(e){return t=>{let i=t.state.field(oy,!1);return i&&i.query.spec.valid?e(t,i):wy(t)}}const cy=hy((e,{query:t})=>{let{to:i}=e.state.selection.main,s=t.nextMatch(e.state,i,i);if(!s)return!1;let o=An.single(s.from,s.to),n=e.state.facet(Ww);return e.dispatch({selection:o,effects:[Ay(e,s),n.scrollToMatch(o.main,e)],userEvent:"select.search"}),_y(e),!0}),dy=hy((e,{query:t})=>{let{state:i}=e,{from:s}=i.selection.main,o=t.prevMatch(i,s,s);if(!o)return!1;let n=An.single(o.from,o.to),r=e.state.facet(Ww);return e.dispatch({selection:n,effects:[Ay(e,o),r.scrollToMatch(n.main,e)],userEvent:"select.search"}),_y(e),!0}),uy=hy((e,{query:t})=>{let i=t.matchAll(e.state,1e3);return!(!i||!i.length)&&(e.dispatch({selection:An.create(i.map(e=>An.range(e.from,e.to))),userEvent:"select.search.matches"}),!0)}),fy=({state:e,dispatch:t})=>{let i=e.selection;if(i.ranges.length>1||i.main.empty)return!1;let{from:s,to:o}=i.main,n=[],r=0;for(let t=new Mw(e.doc,e.sliceDoc(s,o));!t.next().done;){if(n.length>1e3)return!1;t.value.from==s&&(r=n.length),n.push(An.range(t.value.from,t.value.to))}return t(e.update({selection:An.create(n,r),userEvent:"select.search.matches"})),!0},py=hy((e,{query:t})=>{let{state:i}=e,{from:s,to:o}=i.selection.main;if(i.readOnly)return!1;let n=t.nextMatch(i,s,s);if(!n)return!1;let r,a,l=n,h=[],c=[];l.precise?l.from==s&&l.to==o&&(a=i.toText(t.getReplacement(l)),h.push({from:l.from,to:l.to,insert:a}),l=t.nextMatch(i,l.from,l.to),c.push(iu.announce.of(i.phrase("replaced match on line $",i.doc.lineAt(s).number)+"."))):l=t.nextMatch(i,l.from,l.to);let d=e.state.changes(h);return l&&(r=An.single(l.from,l.to).map(d),c.push(Ay(e,l)),c.push(i.facet(Ww).scrollToMatch(r.main,e))),e.dispatch({changes:d,selection:r,effects:c,userEvent:"input.replace"}),!0}),gy=hy((e,{query:t})=>{if(e.state.readOnly)return!1;let i=[];for(let s of t.matchAll(e.state,1e9)){let{from:e,to:o,precise:n}=s;n&&i.push({from:e,to:o,insert:t.getReplacement(s)})}if(!i.length)return!1;let s=e.state.phrase("replaced $ matches",i.length)+".";return e.dispatch({changes:i,effects:iu.announce.of(s),userEvent:"input.replace.all"}),!0});function my(e){return e.state.facet(Ww).createPanel(e)}function vy(e,t){var i,s,o,n,r;let a=e.selection.main,l=a.empty||a.to>a.from+100?"":e.sliceDoc(a.from,a.to);if(t&&!l)return t;let h=e.facet(Ww);return new Uw({search:(null!==(i=null==t?void 0:t.literal)&&void 0!==i?i:h.literal)?l:l.replace(/\n/g,"\\n"),caseSensitive:null!==(s=null==t?void 0:t.caseSensitive)&&void 0!==s?s:h.caseSensitive,literal:null!==(o=null==t?void 0:t.literal)&&void 0!==o?o:h.literal,regexp:null!==(n=null==t?void 0:t.regexp)&&void 0!==n?n:h.regexp,wholeWord:null!==(r=null==t?void 0:t.wholeWord)&&void 0!==r?r:h.wholeWord})}function by(e){let t=Vu(e,my);return t&&t.dom.querySelector("[main-field]")}function _y(e){let t=by(e);t&&t==e.root.activeElement&&t.select()}const wy=e=>{let t=e.state.field(oy,!1);if(t&&t.panel){let i=by(e);if(i&&i!=e.root.activeElement){let s=vy(e.state,t.query.spec);s.valid&&e.dispatch({effects:iy.of(s)}),i.focus(),i.select()}}else e.dispatch({effects:[sy.of(!0),t?iy.of(vy(e.state,t.query.spec)):or.appendConfig.of(Ty)]});return!0},yy=e=>{let t=e.state.field(oy,!1);if(!t||!t.panel)return!1;let i=Vu(e,my);return i&&i.dom.contains(e.root.activeElement)&&e.focus(),e.dispatch({effects:sy.of(!1)}),!0},xy=[{key:"Mod-f",run:wy,scope:"editor search-panel"},{key:"F3",run:cy,shift:dy,scope:"editor search-panel",preventDefault:!0},{key:"Mod-g",run:cy,shift:dy,scope:"editor search-panel",preventDefault:!0},{key:"Escape",run:yy,scope:"editor search-panel"},{key:"Mod-Shift-l",run:fy},{key:"Mod-Alt-g",run:zw},{key:"Mod-d",run:Gw,preventDefault:!0}];class ky{constructor(e){this.view=e;let t=this.query=e.state.field(oy).query.spec;function i(e,t,i){return ta("button",{class:"cm-button",name:e,onclick:t,type:"button"},i)}this.commit=this.commit.bind(this),this.searchField=ta("input",{value:t.search,placeholder:Cy(e,"Find"),"aria-label":Cy(e,"Find"),class:"cm-textfield",name:"search",form:"","main-field":"true",onchange:this.commit,onkeyup:this.commit}),this.replaceField=ta("input",{value:t.replace,placeholder:Cy(e,"Replace"),"aria-label":Cy(e,"Replace"),class:"cm-textfield",name:"replace",form:"",onchange:this.commit,onkeyup:this.commit}),this.caseField=ta("input",{type:"checkbox",name:"case",form:"",checked:t.caseSensitive,onchange:this.commit}),this.reField=ta("input",{type:"checkbox",name:"re",form:"",checked:t.regexp,onchange:this.commit}),this.wordField=ta("input",{type:"checkbox",name:"word",form:"",checked:t.wholeWord,onchange:this.commit}),this.dom=ta("div",{onkeydown:e=>this.keydown(e),class:"cm-search"},[this.searchField,i("next",()=>cy(e),[Cy(e,"next")]),i("prev",()=>dy(e),[Cy(e,"previous")]),i("select",()=>uy(e),[Cy(e,"all")]),ta("label",null,[this.caseField,Cy(e,"match case")]),ta("label",null,[this.reField,Cy(e,"regexp")]),ta("label",null,[this.wordField,Cy(e,"by word")]),...e.state.readOnly?[]:[ta("br"),this.replaceField,i("replace",()=>py(e),[Cy(e,"replace")]),i("replaceAll",()=>gy(e),[Cy(e,"replace all")])],ta("button",{name:"close",onclick:()=>yy(e),"aria-label":Cy(e,"close"),type:"button"},["×"])])}commit(){let e=new Uw({search:this.searchField.value,caseSensitive:this.caseField.checked,regexp:this.reField.checked,wholeWord:this.wordField.checked,replace:this.replaceField.value});e.eq(this.query)||(this.query=e,this.view.dispatch({effects:iy.of(e)}))}keydown(e){pu(this.view,e,"search-panel")?e.preventDefault():13==e.keyCode&&e.target==this.searchField?(e.preventDefault(),(e.shiftKey?dy:cy)(this.view)):13==e.keyCode&&e.target==this.replaceField&&(e.preventDefault(),py(this.view))}update(e){for(let t of e.transactions)for(let e of t.effects)e.is(iy)&&!e.value.eq(this.query)&&this.setQuery(e.value)}setQuery(e){this.query=e,this.searchField.value=e.search,this.replaceField.value=e.replace,this.caseField.checked=e.caseSensitive,this.reField.checked=e.regexp,this.wordField.checked=e.wholeWord}mount(){this.searchField.select()}get pos(){return 80}get top(){return this.view.state.facet(Ww).top}}function Cy(e,t){return e.state.phrase(t)}const Sy=30,Oy=/[\s\.,:;?!]/;function Ay(e,{from:t,to:i}){let s=e.state.doc.lineAt(t),o=e.state.doc.lineAt(i).to,n=Math.max(s.from,t-Sy),r=Math.min(o,i+Sy),a=e.state.sliceDoc(n,r);if(n!=s.from)for(let e=0;e<Sy;e++)if(!Oy.test(a[e+1])&&Oy.test(a[e])){a=a.slice(e);break}if(r!=o)for(let e=a.length-1;e>a.length-Sy;e--)if(!Oy.test(a[e-1])&&Oy.test(a[e])){a=a.slice(0,e);break}return iu.announce.of(`${e.state.phrase("current match")}. ${a} ${e.state.phrase("on line")} ${s.number}.`)}const Py=iu.baseTheme({".cm-panel.cm-search":{padding:"2px 6px 4px",position:"relative","& [name=close]":{position:"absolute",top:"0",right:"4px",backgroundColor:"inherit",border:"none",font:"inherit",padding:0,margin:0},"& input, & button, & label":{margin:".2em .6em .2em 0"},"& input[type=checkbox]":{marginRight:".2em"},"& label":{fontSize:"80%",whiteSpace:"pre"}},"&light .cm-searchMatch":{backgroundColor:"#ffff0054"},"&dark .cm-searchMatch":{backgroundColor:"#00ffff8a"},"&light .cm-searchMatch-selected":{backgroundColor:"#ff6a0054"},"&dark .cm-searchMatch-selected":{backgroundColor:"#ff00ff8a"}}),Ty=[oy,Hn.low(ly),Py];let My=class extends d{constructor(){super(...arguments),this.value="",this.issues=[],this.applyingExternalValue=!1}firstUpdated(){this.editor=new iu({parent:this.editorHost,state:_r.create({doc:this.value,extensions:[_f(),am(),W_(),$g(),Pw(),bg(pg.define([{tag:Mp.propertyName,color:"var(--primary-text-color)",fontWeight:"bold"},{tag:Mp.comment,color:"var(--secondary-text-color)",fontStyle:"italic"},{tag:[Mp.string,Mp.labelName],color:"color-mix(in srgb, var(--primary-text-color) 70%, var(--primary-color))"}])),du.of([...pb,...Om,...xy,gb,{key:"Shift-Alt-f",run:()=>(this.dispatchEvent(new CustomEvent("format-yaml",{bubbles:!0,composed:!0})),!0)}]),iu.lineWrapping,iu.updateListener.of(e=>{e.docChanged&&!this.applyingExternalValue&&this.dispatchEvent(new CustomEvent("yaml-changed",{bubbles:!0,composed:!0,detail:{yaml:e.state.doc.toString()}}))}),iu.theme({"&":{height:"100%",background:"var(--card-background-color)"},".cm-content":{minHeight:"360px",caretColor:"var(--primary-text-color)"},".cm-content, .cm-gutterElement":{fontFamily:"var(--ha-font-family-code, monospace)"},".cm-gutters":{background:"var(--secondary-background-color)",color:"var(--secondary-text-color)",borderRight:"1px solid var(--divider-color)"},".cm-activeLine, .cm-activeLineGutter":{background:"rgba(var(--rgb-primary-color), 0.08)"},".cm-scroller":{color:"var(--primary-text-color)",overflow:"auto"},"&.cm-focused":{outline:"2px solid var(--primary-color)",outlineOffset:"-2px"}})]})}),this.updateDiagnostics()}updated(e){e.has("value")&&this.editor&&this.editor.state.doc.toString()!==this.value&&(this.applyingExternalValue=!0,this.editor.dispatch({changes:{from:0,to:this.editor.state.doc.length,insert:this.value}}),this.applyingExternalValue=!1),e.has("issues")&&this.updateDiagnostics()}revealIssue(e){if(!this.editor||!e.line)return;const t=this.editor.state.doc.line(Math.min(e.line,this.editor.state.doc.lines)),i=Math.min(Math.max((e.column||1)-1,0),t.length);this.editor.dispatch({selection:{anchor:t.from+i},scrollIntoView:!0}),this.editor.focus()}disconnectedCallback(){this.editor?.destroy(),this.editor=void 0,super.disconnectedCallback()}render(){return o`<div class="editor-host" aria-label="YAML configuration editor"></div>`}updateDiagnostics(){if(!this.editor)return;const e=this.issues.map(e=>{let t=0;if(e.line){const i=this.editor.state.doc.line(Math.min(e.line,this.editor.state.doc.lines));t=i.from+Math.min(Math.max((e.column||1)-1,0),i.length)}return{from:t,to:Math.min(t+1,this.editor.state.doc.length),severity:e.severity,message:e.message}});this.editor.dispatch(Y_(this.editor.state,e))}};My.styles=l`
    :host {
      border: 1px solid var(--divider-color);
      border-radius: 10px;
      display: block;
      min-height: 360px;
      overflow: hidden;
    }
    .editor-host {
      height: min(58vh, 680px);
      min-height: 360px;
    }
  `,h([c({attribute:!1})],My.prototype,"value",void 0),h([c({attribute:!1})],My.prototype,"issues",void 0),h([yt(".editor-host")],My.prototype,"editorHost",void 0),My=h([_("sidebar-workbench-yaml-editor")],My);const $y=(e,t)=>null!=e&&null!=t&&t>e,Iy=(e,t=!1)=>Array.isArray(e)?e.map(e=>Iy(e)):e&&"object"==typeof e?Object.fromEntries(Object.entries(e).sort(([e],[i])=>t?0:e.localeCompare(i)).map(([e,t])=>[e,Iy(t,"custom_groups"===e||"bottom_groups"===e)])):e,Ry=e=>JSON.stringify(Iy(e)),Ey=(e,t,i,s,o)=>Ry(e)!==Ry(t)||o&&i!==s;class Dy{constructor(){this._generation=0}begin(){return this._generation+=1,this._unsubscribe?.(),this._unsubscribe=void 0,this._generation}accept(e,t){return e!==this._generation?(t(),!1):(this._unsubscribe=t,!0)}dispose(){this.begin()}}class Ly{constructor(e){this.editorDialog=e}get sidebarConfig(){return this.editorDialog._sidebarConfig}}const By={header_title:"Sidebar title",hide_header_toggle:"Hide header toggle",animation_off:"Disable animations",animation_delay:"Animation delay",accordion_mode:"Accordion mode",text_transformation:"Text style",move_settings_from_fixed:"Move Settings into the sidebar",force_transparent_background:"Transparent background",width:"Sidebar width",default_collapsed:"Initially collapsed groups",pinned_groups:"Pinned groups",uncategorized_items:"Ungrouped items",scroll_hide_header:"Hide header on scroll",notification:"Notification badges",visibility_templates:"Visibility rules",color_config:"Colours and theme"},Ny=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),zy=(e,t)=>{if(Object.is(e,t))return!0;if(Array.isArray(e)&&Array.isArray(t))return e.length===t.length&&e.every((e,i)=>zy(e,t[i]));if(Hy(e)&&Hy(t)){const i=Object.keys(e);return i.length===Object.keys(t).length&&i.every(i=>Ny(t,i)&&zy(e[i],t[i]))}return!1},Hy=e=>null!==e&&"object"==typeof e&&!Array.isArray(e),Vy=e=>Array.isArray(e)&&e.every(e=>"string"==typeof e),Gy=e=>`“${e}”`,Wy=e=>void 0===e?"default":"boolean"==typeof e?e?"On":"Off":Gy(String(e)),Uy=e=>null==e||["string","number","boolean"].includes(typeof e),jy=(e,t,i)=>{const s=e=>Gy(i?.get(e)||e),o=[],n=new Set,r=(e,t,i="changed")=>o.push({key:e,label:t,kind:i}),a=(e,t,i,s,o,n)=>{for(const o of new Set(i))t.includes(o)||r(e,s(o),"added");for(const s of new Set(t))i.includes(s)||r(e,o(s),"removed");n&&!zy(t.filter(e=>i.includes(e)),i.filter(e=>t.includes(e)))&&r(e,n)};for(const i of["hidden_items","bottom_items","bottom_grid_items"]){const o=e[i]??[],r=t[i]??[];if(Vy(o)&&Vy(r))if(n.add(i),"hidden_items"===i)a(i,o,r,e=>`Hide ${s(e)}`,e=>`Show ${s(e)}`);else{const e="bottom_items"===i?"the bottom":"the bottom grid";a(i,o,r,t=>`Place ${s(t)} at ${e}`,t=>`Remove ${s(t)} from ${e}`,`Reorder items at ${e}`)}}const l=["custom_groups","bottom_groups"],h=e=>Hy(e)&&Object.values(e).every(Vy);for(const i of l){const o=e[i]??{},l=t[i]??{};if(!h(o)||!h(l))continue;n.add(i);const c="bottom_groups"===i?" at the bottom":"";for(const e of new Set([...Object.keys(o),...Object.keys(l)]))Ny(o,e)?Ny(l,e)?a(i,o[e],l[e],t=>`Add ${s(t)} to group ${Gy(e)}`,t=>`Remove ${s(t)} from group ${Gy(e)}`,`Reorder items in group ${Gy(e)}`):r(i,`Remove group ${Gy(e)}${c}`,"removed"):r(i,`Add group ${Gy(e)}${c}${l[e].length?` with ${l[e].map(s).join(", ")}`:""}`,"added");const d=Object.keys(o).filter(e=>Ny(l,e)),u=Object.keys(l).filter(e=>Ny(o,e));zy(d,u)||r(i,`Reorder ${"bottom_groups"===i?"bottom groups":"groups"}: ${u.map(Gy).join(" → ")}`)}const c=e.new_items??[],d=t.new_items??[];if(Array.isArray(c)&&Array.isArray(d)&&[...c,...d].every(Hy)){const e=e=>e.url_path||e.title,t=c.map(e),i=d.map(e);if([...t,...i].every(e=>"string"==typeof e)&&new Set(t).size===t.length&&new Set(i).size===i.length){n.add("new_items");for(const[i,o]of c.entries()){const n=d.find(s=>e(s)===t[i]),a=s(o.title||String(t[i]));n?zy(o,n)||r("new_items",o.title!==n.title?`Rename custom item ${a} to ${s(n.title||"")}`:`Update custom item ${a}`):r("new_items",`Remove custom item ${a}`,"removed")}for(const[e,o]of d.entries())t.includes(i[e])||r("new_items",`Add custom item ${s(o.title||String(i[e]))}`,"added");zy(t.filter(e=>i.includes(e)),i.filter(e=>t.includes(e)))||r("new_items","Reorder custom items")}}for(const i of new Set([...Object.keys(e),...Object.keys(t)])){if(n.has(i))continue;const s=e[i],o=t[i];if(zy(s,o))continue;const a=By[i]||i.replaceAll("_"," ").replace(/^./,e=>e.toUpperCase()),l=Ny(e,i)?Ny(t,i)?"changed":"removed":"added";r(i,Uy(s)&&Uy(o)?`${a}: ${Wy(s)} → ${Wy(o)}`:`${a} ${l}`,l)}return o},Fy="sidebar-organizer-editor-draft:v1",qy=(e,t,i)=>`${Fy}:${encodeURIComponent(e)}:${t}:${encodeURIComponent(i)}`;class Qy{constructor(e){this.storage=e||Yy()}read(e,t,i){let s;try{s=this.storage?.getItem(qy(e,t,i))??null}catch{return}if(s)try{const o=JSON.parse(s);if(1!==o.version||o.userId!==e||o.source!==t||o.target!==i||"string"!=typeof o.rawYaml||"number"!=typeof o.timestamp)return;return o}catch{return}}write(e){try{this.storage?.setItem(qy(e.userId,e.source,e.target),JSON.stringify(e))}catch(e){console.warn("Sidebar Organizer could not persist the editor draft.",e)}}clear(e,t,i){try{this.storage?.removeItem(qy(e,t,i))}catch(e){console.warn("Sidebar Organizer could not clear the editor draft.",e)}}}const Yy=()=>{try{return globalThis.localStorage}catch{return}},Xy={color_config:"appearance",notification:"items",visibility_templates:"items",new_items:"items",custom_groups:"organize",bottom_groups:"organize",bottom_items:"organize",bottom_grid_items:"organize",hidden_items:"items"},Ky=e=>{const t=Y(e).map(e=>{const t=e.split(" must ")[0],i=Zy(t);return{severity:"error",code:"schema.invalid_value",message:e,path:i,route:Xy[String(i[0])]||"appearance"}});return 0===t.length&&t.push(...Jy(e)),t},Zy=e=>{const t=[];for(const i of e.replace(/\[(\d+)\]/g,".$1").split("."))i&&t.push(/^\d+$/.test(i)?Number(i):i);return t},Jy=e=>{const t=new Map,i=[],s=(e,s)=>{e?.forEach((e,o)=>{const n=[...s,o],r=t.get(e);r?i.push({severity:"error",code:"config.duplicate_assignment",message:`${e} is assigned more than once (${r.join(".")} and ${n.join(".")}).`,path:n,route:"organize"}):t.set(e,n)})};for(const[t,i]of Object.entries(e.custom_groups||{}))s(i,["custom_groups",t]);for(const[t,i]of Object.entries(e.bottom_groups||{}))s(i,["bottom_groups",t]);return s(e.bottom_items,["bottom_items"]),s(e.bottom_grid_items,["bottom_grid_items"]),i},ex=["header_title","hide_header_toggle","animation_off","animation_delay","accordion_mode","text_transformation","move_settings_from_fixed","force_transparent_background","width","custom_groups","bottom_groups","bottom_items","bottom_grid_items","hidden_items","default_collapsed","pinned_groups","uncategorized_items","new_items","visibility_templates","notification","color_config","scroll_hide_header"];class tx{constructor(e,t){if(this.document=e,this.lineCounter=t,!e.errors.length)try{e.toJS()}catch(e){this.conversionError=e instanceof Error?e:new Error(String(e))}}static parse(e){const t=new K,i=X(e||"{}\n",{keepSourceTokens:!0,lineCounter:t,prettyErrors:!1,strict:!0});return new tx(i,t)}get valid(){return 0===this.document.errors.length&&!this.conversionError}toConfig(){if(!this.valid)return;const e=this.document.toJS();return"object"!=typeof e||null===e||Array.isArray(e)?void 0:e}syntaxIssues(){return[...this.conversionError?[{severity:"error",code:"yaml.conversion",message:this.conversionError.message,path:[],route:"yaml"}]:[],...this.document.errors.map(e=>{const t=void 0===e.pos?.[0]?void 0:this.lineCounter.linePos(e.pos[0]);return{severity:"error",code:`yaml.${e.code||"syntax"}`,message:e.message,path:[],line:t?.line,column:t?.col,route:"yaml"}})]}positionForPath(e){const t=this.document.getIn(e,!0),i=t?.range?.[0];if(void 0===i)return;const s=this.lineCounter.linePos(i);return{line:s.line,column:s.col}}patchConfig(e){if(!this.valid)throw new Error("Cannot patch an invalid YAML document.");const t=this.toConfig()||{};this.patchValue([],t,e),this.orderKnownTopLevelKeys()}format(){if(!this.valid)throw new Error("Cannot format invalid YAML.");return this.document.toString({indent:2,lineWidth:0})}toString(){return this.document.toString({indent:2,lineWidth:0})}patchValue(e,t,i){if(ox(t,i))return;if(sx(t)&&sx(i)){for(const s of Object.keys(t))s in i&&void 0!==i[s]||this.document.deleteIn([...e,s]);for(const[s,o]of Object.entries(i))void 0!==o&&(s in t?this.patchValue([...e,s],t[s],o):this.document.setIn([...e,s],o));if(1===e.length&&("custom_groups"===e[0]||"bottom_groups"===e[0])){const t=this.document.getIn(e,!0);if(Z(t)){const e=Object.keys(i).filter(e=>void 0!==i[e]);t.items.sort((t,i)=>e.indexOf(ix(t.key))-e.indexOf(ix(i.key)))}}return}const s=this.document.getIn(e,!0),o=s&&"comment"in s?s.comment:void 0,n=s&&"commentBefore"in s?s.commentBefore:void 0;this.document.setIn(e,i);const r=this.document.getIn(e,!0);r&&(void 0!==o&&(r.comment=o),void 0!==n&&(r.commentBefore=n))}orderKnownTopLevelKeys(){if(!Z(this.document.contents))return;const e=this.document.contents,t=new Map(ex.map((e,t)=>[e,t]));e.items.sort((e,i)=>{const s=ix(e.key),o=ix(i.key),n=t.get(s),r=t.get(o);return void 0===n||void 0===r?0:n-r})}}const ix=e=>String(e instanceof J?e.value:e),sx=e=>"object"==typeof e&&null!==e&&!Array.isArray(e),ox=(e,t)=>JSON.stringify(e)===JSON.stringify(t),nx=e=>Ry({...e,hidden_items:[...e.hidden_items??[]].sort(),new_items:e.new_items?.map(e=>({show_in_sidebar:!0,...e}))});class rx{constructor(e){this.issues=[],this.yamlValid=!0,this.draftSuppressed=!1,this.draftWritten=!1,this.userId=e.userId,this.source=e.source,this.target=e.target,this.baselineRevision=e.baselineRevision??null,this.config=structuredClone(e.config),this.baselineConfig=structuredClone(e.config),this.rawYaml=e.rawYaml?.trim()?e.rawYaml:ee.stringify(e.config),this.baselineRawYaml=this.rawYaml,this.activeRoute=e.activeRoute||"organize",this.document=tx.parse(this.rawYaml),this.drafts=e.draftStorage||new Qy,this.draftDebounceMs=e.draftDebounceMs??500,this.onChange=e.onChange,this.revalidate()}get dirty(){return this.rawYaml!==this.baselineRawYaml||JSON.stringify(this.config)!==JSON.stringify(this.baselineConfig)}get snapshot(){return{source:this.source,target:this.target,baselineRevision:this.baselineRevision,baselineRawYaml:this.baselineRawYaml,rawYaml:this.rawYaml,config:structuredClone(this.config),issues:[...this.issues],dirty:this.dirty,activeRoute:this.activeRoute,yamlValid:this.yamlValid}}changes(e){return jy(this.baselineConfig,this.config,e)}setRoute(e){this.activeRoute=e,this.changed()}setRawYaml(e){this.visualStart=void 0,this.rawYaml=e,this.document=tx.parse(e),this.revalidate();const t=this.document.toConfig();t&&this.yamlValid&&(this.config=t),this.changed()}setConfig(e){this.yamlValid&&(this.visualStart??={config:this.config,rawYaml:this.rawYaml},nx(e)===nx(this.visualStart.config)?(this.rawYaml=this.visualStart.rawYaml,this.config=this.visualStart.config,this.document=tx.parse(this.rawYaml),this.visualStart=void 0):(this.document.patchConfig(e),this.rawYaml=this.document.toString(),this.config=structuredClone(e)),this.revalidate(),this.changed())}formatYaml(){this.visualStart=void 0,this.rawYaml=this.document.format(),this.document=tx.parse(this.rawYaml),this.revalidate(),this.changed()}draftState(){const e=this.drafts.read(this.userId,this.source,this.target);return e?e.baselineRevision!==this.baselineRevision?{state:"stale",draft:e}:{state:"matching",draft:e}:{state:"none"}}resumeDraft(e){if(e.userId!==this.userId||e.source!==this.source||e.target!==this.target)throw new Error("Draft does not belong to this editing target.");this.activeRoute=e.activeRoute,this.draftWritten=!0,this.setRawYaml(e.rawYaml)}discardDraft(){clearTimeout(this.draftTimer),this.draftTimer=void 0,this.drafts.clear(this.userId,this.source,this.target),this.draftSuppressed=!0}markApplied(e,t,i){this.visualStart=void 0,this.rawYaml=e,this.baselineRawYaml=e,this.config=structuredClone(t),this.baselineConfig=structuredClone(t),this.baselineRevision=i??this.baselineRevision,this.document=tx.parse(e),this.revalidate(),this.discardDraft(),this.onChange?.(this.snapshot)}acknowledgePublished(e,t,i){this.visualStart=void 0,this.baselineRawYaml=e,this.baselineConfig=structuredClone(t),this.baselineRevision=i??this.baselineRevision,this.dirty?(this.draftSuppressed=!1,clearTimeout(this.draftTimer),this.draftTimer=void 0,this.writeDraft()):this.discardDraft(),this.onChange?.(this.snapshot)}destroy(){clearTimeout(this.draftTimer),this.dirty&&!this.draftSuppressed&&this.writeDraft()}revalidate(){this.yamlValid=this.document.valid&&void 0!==this.document.toConfig(),this.issues=this.document.syntaxIssues();const e=this.document.toConfig();!e&&this.document.valid?this.issues.push({severity:"error",code:"yaml.root_type",message:"YAML must parse to an object/dictionary.",path:[],route:"yaml"}):e&&this.issues.push(...Ky(e).map(e=>({...e,...this.document.positionForPath(e.path)}))),this.issues.some(e=>"schema.invalid_value"===e.code)&&(this.yamlValid=!1)}changed(){this.draftSuppressed=!1,this.scheduleDraft(),this.onChange?.(this.snapshot)}scheduleDraft(){clearTimeout(this.draftTimer),this.dirty?this.draftTimer=setTimeout(()=>{this.draftTimer=void 0,this.writeDraft()},this.draftDebounceMs):this.draftWritten&&this.drafts.clear(this.userId,this.source,this.target)}writeDraft(){this.draftWritten=!0,this.drafts.write({version:1,userId:this.userId,source:this.source,target:this.target,rawYaml:this.rawYaml,baselineRevision:this.baselineRevision,activeRoute:this.activeRoute,timestamp:Date.now()})}}const ax=["organize","appearance"];let lx=class extends ri{constructor(){super(Se.GENERAL),this.fullscreen=!1,this._connected=!1,this._sidebarConfig={},this._useConfigFile=!1,this._configSource="browser_storage",this._configLoaded=!1,this._initPanelOrder=[],this._initCombiPanels=[],this._newItemMap=new Map,this._newItems=[],this._panelConfigMap=new Map,this._pinnedGroupsMap=new Map,this._settingItemMoved=!1,this._uncategorizedItemsGroup=[],this._uploading=!1,this._saving=!1,this._haConfigErrors=[],this._panelWarnings=[],this._haConfigInfo={available:!1},this._profileInfo={available:!1},this._profileUsers=[],this._selectedProfile="shared",this._copySource="shared",this._syncCollapsedGroups=!0,this._rawYaml="",this._narrow=!1,this._workbenchRoute="organize",this._previewOpen=!1,this._desktopPreview=!1,this._routeScroll=new Map,this._previewMediaChanged=e=>{this._desktopPreview=e.matches,e.matches&&(this._previewOpen=!1)},this._configSubscription=new Dy,this._profileSubscription=new Dy,this._profileLoadGeneration=0,this._baselineConfig={},this._baselineRawYaml="",this._preferenceCollapsedGroups=[],this._setupInitConfig=async()=>{this._configLoaded=!1,this._baselineConfig=structuredClone(this._initConfig||{}),await this._refreshProfileDirectory();const e=await te(this.hass,ie());if(e!==this._configSource&&(this._configSource=e,this._useConfigFile="static_yaml"===e,se(e)),"browser_storage"!==this._configSource)if("static_yaml"!==this._configSource){if("home_assistant_profile"===this._configSource)return this._selectedProfile=this.hass.user?.id||"shared",void await this._validateHaProfile(this._selectedProfile);this._selectedProfile="shared",this._validateHaConfig()}else this._validateConfigFile();else this._validateStoragePanels()},this._openPreview=()=>{this._desktopPreview||(this._previewOpen=!0,this.updateComplete.then(()=>this.shadowRoot?.querySelector(".preview-drawer ha-icon-button")?.focus()))},this._closePreview=()=>{this._previewOpen=!1,this.updateComplete.then(()=>this.shadowRoot?.querySelector(".preview-toggle")?.focus())},this._downloadCurrentDraft=()=>{this._downloadDraft({version:1,userId:this.hass.user?.id||"anonymous",source:this._configSource,target:"home_assistant_profile"===this._configSource?this._selectedProfile:"shared",rawYaml:this._session.rawYaml,baselineRevision:this._baselineRevision||null,activeRoute:this._workbenchRoute,timestamp:Date.now()})},this._reloadLatestForRecovery=async()=>{if(this._saving)return;await w(this,"Reload the latest Home Assistant version? Your current draft will remain available as a recovery copy.","Reload latest","Keep editing")&&!this._saving&&(this._session?.destroy(),this._session=void 0,this._sessionIdentity=void 0,"home_assistant_profile"===this._configSource?await this._reloadHomeAssistantProfile():await this._reloadHomeAssistantConfig(!1),this._workbenchRoute="review",this.requestUpdate())},this._discardDraft=async()=>{if(this._saving)return;await w(this,"Discard this local draft and restore the published configuration?","Discard","Keep editing")&&!this._saving&&(this._session.discardDraft(),this._rawYaml=this._baselineRawYaml,this._sidebarConfig=structuredClone(this._baselineConfig),this._sessionIdentity=void 0,this.requestUpdate())},this._downloadDiagnostics=()=>{const e=e=>{if(!e)return;const t={...e};return delete t.config_path,delete t.profiles_path,delete t.user_id,t},t={generated_at:(new Date).toISOString(),sidebar_organizer_version:ze,home_assistant_version:this.hass.config.version,user_is_admin:Boolean(this.hass.user?.is_admin),source:this._configSource,selected_profile:"shared"===this._selectedProfile?"shared":"user",config_info:e("home_assistant_profile"===this._configSource?this._profileInfo:this._haConfigInfo),diagnostics:e(this._haDiagnostics),runtime:window.SidebarOrganizer?.diagnostics,validation_errors:this._haConfigErrors,panel_warnings:this._panelWarnings,dirty:this.hasUnsavedChanges},i=URL.createObjectURL(new Blob([JSON.stringify(t,null,2)],{type:"application/json"})),s=document.createElement("a");s.href=i,s.download=`sidebar-organizer-diagnostics-${(new Date).toISOString().replaceAll(":","-")}.json`,s.click(),setTimeout(()=>URL.revokeObjectURL(i),0)},this._validateStoragePanels=async()=>{if("browser_storage"!==this._configSource)return;const e=oe(Re.PANEL_ORDER),t=ne(),i=this._utils.ARRAY.union(e,t),{added:s,removed:o}=await re(this.hass,i);if(Boolean(s.length||o.length)){let i=[...e],n=[...t];if(s.length>0&&(i=[...i,...s]),o.length>0){const e=new Set(o);i=i.filter(t=>!e.has(t)),n=[...new Set([...n,...o])],Q(Re.HIDDEN_PANELS,n)}return Q(Re.PANEL_ORDER,i),this._sidebarConfig=ae()||{},le(Re.HIDDEN_PANELS),void this._updateSidebarItems(i,n)}this._sidebarConfig=ae()||{},le(Re.HIDDEN_PANELS),this._updateSidebarItems(e,t)},this._validateConfigFile=async()=>{if("static_yaml"!==this._configSource)return;const e=await he();if(!e)return;const t=await ce(e,this.hass,!0);"object"==typeof t&&null!==t&&(this._invalidConfig=t,this._sidebarConfig=structuredClone(t.config),this._baselineConfig=structuredClone(t.config),this._rawYaml=ee.stringify(t.config),this._baselineRawYaml=this._rawYaml),this._configLoaded=!0},this._validateHaConfig=async()=>{if("home_assistant_config"!==this._configSource)return;const e=++this._profileLoadGeneration,t=()=>this._connected&&e===this._profileLoadGeneration&&"home_assistant_config"===this._configSource;if(await this._refreshHaConfigInfo(),!t())return;if(!this._haConfigInfo.available)return this._clearServerYamlDraft(),this._haConfigErrors=[this._haConfigInfo.error||Te.HA_CONFIG_UNAVAILABLE],this._panelWarnings=[],this._sidebarConfig={},this._baselineConfig=structuredClone(this._sidebarConfig),this._baselineRevision=void 0,this._configLoaded=!0,void(this._mainDialog._configValid=!1);const i=new de(this.hass),s=await i.read();if(!t())return;if(this._resetLoadedSession(),!s.config||!s.valid&&!ue(s.config))return this._rawYaml=s.rawYaml||"",this._baselineRawYaml=this._rawYaml,this._haConfigErrors=s.errors,this._panelWarnings=[],this._sidebarConfig={},this._baselineConfig=structuredClone(this._sidebarConfig),this._baselineRevision=s.revision,this._lastLoadedHaConfigModified=void 0,this._configLoaded=!0,void(this._mainDialog._configValid=!1);this._haConfigErrors=[],this._rawYaml=s.rawYaml||"",this._baselineRawYaml=this._rawYaml,this._baselineRevision=s.revision,this._lastLoadedHaConfigModified=s.last_modified??void 0,this._sidebarConfig=s.config,this._baselineConfig=structuredClone(s.config);const o=await ce(s.config,this.hass,!0);if(!t())return;"object"==typeof o&&null!==o&&this._applyHomeAssistantPanelValidation(o);const n=oe(Re.PANEL_ORDER);this._updateSidebarItems(n,ne()),this._startHaConfigSubscription()},this._refreshProfileDirectory=async()=>{const e=this.hass.user;if(!e)return;const t=await new fe(this.hass).info();if(!t.available)return this._preferencesRevision=void 0,this._preferenceCollapsedGroups=[],this._preferenceKnownGroups=void 0,void(this._syncCollapsedGroups=!1);try{const e=await new fe(this.hass).readPreferences();this._preferencesRevision=e.revision,this._preferenceCollapsedGroups=e.preferences.collapsed_groups,this._preferenceKnownGroups=e.preferences.known_groups,this._syncCollapsedGroups=!1!==e.preferences.sync_collapsed_groups}catch(e){this._preferencesRevision=void 0,this._preferenceCollapsedGroups=[],this._preferenceKnownGroups=void 0,this._syncCollapsedGroups=!1,console.warn("Unable to read Sidebar Organizer preference settings:",e)}if(e.is_admin)try{const e=await new fe(this.hass).list();return void(this._profileUsers=[...e.users,...e.orphans.map(e=>({id:e,name:e,is_active:!1,is_admin:!1,system_generated:!1,profile_exists:!0}))])}catch(e){console.warn("Unable to list Sidebar Organizer profiles:",e)}this._profileUsers=[{id:e.id,name:e.name,is_active:!0,is_admin:e.is_admin,system_generated:!1,profile_exists:Boolean(t.profile_exists)}]},this._handlePreferenceSyncChanged=async e=>{const t=e.target.checked;try{const e=await new fe(this.hass).writePreferences(this._preferenceCollapsedGroups,this._preferencesRevision,this._preferenceKnownGroups,t);this._preferencesRevision=e.revision,this._syncCollapsedGroups=!1!==e.preferences.sync_collapsed_groups,pe(this,{message:this._syncCollapsedGroups?"Collapsed groups will sync across devices.":"Collapsed groups will remain local to each device."}),window.SidebarOrganizer.run()}catch(e){await x(this,this._formatSaveError(e)),this.requestUpdate()}},this._handleProfileSelected=async e=>{e.stopPropagation();const t=e.detail.value;if(!this._saving&&t&&t!==this._selectedProfile){if(this.hasUnsavedChanges){if(!await w(this,"Switch profiles? Your current draft will stay saved on this device.","Switch profile","Stay here"))return void this.requestUpdate()}this._saving||(this._selectedProfile=t,this._clearServerYamlDraft(),this._configLoaded=!1,"shared"===t?(this._profileLoadGeneration+=1,this._profileSubscription.dispose(),this._configSource="home_assistant_config",await this._validateHaConfig()):(this._configSource="home_assistant_profile",await this._validateHaProfile(t)),this._mainDialog._saveDisabled=!0)}},this._validateHaProfile=async e=>{const t=++this._profileLoadGeneration,i=this._profileSubscription.begin(),s=new fe(this.hass,e),o=await s.read();if(!this._connected||t!==this._profileLoadGeneration||this._selectedProfile!==e||"home_assistant_profile"!==this._configSource)return;if(this._resetLoadedSession(),!o.available||!o.config||!o.valid&&!ue(o.config))return o.available?(this._rawYaml=o.rawYaml||"",this._baselineRawYaml=this._rawYaml):this._clearServerYamlDraft(),this._profileInfo=o,this._haConfigErrors=o.errors,this._panelWarnings=[],this._sidebarConfig={},this._baselineConfig=structuredClone(this._sidebarConfig),this._baselineRevision=o.revision,this._configLoaded=!0,void(this._mainDialog._configValid=!1);this._profileInfo=o,this._haConfigErrors=[],this._rawYaml=o.rawYaml||"",this._baselineRawYaml=this._rawYaml,this._baselineRevision=o.revision,this._lastLoadedHaConfigModified=o.last_modified??void 0,this._sidebarConfig=o.config,this._baselineConfig=structuredClone(o.config);const n=await ce(o.config,this.hass,!0);if(!this._connected||t!==this._profileLoadGeneration||this._selectedProfile!==e||"home_assistant_profile"!==this._configSource)return;"object"==typeof n&&null!==n&&this._applyHomeAssistantPanelValidation(n);const r=oe(Re.PANEL_ORDER);this._updateSidebarItems(r,ne()),e!==this.hass.user?.id&&(this._sidebarConfig=structuredClone(o.config),this._baselineConfig=structuredClone(o.config)),this._mainDialog._configValid=this.isValidConfig,this._startHaConfigSubscription(),await this._subscribeSelectedProfile(e,t,i)},this._saveHomeAssistantProfile=async()=>await this._withSaveLock(this._saveHomeAssistantProfileUnlocked),this._saveHomeAssistantProfileUnlocked=async()=>{if("shared"===this._selectedProfile)return this._saveHomeAssistantConfigUnlocked();const e=this._capturePublishedSave(),t=e.detail.profileUserId,i=this._baselineRevision,s=this._profileInfo.revision,o=new fe(this.hass,t),n=await o.info(),r=Boolean(i&&n.revision!==i);if(r&&!await w(this,"This profile changed after you opened it. Review or download your draft before explicitly overwriting the latest version.","Overwrite latest","Cancel"))return this._workbenchRoute="review",!1;const a=e.yaml,l=await o.validate(a);if(!l.valid)return this._haConfigErrors=l.errors,await x(this,`${Te.CONFIG_INVALID}\n${l.errors.join("\n")}`),!1;try{const i=await o.write(a,r?n.revision:s);this._isPublishedTargetCurrent(e.detail)&&(this._profileInfo=i,this._acceptPublishedSave(e,i.revision));const l=this._profileUsers.find(e=>e.id===t);return l&&(l.profile_exists=!0),t===this.hass.user?.id&&(Q(ge("home_assistant_profile",t),e.detail.config),i.revision&&Q(Re.HA_CONFIG_REVISION,i.revision)),pe(this,{message:"Saved Sidebar Organizer user profile."}),e.detail}catch(e){const t=this._formatSaveError(e);return this._haConfigErrors=[t],await x(this,t),!1}},this._createSelectedProfile=async()=>{await this._saveHomeAssistantProfile()&&(this._selectedProfile!==this.hass.user?.id?this.requestUpdate():window.SidebarOrganizer.run())},this._deleteSelectedProfile=async()=>{if(this._saving)return;if("shared"===this._selectedProfile)return;if(await w(this,"Delete this personal layout and return to the shared sidebar? This does not back up the layout. Collapsed group preferences are kept.","Reset profile","Cancel")&&!this._saving)try{const e=new fe(this.hass,this._selectedProfile);this._profileInfo=await e.delete(this._profileInfo.revision);const t=this._profileUsers.find(e=>e.id===this._selectedProfile);t&&(t.profile_exists=!1),t&&!t.is_active?(this._profileUsers=this._profileUsers.filter(e=>e.id!==t.id),this._selectedProfile="shared",this._configSource="home_assistant_config",await this._validateHaConfig()):await this._reloadHomeAssistantProfile(),pe(this,{message:"Personal profile removed. Using the shared default."}),this._selectedProfile===this.hass.user?.id&&window.SidebarOrganizer.run()}catch(e){await x(this,e instanceof Error?e.message:String(e))}},this._copyIntoSelectedProfile=async()=>{if(this._saving)return;if("shared"===this._selectedProfile)return;if(await w(this,this._profileInfo.profile_exists?"Replace the selected user profile with the chosen configuration?":"Create this user profile from the chosen configuration?","Copy profile","Cancel")&&!this._saving)try{this._profileInfo=await new fe(this.hass).copy(this._copySource,this._selectedProfile,this._profileInfo.revision);const e=this._profileUsers.find(e=>e.id===this._selectedProfile);e&&(e.profile_exists=!0),await this._reloadHomeAssistantProfile(),pe(this,{message:"Copied configuration to the selected user."}),this._selectedProfile===this.hass.user?.id&&window.SidebarOrganizer.run()}catch(e){await x(this,e instanceof Error?e.message:String(e))}},this._reloadHomeAssistantProfile=async()=>{"shared"!==this._selectedProfile&&(await this._validateHaProfile(this._selectedProfile),this._mainDialog._saveDisabled=!0)},this._subscribeSelectedProfile=async(e,t,i)=>{const s=this._profileUsers.find(t=>t.id===e);if(!this._connected||!1===s?.is_active)return;const o=await new fe(this.hass,e).subscribe(async i=>{if(!this._connected||t!==this._profileLoadGeneration||this._selectedProfile!==e)return;if(this._saving||i.profile_exists===this._profileInfo.profile_exists&&(!i.revision||i.revision===this._profileInfo.revision))return;if(!this.hasUnsavedChanges)return void await this._reloadHomeAssistantProfile();await w(this,"This profile changed on another device while you have unsaved edits. Reload it now?","Reload","Later")&&!this._saving&&await this._reloadHomeAssistantProfile()});this._connected&&t===this._profileLoadGeneration&&this._selectedProfile===e?this._profileSubscription.accept(i,o):o()},this._handleInvalidConfig=async e=>{if(this._invalidConfig&&0!==Object.keys(this._invalidConfig).length)switch(e){case"check":const e=this._invalidConfig.config,t=await ce(e,this.hass,!0);"object"==typeof t&&null!==t&&(this._invalidConfig=t,this.requestUpdate());break;case"auto-correct":const i=await me(this._invalidConfig.config,this.hass);this._invalidConfig={...this._invalidConfig,config:i},this._handleInvalidConfig("check"),this.requestUpdate();break;case"save":if(!await ce(this._invalidConfig.config,this.hass))return void await x(this,Te.CONFIG_INVALID);this._sidebarConfig=this._invalidConfig.config,this._invalidConfig=void 0,this._useConfigFile=!1,this._configSource="browser_storage",this._mainDialog._configValid=!0,se("browser_storage"),Q(Re.UI_CONFIG,this._sidebarConfig),this.requestUpdate()}else console.warn("No invalid config to handle")},this._updateSidebarItems=(e,t)=>{const i=this._utils.ARRAY;let s={...this._sidebarConfig||{}};const o=E(this.hass),n=i.uniq([...t,...s.hidden_items||[],o]);s=ve(s,n);const r=i.without(s.hidden_items||[],o);s.hidden_items=i.uniq(r),M(s.hidden_items)&&delete s.hidden_items;const a=JSON.stringify(this._sidebarConfig)!==JSON.stringify(s),l="home_assistant_config"===this._configSource||"home_assistant_profile"===this._configSource;a&&!l?(this._sidebarConfig=s,"browser_storage"===this._configSource&&Q(Re.UI_CONFIG,this._sidebarConfig)):a&&console.info("Sidebar Organizer kept the Home Assistant configuration unchanged; user-specific hidden/default panels are applied only to this preview.");const h=i.uniq(e),c=this._sidebarConfig?.new_items||[];this._newItems=c.map(e=>e.title),this._initCombiPanels=i.union(h,r),this._initPanelOrder=[...h],this._configLoaded=!0},this._saveHomeAssistantConfig=async()=>await this._withSaveLock(this._saveHomeAssistantConfigUnlocked),this._saveHomeAssistantConfigUnlocked=async()=>{const e=this._capturePublishedSave(),t=this._baselineRevision,i=this._lastLoadedHaConfigModified;if(await this._refreshHaConfigInfo(),!this._haConfigInfo.available)return await x(this,Te.HA_CONFIG_UNAVAILABLE),!1;if(!this._haConfigInfo.allow_write)return await x(this,Te.HA_CONFIG_WRITE_DISABLED),!1;const s=new de(this.hass),o=await s.info(),n=t?o.revision!==t:$y(i,o.last_modified);if(n&&!await w(this,"The Home Assistant config file changed after you loaded it. Overwrite it?","Overwrite","Cancel"))return!1;const r=e.yaml,a=await s.validate(r);if(!a.valid)return this._haConfigErrors=a.errors,await x(this,`${Te.CONFIG_INVALID}\n${a.errors.join("\n")}`),!1;try{const i=n?o.revision:t,a=await s.write(r,i);return this._isPublishedTargetCurrent(e.detail)&&(this._haConfigInfo=a,this._haDiagnostics={...this._haDiagnostics,...a},this._lastLoadedHaConfigModified=a.last_modified??void 0,this._acceptPublishedSave(e,a.revision)),Q(ge("home_assistant_config",this.hass.user?.id),e.detail.config),null!=a.last_modified&&Q(Re.HA_CONFIG_LAST_MODIFIED,a.last_modified),pe(this,{message:Te.HA_CONFIG_SAVE_SUCCESS}),e.detail}catch(e){const t=this._formatSaveError(e);return this._haConfigErrors=[t],await x(this,t),!1}},this._restorePreviousVersion=async()=>{const e=this._session,t=this._selectedProfile;if(e?.dirty)return;const i="home_assistant_profile"===this._configSource;if(!await w(this,i&&!this._profileInfo.profile_exists?"Restore the earlier personal layout? This user will stop following the shared sidebar.":`Restore the previous ${i?"personal profile":"shared configuration"}? The current version will remain available as the next backup.`,"Restore","Cancel")||t!==this._selectedProfile||e!==this._session||e?.dirty)return;await this._withSaveLock(async()=>{try{if(i){const e=new fe(this.hass,this._selectedProfile),t=this._profileInfo.profile_exists?this._profileInfo.revision:null;this._profileInfo=await e.restore(t),await this._reloadHomeAssistantProfile()}else{const e=new de(this.hass);this._haConfigInfo=await e.restore(this._haConfigInfo.revision),await this._reloadHomeAssistantConfig(!1)}return!0}catch(e){return await x(this,this._formatSaveError(e)),!1}})&&(i&&this._selectedProfile!==this.hass.user?.id||await window.SidebarOrganizer.run(),pe(this,{message:"Restored the previous Sidebar Organizer configuration."}))},this._reloadHomeAssistantConfig=async(e=!0)=>{const t=++this._profileLoadGeneration,i=()=>this._connected&&t===this._profileLoadGeneration&&"home_assistant_config"===this._configSource,s=new de(this.hass),o=await s.read();if(i()){if(!o.config||!o.valid&&!ue(o.config))return this._haConfigErrors=o.errors,void await x(this,`${Te.CONFIG_INVALID}\n${o.errors.join("\n")}`);this._resetLoadedSession(),this._sidebarConfig=o.config,this._baselineConfig=structuredClone(o.config),this._rawYaml=o.rawYaml||"",this._baselineRawYaml=this._rawYaml,this._baselineRevision=o.revision,this._lastLoadedHaConfigModified=o.last_modified??void 0,this._haConfigErrors=[],o.valid&&Q(ge("home_assistant_config",this.hass.user?.id),o.config),null!=o.last_modified&&Q(Re.HA_CONFIG_LAST_MODIFIED,o.last_modified),await this._refreshHaConfigInfo(),i()&&e&&pe(this,{message:Te.HA_CONFIG_RELOAD_SUCCESS})}},this._validateHomeAssistantYaml=async()=>{const e="home_assistant_profile"===this._configSource?new fe(this.hass,this._selectedProfile):new de(this.hass),t=await e.validate(this._rawYaml.trim()?this._rawYaml:ee.stringify(this._sidebarConfig));this._haConfigErrors=t.errors,await x(this,t.valid?Te.CONFIG_VALID:`${Te.CONFIG_INVALID}\n${t.errors.join("\n")}`)},this._refreshHaConfigInfo=async()=>{const e=this._profileLoadGeneration,t=new de(this.hass),i=await t.info();if(e===this._profileLoadGeneration&&(this._haConfigInfo=i,"home_assistant_config"===this._configSource)){const i=await t.diagnostics();e===this._profileLoadGeneration&&(this._haDiagnostics=i)}},this._handleSharedConfigChanged=async e=>{if(this._saving||!e.revision||e.revision===this._haConfigInfo.revision)return;if(this._haConfigInfo={...this._haConfigInfo,...e},!this.hasUnsavedChanges)return void await this._reloadHomeAssistantConfig();await w(this,"The shared sidebar changed while you have unsaved edits. Reload it now?","Reload","Keep editing")&&!this._saving&&await this._reloadHomeAssistantConfig()},this._cleanItemsFromGroups=(e,t)=>{const i=k(this._sidebarConfig,[e]);return be(i,t)},this._getGroupOfPanel=e=>{const t=[...Object.entries(this._sidebarConfig.custom_groups||{}),...Object.entries(this._sidebarConfig.bottom_groups||{}),["bottom_items",this._sidebarConfig.bottom_items||[]],["bottom_grid_items",this._sidebarConfig.bottom_grid_items||[]]].find(([,t])=>t.includes(e));return t?t[0]:null}}connectedCallback(){super.connectedCallback(),this._connected=!0,this._previewMedia=window.matchMedia("(min-width: 1100px)"),this._desktopPreview=this._previewMedia.matches,this._previewMedia.addEventListener("change",this._previewMediaChanged),_e(this.hass.user?.id),this._configSource=ie(),this._useConfigFile="static_yaml"===this._configSource,this.addEventListener("sidebar-config-changed",this._sidebarConfigChanged),this._refreshHaConfigInfo(),this._startHaConfigSubscription(),window.sidebarDialog=this}disconnectedCallback(){super.disconnectedCallback(),this._connected=!1,this._previewMedia?.removeEventListener("change",this._previewMediaChanged),this._resizeObserver&&(this._resizeObserver.disconnect(),this._resizeObserver=void 0),window.clearTimeout(this._resizeMeasureTimer),this._resizeMeasureTimer=void 0,this._profileLoadGeneration+=1,this._profileSubscription.dispose(),this._configSubscription.dispose(),this._session?.destroy(),this._session=void 0,this._sessionIdentity=void 0}get hasUnsavedChanges(){return Ey(this._baselineConfig,this._sidebarConfig,this._baselineRawYaml,this._rawYaml,we(this._configSource))}get canWriteCurrentSource(){return!this._saving&&("home_assistant_profile"===this._configSource?Boolean(this._profileInfo.allow_write):"home_assistant_config"!==this._configSource||Boolean(this.hass.user?.is_admin&&this._haConfigInfo.allow_write))}get selectedProfileUserId(){return"home_assistant_profile"===this._configSource?this._selectedProfile:void 0}get saveBlockedReason(){return this._saving?"A configuration save is already in progress.":this.canWriteCurrentSource?this._session?.issues.some(e=>"error"===e.severity)?this._session.yamlValid?"Resolve the validation errors before applying.":"Fix the YAML errors before applying.":this._invalidConfig&&ye(this._invalidConfig)?"A panel is assigned more than once. Remove the duplicate assignment before saving.":this.hasUnsavedChanges?void 0:"No unsaved changes.":"This configuration is read-only for your account."}async _showDialogBox(e,t){return await xe(this,e,t)}async _alert(e,t){return await this._showDialogBox("alert",{text:e,confirmText:t})}willUpdate(e){if(e.has("_connected")&&this._connected&&this._setupInitConfig(),e.has("_configSource")&&(this._useConfigFile="static_yaml"===this._configSource,this._startHaConfigSubscription()),e.has("_useConfigFile")&&(this._useConfigFile&&"static_yaml"===this._configSource?this._validateConfigFile():"browser_storage"===this._configSource&&void 0!==this._invalidConfig&&(this._invalidConfig=void 0,this._validateStoragePanels(),this._mainDialog._configValid=this.isValidConfig,this.requestUpdate())),e.has("_invalidConfig")&&this._invalidConfig){const e=this.isValidConfig;this._mainDialog._configValid=e,this.requestUpdate()}if(e.has("_settingItemMoved"))if(this._settingItemMoved&&!this._initCombiPanels.includes("config"))this._initCombiPanels.push("config");else if(!this._settingItemMoved){this._initCombiPanels=this._initCombiPanels.filter(e=>"config"!==e);const e=this._getGroupOfPanel("config");if(null!==e){const t=[R.BOTTOM_ITEMS,R.BOTTOM_GRID_ITEMS].includes(e)?e:R.CUSTOM_GROUPS,i=this._cleanItemsFromGroups(t,["config"]);this._sidebarConfig={...this._sidebarConfig,...i}}}if(e.has("_uncategorizedIsActive")&&void 0!==this._uncategorizedIsActive&&this._uncategorizedIsActive){const e={...this._sidebarConfig||{}},t={...e.custom_groups||{}},i=t?.[R.UNCATEGORIZED_ITEMS]||[],s=this.uncategorizedItems;if(JSON.stringify(i.sort())!==JSON.stringify(s.sort())){const i=[...s];t[R.UNCATEGORIZED_ITEMS]=i;const o={...e,custom_groups:t};this._sidebarConfig={...this._sidebarConfig,...o}}}e.has("_configLoaded")&&!0===this._configLoaded&&!this._resizeObserver&&(window.clearTimeout(this._resizeMeasureTimer),this._resizeMeasureTimer=window.setTimeout(()=>{this._resizeMeasureTimer=void 0,this.isConnected&&this._measureConfigSection()},100))}shouldUpdate(e){return e.has("_sidebarConfig")&&this._sidebarConfig,!0}get isValidConfig(){let e=!this._invalidConfig||0===Object.keys(this._invalidConfig).length;return this._useConfigFile&&(e=!1!==this._invalidConfig?.valid),e}updated(e){if(this._configLoaded&&e.has("_sidebarConfig")&&this._sidebarConfig){const t=e.get("_sidebarConfig"),i=this._sidebarConfig;if(void 0!==t&&i){JSON.stringify(t.new_items)!==JSON.stringify(i.new_items)&&i.new_items&&(this._newItemMap=new Map(i.new_items.map(e=>[e.title,e])));JSON.stringify(t.pinned_groups)!==JSON.stringify(i.pinned_groups)&&i.pinned_groups&&(this._pinnedGroupsMap=new Map(Object.entries(ke(i.pinned_groups)))),this._settingItemMoved=!0===i.move_settings_from_fixed,this._uncategorizedIsActive=void 0,this._uncategorizedIsActive=!!(!0===i.uncategorized_items||i.custom_groups&&Array.isArray(i.custom_groups[R.UNCATEGORIZED_ITEMS])&&i.custom_groups[R.UNCATEGORIZED_ITEMS].length>0)}const s=[...this._newItems];JSON.stringify(s)!==JSON.stringify(i.new_items?.map(e=>e.title)||[])&&(this._newItems=i.new_items?.map(e=>e.title)||[],this._initCombiPanels=this._initCombiPanels.filter(e=>!s.includes(e)),this._initCombiPanels=[...this._initCombiPanels,...Array.from(this._newItems)]);const o={...i.custom_groups||{},...i.bottom_groups||{},bottom_items:i.bottom_items||[],bottom_grid_items:i.bottom_grid_items||[]};this._panelConfigMap=new Map(Object.entries(o));const n=JSON.stringify(this._baselineConfig)!==JSON.stringify(i);this._mainDialog._saveDisabled=!n||!this.canWriteCurrentSource,void 0===this._store&&this._createStore()}}_measureConfigSection(){if(!this.isConnected||this._resizeObserver)return;const e=this.shadowRoot?.getElementById("sidebar-config");e&&(this._resizeObserver=new ResizeObserver(e=>{if(!this.isConnected)return;const t=this.shadowRoot?.querySelector(Ne.PREVIEW);if(t)for(const i of e){const{height:e,width:s}=i.contentRect;this._narrow=s<600;e>800&&!this.fullscreen?t.style.setProperty("--config-section-height",`${Math.round(e)}px`):t.style.removeProperty("--config-section-height")}}),this._resizeObserver.observe(e))}render(){return this._configLoaded?(this._createStore(),this._ensureSession(),this._renderWorkbench()):o`
        <div class="loading-content">
          <ha-fade-in .delay=${500}><ha-spinner size="large"></ha-spinner></ha-fade-in>
        </div>
      `}_currentSessionIdentity(){const e="home_assistant_profile"===this._configSource?this._selectedProfile:"shared";return`${this.hass.user?.id||"anonymous"}:${this._configSource}:${e}:${this._baselineRevision||""}`}_ensureSession(){const e="home_assistant_profile"===this._configSource?this._selectedProfile:"shared",t=this._currentSessionIdentity();if(this._session&&this._sessionIdentity===t)return;this._session?.destroy(),this._sessionIdentity=t,this._session=new rx({userId:this.hass.user?.id||"anonymous",source:this._configSource,target:e,baselineRevision:this._baselineRevision,rawYaml:this._baselineRawYaml||this._rawYaml,config:this._sidebarConfig,activeRoute:this._workbenchRoute,onChange:e=>{this._workbenchRoute=e.activeRoute,this._mainDialog._configValid=!e.issues.some(e=>"error"===e.severity),this._mainDialog._saveDisabled=Boolean(this.saveBlockedReason),this.requestUpdate()}});const i=this._session.draftState();this._draftOffer="none"===i.state?void 0:i}showHelp(){this.shadowRoot?.querySelector(".editor-help")?.showModal()}_renderWorkbench(){const e=this._session,t=e.issues.filter(e=>"error"===e.severity).length,i=this._activeTargetName(),s={organize:{route:"organize",label:"Organize",icon:"mdi:format-list-group"},appearance:{route:"appearance",label:"Appearance",icon:"mdi:palette-outline"}},n=ax.map(e=>s[e]);return o`
      <dialog class="editor-help" aria-labelledby="help-title" @keydown=${e=>e.stopPropagation()}>
        <h2 id="help-title">Sidebar help</h2>
        <p><strong>${this._activeTargetName()}</strong> · ${this._targetAudience()}</p>
        <p>Choose an item in Organize or Preview. Use Placement to move it to a group, then Move up or Move down to set its order.</p>
        <p>Use Show hidden items to find missing links. Check the destination when two links have the same name.</p>
        <p>Open Review changes to check the selected sidebar and its backup before applying.</p>
        <form method="dialog">
          <a href="${He}#configuration-dialog" target="_blank" rel="noopener noreferrer">Documentation (new tab)</a>
          <button autofocus>Close</button>
        </form>
      </dialog>
      <div class="workbench">
        <header class="workbench-header" ?inert=${this._previewOpen&&!this._desktopPreview}>
          <label class="target-picker">
            <span>Editing sidebar</span>
            <select
              aria-label="Sidebar to edit"
              .value=${ti(we(this._configSource)?this._selectedProfile:this._configSource)}
              ?disabled=${this._saving||!we(this._configSource)}
              @change=${e=>this._handleProfileSelected(new CustomEvent("profile-selected",{detail:{value:e.target.value}}))}
            >
              ${we(this._configSource)?o`<option value="shared" ?selected=${"shared"===this._selectedProfile}>Shared sidebar</option>
                    ${this._profileUsers.filter(e=>e.is_active&&!e.system_generated||this.hass.user?.is_admin&&e.profile_exists).map(e=>o`<option value=${e.id} ?selected=${this._selectedProfile===e.id}>
                            ${e.name}${e.id===this.hass.user?.id?" (you)":""}
                          </option>`)}`:o`<option value=${this._configSource} selected>${i}</option>`}
            </select>
          </label>
          <p class="target-audience">${this._targetAudience()}</p>
          ${t?o`<button class="issues-link" @click=${()=>this._goToRoute("review")}>
                ${t} issue${1===t?"":"s"}
              </button>`:a}
          <ha-button appearance="plain" class="preview-toggle" @click=${this._openPreview}>
            <ha-icon slot="start" icon="mdi:eye-outline"></ha-icon>Preview
          </ha-button>
        </header>

        <nav class="workspace-nav" aria-label="Sidebar settings" ?inert=${this._previewOpen&&!this._desktopPreview}>
          ${n.map(({route:t,label:i,icon:s})=>o`<button
                class="task-link"
                data-active=${t===this._workbenchRoute||"organize"===t&&"items"===this._workbenchRoute}
                aria-current=${p(t===this._workbenchRoute?"page":void 0)}
                @click=${()=>this._goToRoute(t)}
              >
                <ha-icon icon=${s}></ha-icon>${i}
                ${e.issues.some(e=>e.route===t||"organize"===t&&"items"===e.route)?o`<ha-icon class="stage-error" icon="mdi:alert-circle"></ha-icon>`:a}
              </button>`)}
          <ha-dropdown
            class="advanced-menu"
            @wa-select=${e=>{const t=e.detail.item?.value;"yaml"!==t&&"sidebar"!==t||this._goToRoute(t)}}
          >
            <ha-button slot="trigger" appearance="plain" with-caret>Advanced</ha-button>
            <ha-dropdown-item value="yaml">YAML editor</ha-dropdown-item>
            <ha-dropdown-item value="sidebar">Profiles, sync and maintenance</ha-dropdown-item>
          </ha-dropdown>
        </nav>
        <div class="workbench-notice" ?inert=${this._previewOpen&&!this._desktopPreview}>
          ${this._draftOffer?this._renderDraftRecovery(this._draftOffer):a}
        </div>
        <div class="workbench-body">
          <main class="editor-canvas" ?inert=${this._previewOpen&&!this._desktopPreview}>
            ${e.yamlValid||"yaml"===this._workbenchRoute?a:o`<ha-alert alert-type="warning" class="stale-preview-alert">
                  YAML contains errors. Visual controls and preview show the last valid version.
                  <ha-button appearance="plain" size="s" @click=${()=>this._goToRoute("yaml")}>Fix YAML</ha-button>
                </ha-alert>`}
            <div
              ?hidden=${"organize"!==this._workbenchRoute&&"items"!==this._workbenchRoute}
              ?inert=${!e.yamlValid}
            >
              ${this._renderStage("Organize","",o`<section class="settings-section">${this._renderPanelConfig("layout")}</section>`)}
            </div>
            <div ?hidden=${"appearance"!==this._workbenchRoute} ?inert=${!e.yamlValid}>
              ${this._renderStage("Appearance","",this._renderBaseConfig())}
            </div>
            ${this._renderWorkbenchRoute()}
          </main>

          <aside
            class=${this._desktopPreview?"desktop-preview":"preview-drawer"}
            ?open=${this._previewOpen}
            ?hidden=${!this._desktopPreview&&!this._previewOpen}
            ?inert=${!this._desktopPreview&&!this._previewOpen}
            aria-label="Live sidebar preview"
            role=${p(this._desktopPreview?void 0:"dialog")}
            aria-modal=${p(this._desktopPreview?void 0:"true")}
            @keydown=${this._previewKeydown}
          >
            ${this._desktopPreview?o`<div class="preview-heading"><span>Live preview</span><small>Select an item or press Enter to edit it.</small></div>`:o`<div class="drawer-header">
                  <strong>Sidebar preview</strong>
                  <ha-icon-button
                    .label=${"Close preview"}
                    .path=${"M19,6.41 17.59,5 12,10.59 6.41,5 5,6.41 10.59,12 5,17.59 6.41,19 12,13.41 17.59,19 19,17.59 13.41,12z"}
                    @click=${this._closePreview}
                  ></ha-icon-button>
                </div>`}
            ${this._renderSidebarPreview()}
          </aside>
        </div>

        <footer class="workbench-actions" ?inert=${this._previewOpen&&!this._desktopPreview}>
          <div class="apply-state">
            ${o`<span
              >${e.dirty?"Draft on this device · Not applied":"No unapplied changes"}${this.saveBlockedReason&&e.dirty?o`<small>${this.saveBlockedReason}</small>`:a}</span
            >`}
          </div>
          <div class="action-buttons">
            ${e.dirty?o`<ha-button appearance="plain" destructive @click=${this._discardDraft}>Discard draft</ha-button>`:a}
            <ha-button appearance="plain" @click=${()=>this._mainDialog.closeDialog()}>Close</ha-button>
            <ha-button
              appearance="accent"
              .disabled=${"review"===this._workbenchRoute&&Boolean(this.saveBlockedReason)}
              @click=${()=>"review"===this._workbenchRoute?this._requestApply():this._goToRoute("review")}
            >
              ${"review"===this._workbenchRoute?`Apply to ${i}`:"Review changes"}
            </ha-button>
          </div>
        </footer>

        <div class="preview-scrim" ?open=${this._previewOpen} @click=${this._closePreview}></div>
      </div>
    `}_renderWorkbenchRoute(){return"sidebar"===this._workbenchRoute?this._renderStage("Profiles and sync","",this._renderSettingsOverview()):"yaml"===this._workbenchRoute?this._renderYamlWorkbench():"review"===this._workbenchRoute?this._renderReview():a}_renderStage(e,t,i){return o`<section class="stage">
      <div class="stage-heading">
        <h1 tabindex="-1">${e}</h1>
        ${t?o`<p>${t}</p>`:a}
      </div>
      ${i}
    </section>`}_renderYamlWorkbench(){const e=this._session;return this._renderStage("YAML","Edit the same configuration directly. Formatting runs only when you ask for it.",o`
        <div class="yaml-toolbar">
          <ha-button appearance="plain" @click=${this._formatYaml}
            ><ha-icon slot="start" icon="mdi:format-align-left"></ha-icon>Format YAML</ha-button
          >
          <span>Shortcut: Shift + Alt + F</span>
        </div>
        <sidebar-workbench-yaml-editor
          .value=${e.rawYaml}
          .issues=${e.issues.filter(e=>"yaml"===e.route)}
          @yaml-changed=${this._yamlChanged}
          @format-yaml=${this._formatYaml}
        ></sidebar-workbench-yaml-editor>
        ${this._renderProblems(e.issues)}
      `)}_renderReview(){const e=this._session,t=e.changes(N(this.hass,e.config)),i="home_assistant_profile"===this._configSource,s=i?this._profileInfo.profile_exists:this._haConfigInfo.exists,n=we(this._configSource)&&(i?this._profileInfo.profile_backup_exists:this._haConfigInfo.backup_exists);let r="No automatic backup for this storage source";return we(this._configSource)&&(r=n?s?"Available. Applying replaces the backup with the current version.":"Earlier backup available":s?"Current version backed up when you apply. Restore it here afterwards.":"No previous version to back up",this.canWriteCurrentSource||this._saving||(r=n?"Available":"No previous version")),this._renderStage("Review changes","",o`
        <div class="review-grid">
          <section class="workbench-card review-summary">
            <h2>Apply to ${this._activeTargetName()}</h2>
            <p>${this._targetAudience()}</p>
            <dl>
              <div>
                <dt>Backup</dt>
                <dd>${r}</dd>
              </div>
            </dl>
            <div class="review-actions">
              ${n&&this.canWriteCurrentSource?e.dirty?o`<span>Discard the draft before restoring the previous version.</span>`:o`<ha-button appearance="plain" @click=${this._restorePreviousVersion}>Restore previous version</ha-button>`:a}
              <ha-button appearance="plain" @click=${this._downloadCurrentDraft}>Download draft</ha-button>
              ${we(this._configSource)?o`<ha-button appearance="plain" @click=${this._reloadLatestForRecovery}>Reload latest</ha-button>`:a}
            </div>
          </section>
          <section class="workbench-card">
            <h2>Changes</h2>
            ${t.length?o`<ul class="change-list">
                  ${t.map(e=>o`<li>${e.label}</li>`)}
                </ul>`:o`<p class="empty-state">
                  ${e.yamlValid?e.dirty?"YAML comments or formatting changed.":"No changes to apply.":"Repair the YAML before applying."}
                </p>`}
          </section>
        </div>
        ${this._renderProblems(e.issues)}
        <details class="workbench-card raw-diff">
          <summary><strong>Compare published and draft YAML</strong></summary>
          <div class="diff-columns">
            <div>
              <h3>Published</h3>
              <pre>${e.baselineRawYaml}</pre>
            </div>
            <div>
              <h3>Draft</h3>
              <pre>${e.rawYaml}</pre>
            </div>
          </div>
        </details>
      `)}_renderProblems(e){return o`<section class="workbench-card problems">
      <h2>Problems <span>${e.length}</span></h2>
      ${e.length?o`<ul>
            ${e.map(e=>o`<li>
                  <button @click=${()=>this._openIssue(e)}>
                    <ha-icon icon=${"error"===e.severity?"mdi:alert-circle":"mdi:alert-outline"}></ha-icon
                    ><span
                      ><strong>${e.message}</strong
                      ><small
                        >${e.line?`Line ${e.line}, column ${e.column||1}`:e.path.join(".")||e.route}</small
                      ></span
                    >
                  </button>
                </li>`)}
          </ul>`:o`<p class="empty-state">
            <ha-icon icon="mdi:check-circle-outline"></ha-icon>No validation problems found.
          </p>`}
    </section>`}_renderDraftRecovery(e){const t="stale"===e.state;return o`<ha-alert alert-type=${t?"warning":"info"} class="draft-recovery">
      <div>
        <strong
          >${t?"A draft was created from an older published revision.":"A recoverable draft is available."}</strong
        >
        <span
          >${t?"Compare or download it before choosing whether to recover it.":`Last edited ${new Date(e.draft.timestamp).toLocaleString()}.`}</span
        >
      </div>
      <div class="draft-actions">
        ${t?o`<ha-button appearance="plain" @click=${()=>this._downloadDraft(e.draft)}>Download</ha-button>`:a}
        <ha-button appearance="plain" @click=${this._discardOfferedDraft}>Discard</ha-button>
        <ha-button appearance="accent" @click=${()=>this._resumeDraft(e.draft)}
          >${t?"Open recovery copy":"Resume"}</ha-button
        >
      </div>
    </ha-alert>`}_goToRoute(e){const t="items"===e?"organize":e,i=this.shadowRoot?.querySelector(".editor-canvas");this._routeScroll.set(this._workbenchRoute,i?.scrollTop||0),this._workbenchRoute=t,this._session?.setRoute(t),this.updateComplete.then(()=>{i&&(i.scrollTop=this._routeScroll.get(t)||0),this.shadowRoot?.querySelector(".editor-canvas > :not([hidden]) h1")?.focus({preventScroll:!0})})}_targetAudience(){if(!we(this._configSource))return"browser_storage"===this._configSource?"Only in this browser.":"Loaded from your legacy YAML file.";const e="home_assistant_config"===this._configSource?"Everyone without a personal sidebar.":this._profileInfo.profile_exists?"Only this user, across their devices.":this._profileInfo.allow_write?"Using the shared sidebar. Applying creates a personal copy.":"Using the shared sidebar.";return this.canWriteCurrentSource||this._saving?e:`Read-only · ${e}`}showPreview(e,t){this._openPreview(),this.updateComplete.then(()=>{t?this._dialogPreview?.revealItem(t):e&&this._dialogPreview?._toggleGroup(e,"show")})}navigateWorkbench(e){this._goToRoute(e)}_activeTargetName(){return"home_assistant_profile"===this._configSource?"shared"===this._selectedProfile?"shared sidebar":this._profileUsers.find(e=>e.id===this._selectedProfile)?.name||"Personal profile":"home_assistant_config"===this._configSource?"shared sidebar":"static_yaml"===this._configSource?"Legacy YAML file":"This browser"}_yamlChanged(e){e.stopPropagation(),this._session.setRawYaml(e.detail.yaml),this._rawYaml=e.detail.yaml,this._session.yamlValid&&(this._sidebarConfig=structuredClone(this._session.config),we(this._configSource)&&(this._invalidConfig=void 0),"static_yaml"===this._configSource&&this._invalidConfig&&(this._invalidConfig={...this._invalidConfig,config:this._sidebarConfig,valid:!0}))}_formatYaml(){try{this._session.formatYaml(),this._rawYaml=this._session.rawYaml,this._sidebarConfig=structuredClone(this._session.config)}catch{pe(this,{message:"Fix YAML errors before formatting."})}}_openIssue(e){const t=this._session?.yamlValid?e.route:"yaml";this._goToRoute(t),this.updateComplete.then(()=>{"yaml"===t?this.shadowRoot?.querySelector("sidebar-workbench-yaml-editor")?.revealIssue(e):"organize"!==t&&"items"!==t||this._dialogPanels?.revealIssue(e.path)})}_requestApply(){this.dispatchEvent(new CustomEvent("workbench-apply",{bubbles:!0,composed:!0}))}_previewKeydown(e){if(this._previewOpen&&!this._desktopPreview){if("Escape"===e.key)return e.preventDefault(),void this._closePreview();if("Tab"===e.key){const t=this.shadowRoot?.querySelector(".preview-drawer"),i=[],s=e=>{for(const t of e.children)t instanceof HTMLElement&&!t.hidden&&!t.inert&&!t.hasAttribute("disabled")&&t.getClientRects().length&&(t.tabIndex>=0?i.push(t):t.shadowRoot&&s(t.shadowRoot),s(t))};if(t&&s(t),!i.length)return;const o=i[0],n=i.at(-1);e.shiftKey&&e.composedPath().includes(o)?(e.preventDefault(),n.focus()):!e.shiftKey&&e.composedPath().includes(n)&&(e.preventDefault(),o.focus())}}}_resumeDraft(e){this._session.resumeDraft(e),this._rawYaml=e.rawYaml,this._session.yamlValid&&(this._sidebarConfig=structuredClone(this._session.config),we(this._configSource)&&(this._invalidConfig=void 0)),this._draftOffer=void 0,this._workbenchRoute=e.baselineRevision===this._baselineRevision?e.activeRoute:"review"}_discardOfferedDraft(){this._session.discardDraft(),this._draftOffer=void 0}_downloadDraft(e){const t=URL.createObjectURL(new Blob([e.rawYaml],{type:"application/x-yaml"})),i=document.createElement("a");i.href=t,i.download="sidebar-organizer-recovered-draft.yaml",i.click(),URL.revokeObjectURL(t)}_markSessionApplied(){const e=this._rawYaml.trim()?this._rawYaml:ee.stringify(this._sidebarConfig);this._session?.markApplied(e,this._sidebarConfig,this._baselineRevision)}_createStore(){this._store||(this._store=new Ly(this))}_renderSettingsOverview(){const e=this._configSource,t="home_assistant_config"===e||"home_assistant_profile"===e,i=this._profileUsers.find(e=>e.id===this._selectedProfile),s="home_assistant_profile"===e?`Personal profile — ${i?.name||this.hass.user?.name||"current user"}`:"home_assistant_config"===e?"Shared default":"static_yaml"===e?"Legacy /local YAML file":"This browser only",n=t?"Home Assistant saves layouts across devices. Collapsed groups sync separately for each account.":"static_yaml"===e?"Loaded from a legacy public YAML file. Changes are not managed by Home Assistant.":"Saved only in this browser. It will not follow the user to another device.",r="home_assistant_profile"===e?this._profileInfo:this._haConfigInfo;return o`
      <section class="settings-overview">
        <div class="settings-card">
          <div class="settings-card-heading">
            <ha-icon icon=${t?"mdi:cloud-sync-outline":"mdi:database-outline"}></ha-icon>
            <div>
              <h2>Storage and user profiles</h2>
              <p>${n}</p>
            </div>
            <span class="status-badge" data-active=${t}>${t?"Synced":"Local"}</span>
          </div>

          <div class="source-summary">
            <span>Currently editing</span>
            <strong>${s}</strong>
          </div>

          ${this._panelWarnings.map(e=>o`<ha-alert alert-type="warning" class="panel-warning">${e}</ha-alert>`)}
          ${this._invalidConfig&&ye(this._invalidConfig)?o`<ha-alert alert-type="error">
                A panel is assigned more than once. Open Organize and remove duplicate assignments before saving.
              </ha-alert>`:a}
          ${this._haConfigErrors.length?o`<ha-alert alert-type="error">${this._haConfigErrors.join(" ")}</ha-alert>`:a}
          ${t?this._renderProfileSelector():o`<ha-alert alert-type="info">
                Install and configure the Sidebar Organizer integration to sync sidebars through Home Assistant.
              </ha-alert>`}
          ${t?o`<details class="technical-details">
                <summary>Technical details and maintenance</summary>
                ${this._renderHaDiagnostics(r)}
              </details>`:a}
        </div>
      </section>
    `}_renderSidebarPreview(){const e={"--so-force-transparent-background":!0===this._sidebarConfig.force_transparent_background?"transparent":void 0};return o`
      <div id="sidebar-preview" style=${oi(e)}>
        <sidebar-dialog-preview
          .hass=${this.hass}
          ._store=${this._store}
          ._sidebarConfig=${this._sidebarConfig}
          .invalidConfig=${!this.isValidConfig}
          @item-clicked=${this._handleItemClicked}
        ></sidebar-dialog-preview>
      </div>
    `}_renderBaseConfig(){return o` <sidebar-dialog-colors
      .hass=${this.hass}
      ._store=${this._store}
      ._sidebarConfig=${this._sidebarConfig}
      @sidebar-changed=${this._handleSidebarChanged}
    ></sidebar-dialog-colors>`}_renderPanelConfig(e){return o` <sidebar-dialog-panels
      .hass=${this.hass}
      ._store=${this._store}
      ._sidebarConfig=${this._sidebarConfig}
      .workbenchMode=${e}
      @sidebar-changed=${this._handleSidebarChanged}
    ></sidebar-dialog-panels>`}_renderNewItemsConfig(){return o`
      <sidebar-dialog-new-items
        .hass=${this.hass}
        ._store=${this._store}
        ._sidebarConfig=${this._sidebarConfig}
        @sidebar-changed=${this._handleSidebarChanged}
        @item-clicked=${this._handleItemClicked}
      ></sidebar-dialog-new-items>
    `}_renderProfileSelector(){const e=this.hass.user?.id,t=[{value:"shared",label:"Shared default"},...this._profileUsers.filter(e=>e.is_active&&!e.system_generated||this.hass.user?.is_admin&&!e.is_active&&e.profile_exists).map(t=>({value:t.id,label:`${t.name}${t.id===e?" (you)":""}${t.is_active?t.profile_exists?"":" — inherited":" — deleted user"}`}))],i=this._profileUsers.find(e=>e.id===this._selectedProfile),s="home_assistant_profile"===this._configSource?this._profileInfo.allow_preference_write:this._haConfigInfo.allow_preference_write,n=Boolean("shared"!==this._selectedProfile&&(this.hass.user?.is_admin||this._selectedProfile===e)&&this._profileInfo.allow_write&&!this._saving);return o`
      <div class="profile-selector">
        <div class="profile-selector-heading">
          <strong>Sidebar used by</strong>
          <span>Select a user to manage their personal layout.</span>
        </div>
        <ha-selector
          .hass=${this.hass}
          .selector=${{select:{mode:"dropdown",options:t}}}
          .value=${this._selectedProfile}
          .disabled=${this._saving}
          @value-changed=${this._handleProfileSelected}
        ></ha-selector>
        <span>
          ${"shared"===this._selectedProfile?"A personal copy starts from the shared sidebar and stops following shared changes. Reset deletes the copy and keeps collapsed group preferences.":this._profileInfo.profile_exists?`${i?.name||this._selectedProfile} uses a personal copy. Reset deletes this layout and returns to the shared sidebar. Collapsed group preferences are kept.`:`${i?.name||this._selectedProfile} uses the shared sidebar.${n?" Applying changes creates a separate layout for this user.":""}`}
        </span>
        ${"shared"!==this._selectedProfile&&!this._profileInfo.profile_exists&&n?o`<ha-button appearance="plain" size="s" @click=${this._createSelectedProfile}
              >Create personal copy</ha-button
            >`:a}
        ${"shared"!==this._selectedProfile&&this._profileInfo.profile_exists&&n?o`<ha-button appearance="plain" size="s" @click=${this._deleteSelectedProfile}
              >Reset to shared default</ha-button
            >`:a}
        ${this.hass.user?.is_admin&&"shared"!==this._selectedProfile?o`<ha-alert alert-type="info">
              Preview uses your administrator panel access. Panels unavailable to the selected user are ignored at
              runtime.
            </ha-alert>`:a}
        ${this.hass.user?.is_admin&&n&&"shared"!==this._selectedProfile&&i?.is_active?this._renderCopyProfileControls():a}
        ${"shared"!==this._selectedProfile&&this._selectedProfile!==e||"home_assistant_config"!==this._configSource&&"home_assistant_profile"!==this._configSource?a:o`<label class="sync-groups">
              <input type="checkbox"
                .checked=${ti(this._syncCollapsedGroups)}
                ?disabled=${!s}
                @change=${this._handlePreferenceSyncChanged}
              />Sync my collapsed groups across devices
            </label>
            <span>${s?"Changes to this preference take effect immediately.":"Sync is disabled in the integration settings."}</span>`}
      </div>
    `}_renderCopyProfileControls(){const e=[{value:"shared",label:"Shared default"},...this._profileUsers.filter(e=>e.profile_exists&&e.id!==this._selectedProfile).map(e=>({value:e.id,label:e.name}))];return o`
      <div class="profile-copy-controls">
        <span>Copy configuration from</span>
        <ha-selector
          .hass=${this.hass}
          .selector=${{select:{mode:"dropdown",options:e}}}
          .value=${this._copySource}
          @value-changed=${e=>this._copySource=e.detail.value}
        ></ha-selector>
        <ha-button appearance="plain" size="s" @click=${this._copyIntoSelectedProfile}>Copy to selected user</ha-button>
      </div>
    `}_renderSyncStatus(e,t,i){const s=C.BTN_LABEL,n=t?"home_assistant_profile"===this._configSource?e.allow_write?"Personal profile synced through Home Assistant":"Personal profile is read-only":e.allow_write?"Synced to Home Assistant config":"Home Assistant config is read-only":i?"Using legacy /local YAML":"Using browser storage fallback";return o`
      <div class="header-row">
        <div class="sync-status">
          <ha-icon .icon=${t?"mdi:sync":i?"mdi:file-code-outline":"mdi:database"}></ha-icon>
          <span>${n}</span>
        </div>
        <ha-button appearance="plain" size="s" .label=${s.UPLOAD} @click=${()=>this._uploadConfigFile()}
          >${s.UPLOAD}</ha-button
        >
      </div>
    `}_renderHaDiagnostics(e){return o`
      <div class="ha-config-diagnostics">
        ${this._renderDiagnosticRow("Backend loaded",e.available||e.backend_loaded)}
        ${this._renderDiagnosticRow("Config file exists",e.exists)}
        ${this._renderDiagnosticRow("Write enabled",e.allow_write)}
        ${"home_assistant_profile"===this._configSource?this._renderDiagnosticRow("Personal profile exists",this._profileInfo.profile_exists):a}
        <span>Path: ${e.config_path||"not reported"}</span>
        ${"home_assistant_config"===this._configSource&&e.profiles_path?o`<span>Profiles: ${e.profiles_path}</span>`:a}
        ${e.storage_health?o`
              <span>Profile storage owned: ${e.storage_health.profile_directory_owned?"yes":"no"}</span>
              <span>Filesystem watcher active: ${e.storage_health.watcher_active?"yes":"no"}</span>
              ${void 0===e.storage_health.profile_count?a:o`<span>Personal profiles: ${e.storage_health.profile_count}</span>`}
            `:a}
        <span>Last modified: ${this._formatLastModified(e.last_modified)}</span>
        <span>Schema: v${e.schema_version||1}</span>
        <span>Revision: ${e.revision?e.revision.slice(0,12):"not created"}</span>
        <span>
          Previous version:
          ${"home_assistant_profile"===this._configSource?this._profileInfo.profile_backup_exists?"available":"not available":e.backup_exists?"available":"not available"}
        </span>
      </div>
      <div class="ha-config-actions">
        <ha-button
          appearance="plain"
          size="s"
          .disabled=${this._saving}
          @click=${"home_assistant_profile"===this._configSource?this._reloadHomeAssistantProfile:this._reloadHomeAssistantConfig}
          >Reload from HA config</ha-button
        >
        <ha-button appearance="plain" size="s" @click=${this._validateHomeAssistantYaml}>Validate YAML</ha-button>
        ${("home_assistant_profile"===this._configSource?this._profileInfo.profile_backup_exists:e.backup_exists)&&this.canWriteCurrentSource?o`<ha-button appearance="plain" size="s" .disabled=${this._session?.dirty} @click=${this._restorePreviousVersion}
              >Restore previous version</ha-button
            >`:a}
        <ha-button appearance="plain" size="s" @click=${this._downloadDiagnostics}>Download diagnostics</ha-button>
      </div>
    `}_renderDiagnosticRow(e,t){return o`<span>${e}: ${t?"yes":"no"}</span>`}_uploadConfigFile(){const e=document.createElement("input");e.type="file",e.accept=".yaml",e.style.display="none",e.onchange=()=>{const t=e.files?.[0];if(!t)return;this._uploading=!0;const i=new FileReader;i.onload=async e=>{try{const t=e.target?.result,i=Ce(t);if(!i.valid||!i.config)return void await x(this,`${Te.CONFIG_INVALID}\n${i.errors.join("\n")}`);const s=i.config,o=await ce(s,this.hass,!0);if("object"!=typeof o||null===o)return;if(o.valid){this._invalidConfig=void 0;if(!await w(this,Te.UPLOAD_SUCCESS_VALID_RELOAD,"OK"))return;if(this._sidebarConfig=s,"home_assistant_config"!==this._configSource&&"home_assistant_profile"!==this._configSource||(this._rawYaml=t,this._session?.setRawYaml(t)),"home_assistant_config"===this._configSource||"home_assistant_profile"===this._configSource){if(!("home_assistant_profile"===this._configSource?await this._saveHomeAssistantProfile():await this._saveHomeAssistantConfig()))return;return void window.SidebarOrganizer.run()}const e=()=>new Promise(e=>{this._configSource="browser_storage",this._useConfigFile=!1,se("browser_storage"),Q(Re.UI_CONFIG,this._sidebarConfig),le(Re.PANEL_ORDER),le(Re.HIDDEN_PANELS),e()});await e(),window.SidebarOrganizer.run()}else this._invalidConfig=o,await x(this,Te.INVALID_UPLOADED_CONFIG),this.requestUpdate()}catch(e){console.error("Error parsing YAML file",e),await x(this,e instanceof Error?e.message:String(e))}finally{this._uploading=!1}},i.onerror=()=>{this._uploading=!1,x(this,"Could not read the selected YAML file.")},i.readAsText(t)},document.body.appendChild(e),e.click(),document.body.removeChild(e)}_handleSidebarChanged(e){e.stopPropagation();const t=e.detail;this._session&&!this._session.yamlValid||(this._sidebarConfig=t,we(this._configSource)&&(this._invalidConfig=void 0),"static_yaml"===this._configSource&&this._invalidConfig&&(this._invalidConfig={...this._invalidConfig,config:t,valid:!0}),this._session&&(this._session.setConfig(t),this._sidebarConfig=structuredClone(this._session.config),this._rawYaml=this._session.rawYaml))}_applyHomeAssistantPanelValidation(e){const t=E(this.hass),i=Array.from(new Set((e.invalidItems||[]).filter(e=>e!==t))),s=[];e.hasDefaultInGroupsOrBottom&&t&&s.push(`Your default dashboard (${t}) stays fixed in the sidebar for this account, so its grouped copy is ignored. The saved configuration is unchanged.`),i.length&&s.push(`These panels are not available to the account currently previewing this sidebar, so they are preserved but skipped: ${i.join(", ")}.`),this._panelWarnings=s,this._invalidConfig=ye(e)?e:void 0}_sidebarConfigChanged(e){e.stopPropagation();const t=e.detail.config;this._session&&!this._session.yamlValid||(this._sidebarConfig=t,we(this._configSource)&&(this._invalidConfig=void 0),"static_yaml"===this._configSource&&this._invalidConfig&&(this._invalidConfig={...this._invalidConfig,config:t,valid:!0}),this._session&&(this._session.setConfig(t),this._sidebarConfig=structuredClone(this._session.config),this._rawYaml=this._session.rawYaml))}_capturePublishedSave(){return{detail:{config:structuredClone(this._sidebarConfig),configSource:this._configSource,profileUserId:this.selectedProfileUserId,useConfigFile:this._useConfigFile},yaml:this._rawYaml.trim()?this._rawYaml:ee.stringify(this._sidebarConfig),draftRawYaml:this._rawYaml,session:this._session}}_isPublishedTargetCurrent(e){return this._configSource===e.configSource&&this.selectedProfileUserId===e.profileUserId}_acceptPublishedSave(e,t){this._rawYaml===e.draftRawYaml&&(this._rawYaml=e.yaml),this._baselineRawYaml=e.yaml,this._baselineConfig=structuredClone(e.detail.config),this._baselineRevision=t,this._haConfigErrors=[],this._session===e.session&&(this._session?.acknowledgePublished(e.yaml,e.detail.config,t),this._sessionIdentity=this._currentSessionIdentity()),this.requestUpdate()}async _withSaveLock(e){if(this._saving)return!1;this._saving=!0,this.requestUpdate();try{return await e()}finally{this._saving=!1,this.requestUpdate()}}_resetLoadedSession(){this._session?.destroy(),this._session=void 0,this._sessionIdentity=void 0,this._invalidConfig=void 0}_clearServerYamlDraft(){this._rawYaml="",this._baselineRawYaml=""}_startHaConfigSubscription(){const e=this._configSubscription.begin();if("home_assistant_config"!==this._configSource||!this._connected)return;new de(this.hass).subscribe(this._handleSharedConfigChanged).then(t=>{this._connected&&"home_assistant_config"===this._configSource?this._configSubscription.accept(e,t):t()}).catch(e=>console.warn("Could not subscribe to shared sidebar changes.",e))}_legacyFrontendResourceLoaded(){return Array.from(document.scripts).some(e=>e.src.includes("/hacsfiles/sidebar-organizer/sidebar-organizer.js"))}_formatLastModified(e){return e?new Date(1e3*e).toLocaleString():"unknown"}_formatSaveError(e){const t=e instanceof Error?e.message:String(e);return t.includes("revision_conflict")||t.toLowerCase().includes("changed after")?"This sidebar changed on another device after you opened it. Reload the latest version, then apply your changes again.":t}get pickedItems(){return[...Object.values(this._sidebarConfig.custom_groups||{}).flat(),...Object.values(this._sidebarConfig.bottom_groups||{}).flat(),...this._sidebarConfig.bottom_items||[],...this._sidebarConfig.bottom_grid_items||[]]}get ungroupedItems(){const e=E(this.hass),t=new Set([...this.pickedItems,...this._sidebarConfig?.hidden_items||[],e,...this._sidebarConfig.move_settings_from_fixed?[]:["config"]]);return this._initCombiPanels.filter(e=>!t.has(e))}get uncategorizedFromCustom(){if(this._sidebarConfig[R.CUSTOM_GROUPS]&&!this._sidebarConfig[R.CUSTOM_GROUPS].hasOwnProperty(R.UNCATEGORIZED_ITEMS))return this._sidebarConfig[R.CUSTOM_GROUPS][R.UNCATEGORIZED_ITEMS]}get pickedWithoutUncategorizedFromCustom(){const e=this._sidebarConfig[R.CUSTOM_GROUPS]?.[R.UNCATEGORIZED_ITEMS]||[];return this.pickedItems.filter(t=>!e.includes(t))}get uncategorizedItems(){const e=E(this.hass),t=this.uncategorizedFromCustom||[],i=this.pickedWithoutUncategorizedFromCustom,s=this._initCombiPanels.filter(t=>!i.includes(t)&&!(this._sidebarConfig.hidden_items||[]).includes(t)&&t!==e);return Array.from(new Set([...t,...s]))}_handleItemClicked(e){e.stopPropagation();const t=e.detail;this._goToRoute("organize"),this._dialogPanels?.selectItem(t),this._desktopPreview||this._closePreview()}static get styles(){return[l`
        :host {
          --side-dialog-gutter: 0.5rem;
          --side-dialog-padding: 1rem;
          --scrollbar-thumb-color: rgba(0, 0, 0, 0.2);
          max-width: none;
          display: flex;
          margin: 0 auto;
          min-width: 0;
          width: 100%;
        }
        button {
          font: inherit;
        }
        .editor-help {
          background: var(--card-background-color);
          color: var(--primary-text-color);
          border: 1px solid var(--divider-color);
          border-radius: 14px;
          max-width: min(26rem, 80vw);
          line-height: 1.5;
        }
        .editor-help::backdrop { background: #0007; }
        .editor-help h2 { margin: 0; font-size: 1.15rem; }
        .editor-help form { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
        .editor-help a { color: inherit; }
        .editor-help button {
          min-height: 44px;
          padding: 0 16px;
          border: 0;
          border-radius: 8px;
          background: var(--secondary-background-color);
          color: inherit;
          cursor: pointer;
        }
        .workbench {
          box-sizing: border-box;
          display: grid;
          grid-template-rows: auto auto auto minmax(0, 1fr) auto;
          height: 100%;
          min-height: 0;
          overflow: hidden;
          width: 100%;
        }
        .workbench-header {
          align-items: center;
          border-block-end: 1px solid var(--divider-color);
          display: flex;
          gap: 12px;
          min-height: 64px;
          padding: 8px 12px;
        }
        .target-control,
        .task-link,
        .problems button {
          background: transparent;
          border: 0;
          color: var(--primary-text-color);
          cursor: pointer;
        }
        .target-control {
          align-items: center;
          border-radius: 10px;
          display: flex;
          gap: 10px;
          min-height: 48px;
          padding: 4px 10px;
          text-align: start;
        }
        .target-control:hover,
        .task-link:hover,
        .problems button:hover {
          background: var(--secondary-background-color);
        }
        .target-control span,
        .task-link span,
        .stage-heading,
        .card-heading > div {
          display: grid;
          min-width: 0;
        }
        .target-control small,
        .task-link small,
        summary small {
          color: var(--secondary-text-color);
          font-size: 0.78rem;
        }
        .change-target {
          color: var(--primary-color);
          font-size: .82rem;
          font-weight: 600;
          margin-inline-start: 4px;
        }
        .header-status {
          display: flex;
          flex: 1;
          flex-wrap: wrap;
          gap: 8px;
          justify-content: flex-end;
        }
        .status-chip {
          background: var(--secondary-background-color);
          border-radius: 999px;
          color: var(--secondary-text-color);
          font-size: 0.78rem;
          padding: 5px 9px;
        }
        .status-chip[data-state='draft'] { color: var(--warning-color, #f9a825); }
        .status-chip[data-state='error'] { color: var(--error-color); }
        .status-chip[data-state='valid'] { color: var(--success-color, #43a047); }
        .preview-toggle { display: inline-flex; min-height: 44px; }
        .workbench-body {
          align-items: stretch;
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          min-height: 0;
          overflow: auto;
          overscroll-behavior: contain;
        }
        .task-rail {
          align-self: start;
          background: color-mix(in srgb, var(--secondary-background-color) 46%, transparent);
          border-inline-end: 1px solid var(--divider-color);
          display: flex;
          flex-direction: column;
          gap: 4px;
          padding: 18px 12px;
          position: sticky;
          top: 0;
        }
        .rail-label {
          color: var(--secondary-text-color);
          font-size: .72rem;
          font-weight: 700;
          letter-spacing: .08em;
          padding: 0 10px 4px;
          text-transform: uppercase;
        }
        .rail-label-spaced { margin-top: 14px; }
        .task-link {
          align-items: center;
          border-radius: 10px;
          display: grid;
          gap: 8px;
          grid-template-columns: 28px minmax(0, 1fr) auto;
          min-height: 54px;
          padding: 7px 10px;
          text-align: start;
          width: 100%;
        }
        .task-link[data-active='true'] {
          background: color-mix(in srgb, var(--primary-color) 14%, transparent);
          color: var(--primary-color);
          box-shadow: inset 3px 0 var(--primary-color);
        }
        .stage-error { color: var(--error-color); }
        .editor-canvas {
          min-width: 0;
          overflow: auto;
          height: 100%;
          box-sizing: border-box;
          padding: 24px 24px 36px;
        }
        .desktop-preview {
          background: var(--primary-background-color);
          border-inline-start: 1px solid var(--divider-color);
          min-width: 0;
          overflow: auto;
          display: none;
          padding: 20px;
        }
        .preview-heading { display: grid; gap: 2px; margin: 0 auto 14px; max-width: 340px; }
        .preview-heading span { font-weight: 600; }
        .preview-heading small { color: var(--secondary-text-color); }
        .desktop-preview #sidebar-preview {
          margin-inline: auto;
          max-width: 340px;
          position: sticky;
          top: 0;
        }
        .stage { display: grid; gap: 24px; margin: 0 auto; max-width: 920px; }
        .stage-heading h1 { font-size: 1.55rem; margin: 0; }
        .stage-heading p { color: var(--secondary-text-color); line-height: 1.45; margin: 5px 0 0; }
        .settings-section {
          border-block-start: 1px solid var(--divider-color);
          display: grid;
          gap: 18px;
          min-width: 0;
          padding-block-start: 22px;
        }
        .settings-section:first-of-type { border-block-start: 0; padding-block-start: 0; }
        .section-heading h2, .section-heading p { margin: 0; }
        .section-heading h2 { font-size: 1.05rem; }
        .section-heading p { color: var(--secondary-text-color); font-size: .9rem; line-height: 1.4; margin-top: 4px; }
        .workbench-card {
          background: transparent;
          border: 0;
          border-block-start: 1px solid var(--divider-color);
          border-radius: 0;
          box-sizing: border-box;
          display: grid;
          gap: 14px;
          min-width: 0;
          padding: 22px 0 0;
        }
        .workbench-card h2, .workbench-card p { margin: 0; }
        .card-heading { display: flex; justify-content: space-between; }
        .card-heading p { color: var(--secondary-text-color); font-size: .9rem; margin-top: 4px; }
        .add-items summary, .raw-diff summary {
          align-items: center;
          cursor: pointer;
          display: flex;
          min-height: 44px;
        }
        summary span { display: grid; }
        .yaml-toolbar { align-items: center; display: flex; gap: 12px; justify-content: space-between; }
        .yaml-toolbar span { color: var(--secondary-text-color); font-size: .8rem; }
        .problems h2 { align-items: center; display: flex; gap: 8px; }
        .problems h2 span { background: var(--secondary-background-color); border-radius: 999px; font-size: .75rem; padding: 3px 7px; }
        .problems ul, .change-list { list-style: none; margin: 0; padding: 0; }
        .problems button { align-items: flex-start; border-radius: 8px; display: flex; gap: 10px; min-height: 44px; padding: 8px; text-align: start; width: 100%; }
        .problems button > span { display: grid; gap: 2px; }
        .problems button small { color: var(--secondary-text-color); }
        .problems ha-icon { color: var(--error-color); }
        .empty-state { align-items: center; color: var(--secondary-text-color); display: flex; gap: 8px; padding: 12px 0; }
        .review-grid { display: grid; gap: 14px; grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .review-summary dl { display: grid; gap: 8px; margin: 0; }
        .review-summary dl div { border-block-end: 1px solid var(--divider-color); display: flex; gap: 12px; justify-content: space-between; padding-block-end: 8px; }
        .review-summary dt { color: var(--secondary-text-color); }
        .review-summary dd { font-weight: 600; margin: 0; text-align: end; }
        .review-actions { display: flex; flex-wrap: wrap; gap: 6px; justify-content: flex-end; }
        .change-list { display: grid; gap: 8px; }
        .change-list li { overflow-wrap: anywhere; }
        .diff-columns { display: grid; gap: 12px; grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .diff-columns h3 { font-size: .85rem; margin: 0 0 6px; }
        .diff-columns pre { background: var(--code-editor-background-color, var(--secondary-background-color)); border-radius: 8px; box-sizing: border-box; font: .78rem/1.45 var(--ha-font-family-code, monospace); margin: 0; max-height: 360px; overflow: auto; padding: 12px; white-space: pre; }
        .workbench-actions {
          align-items: center;
          background: var(--mdc-theme-surface, var(--card-background-color));
          border-block-start: 1px solid var(--divider-color);
          display: flex;
          gap: 14px;
          justify-content: space-between;
          min-height: 64px;
          padding: 8px 14px;
          position: sticky;
          bottom: 0;
          z-index: 20;
        }
        .apply-state { align-items: center; color: var(--secondary-text-color); display: flex; font-size: .85rem; gap: 8px; min-width: 0; }
        .action-buttons { display: flex; flex-shrink: 0; gap: 6px; }
        .draft-recovery { margin: 10px 12px 0; }
        .workbench-notice:empty { display: none; }
        .draft-recovery > div { display: flex; flex-wrap: wrap; gap: 8px; justify-content: space-between; }
        .draft-recovery div > div:first-child { display: grid; gap: 3px; }
        .draft-recovery span { color: var(--secondary-text-color); }
        .draft-actions { display: flex; gap: 6px; }
        .preview-drawer, .preview-scrim { display: none; }
        .preview-drawer[hidden] { display: none !important; }
        .mobile-stage-select { display: none; }
        .stale-preview-alert { margin-bottom: 16px; }
        .editor-canvas[data-yaml-invalid='true'] .stage > :not(.stage-heading) {
          opacity: .68;
          pointer-events: none;
        }

        @media (min-width: 1100px) {
          .workbench-body { grid-template-columns: minmax(0, 1fr) 300px; }
          .desktop-preview { display: block; }
          .preview-toggle { display: none; }
        }

        @media (max-width: 1099px) {
          .preview-scrim {
            background: rgba(0, 0, 0, .45);
            display: block;
            inset: 0;
            opacity: 0;
            pointer-events: none;
            position: fixed;
            transition: opacity .2s ease;
            z-index: 98;
          }
          .preview-scrim[open] { opacity: 1; pointer-events: auto; }
          .preview-drawer {
            background: var(--mdc-theme-surface, var(--card-background-color));
            box-shadow: -8px 0 28px rgba(0,0,0,.25);
            display: block;
            height: 100%;
            max-width: 380px;
            overflow: auto;
            padding: 12px;
            position: fixed;
            right: 0;
            top: 0;
            transform: translateX(105%);
            transition: transform .2s ease;
            width: min(380px, 92vw);
            z-index: 99;
          }
          .preview-drawer[open] { transform: translateX(0); }
          .drawer-header { align-items: center; display: flex; justify-content: space-between; min-height: 52px; }
          .preview-drawer #sidebar-preview { margin: auto; max-width: 340px; }
        }

        @media (min-width: 1100px) and (max-width: 1199px) {
          .workbench-body { grid-template-columns: minmax(0, 1fr) 280px; }
        }

        @media (max-width: 767px) {
          .workbench-header { padding-inline: 6px; }
          .header-status { display: none; }
          .target-control { flex: 1; overflow: hidden; }
          .target-control strong { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
          .preview-toggle { min-width: 44px; }
          .preview-toggle ha-icon { font-size: initial; }
          .workbench-body { display: block; overflow: hidden; }
          .task-rail { display: none; }
          .mobile-stage-select { display: block; margin-bottom: 16px; }
          .editor-canvas { overflow: auto; padding: 18px 12px 28px; }
          .review-grid, .diff-columns { grid-template-columns: 1fr; }
          .diff-columns pre { max-width: calc(100vw - 58px); }
          .workbench-actions { align-items: stretch; flex-direction: column; gap: 6px; padding: 8px; }
          .apply-state { padding-inline: 6px; }
          .action-buttons { display: flex; flex-wrap: wrap; width: 100%; }
          .action-buttons ha-button:last-child { flex: 1 1 150px; min-width: 0; }
          .preview-drawer { box-sizing: border-box; max-width: none; padding: 8px; width: 100vw; }
          .yaml-toolbar span { display: none; }
        }
        :host [hidden] {
          display: none !important;
        }
        .target-picker {
          display: grid;
          gap: 2px;
          min-width: 130px;
        }
        .target-picker > span {
          color: var(--secondary-text-color);
          font-size: 0.75rem;
        }
        .target-picker select {
          background: transparent;
          border: 0;
          border-radius: 4px;
          color: var(--primary-text-color);
          cursor: pointer;
          font: inherit;
          font-weight: 600;
          min-height: 30px;
          max-width: 260px;
        }
        select option {
          background: var(--card-background-color, #fff);
          color: var(--primary-text-color);
        }
        .target-audience {
          color: var(--secondary-text-color);
          flex: 1;
          font-size: 0.82rem;
          margin: 0;
        }
        .issues-link {
          background: transparent;
          border: 0;
          color: var(--error-color);
          cursor: pointer;
          min-height: 44px;
        }
        .workspace-nav {
          align-items: center;
          border-bottom: 1px solid var(--divider-color);
          display: flex;
          gap: 6px;
          padding: 4px 12px;
        }
        .workspace-nav .task-link {
          display: inline-flex;
          width: auto;
          min-height: 44px;
          padding: 8px 12px;
        }
        .advanced-menu {
          margin-inline-start: auto;
        }
        .apply-state small {
          display: block;
          margin-top: 3px;
        }
        button:focus-visible,
        select:focus-visible {
          outline: 2px solid var(--primary-color);
          outline-offset: 2px;
        }
        h1:focus {
          outline: none;
        }
        .desktop-preview {
          height: 100%;
          box-sizing: border-box;
        }
        @media (max-width: 767px) {
          .workbench-header { flex-wrap: wrap; gap: 4px 8px; }
          .target-audience { order: 1; flex-basis: 100%; }
          .target-picker {
            flex: 1;
            min-width: 0;
          }
          .target-picker select {
            max-width: 100%;
          }
          .workspace-nav {
            padding: 4px 6px;
            gap: 0;
          }
          .workspace-nav .task-link {
            padding: 8px;
            font-size: 0.9rem;
            gap: 5px;
          }
          .workspace-nav .task-link ha-icon {
            width: 20px;
          }
        }
        .loading-content {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 100%;
          width: 100%;
        }
        #sidebar-dialog-wrapper {
          display: flex;
          flex-direction: row;
          gap: var(--side-dialog-padding);
          justify-content: center;
          position: relative;
          width: 100%;
        }
        @media all and (max-width: 800px), all and (max-height: 500px) {
          #sidebar-dialog-wrapper {
            flex-direction: column;
          }
          #sidebar-preview {
            max-width: none !important;
            width: 100%;
            min-height: 600px;
          }
        }

        .dialog-content > * {
          flex-basis: 0;
          flex-grow: 1;
          flex-shrink: 1;
          min-width: 0;
        }

        #sidebar-config {
          display: block;
          height: max-content;
          position: relative;
          width: 100%;
        }
        #sidebar-config *::-webkit-scrollbar {
          width: 0.2em;
          height: 0.2em;
        }
        #sidebar-config *::-webkit-scrollbar-thumb {
          background: rgba(0, 0, 0, 0.2);
          border-radius: 8px;
        }
        #sidebar-config * {
          scrollbar-width: thin;
          scrollbar-color: rgba(0, 0, 0, 0.2) transparent;
        }
        .dialog-menu {
          position: sticky;
          top: 0;
          z-index: 10;
          background-color: var(--mdc-theme-surface);
        }
        sidebar-dialog-panels {
          display: block;
          position: relative;
          max-height: calc(var(--mdc-dialog-min-height) - 50px);
          width: inherit;
          overflow-y: auto;
        }

        sidebar-dialog-panels[workbench-mode],
        :host([fullscreen]) sidebar-dialog-panels[workbench-mode] {
          max-height: none;
          overflow: visible;
        }

        :host([fullscreen]) sidebar-dialog-panels {
          --so-content-fullscreen-max-height: calc(var(--mdc-dialog-min-height) - 128px - 50px);
          max-height: var(--so-content-fullscreen-max-height);
        }

        #tabbar {
          display: flex;
          font-size: 1rem;
          overflow: hidden;
          text-transform: uppercase;
          margin-bottom: var(--side-dialog-padding);
          align-content: stretch;
          justify-content: space-around;
          align-items: stretch;
          font-weight: 500;
        }
        .tab-item {
          width: 100%;
          flex: 1 1 0%;
        }
        .tab-item[active] {
          background-color: #9b9b9b10;
        }
        :host([fullscreen]) #sidebar-preview {
          height: calc(var(--mdc-dialog-min-height) - 128px - 7px);
        }

        #sidebar-preview {
          position: sticky;
          top: 0px;
          padding: 0px;
          justify-items: center;
          max-width: 300px;
          max-height: fit-content;
          overflow: hidden;
          align-content: center;
          /* background-color: rgba(0, 0, 0, 0.2); */
          background-color: var(--primary-background-color, var(--clear-background-color, rgba(0, 0, 0, 0.2)));
          --theme-border-color: var(--divider-color, rgba(0, 0, 0, 0.12));
          --drawer-background-color: var(--so-force-transparent-background, var(--mdc-theme-surface));
        }

        .config-content {
          display: flex;
          flex-direction: column;
          gap: var(--side-dialog-gutter);
          min-height: 250px;
          justify-content: space-between;
          flex: 1;
        }

        .header-row {
          display: inline-flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
          --mdc-icon-button-size: 42px;
          gap: var(--side-dialog-gutter);
        }
        .sync-status {
          align-items: center;
          color: var(--secondary-text-color);
          display: inline-flex;
          font-size: 0.9rem;
          gap: 6px;
          min-width: 0;
        }
        .header-row.center {
          justify-content: center;
        }
        .flex {
          flex: 1;
        }

        .overlay {
          display: flex;
          align-items: stretch;
          justify-content: flex-end;
          flex-direction: column;
          /* padding-inline: 0.5rem; */
        }

        .overlay[expanded] {
          display: flex;
          position: absolute;
          width: -webkit-fill-available;
          height: -webkit-fill-available;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          gap: 2rem;
          background: var(--card-background-color);
          z-index: 100;
          padding: 1rem;
          top: 0;
          left: 0;
        }

        .invalid-config {
          display: flex;
          width: inherit;
          /* background: var(--clear-background-color); */
          place-items: center;
          flex-direction: column;
          align-items: stretch;
          gap: 1em;
          padding: 0.5em;
        }
        .invalid-config-content {
          display: flex;
          flex-direction: row;
          gap: var(--side-dialog-gutter);
          width: 100%;
          justify-content: space-around;
          background: var(--disabled-color);
        }
        .ha-config-diagnostics,
        .ha-config-actions {
          display: flex;
          flex-wrap: wrap;
          gap: var(--side-dialog-gutter);
          align-items: center;
          margin-block-start: var(--side-dialog-gutter);
        }
        .ha-config-diagnostics {
          color: var(--secondary-text-color);
          font-size: 0.9rem;
        }
        .settings-overview {
          display: grid;
          gap: 20px;
        }
        .settings-card {
          background: transparent;
          border: 0;
          display: grid;
          gap: 14px;
          padding: 0;
        }
        .settings-card-heading {
          align-items: flex-start;
          display: grid;
          gap: 12px;
          grid-template-columns: auto minmax(0, 1fr) auto;
        }
        .settings-card-heading ha-icon {
          color: var(--primary-color);
          margin-block-start: 2px;
        }
        .settings-card h2,
        .settings-card p {
          margin: 0;
        }
        .settings-card h2 {
          font-size: 1rem;
        }
        .settings-card p,
        .profile-selector-heading span {
          color: var(--secondary-text-color);
          font-size: 0.9rem;
          line-height: 1.4;
          margin-block-start: 4px;
        }
        .status-badge {
          background: var(--secondary-background-color);
          border-radius: 999px;
          color: var(--secondary-text-color);
          font-size: 0.75rem;
          font-weight: 600;
          padding: 4px 8px;
        }
        .status-badge[data-active='true'] {
          background: color-mix(in srgb, var(--success-color, #43a047) 18%, transparent);
          color: var(--success-color, #43a047);
        }
        .source-summary {
          background: var(--secondary-background-color);
          border-radius: 8px;
          display: grid;
          gap: 2px;
          padding: 10px 12px;
        }
        .source-summary span {
          color: var(--secondary-text-color);
          font-size: 0.8rem;
        }
        .technical-details {
          border-block-start: 1px solid var(--divider-color);
          padding-block-start: 12px;
        }
        .technical-details summary {
          color: var(--primary-color);
          cursor: pointer;
          font-size: 0.9rem;
          font-weight: 500;
        }
        .profile-selector,
        .profile-copy-controls {
          display: grid;
          gap: 8px;
        }
        .profile-selector {
          border-block-start: 1px solid var(--divider-color);
          padding-block-start: 12px;
        }
        .sync-groups { display: flex; align-items: center; gap: 8px; min-height: 44px; }
        .sync-groups input { width: 20px; height: 20px; accent-color: var(--primary-color); }
        .profile-selector-heading {
          display: grid;
        }
        .profile-selector > span,
        .profile-copy-controls > span {
          color: var(--secondary-text-color);
          font-size: 0.9rem;
        }
        .profile-copy-controls {
          border-block-start: 1px solid var(--divider-color);
          padding-block-start: var(--side-dialog-gutter);
        }
        @media all and (max-width: 520px) {
          .settings-card-heading {
            grid-template-columns: auto minmax(0, 1fr);
          }
          .status-badge {
            grid-column: 2;
            justify-self: start;
          }
        }
      `]}};h([c({type:Boolean,reflect:!0,attribute:"fullscreen"})],lx.prototype,"fullscreen",void 0),h([c({attribute:!1})],lx.prototype,"_mainDialog",void 0),h([c({attribute:!1})],lx.prototype,"_initConfig",void 0),h([b()],lx.prototype,"_connected",void 0),h([b()],lx.prototype,"_sidebarConfig",void 0),h([b()],lx.prototype,"_useConfigFile",void 0),h([b()],lx.prototype,"_configSource",void 0),h([b()],lx.prototype,"_configLoaded",void 0),h([b()],lx.prototype,"_initPanelOrder",void 0),h([b()],lx.prototype,"_initCombiPanels",void 0),h([b()],lx.prototype,"_newItemMap",void 0),h([b()],lx.prototype,"_newItems",void 0),h([b()],lx.prototype,"_panelConfigMap",void 0),h([b()],lx.prototype,"_pinnedGroupsMap",void 0),h([b()],lx.prototype,"_settingItemMoved",void 0),h([b()],lx.prototype,"_uncategorizedItemsGroup",void 0),h([b()],lx.prototype,"_uncategorizedIsActive",void 0),h([b()],lx.prototype,"_uploading",void 0),h([b()],lx.prototype,"_saving",void 0),h([b()],lx.prototype,"_invalidConfig",void 0),h([b()],lx.prototype,"_haConfigErrors",void 0),h([b()],lx.prototype,"_panelWarnings",void 0),h([b()],lx.prototype,"_haConfigInfo",void 0),h([b()],lx.prototype,"_profileInfo",void 0),h([b()],lx.prototype,"_profileUsers",void 0),h([b()],lx.prototype,"_selectedProfile",void 0),h([b()],lx.prototype,"_copySource",void 0),h([b()],lx.prototype,"_syncCollapsedGroups",void 0),h([b()],lx.prototype,"_haDiagnostics",void 0),h([b()],lx.prototype,"_lastLoadedHaConfigModified",void 0),h([b()],lx.prototype,"_rawYaml",void 0),h([b()],lx.prototype,"_narrow",void 0),h([b()],lx.prototype,"_workbenchRoute",void 0),h([b()],lx.prototype,"_previewOpen",void 0),h([b()],lx.prototype,"_desktopPreview",void 0),h([b()],lx.prototype,"_draftOffer",void 0),h([yt(Ne.COLORS)],lx.prototype,"_dialogColors",void 0),h([yt(Ne.PANELS)],lx.prototype,"_dialogPanels",void 0),h([yt(Ne.PREVIEW)],lx.prototype,"_dialogPreview",void 0),h([yt(Ne.NEW_ITEMS)],lx.prototype,"_dialogNewItems",void 0),h([yt("#sidebar-config")],lx.prototype,"_configSection",void 0),lx=h([_("sidebar-organizer-config-dialog")],lx);export{$t as a,Lt as b,mt as c,Bt as d,yt as e,zt as f,At as m};
