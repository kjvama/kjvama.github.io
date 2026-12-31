(() => {
  "use strict";
  function initializeChapterTool() {
    const root=document.getElementById("kjv-chapter-tool");
    if(!root||root.dataset.initialized)return;
    root.dataset.initialized="true";
    const slugs=["genesis","exodus","leviticus","numbers","deuteronomy","joshua","judges","ruth","1-samuel","2-samuel","1-kings","2-kings","1-chronicles","2-chronicles","ezra","nehemiah","esther","job","psalms","proverbs","ecclesiastes","song-of-solomon","isaiah","jeremiah","lamentations","ezekiel","daniel","hosea","joel","amos","obadiah","jonah","micah","nahum","habakkuk","zephaniah","haggai","zechariah","malachi","matthew","mark","luke","john","acts","romans","1-corinthians","2-corinthians","galatians","ephesians","philippians","colossians","1-thessalonians","2-thessalonians","1-timothy","2-timothy","titus","philemon","hebrews","james","1-peter","2-peter","1-john","2-john","3-john","jude","revelation"];
    const $=id=>root.querySelector("#"+id);
    const testament=$("kjv-tool-search-testament"),bookSelect=$("kjv-tool-search-book"),chapterSelect=$("kjv-tool-search-chapter"),searchBtn=$("kjv-tool-search-button");
    const addBtn=$("kjv-tool-add-full"),preview=$("kjv-tool-chapter-preview"),heading=$("kjv-tool-chapter-heading"),status=$("kjv-tool-chapter-status");
    const downloadRow=root.querySelector(".kjv-markdown-download-row"),filenameDisplay=$("kjv-tool-filename-display"),downloadBtn=$("kjv-tool-download");
    const cache=new Map();let current=null,documentChapters=[],generatedFilename="";
    window.addEventListener("message", async event => {
      if (event.origin !== window.location.origin || !event.data || event.data.type !== "kjvama-history-builder-select-chapter") return;
      const bookNumber = slugs.indexOf(String(event.data.book || "").toLowerCase()) + 1;
      const chapterNumber = Math.max(1, Number(event.data.chapter) || 1);
      if (bookNumber < 1) return;
      testament.value = bookNumber >= 40 ? "nt" : "all";
      fillBooks();
      bookSelect.value = String(bookNumber);
      try {
        const book = await load(bookNumber);
        chapterSelect.replaceChildren();
        book.chapters.forEach(ch => chapterSelect.add(new Option("Chapter " + ch.chapterNo, String(ch.chapterNo))));
        const selectedChapter = Math.min(chapterNumber, book.chapters.length);
        chapterSelect.value = String(selectedChapter);
        await showChapter(bookNumber, selectedChapter, true);
      } catch (error) {
        status.textContent = error.message;
      }
    });
    const title=s=>s.replace(/(^|-|\s)\w/g,c=>c.toUpperCase()).replace(/-/g," ");
    const file=n=>String(n).padStart(2,"0")+"-"+slugs[n-1]+".json";
    async function load(n){if(!cache.has(n)){const r=await fetch("/en/data/bible-json/"+file(n),{cache:"force-cache"});if(!r.ok)throw Error("Bible data could not be loaded ("+r.status+").");cache.set(n,await r.json());}return cache.get(n);}
    function fillBooks(){const old=bookSelect.value,t=testament.value,first=t==="nt"?40:1,last=t==="ot"?39:66;bookSelect.replaceChildren(new Option("All Books","all"));for(let n=first;n<=last;n++)bookSelect.add(new Option(title(slugs[n-1]),String(n)));const oldNumber=Number(old);const oldIsAllowed=old&&old!=="all"&&oldNumber>=first&&oldNumber<=last;bookSelect.value=oldIsAllowed?old:"all";}
    function fillChapters(){const n=Number(bookSelect.value);chapterSelect.replaceChildren();let count=50;if(n>0&&cache.has(n))count=cache.get(n).chapters.length;for(let c=1;c<=count;c++)chapterSelect.add(new Option("Chapter "+c,String(c)));chapterSelect.value="1";}
    function renderVerseLinks(book,chapter){preview.replaceChildren();const table=document.createElement("table");table.className="kjv-verse-link-grid";const tbody=document.createElement("tbody");for(let i=0;i<chapter.verses.length;i+=10){const tr=document.createElement("tr");for(let j=0;j<10;j++){const td=document.createElement("td");const verse=chapter.verses[i+j];if(verse){const a=document.createElement("a");a.href=(window.location.pathname.startsWith("/ko/")?"/ko":"/en")+"/bible-reading/reading-the-kjv/?book="+encodeURIComponent(slugs[book.bookNo-1])+"&chapter="+chapter.chapterNo+"&verse="+verse.verseNo;a.textContent="v."+verse.verseNo;td.append(a);}else{td.className="kjv-verse-link-empty";td.setAttribute("aria-hidden","true");}tr.append(td);}tbody.append(tr);}table.append(tbody);preview.append(table);}
    async function showChapter(n,c,updateUrl=true){try{const book=await load(n),chapter=book.chapters.find(x=>x.chapterNo===c);if(!chapter)throw Error("Chapter not found.");current={book,chapter};heading.replaceChildren(document.createTextNode(book.bookName+" "));const chapterLabel=document.createElement("span");chapterLabel.className="kjv-tool-chapter-label";chapterLabel.textContent="ch.";heading.append(chapterLabel,document.createTextNode(String(c)));renderVerseLinks(book,chapter);addBtn.disabled=false;status.textContent="";if(updateUrl){const url=new URL(window.location.href);url.searchParams.set("book",slugs[n-1]);url.searchParams.set("chapter",String(c));url.searchParams.set("verse","1");window.history.pushState({book:n,chapter:c,verse:1},"",url);}}catch(e){current=null;heading.textContent="";preview.replaceChildren();addBtn.disabled=true;status.textContent=e.message;}}
    function toMarkdown(){if(!current)return"";const {book,chapter}=current;let out="# "+book.bookName+" "+chapter.chapterNo+"\n\n",started=false;chapter.verses.forEach(v=>{if(v.paragraphStart&&started)out+="\n";const verseText=v.textContent.replace(/\[([^\]]+)\]/g,"*$1*");out+=(v.isItPilcrow?"¶ ":"")+v.verseNo+". "+verseText+"\n";started=true;});if(chapter.chapterNo===book.chapters.length&&book.closingNote)out+="\n"+book.closingNote.trim()+"\n";return out;}
    function refreshDocument(){return documentChapters.join("\n---\n\n");}
    searchBtn.addEventListener("click",()=>{if(bookSelect.value==="all"){status.textContent="Please select a book before searching.";bookSelect.focus();return;}const n=Number(bookSelect.value),c=Number(chapterSelect.value)||1;showChapter(n,c);});
    testament.addEventListener("change",()=>{fillBooks();fillChapters();});
    bookSelect.addEventListener("change",async()=>{if(bookSelect.value==="all"){fillChapters();return;}const book=await load(Number(bookSelect.value));chapterSelect.replaceChildren();book.chapters.forEach(ch=>chapterSelect.add(new Option("Chapter "+ch.chapterNo,String(ch.chapterNo))));chapterSelect.value="1";});
    addBtn.addEventListener("click",()=>{if(!current)return;const md=toMarkdown();if(documentChapters.includes(md)){status.textContent=current.book.bookName+" Chapter "+current.chapter.chapterNo+" has already been added to the Markdown document.";return;}documentChapters.push(md);if(!generatedFilename){const now=new Date(),stamp=now.getFullYear()+String(now.getMonth()+1).padStart(2,"0")+String(now.getDate()).padStart(2,"0")+"_"+String(now.getHours()).padStart(2,"0")+String(now.getMinutes()).padStart(2,"0");generatedFilename=slugs[current.book.bookNo-1]+"_chapter"+current.chapter.chapterNo+"_added_"+stamp+".md";}filenameDisplay.textContent=generatedFilename;downloadRow.hidden=false;downloadBtn.disabled=false;status.textContent=current.book.bookName+" Chapter "+current.chapter.chapterNo+" has been added to the Markdown document.";});
    downloadBtn.addEventListener("click",()=>{const blob=new Blob([refreshDocument()],{type:"text/markdown;charset=utf-8"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=generatedFilename||"kjv-reading-history.md";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
    (async()=>{const url=new URL(window.location.href);const requestedSlug=(url.searchParams.get("book")||"genesis").toLowerCase();const requestedIndex=slugs.indexOf(requestedSlug);const requestedBook=requestedIndex>=0?requestedIndex+1:1;const requestedChapter=Math.max(1,Number(url.searchParams.get("chapter"))||1);const requestedVerse=Math.max(1,Number(url.searchParams.get("verse"))||1);testament.value=requestedBook>=40?"nt":"all";fillBooks();bookSelect.value=String(requestedBook);if(!url.searchParams.has("book")||!url.searchParams.has("chapter")||!url.searchParams.has("verse")){url.searchParams.set("book",slugs[requestedBook-1]);url.searchParams.set("chapter",String(requestedChapter));url.searchParams.set("verse",String(requestedVerse));window.history.pushState({book:requestedBook,chapter:requestedChapter,verse:requestedVerse},"",url);}const book=await load(requestedBook);const chapterNumber=Math.min(requestedChapter,book.chapters.length);chapterSelect.replaceChildren();book.chapters.forEach(ch=>chapterSelect.add(new Option("Chapter "+ch.chapterNo,String(ch.chapterNo))));chapterSelect.value=String(chapterNumber);if(chapterNumber!==requestedChapter){url.searchParams.set("chapter",String(chapterNumber));window.history.replaceState({book:requestedBook,chapter:chapterNumber,verse:requestedVerse},"",url);}await showChapter(requestedBook,chapterNumber,false);})();
  }
  if(typeof document$!=="undefined"&&document$&&typeof document$.subscribe==="function")document$.subscribe(initializeChapterTool);
  else if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",initializeChapterTool,{once:true});
  else initializeChapterTool();
})();