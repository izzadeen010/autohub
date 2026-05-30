import { useState, useEffect, useRef } from "react";

// ============ DATA ============
const CATEGORIES = [
  { id:"fuel",        icon:"⛽", label:"Fuel Stations",      color:"#f5a623" },
  { id:"carwash",     icon:"🚿", label:"Car Wash",           color:"#38bdf8" },
  { id:"mechanic",    icon:"🔧", label:"Mechanics",          color:"#a78bfa" },
  { id:"detailing",   icon:"🎨", label:"Detailing",          color:"#f472b6" },
  { id:"tyres",       icon:"🛞", label:"Tyre Shops",         color:"#34d399" },
  { id:"insurance",   icon:"🛡️", label:"Insurance",          color:"#fb923c" },
  { id:"accessories", icon:"🔩", label:"Accessories & Mods", color:"#e879f9" },
  { id:"panel",       icon:"🚗", label:"Panel Beaters",      color:"#60a5fa" },
  { id:"electrical",  icon:"🔋", label:"Auto Electricians",  color:"#facc15" },
  { id:"windscreen",  icon:"🪟", label:"Windscreen",         color:"#4ade80" },
  { id:"parking",     icon:"🅿️", label:"Parking",            color:"#94a3b8" },
  { id:"parts",       icon:"🧰", label:"Spare Parts",        color:"#f87171" },
];

const BUSINESSES = [
  { id:1, category:"fuel", name:"OTR Pulteney Street", suburb:"Adelaide CBD", address:"139 Angas St, Adelaide SA 5000", phone:"08 8123 4567", website:"www.otr.com.au", lat:-34.9249, lng:138.6055, rating:4.5, reviews:[{user:"James M.",stars:5,text:"Always clean, great coffee!",date:"2 days ago"},{user:"Sarah K.",stars:4,text:"Good location, a bit pricey.",date:"1 week ago"}], services:[{name:"Unleaded 91",price:"179.9c/L"},{name:"Premium 98",price:"199.9c/L"},{name:"Diesel",price:"195.9c/L"}], tags:["24/7","Barista Coffee","Car Wash","ATM","Hot Food","Ice","Gas Cylinders","Flybuys"], deals:"2 Red Bull $5 · Pie + Coffee $6", photos:["https://images.unsplash.com/photo-1545262810-77515befe149?w=600","https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600"], price:179.9, brand:"Shell/OTR", hours:{mon:"24/7",tue:"24/7",wed:"24/7",thu:"24/7",fri:"24/7",sat:"24/7",sun:"24/7"} },
  { id:2, category:"fuel", name:"BP West Terrace", suburb:"Adelaide CBD", address:"111 West Terrace, Adelaide SA 5000", phone:"08 8234 5678", website:"www.bp.com.au", lat:-34.9275, lng:138.5934, rating:4.2, reviews:[{user:"Mike T.",stars:4,text:"Convenient location, has Subway inside!",date:"3 days ago"}], services:[{name:"Unleaded 91",price:"176.9c/L"},{name:"E10",price:"172.9c/L"},{name:"Car Wash Basic",price:"$12"},{name:"Car Wash Premium",price:"$20"}], tags:["Subway","EV Charging","Car Wash","ATM","BPme Rewards"], deals:"4c/L off with Everyday Rewards", photos:["https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=600"], price:176.9, brand:"BP", hours:{mon:"6am-10pm",tue:"6am-10pm",wed:"6am-10pm",thu:"6am-10pm",fri:"6am-11pm",sat:"7am-11pm",sun:"7am-9pm"} },
  { id:3, category:"fuel", name:"Caltex Blair Athol", suburb:"Blair Athol", address:"Main North Rd, Blair Athol SA 5084", phone:"08 8345 6789", website:"", lat:-34.8554, lng:138.6035, rating:4.0, reviews:[], services:[{name:"Unleaded 91",price:"172.9c/L"},{name:"Premium 95",price:"189.9c/L"}], tags:["Barista Coffee","Hot Food","Gas Cylinders","Caltex StarCard"], deals:"Free pie with 40L fill", photos:["https://images.unsplash.com/photo-1601268741-7dd45cf9e6c8?w=600"], price:172.9, brand:"Caltex", hours:{mon:"5am-11pm",tue:"5am-11pm",wed:"5am-11pm",thu:"5am-11pm",fri:"5am-midnight",sat:"6am-midnight",sun:"6am-10pm"} },
  { id:4, category:"carwash", name:"Shineworx Car Wash", suburb:"Norwood", address:"120 The Parade, Norwood SA 5067", phone:"08 8332 9900", website:"www.shineworx.com.au", lat:-34.9207, lng:138.6368, rating:4.7, reviews:[{user:"Anna P.",stars:5,text:"Best detail job I've ever had! Car looks brand new.",date:"1 day ago"},{user:"David L.",stars:5,text:"Professional team, great results.",date:"5 days ago"}], services:[{name:"Basic Wash",price:"$19"},{name:"Full Detail Interior+Exterior",price:"$149"},{name:"Ceramic Coating",price:"$599"},{name:"Paint Correction",price:"$350"},{name:"Steam Clean Interior",price:"$89"}], tags:["Hand Wash","Steam Clean","Interior Vacuum","Wax","Ceramic Coating"], deals:"Monday special: Full detail $89", photos:["https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=600","https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=600"], price:null, brand:null, hours:{mon:"7am-6pm",tue:"7am-6pm",wed:"7am-6pm",thu:"7am-6pm",fri:"7am-7pm",sat:"7am-6pm",sun:"8am-5pm"} },
  { id:5, category:"mechanic", name:"AutoPro Mechanics", suburb:"Mile End", address:"88 Railway Tce, Mile End SA 5031", phone:"08 8234 5500", website:"www.autopro.com.au", lat:-34.9150, lng:138.5700, rating:4.8, reviews:[{user:"Chris B.",stars:5,text:"Honest, reliable, fair prices. Won't go anywhere else!",date:"2 days ago"},{user:"Emma R.",stars:5,text:"Fixed my car same day, no appointment needed.",date:"1 week ago"}], services:[{name:"Log Book Service",price:"$189"},{name:"Oil & Filter Change",price:"$89"},{name:"Brake Pad Replace",price:"$220"},{name:"Tyre Rotation",price:"$45"},{name:"Roadworthy Certificate",price:"$130"},{name:"Air Con Regas",price:"$99"}], tags:["No Appointment","RACSA Approved","EV Servicing","All Makes"], deals:"Free inspection with any service", photos:["https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=600","https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?w=600"], price:null, brand:null, hours:{mon:"7:30am-5:30pm",tue:"7:30am-5:30pm",wed:"7:30am-5:30pm",thu:"7:30am-5:30pm",fri:"7:30am-5pm",sat:"8am-12pm",sun:"Closed"} },
  { id:6, category:"detailing", name:"Gloss Boss Detailing", suburb:"Hindmarsh", address:"Port Rd, Hindmarsh SA 5007", phone:"08 8340 2200", website:"www.glossboss.com.au", lat:-34.9100, lng:138.5750, rating:4.9, reviews:[{user:"Tom W.",stars:5,text:"Absolutely incredible work. Paint looks factory fresh!",date:"3 days ago"},{user:"Lisa M.",stars:5,text:"Ceramic coating is worth every cent.",date:"2 weeks ago"}], services:[{name:"Full Detail Package",price:"$299"},{name:"Ceramic Coating (2yr)",price:"$699"},{name:"Paint Protection Film",price:"$1,200"},{name:"Interior Only Detail",price:"$149"},{name:"Engine Bay Clean",price:"$99"},{name:"Scratch & Swirl Removal",price:"$249"}], tags:["Ceramic Coating","Paint Protection","Interior Detail","Scratch Removal"], deals:"Full detail package from $299", photos:["https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=600","https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=600","https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600"], price:null, brand:null, hours:{mon:"8am-5pm",tue:"8am-5pm",wed:"8am-5pm",thu:"8am-5pm",fri:"8am-5pm",sat:"8am-4pm",sun:"Closed"} },
  { id:7, category:"tyres", name:"Bob Jane T-Marts Keswick", suburb:"Keswick", address:"Anzac Hwy, Keswick SA 5035", phone:"08 8293 1100", website:"www.bobjane.com.au", lat:-34.9390, lng:138.5800, rating:4.5, reviews:[{user:"Peter H.",stars:4,text:"Good range, competitive prices.",date:"4 days ago"}], services:[{name:"Tyre Supply & Fit (each)",price:"from $120"},{name:"Wheel Alignment",price:"$89"},{name:"Wheel Balance (per wheel)",price:"$25"},{name:"Nitrogen Fill",price:"$15"},{name:"Puncture Repair",price:"$35"}], tags:["All Brands","Alignment","Balancing","Buy Now Pay Later"], deals:"4 tyres fitted — free alignment", photos:["https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600"], price:null, brand:null, hours:{mon:"8am-5:30pm",tue:"8am-5:30pm",wed:"8am-5:30pm",thu:"8am-5:30pm",fri:"8am-5:30pm",sat:"8am-4pm",sun:"10am-3pm"} },
  { id:8, category:"insurance", name:"RAA Insurance", suburb:"Adelaide CBD", address:"55 Hindmarsh Sq, Adelaide SA 5000", phone:"13 11 11", website:"www.raa.com.au", lat:-34.9260, lng:138.6080, rating:4.3, reviews:[{user:"Karen S.",stars:4,text:"Great local SA company. Staff are very helpful.",date:"1 week ago"}], services:[{name:"Comprehensive Insurance",price:"from $65/month"},{name:"Third Party Property",price:"from $18/month"},{name:"CTP Insurance",price:"from $420/year"},{name:"Roadside Assist (add-on)",price:"$99/year"}], tags:["Comprehensive","Third Party","CTP","Roadside Assist","SA-based"], deals:"Members save up to 10%", photos:["https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600"], price:null, brand:null, hours:{mon:"8:30am-5pm",tue:"8:30am-5pm",wed:"8:30am-5pm",thu:"8:30am-5pm",fri:"8:30am-5pm",sat:"Closed",sun:"Closed"} },
  { id:9, category:"accessories", name:"Autobarn Marleston", suburb:"Marleston", address:"West Tce, Marleston SA 5033", phone:"08 8297 5500", website:"www.autobarn.com.au", lat:-34.9450, lng:138.5700, rating:4.4, reviews:[{user:"Jake R.",stars:5,text:"Huge range. Staff installed my dashcam for free!",date:"6 days ago"}], services:[{name:"Dashcam Supply & Fit",price:"from $199"},{name:"Window Tint",price:"from $299"},{name:"Sound System Install",price:"from $349"},{name:"LED Light Bar Fit",price:"from $149"},{name:"Towbar Supply & Fit",price:"from $450"}], tags:["Sound Systems","Dashcams","Window Tint","LED Lights","Bull Bars","Towbars"], deals:"Free fitting on dash cams this week", photos:["https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600"], price:null, brand:null, hours:{mon:"8am-5:30pm",tue:"8am-5:30pm",wed:"8am-5:30pm",thu:"8am-5:30pm",fri:"8am-6pm",sat:"8am-5pm",sun:"10am-4pm"} },
  { id:10, category:"panel", name:"City Panel & Paint", suburb:"Thebarton", address:"South Rd, Thebarton SA 5031", phone:"08 8352 7700", website:"", lat:-34.9200, lng:138.5680, rating:4.6, reviews:[{user:"Nic F.",stars:5,text:"Fixed my hail damage perfectly. Looked after my insurance claim too.",date:"3 days ago"}], services:[{name:"Dent Repair (small)",price:"from $150"},{name:"Dent Repair (large)",price:"from $350"},{name:"Full Panel Respray",price:"from $450"},{name:"Hail Damage Repair",price:"Insurance claim"},{name:"Scratch Repair",price:"from $200"}], tags:["Insurance Work","Dent Repair","Hail Damage","Courtesy Car","All Makes"], deals:"Free quote — same day available", photos:["https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=600"], price:null, brand:null, hours:{mon:"8am-5pm",tue:"8am-5pm",wed:"8am-5pm",thu:"8am-5pm",fri:"8am-5pm",sat:"Closed",sun:"Closed"} },
  { id:11, category:"windscreen", name:"O'Brien Glass", suburb:"Torrensville", address:"Port Rd, Torrensville SA 5031", phone:"13 16 16", website:"www.obrienglass.com.au", lat:-34.9180, lng:138.5620, rating:4.5, reviews:[{user:"Amy G.",stars:5,text:"Chip repair took 20 minutes. Insurance covered it all.",date:"2 days ago"}], services:[{name:"Windscreen Replace",price:"from $299"},{name:"Chip Repair",price:"$99"},{name:"Side Window Replace",price:"from $199"},{name:"ADAS Calibration",price:"$199"},{name:"Mobile Service",price:"Free"}], tags:["Mobile Service","Insurance Claims","Same Day","ADAS Calibration"], deals:"Chip repair often covered by insurance", photos:["https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600"], price:null, brand:null, hours:{mon:"7:30am-5pm",tue:"7:30am-5pm",wed:"7:30am-5pm",thu:"7:30am-5pm",fri:"7:30am-5pm",sat:"8am-12pm",sun:"Closed"} },
  { id:12, category:"electrical", name:"Adelaide Auto Electrics", suburb:"Edwardstown", address:"Goodwood Rd, Edwardstown SA 5039", phone:"08 8276 4400", website:"", lat:-34.9600, lng:138.5800, rating:4.7, reviews:[{user:"Sam D.",stars:5,text:"Diagnosed my electrical fault in 30 mins. Honest and fast.",date:"1 week ago"}], services:[{name:"Battery Test & Replace",price:"from $129"},{name:"Alternator Repair",price:"from $350"},{name:"EV Charger Install",price:"from $899"},{name:"Car Alarm Install",price:"from $249"},{name:"Car Audio Install",price:"from $199"}], tags:["Battery","Alternator","EV Charging Install","Car Audio","Alarm Systems"], deals:"Battery test & replace from $129", photos:["https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600"], price:null, brand:null, hours:{mon:"7:30am-5pm",tue:"7:30am-5pm",wed:"7:30am-5pm",thu:"7:30am-5pm",fri:"7:30am-4:30pm",sat:"Closed",sun:"Closed"} },
];

const QUICK_PROMPTS = [
  { text:"Cheapest petrol near me?", icon:"⛽" },
  { text:"Best car wash with steam clean?", icon:"🚿" },
  { text:"Mechanic open Saturday?", icon:"🔧" },
  { text:"Ceramic coating price?", icon:"🎨" },
  { text:"Cheap car insurance SA?", icon:"🛡️" },
  { text:"Tyre shop with wheel alignment?", icon:"🛞" },
  { text:"Windscreen chip repair cost?", icon:"🪟" },
  { text:"Panel beater for hail damage?", icon:"🚗" },
];

const DAYS = ["mon","tue","wed","thu","fri","sat","sun"];
const DAY_LABELS = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

function getDist(a,b,c,d){const R=6371,dL=(c-a)*Math.PI/180,dG=(d-b)*Math.PI/180,e=Math.sin(dL/2)**2+Math.cos(a*Math.PI/180)*Math.cos(c*Math.PI/180)*Math.sin(dG/2)**2;return R*2*Math.atan2(Math.sqrt(e),Math.sqrt(1-e));}
function fmtDist(d){return d<1?`${Math.round(d*1000)}m`:d.toFixed(1)+"km";}
function mapsLink(b){return `https://www.google.com/maps/dir/?api=1&destination=${b.lat},${b.lng}`;}

async function askAI(messages, businesses, userLoc) {
  const ctx = businesses.map(b=>{
    const dist = userLoc?` | ${fmtDist(getDist(userLoc.lat,userLoc.lng,b.lat,b.lng))} away`:"";
    const svcs = b.services.map(s=>`${s.name}${s.price?` (${s.price})`:""}`).join(", ");
    return `[${b.category.toUpperCase()}] ${b.name} | ${b.suburb}${dist} | Phone: ${b.phone} | Rating: ${b.rating}★ | Services: ${svcs} | Deals: ${b.deals||"none"}${b.price?` | Fuel: ${b.price}c/L`:""}`;
  }).join("\n");
  const sys = `You are AutoHub Adelaide's AI — a friendly expert on ALL car services in Adelaide, Australia.

DATABASE:
${ctx}

RULES:
- Be friendly, concise, use emojis
- Always mention specific business name, price, phone when recommending
- Mention distance if available
- If asked about directions say "tap Get Directions on their listing"
- Never make up businesses not in the database`;

  const res = await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:800,system:sys,messages})});
  const data = await res.json();
  return data.content?.[0]?.text||"Sorry, try again.";
}

// ============ CSS ============
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500;600&display=swap');
  *{box-sizing:border-box;margin:0;padding:0;}
  body{background:#080810;font-family:'DM Sans',sans-serif;}
  ::-webkit-scrollbar{width:3px;height:3px;} ::-webkit-scrollbar-thumb{background:#f5a623;border-radius:2px;}
  @keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
  @keyframes pulse{0%,100%{opacity:1}50%{opacity:.3}}
  @keyframes glow{0%,100%{box-shadow:0 0 24px rgba(245,166,35,.25)}50%{box-shadow:0 0 48px rgba(245,166,35,.5)}}
  @keyframes spin{to{transform:rotate(360deg)}}
  .fu{animation:fadeUp .3s ease forwards;}
  .inp{background:#141420;border:1px solid #22223a;border-radius:8px;color:#f0ede8;padding:10px 14px;width:100%;font-size:.9rem;outline:none;transition:border .2s;font-family:'DM Sans',sans-serif;}
  .inp:focus{border-color:#f5a623;} select.inp option{background:#141420;}
  .bp{background:#f5a623;color:#080810;border:none;border-radius:8px;padding:11px 22px;font-family:'Bebas Neue',sans-serif;font-size:1rem;letter-spacing:2px;cursor:pointer;transition:all .2s;}
  .bp:hover{background:#e09510;transform:translateY(-1px);} .bp:disabled{opacity:.4;cursor:not-allowed;transform:none;}
  .bo{background:none;color:#f5a623;border:1px solid rgba(245,166,35,.4);border-radius:8px;padding:9px 18px;font-family:'Bebas Neue',sans-serif;font-size:.9rem;letter-spacing:2px;cursor:pointer;transition:all .2s;}
  .bo:hover{background:rgba(245,166,35,.08);}
  .tbox{background:#141420;border:1px solid #22223a;border-radius:8px;padding:12px;cursor:pointer;transition:all .2s;display:flex;align-items:center;gap:10px;user-select:none;}
  .tbox.on{background:rgba(245,166,35,.08);border-color:rgba(245,166,35,.4);}
  .nav{padding:0 16px;height:56px;display:flex;align-items:center;gap:12px;border-bottom:1px solid #1c1c2e;position:sticky;top:0;background:rgba(8,8,16,.96);backdrop-filter:blur(10px);z-index:50;}
  .back-btn{background:#1c1c2e;border:none;color:#aaa;cursor:pointer;border-radius:8px;width:34px;height:34px;font-size:1rem;flex-shrink:0;}
  .logo{font-family:'Bebas Neue',sans-serif;font-size:1.2rem;letter-spacing:3px;}
  .pill{border-radius:20px;padding:3px 11px;font-size:.72rem;display:inline-flex;align-items:center;gap:4px;}
  .star{color:#f5a623;}
`;

// ============ STAR COMPONENT ============
function Stars({n,size=".85rem"}){
  return <span style={{color:"#f5a623",fontSize:size}}>{"★".repeat(Math.round(n))}{"☆".repeat(5-Math.round(n))}<span style={{color:"#666",fontSize:".75rem",marginLeft:4}}>{n}</span></span>;
}

// ============ BUSINESS CARD (Browse) ============
function BCard({b,userLoc,onClick}){
  const cat=CATEGORIES.find(c=>c.id===b.category);
  const dist=userLoc&&b.lat?getDist(userLoc.lat,userLoc.lng,b.lat,b.lng):null;
  return(
    <div onClick={onClick} style={{background:"#111118",border:"1px solid #1c1c2e",borderRadius:10,padding:"16px 18px",cursor:"pointer",transition:"all .2s",marginBottom:10}} onMouseOver={e=>e.currentTarget.style.borderColor="#f5a623"} onMouseOut={e=>e.currentTarget.style.borderColor="#1c1c2e"}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:10}}>
        <div style={{flex:1}}>
          <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:6}}>
            <span className="pill" style={{background:`${cat?.color}22`,border:`1px solid ${cat?.color}44`,color:cat?.color}}>{cat?.icon} {cat?.label}</span>
            {dist&&<span className="pill" style={{background:"#1c1c2e",color:"#888"}}>📍 {fmtDist(dist)}</span>}
          </div>
          <div style={{fontSize:"1rem",fontWeight:600,marginBottom:2}}>{b.name}</div>
          <div style={{color:"#555",fontSize:".78rem",marginBottom:6}}>{b.suburb}</div>
          <Stars n={b.rating}/>
          {b.price&&<span style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"1.4rem",color:"#f5a623",letterSpacing:2,marginLeft:10}}>{b.price}¢</span>}
        </div>
        {b.photos?.[0]&&<img src={b.photos[0]} alt="" style={{width:72,height:72,borderRadius:8,objectFit:"cover",flexShrink:0}}/>}
      </div>
      {b.deals&&<div style={{marginTop:8,fontSize:".78rem",color:"#f5a623",background:"rgba(245,166,35,.08)",borderRadius:6,padding:"5px 10px"}}>🏷️ {b.deals}</div>}
    </div>
  );
}

// ============ BUSINESS PAGE ============
function BusinessPage({b,userLoc,onBack}){
  const cat=CATEGORIES.find(c=>c.id===b.category);
  const dist=userLoc&&b.lat?getDist(userLoc.lat,userLoc.lng,b.lat,b.lng):null;
  const [photoIdx,setPhotoIdx]=useState(0);
  const [reviewText,setReviewText]=useState("");
  const [reviewStars,setReviewStars]=useState(5);
  const [reviewName,setReviewName]=useState("");
  const [reviews,setReviews]=useState(b.reviews||[]);
  const [showReviewForm,setShowReviewForm]=useState(false);

  const submitReview=()=>{
    if(!reviewText.trim()||!reviewName.trim()) return;
    setReviews(prev=>[{user:reviewName,stars:reviewStars,text:reviewText,date:"Just now"},...prev]);
    setReviewText(""); setReviewName(""); setShowReviewForm(false);
  };

  return(
    <div style={{fontFamily:"'DM Sans',sans-serif",minHeight:"100vh",background:"#080810",color:"#f0ede8"}}>
      <style>{CSS}</style>
      <div className="nav">
        <button className="back-btn" onClick={onBack}>←</button>
        <span style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:".9rem",letterSpacing:2,flex:1,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{b.name}</span>
        <a href={mapsLink(b)} target="_blank" rel="noopener noreferrer" style={{background:"#f5a623",color:"#080810",borderRadius:8,padding:"6px 14px",fontSize:".8rem",fontFamily:"'Bebas Neue',sans-serif",letterSpacing:1,textDecoration:"none",flexShrink:0}}>🗺️ DIRECTIONS</a>
      </div>

      {/* Photo Gallery */}
      {b.photos?.length>0&&(
        <div style={{position:"relative",height:240,overflow:"hidden",background:"#111"}}>
          <img src={b.photos[photoIdx]} alt="" style={{width:"100%",height:"100%",objectFit:"cover",opacity:.9}}/>
          <div style={{position:"absolute",inset:0,background:"linear-gradient(to bottom,transparent 50%,#080810)"}}/>
          {b.photos.length>1&&(
            <div style={{position:"absolute",bottom:12,left:"50%",transform:"translateX(-50%)",display:"flex",gap:6}}>
              {b.photos.map((_,i)=><div key={i} onClick={()=>setPhotoIdx(i)} style={{width:i===photoIdx?20:7,height:7,borderRadius:4,background:i===photoIdx?"#f5a623":"rgba(255,255,255,.4)",cursor:"pointer",transition:"all .2s"}}/>)}
            </div>
          )}
          {b.photos.length>1&&<>
            <button onClick={()=>setPhotoIdx(p=>(p-1+b.photos.length)%b.photos.length)} style={{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",background:"rgba(0,0,0,.5)",border:"none",color:"#fff",borderRadius:"50%",width:36,height:36,cursor:"pointer",fontSize:"1rem"}}>‹</button>
            <button onClick={()=>setPhotoIdx(p=>(p+1)%b.photos.length)} style={{position:"absolute",right:12,top:"50%",transform:"translateY(-50%)",background:"rgba(0,0,0,.5)",border:"none",color:"#fff",borderRadius:"50%",width:36,height:36,cursor:"pointer",fontSize:"1rem"}}>›</button>
          </>}
        </div>
      )}

      <div style={{maxWidth:700,margin:"0 auto",padding:"24px 16px 60px"}}>
        {/* Header */}
        <div style={{marginBottom:20}}>
          <span className="pill" style={{background:`${cat?.color}22`,border:`1px solid ${cat?.color}44`,color:cat?.color,marginBottom:10,display:"inline-flex"}}>{cat?.icon} {cat?.label}</span>
          <h1 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"clamp(1.8rem,5vw,2.5rem)",letterSpacing:2,marginBottom:4}}>{b.name}</h1>
          <div style={{display:"flex",alignItems:"center",gap:12,flexWrap:"wrap",marginBottom:8}}>
            <Stars n={b.rating} size="1rem"/>
            <span style={{color:"#555",fontSize:".82rem"}}>({reviews.length} reviews)</span>
            {dist&&<span className="pill" style={{background:"#1c1c2e",color:"#aaa"}}>📍 {fmtDist(dist)} away</span>}
          </div>
          <div style={{color:"#666",fontSize:".85rem"}}>📍 {b.address}</div>
          {b.phone&&<div style={{color:"#aaa",fontSize:".85rem",marginTop:4}}>📞 <a href={`tel:${b.phone}`} style={{color:"#f5a623",textDecoration:"none"}}>{b.phone}</a></div>}
          {b.website&&<div style={{marginTop:4}}><a href={`https://${b.website}`} target="_blank" rel="noopener noreferrer" style={{color:"#60a5fa",fontSize:".82rem"}}>🌐 {b.website}</a></div>}
        </div>

        {/* Deals */}
        {b.deals&&<div style={{background:"rgba(245,166,35,.08)",border:"1px solid rgba(245,166,35,.2)",borderRadius:10,padding:"12px 16px",marginBottom:20,color:"#f5a623",fontSize:".9rem"}}>🏷️ <strong>Today's Deal:</strong> {b.deals}</div>}

        {/* Services & Prices */}
        <div style={{marginBottom:24}}>
          <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"1.1rem",letterSpacing:3,color:"#f5a623",marginBottom:12}}>SERVICES & PRICES</div>
          {b.services.map((s,i)=>(
            <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 14px",background:i%2===0?"#111118":"#0f0f1a",borderRadius:6,marginBottom:4}}>
              <span style={{fontSize:".9rem",color:"#ddd"}}>{s.name}</span>
              <span style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"1rem",color:"#f5a623",letterSpacing:1}}>{s.price||"POA"}</span>
            </div>
          ))}
        </div>

        {/* Tags */}
        <div style={{marginBottom:24}}>
          <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"1.1rem",letterSpacing:3,color:"#f5a623",marginBottom:12}}>FEATURES</div>
          <div style={{display:"flex",flexWrap:"wrap",gap:7}}>
            {b.tags.map(t=><span key={t} className="pill" style={{background:"#1c1c2e",color:"#aaa",border:"1px solid #2a2a3e"}}>{t}</span>)}
          </div>
        </div>

        {/* Opening Hours */}
        <div style={{marginBottom:24}}>
          <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"1.1rem",letterSpacing:3,color:"#f5a623",marginBottom:12}}>OPENING HOURS</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:5}}>
            {DAYS.map((d,i)=>(
              <div key={d} style={{background:"#111118",borderRadius:6,padding:"8px 4px",textAlign:"center",border:d===["mon","tue","wed","thu","fri","sat","sun"][new Date().getDay()-1]?"1px solid #f5a623":"1px solid #1c1c2e"}}>
                <div style={{fontSize:".62rem",color:"#555",marginBottom:4}}>{DAY_LABELS[i]}</div>
                <div style={{fontSize:".62rem",color:b.hours[d]==="24/7"?"#f5a623":b.hours[d]==="Closed"?"#ef4444":"#ccc"}}>{b.hours[d]||"—"}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Directions */}
        <a href={mapsLink(b)} target="_blank" rel="noopener noreferrer" style={{display:"flex",alignItems:"center",justifyContent:"center",gap:10,background:"#1c1c2e",border:"1px solid #2a2a3e",borderRadius:10,padding:"14px",color:"#f0ede8",textDecoration:"none",fontSize:".9rem",marginBottom:24,transition:"all .2s"}} onMouseOver={e=>e.currentTarget.style.borderColor="#f5a623"} onMouseOut={e=>e.currentTarget.style.borderColor="#2a2a3e"}>
          🗺️ Get Directions on Google Maps {dist&&<span style={{color:"#f5a623",fontFamily:"'Bebas Neue',sans-serif"}}>{fmtDist(dist)}</span>}
        </a>

        {/* Reviews */}
        <div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
            <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"1.1rem",letterSpacing:3,color:"#f5a623"}}>REVIEWS ({reviews.length})</div>
            <button className="bo" style={{padding:"6px 14px",fontSize:".82rem"}} onClick={()=>setShowReviewForm(!showReviewForm)}>
              {showReviewForm?"Cancel":"+ Write Review"}
            </button>
          </div>

          {showReviewForm&&(
            <div className="fu" style={{background:"#111118",border:"1px solid #2a2a3e",borderRadius:10,padding:16,marginBottom:16}}>
              <div style={{marginBottom:10}}>
                <label style={{fontSize:".72rem",color:"#666",letterSpacing:1,display:"block",marginBottom:5}}>YOUR NAME</label>
                <input className="inp" placeholder="e.g. John S." value={reviewName} onChange={e=>setReviewName(e.target.value)}/>
              </div>
              <div style={{marginBottom:10}}>
                <label style={{fontSize:".72rem",color:"#666",letterSpacing:1,display:"block",marginBottom:8}}>RATING</label>
                <div style={{display:"flex",gap:6}}>
                  {[1,2,3,4,5].map(n=>(
                    <button key={n} onClick={()=>setReviewStars(n)} style={{background:"none",border:"none",fontSize:"1.6rem",cursor:"pointer",color:n<=reviewStars?"#f5a623":"#333",transition:"color .15s"}}>★</button>
                  ))}
                </div>
              </div>
              <div style={{marginBottom:12}}>
                <label style={{fontSize:".72rem",color:"#666",letterSpacing:1,display:"block",marginBottom:5}}>YOUR REVIEW</label>
                <textarea className="inp" rows={3} placeholder="Share your experience..." value={reviewText} onChange={e=>setReviewText(e.target.value)} style={{resize:"vertical"}}/>
              </div>
              <button className="bp" onClick={submitReview} disabled={!reviewText.trim()||!reviewName.trim()}>SUBMIT REVIEW</button>
            </div>
          )}

          {reviews.length===0&&<div style={{color:"#444",fontSize:".85rem",textAlign:"center",padding:"24px 0"}}>No reviews yet — be the first!</div>}
          {reviews.map((r,i)=>(
            <div key={i} className="fu" style={{background:"#111118",border:"1px solid #1c1c2e",borderRadius:10,padding:"14px 16px",marginBottom:10}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                <div style={{fontWeight:600,fontSize:".88rem"}}>{r.user}</div>
                <div style={{color:"#444",fontSize:".75rem"}}>{r.date}</div>
              </div>
              <div style={{marginBottom:6}}><Stars n={r.stars} size=".85rem"/></div>
              <div style={{color:"#aaa",fontSize:".85rem",lineHeight:1.5}}>{r.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============ MAIN APP ============
export default function App(){
  const [screen,setScreen]=useState("home");
  const [userLoc,setUserLoc]=useState(null);
  const [locStatus,setLocStatus]=useState("idle");
  const [businesses,setBusinesses]=useState(BUSINESSES);
  const [filterCat,setFilterCat]=useState(null);
  const [filterText,setFilterText]=useState("");
  const [selectedBiz,setSelectedBiz]=useState(null);
  const [aiMessages,setAiMessages]=useState([]);
  const [aiInput,setAiInput]=useState("");
  const [aiLoading,setAiLoading]=useState(false);
  const [regCat,setRegCat]=useState(null);
  const [regStep,setRegStep]=useState(1);
  const [regDone,setRegDone]=useState(false);
  const [regData,setRegData]=useState({name:"",suburb:"",address:"",phone:"",email:"",ownerName:"",website:"",services:[{name:"",price:""}],deals:"",hours:{mon:"",tue:"",wed:"",thu:"",fri:"",sat:"",sun:""}});
  const messagesEnd=useRef(null);

  useEffect(()=>{
    if(!navigator.geolocation){setLocStatus("denied");return;}
    setLocStatus("loading");
    navigator.geolocation.getCurrentPosition(p=>{setUserLoc({lat:p.coords.latitude,lng:p.coords.longitude});setLocStatus("granted");},()=>setLocStatus("denied"),{timeout:8000});
  },[]);

  useEffect(()=>{messagesEnd.current?.scrollIntoView({behavior:"smooth"});},[aiMessages]);

  const bWithDist=businesses.map(b=>({...b,distance:userLoc&&b.lat?getDist(userLoc.lat,userLoc.lng,b.lat,b.lng):null}));
  const filtered=bWithDist.filter(b=>{
    if(filterCat&&b.category!==filterCat)return false;
    if(filterText&&!`${b.name} ${b.suburb} ${b.tags?.join(" ")||""}`.toLowerCase().includes(filterText.toLowerCase()))return false;
    return true;
  }).sort((a,b)=>a.distance!==null&&b.distance!==null?a.distance-b.distance:b.rating-a.rating);

  const sendAI=async(q)=>{
    const question=q||aiInput.trim();
    if(!question||aiLoading)return;
    const newMsgs=[...aiMessages,{role:"user",content:question}];
    setAiMessages(newMsgs);setAiInput("");setAiLoading(true);
    try{const reply=await askAI(newMsgs.map(m=>({role:m.role,content:m.content})),bWithDist,userLoc);setAiMessages([...newMsgs,{role:"assistant",content:reply}]);}
    catch{setAiMessages([...newMsgs,{role:"assistant",content:"Sorry, try again 🙏"}]);}
    setAiLoading(false);
  };

  const goAI=(q)=>{setScreen("ai");if(q)setTimeout(()=>sendAI(q),100);};

  // Business page
  if(screen==="biz"&&selectedBiz) return <BusinessPage b={bWithDist.find(b=>b.id===selectedBiz)} userLoc={userLoc} onBack={()=>setScreen("browse")}/>;

  // ====== HOME ======
  if(screen==="home") return(
    <div style={{fontFamily:"'DM Sans',sans-serif",minHeight:"100vh",background:"#080810",color:"#f0ede8"}}>
      <style>{CSS}</style>
      <div className="nav">
        <span className="logo">AUTO<span style={{color:"#f5a623"}}>HUB</span> <span style={{color:"#333",fontSize:".8rem"}}>ADELAIDE</span></span>
        <div style={{display:"flex",gap:16,marginLeft:"auto"}}>
          <button style={{background:"none",border:"none",color:"#666",cursor:"pointer",fontSize:".85rem"}} onClick={()=>setScreen("browse")}>Browse</button>
          <button style={{background:"none",border:"none",color:"#666",cursor:"pointer",fontSize:".85rem"}} onClick={()=>setScreen("register")}>List Free</button>
        </div>
      </div>

      <div style={{flex:1,padding:"48px 20px 24px",maxWidth:640,margin:"0 auto",textAlign:"center"}}>
        <div style={{fontSize:".68rem",letterSpacing:5,color:"#f5a623",marginBottom:14,fontFamily:"'Bebas Neue',sans-serif"}}>ADELAIDE'S AUTO DIRECTORY</div>
        <h1 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"clamp(3rem,10vw,5.5rem)",letterSpacing:3,lineHeight:1,marginBottom:12}}>
          EVERYTHING<br/>YOUR CAR<br/><span style={{color:"#f5a623"}}>NEEDS.</span>
        </h1>
        <p style={{color:"#555",marginBottom:36,fontSize:".95rem"}}>Fuel · Mechanics · Detailing · Tyres · Insurance & more</p>

        {/* AI Box */}
        <div style={{background:"#111118",border:"1px solid #2a2a3e",borderRadius:16,padding:20,marginBottom:20,animation:"glow 3s ease-in-out infinite"}}>
          <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:14}}>
            <div style={{width:38,height:38,borderRadius:"50%",background:"linear-gradient(135deg,#f5a623,#e09510)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.1rem",flexShrink:0}}>🤖</div>
            <div style={{textAlign:"left"}}>
              <div style={{fontFamily:"'Bebas Neue',sans-serif",letterSpacing:2,fontSize:".95rem"}}>AI ASSISTANT</div>
              <div style={{fontSize:".68rem",color:locStatus==="granted"?"#22c55e":"#555"}}>{locStatus==="granted"?"● Your location is active — finding nearest services":"● Ask me anything about cars in Adelaide"}</div>
            </div>
          </div>
          <div style={{display:"flex",gap:8}}>
            <input className="inp" placeholder="e.g. cheapest petrol near me, ceramic coating price..." value={aiInput} onChange={e=>setAiInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&aiInput.trim()&&goAI(aiInput)} style={{flex:1,background:"#0d0d18"}}/>
            <button className="bp" style={{flexShrink:0,padding:"10px 16px"}} onClick={()=>aiInput.trim()&&goAI(aiInput)}>ASK</button>
          </div>
        </div>

        {/* Quick Prompts */}
        <div style={{display:"flex",flexWrap:"wrap",gap:7,justifyContent:"center",marginBottom:44}}>
          {QUICK_PROMPTS.map((p,i)=>(
            <button key={i} onClick={()=>goAI(p.text)} style={{background:"#111118",border:"1px solid #1c1c2e",borderRadius:20,padding:"7px 14px",fontSize:".78rem",color:"#999",cursor:"pointer",transition:"all .2s",display:"flex",alignItems:"center",gap:5}} onMouseOver={e=>{e.currentTarget.style.borderColor="#f5a623";e.currentTarget.style.color="#f5a623";}} onMouseOut={e=>{e.currentTarget.style.borderColor="#1c1c2e";e.currentTarget.style.color="#999";}}>
              {p.icon} {p.text}
            </button>
          ))}
        </div>

        {/* Categories */}
        <div style={{fontSize:".65rem",letterSpacing:4,color:"#333",marginBottom:14,fontFamily:"'Bebas Neue',sans-serif"}}>BROWSE BY CATEGORY</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8}}>
          {CATEGORIES.map(cat=>(
            <button key={cat.id} onClick={()=>{setFilterCat(cat.id);setScreen("browse");}} style={{background:"#111118",border:"1px solid #1c1c2e",borderRadius:10,padding:"14px 6px",cursor:"pointer",transition:"all .2s",display:"flex",flexDirection:"column",alignItems:"center",gap:5}} onMouseOver={e=>{e.currentTarget.style.borderColor=cat.color;e.currentTarget.style.background=`${cat.color}11`;}} onMouseOut={e=>{e.currentTarget.style.borderColor="#1c1c2e";e.currentTarget.style.background="#111118";}}>
              <span style={{fontSize:"1.4rem"}}>{cat.icon}</span>
              <span style={{fontSize:".65rem",color:"#777",textAlign:"center",lineHeight:1.3}}>{cat.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div style={{borderTop:"1px solid #1c1c2e",padding:"14px 20px",textAlign:"center",fontSize:".72rem",color:"#2a2a3e"}}>
        AutoHub Adelaide · {businesses.length} businesses · <span style={{color:"#f5a623",cursor:"pointer"}} onClick={()=>setScreen("register")}>List yours free →</span>
      </div>
    </div>
  );

  // ====== AI ======
  if(screen==="ai") return(
    <div style={{fontFamily:"'DM Sans',sans-serif",height:"100vh",background:"#080810",color:"#f0ede8",display:"flex",flexDirection:"column"}}>
      <style>{CSS}</style>
      <div className="nav">
        <button className="back-btn" onClick={()=>setScreen("home")}>←</button>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:32,height:32,borderRadius:"50%",background:"linear-gradient(135deg,#f5a623,#e09510)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:".95rem"}}>🤖</div>
          <div>
            <div style={{fontFamily:"'Bebas Neue',sans-serif",letterSpacing:2,fontSize:".9rem"}}>AUTOHUB AI</div>
            <div style={{fontSize:".65rem",color:locStatus==="granted"?"#22c55e":"#555"}}>{locStatus==="granted"?"● Location active":"● Adelaide-wide"}</div>
          </div>
        </div>
        <button onClick={()=>setScreen("browse")} style={{marginLeft:"auto",background:"none",border:"1px solid #2a2a3e",borderRadius:8,color:"#777",cursor:"pointer",padding:"5px 12px",fontSize:".78rem"}}>Browse</button>
      </div>

      <div style={{flex:1,overflowY:"auto",padding:16,display:"flex",flexDirection:"column",gap:10}}>
        {aiMessages.length===0&&(
          <div className="fu">
            <div style={{textAlign:"center",color:"#444",fontSize:".9rem",margin:"20px 0 20px"}}>Hi! I know every auto business in Adelaide 🚗<br/>What do you need help with?</div>
            <div style={{display:"flex",flexWrap:"wrap",gap:7,justifyContent:"center"}}>
              {QUICK_PROMPTS.map((p,i)=>(
                <button key={i} onClick={()=>sendAI(p.text)} style={{background:"#111118",border:"1px solid #1c1c2e",borderRadius:20,padding:"8px 14px",fontSize:".8rem",color:"#888",cursor:"pointer",display:"flex",alignItems:"center",gap:6,transition:"all .2s"}} onMouseOver={e=>{e.currentTarget.style.borderColor="#f5a623";e.currentTarget.style.color="#f5a623";}} onMouseOut={e=>{e.currentTarget.style.borderColor="#1c1c2e";e.currentTarget.style.color="#888";}}>
                  {p.icon} {p.text}
                </button>
              ))}
            </div>
          </div>
        )}
        {aiMessages.map((m,i)=>(
          <div key={i} className="fu" style={{display:"flex",justifyContent:m.role==="user"?"flex-end":"flex-start"}}>
            <div style={{maxWidth:"82%",padding:"11px 15px",borderRadius:m.role==="user"?"16px 16px 4px 16px":"16px 16px 16px 4px",background:m.role==="user"?"#f5a623":"#161622",color:m.role==="user"?"#080810":"#f0ede8",fontSize:".88rem",lineHeight:1.6,whiteSpace:"pre-wrap"}}>{m.content}</div>
          </div>
        ))}
        {aiLoading&&<div style={{display:"flex"}}><div style={{background:"#161622",borderRadius:"16px 16px 16px 4px",padding:"11px 16px",fontSize:".88rem",color:"#555",animation:"pulse 1.2s infinite"}}>🤖 Searching Adelaide...</div></div>}
        <div ref={messagesEnd}/>
      </div>

      {aiMessages.length>0&&!aiLoading&&(
        <div style={{padding:"6px 16px",borderTop:"1px solid #1c1c2e",display:"flex",gap:6,overflowX:"auto",flexShrink:0}}>
          {QUICK_PROMPTS.slice(0,4).map((p,i)=><button key={i} onClick={()=>sendAI(p.text)} style={{background:"#111118",border:"1px solid #1c1c2e",borderRadius:20,padding:"5px 12px",fontSize:".75rem",color:"#777",cursor:"pointer",whiteSpace:"nowrap",flexShrink:0}}>{p.icon} {p.text}</button>)}
        </div>
      )}

      <div style={{padding:"12px 16px",borderTop:"1px solid #1c1c2e",display:"flex",gap:8,flexShrink:0}}>
        <input className="inp" placeholder="Ask about any car service in Adelaide..." value={aiInput} onChange={e=>setAiInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&sendAI()} disabled={aiLoading} style={{flex:1}}/>
        <button className="bp" onClick={()=>sendAI()} disabled={!aiInput.trim()||aiLoading} style={{padding:"10px 16px",flexShrink:0}}>SEND</button>
      </div>
    </div>
  );

  // ====== BROWSE ======
  if(screen==="browse") return(
    <div style={{fontFamily:"'DM Sans',sans-serif",minHeight:"100vh",background:"#080810",color:"#f0ede8"}}>
      <style>{CSS}</style>
      <div className="nav">
        <button className="back-btn" onClick={()=>setScreen("home")}>←</button>
        <span style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"1rem",letterSpacing:2}}>BROWSE</span>
        <button onClick={()=>goAI()} style={{marginLeft:"auto",background:"linear-gradient(135deg,#f5a623,#e09510)",border:"none",borderRadius:8,color:"#080810",cursor:"pointer",padding:"6px 14px",fontSize:".8rem",fontFamily:"'Bebas Neue',sans-serif",letterSpacing:1}}>🤖 ASK AI</button>
      </div>
      <div style={{padding:16,maxWidth:860,margin:"0 auto"}}>
        <input className="inp" placeholder="🔍 Search businesses or services..." value={filterText} onChange={e=>setFilterText(e.target.value)} style={{marginBottom:12}}/>
        <div style={{display:"flex",gap:6,overflowX:"auto",marginBottom:14,paddingBottom:4}}>
          <button onClick={()=>setFilterCat(null)} style={{background:!filterCat?"#f5a623":"#111118",color:!filterCat?"#080810":"#777",border:`1px solid ${!filterCat?"#f5a623":"#1c1c2e"}`,borderRadius:20,padding:"6px 14px",fontSize:".78rem",cursor:"pointer",whiteSpace:"nowrap",flexShrink:0,fontFamily:"'Bebas Neue',sans-serif",letterSpacing:1}}>ALL</button>
          {CATEGORIES.map(c=>(
            <button key={c.id} onClick={()=>setFilterCat(filterCat===c.id?null:c.id)} style={{background:filterCat===c.id?`${c.color}22`:"#111118",color:filterCat===c.id?c.color:"#777",border:`1px solid ${filterCat===c.id?c.color:"#1c1c2e"}`,borderRadius:20,padding:"6px 14px",fontSize:".78rem",cursor:"pointer",whiteSpace:"nowrap",flexShrink:0}}>
              {c.icon} {c.label}
            </button>
          ))}
        </div>
        {locStatus==="granted"&&<div style={{fontSize:".74rem",color:"#22c55e",marginBottom:10}}>📍 Sorted by distance from your location</div>}
        <div style={{fontSize:".72rem",color:"#333",marginBottom:12,fontFamily:"'Bebas Neue',sans-serif",letterSpacing:1}}>{filtered.length} BUSINESSES</div>
        {filtered.map(b=><BCard key={b.id} b={b} userLoc={userLoc} onClick={()=>{setSelectedBiz(b.id);setScreen("biz");}}/>)}
        {filtered.length===0&&<div style={{textAlign:"center",padding:40,color:"#333"}}>No results — <span style={{color:"#f5a623",cursor:"pointer"}} onClick={()=>goAI(filterText)}>ask AI instead</span></div>}
      </div>
    </div>
  );

  // ====== REGISTER ======
  return(
    <div style={{fontFamily:"'DM Sans',sans-serif",minHeight:"100vh",background:"#080810",color:"#f0ede8"}}>
      <style>{CSS}</style>
      <div className="nav">
        <button className="back-btn" onClick={()=>setScreen("home")}>←</button>
        <span style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"1rem",letterSpacing:2}}>LIST YOUR BUSINESS</span>
      </div>
      <div style={{maxWidth:640,margin:"0 auto",padding:"28px 16px 60px"}}>
        {!regDone?(
          <>
            <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"clamp(1.8rem,5vw,2.6rem)",letterSpacing:3,marginBottom:6}}>JOIN <span style={{color:"#f5a623"}}>AUTOHUB</span></h2>
            <p style={{color:"#555",marginBottom:24,fontSize:".9rem"}}>Free listing — reach Adelaide drivers every day</p>

            {/* Step dots */}
            <div style={{display:"flex",alignItems:"center",marginBottom:28}}>
              {[1,2,3,4,5].map((s,i)=>(
                <div key={s} style={{display:"flex",alignItems:"center",flex:i<4?1:"none"}}>
                  <div style={{width:28,height:28,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Bebas Neue',sans-serif",fontSize:".9rem",background:regStep>s?"#f5a623":regStep===s?"#1c1c2e":"#111118",color:regStep>s?"#080810":regStep===s?"#f5a623":"#444",border:regStep===s?"2px solid #f5a623":"2px solid transparent",transition:"all .2s"}}>{regStep>s?"✓":s}</div>
                  {i<4&&<div style={{flex:1,height:1,background:regStep>s+1?"#f5a623":"#1c1c2e",margin:"0 4px"}}/>}
                </div>
              ))}
            </div>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:28,fontSize:".6rem",color:"#333",fontFamily:"'Bebas Neue',sans-serif",letterSpacing:1}}>
              <span>TYPE</span><span>INFO</span><span>PRICES</span><span>HOURS</span><span>CONFIRM</span>
            </div>

            {regStep===1&&(
              <div className="fu">
                <div style={{fontFamily:"'Bebas Neue',sans-serif",letterSpacing:2,color:"#f5a623",marginBottom:14}}>WHAT TYPE OF BUSINESS?</div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
                  {CATEGORIES.map(cat=>(
                    <div key={cat.id} className={`tbox ${regCat===cat.id?"on":""}`} onClick={()=>setRegCat(cat.id)} style={{borderColor:regCat===cat.id?cat.color:"#22223a",background:regCat===cat.id?`${cat.color}11`:"#141420"}}>
                      <span style={{fontSize:"1.2rem"}}>{cat.icon}</span>
                      <span style={{fontSize:".85rem",color:regCat===cat.id?cat.color:"#aaa"}}>{cat.label}</span>
                    </div>
                  ))}
                </div>
                <div style={{display:"flex",justifyContent:"flex-end",marginTop:20}}>
                  <button className="bp" onClick={()=>regCat&&setRegStep(2)} disabled={!regCat}>NEXT →</button>
                </div>
              </div>
            )}

            {regStep===2&&(
              <div className="fu" style={{display:"flex",flexDirection:"column",gap:13}}>
                <div style={{fontFamily:"'Bebas Neue',sans-serif",letterSpacing:2,color:"#f5a623",marginBottom:2}}>BUSINESS DETAILS</div>
                {[["Business Name *","name","e.g. Joe's Garage"],["Suburb *","suburb","e.g. Norwood"],["Full Address *","address","123 Main Rd, Norwood SA 5067"],["Phone *","phone","08 8xxx xxxx"],["Email *","email","hello@business.com.au"],["Owner/Manager *","ownerName","Your name"],["Website (optional)","website","www.yourbusiness.com.au"]].map(([lbl,field,ph])=>(
                  <div key={field}>
                    <label style={{fontSize:".7rem",color:"#555",letterSpacing:1,display:"block",marginBottom:5}}>{lbl}</label>
                    <input className="inp" placeholder={ph} value={regData[field]} onChange={e=>setRegData({...regData,[field]:e.target.value})}/>
                  </div>
                ))}
                <div style={{display:"flex",justifyContent:"space-between",marginTop:6}}>
                  <button className="bo" onClick={()=>setRegStep(1)}>← BACK</button>
                  <button className="bp" onClick={()=>regData.name&&regData.suburb&&setRegStep(3)}>NEXT →</button>
                </div>
              </div>
            )}

            {regStep===3&&(
              <div className="fu">
                <div style={{fontFamily:"'Bebas Neue',sans-serif",letterSpacing:2,color:"#f5a623",marginBottom:4}}>SERVICES & PRICES</div>
                <p style={{color:"#555",fontSize:".85rem",marginBottom:16}}>Add each service with its price so customers know what to expect</p>
                {regData.services.map((svc,i)=>(
                  <div key={i} style={{display:"flex",gap:8,marginBottom:8,alignItems:"center"}}>
                    <input className="inp" placeholder="Service (e.g. Oil Change)" value={svc.name} onChange={e=>{const s=[...regData.services];s[i]={...s[i],name:e.target.value};setRegData({...regData,services:s});}} style={{flex:2}}/>
                    <div style={{position:"relative",flex:1}}>
                      <span style={{position:"absolute",left:10,top:"50%",transform:"translateY(-50%)",color:"#555",fontSize:".9rem"}}>$</span>
                      <input className="inp" placeholder="Price" type="text" value={svc.price} onChange={e=>{const s=[...regData.services];s[i]={...s[i],price:e.target.value};setRegData({...regData,services:s});}} style={{paddingLeft:24}}/>
                    </div>
                    <button onClick={()=>setRegData({...regData,services:regData.services.filter((_,j)=>j!==i)})} style={{background:"#1c1c2e",border:"none",color:"#555",cursor:"pointer",borderRadius:6,width:32,height:38,flexShrink:0,fontSize:".9rem"}}>✕</button>
                  </div>
                ))}
                <button onClick={()=>setRegData({...regData,services:[...regData.services,{name:"",price:""}]})} style={{background:"none",border:"1px dashed #2a2a3e",color:"#555",borderRadius:8,padding:"9px",cursor:"pointer",fontSize:".85rem",width:"100%",marginBottom:16}}>+ Add service</button>
                <div>
                  <label style={{fontSize:".7rem",color:"#555",letterSpacing:1,display:"block",marginBottom:5}}>SPECIAL DEALS (optional)</label>
                  <input className="inp" placeholder="e.g. Free inspection with any service" value={regData.deals} onChange={e=>setRegData({...regData,deals:e.target.value})}/>
                </div>
                <div style={{display:"flex",justifyContent:"space-between",marginTop:20}}>
                  <button className="bo" onClick={()=>setRegStep(2)}>← BACK</button>
                  <button className="bp" onClick={()=>setRegStep(4)}>NEXT →</button>
                </div>
              </div>
            )}

            {regStep===4&&(
              <div className="fu">
                <div style={{fontFamily:"'Bebas Neue',sans-serif",letterSpacing:2,color:"#f5a623",marginBottom:14}}>OPENING HOURS</div>
                {DAYS.map((d,i)=>(
                  <div key={d} style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
                    <div style={{width:34,fontFamily:"'Bebas Neue',sans-serif",color:"#f5a623",fontSize:".82rem",letterSpacing:1}}>{DAY_LABELS[i]}</div>
                    <input className="inp" placeholder="e.g. 8am-5pm · 24/7 · Closed" value={regData.hours[d]} onChange={e=>setRegData({...regData,hours:{...regData.hours,[d]:e.target.value}})} style={{flex:1}}/>
                  </div>
                ))}
                <div style={{display:"flex",justifyContent:"space-between",marginTop:16}}>
                  <button className="bo" onClick={()=>setRegStep(3)}>← BACK</button>
                  <button className="bp" onClick={()=>setRegStep(5)}>NEXT →</button>
                </div>
              </div>
            )}

            {regStep===5&&(
              <div className="fu">
                <div style={{fontFamily:"'Bebas Neue',sans-serif",letterSpacing:2,color:"#f5a623",marginBottom:14}}>REVIEW & GO LIVE</div>
                <div style={{background:"#111118",border:"1px solid #1c1c2e",borderRadius:10,padding:18,marginBottom:16}}>
                  <div style={{fontSize:"1.05rem",fontWeight:600,marginBottom:4}}>{regData.name||"—"}</div>
                  <div style={{color:"#555",fontSize:".82rem",marginBottom:10}}>{CATEGORIES.find(c=>c.id===regCat)?.icon} {CATEGORIES.find(c=>c.id===regCat)?.label} · {regData.suburb}</div>
                  {regData.services.filter(s=>s.name).map((s,i)=>(
                    <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"7px 10px",background:i%2===0?"#141420":"#0f0f18",borderRadius:6,marginBottom:4}}>
                      <span style={{fontSize:".85rem",color:"#ccc"}}>{s.name}</span>
                      <span style={{fontFamily:"'Bebas Neue',sans-serif",color:"#f5a623"}}>{s.price?`$${s.price}`:"POA"}</span>
                    </div>
                  ))}
                  {regData.deals&&<div style={{color:"#f5a623",fontSize:".8rem",marginTop:10}}>🏷️ {regData.deals}</div>}
                </div>
                <div style={{background:"rgba(245,166,35,.04)",border:"1px solid rgba(245,166,35,.12)",borderRadius:8,padding:14,marginBottom:20,fontSize:".82rem",color:"#666",lineHeight:1.9}}>
                  ✓ Goes live immediately after submission<br/>✓ Update anytime<br/>✓ Completely free — always
                </div>
                <div style={{display:"flex",justifyContent:"space-between"}}>
                  <button className="bo" onClick={()=>setRegStep(4)}>← BACK</button>
                  <button className="bp" onClick={()=>{
                    setBusinesses(prev=>[...prev,{
                      id:prev.length+1,category:regCat,...regData,
                      lat:-34.9285,lng:138.6007,rating:4.0,price:null,brand:null,
                      photos:[],reviews:[],
                      tags:regData.services.filter(s=>s.name).map(s=>s.price?`${s.name} $${s.price}`:s.name),
                    }]);
                    setRegDone(true);
                  }}>GO LIVE ✓</button>
                </div>
              </div>
            )}
          </>
        ):(
          <div className="fu" style={{textAlign:"center",paddingTop:60}}>
            <div style={{fontSize:"3.5rem",marginBottom:14}}>🎉</div>
            <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"2.2rem",letterSpacing:3,marginBottom:8}}>YOU'RE <span style={{color:"#f5a623"}}>LIVE!</span></div>
            <p style={{color:"#555",marginBottom:4}}>{regData.name} is now on AutoHub Adelaide</p>
            <p style={{color:"#333",fontSize:".82rem",marginBottom:32}}>Confirmation sent to {regData.email}</p>
            <button className="bp" onClick={()=>{setScreen("browse");setFilterCat(regCat);}}>VIEW YOUR LISTING →</button>
          </div>
        )}
      </div>
    </div>
  );
}
