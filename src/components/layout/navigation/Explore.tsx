import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { chapters, childrenOf, directory, searchDirectory, sections, tint, type Destination } from "./directory";
import Orbit from "./Orbit";

const compact = "(max-width: 760px)";
const isCompact = () => window.matchMedia(compact).matches;

export default function Explore({path,dismiss}:{path:string;dismiss:()=>void}) {
  const [section,setSection] = useState(() =>
    sections.find(s=>s.path!=="/" && (path===s.path || path.startsWith(s.path+"/"))) || sections[0]);
  const [preview,setPreview] = useState<Destination | null>(null);
  const [query,setQuery] = useState("");
  const [inside,setInside] = useState(false);
  const [chapter,setChapter] = useState("");
  const search = useRef<HTMLInputElement>(null);
  const back = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const groups = useRef<HTMLDivElement>(null);
  const hover = useRef<number | undefined>(undefined);
  const searching = !!query.trim();
  const listed = searching ? searchDirectory(query) : childrenOf(section.group);
  const current = preview || (searching ? listed[0] : section);
  const colour = current ? tint(current) : "#67ddff";

  useEffect(()=>{
    close.current?.focus({preventScroll:true});
    setChapter(document.querySelector(".chapter-dots [aria-current=step]")?.getAttribute("href") || "");
    return () => window.clearTimeout(hover.current);
  },[]);

  function choose(next:typeof section) {
    window.clearTimeout(hover.current);
    setSection(next);
    setPreview(null);
    if(panel.current) panel.current.scrollTop=0;
  }

  function activate(next:typeof section){
    choose(next);
    if(isCompact()){
      setInside(true);
      requestAnimationFrame(()=>back.current?.focus({preventScroll:true}));
    } else {
      requestAnimationFrame(()=>panel.current?.querySelector("a")?.focus());
    }
  }

  function returnToGroups(){
    setInside(false);
    requestAnimationFrame(()=>groups.current?.querySelector<HTMLButtonElement>("[aria-pressed=true]")?.focus());
  }

  function update(value:string){
    setQuery(value);
    setPreview(null);
    if(panel.current) panel.current.scrollTop=0;
  }

  function follow(event:MouseEvent<HTMLAnchorElement>){
    if(event.ctrlKey || event.shiftKey || event.metaKey || event.altKey || event.button!==0) return;
    const hash = event.currentTarget.hash;
    dismiss();
    if(path==="/" && hash.startsWith("#forge-")){
      const target = document.getElementById(hash.slice(1));
      if(!target) return;
      event.preventDefault();
      if(window.location.hash!==hash) window.history.pushState(null,"",hash);
      target.scrollIntoView({block:"start"});
      target.tabIndex=-1;
      target.focus({preventScroll:true});
      target.addEventListener("blur",()=>target.removeAttribute("tabindex"),{once:true});
    }
  }

  return <div className="bf-frame" data-view={searching?"search":inside?"detail":"browse"}
    style={{"--bf-colour":colour} as CSSProperties}
    onKeyDown={event=>{
      if(event.key==="Escape" && query){
        event.preventDefault();
        update("");
        search.current?.focus();
      }
      if(event.key==="/" && event.target!==search.current && !event.metaKey && !event.ctrlKey && !event.altKey){
        event.preventDefault();
        search.current?.focus();
      }
    }}>
    <div className="bf-bar">
      <Link href="/" className="brand" onClick={follow}>BiT<span>FORGE</span></Link>
      <div className="bf-search" role="search">
        <i aria-hidden="true"/>
        <input ref={search} type="text" inputMode="search" aria-label="Search BiTFORGE"
          autoComplete="off" placeholder="Search BiTFORGE" maxLength={120} value={query}
          onChange={e=>update(e.target.value)}
          onKeyDown={e=>{
            if(e.nativeEvent.isComposing) return;
            if(e.key==="Enter" && searching) panel.current?.querySelector("a")?.click();
            if(e.key==="ArrowDown" && !searching && isCompact() && !inside){
              e.preventDefault();
              groups.current?.querySelector("button")?.focus();
            }
            if(e.key==="ArrowDown" && (searching || !isCompact() || inside)){
              e.preventDefault();
              panel.current?.querySelector("a")?.focus();
            }
          }}/>
        {query ? <button type="button" aria-label="Clear search" onClick={()=>{
          update("");search.current?.focus();
        }}>×</button> : <kbd aria-hidden="true">/</kbd>}
      </div>
      <button className="bf-close" ref={close} type="button" onClick={dismiss}>
        Close <span aria-hidden="true"/>
      </button>
    </div>

    <div className="bf-body" role="navigation" aria-label="Main navigation">
      {!searching && <div ref={groups} className="bf-groups" aria-label="Sections" role="group">
        {sections.map((s,i)=><button type="button" key={s.path}
          aria-pressed={s===section} aria-controls="bf-links"
          onPointerEnter={e=>{
            if(e.pointerType!=="mouse" || isCompact()) return;
            window.clearTimeout(hover.current);
            hover.current=window.setTimeout(()=>choose(s),100);
          }}
          onPointerLeave={()=>window.clearTimeout(hover.current)}
          onFocus={e=>{if(!isCompact() && e.currentTarget.matches(":focus-visible")) choose(s)}}
          onClick={()=>activate(s)}
          onKeyDown={e=>{
            if(e.key==="ArrowRight"){ e.preventDefault(); activate(s); return; }
            const target = {ArrowDown:(i+1)%sections.length, ArrowUp:(i+sections.length-1)%sections.length,
              Home:0,End:sections.length-1}[e.key];
            if(target!==undefined){
              e.preventDefault();
              groups.current?.querySelectorAll("button")[target]?.focus();
            }
          }}>
          {s.group==="Home"?"Home & chapters":s.title}<span aria-hidden="true">→</span>
        </button>)}
      </div>}

      <div className="bf-panel" id="bf-links" ref={panel}
        onKeyDown={e=>{
          if(e.key==="ArrowLeft"){
            e.preventDefault();
            if(searching) search.current?.focus();
            else returnToGroups();
          }
        }}>
        {!searching && <button className="bf-back" type="button" ref={back} onClick={returnToGroups}>← All sections</button>}
        <div className="bf-panel-title">
          {searching ? <span role="status">{listed.length} {listed.length===1?"result":"results"}</span> :
            <><span>{section.group==="Home"?"The journey":section.title}</span>
              <Link prefetch={false} href={section.path} onClick={follow}
                onFocus={()=>setPreview(null)} onPointerEnter={()=>setPreview(null)}>
                {section.group==="Home"?"Homepage":"Overview"} <span aria-hidden="true">↗</span>
              </Link></>}
        </div>
        <div key={searching?"results":section.path} className="bf-list">
          {listed.map(p=><Link key={p.path} href={p.path} prefetch={false} onClick={follow}
            aria-current={path===p.path?"page":p.path==="/"+chapter && chapter?"step":undefined}
            data-preview={current===p}
            onPointerEnter={e=>{if(e.pointerType==="mouse")setPreview(p)}} onFocus={()=>setPreview(p)}>
            <i style={{backgroundColor:tint(p),color:tint(p)}} aria-hidden="true"/>
            <span>{p.title}{searching && p.title!==p.group && <small>{p.group}</small>}</span>
            <span aria-hidden="true">↗</span>
          </Link>)}
        </div>
        {searching && !listed.length && <div className="bf-empty">
          <p>No matches. Try “cloud”, “network” or “careers”.</p>
          <button type="button" onClick={()=>{update("");search.current?.focus()}}>Clear search</button>
        </div>}
      </div>

      {current && <div className="bf-feature" aria-hidden="true">
        <Orbit key={current.path} seed={directory.indexOf(current)} colour={colour}/>
        <div className="bf-caption" key={"caption"+current.path}>
          <strong>{current.title}</strong>
          {current.summary && <p>{current.summary}</p>}
        </div>
      </div>}
    </div>

    <div className="bf-base">
      <div className="bf-chapters" role="navigation" aria-label="Homepage chapters">
        {chapters.map(c=><Link key={c.path} href={c.path} onClick={follow} prefetch={false}
          aria-current={chapter && c.path==="/"+chapter?"step":undefined}>{c.title}</Link>)}
      </div>
      <Link className="bf-project" href="/contact/request-demo" onClick={follow} prefetch={false}>
        Start a project <span aria-hidden="true">↗</span>
      </Link>
    </div>
  </div>;
}
