(() => {
  "use strict";
  function initializeMarkdownViewer(){const root=document.getElementById("kjv-markdown-viewer");if(!root||root.dataset.initialized)return;root.dataset.initialized="true";
  const $=id=>root.querySelector("#"+id),file=$("kjv-viewer-file"),content=$("kjv-viewer-content"),status=$("kjv-viewer-status"),download=$("kjv-viewer-download");
  let markdown="",font=1.45,dark=false;
  const builderLink=root.querySelector(".kjv-viewer-note a");
  const bookSlugs=["genesis","exodus","leviticus","numbers","deuteronomy","joshua","judges","ruth","1-samuel","2-samuel","1-kings","2-kings","1-chronicles","2-chronicles","ezra","nehemiah","esther","job","psalms","proverbs","ecclesiastes","song-of-solomon","isaiah","jeremiah","lamentations","ezekiel","daniel","hosea","joel","amos","obadiah","jonah","micah","nahum","habakkuk","zephaniah","haggai","zechariah","malachi","matthew","mark","luke","john","acts","romans","1-corinthians","2-corinthians","galatians","ephesians","philippians","colossians","1-thessalonians","2-thessalonians","1-timothy","2-timothy","titus","philemon","hebrews","james","1-peter","2-peter","3-john","jude","revelation"];
  function findChapterReference(text,label){
    const source=String(label||"").trim().replace(/\.(md|markdown)$/i,"").split(/[\\/]/).pop();
    const filenameMatch=source.match(/^(.+?)_chapter(\d+)(?:_(?:added|downloaded)_\d{8}_\d{4})?$/i);
    if(filenameMatch){
      const slug=filenameMatch[1].toLowerCase(),index=bookSlugs.indexOf(slug);
      if(index>=0)return{book:slug,chapter:Number(filenameMatch[2])};
    }
    const heading=String(text||"").replace(/^\uFEFF/,"").match(/^#\s+(.+?)\s+(\d+)\s*$/m);
    if(!heading)return null;
    const normalize=value=>value.toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
    const bookName=normalize(heading[1]);
    const slug=bookSlugs.find(item=>normalize(item.replace(/-/g," "))===bookName);
    return slug?{book:slug,chapter:Number(heading[2])}:null;
  }
  function updateBuilderLink(text,label){
    if(!builderLink)return;
    const reference=findChapterReference(text,label);
    const url=new URL((window.location.pathname.startsWith("/ko/")?"/ko":"/en")+"/bible-reading/bible-reading-history-builder/",window.location.origin);
    if(reference&&Number.isInteger(reference.chapter)&&reference.chapter>0){
      url.searchParams.set("book",reference.book);
      url.searchParams.set("chapter",String(reference.chapter));
      url.searchParams.set("verse","1");
    }
    builderLink.href=url.pathname+url.search;
  }
  const escape=s=>s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function inline(s){return escape(s).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/\*(.+?)\*/g,"<em>$1</em>").replace(/\`(.+?)\`/g,"<code>$1</code>");}
  function render(){
    const lines=markdown.replace(/\r/g,"").split("\n");
    let html="",paragraphOpen=false,paragraphText=[],hasVerseContent=false;
    const flushText=()=>{if(paragraphText.length){const text=paragraphText.join(" ");if(hasVerseContent){const closing=text.match(/^¶\s*(.*)$/);html+=closing?"<p class=\"kjv-closing-notes\"><span class=\"kjv-pilcrow\" aria-label=\"Paragraph marker\">¶</span><span class=\"kjv-closing-notes-gutter\" aria-hidden=\"true\"></span><span class=\"kjv-closing-notes-text\">"+inline(closing[1])+"</span></p>":"<p class=\"kjv-closing-notes\"><span class=\"kjv-closing-notes-text\">"+inline(text)+"</span></p>";}else{html+="<p>"+inline(text)+"</p>";}paragraphText=[];}};
    const closeVerseParagraph=()=>{if(paragraphOpen){html+="</p>";paragraphOpen=false;}};
    for(const line of lines){
      if(!line.trim()){flushText();closeVerseParagraph();continue;}
      const h=line.match(/^(#{1,3})\s+(.+)$/);
      if(h){flushText();closeVerseParagraph();const level=h[1].length;html+="<h"+level+">"+inline(h[2])+"</h"+level+">";continue;}
      if(/^---+$/.test(line.trim())){flushText();closeVerseParagraph();html+="<hr>";continue;}
      const item=line.match(/^(¶\s*)?(\d+)\.\s+(.+)$/);
      if(item){
        flushText();
        if(item[1])closeVerseParagraph();
        if(!paragraphOpen){html+="<p class='kjv-paragraph'>";paragraphOpen=true;}
        hasVerseContent=true;
        html+="<span class='kjv-verse'><span class='kjv-verse-number' aria-label='Verse "+Number(item[2])+"'>"+Number(item[2])+"</span><span class='kjv-pilcrow'"+(item[1]?" aria-label='Paragraph marker'":" aria-hidden='true'")+">"+(item[1]?"¶":"")+"</span><span class='kjv-verse-text'>"+inline(item[3])+"</span></span>";
        continue;
      }
      closeVerseParagraph();
      paragraphText.push(line.trim());
    }
    flushText();closeVerseParagraph();
    content.innerHTML=html||"<p class='kjv-viewer-empty'>The document is empty.</p>";
    content.style.fontSize=font+"rem";
    root.classList.toggle("is-dark",dark);
    download.disabled=!markdown.trim();
  }
  function setDocument(text,label){markdown=text;updateBuilderLink(markdown,label);status.textContent=label+" · "+markdown.length.toLocaleString()+" characters.";render();}
  const browse=$("kjv-viewer-browse"),fileName=$("kjv-viewer-file-name");
  browse.addEventListener("click",()=>file.click());
  file.addEventListener("change",async()=>{const f=file.files?.[0];if(!f)return;fileName.textContent=f.name;setDocument(await f.text(),f.name);});
  $("kjv-viewer-font-down").addEventListener("click",()=>{font=Math.max(.9,Math.round((font-.1)*100)/100);render();});
  $("kjv-viewer-font-up").addEventListener("click",()=>{font=Math.min(1.8,Math.round((font+.1)*100)/100);render();});
  $("kjv-viewer-theme").addEventListener("click",e=>{dark=!dark;e.currentTarget.textContent=dark?"Light mode":"Dark mode";render();});
  const fullscreenButton=$("kjv-viewer-fullscreen");
  const syncFullscreenButton=()=>{
    const isFullscreen=document.fullscreenElement===root;
    fullscreenButton.textContent=isFullscreen?"Exit full screen":"Full screen";
    fullscreenButton.setAttribute("aria-label",isFullscreen?"Exit full screen":"Enter full screen");
    fullscreenButton.setAttribute("aria-pressed",String(isFullscreen));
  };
  fullscreenButton.addEventListener("click",async()=>{
    try{
      if(document.fullscreenElement===root)await document.exitFullscreen();
      else if(!document.fullscreenElement)await root.requestFullscreen();
    }catch(error){
      status.textContent="Unable to change full screen mode in this browser.";
    }
  });
  document.addEventListener("fullscreenchange",syncFullscreenButton);
  syncFullscreenButton();
  $("kjv-viewer-print").addEventListener("click",()=>window.print());
  download.addEventListener("click",()=>{
    const now=new Date();
    const stamp=now.getFullYear()+String(now.getMonth()+1).padStart(2,"0")+String(now.getDate()).padStart(2,"0")+"_"+String(now.getHours()).padStart(2,"0")+String(now.getMinutes()).padStart(2,"0");
    const sourceName=fileName.textContent.trim();
    const sourceBase=sourceName.replace(/\.(md|markdown)$/i,"");
    const downloadedBase=/_added_\d{8}_\d{4}$/i.test(sourceBase)
      ?sourceBase.replace(/_added_\d{8}_\d{4}$/i,"_downloaded_"+stamp)
      :sourceBase.replace(/_downloaded_\d{8}_\d{4}$/i,"")+"_downloaded_"+stamp;
    const blob=new Blob([markdown],{type:"text/markdown;charset=utf-8"}),url=URL.createObjectURL(blob),a=document.createElement("a");
    a.href=url;a.download=downloadedBase+".md";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  });
  const stored=sessionStorage.getItem("kjvama-markdown-document");if(stored){sessionStorage.removeItem("kjvama-markdown-document");setDocument(stored,"Generated chapter document");}
  }
  if(typeof document$!=="undefined"&&document$&&typeof document$.subscribe==="function")document$.subscribe(initializeMarkdownViewer);else if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",initializeMarkdownViewer,{once:true});else initializeMarkdownViewer();
})();