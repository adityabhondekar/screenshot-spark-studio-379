import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { z } from 'zod';
import { ArrowDown, ArrowRight, Phone, MapPin, Leaf, Search, Download, FileText, MessageCircle, Mail, Sparkles, Utensils, X, Menu, ChevronRight } from 'lucide-react';
import { categories, dishes, filterMenu } from '@/lib/menu';
import feast from '@/assets/feast.webp.asset.json';
import misal from '@/assets/misal.webp.asset.json';
import tikka from '@/assets/tikka.webp.asset.json';
import paneer from '@/assets/paneer.webp.asset.json';
import dessert from '@/assets/dessert.webp.asset.json';
import pdf from '@/assets/original-menu.pdf.asset.json';

export const Route = createFileRoute('/')({
 validateSearch: z.object({ category: z.string().optional(), q: z.string().optional() }),
 head: () => ({ meta: [{title:'Jevan Cuisine – By VK Hotels | Bhandara'},{name:'description',content:'Authentic Maharashtrian flavours and Indian favourites. Explore the Jevan Cuisine menu, view prices and call to order in Bhandara.'},{property:'og:title',content:'Jevan Cuisine – By VK Hotels'},{property:'og:description',content:'Authentic Flavours. Memorable Experiences. Explore our menu in Bhandara.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}] }),
 component: Restaurant,
});
const phone = 'tel:+917773996699';
const whatsapp = 'https://wa.me/917773996699';
const highlights = [
 {name:'Misal Pav',category:'Soup and Combos',image:misal,tag:'A Maharashtra favourite'},
 {name:'Paneer Tikka',category:'Tandoor and Kabab',image:tikka,tag:'From our tandoor'},
 {name:'Paneer Butter Masala',category:'Indian Main Course',image:paneer,tag:'Rich & comforting'},
 {name:'Gulab Jamun',category:'Desserts',image:dessert,tag:'A sweet finish'},
];
function Restaurant(){
 const search = Route.useSearch(); const navigate = Route.useNavigate();
 const category = categories.some(c=>c===search.category) ? search.category! : 'All';
 const query = search.q ?? ''; const visible = filterMenu(category,query);
 const [ready,setReady] = useState(false); const [navOpen,setNavOpen] = useState(false);
 useEffect(()=>setReady(true),[]);
 function selectCategory(value:string){ void navigate({search:prev=>({...prev,category:value==='All'?undefined:value}),replace:true,resetScroll:false}); }
 return <>
 <header className="site-header"><a className="brand" href="#home" aria-label="Jevan Cuisine home"><span className="brand-name">जेवण<span className="brand-dot">.</span></span><span className="brand-detail">JEVAN CUISINE<small>BY VK HOTELS</small></span></a>
 <nav className={navOpen?'main-nav is-open':'main-nav'} aria-label="Main navigation"><a href="#home" onClick={()=>setNavOpen(false)}>Home</a><a href="#menu" onClick={()=>setNavOpen(false)}>Our Menu</a><a href="#original" onClick={()=>setNavOpen(false)}>Original Menu <ArrowDown size={13}/></a><a href="#contact" onClick={()=>setNavOpen(false)}>Contact</a></nav>
 <a className="button header-call" href={phone}><Phone size={15}/> Call to Order</a><button className="mobile-toggle" aria-label={navOpen?'Close navigation':'Open navigation'} aria-expanded={navOpen} onClick={()=>setNavOpen(!navOpen)}>{navOpen?<X/>:<Menu/>}</button></header>
 <main>
 <section id="home" className="hero"><img className="hero-image" src={feast.url} width={1792} height={1008} fetchPriority="high" alt="An Indian feast with paneer curry, dal, rice and fresh naan"/><div className="hero-shade"/>
 <div className="hero-content"><div className="eyebrow"><span/> A TASTE OF MAHARASHTRA. A TOUCH OF HOME.</div><h1>Authentic Flavours.<br/><em>Memorable</em><br/>Experiences.</h1><p>Rooted in tradition. Crafted with love.<br/>Discover the heart of Indian cuisine at Jevan.</p><div className="hero-actions"><a className="button" href="#menu">Explore Menu <ArrowRight size={17}/></a><a className="button outline" href={phone}><Phone size={16}/> Call to Order</a></div><div className="hero-location"><MapPin size={14}/> Mahal Road, Bhandara <span>·</span> By VK Hotels</div></div>
 <div className="hero-seal"><Utensils size={21}/><span>TRADITION<br/>ON EVERY PLATE</span></div><a className="scroll-hint" href="#favourites">SCROLL TO DISCOVER <ArrowDown size={14}/></a>
 </section>
 <div className="quality-strip"><span><Leaf size={18}/> Fresh ingredients</span><i/><span><Utensils size={18}/> Authentic recipes</span><i/><span><Sparkles size={18}/> Made with love</span><i/><span><MapPin size={18}/> Proudly Bhandara</span></div>
 <section className="favourites section-wrap" id="favourites"><div className="section-heading"><div><div className="eyebrow maroon">FROM OUR KITCHEN, WITH LOVE</div><h2>A little taste of <em>Jevan.</em></h2></div><a className="text-link" href="#menu">Discover our full menu <ArrowRight size={17}/></a></div><div className="featured-grid">{highlights.map(h=>{const dish=dishes.find(d=>d.name===h.name);return <a className="feature-card" key={h.name} href="#menu" onClick={()=>selectCategory(h.category)}><div className="feature-image"><img src={h.image.url} alt={h.name} width={512} height={512} loading="lazy"/>{h.name==='Misal Pav'&&<span className="photo-tag">LOCAL FAVOURITE</span>}</div><div className="feature-detail"><small>{h.tag}</small><div><h3>{h.name}</h3><span>₹{dish?.price}</span></div></div></a>})}</div><p className="photo-note">Food photography is illustrative. Every price is from our original menu.</p></section>
 <section id="menu" className="menu-section"><div className="section-wrap"><div className="menu-title"><div className="eyebrow maroon">GOOD FOOD. GREAT COMPANY.</div><h2>Something for <em>every craving.</em></h2><p>From Maharashtrian classics to your all-time favourites.</p></div>
 <div className="menu-toolbar"><div><Utensils size={18}/><span>Our Menu</span><small>{dishes.length} dishes to discover</small></div><label className="search-box"><Search size={17}/><input aria-label="Search dishes" placeholder="Search for a dish..." value={query} onChange={e=>void navigate({search:prev=>({...prev,q:e.target.value||undefined}),replace:true,resetScroll:false})}/>{query&&<button aria-label="Clear search" onClick={()=>void navigate({search:prev=>({...prev,q:undefined}),replace:true,resetScroll:false})}><X size={16}/></button>}</label></div>
 <div className="menu-layout"><aside className="category-list" aria-label="Menu categories"><span className="category-caption">EXPLORE THE MENU</span>{['All',...categories].map(c=><button key={c} aria-label={c==='All'?'All Dishes':c} aria-pressed={category===c} className={category===c?'category active':'category'} onClick={()=>selectCategory(c)}>{c==='All'?'All Dishes':c}{category===c?<ChevronRight size={15}/>:<small>{filterMenu(c,'').length}</small>}</button>)}<a className="sidebar-pdf" href="#original"><FileText size={19}/><span>Prefer the original?<small>View our printed menu</small></span><ArrowRight size={16}/></a></aside>
 <div className="dish-panel"><div className="dish-panel-heading"><div><h3>{query?'Search results':category==='All'?'All Dishes':category}</h3><p>{visible.length} dishes <span>·</span> Prices in INR</p></div><span className="special-key"><Sparkles size={13}/> Jevan Special</span></div>{visible.length===0?<div className="empty-state"><Search size={28}/><h3>No dishes found</h3><p>Try another name or explore all categories.</p><button className="button" onClick={()=>void navigate({search:{},replace:true,resetScroll:false})}>Show all dishes</button></div>:<div className="dish-grid">{visible.map(d=><article className="dish-row" key={`${d.category}-${d.name}`}><div><h4>{d.name} {d.special&&<Sparkles className="dish-spark" aria-label="Jevan Special" size={13}/>}</h4><p>{d.note||d.category}</p></div><strong>₹{d.price}</strong></article>)}</div>}<div className="menu-order"><Phone size={17}/><span>Found your favourite? <a href={phone}>Call us to order</a></span><ArrowRight size={16}/></div></div></div>
 {ready&&<span className="sr-only" data-testid="menu-ready">Menu ready</span>}
 </div></section>
 <section className="original-section section-wrap" id="original"><div className="original-art"><FileText size={46} strokeWidth={1}/><span>जेवण</span><small>THE ORIGINAL MENU</small><div className="paper-line"/></div><div className="original-content"><div className="eyebrow maroon">THE MENU YOU KNOW & LOVE</div><h2>View <em>Original Menu.</em></h2><p>Explore our complete seven-page printed menu, just as you would at your table. Open it on your phone or keep a copy for later.</p><div className="original-actions"><a className="button" href={pdf.url} target="_blank" rel="noreferrer">View Original Menu <ArrowRight size={16}/></a><a className="button subtle" href={pdf.url} download="Jevan-Cuisine-Menu.pdf"><Download size={16}/> Download Menu</a></div><small className="pdf-meta">PDF FORMAT <span>·</span> 7 PAGES</small></div></section>
 <section id="contact" className="contact-section"><div className="section-wrap contact-inner"><div><div className="eyebrow">YOUR NEXT GOOD MEAL IS A CALL AWAY</div><h2>Let’s make it <em>delicious.</em></h2><p>Call to order, ask about a dish, or simply say hello.</p><div className="contact-actions"><a className="button light" href={phone}><Phone size={17}/> 7773996699</a><a className="button outline" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={18}/> Chat on WhatsApp</a></div></div><div className="contact-details"><a href="https://www.google.com/maps/search/?api=1&query=Jevan+Cuisine+VK+Hotels+Mahal+Road+Bhandara" target="_blank" rel="noreferrer"><MapPin/><div><small>FIND US</small><span>Mahal Road, Bhandara<br/>Maharashtra</span></div><ArrowRight size={16}/></a><a href="mailto:vkhotels@outlook.com"><Mail/><div><small>WRITE TO US</small><span>vkhotels@outlook.com</span></div><ArrowRight size={16}/></a></div></div></section>
 </main><footer><a className="brand" href="#home"><span className="brand-name">जेवण<span className="brand-dot">.</span></span><span className="brand-detail">JEVAN CUISINE<small>BY VK HOTELS</small></span></a><p>Mahal Road, Bhandara <span>·</span> <a href={phone}>7773996699</a></p><span className="footer-note">Authentic flavours. Always.</span></footer><a className="floating-whatsapp" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Contact Jevan Cuisine on WhatsApp"><MessageCircle size={25}/></a>
 </>;
}
