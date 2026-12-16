import React,{useEffect,useRef,useState} from 'react';
import {Icon,Link} from './components.jsx';
import {dictionary,recipes,word} from './catalog.js';
import {chapters,resources} from './library.js';

const film='/assets/video/raah-bhagnari-journey.mp4';
const sampleWords=['RAAH-0027','RAAH-0001','RAAH-0372'].map(id=>word(id)).filter(Boolean);
const historyStops=[
 {chapter:chapters[0],image:'/assets/scans/history-04.jpg',kicker:'01 · Origins',alt:'A page from the community history on Bhag and Nar.'},
 {chapter:chapters[1],image:'/assets/scans/history-06.jpg',kicker:'02 · 1800s',alt:'A history booklet page on life in Sindh.'},
 {chapter:chapters[2],image:'/assets/scans/history-08.jpg',kicker:'03 · 1947',alt:'A history booklet page on the crossing from Karachi.'},
 {chapter:chapters[3],image:'/assets/scans/history-10.jpg',kicker:'04 · Mahim',alt:'A page from the community history on life in Bombay after Partition.'}
];

function JourneyFilm(){
 const videoRef=useRef(null);
 const [paused,setPaused]=useState(false);
 useEffect(()=>{
  const video=videoRef.current;
  if(!video)return;
  const reduced=typeof window.matchMedia==='function'&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduced){video.pause();setPaused(true);return;}
  video.play().catch(()=>setPaused(true));
 },[]);
 function toggle(){
  const video=videoRef.current;
  if(!video)return;
  if(video.paused){video.play().catch(()=>{});setPaused(false);}
  else{video.pause();setPaused(true);}
 }
 return <div className="home-film">
  <div className="home-film-frame">
   <video ref={videoRef} autoPlay muted loop playsInline controls preload="metadata" poster="/assets/images/sections/journey.jpg">
    <source src={film} type="video/mp4"/>
   </video>
  </div>
  <div className="home-film-caption">
   <p>From Bhag &amp; Nar to Mahim — our story in motion</p>
   <button type="button" onClick={toggle}>{paused?'Play film':'Pause film'}</button>
  </div>
 </div>;
}

function WordRecall(){
 const [index,setIndex]=useState(0);
 const entry=sampleWords[index]||sampleWords[0];
 if(!entry)return null;
 return <article className="home-recall">
  <div>
   <div className="home-recall-top"><span>Language · {dictionary.length} words</span><button type="button" onClick={()=>setIndex(current=>(current+1)%sampleWords.length)}>Another word</button></div>
   <div className="home-word">
    <div><b lang={entry.devanagari?'hi':undefined}>{entry.devanagari||entry.headword}</b><span>{entry.headword}{entry.theme?` · ${entry.theme}`:''}</span></div>
    <p>{entry.meaning}</p>
   </div>
   <h3>The words we grew up hearing</h3>
   <p>A familiar Bhagnari word, and the way it was used at home.</p>
  </div>
  <Link to={'/words/'+entry.id}>Rediscover our language <Icon size={16}/></Link>
 </article>;
}

export default function GalleryHome(){
 useEffect(()=>{
  document.body.classList.add('home-has-cta');
  return ()=>document.body.classList.remove('home-has-cta');
 },[]);
 const recipeCount=recipes.filter(recipe=>!recipe.community).length;
 return <div className="home-screen">
  <section className="home-hero" id="top">
   <div className="home-hero-copy">
    <p className="home-kicker">A living archive of the Bhagnari community</p>
    <h1>Borders changed. Our roots remained.</h1>
    <p>From southern Balochistan through Sindh to India in 1947. A community carried its language, kitchens, and warmth across every border.</p>
    <div className="home-actions">
     <Link to="/contribute" className="home-button">Contribute a memory</Link>
     <a href="#home-memories" className="home-button home-button-ghost">Explore our heritage</a>
    </div>
    <p className="home-quiet">A photograph. A familiar word. A family recipe. A story only your grandparents remember.</p>
    <a href="#home-history" className="home-down">Discover our story <Icon size={16}/></a>
   </div>
   <div>
    <JourneyFilm/>
    <div className="home-chips">
     <span><b>01 · Origins</b> Balochistan</span>
     <span><b>02 · 1800s</b> Sindh</span>
     <span><b>03 · 1947</b> Partition</span>
     <span><b>04 · Today</b> Living heritage</span>
    </div>
   </div>
  </section>

  <section className="home-band" id="home-history">
   <div className="home-intro">
    <p className="home-kicker">History of the community</p>
    <h2>From Bhag and Nar, across the sea, to a neighbourhood rebuilt.</h2>
    <p>The Bhagnari name is traced to families from Bhag and Nar, in the Kachhi plain of Balochistan. Through the nineteenth century they made homes in Sindh. In 1947 most left Karachi by sea for Bombay, and rebuilt a neighbourhood in Mahim.</p>
   </div>
   <div className="home-history">
    {historyStops.map(stop=><article key={stop.chapter.id}>
     <img src={stop.image} alt={stop.alt}/>
     <div>
      <p>{stop.kicker}</p>
      <h3>{stop.chapter.title}</h3>
      <small>{stop.chapter.place}</small>
      <p>{stop.chapter.body}</p>
      <Link to={'/journey#'+stop.chapter.id}>Read this chapter <Icon size={16}/></Link>
     </div>
    </article>)}
   </div>
   <p className="home-history-more">{chapters[4].body} <Link to={'/journey#'+chapters[4].id}>Later journeys <Icon size={16}/></Link></p>
  </section>

  <section className="home-band home-memories" id="home-memories">
   <div className="home-memories-head">
    <div>
     <p className="home-kicker">Generations of memories</p>
     <h2>One shared heritage.</h2>
     <p>Perhaps it is the sound of a familiar language, the aroma of something cooking, or a story you heard growing up. What home means is already somewhere in this archive.</p>
    </div>
    <dl>
     <div><dt>{dictionary.length}</dt><dd>words preserved</dd></div>
     <div><dt>{recipeCount}</dt><dd>traditional recipes</dd></div>
     <div><dt>{resources.length}</dt><dd>community books</dd></div>
    </dl>
   </div>
   <div className="home-recall-grid">
    <WordRecall/>
    <article className="home-recall home-recall-split">
     <img src="/assets/images/dishes/RAAH-0027.jpg" alt="Koki, from the community cookbook."/>
     <div>
      <p>In the kitchen · Cookbook</p>
      <h3>The taste of home</h3>
      <p>Family recipes, from morning Koki to Khatti Dal, with the cook’s name kept beside the dish.</p>
      <Link to="/dishes/RAAH-0027#recipe">Explore our kitchen <Icon size={16}/></Link>
     </div>
    </article>
    <article className="home-recall home-recall-quote">
     <div>
      <p>Oral histories</p>
      <blockquote>A dish is a sentence. A word is a route. A route is somebody’s grandmother.</blockquote>
      <h3>The stories we inherited</h3>
      <p>Memories recorded by elders, and the ones a family is still ready to tell.</p>
     </div>
     <Link to="/voices">Listen to our elders <Icon size={16}/></Link>
    </article>
    <article className="home-recall home-recall-split">
     <img src="/assets/images/voice-02-portrait.jpg" alt="An elder in a pink turban."/>
     <div>
      <p>Family album</p>
      <h3>The faces we remember</h3>
      <p>Photographs of gatherings, and the quiet pictures a family still keeps at home.</p>
      <Link to="/photographs">Open the family album <Icon size={16}/></Link>
     </div>
    </article>
   </div>
   <div className="home-archive">
    <Link to="/dishes" className="home-archive-feature">
     <img src="/assets/images/dishes/RAAH-0024.jpg" alt="Khatti Dal, from the community cookbook."/>
     <div><p>{recipeCount} recipes</p><h3>Traditional recipes</h3><span>Browse the cookbook</span></div>
    </Link>
    <Link to="/words" className="home-archive-note">
     <p>{dictionary.length} words</p><h3>Bhagnari dictionary</h3><span>Search the dictionary</span>
    </Link>
    <Link to="/collections"><img src="/assets/scans/panchayat-01.jpg" alt="The opening page of the Panchayat records."/><div><p>{resources.length} community books</p><h3>Historical books</h3><span>Read the collections</span></div></Link>
    <Link to="/photographs"><img src="/assets/images/voice-03-portrait.jpg" alt="An elder seated in a doorway."/><div><p>Photographs</p><h3>Family photographs</h3><span>View photographs</span></div></Link>
    <div className="home-archive-stack">
     <Link to="/voices"><div><p>Listen</p><h3>Community voices</h3></div><Icon name="mic" size={22}/></Link>
     <Link to="/journey"><div><p>Map</p><h3>Migration journey</h3></div><Icon size={22}/></Link>
     <Link to="/community"><div><p>Shared stories</p><h3>Community pages</h3></div><Icon name="book" size={22}/></Link>
    </div>
   </div>
  </section>

  <section className="home-band home-offer" id="contribute">
   <div className="home-intro">
    <p className="home-kicker">Contribute to Raah</p>
    <h2>Somewhere in your home, a piece of our history is waiting.</h2>
    <p>An old photograph. A recipe in a notebook. A story your grandfather tells. A word you remember hearing as a child. What seems ordinary to you can be the page someone else is looking for.</p>
   </div>
   <div className="home-offer-grid">
    <Link to="/contribute?type=photograph"><Icon name="plus" size={22}/><h3>Share a photograph</h3><p>A family portrait, a wedding, or a street you still recognise.</p></Link>
    <Link to="/contribute?type=voice"><Icon name="mic" size={22}/><h3>Record a memory</h3><p>An elder’s voice, or a short story in Bhagnari or English.</p></Link>
    <Link to="/contribute?type=recipe"><Icon name="book" size={22}/><h3>Share a family recipe</h3><p>A dish from your kitchen, and the person who taught it to you.</p></Link>
    <Link to="/contribute?type=word"><Icon name="book" size={22}/><h3>Contribute a word</h3><p>A household phrase or a proverb the dictionary does not have yet.</p></Link>
    <Link to="/journey"><Icon size={22}/><h3>Tell your family’s journey</h3><p>Where your family lived, and where they rebuilt.</p></Link>
    <Link to="/contribute?type=memory&title=A%20family%20document"><Icon name="plus" size={22}/><h3>Offer a document</h3><p>A letter, an invitation, a prayer book, or a Panchayat paper.</p></Link>
   </div>
   <div className="home-offer-note">
    <p>Every submission is read by the curator. You choose how your name is credited. Nothing is published until it is approved, and your email or phone stays private.</p>
    <Link to="/contribute" className="home-button">Add your memory to Raah</Link>
   </div>
  </section>

  <section className="home-band home-close" id="community">
   <article>
    <p className="home-kicker">Ask your grandparents</p>
    <h2>Some stories are only one conversation away.</h2>
    <p>Sit with someone from an older generation. Ask about their first home, the language they spoke, or a taste they still miss.</p>
    <blockquote>What is one thing about your childhood that you wish younger generations could experience?</blockquote>
    <Link to="/contribute?type=voice" className="home-button">Start a conversation</Link>
   </article>
   <article>
    <p className="home-kicker">Community</p>
    <h2>Built by us. Kept for those who come after.</h2>
    <p>Every archive begins with a first memory. Yours could be the next.</p>
    <Link to="/contribute" className="home-button home-button-line">Make a contribution</Link>
   </article>
  </section>

  <section className="home-final">
   <p className="home-kicker">Add your page</p>
   <h2>One day, someone will come looking for their roots.</h2>
   <p>They may want to know where their family came from, what their grandparents sounded like, or how a familiar dish became part of their childhood. What is kept today is what they can find tomorrow.</p>
   <div className="home-actions">
    <Link to="/contribute" className="home-button home-button-paper">Preserve a memory</Link>
    <a href="#home-memories" className="home-button home-button-ghost">Explore the archive</a>
   </div>
   <p className="home-sign">Raah — our roots, our journeys, our stories.</p>
  </section>
  <a href="#contribute" className="home-mobile-cta">Contribute a memory</a>
 </div>;
}
