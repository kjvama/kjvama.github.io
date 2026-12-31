(() => {
"use strict";
const lang=()=>location.pathname.startsWith("/ko/")?"ko":"en";
const rel=()=>location.pathname.replace(/^\/(en|ko)(?=\/)/,"")||"/";
function header(){
 const h=document.querySelector(".md-header__inner");if(!h)return;
 let n=h.querySelector(".site-language-switch");
 if(!n){n=document.createElement("nav");n.className="site-language-switch";n.setAttribute("aria-label","Language");n.style.cssText="display:flex;align-items:center;gap:.55rem;margin-left:auto;padding:0 .75rem;font-size:.78rem;white-space:nowrap";h.append(n);}
 const e=document.createElement("a"),s=document.createElement("span"),k=document.createElement("a");
 e.href="/en/";e.lang="en";e.textContent="English";s.textContent="|";s.setAttribute("aria-hidden","true");k.href="/ko/";k.lang="ko";k.textContent="Korean";
 (lang()==="en"?e:k).setAttribute("aria-current","page");n.replaceChildren(e,s,k);
}
function documentSwitch(){
 const c=document.querySelector(".md-content__inner"),h=c&&c.querySelector(":scope > h1");if(!c||!h)return;
 let n=c.querySelector('[aria-label="Language selection"]');
 if(!n){n=document.createElement("nav");n.setAttribute("aria-label","Language selection");}
 n.classList.add("document-language-switch");
 n.style.cssText="display:flex;align-items:center;gap:.55rem;margin:-.35rem 0 1.25rem;font-size:.78rem";
 if(h.nextElementSibling!==n)h.insertAdjacentElement("afterend",n);
 const e=document.createElement("a"),s=document.createElement("span"),k=document.createElement("a");
 e.href="/en"+rel();e.lang="en";e.textContent="English";s.textContent="|";s.setAttribute("aria-hidden","true");k.href="/ko"+rel();k.lang="ko";k.textContent="Korean";
 (lang()==="en"?e:k).setAttribute("aria-current","page");n.replaceChildren(e,s,k);
}
function mobile(){
 if(document.getElementById("site-mobile-navigation"))return;
 const n=document.createElement("nav");n.id="site-mobile-navigation";n.className="site-mobile-navigation";n.setAttribute("aria-label","Mobile page navigation");
 const b={};const find=d=>document.querySelector(d==="back"?".md-footer__link--prev[href]":".md-footer__link--next[href]");
 [["back","Previous page","←",()=>find("back")?.click()],["forward","Next page","→",()=>find("forward")?.click()],["refresh","Refresh","↻",()=>location.reload()],["home","Home","⌂",()=>{const a=document.querySelector(".md-nav--primary .md-nav__item:first-child > a.md-nav__link[href]");if(a)a.click();else location.assign(lang()==="ko"?"/ko/":"/en/");}]].forEach(([key,label,glyph,action])=>{const x=document.createElement("button");x.type="button";x.className="site-mobile-navigation-button";x.setAttribute("aria-label",label);x.title=label;x.textContent=glyph;x.addEventListener("click",action);b[key]=x;n.append(x);});
 document.body.append(n);const update=()=>{b.back.disabled=!find("back");b.forward.disabled=!find("forward");};update();new MutationObserver(update).observe(document.body,{childList:true,subtree:true});
}
function refresh(){header();documentSwitch();mobile();}
if(typeof document$!=="undefined"&&document$&&typeof document$.subscribe==="function")document$.subscribe(refresh);
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",refresh,{once:true});else refresh();
})();