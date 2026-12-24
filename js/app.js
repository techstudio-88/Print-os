/* ============================================================
   PRINT OS — App Logic (SPA, hash router, localStorage state)
   ============================================================ */
const LS_KEY = 'printos_state_v2';
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];
const money = n => '₹' + Number(n||0).toLocaleString('en-IN');
const esc = s => String(s??'').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid = p => p + Math.random().toString(36).slice(2,8).toUpperCase();
const todayStr = () => new Date().toISOString().slice(0,10);

/* ---------------- SVG icon system ---------------- */
const ICONS = {
  home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  key:'<circle cx="7.5" cy="15.5" r="4.5"/><path d="m10.7 12.3 9.8-9.8M17 6l3 3M14 9l2 2"/>',
  copy:'<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  calendar:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
  edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  receipt:'<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M8 7h8M8 11h8M8 15h5"/>',
  printer:'<path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8" rx="1"/>',
  users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  box:'<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
  card:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
  chart:'<path d="M3 3v18h18"/><path d="M7 15v3M12 10v8M17 6v12"/>',
  trending:'<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
  settings:'<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3"/><path d="M1 14h6M9 8h6M17 16h6"/>',
  shield:'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
  tag:'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".8" fill="currentColor"/>',
  list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  lock:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  wallet:'<path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/>',
  alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',
  check:'<path d="M20 6 9 17l-5-5"/>',
  trash:'<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
  upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
  play:'<path d="m6 4 14 8-14 8V4z"/>',
  pause:'<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  zap:'<path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z"/>',
  cloud:'<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
  palette:'<circle cx="13.5" cy="6.5" r=".8" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".8" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".8" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".8" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',
  save:'<path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"/><path d="M7 3v4a1 1 0 0 0 1 1h7"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>',
  eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
  logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',
  image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
  database:'<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
  wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
  target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
  flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  trophy:'<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
  inbox:'<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
};
function icon(name){ return `<span class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]||''}</svg></span>`; }

/* ---------------- Seed data ---------------- */
const SEED_PRODUCTS = [
  {id:'p1', name:'Visiting Cards', ico:'🪪', price:299, unit:'100 pcs', time:'24 hrs'},
  {id:'p2', name:'Flyers / Pamphlets', ico:'📄', price:499, unit:'100 pcs', time:'24 hrs'},
  {id:'p3', name:'Flex Banner', ico:'🏳️', price:399, unit:'3×2 ft', time:'Same day'},
  {id:'p4', name:'T-Shirt Print', ico:'👕', price:249, unit:'per piece', time:'48 hrs'},
  {id:'p5', name:'Photo Print 4×6', ico:'🖼️', price:30, unit:'per photo', time:'1 hr'},
  {id:'p6', name:'Mug Print', ico:'☕', price:199, unit:'per piece', time:'24 hrs'},
  {id:'p7', name:'ID Card', ico:'💳', price:99, unit:'per card', time:'Same day'},
  {id:'p8', name:'Wedding Card', ico:'💌', price:45, unit:'per card', time:'7 days'},
  {id:'p9', name:'Brochure A4', ico:'📘', price:25, unit:'per page', time:'24 hrs'},
  {id:'p10', name:'Sticker Sheet', ico:'🏷️', price:149, unit:'A4 sheet', time:'Same day'},
  {id:'p11', name:'Canvas Print', ico:'🎨', price:899, unit:'12×18 in', time:'3 days'},
  {id:'p12', name:'Vinyl Board', ico:'🪧', price:599, unit:'2×3 ft', time:'24 hrs'},
];
const SEED = () => ({
  shop: { name:'TRUE VENDO', tagline:'Your Trusted Local Vendor', logo:'assets/logo.png', primaryColor:'#DC2626', owner:'Admin', phone:'+91 98765 43210', address:'Main Market, Moradabad, UP', gst:'09ABCDE1234F1Z5', goal:10000 },
  cloud: { enabled:true },
  subscription: { plan:'pro', status:'active', trialDays:3, trialEndsAt:null, expiresAt:null, activatedAt:null, blockReason:null, code:null, verifiedAt:null,
    plans:{ starter:{name:'Starter', price:999, period:'month', features:['Unlimited orders','Print queue management','Billing & GST invoices','Customer management']},
            pro:{name:'Pro', price:1999, period:'month', features:['Sab Starter features','Inventory control','Reports & analytics','Custom branding (logo/color)','Priority support']} } },
  products: JSON.parse(JSON.stringify(SEED_PRODUCTS)),
  customers: [
    {id:'c1', name:'Rahul Sharma', phone:'9876543210', email:'rahul@gmail.com', orders:12, spent:8450, last:'Today'},
    {id:'c2', name:'Priya Verma', phone:'8765432109', email:'priya@gmail.com', orders:8, spent:5230, last:'Yesterday'},
    {id:'c3', name:'Amit Gupta', phone:'7654321098', email:'amit@shop.in', orders:21, spent:15200, last:'Today'},
    {id:'c4', name:'Sneha Singh', phone:'6543210987', email:'sneha@gmail.com', orders:5, spent:3100, last:'2 days ago'},
    {id:'c5', name:'Vikram Yadav', phone:'9988776655', email:'vikram@gmail.com', orders:15, spent:11800, last:'Today'},
    {id:'c6', name:'Anjali Mishra', phone:'8877665544', email:'anjali@gmail.com', orders:3, spent:1750, last:'3 days ago'},
    {id:'c7', name:'Rohit Kumar', phone:'7766554433', email:'rohit@gmail.com', orders:9, spent:6900, last:'Yesterday'},
    {id:'c8', name:'Kavita Rani', phone:'6655443322', email:'kavita@gmail.com', orders:6, spent:4200, last:'Today'},
  ],
  orders: [
    {id:'ORD-1042', customer:'Amit Gupta', product:'Flex Banner', ico:'🏳️', qty:2, amount:798, status:'Printing', progress:65, date:todayStr(), due:'Today, 6 PM', printer:'Large Format'},
    {id:'ORD-1041', customer:'Rahul Sharma', product:'Visiting Cards', ico:'🪪', qty:3, amount:897, status:'In Queue', progress:0, date:todayStr(), due:'Tomorrow', printer:'LaserJet Pro'},
    {id:'ORD-1040', customer:'Priya Verma', product:'Wedding Card', ico:'💌', qty:200, amount:9000, status:'Pending', progress:0, date:todayStr(), due:'In 5 days', printer:'—'},
    {id:'ORD-1039', customer:'Vikram Yadav', product:'T-Shirt Print', ico:'👕', qty:25, amount:6225, status:'Ready', progress:100, date:todayStr(), due:'Today', printer:'DTF Printer'},
    {id:'ORD-1038', customer:'Sneha Singh', product:'Photo Print 4×6', ico:'🖼️', qty:40, amount:1200, status:'Delivered', progress:100, date:todayStr(), due:'Delivered', printer:'Photo Lab'},
    {id:'ORD-1037', customer:'Rohit Kumar', product:'Sticker Sheet', ico:'🏷️', qty:10, amount:1490, status:'Printing', progress:35, date:todayStr(), due:'Today, 8 PM', printer:'EcoTank'},
    {id:'ORD-1036', customer:'Kavita Rani', product:'Mug Print', ico:'☕', qty:12, amount:2388, status:'In Queue', progress:0, date:todayStr(), due:'Tomorrow', printer:'Sublimation'},
    {id:'ORD-1035', customer:'Anjali Mishra', product:'ID Card', ico:'💳', qty:15, amount:1485, status:'Delivered', progress:100, date:todayStr(), due:'Delivered', printer:'PVC Printer'},
    {id:'ORD-1034', customer:'Amit Gupta', product:'Brochure A4', ico:'📘', qty:100, amount:2500, status:'Ready', progress:100, date:todayStr(), due:'Today', printer:'LaserJet Pro'},
    {id:'ORD-1033', customer:'Rahul Sharma', product:'Canvas Print', ico:'🎨', qty:2, amount:1798, status:'Pending', progress:0, date:todayStr(), due:'In 3 days', printer:'—'},
  ],
  printers: [
    {id:'pr1', name:'HP LaserJet Pro', type:'Laser · A3', status:'Online', ink:{c:72,m:64,y:81,k:58}, jobs:14},
    {id:'pr2', name:'Epson EcoTank L3250', type:'Inkjet · A4', status:'Online', ink:{c:45,m:38,y:52,k:67}, jobs:9},
    {id:'pr3', name:'Canon Large Format', type:'Plotter · 44"', status:'Printing', ink:{c:88,m:76,y:69,k:82}, jobs:5},
    {id:'pr4', name:'DTF T-Shirt Printer', type:'DTF · Apparel', status:'Online', ink:{c:60,m:55,y:48,k:71}, jobs:7},
    {id:'pr5', name:'Photo Lab Printer', type:'Photo · 8×12', status:'Offline', ink:{c:22,m:18,y:25,k:30}, jobs:0},
    {id:'pr6', name:'Sublimation Printer', type:'Mug/Gift', status:'Online', ink:{c:79,m:84,y:73,k:66}, jobs:3},
  ],
  inventory: [
    {id:'i1', name:'A4 Paper (80 GSM)', ico:'📄', stock:240, unit:'reams', min:50, price:340},
    {id:'i2', name:'A3 Paper (100 GSM)', ico:'📑', stock:85, unit:'packs', min:30, price:620},
    {id:'i3', name:'Glossy Photo Paper', ico:'🖼️', stock:120, unit:'sheets', min:40, price:18},
    {id:'i4', name:'Vinyl Roll', ico:'🪧', stock:14, unit:'rolls', min:5, price:1850},
    {id:'i5', name:'Cyan Ink (100ml)', ico:'🔵', stock:9, unit:'bottles', min:4, price:450},
    {id:'i6', name:'Magenta Ink (100ml)', ico:'🩷', stock:7, unit:'bottles', min:4, price:450},
    {id:'i7', name:'Yellow Ink (100ml)', ico:'🟡', stock:11, unit:'bottles', min:4, price:450},
    {id:'i8', name:'Black Ink (100ml)', ico:'⚫', stock:16, unit:'bottles', min:5, price:420},
    {id:'i9', name:'PVC Card Blank', ico:'💳', stock:320, unit:'cards', min:100, price:6},
    {id:'i10', name:'T-Shirt Blank (M)', ico:'👕', stock:48, unit:'pcs', min:20, price:145},
  ],
  staff: [
    {id:'s1', name:'Admin Kumar', role:'Admin', phone:'9876543210', status:'Active', joined:'Jan 2024'},
    {id:'s2', name:'Neha Designer', role:'Designer', phone:'8765432109', status:'Active', joined:'Mar 2024'},
    {id:'s3', name:'Arjun Operator', role:'Staff', phone:'7654321098', status:'Active', joined:'Jun 2024'},
    {id:'s4', name:'Pooja Billing', role:'Staff', phone:'6543210987', status:'Inactive', joined:'Sep 2024'},
  ],
  logs: [
    {ico:'🖨️', text:'Order ORD-1042 started printing on Canon Large Format', time:'2 min ago'},
    {ico:'💰', text:'Payment received ₹1,200 for ORD-1038', time:'18 min ago'},
    {ico:'👤', text:'New customer registered: Kavita Rani', time:'42 min ago'},
    {ico:'⚠️', text:'Low stock alert: Magenta Ink (7 bottles left)', time:'1 hr ago'},
    {ico:'✅', text:'Order ORD-1039 marked Ready for pickup', time:'2 hrs ago'},
    {ico:'🔐', text:'Admin panel accessed', time:'3 hrs ago'},
  ],
  revenue: [4200, 6800, 5100, 8900, 7300, 9600, 8400],
  seq: 1043,
});

/* ---------------- State ---------------- */
let state;
try { state = JSON.parse(localStorage.getItem(LS_KEY)) || SEED(); } catch(e){ state = SEED(); }
if (!state.products) state = SEED();
// migrate older saves: fill new branding + supabase fields
state.shop = Object.assign({ name:'TRUE VENDO', tagline:'Your Trusted Local Vendor', logo:'assets/logo.png', primaryColor:'#DC2626' }, state.shop);
if (state.shop.name === 'Print OS Studio') state.shop.name = 'TRUE VENDO';
state.cloud = Object.assign({ enabled:true }, state.cloud||{}); delete state.supabase;
if (!state.subscription || !state.subscription.plans) state.subscription = SEED().subscription;
let _sbTimer = null;
function save(){
  localStorage.setItem(LS_KEY, JSON.stringify(state));
  if (state.cloud && state.cloud.enabled){
    clearTimeout(_sbTimer);
    _sbTimer = setTimeout(()=> pushToCloud(true), 1500);
  }
}
function log(ico, text){ state.logs.unshift({ico, text, time:'Just now'}); state.logs = state.logs.slice(0,30); save(); }

/* Developer payment details shown on the owner's payment popup — EDIT these before going live */
const PAY = { upi:'yourname@upi', payee:'TRUE VENDO', whatsapp:'919999999999', note:'Plan ka amount UPI pe bhejein, phir screenshot WhatsApp karein. Developer aapko 11-digit activation code dega.' };

/* ---------------- Subscription engine (plans + trial + auto-block) ---------------- */
function checkSubscription(){
  const s = state.subscription, now = Date.now();
  if (s.status==='trial' && s.trialEndsAt && now > s.trialEndsAt){ s.status='blocked'; s.blockReason='trial'; log('🔒','Trial ended — app auto-blocked'); save(); }
  if (s.status==='active' && s.expiresAt && now > s.expiresAt){ s.status='blocked'; s.blockReason='expired'; log('🔒','Subscription expired — app auto-blocked'); save(); }
  updateBlockScreen();
}
const LIC_REASON = { invalid:'Activation code badal gaya ya galat hai', disabled:'Ye code disable kar diya gaya hai', expired:'Plan ki meeyad khatam ho gayi hai' };
function updateBlockScreen(){
  const bs = $('#blockScreen'); if (!bs) return;
  const route = currentRoute();
  const sub = state.subscription;
  if (sub.status==='blocked' && !route.startsWith('admin') && !route.startsWith('track')){
    const r = sub.blockReason || 'trial';
    $('#blockLogo').src = state.shop.logo || 'assets/logo.png';
    $('#blockTitle').textContent = ({trial:'Free trial khatam ho gaya', invalid:'Activation code badal gaya', disabled:'Plan disable hai', expired:'Plan expire ho gaya'})[r] || 'Plan activate karein';
    $('#blockMsg').textContent = r==='trial'
      ? 'Aapka 3-din ka free trial khatam ho gaya hai. App chalu rakhne ke liye plan lein aur niche 11-digit activation code daalein.'
      : (LIC_REASON[r] ? LIC_REASON[r] + '. Payment karke naya code lein ya developer se sampark karein.' : 'Plan lein aur 11-digit activation code daalein.');
    const plans = sub.plans || {};
    const key = JSON.stringify([sub.plan, plans]);
    const box = $('#blockPlans');
    if (box && box.dataset.key !== key){
      box.dataset.key = key;
      box.innerHTML = Object.keys(plans).map(k=>{ const p = plans[k];
        return `<div class="pay-plan ${k===sub.plan?'cur':''}"><b>${esc(p.name)}</b><div class="pay-price">${money(p.price)}<span>/${p.period}</span></div><ul>${p.features.slice(0,4).map(f=>`<li>✓ ${esc(f)}</li>`).join('')}</ul></div>`;
      }).join('');
    }
    const up = $('#payUpi');
    if (up && !up.dataset.b){ up.dataset.b = 1; up.innerHTML = `<div class="pay-upi">UPI: <b>${esc(PAY.upi)}</b> <button class="mini-btn" onclick="copyText('${esc(PAY.upi)}')">${icon('copy')}</button></div><small>${esc(PAY.note)}</small>`; }
    const wa = $('#payWa'); if (wa) wa.href = 'https://wa.me/' + PAY.whatsapp + '?text=' + encodeURIComponent('Namaste, TRUE VENDO app ka plan lena hai. Shop: ' + state.shop.name);
    bs.classList.remove('hidden');
    $('#app').style.display = 'none';
  } else {
    bs.classList.add('hidden');
    $('#app').style.display = gateNeeded() ? 'none' : '';
  }
}
/* Look up an activation code via /api/license (server checks the shared license table) */
async function fetchLicense(code){
  const r = await api('license?code=' + encodeURIComponent(code));
  if (r.reason === 'server' || r.reason === 'rate') throw new Error(r.error || 'server');
  if (r.ok) return { ok:true, row:r.row };
  return { ok:false, reason:r.reason, row:r.row };
}
function applyLicense(code, row){
  const s = state.subscription;
  s.code = code; s.status = 'active';
  s.plan = s.plans[row.plan] ? row.plan : 'pro';
  s.expiresAt = row.expires_at ? new Date(row.expires_at).getTime() : null;
  s.trialEndsAt = null; s.blockReason = null; s.verifiedAt = Date.now();
  if (!s.activatedAt) s.activatedAt = Date.now();
  log('💳', `Plan active: ${s.plans[s.plan].name}${s.expiresAt ? ' till ' + new Date(s.expiresAt).toLocaleDateString('en-IN') : ' (unlimited)'}`);
  save(); render();
}
/* Re-check the stored code: revoked/rotated codes block the app, renewed codes unblock it */
async function syncLicense(){
  const s = state.subscription;
  if (!s.code) return;
  let r;
  try { r = await fetchLicense(s.code); } catch(e){ return; } // offline: keep last known state
  if (r.ok){
    const exp = r.row.expires_at ? new Date(r.row.expires_at).getTime() : null;
    if (s.status !== 'active' || s.expiresAt !== exp || s.plan !== r.row.plan) applyLicense(s.code, r.row);
  } else if (s.status !== 'blocked' || s.blockReason !== r.reason){
    s.status = 'blocked'; s.blockReason = r.reason;
    log('🔒', 'License check: ' + LIC_REASON[r.reason]);
    save(); render();
  }
}
/* Shared by the payment popup and Settings → Plan & Activation */
async function tryActivate(inp, err, btn){
  const code = (inp.value || '').replace(/\s/g, '');
  if (!/^\d{11}$/.test(code)){ err.textContent = '11-digit code daalein (sirf numbers)'; return; }
  btn.disabled = true; const old = btn.innerHTML; btn.textContent = 'Checking…'; err.textContent = '';
  try {
    const r = await fetchLicense(code);
    if (r.ok){ applyLicense(code, r.row); confetti(); toast('App activate ho gaya! 🎉'); }
    else err.textContent = (LIC_REASON[r.reason] || 'Code valid nahi hai') + '. Developer se sahi code lein.';
  } catch(e){ err.textContent = 'Server se connect nahi ho paya — internet check karke dobara try karein.'; }
  finally { btn.disabled = false; btn.innerHTML = old; }
}
function activateCode(){ tryActivate($('#actCode'), $('#actErr'), $('#actBtn')); }
function activateFromSettings(){ tryActivate($('#setCode'), $('#setCodeErr'), $('#setCodeBtn')); }
window.activateCode = activateCode; window.activateFromSettings = activateFromSettings;
window.checkSubscription = checkSubscription;

/* ---------------- Branding (logo, name, tagline, theme color) ---------------- */
function applyBranding(){
  const s = state.shop;
  const logo = s.logo || 'assets/logo.png';
  const bl = $('#brandLogo'); if (bl) bl.src = logo;
  const sl = $('#splashLogo'); if (sl) sl.src = logo;
  const fav = $('#faviconLink'); if (fav) fav.href = logo;
  const name = s.name || 'TRUE VENDO';
  const parts = name.trim().split(/\s+/);
  const bn = $('#brandName');
  if (bn) bn.innerHTML = parts.length>1 ? esc(parts[0])+' <span>'+esc(parts.slice(1).join(' '))+'</span>' : esc(name);
  const st = $('#splashTitle');
  if (st) st.innerHTML = parts.length>1 ? esc(parts[0])+' <span>'+esc(parts.slice(1).join(' '))+'</span>' : esc(name);
  const sub = $('#splashSub'); if (sub) sub.textContent = s.tagline || 'Your Trusted Local Vendor';
  const ft = $('#footerText'); if (ft) ft.textContent = name + ' · Print OS v2.0 · ' + (s.tagline || '');
  document.title = name + ' · Print OS';
  // primary theme color -> override brand CSS vars
  const c = s.primaryColor || '#DC2626';
  const root = document.documentElement.style;
  root.setProperty('--violet', c); root.setProperty('--cyan', c);
  root.setProperty('--magenta', c); root.setProperty('--blue', c); root.setProperty('--red', c);
  root.setProperty('--grad', `linear-gradient(135deg, ${c}, ${c} 55%, ${c})`);
  root.setProperty('--grad2', `linear-gradient(135deg, ${c}, ${c})`);
}
window.applyBranding = applyBranding;


/* ---------------- Cloud sync (via /api on the same Vercel domain — no DB keys in browser) ---------------- */
async function api(path, { method='GET', body, admin=false } = {}){
  const headers = { 'Content-Type':'application/json' };
  if (admin) headers['x-admin-key'] = sessionStorage.getItem('printos_admin_key') || '';
  const res = await fetch('api/' + path, { method, headers, cache:'no-store', body: body !== undefined ? JSON.stringify(body) : undefined });
  let data = null; try { data = await res.json(); } catch(e){}
  if (!res.ok) { const err = new Error((data && data.error) || ('HTTP ' + res.status)); err.status = res.status; throw err; }
  return data;
}
/* Each install gets its own random shop id -> its data is stored in its own row. */
function shopId(){
  let id = localStorage.getItem('printos_shop_id');
  if (!id){
    const raw = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : (Date.now().toString(36) + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2));
    id = raw.replace(/[^A-Za-z0-9-]/g,'').slice(0,64);
    localStorage.setItem('printos_shop_id', id);
  }
  return id;
}
async function pushToCloud(silent=false){
  if (!state.cloud || !state.cloud.enabled) return false;
  try { await api('state', { method:'PUT', body:{ shopId:shopId(), state } }); if (!silent) toast('☁️ Synced to cloud', 'success', '☁️'); return true; }
  catch(e){ if (!silent) toast('☁️ Sync failed: ' + e.message, 'error', '⚠️'); return false; }
}
async function pullFromCloud(silent=false){
  try {
    const r = await api('state?shop=' + encodeURIComponent(shopId()));
    if (r && r.state && r.state.products){
      const cloud = r.state;
      cloud.cloud = Object.assign({ enabled:true }, cloud.cloud||{});
      state = cloud;
      localStorage.setItem(LS_KEY, JSON.stringify(state));
      applyBranding(); render();
      if (!silent) toast('☁️ Data pulled from cloud', 'success', '☁️');
      return true;
    }
    if (!silent) toast('No cloud data yet — local data pushed', 'info', '☁️');
    await pushToCloud(true); return false;
  } catch(e){ if (!silent) toast('☁️ Pull failed: ' + e.message, 'error', '⚠️'); return false; }
}
async function testCloud(){
  const el = $('#sbStatus'); if (el) el.textContent = '⏳ Testing connection…';
  try {
    const h = await api('health');
    if (!h.supabaseConfigured){ if (el) el.textContent = '❌ Vercel me SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY set nahi hai'; toast('Server env missing', 'error', '⚠️'); return; }
    if (el) el.textContent = '✅ Cloud connected · Shop ID ' + shopId().slice(0,8) + '…';
    toast('Cloud connected! ✅', 'success', '☁️');
  } catch(e){ if (el) el.textContent = '❌ ' + e.message; toast('Connection failed', 'error', '⚠️'); }
}
window.pushToCloud = pushToCloud; window.pullFromCloud = pullFromCloud; window.testCloud = testCloud;
const isAdmin = () => sessionStorage.getItem('printos_admin') === '1';
const orderById = id => state.orders.find(o=>o.id===id);
const todayRevenue = () => state.orders.filter(o=>o.date===todayStr() && o.status!=='Cancelled').reduce((a,o)=>a+o.amount,0);

/* ---------------- Toast & confetti ---------------- */
function toast(msg, type='success', ico){
  const icons = {success:'✅', error:'❌', info:'ℹ️'};
  const el = document.createElement('div');
  el.className = 'toast ' + (type==='success'?'':type);
  el.innerHTML = `<span class="t-ico">${ico||icons[type]||'✅'}</span><span>${esc(msg)}</span>`;
  $('#toastRoot').appendChild(el);
  setTimeout(()=>{ el.classList.add('out'); setTimeout(()=>el.remove(), 380); }, 3400);
}
function confetti(){
  const colors = ['#EF4444','#DC2626','#F43F5E','#FCA5A5','#16A34A','#FFFFFF'];
  for(let i=0;i<50;i++){
    const c = document.createElement('div');
    c.className='confetti';
    c.style.left = Math.random()*100+'vw';
    c.style.background = colors[i%colors.length];
    c.style.animationDuration = (1.6+Math.random()*1.6)+'s';
    c.style.animationDelay = (Math.random()*.4)+'s';
    c.style.transform = `rotate(${Math.random()*360}deg)`;
    $('#confettiRoot').appendChild(c);
    setTimeout(()=>c.remove(), 3800);
  }
}

/* ---------------- Modal ---------------- */
function openModal(html, wide=false){
  $('#modalRoot').innerHTML = `<div class="modal-back" id="modalBack"><div class="modal ${wide?'wide':''}">${html}</div></div>`;
  $('#modalBack').addEventListener('click', e=>{ if(e.target.id==='modalBack') closeModal(); });
}
function closeModal(){ $('#modalRoot').innerHTML=''; }
window.closeModal = closeModal;
function modalHead(title){ return `<div class="modal-head"><h3>${title}</h3><button class="modal-close" onclick="closeModal()">✕</button></div>`; }

/* ---------------- Counters & charts ---------------- */
function animateCounters(){
  $$('[data-count]').forEach(el=>{
    const target = Number(el.dataset.count), prefix = el.dataset.prefix||'', suffix = el.dataset.suffix||'';
    const dur = 1100, t0 = performance.now();
    (function tick(t){
      const p = Math.min(1,(t-t0)/dur), e = 1-Math.pow(1-p,3);
      el.textContent = prefix + Math.round(target*e).toLocaleString('en-IN') + suffix;
      if(p<1) requestAnimationFrame(tick);
    })(t0);
  });
}
function lineChart(data, w=640, h=220){
  const max = Math.max(...data)*1.15, min = Math.min(...data)*0.7;
  const pts = data.map((v,i)=>[ (i/(data.length-1))*w, h-((v-min)/(max-min))*(h-30)-8 ]);
  const line = pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ');
  const area = line + ` L${w} ${h} L0 ${h} Z`;
  const dots = pts.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="4.5" fill="var(--cyan)" stroke="var(--panel)" stroke-width="2"><title>${money(data[i])}</title></circle>`).join('');
  const labels = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((d,i)=>`<text x="${(i/(data.length-1))*w}" y="${h-2}" text-anchor="middle" font-size="11" fill="var(--muted)">${d}</text>`).join('');
  return `<svg class="chart-svg" viewBox="0 0 ${w} ${h+16}" preserveAspectRatio="none">
    <defs><linearGradient id="lg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#DC2626" stop-opacity=".35"/><stop offset="100%" stop-color="#DC2626" stop-opacity="0"/></linearGradient>
    <linearGradient id="lg2" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#EF4444"/><stop offset="100%" stop-color="#991B1B"/></linearGradient></defs>
    <path class="chart-area" d="${area}" fill="url(#lg1)"/>
    <path class="chart-line" d="${line}" fill="none" stroke="url(#lg2)" stroke-width="3.5" stroke-linecap="round"/>
    ${dots}${labels}</svg>`;
}
function barChart(data, labels){
  const max = Math.max(...data)*1.15, h=150;
  return `<div style="display:flex;align-items:flex-end;gap:10px;height:${h+26}px;padding-top:6px">${data.map((v,i)=>`
    <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;height:100%;justify-content:flex-end">
      <div style="font-size:10.5px;font-family:var(--mono);color:var(--muted)">${(v/1000).toFixed(1)}k</div>
      <div class="chart-bar" style="width:100%;max-width:44px;height:${(v/max)*h}px;border-radius:8px 8px 4px 4px;background:linear-gradient(180deg,var(--cyan),var(--violet));animation-delay:${i*0.08}s" title="${money(v)}"></div>
      <div style="font-size:11px;color:var(--muted);font-weight:700">${labels[i]}</div>
    </div>`).join('')}</div>`;
}
function donutChart(parts){
  // parts: [{label,value,color}]
  const total = parts.reduce((a,p)=>a+p.value,0) || 1;
  const R=52, C=2*Math.PI*R; let off=0;
  const segs = parts.map(p=>{
    const frac = p.value/total, len = frac*C;
    const s = `<circle class="donut-seg" cx="60" cy="60" r="${R}" fill="none" stroke="${p.color}" stroke-width="16" stroke-dashoffset="${-off}" style="--seg:${len} ${C};animation-delay:${Math.random()*.3}s" transform="rotate(-90 60 60)"/>`;
    off += len; return s;
  }).join('');
  const legend = parts.map(p=>`<div class="legend-item"><span class="legend-dot" style="background:${p.color}"></span>${p.label} · <b style="color:var(--text)">${Math.round(p.value/total*100)}%</b></div>`).join('');
  return `<div class="donut-wrap">
    <svg width="140" height="140" viewBox="0 0 120 120"><circle cx="60" cy="60" r="${R}" fill="none" stroke="var(--panel3)" stroke-width="16"/>${segs}
    <text x="60" y="57" text-anchor="middle" font-family="var(--display)" font-weight="700" font-size="19" fill="var(--text)">${state.orders.length}</text>
    <text x="60" y="74" text-anchor="middle" font-size="9.5" fill="var(--muted)">TOTAL ORDERS</text></svg>
    <div class="legend" style="flex-direction:column;gap:9px;margin:0">${legend}</div></div>`;
}

/* ---------------- Sidebar / nav ---------------- */
const MAIN_NAV = [
  {id:'dashboard', ico:'home', label:'Dashboard', hash:'#/dashboard'},
  {id:'new-order', ico:'plus', label:'New Order', hash:'#/new-order'},
  {id:'orders', ico:'receipt', label:'Orders', hash:'#/orders'},
  {id:'queue', ico:'printer', label:'Print Queue', hash:'#/queue'},
  {id:'customers', ico:'users', label:'Customers', hash:'#/customers'},
  {id:'inventory', ico:'box', label:'Inventory', hash:'#/inventory'},
  {id:'billing', ico:'card', label:'Billing', hash:'#/billing'},
  {id:'reports', ico:'chart', label:'Reports', hash:'#/reports'},
  {id:'settings', ico:'settings', label:'Settings', hash:'#/settings'},
];
const ADMIN_NAV = [
  {id:'admin', ico:'home', label:'Overview', hash:'#/admin'},
  {id:'admin-clients', ico:'users', label:'Clients & Codes', hash:'#/admin/clients'},
  {id:'admin-plans', ico:'card', label:'Plans & Pricing', hash:'#/admin/plans'},
];
const ADMIN_PAGES = ['admin','admin-clients','admin-client','admin-plans'];
function currentRoute(){
  const h = location.hash.replace('#','') || '/dashboard';
  return h.startsWith('/') ? h.slice(1) : h;
}
/* '#/admin/orders' -> 'admin-orders'; '#/admin/clients/ID' -> 'admin-client' */
function routeKey(){
  const p = currentRoute().split('/');
  if (p[0]==='admin' && p[1]==='clients') return p[2] ? 'admin-client' : 'admin-clients';
  if (p[0]==='admin' && p[1]) return ADMIN_PAGES.includes('admin-'+p[1]) ? 'admin-' + p[1] : 'admin';
  return p[0];
}
function renderSidebar(){
  const route = currentRoute();
  const key = routeKey();
  const inAdmin = route.startsWith('admin');
  const nav = inAdmin ? ADMIN_NAV : MAIN_NAV;
  const queueCount = state.orders.filter(o=>['Pending','In Queue','Printing'].includes(o.status)).length;
  $('#sideNav').innerHTML = nav.map((n,i)=>`
    <a href="${n.hash}" class="nav-item ${key===n.id||(key==='admin-client'&&n.id==='admin-clients')?'active':''}" style="animation:fadeUp .4s ${i*0.04}s both">
      <span class="nav-ico">${icon(n.ico)}</span><span class="nav-label">${n.label}</span>
      ${n.id==='queue'&&queueCount?`<span class="nav-badge">${queueCount}</span>`:''}
      ${n.id==='admin-orders'?`<span class="nav-badge">${state.orders.length}</span>`:''}
    </a>`).join('');
  $('#sideSectionLabel').textContent = inAdmin ? 'ADMIN PANEL' : 'MAIN MENU';
  $('#brandSub').textContent = inAdmin ? 'Admin Console' : (state.shop.tagline || 'Your Trusted Local Vendor');
  const inAdm = currentRoute().startsWith('admin');
  const sn = $('#sideUserName'), sr = $('#sideUserRole');
  if (sn) sn.textContent = inAdm ? 'Administrator' : (state.shop.owner || 'Shop Owner');
  if (sr) sr.textContent = inAdm ? 'Developer · Admin' : (state.shop.name || 'TRUE VENDO');
  const sl = $('#sideLogout');
  if (sl) sl.innerHTML = icon('logout') + `<span>${inAdm ? 'Lock admin panel' : 'Log out'}</span>`;
  const _sb = $('#subBadge');
  if (_sb){
    const _s = state.subscription;
    if (_s.status==='blocked'){ _sb.style.display='flex'; _sb.className='sub-badge blocked'; _sb.innerHTML = icon('lock')+' Plan activate karein'; }
    else if (_s.status==='trial'){ const _d = _s.trialEndsAt ? Math.max(0, Math.ceil((_s.trialEndsAt-Date.now())/86400000)) : 0; _sb.style.display='flex'; _sb.className='sub-badge trial'; _sb.innerHTML = icon('clock')+` Trial · ${_d} day${_d===1?'':'s'} left`; }
    else { const _p = _s.plans && _s.plans[_s.plan]; _sb.style.display='flex'; _sb.className='sub-badge'; _sb.innerHTML = icon('check')+` ${_p?_p.name:'Active'} Plan`; }
  }
  const rev = todayRevenue(), goal = state.shop.goal||10000;
  $('#goalNow').textContent = money(rev); $('#goalTarget').textContent = money(goal);
  const pct = Math.min(100, Math.round(rev/goal*100));
  $('#goalBar').style.width = pct+'%'; $('#goalPct').textContent = pct+'% complete';
  $('#sideUserName').textContent = inAdmin ? 'Admin' : state.shop.owner;
  $('#sideUserRole').textContent = inAdmin ? 'Administrator' : 'Shop Owner';
  $('#sideAvatar').textContent = (inAdmin?'A':state.shop.owner[0]||'A').toUpperCase();
  $('#topAvatar').textContent = $('#sideAvatar').textContent;
}
const PAGE_TITLES = {
  'dashboard':['Dashboard','Home / Dashboard'], 'new-order':['New Order','Home / New Order'],
  'orders':['Orders','Home / Orders'], 'queue':['Print Queue','Home / Print Queue'],
  'customers':['Customers','Home / Customers'], 'inventory':['Inventory','Home / Inventory'],
  'billing':['Billing','Home / Billing'], 'reports':['Reports','Home / Reports'],
  'settings':['Settings','Home / Settings'],
  'admin':['Admin Dashboard','Admin / Dashboard'], 'admin-orders':['All Orders','Admin / Orders'],
  'admin-clients':['Clients & Codes','Admin / Clients'], 'admin-client':['Client Details','Admin / Clients'], 'admin-plans':['Plans & Pricing','Admin / Plans'],
  'admin-pricing':['Pricing / Rate Card','Admin / Pricing'], 'admin-printers':['Printers','Admin / Printers'],
  'admin-staff':['Staff & Users','Admin / Staff'], 'admin-inventory':['Inventory Control','Admin / Inventory'],
  'admin-logs':['Activity Logs','Admin / Logs'], 'admin-settings':['System Settings','Admin / Settings'],
  'admin-subscription':['Subscription & Plans','Admin / Subscription'],
};

/* ============================================================
   PAGES
   ============================================================ */
function statusPill(s){ return `<span class="pill pill-${s.toLowerCase().replace(' ','')}">${s}</span>`; }
function progressBar(p, cls=''){ return `<div class="progress"><div class="progress-fill ${p>=100?'done':''} ${cls}" style="width:${p}%"></div></div>`; }

function pageDashboard(){
  const active = state.orders.filter(o=>!['Delivered','Cancelled'].includes(o.status));
  const printing = state.orders.filter(o=>o.status==='Printing');
  const ready = state.orders.filter(o=>o.status==='Ready');
  const rev = todayRevenue();
  const lowStock = state.inventory.filter(i=>i.stock<=i.min);
  const counts = ['Pending','In Queue','Printing','Ready','Delivered'].map(s=>({label:s, value:state.orders.filter(o=>o.status===s).length, color:{Pending:'#FB923C','In Queue':'#F87171',Printing:'#DC2626',Ready:'#F43F5E',Delivered:'#16A34A'}[s]}));
  return `
  <div class="page-head reveal" style="--d:0">
    <div><h1>Namaste, <span class="grad-text">${esc(state.shop.owner)}</span> 👋</h1><p>Here's what's happening at ${esc(state.shop.name)} today.</p></div>
    <div class="head-actions"><button class="btn" onclick="location.hash='#/reports'">${icon('chart')} Reports</button><button class="btn btn-primary" onclick="location.hash='#/new-order'">${icon('plus')} New Order</button></div>
  </div>

  <div class="stats-grid">
    <div class="card stat-card reveal" style="--d:1;--sc:linear-gradient(90deg,#EF4444,#B91C1C);--sc2:#EF4444">
      <div class="stat-top"><div class="stat-ico">${icon('wallet')}</div><span class="stat-delta delta-up">▲ 18%</span></div>
      <div class="stat-val" data-count="${rev}" data-prefix="₹">₹0</div><div class="stat-label">Today's Revenue</div>
    </div>
    <div class="card stat-card reveal" style="--d:2;--sc:linear-gradient(90deg,#DC2626,#991B1B);--sc2:#DC2626">
      <div class="stat-top"><div class="stat-ico">${icon('receipt')}</div><span class="stat-delta delta-up">▲ 12%</span></div>
      <div class="stat-val" data-count="${state.orders.length}">0</div><div class="stat-label">Total Orders</div>
    </div>
    <div class="card stat-card reveal" style="--d:3;--sc:linear-gradient(90deg,#FB923C,#F97316);--sc2:#FB923C">
      <div class="stat-top"><div class="stat-ico">${icon('printer')}</div><span class="stat-delta delta-up">${printing.length} live</span></div>
      <div class="stat-val" data-count="${active.length}">0</div><div class="stat-label">Active Jobs</div>
    </div>
    <div class="card stat-card reveal" style="--d:4;--sc:linear-gradient(90deg,#16A34A,#34D399);--sc2:#16A34A">
      <div class="stat-top"><div class="stat-ico">${icon('check')}</div><span class="stat-delta delta-up">${ready.length} ready</span></div>
      <div class="stat-val" data-count="${state.orders.filter(o=>o.status==='Delivered').length}">0</div><div class="stat-label">Delivered Today</div>
    </div>
  </div>

  <div class="grid-2">
    <div class="card reveal" style="--d:5">
      <div class="card-title">${icon('trending')} Revenue — This Week</div><div class="card-sub">Daily earnings across all services</div>
      <div class="chart-wrap">${lineChart(state.revenue)}</div>
      <div class="legend"><span class="legend-item"><span class="legend-dot" style="background:#DC2626"></span>Revenue</span><span class="legend-item"><span class="legend-dot" style="background:#EF4444"></span>Growth +24%</span></div>
    </div>
    <div class="card reveal" style="--d:6">
      <div class="card-title">${icon('target')} Order Status</div><div class="card-sub">Live breakdown of all jobs</div>
      ${donutChart(counts)}
    </div>
  </div>

  <div class="grid-2">
    <div class="card reveal" style="--d:7">
      <div class="card-title">${icon('flame')} Live Print Queue</div><div class="card-sub">${printing.length} job(s) printing right now</div>
      <div class="queue-list" style="margin-top:14px">
        ${active.slice(0,4).map((o,i)=>`
        <div class="queue-item ${o.status==='Printing'?'printing':''}" style="animation-delay:${i*0.08}s" onclick="openJobDetails('${o.id}')" title="Tap for job details">
          <div class="queue-pos">${i+1}</div>
          <div class="queue-main"><div class="queue-title">${o.ico} ${esc(o.product)} <span class="mono" style="color:var(--muted)">${o.id}</span></div>
          <div class="queue-sub">${esc(o.customer)} · Qty ${o.qty} · Due ${esc(o.due)}</div>
          <div style="margin-top:8px">${progressBar(o.progress)}</div></div>
          <div class="queue-side">${statusPill(o.status)}<div class="mono" style="margin-top:6px;color:var(--cyan)">${o.progress}%</div></div>
        </div>`).join('') || '<div class="empty"><span class="e-ico">🎉</span><h3>All caught up!</h3><p>No active jobs right now.</p></div>'}
      </div>
      <button class="btn btn-sm" style="margin-top:14px" onclick="location.hash='#/queue'">Open Print Queue →</button>
    </div>
    <div>
      <div class="card reveal" style="--d:8;margin-bottom:16px">
        <div class="card-title">${icon('printer')} Printer Status</div>
        <div style="margin-top:12px;display:flex;flex-direction:column;gap:10px">
        ${state.printers.slice(0,4).map(p=>`<div style="display:flex;align-items:center;gap:10px"><span class="p-mini">${icon('printer')}</span><div style="flex:1;min-width:0"><div style="font-weight:700;font-size:13px">${esc(p.name)}</div><div style="font-size:11.5px;color:var(--muted)">${esc(p.type)} · ${p.jobs} jobs</div></div><span class="pill pill-${p.status.toLowerCase()}">${p.status}</span></div>`).join('')}
        </div>
      </div>
      <div class="card reveal" style="--d:9">
        <div class="card-title">${icon('alert')} Low Stock Alerts</div>
        <div style="margin-top:12px;display:flex;flex-direction:column;gap:10px">
        ${lowStock.length?lowStock.map(i=>`<div style="display:flex;align-items:center;gap:10px"><span style="font-size:20px">${i.ico}</span><div style="flex:1"><div style="font-weight:700;font-size:13px">${esc(i.name)}</div><div style="font-size:11.5px;color:var(--muted)">${i.stock} ${i.unit} left</div></div><span class="pill pill-low">Low</span></div>`).join(''):'<p style="color:var(--muted);font-size:13px">✅ Stock levels healthy.</p>'}
        </div>
      </div>
    </div>
  </div>

  <div class="card reveal" style="--d:10">
    <div class="card-title">${icon('receipt')} Recent Orders</div><div class="card-sub">Latest jobs across the studio</div>
    <div class="table-wrap" style="margin-top:14px"><table>
      <thead><tr><th>Order ID</th><th>Customer</th><th>Product</th><th>Qty</th><th>Amount</th><th>Status</th><th>Progress</th></tr></thead>
      <tbody>${state.orders.slice(0,5).map(o=>`<tr><td class="mono">${o.id}</td><td><b>${esc(o.customer)}</b></td><td>${o.ico} ${esc(o.product)}</td><td>${o.qty}</td><td class="mono" style="color:var(--cyan)">${money(o.amount)}</td><td>${statusPill(o.status)}</td><td>${progressBar(o.progress)}</td></tr>`).join('')}</tbody>
    </table></div>
  </div>`;
}

let newOrderSel = { product:null, qty:1, customer:'', phone:'', file:null };
function pageNewOrder(){
  newOrderSel = { product:null, qty:1, customer:'', phone:'', file:null };
  return `
  <div class="page-head reveal" style="--d:0"><div><h1>Create <span class="grad-text">New Order</span></h1><p>Pick a product, set quantity, upload design file — done in seconds.</p></div></div>
  <div class="order-layout">
    <div>
      <div class="card reveal" style="--d:1;margin-bottom:16px">
        <div class="card-title">1️⃣ Choose Product</div><div class="card-sub">Tap a service to select it</div>
        <div class="product-grid" style="margin-top:14px" id="productGrid">
          ${state.products.map((p,i)=>`<div class="product-card" data-pid="${p.id}" style="animation:fadeUp .5s ${i*0.05}s both" onclick="selectProduct('${p.id}',this)">
            <div class="product-ico">${p.ico}</div><div class="product-name">${esc(p.name)}</div>
            <div class="product-price">${money(p.price)}</div><div class="product-unit">${esc(p.unit)} · ${esc(p.time)}</div></div>`).join('')}
        </div>
      </div>
      <div class="card reveal" style="--d:2;margin-bottom:16px">
        <div class="card-title">2️⃣ Customer Details</div>
        <div class="form-grid" style="margin-top:14px">
          <div class="field"><label>Customer Name *</label><input id="noName" placeholder="e.g. Rahul Sharma"/></div>
          <div class="field"><label>Phone Number</label><input id="noPhone" placeholder="98765 43210"/></div>
          <div class="field"><label>Quantity</label><input id="noQty" type="number" min="1" value="1" oninput="updateBill()"/></div>
          <div class="field"><label>Due Date</label><input id="noDue" type="date" value="${todayStr()}"/></div>
        </div>
      </div>
      <div class="card reveal" style="--d:3">
        <div class="card-title">3️⃣ Upload Design File</div><div class="card-sub">PDF, JPG, PNG, CDR — max 50 MB</div>
        <div class="dropzone" id="dropzone" style="margin-top:14px" onclick="document.getElementById('fileInput').click()">
          <div class="dz-ico">${icon('upload')}</div><b>Drag & drop your file here</b><p>or click to browse from your device</p>
          <input type="file" id="fileInput" hidden accept=".pdf,.jpg,.jpeg,.png,.cdr,.ai,.psd"/>
        </div>
        <div id="fileList"></div>
      </div>
    </div>
    <div class="card reveal order-bill" style="--d:4;position:sticky;top:90px">
      <div class="card-title">${icon('receipt')} Live Bill</div><div class="card-sub">Auto-calculated as you type</div>
      <div class="big-total" id="billTotal">₹0</div>
      <div class="bill-box">
        <div class="bill-row"><span>Product</span><b id="billProduct" style="color:var(--text)">—</b></div>
        <div class="bill-row"><span>Unit Price</span><span id="billUnit">₹0</span></div>
        <div class="bill-row"><span>Quantity</span><span id="billQty">1</span></div>
        <div class="bill-row"><span>Subtotal</span><span id="billSub">₹0</span></div>
        <div class="bill-row"><span>GST (18%)</span><span id="billGst">₹0</span></div>
        <div class="bill-row total"><span>Total</span><span class="amt" id="billGrand">₹0</span></div>
      </div>
      <button class="btn btn-primary btn-lg" style="width:100%;justify-content:center;margin-top:16px" onclick="placeOrder()">${icon('printer')} Place Order & Send to Queue</button>
      <p style="text-align:center;color:var(--muted);font-size:12px;margin-top:10px">Advance payment can be collected at counter.</p>
    </div>
  </div>`;
}
function selectProduct(pid, el){
  newOrderSel.product = state.products.find(p=>p.id===pid);
  $$('#productGrid .product-card').forEach(c=>c.classList.remove('selected'));
  el.classList.add('selected');
  updateBill();
  toast(newOrderSel.product.name + ' selected', 'info', newOrderSel.product.ico);
}
function updateBill(){
  const qty = Math.max(1, Number($('#noQty')?.value||1));
  newOrderSel.qty = qty;
  const p = newOrderSel.product;
  const unit = p?p.price:0, sub = unit*qty, gst = Math.round(sub*0.18), total = sub+gst;
  if($('#billProduct')) $('#billProduct').textContent = p?p.name:'—';
  if($('#billUnit')) $('#billUnit').textContent = money(unit);
  if($('#billQty')) $('#billQty').textContent = qty;
  if($('#billSub')) $('#billSub').textContent = money(sub);
  if($('#billGst')) $('#billGst').textContent = money(gst);
  if($('#billGrand')) $('#billGrand').textContent = money(total);
  if($('#billTotal')) $('#billTotal').textContent = money(total);
}
function placeOrder(){
  if(!newOrderSel.product){ toast('Please select a product first', 'error', '⚠️'); return; }
  const name = $('#noName').value.trim();
  if(!name){ toast('Customer name is required', 'error', '⚠️'); $('#noName').focus(); return; }
  const qty = newOrderSel.qty, p = newOrderSel.product;
  const sub = p.price*qty, total = sub + Math.round(sub*0.18);
  const id = 'ORD-' + (state.seq++);
  state.orders.unshift({id, customer:name, product:p.name, ico:p.ico, qty, amount:total, status:'In Queue', progress:0, date:todayStr(), due:$('#noDue').value||'Today', printer:'Auto-assign', file:newOrderSel.file});
  // upsert customer
  let cust = state.customers.find(c=>c.name.toLowerCase()===name.toLowerCase());
  if(cust){ cust.orders++; cust.spent+=total; cust.last='Today'; }
  else state.customers.unshift({id:uid('c'), name, phone:$('#noPhone').value||'—', email:'—', orders:1, spent:total, last:'Today'});
  log('🧾', `New order ${id} — ${p.name} ×${qty} for ${name} (${money(total)})`);
  save(); confetti();
  toast(`Order ${id} placed! Sent to print queue 🖨️`);
  setTimeout(()=>location.hash='#/queue', 900);
}
window.selectProduct = selectProduct; window.updateBill = updateBill; window.placeOrder = placeOrder;

function pageOrders(){
  return `
  <div class="page-head reveal" style="--d:0"><div><h1>All <span class="grad-text">Orders</span></h1><p>${state.orders.length} orders · manage status & progress</p></div>
  <div class="head-actions"><button class="btn btn-primary" onclick="location.hash='#/new-order'">${icon('plus')} New Order</button></div></div>
  <div class="toolbar reveal" style="--d:1">
    <div class="search-box"><span class="search-ico">${icon('search')}</span><input id="orderSearch" placeholder="Search by ID, customer, product…" oninput="filterOrders()"/></div>
    ${['All','Pending','In Queue','Printing','Ready','Delivered','Cancelled'].map(s=>`<button class="chip ${s==='All'?'active':''}" data-f="${s}" onclick="setOrderFilter('${s}',this)">${s}</button>`).join('')}
  </div>
  <div class="table-wrap reveal" style="--d:2"><table>
    <thead><tr><th>Order ID</th><th>Customer</th><th>Product</th><th>Qty</th><th>Amount</th><th>Status</th><th>Progress</th><th>Actions</th></tr></thead>
    <tbody id="ordersBody">${ordersRows(state.orders)}</tbody>
  </table></div>`;
}
let orderFilter = 'All';
function ordersRows(list){
  if(!list.length) return `<tr><td colspan="8"><div class="empty"><span class="e-ico">${icon('search')}</span><h3>No orders found</h3><p>Try a different search or filter.</p></div></td></tr>`;
  return list.map((o,i)=>`<tr style="animation-delay:${i*0.04}s">
    <td class="mono">${o.id}</td><td><b>${esc(o.customer)}</b></td><td>${o.ico} ${esc(o.product)}</td><td>${o.qty}</td>
    <td class="mono" style="color:var(--cyan)">${money(o.amount)}</td>
    <td><select class="status-select" onchange="changeStatus('${o.id}',this.value)">${['Pending','In Queue','Printing','Ready','Delivered','Cancelled'].map(s=>`<option ${s===o.status?'selected':''}>${s}</option>`).join('')}</select></td>
    <td>${progressBar(o.progress)}<span class="mono" style="font-size:11px;color:var(--muted)">${o.progress}%</span></td>
    <td><div class="row-actions"><button class="mini-btn" onclick="viewInvoice('${o.id}')">${icon('receipt')} Bill</button><button class="mini-btn danger" onclick="deleteOrder('${o.id}')">${icon('trash')}</button></div></td></tr>`).join('');
}
function filterOrders(){
  const body = $('#ordersBody'); if(!body) return;
  const q = ($('#orderSearch')?.value||'').toLowerCase();
  const list = state.orders.filter(o=>(orderFilter==='All'||o.status===orderFilter) && (o.id+o.customer+o.product).toLowerCase().includes(q));
  body.innerHTML = ordersRows(list);
}
function setOrderFilter(f, el){ orderFilter=f; $$('.chip').forEach(c=>c.classList.remove('active')); el.classList.add('active'); filterOrders(); }
function changeStatus(id, s){
  const o = orderById(id); if(!o) return;
  o.status = s; o.progress = s==='Delivered'||s==='Ready'?100 : s==='Printing'?Math.max(o.progress,25) : s==='Cancelled'?0:o.progress;
  log('🔄', `Order ${id} status → ${s}`);
  save(); renderSidebar(); filterOrders();
  toast(`${id} → ${s}`, 'info', '🔄');
}
function deleteOrder(id){
  if(!confirm('Delete order '+id+'?')) return;
  state.orders = state.orders.filter(o=>o.id!==id);
  log('🗑️', `Order ${id} deleted`); save(); renderSidebar(); filterOrders();
  toast('Order deleted', 'info', '🗑️');
}
window.filterOrders=filterOrders; window.setOrderFilter=setOrderFilter; window.changeStatus=changeStatus; window.deleteOrder=deleteOrder;

function pageQueue(){
  const q = state.orders.filter(o=>['Pending','In Queue','Printing','Ready'].includes(o.status));
  return `
  <div class="page-head reveal" style="--d:0"><div><h1>Print <span class="grad-text">Queue</span></h1><p>${q.length} jobs waiting · live simulation engine</p></div>
  <div class="head-actions"><button class="btn" onclick="simulateQueue()">${icon('play')} Simulate Printing</button><button class="btn btn-primary" onclick="location.hash='#/new-order'">${icon('plus')} Add Job</button></div></div>
  <div class="grid-3">
    <div class="card stat-card reveal" style="--d:1;--sc:linear-gradient(90deg,#FB923C,#F97316);--sc2:#FB923C"><div class="stat-top"><div class="stat-ico">${icon('clock')}</div></div><div class="stat-val" data-count="${state.orders.filter(o=>o.status==='Pending').length}">0</div><div class="stat-label">Pending</div></div>
    <div class="card stat-card reveal" style="--d:2;--sc:linear-gradient(90deg,#F87171,#DC2626);--sc2:#F87171"><div class="stat-top"><div class="stat-ico">${icon('inbox')}</div></div><div class="stat-val" data-count="${state.orders.filter(o=>o.status==='In Queue').length}">0</div><div class="stat-label">In Queue</div></div>
    <div class="card stat-card reveal" style="--d:3;--sc:linear-gradient(90deg,#DC2626,#991B1B);--sc2:#DC2626"><div class="stat-top"><div class="stat-ico">${icon('printer')}</div></div><div class="stat-val" data-count="${state.orders.filter(o=>o.status==='Printing').length}">0</div><div class="stat-label">Printing Now</div></div>
  </div>
  <div class="card reveal" style="--d:4">
    <div class="card-title">${icon('layers')} Job Queue</div><div class="card-sub">Jobs auto-advance when printing completes · <span class="queue-hint">Tap any card for details</span></div>
    <div class="queue-list" style="margin-top:16px" id="queueList">
    ${q.length?q.map((o,i)=>`
      <div class="queue-item ${o.status==='Printing'?'printing':''}" data-qid="${o.id}" style="animation-delay:${i*0.07}s" onclick="openJobDetails('${o.id}')" title="Tap for job details">
        <div class="queue-pos">${i+1}</div>
        <div class="queue-main">
          <div class="queue-title">${o.ico} ${esc(o.product)} <span class="mono" style="color:var(--muted)">${o.id}</span></div>
          <div class="queue-sub">${esc(o.customer)} · Qty ${o.qty} · Printer: ${esc(o.printer)} · Due ${esc(o.due)}</div>
          <div style="margin-top:9px;display:flex;align-items:center;gap:10px">${progressBar(o.progress)}<span class="mono" style="font-size:12px;color:var(--cyan)">${o.progress}%</span></div>
        </div>
        <div class="queue-side">
          <div class="printer-anim">${o.status==='Printing'?icon('printer'):icon('pause')}<div class="paper-out"></div></div>
          <div style="margin-top:8px">${statusPill(o.status)}</div>
          <div style="margin-top:8px;display:flex;gap:6px;justify-content:flex-end">
            ${o.status!=='Printing'?`<button class="mini-btn" onclick="event.stopPropagation();startJob('${o.id}')">${icon('play')} Start</button>`:''}
            <button class="mini-btn" onclick="event.stopPropagation();viewInvoice('${o.id}')">${icon('receipt')}</button>
          </div>
        </div>
      </div>`).join(''):'<div class="empty"><span class="e-ico">🎉</span><h3>Queue is empty!</h3><p>Place a new order to start printing.</p></div>'}
    </div>
  </div>`;
}
function openJobDetails(id){
  const o = orderById(id); if(!o) return;
  openModal(`${modalHead(icon('printer')+' Job Details')}
    <div class="job-head"><span class="j-ico">${o.ico}</span><div><div class="j-name">${esc(o.product)}</div><div class="j-id">${o.id} · ${o.date}</div></div><div style="margin-left:auto">${statusPill(o.status)}</div></div>
    <div class="bill-box">
      <div class="bill-row"><span>Customer</span><b style="color:var(--text)">${esc(o.customer)}</b></div>
      <div class="bill-row"><span>Quantity</span><span>${o.qty}</span></div>
      <div class="bill-row"><span>Printer</span><span>${esc(o.printer)}</span></div>
      <div class="bill-row"><span>Due</span><span>${esc(o.due)}</span></div>
      ${o.file?`<div class="bill-row"><span>Design File</span><span>📎 ${esc(o.file)}</span></div>`:''}
      <div class="bill-row"><span>Amount</span><span>${money(o.amount)}</span></div>
    </div>
    <div style="margin-top:14px"><div style="display:flex;justify-content:space-between;font-size:12.5px;color:var(--muted);font-weight:700;margin-bottom:6px"><span>Print Progress</span><span>${o.progress}%</span></div>${progressBar(o.progress)}</div>
    <div class="modal-foot">
      ${['Pending','In Queue'].includes(o.status)?`<button class="btn btn-primary" onclick="startJob('${o.id}');closeModal()">${icon('play')} Start Printing</button>`:''}
      ${o.status==='Printing'?`<button class="btn btn-green" onclick="finishJob('${o.id}')">${icon('check')} Mark Ready</button>`:''}
      <button class="btn" onclick="viewInvoice('${o.id}')">${icon('receipt')} Invoice</button>
      <button class="btn" onclick="showOrderQR('${o.id}')">${icon('scan')} Customer QR</button>
      <button class="btn" onclick="closeModal()">Close</button>
    </div>`);
}
function finishJob(id){
  const o = orderById(id); if(!o) return;
  o.status='Ready'; o.progress=100;
  log('✅', `Order ${id} finished printing — Ready for pickup`);
  save(); closeModal(); render();
  toast(`${id} ready for pickup! 🎉`);
}
window.openJobDetails = openJobDetails; window.finishJob = finishJob;
function startJob(id){
  const o = orderById(id); if(!o) return;
  o.status='Printing'; o.progress=Math.max(o.progress,10);
  if(o.printer==='Auto-assign'||o.printer==='—') o.printer = state.printers.find(p=>p.status==='Online')?.name||'LaserJet Pro';
  log('🖨️', `Started printing ${id} on ${o.printer}`); save();
  toast(`Printing started: ${id}`, 'info', '🖨️');
  render();
}
function simulateQueue(){
  const printing = state.orders.filter(o=>o.status==='Printing');
  if(!printing.length){ toast('No job is printing. Start a job first!', 'error', '⚠️'); return; }
  toast('Simulation running… watch the queue ⚡', 'info', '⚡');
  let ticks = 0;
  const iv = setInterval(()=>{
    ticks++;
    printing.forEach(o=>{
      o.progress = Math.min(100, o.progress + Math.floor(Math.random()*14)+6);
      if(o.progress>=100 && o.status==='Printing'){ o.status='Ready'; log('✅', `Order ${o.id} finished printing — Ready for pickup`); toast(`${o.id} ready for pickup! 🎉`, 'success', '✅'); }
    });
    save();
    // update DOM in place
    $$('#queueList .queue-item').forEach(item=>{
      const o = orderById(item.dataset.qid); if(!o) return;
      const fill = item.querySelector('.progress-fill'); if(fill) fill.style.width = o.progress+'%';
      const pct = item.querySelector('.queue-side .mono'); if(pct) pct.textContent = o.progress+'%';
    });
    if(ticks>14 || printing.every(o=>o.status!=='Printing')){ clearInterval(iv); setTimeout(render, 600); }
  }, 700);
}
window.startJob=startJob; window.simulateQueue=simulateQueue;

function pageCustomers(){
  return `
  <div class="page-head reveal" style="--d:0"><div><h1>Our <span class="grad-text">Customers</span></h1><p>${state.customers.length} registered customers</p></div>
  <div class="head-actions"><button class="btn btn-primary" onclick="customerModal()">${icon('plus')} Add Customer</button></div></div>
  <div class="toolbar reveal" style="--d:1"><div class="search-box"><span class="search-ico">${icon('search')}</span><input id="custSearch" placeholder="Search customers…" oninput="filterCustomers()"/></div></div>
  <div class="grid-3" id="custGrid">${customerCards(state.customers)}</div>`;
}
function customerCards(list){
  if(!list.length) return '<div class="empty" style="grid-column:1/-1"><span class="e-ico">👥</span><h3>No customers</h3></div>';
  return list.map((c,i)=>`
  <div class="card reveal" style="--d:${(i%6)+1}">
    <div style="display:flex;align-items:center;gap:12px">
      <div class="avatar" style="width:50px;height:50px;font-size:19px">${esc(c.name[0]||'?').toUpperCase()}</div>
      <div style="min-width:0"><div style="font-weight:800;font-size:15px">${esc(c.name)}</div><div style="font-size:12px;color:var(--muted)">📞 ${esc(c.phone)}</div></div>
    </div>
    <div style="display:flex;gap:8px;margin-top:14px">
      <span class="pill pill-queue">${c.orders} orders</span><span class="pill pill-delivered">${money(c.spent)} spent</span>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;margin-top:14px">
      <span style="font-size:12px;color:var(--muted)">Last order: ${esc(c.last)}</span>
      <div class="row-actions"><button class="mini-btn" onclick="location.hash='#/new-order'">${icon('plus')} Order</button><button class="mini-btn danger" onclick="deleteCustomer('${c.id}')">${icon('trash')}</button></div>
    </div>
  </div>`).join('');
}
function filterCustomers(){ const q=($('#custSearch').value||'').toLowerCase(); $('#custGrid').innerHTML = customerCards(state.customers.filter(c=>(c.name+c.phone).toLowerCase().includes(q))); }
function customerModal(){
  openModal(`${modalHead(icon('plus')+' Add Customer')}
    <div class="form-grid">
      <div class="field"><label>Full Name *</label><input id="cmName" placeholder="Customer name"/></div>
      <div class="field"><label>Phone</label><input id="cmPhone" placeholder="98765 43210"/></div>
      <div class="field" style="grid-column:1/-1"><label>Email</label><input id="cmEmail" placeholder="email@example.com"/></div>
    </div>
    <div class="modal-foot"><button class="btn" onclick="closeModal()">Cancel</button><button class="btn btn-primary" onclick="saveCustomer()">${icon('save')} Save Customer</button></div>`);
}
function saveCustomer(){
  const name = $('#cmName').value.trim(); if(!name){ toast('Name is required','error','⚠️'); return; }
  state.customers.unshift({id:uid('c'), name, phone:$('#cmPhone').value||'—', email:$('#cmEmail').value||'—', orders:0, spent:0, last:'New'});
  log('👤', `New customer registered: ${name}`); save(); closeModal(); render();
  toast('Customer added 🎉');
}
function deleteCustomer(id){ if(!confirm('Remove this customer?'))return; state.customers=state.customers.filter(c=>c.id!==id); save(); render(); toast('Customer removed','info','🗑️'); }
window.filterCustomers=filterCustomers; window.customerModal=customerModal; window.saveCustomer=saveCustomer; window.deleteCustomer=deleteCustomer;

function pageInventory(){
  return `
  <div class="page-head reveal" style="--d:0"><div><h1>Material <span class="grad-text">Inventory</span></h1><p>Paper, ink, vinyl & consumables stock</p></div>
  <div class="head-actions"><button class="btn btn-primary" onclick="restockModal()">${icon('upload')} Restock Item</button></div></div>
  <div class="stats-3">
    <div class="card stat-card reveal" style="--d:1;--sc:linear-gradient(90deg,#EF4444,#B91C1C);--sc2:#EF4444"><div class="stat-top"><div class="stat-ico">${icon('box')}</div></div><div class="stat-val" data-count="${state.inventory.length}">0</div><div class="stat-label">Total Items</div></div>
    <div class="card stat-card reveal" style="--d:2;--sc:linear-gradient(90deg,#FB923C,#F97316);--sc2:#FB923C"><div class="stat-top"><div class="stat-ico">${icon('alert')}</div></div><div class="stat-val" data-count="${state.inventory.filter(i=>i.stock<=i.min).length}">0</div><div class="stat-label">Low Stock</div></div>
    <div class="card stat-card reveal" style="--d:3;--sc:linear-gradient(90deg,#16A34A,#34D399);--sc2:#16A34A"><div class="stat-top"><div class="stat-ico">${icon('wallet')}</div></div><div class="stat-val" data-count="${state.inventory.reduce((a,i)=>a+i.stock*i.price,0)}" data-prefix="₹">₹0</div><div class="stat-label">Stock Value</div></div>
  </div>
  <div class="table-wrap reveal" style="--d:4"><table>
    <thead><tr><th>Item</th><th>Stock</th><th>Level</th><th>Unit Price</th><th>Status</th><th>Adjust</th></tr></thead>
    <tbody>${state.inventory.map((i,idx)=>{ const pct=Math.min(100,Math.round(i.stock/(i.min*3)*100)); const low=i.stock<=i.min;
      return `<tr style="animation-delay:${idx*0.04}s"><td><b>${i.ico} ${esc(i.name)}</b></td>
      <td class="stock-badge">${i.stock} <span style="color:var(--muted);font-size:11px">${i.unit}</span></td>
      <td>${progressBar(pct, low?'warn':'')}</td><td class="mono">${money(i.price)}</td>
      <td>${low?'<span class="pill pill-low">Low Stock</span>':'<span class="pill pill-online">In Stock</span>'}</td>
      <td><div class="qty-ctrl"><button onclick="adjustStock('${i.id}',-1)">−</button><button onclick="adjustStock('${i.id}',1)">＋</button></div></td></tr>`;}).join('')}
    </tbody></table></div>`;
}
function adjustStock(id, d){
  const i = state.inventory.find(x=>x.id===id); if(!i) return;
  i.stock = Math.max(0, i.stock+d); save(); render();
  toast(`${i.name}: ${i.stock} ${i.unit}`, 'info', i.ico);
}
function restockModal(){
  openModal(`${modalHead(icon('upload')+' Restock / Add Item')}
    <div class="form-grid">
      <div class="field"><label>Item Name</label><input id="rsName" placeholder="e.g. A4 Paper"/></div>
      <div class="field"><label>Icon (emoji)</label><input id="rsIco" placeholder="📄" maxlength="2"/></div>
      <div class="field"><label>Quantity</label><input id="rsQty" type="number" value="50"/></div>
      <div class="field"><label>Unit</label><input id="rsUnit" placeholder="reams / pcs"/></div>
      <div class="field"><label>Unit Price (₹)</label><input id="rsPrice" type="number" value="100"/></div>
      <div class="field"><label>Min Level</label><input id="rsMin" type="number" value="10"/></div>
    </div>
    <div class="modal-foot"><button class="btn" onclick="closeModal()">Cancel</button><button class="btn btn-primary" onclick="saveRestock()">${icon('plus')} Add Item</button></div>`);
}
function saveRestock(){
  const name=$('#rsName').value.trim(); if(!name){toast('Item name required','error','⚠️');return;}
  state.inventory.unshift({id:uid('i'), name, ico:$('#rsIco').value||'📦', stock:Number($('#rsQty').value)||0, unit:$('#rsUnit').value||'pcs', price:Number($('#rsPrice').value)||0, min:Number($('#rsMin').value)||5});
  log('📥', `Inventory added: ${name}`); save(); closeModal(); render(); toast('Item added to inventory 🎉');
}
window.adjustStock=adjustStock; window.restockModal=restockModal; window.saveRestock=saveRestock;

function pageBilling(){
  const delivered = state.orders.filter(o=>o.status==='Delivered');
  const total = state.orders.filter(o=>o.status!=='Cancelled').reduce((a,o)=>a+o.amount,0);
  return `
  <div class="page-head reveal" style="--d:0"><div><h1>Billing & <span class="grad-text">Invoices</span></h1><p>Generate GST invoices and print receipts</p></div></div>
  <div class="stats-3">
    <div class="card stat-card reveal" style="--d:1;--sc:linear-gradient(90deg,#DC2626,#991B1B);--sc2:#DC2626"><div class="stat-top"><div class="stat-ico">${icon('wallet')}</div></div><div class="stat-val" data-count="${total}" data-prefix="₹">₹0</div><div class="stat-label">Total Billed</div></div>
    <div class="card stat-card reveal" style="--d:2;--sc:linear-gradient(90deg,#16A34A,#34D399);--sc2:#16A34A"><div class="stat-top"><div class="stat-ico">${icon('receipt')}</div></div><div class="stat-val" data-count="${delivered.length}">0</div><div class="stat-label">Invoices Issued</div></div>
    <div class="card stat-card reveal" style="--d:3;--sc:linear-gradient(90deg,#FB923C,#F97316);--sc2:#FB923C"><div class="stat-top"><div class="stat-ico">${icon('wallet')}</div></div><div class="stat-val" data-count="${Math.round(total*0.18)}" data-prefix="₹">₹0</div><div class="stat-label">GST Collected</div></div>
  </div>
  <div class="card reveal" style="--d:4">
    <div class="card-title">${icon('receipt')} All Invoices</div><div class="card-sub">Click Bill to view & print the invoice</div>
    <div class="table-wrap" style="margin-top:14px"><table>
      <thead><tr><th>Invoice</th><th>Customer</th><th>Product</th><th>Amount (incl. GST)</th><th>Status</th><th></th></tr></thead>
      <tbody>${state.orders.map((o,i)=>`<tr style="animation-delay:${i*0.03}s"><td class="mono">INV-${o.id}</td><td><b>${esc(o.customer)}</b></td><td>${o.ico} ${esc(o.product)}</td><td class="mono" style="color:var(--cyan)">${money(o.amount)}</td><td>${statusPill(o.status)}</td><td><button class="mini-btn" onclick="viewInvoice('${o.id}')">${icon('receipt')} View / Print</button></td></tr>`).join('')}</tbody>
    </table></div>
  </div>`;
}
function viewInvoice(id){
  const o = orderById(id); if(!o) return;
  const sub = Math.round(o.amount/1.18), gst = o.amount-sub;
  openModal(`${modalHead(icon('receipt')+' Invoice — INV-'+o.id)}
    <div class="invoice">
      <div class="inv-head"><div style="display:flex;gap:12px;align-items:center"><img src="${esc(state.shop.logo||'assets/logo.png')}" alt="logo" style="width:52px;height:52px;border-radius:50%;object-fit:cover;border:2px solid #FEE2E2;background:#fff"/><div><h2>${esc(state.shop.name)}</h2><div style="font-size:12.5px;color:#475569">${esc(state.shop.tagline||'')}<br>${esc(state.shop.address)}<br>📞 ${esc(state.shop.phone)} · GSTIN: ${esc(state.shop.gst)}</div></div></div>
      <div style="text-align:right"><div style="font-family:var(--mono);font-weight:700">INV-${o.id}</div><div style="font-size:12.5px;color:#475569">${todayStr()}</div></div></div>
      <p style="font-size:13.5px;margin-bottom:12px"><b>Billed To:</b> ${esc(o.customer)}<br><b>Order:</b> ${o.id} · <b>Status:</b> ${o.status}</p>
      <table><thead><tr><th>Item</th><th>Qty</th><th>Amount</th></tr></thead>
      <tbody><tr><td>${o.ico} ${esc(o.product)}</td><td>${o.qty}</td><td>${money(sub)}</td></tr></tbody></table>
      <div style="text-align:right;font-size:13.5px;margin-top:10px">Subtotal: ${money(sub)}<br>GST (18%): ${money(gst)}</div>
      <div class="inv-total">TOTAL: ${money(o.amount)}</div>
      <p style="font-size:11.5px;color:#64748B;margin-top:12px;text-align:center">Thank you for your business! · Print OS</p>
    </div>
    <div class="modal-foot"><button class="btn" onclick="closeModal()">Close</button><button class="btn btn-primary" onclick="window.print()">${icon('printer')} Print Invoice</button></div>`, true);
}
window.viewInvoice=viewInvoice;

function pageReports(){
  const byProduct = {};
  state.orders.forEach(o=>{ byProduct[o.product]=(byProduct[o.product]||0)+o.amount; });
  const top = Object.entries(byProduct).sort((a,b)=>b[1]-a[1]).slice(0,5);
  const maxTop = top[0]?.[1]||1;
  return `
  <div class="page-head reveal" style="--d:0"><div><h1>Business <span class="grad-text">Reports</span></h1><p>Insights, trends & top performers</p></div>
  <div class="head-actions"><button class="btn" onclick="exportCSV()">${icon('download')} Export CSV</button></div></div>
  <div class="report-kpi">
    <div class="card stat-card reveal" style="--d:1;--sc:linear-gradient(90deg,#EF4444,#B91C1C);--sc2:#EF4444"><div class="stat-top"><div class="stat-ico">${icon('wallet')}</div><span class="stat-delta delta-up">▲ 24%</span></div><div class="stat-val" data-count="${state.revenue.reduce((a,b)=>a+b,0)}" data-prefix="₹">₹0</div><div class="stat-label">Week Revenue</div></div>
    <div class="card stat-card reveal" style="--d:2;--sc:linear-gradient(90deg,#DC2626,#991B1B);--sc2:#DC2626"><div class="stat-top"><div class="stat-ico">${icon('receipt')}</div><span class="stat-delta delta-up">▲ 12%</span></div><div class="stat-val" data-count="${state.orders.length}">0</div><div class="stat-label">Total Orders</div></div>
    <div class="card stat-card reveal" style="--d:3;--sc:linear-gradient(90deg,#FB923C,#F97316);--sc2:#FB923C"><div class="stat-top"><div class="stat-ico">${icon('receipt')}</div><span class="stat-delta delta-up">▲ 8%</span></div><div class="stat-val" data-count="${Math.round(state.orders.reduce((a,o)=>a+o.amount,0)/Math.max(1,state.orders.length))}" data-prefix="₹">₹0</div><div class="stat-label">Avg. Order Value</div></div>
  </div>
  <div class="grid-2">
    <div class="card reveal" style="--d:4"><div class="card-title">${icon('chart')} Weekly Revenue</div><div class="card-sub">Bar chart · last 7 days</div><div style="margin-top:16px">${barChart(state.revenue,['Mon','Tue','Wed','Thu','Fri','Sat','Sun'])}</div></div>
    <div class="card reveal" style="--d:5"><div class="card-title">${icon('trophy')} Top Products</div><div class="card-sub">By revenue earned</div>
      <div class="top-list">${top.map(([name,val],i)=>`<div class="top-item" style="animation:fadeUp .5s ${i*0.08}s both"><span class="top-rank">${i+1}</span><span class="t-name">${esc(name)}</span><span class="t-val">${money(val)}</span></div>
        <div class="progress" style="margin:-4px 0 2px 44px"><div class="progress-fill" style="width:${Math.round(val/maxTop*100)}%"></div></div>`).join('')||'<p style="color:var(--muted)">No data yet.</p>'}</div>
    </div>
  </div>
  <div class="card reveal" style="--d:6"><div class="card-title">${icon('trending')} Revenue Trend</div><div class="card-sub">Line chart · last 7 days</div><div class="chart-wrap">${lineChart(state.revenue)}</div></div>`;
}
function exportCSV(){
  const rows = [['Order ID','Customer','Product','Qty','Amount','Status','Date'], ...state.orders.map(o=>[o.id,o.customer,o.product,o.qty,o.amount,o.status,o.date])];
  const csv = rows.map(r=>r.join(',')).join('\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv],{type:'text/csv'})); a.download='printos-orders.csv'; a.click();
  toast('Report downloaded ⬇');
}
window.exportCSV=exportCSV;

function brandingCardHtml(){
  const s = state.shop;
  const presets = ['#DC2626','#2563EB','#16A34A','#7C3AED','#EA580C','#DB2777','#0891B2','#111827'];
  return `<div class="card reveal" style="--d:1;margin-bottom:16px;grid-column:1/-1"><div class="card-title">${icon('palette')} Branding — Logo, Name & Theme Color</div>
        <div style="display:flex;gap:16px;align-items:center;margin-top:16px;flex-wrap:wrap">
          <img id="logoPreview" src="${esc(s.logo||'assets/logo.png')}" alt="Logo preview" style="width:92px;height:92px;object-fit:cover;border-radius:50%;border:3px solid var(--line2);background:#fff"/>
          <div style="flex:1;min-width:200px">
            <div class="field"><label>Upload Logo (PNG/JPG)</label><input type="file" id="logoInput" accept="image/*"/></div>
            <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap">
              <button class="btn btn-sm" onclick="resetLogo()">${icon('refresh')} TRUE VENDO Logo</button>
            </div>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:14px;margin-top:16px">
          <div class="field"><label>Shop / Brand Name</label><input id="asName" value="${esc(s.name)}"/></div>
          <div class="field"><label>Tagline</label><input id="asTagline" value="${esc(s.tagline||'')}"/></div>
          <div class="field"><label>Theme Color (poora app isi color me badal jayega)</label>
            <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
              <input type="color" id="asColor" value="${esc(s.primaryColor||'#DC2626')}" style="width:56px;height:44px;border:1px solid var(--line2);border-radius:10px;background:var(--panel2);cursor:pointer;padding:4px"/>
              ${presets.map(c=>`<button class="mini-btn" style="width:34px;height:34px;border-radius:10px;background:${c};border:2px solid ${s.primaryColor===c?'#fff':'transparent'};box-shadow:0 0 0 1px var(--line2)" title="${c}" onclick="document.getElementById('asColor').value='${c}'"></button>`).join('')}
            </div>
          </div>
          <button class="btn btn-primary" onclick="saveBranding()">${icon('save')} Save Branding</button>
        </div>
      </div>
      `;
}
function pinCardHtml(){
  const has = !!state.shop.pin;
  return `<div class="card reveal" style="--d:0;grid-column:1/-1">
    <div class="card-title">${icon('lock')} App PIN (Log out / nayi tab par lock)</div>
    <p class="muted" style="font-size:13px;margin:6px 0 12px">${has ? 'PIN set hai — logout ke baad ya nayi tab par PIN maangega.' : 'PIN set karo to logout ke baad app PIN maangega. Abhi PIN set nahi hai.'}</p>
    <div class="track-input"><input id="pinNew" type="password" inputmode="numeric" maxlength="8" placeholder="4–8 digit PIN"/><button class="btn btn-primary" onclick="saveAppPin()">${icon('save')} Save PIN</button>${has?'<button class="btn" onclick="clearAppPin()">Remove</button>':''}</div>
    <div id="pinErr" class="pay-err"></div>
  </div>`;
}
function pageSettings(){
  const s = state.shop;
  return `
  <div class="page-head reveal" style="--d:0"><div><h1>Shop <span class="grad-text">Settings</span></h1><p>Business profile & preferences</p></div></div>
  <div class="settings-grid">
    ${pinCardHtml()}
    ${brandingCardHtml()}
    <div class="card reveal" style="--d:0;grid-column:1/-1">
      <div class="card-title">${icon('key')} Plan & Activation</div>
      <div class="kv" style="margin:14px 0">
        <b>Plan</b><span>${esc((state.subscription.plans[state.subscription.plan]||{}).name||'—')}</span>
        <b>Status</b><span>${state.subscription.status==='active'?'<span class="pill pill-delivered">Active</span>':state.subscription.status==='trial'?'<span class="pill pill-pending">Trial</span>':'<span class="pill pill-cancelled">Blocked</span>'}</span>
        <b>Valid till</b><span>${state.subscription.expiresAt?new Date(state.subscription.expiresAt).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'}):(state.subscription.status==='active'?'Unlimited':'—')}</span>
        <b>Code</b><span>${state.subscription.code?'•••• '+state.subscription.code.slice(-4):'Not activated'}</span>
      </div>
      <p class="muted" style="font-size:13px;margin-bottom:10px">Developer se mila 11-digit activation code yahan daalein. Naya code aane par purana automatically band ho jayega.</p>
      <div class="track-input"><input id="setCode" inputmode="numeric" maxlength="11" placeholder="11-digit code"/><button class="btn btn-primary" id="setCodeBtn" onclick="activateFromSettings()">${icon('check')} Activate</button></div>
      <div id="setCodeErr" class="pay-err"></div>
    </div>
    <div class="card reveal" style="--d:0;grid-column:1/-1">
      <div class="card-title">${icon('refresh')} Demo Data Reset</div>
      <p class="muted" style="font-size:13px;margin:6px 0 12px">Demo orders, customers, products, printers, inventory, staff aur logs hata kar fresh start karein. Shop profile, logo, plan aur activation code nahi hatega.</p>
      <button class="btn btn-danger" onclick="resetDemoData()">${icon('trash')} Reset Demo Data</button>
    </div>
    <div class="card reveal" style="--d:0;grid-column:1/-1">
      <div class="card-title">${icon('scan')} Customer Panel (QR)</div>
      <p class="muted" style="font-size:13px;margin:6px 0 12px">Counter pe ye QR lagao. Customer scan karke order ID ya mobile se apna print status dekh sakta hai. Har order ka alag QR Orders/Queue me milega.</p>
      <div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">
        <div>${qrImg(trackUrl(), 5)}</div>
        <div style="flex:1;min-width:200px">
          <div class="muted" style="font-size:12px;word-break:break-all;margin-bottom:10px">${trackUrl()}</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-sm" onclick="copyText('${trackUrl()}')">${icon('copy')} Copy Link</button>
            <a class="btn btn-sm btn-primary" href="${trackUrl()}" target="_blank" rel="noopener">${icon('zap')} Open Customer Panel</a>
            <button class="btn btn-sm" onclick="window.print()">${icon('printer')} Print QR</button>
          </div>
        </div>
      </div>
    </div>
    <div class="card reveal" style="--d:1">
      <div class="card-title">${icon('home')} Business Profile</div>
      <div style="display:flex;flex-direction:column;gap:14px;margin-top:16px">
        <div class="field"><label>Shop Name</label><input id="stName" value="${esc(s.name)}"/></div>
        <div class="field"><label>Tagline</label><input id="stTagline" value="${esc(s.tagline||'')}"/></div>
        <div class="field"><label>Owner Name</label><input id="stOwner" value="${esc(s.owner)}"/></div>
        <div class="field"><label>Phone</label><input id="stPhone" value="${esc(s.phone)}"/></div>
        <div class="field"><label>Address</label><input id="stAddr" value="${esc(s.address)}"/></div>
        <div class="field"><label>GSTIN</label><input id="stGst" value="${esc(s.gst)}"/></div>
        <div class="field"><label>Daily Revenue Goal (₹)</label><input id="stGoal" type="number" value="${s.goal}"/></div>
        <button class="btn btn-primary" onclick="saveSettings()">${icon('save')} Save Settings</button>
      </div>
    </div>
    <div>
      <div class="card reveal" style="--d:2;margin-bottom:16px">
        <div class="card-title">${icon('palette')} Preferences</div>
        <div class="toggle-row"><div><b>Dark Mode</b><div style="font-size:12px;color:var(--muted)">Premium dark theme</div></div><div class="switch ${document.documentElement.dataset.theme==='dark'?'on':''}" id="swTheme" onclick="toggleTheme();this.classList.toggle('on')"></div></div>
        <div class="toggle-row"><div><b>Sound Effects</b><div style="font-size:12px;color:var(--muted)">Order & print alerts</div></div><div class="switch on" onclick="this.classList.toggle('on');toast('Preference saved','info','🔔')"></div></div>
        <div class="toggle-row"><div><b>Auto-assign Printers</b><div style="font-size:12px;color:var(--muted)">Smart job routing</div></div><div class="switch on" onclick="this.classList.toggle('on');toast('Preference saved','info','🤖')"></div></div>
        <div class="toggle-row"><div><b>Low Stock Alerts</b><div style="font-size:12px;color:var(--muted)">Notify when stock is low</div></div><div class="switch on" onclick="this.classList.toggle('on');toast('Preference saved','info','⚠️')"></div></div>
      </div>
      <div class="card reveal" style="--d:3">
        <div class="card-title">${icon('database')} Data</div>
        <p style="color:var(--muted);font-size:13px;margin:10px 0 14px">Your data is stored locally in this browser. Export a backup anytime.</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" onclick="exportCSV()">${icon('download')} Export Orders</button><button class="btn btn-danger" onclick="resetData()">${icon('trash')} Reset All Data</button></div>
      </div>
    </div>
  </div>`;
}
function saveAppPin(){
  const v = ($('#pinNew').value||'').trim();
  if (!/^\d{4,8}$/.test(v)){ $('#pinErr').textContent = '4 se 8 digit ka PIN daalein'; return; }
  state.shop.pin = v; save(); toast('PIN save ho gaya 🔐'); render();
}
function clearAppPin(){ state.shop.pin = ''; save(); toast('PIN hata diya', 'info'); render(); }
/* ---- Activation gate: app opens only after a valid 11-digit code (owner name comes from admin) ----
   TEST BYPASS: GATE_TEST_BYPASS + the 'Continue with passcode' button. Remove both before go-live. */
const GATE_TEST_BYPASS = true;
let _gateRow = null, _gateCode = null;
function gateNeeded(){
  const route = currentRoute();
  if (route.startsWith('admin') || route.startsWith('track')) return false;
  if (state.subscription.code) return false;
  if (GATE_TEST_BYPASS && localStorage.getItem('printos_gate_bypass') === '1') return false;
  return true;
}
function updateGate(){
  const g = $('#gateScreen'); if (!g) return;
  const need = gateNeeded();
  g.classList.toggle('hidden', !need);
  if (need){ $('#app').style.display = 'none'; $('#gateLogo').src = state.shop.logo || 'assets/logo.png'; }
}
async function gateCheck(){
  const inp = $('#gateCode'), err = $('#gateErr'), btn = $('#gateBtn');
  const code = (inp.value || '').replace(/\s/g, '');
  if (!/^\d{11}$/.test(code)){ err.textContent = '11-digit code daalein (sirf numbers)'; return; }
  btn.disabled = true; err.textContent = '';
  try {
    const r = await fetchLicense(code);
    if (r.ok){
      _gateCode = code; _gateRow = r.row;
      $('#gateOwner').textContent = r.row.owner || '—';
      $('#gateShop').textContent = r.row.shop_name || '—';
      $('#gatePlan').textContent = (state.subscription.plans[r.row.plan] || {}).name || r.row.plan;
      $('#gateStep1').classList.add('hidden'); $('#gateStep2').classList.remove('hidden');
    } else err.textContent = (LIC_REASON[r.reason] || 'Code valid nahi hai') + '. Developer se sahi code lein.';
  } catch(e){ err.textContent = 'Server se connect nahi ho paya — internet check karke dobara try karein.'; }
  finally { btn.disabled = false; }
}
function gateContinue(){
  if (!_gateRow || !_gateCode) return;
  // owner name / shop name are the ones the admin entered — not editable by the owner
  if (_gateRow.owner) state.shop.owner = _gateRow.owner;
  if (_gateRow.shop_name) state.shop.name = _gateRow.shop_name;
  applyLicense(_gateCode, _gateRow);
  sessionStorage.setItem('printos_owner_in', '1'); sessionStorage.removeItem('printos_owner_out');
  $('#gateCode').value = ''; $('#gateStep2').classList.add('hidden'); $('#gateStep1').classList.remove('hidden');
  updateGate(); updateLockScreen();
  toast('Welcome, ' + (state.shop.owner || 'Owner') + '! 🎉', 'success', '🎉');
}
function gateBypass(){ // TEST ONLY
  localStorage.setItem('printos_gate_bypass', '1'); updateGate(); render();
}
window.gateCheck = gateCheck; window.gateContinue = gateContinue; window.gateBypass = gateBypass;

/* Owner session: signed-in flag lives in sessionStorage (per tab) */
function ownerSignedIn(){ return sessionStorage.getItem('printos_owner_in') === '1'; }
function updateLockScreen(){
  const ls = $('#lockScreen'); if (!ls) return;
  const route = currentRoute();
  const need = !route.startsWith('admin') && !route.startsWith('track') && state.subscription.status !== 'blocked' && !ownerSignedIn() && !gateNeeded();
  ls.classList.toggle('hidden', !need);
  if (!need) return;
  const hasPin = !!state.shop.pin;
  $('#lockLogo').src = state.shop.logo || 'assets/logo.png';
  $('#lockTitle').textContent = hasPin ? 'App locked' : 'Signed out';
  $('#lockMsg').textContent = hasPin ? 'Shop PIN daal kar app kholein.' : 'Wapas aane ke liye Sign in karein.';
  $('#lockPinWrap').style.display = hasPin ? '' : 'none';
  $('#lockBtnText').textContent = hasPin ? 'Unlock' : 'Sign in';
}
function unlockApp(){
  if (state.shop.pin && ($('#lockPin').value||'') !== state.shop.pin){ $('#lockErr').textContent = 'PIN galat hai'; $('#lockPin').value=''; return; }
  sessionStorage.setItem('printos_owner_in', '1'); sessionStorage.removeItem('printos_owner_out');
  $('#lockPin').value = ''; $('#lockErr').textContent = '';
  updateLockScreen(); toast('Welcome back! 👋', 'success', '👋');
}
function logoutCurrent(){
  closeProfile();
  if (currentRoute().startsWith('admin')) return adminLogout();
  sessionStorage.removeItem('printos_owner_in'); sessionStorage.setItem('printos_owner_out', '1');
  toast('Logged out 👋', 'info', '👋');
  updateLockScreen();
}
function paintProfile(){
  const av = $('#topAvatar');
  if (av) av.textContent = ((currentRoute().startsWith('admin') ? 'A' : (state.shop.owner || 'S')).trim()[0] || 'S').toUpperCase();
}
function toggleProfile(e){
  if (e) e.stopPropagation();
  const d = $('#profileDrop'); if (!d) return;
  if (d.classList.contains('hidden')){
    const inAdm = currentRoute().startsWith('admin');
    const name = inAdm ? 'Administrator' : (state.shop.owner || 'Shop Owner');
    const role = inAdm ? 'Developer · Admin' : (state.shop.name || 'TRUE VENDO');
    d.innerHTML = `<div class="pd-head"><div class="avatar">${esc((name||'?')[0]).toUpperCase()}</div><div style="min-width:0"><b>${esc(name)}</b><span>${esc(role)}</span></div></div>
      ${inAdm ? '' : `<a class="pd-item" href="#/settings" onclick="closeProfile()">${icon('settings')} Settings</a>`}
      <button class="pd-item danger" onclick="logoutCurrent()">${icon('logout')} ${inAdm ? 'Lock admin panel' : 'Log out'}</button>`;
    d.classList.remove('hidden');
  } else closeProfile();
}
function closeProfile(){ const d = $('#profileDrop'); if (d) d.classList.add('hidden'); }
document.addEventListener('click', e => { if (!e.target.closest('#profileWrap')) closeProfile(); });
window.logoutCurrent = logoutCurrent; window.toggleProfile = toggleProfile; window.closeProfile = closeProfile;
window.unlockApp = unlockApp; window.saveAppPin = saveAppPin; window.clearAppPin = clearAppPin;

function saveSettings(){
  state.shop.name=$('#stName').value; state.shop.tagline=$('#stTagline')?$('#stTagline').value:state.shop.tagline;
  state.shop.owner=$('#stOwner').value; state.shop.phone=$('#stPhone').value;
  state.shop.address=$('#stAddr').value; state.shop.gst=$('#stGst').value; state.shop.goal=Number($('#stGoal').value)||10000;
  log('⚙️','Shop settings updated'); save(); applyBranding(); renderSidebar(); toast('Settings saved 🎉');
}
function resetDemoData(){
  if(!confirm('Demo data hata kar fresh start karein? Orders, customers, products, printers, inventory, staff aur logs reset ho jayenge. Plan aur code nahi hatega.')) return;
  const keep = { shop: state.shop, subscription: state.subscription, cloud: state.cloud };
  state = SEED();
  Object.assign(state, keep);
  state.logs = [{ ico:'🔄', text:'Demo data reset — fresh start', time:'Just now' }];
  save(); applyBranding(); render();
  toast('Data reset ho gaya — ab apna kaam shuru karo ✅', 'success', '🔄');
}
window.resetDemoData = resetDemoData;
function resetData(){ if(!confirm('Reset ALL data to demo defaults?'))return; localStorage.removeItem(LS_KEY); state=SEED(); save(); render(); toast('Data reset','info','🔄'); }
window.saveSettings=saveSettings; window.resetData=resetData;

/* ============================================================
   ADMIN
   ============================================================ */
function pageAdminLogin(){
  return `
  <div class="admin-login">
    <div class="card login-card reveal" style="--d:0" id="loginCard">
      <div class="login-lock">${icon('lock')}</div>
      <h2>Admin <span style="background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent">Panel</span></h2>
      <p>Restricted area — enter the admin password to continue.</p>
      <div class="field"><label>Admin Password</label>
        <input id="adminPass" type="password" placeholder="Enter password" onkeydown="if(event.key==='Enter')tryAdminLogin()"/>
      </div>
      <button class="btn btn-primary btn-lg" style="width:100%;justify-content:center" onclick="tryAdminLogin()">${icon('lock')} Unlock Admin Panel</button>
      <div class="login-hint">Hint: password is <code>codvex.dev</code></div>
    </div>
  </div>`;
}
function tryAdminLogin(){
  const v = $('#adminPass').value;
  sessionStorage.setItem('printos_admin_key', v);
  api('admin', { admin:true }).then(()=>{
    sessionStorage.setItem('printos_admin','1');
    log('🔐','Admin panel unlocked successfully');
    confetti(); toast('Welcome, Admin! 🛡️');
    location.hash = '#/admin';
  }).catch(e=>{
    sessionStorage.removeItem('printos_admin_key');
    const c = $('#loginCard'); c.classList.remove('shake'); void c.offsetWidth; c.classList.add('shake');
    toast(e.status===401 ? 'Wrong password! Try again.' : 'Server error: '+e.message, 'error', '🚫');
  });
}
window.tryAdminLogin=tryAdminLogin;

function adminGuard(){
  if(!isAdmin()){ location.hash='#/admin'; return false; } return true;
}
function pageAdminDash(){
  if (!adminGuard()) return '';
  if (ADM.clients === null && !ADM.loading) setTimeout(loadClients, 0);
  const list = ADM.clients || [];
  const now = Date.now();
  const k = c => licState(c).k;
  const active = list.filter(c => k(c) !== 'blocked').length;
  const expiring = list.filter(c => k(c) === 'expiring').length;
  const blocked = list.filter(c => k(c) === 'blocked').length;
  const soon = list.filter(c => c.expires_at && new Date(c.expires_at).getTime() - now < 30*864e5)
    .sort((a,b) => new Date(a.expires_at) - new Date(b.expires_at)).slice(0, 8);
  const row = c => { const s = licState(c); return `<a class="track-order" href="#/admin/clients/${c.id}">
      <span class="j-ico">${icon('users')}</span>
      <div style="flex:1;min-width:0"><b>${esc(c.shop_name)}</b><span>${esc(c.owner)} · ${LIC_PLAN_NAME[c.plan]||c.plan} · ${c.expires_at?'till '+fmtDay(c.expires_at):'unlimited'}</span></div>
      <span class="pill ${s.cls}">${s.label}</span></a>`; };
  return `
  <div class="admin-banner reveal" style="--d:0"><span class="ab-ico">${icon('shield')}</span>
    <div style="flex:1;min-width:200px"><h3>Admin Console</h3><p>Kaun subscribe hai, plan kab khatam hoga, aur codes — sirf yahan.</p></div>
    <button class="btn btn-sm" onclick="adminLogout()">${icon('lock')} Lock Panel</button>
  </div>
  <div class="page-head reveal" style="--d:1"><div><h1>Admin <span class="grad-text">Overview</span></h1><p>${list.length} shop owners</p></div>
    <div class="head-actions"><button class="btn" onclick="loadClients()">${icon('refresh')} Refresh</button><button class="btn btn-primary" onclick="clientModal()">${icon('plus')} Add Client</button></div></div>
  <div class="stats-grid">
    <div class="card stat-card reveal" style="--d:2"><div class="stat-top"><div class="stat-ico">${icon('users')}</div></div><div class="stat-val">${list.length}</div><div class="stat-label">Total clients</div></div>
    <div class="card stat-card reveal" style="--d:3"><div class="stat-top"><div class="stat-ico">${icon('check')}</div></div><div class="stat-val">${active}</div><div class="stat-label">Active subscriptions</div></div>
    <div class="card stat-card reveal" style="--d:4"><div class="stat-top"><div class="stat-ico">${icon('clock')}</div></div><div class="stat-val">${expiring}</div><div class="stat-label">Expiring in 7 days</div></div>
    <div class="card stat-card reveal" style="--d:5"><div class="stat-top"><div class="stat-ico">${icon('lock')}</div></div><div class="stat-val">${blocked}</div><div class="stat-label">Blocked / expired</div></div>
  </div>
  <div class="grid-2eq">
    <div class="card reveal" style="--d:6">
      <div class="card-title">${icon('calendar')} Subscriptions ending soon (30 din)</div>
      <div class="track-orders">${soon.length ? soon.map(row).join('') : '<p class="muted" style="font-size:13px;margin-top:12px">Koi subscription 30 din me khatam nahi ho rahi.</p>'}</div>
      <div class="chip-row" style="margin-top:14px"><a class="btn btn-sm" href="#/admin/clients">${icon('users')} Sab clients</a><a class="btn btn-sm" href="#/admin/plans">${icon('card')} Plans & Pricing</a></div>
    </div>
    <div class="card reveal" style="--d:7">
      <div class="card-title">${icon('settings')} Setup status</div>
      <div id="adminHealth" class="kv" style="margin-top:14px"><b>Cloud</b><span>Checking…</span></div>
      <p class="muted" style="font-size:12.5px;margin-top:12px">Client ka app code verify karta hai. Agar yahan "Not configured" dikhe to Vercel Environment Variables check karein.</p>
    </div>
  </div>`;
}
function paintAdminHealth(){
  const el = $('#adminHealth'); if (!el) return;
  api('health').then(h=>{
    el.innerHTML = `<b>Cloud database</b><span>${h.supabaseConfigured?'<span class="pill pill-delivered">Connected</span>':'<span class="pill pill-cancelled">Not configured</span>'}</span>
      <b>Admin password</b><span>${h.adminPasswordSet?'Set (Vercel env)':'Default (codvex.dev)'}</span>`;
  }).catch(e=>{ el.innerHTML = `<b>Cloud</b><span class="pill pill-cancelled">Offline</span>`; });
}
function adminLogout(){ sessionStorage.removeItem('printos_admin'); sessionStorage.removeItem('printos_admin_key'); toast('Admin panel locked 🔒','info','🔒'); location.hash='#/admin'; }
window.adminLogout=adminLogout;

function pageAdminOrders(){
  if(!adminGuard()) return '';
  return `
  <div class="admin-banner reveal" style="--d:0"><span class="ab-ico">${icon('receipt')}</span><div style="flex:1"><h3>All Orders — Admin View</h3><p>Complete order history with full control</p></div><button class="btn btn-sm" onclick="exportCSV()">⬇ Export</button></div>
  <div class="table-wrap reveal" style="--d:1"><table>
    <thead><tr><th>Order ID</th><th>Customer</th><th>Product</th><th>Qty</th><th>Amount</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead>
    <tbody>${state.orders.map((o,i)=>`<tr style="animation-delay:${i*0.03}s"><td class="mono">${o.id}</td><td><b>${esc(o.customer)}</b></td><td>${o.ico} ${esc(o.product)}</td><td>${o.qty}</td><td class="mono" style="color:var(--cyan)">${money(o.amount)}</td><td>${o.date}</td><td>${statusPill(o.status)}</td><td><div class="row-actions"><button class="mini-btn" onclick="viewInvoice('${o.id}')">${icon('receipt')}</button><button class="mini-btn danger" onclick="deleteOrder('${o.id}');render()">${icon('trash')}</button></div></td></tr>`).join('')}</tbody>
  </table></div>`;
}

function pageAdminPricing(){
  if(!adminGuard()) return '';
  return `
  <div class="admin-banner reveal" style="--d:0"><span class="ab-ico">${icon('tag')}</span><div style="flex:1"><h3>Pricing / Rate Card</h3><p>Edit prices — changes apply instantly to New Order page</p></div></div>
  <div class="table-wrap reveal" style="--d:1"><table>
    <thead><tr><th>Product</th><th>Unit</th><th>Turnaround</th><th>Price (₹)</th><th>Actions</th></tr></thead>
    <tbody>${state.products.map((p,i)=>`<tr style="animation-delay:${i*0.03}s"><td><b>${p.ico} ${esc(p.name)}</b></td><td>${esc(p.unit)}</td><td>${esc(p.time)}</td>
      <td><input type="number" value="${p.price}" id="price-${p.id}" style="width:110px;padding:8px 10px;border-radius:9px;border:1px solid var(--line2);background:var(--panel2);color:var(--text);font-family:var(--mono)"/></td>
      <td><button class="mini-btn" onclick="updatePrice('${p.id}')">${icon('save')} Save</button></td></tr>`).join('')}
    </tbody></table></div>
  <div class="card reveal" style="--d:2;margin-top:16px"><div class="card-title">${icon('plus')} Add New Product</div>
    <div class="form-grid" style="margin-top:14px">
      <div class="field"><label>Product Name</label><input id="npName" placeholder="e.g. Photo Frame"/></div>
      <div class="field"><label>Icon (emoji)</label><input id="npIco" placeholder="🖼️" maxlength="2"/></div>
      <div class="field"><label>Price (₹)</label><input id="npPrice" type="number" placeholder="499"/></div>
      <div class="field"><label>Unit</label><input id="npUnit" placeholder="per piece"/></div>
    </div>
    <button class="btn btn-primary" style="margin-top:14px" onclick="addProduct()">${icon('plus')} Add Product</button>
  </div>`;
}
function updatePrice(id){ const p=state.products.find(x=>x.id===id); p.price=Number($('#price-'+id).value)||p.price; log('🏷️',`Price updated: ${p.name} → ${money(p.price)}`); save(); toast(`${p.name} price updated`); }
function addProduct(){
  const name=$('#npName').value.trim(); if(!name){toast('Product name required','error','⚠️');return;}
  state.products.push({id:uid('p'), name, ico:$('#npIco').value||'🖨️', price:Number($('#npPrice').value)||0, unit:$('#npUnit').value||'per piece', time:'24 hrs'});
  log('➕',`New product added: ${name}`); save(); render(); toast('Product added 🎉');
}
window.updatePrice=updatePrice; window.addProduct=addProduct;

function pageAdminPrinters(){
  if(!adminGuard()) return '';
  return `
  <div class="admin-banner reveal" style="--d:0"><span class="ab-ico">${icon('printer')}</span><div style="flex:1"><h3>Printer Management</h3><p>Toggle status, refill ink & monitor jobs</p></div><button class="btn btn-sm btn-primary" onclick="addPrinter()">${icon('plus')} Add Printer</button></div>
  <div class="printer-grid">
  ${state.printers.map((p,i)=>{ const avg=Math.round((p.ink.c+p.ink.m+p.ink.y+p.ink.k)/4);
    return `<div class="card printer-card reveal ${p.status!=='Offline'?'online':''}" style="--d:${i+1}">
    <div class="p-ico">${icon('printer')}</div>
    <div style="font-weight:800;font-size:15px;margin-top:8px">${esc(p.name)}</div>
    <div style="font-size:12px;color:var(--muted)">${esc(p.type)} · ${p.jobs} jobs today</div>
    <div style="margin:10px 0">${statusPill(p.status)}</div>
    <div style="text-align:left">
      ${[['C','#22D3EE',p.ink.c],['M','#F472B6',p.ink.m],['Y','#FACC15',p.ink.y],['K','#94A3B8',p.ink.k]].map(([k,c,v])=>`
      <div class="ink-row"><span>${k} Ink</span><span>${v}%</span></div><div class="ink-bar"><div class="ink-fill" style="width:${v}%;background:${c}"></div></div>`).join('')}
    </div>
    <div style="display:flex;gap:8px;justify-content:center;margin-top:12px;flex-wrap:wrap">
      <button class="mini-btn" onclick="togglePrinter('${p.id}')">${p.status==='Offline'?'🟢 Online':'🔴 Offline'}</button>
      <button class="mini-btn" onclick="refillInk('${p.id}')">${icon('refresh')} Refill Ink</button>
    </div></div>`;}).join('')}
  </div>`;
}
function togglePrinter(id){ const p=state.printers.find(x=>x.id===id); p.status = p.status==='Offline'?'Online':'Offline'; log('🖨️',`${p.name} → ${p.status}`); save(); render(); toast(`${p.name} is now ${p.status}`,'info','🖨️'); }
function refillInk(id){ const p=state.printers.find(x=>x.id===id); p.ink={c:100,m:100,y:100,k:100}; log('💧',`Ink refilled: ${p.name}`); save(); render(); toast(`Ink refilled for ${p.name} 💧`); }
function addPrinter(){
  const names=['HP LaserJet M404','Epson L805','Canon G3020','Brother HL-L2350'];
  const n = names[Math.floor(Math.random()*names.length)] + ' ' + Math.floor(Math.random()*90+10);
  state.printers.push({id:uid('pr'), name:n, type:'Laser · A4', status:'Online', ink:{c:100,m:100,y:100,k:100}, jobs:0});
  log('🖨️',`Printer added: ${n}`); save(); render(); toast('Printer added 🎉');
}
window.togglePrinter=togglePrinter; window.refillInk=refillInk; window.addPrinter=addPrinter;

function pageAdminStaff(){
  if(!adminGuard()) return '';
  return `
  <div class="admin-banner reveal" style="--d:0"><span class="ab-ico">${icon('users')}</span><div style="flex:1"><h3>Staff & Users</h3><p>Manage team members and their roles</p></div><button class="btn btn-sm btn-primary" onclick="staffModal()">${icon('plus')} Add Staff</button></div>
  <div class="table-wrap reveal" style="--d:1"><table>
    <thead><tr><th>Member</th><th>Role</th><th>Phone</th><th>Joined</th><th>Status</th><th>Actions</th></tr></thead>
    <tbody>${state.staff.map((s,i)=>`<tr style="animation-delay:${i*0.05}s">
      <td><div style="display:flex;align-items:center;gap:10px"><div class="avatar" style="width:36px;height:36px;font-size:14px">${esc(s.name[0]||'?').toUpperCase()}</div><b>${esc(s.name)}</b></div></td>
      <td><span class="pill pill-${s.role.toLowerCase()}">${s.role}</span></td><td class="mono">${esc(s.phone)}</td><td>${esc(s.joined)}</td>
      <td>${s.status==='Active'?'<span class="pill pill-online">Active</span>':'<span class="pill pill-offline">Inactive</span>'}</td>
      <td><div class="row-actions"><button class="mini-btn" onclick="toggleStaff('${s.id}')">${s.status==='Active'?icon('pause')+' Pause':icon('play')+' Activate'}</button><button class="mini-btn danger" onclick="deleteStaff('${s.id}')">${icon('trash')}</button></div></td></tr>`).join('')}
    </tbody></table></div>`;
}
function staffModal(){
  openModal(`${modalHead(icon('plus')+' Add Staff Member')}
    <div class="form-grid">
      <div class="field"><label>Full Name</label><input id="sfName" placeholder="Staff name"/></div>
      <div class="field"><label>Phone</label><input id="sfPhone" placeholder="98765 43210"/></div>
      <div class="field" style="grid-column:1/-1"><label>Role</label><select id="sfRole"><option>Staff</option><option>Designer</option><option>Admin</option></select></div>
    </div>
    <div class="modal-foot"><button class="btn" onclick="closeModal()">Cancel</button><button class="btn btn-primary" onclick="saveStaff()">${icon('plus')} Add Staff</button></div>`);
}
function saveStaff(){
  const name=$('#sfName').value.trim(); if(!name){toast('Name required','error','⚠️');return;}
  state.staff.push({id:uid('s'), name, role:$('#sfRole').value, phone:$('#sfPhone').value||'—', status:'Active', joined:'Dec 2025'});
  log('👥',`Staff added: ${name} (${$('#sfRole').value})`); save(); closeModal(); render(); toast('Staff member added 🎉');
}
function toggleStaff(id){ const s=state.staff.find(x=>x.id===id); s.status=s.status==='Active'?'Inactive':'Active'; save(); render(); }
function deleteStaff(id){ if(!confirm('Remove this staff member?'))return; state.staff=state.staff.filter(x=>x.id!==id); save(); render(); toast('Staff removed','info','🗑️'); }
window.staffModal=staffModal; window.saveStaff=saveStaff; window.toggleStaff=toggleStaff; window.deleteStaff=deleteStaff;

function pageAdminInventory(){
  if(!adminGuard()) return '';
  return `
  <div class="admin-banner reveal" style="--d:0"><span class="ab-ico">${icon('box')}</span><div style="flex:1"><h3>Inventory Control</h3><p>Admin-level stock management</p></div><button class="btn btn-sm btn-primary" onclick="restockModal()">${icon('plus')} Add Item</button></div>
  <div class="table-wrap reveal" style="--d:1"><table>
    <thead><tr><th>Item</th><th>Stock</th><th>Min Level</th><th>Unit Price</th><th>Stock Value</th><th>Actions</th></tr></thead>
    <tbody>${state.inventory.map((i,idx)=>`<tr style="animation-delay:${idx*0.03}s"><td><b>${i.ico} ${esc(i.name)}</b></td>
      <td class="stock-badge">${i.stock} ${i.unit}</td><td>${i.min}</td><td class="mono">${money(i.price)}</td><td class="mono" style="color:var(--cyan)">${money(i.stock*i.price)}</td>
      <td><div class="row-actions"><button class="mini-btn" onclick="adjustStock('${i.id}',10)">＋10</button><button class="mini-btn" onclick="adjustStock('${i.id}',-10)">−10</button><button class="mini-btn danger" onclick="deleteItem('${i.id}')">${icon('trash')}</button></div></td></tr>`).join('')}
    </tbody></table></div>`;
}
function deleteItem(id){ if(!confirm('Delete this item?'))return; state.inventory=state.inventory.filter(x=>x.id!==id); save(); render(); toast('Item deleted','info','🗑️'); }
window.deleteItem=deleteItem;

function pageAdminLogs(){
  if(!adminGuard()) return '';
  return `
  <div class="admin-banner reveal" style="--d:0"><span class="ab-ico">${icon('list')}</span><div style="flex:1"><h3>Activity Logs</h3><p>Complete audit trail of studio actions</p></div><button class="btn btn-sm" onclick="clearLogs()">${icon('trash')} Clear Logs</button></div>
  <div class="card reveal" style="--d:1"><div class="log-list">
    ${state.logs.map((l,i)=>`<div class="log-item" style="animation-delay:${i*0.04}s"><span class="l-ico">${l.ico}</span><span>${esc(l.text)}</span><span class="l-time">${l.time}</span></div>`).join('')||'<div class="empty"><span class="e-ico">📜</span><h3>No logs yet</h3></div>'}
  </div></div>`;
}
function clearLogs(){ state.logs=[]; save(); render(); toast('Logs cleared','info','🧹'); }
window.clearLogs=clearLogs;

function pageAdminSettings(){
  if(!adminGuard()) return '';
  const s = state.shop, sb = state.cloud;
  const presets = ['#DC2626','#2563EB','#16A34A','#7C3AED','#EA580C','#DB2777','#0891B2','#111827'];
  return `
  <div class="admin-banner reveal" style="--d:0"><span class="ab-ico">${icon('settings')}</span><div style="flex:1"><h3>System Settings</h3><p>Branding, shop identity, Supabase cloud & security — sab kuch yahan se change karo</p></div></div>
  <div class="settings-grid">
    <div>
      <div class="card reveal" style="--d:2"><div class="card-title">${icon('home')} Shop Identity</div>
        <div style="display:flex;flex-direction:column;gap:14px;margin-top:16px">
          <div class="field"><label>Owner</label><input id="asOwner" value="${esc(s.owner)}"/></div>
          <div class="field"><label>Phone</label><input id="asPhone" value="${esc(s.phone)}"/></div>
          <div class="field"><label>Address</label><input id="asAddr" value="${esc(s.address)}"/></div>
          <div class="field"><label>GSTIN</label><input id="asGst" value="${esc(s.gst)}"/></div>
          <div class="field"><label>Daily Goal (₹)</label><input id="asGoal" type="number" value="${s.goal}"/></div>
          <button class="btn btn-primary" onclick="saveAdminSettings()">${icon('save')} Save Shop Details</button>
        </div>
      </div>
    </div>
    <div>
      <div class="card reveal" style="--d:3;margin-bottom:16px"><div class="card-title">${icon('cloud')} Cloud Sync</div>
        <p style="color:var(--muted);font-size:13px;margin:10px 0 14px">Data har shop ki apni row mein Supabase par save hota hai (Vercel API ke through). Browser mein koi database key nahi hai — keys Vercel Environment Variables mein rehti hain.</p>
        <div class="toggle-row"><div><b>Cloud Sync</b><div style="font-size:12px;color:var(--muted)">Auto-sync on every change</div></div><div class="switch ${sb.enabled?'on':''}" id="sbToggle" onclick="toggleCloud(this)"></div></div>
        <div class="field" style="margin-top:12px"><label>This shop's ID</label><input value="${esc(shopId())}" readonly style="font-family:var(--mono);font-size:12px"/></div>
        <div id="sbStatus" style="font-size:12.5px;color:var(--muted);margin-top:12px;font-family:var(--mono)">${sb.enabled?'🟢 Sync ON':'⚪ Sync OFF'}</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
          <button class="btn btn-sm" onclick="testCloud()">${icon('cloud')} Test Connection</button>
          <button class="btn btn-sm" onclick="pushToCloud()">${icon('upload')} Push to Cloud</button>
          <button class="btn btn-sm" onclick="pullFromCloud()">${icon('download')} Pull from Cloud</button>
        </div>
      </div>
      <div class="card reveal" style="--d:4;margin-bottom:16px"><div class="card-title">${icon('lock')} Security</div>
        <div class="toggle-row"><div><b>Admin Password Protection</b><div style="font-size:12px;color:var(--muted)">Password: codvex.dev</div></div><div class="switch on" onclick="this.classList.toggle('on')"></div></div>
        <div class="toggle-row"><div><b>Two-Factor Auth</b><div style="font-size:12px;color:var(--muted)">Extra login verification</div></div><div class="switch" onclick="this.classList.toggle('on');toast('2FA preference saved','info','🔐')"></div></div>
        <div class="toggle-row"><div><b>Auto-lock Panel</b><div style="font-size:12px;color:var(--muted)">Lock after 10 min idle</div></div><div class="switch on" onclick="this.classList.toggle('on')"></div></div>
      </div>
      <div class="card reveal" style="--d:5"><div class="card-title">${icon('database')} Data Management</div>
        <p style="color:var(--muted);font-size:13px;margin:10px 0 14px">Print OS v2.0 · Local + cloud backup.</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" onclick="exportCSV()">⬇ Export Orders</button><button class="btn btn-danger" onclick="resetData()">${icon('trash')} Reset Data</button></div>
      </div>
    </div>
  </div>`;
}
function saveBranding(){
  state.shop.name = $('#asName').value.trim() || 'TRUE VENDO';
  state.shop.tagline = $('#asTagline').value.trim() || 'Your Trusted Local Vendor';
  state.shop.primaryColor = $('#asColor').value || '#DC2626';
  log('🎨', 'Branding updated: ' + state.shop.name); save(); applyBranding(); renderSidebar();
  toast('Branding saved — poora app update ho gaya! 🎉');
}
function resetLogo(){ state.shop.logo = 'assets/logo.png'; save(); applyBranding(); const p=$('#logoPreview'); if(p) p.src='assets/logo.png'; toast('TRUE VENDO logo reset','info','↩️'); }
function saveAdminSettings(){
  state.shop.owner=$('#asOwner').value; state.shop.phone=$('#asPhone').value;
  state.shop.address=$('#asAddr').value; state.shop.gst=$('#asGst').value; state.shop.goal=Number($('#asGoal').value)||10000;
  log('⚙️','System settings updated by Admin'); save(); renderSidebar(); toast('System settings saved 🎉');
}
function toggleCloud(el){
  el.classList.toggle('on');
  state.cloud.enabled = el.classList.contains('on');
  save();
  const st = $('#sbStatus'); if (st) st.textContent = state.cloud.enabled ? '🟢 Sync ON' : '⚪ Sync OFF';
  toast(state.cloud.enabled ? '☁️ Cloud sync ON' : '☁️ Cloud sync OFF', 'info', '☁️');
  if (state.cloud.enabled) pushToCloud(true);
}
window.saveBranding=saveBranding; window.resetLogo=resetLogo; window.saveAdminSettings=saveAdminSettings;
window.toggleCloud=toggleCloud;

const ADM_PLANS = { data:null };
function pageAdminPlans(){
  if (!adminGuard()) return '';
  if (!ADM_PLANS.data) { setTimeout(()=>api('plans').then(r=>{ ADM_PLANS.data = r.plans; if (currentRoute()==='admin/plans') render(); }).catch(()=>{}), 0); }
  const P = ADM_PLANS.data || state.subscription.plans;
  const card = k => { const p = P[k]; return `
    <div class="card plan-card reveal" style="--d:${k==='starter'?2:3}">
      <div class="card-title">${icon('card')} ${esc(p.name)} Plan</div>
      <div class="two-col" style="margin-top:14px">
        <div class="field"><label>Name</label><input id="pl_${k}_name" value="${esc(p.name)}"/></div>
        <div class="field"><label>Price (₹ / month)</label><input id="pl_${k}_price" type="number" min="0" value="${p.price}"/></div>
      </div>
      <div class="field" style="margin-top:12px"><label>Features (ek line me ek feature)</label>
        <textarea id="pl_${k}_feat" rows="5" style="width:100%;padding:12px;border-radius:12px;border:1px solid var(--line2);background:var(--panel2);color:var(--text);font:inherit;font-size:13px">${esc(p.features.join('\n'))}</textarea></div>
    </div>`; };
  return `
  <div class="admin-banner reveal" style="--d:0"><span class="ab-ico">${icon('card')}</span>
    <div style="flex:1;min-width:200px"><h3>Plans & Pricing</h3><p>Yahan ki prices har shop owner ke payment popup me turant dikhengi.</p></div></div>
  <div class="plan-grid">${card('starter')}${card('pro')}</div>
  <div class="chip-row reveal" style="--d:4;margin-top:16px"><button class="btn btn-primary" onclick="savePlans()">${icon('save')} Save Plans (sab owners ke liye)</button></div>`;
}
async function savePlans(){
  const build = k => ({
    name: $('#pl_'+k+'_name').value.trim() || k,
    price: Number($('#pl_'+k+'_price').value),
    period: 'month',
    features: $('#pl_'+k+'_feat').value.split('\n').map(x=>x.trim()).filter(Boolean)
  });
  const plans = { starter: build('starter'), pro: build('pro') };
  try {
    const r = await api('plans', { method:'PUT', body:{ plans }, admin:true });
    ADM_PLANS.data = r.plans; applyPlansLocal(r.plans);
    toast('Plans save ho gaye — sab owners ko update ho jayega ✅', 'success', '💳');
    render();
  } catch(e){ toast('Save failed: ' + e.message, 'error', '⚠️'); }
}
/* Owner side: pull global plan prices from the server */
function applyPlansLocal(plans){
  if (!plans || !plans.starter || !plans.pro) return;
  if (JSON.stringify(state.subscription.plans) === JSON.stringify(plans)) return;
  state.subscription.plans = plans; save();
  updateBlockScreen();
}
async function syncPlans(){
  try { const r = await api('plans'); if (r && r.plans) applyPlansLocal(r.plans); } catch(e){}
}
window.savePlans = savePlans; window.syncPlans = syncPlans;

function activatePlan(key, days){
  const s = state.subscription;
  s.plan = key; s.status='active'; s.activatedAt = Date.now();
  s.expiresAt = days ? Date.now() + days*86400000 : null;
  s.trialEndsAt = null; s.blockReason = null;
  log('💳', `Plan activated: ${s.plans[key].name}${days ? ' ('+days+' days)' : ' (unlimited)'}`);
  save(); render();
  toast(`Plan activated: ${s.plans[key].name} 🎉`);
}
function startTrial(days){
  const s = state.subscription;
  s.status='trial'; s.trialDays = days||3; s.trialEndsAt = Date.now() + (days||3)*86400000; s.blockReason = null;
  log('⏳', `Trial activated for ${days||3} days`);
  save(); render();
  toast(`Trial activated — ${days||3} days ⏳`, 'info', '⏳');
}
function extendTrial(){
  const s = state.subscription;
  s.trialEndsAt = (s.trialEndsAt || Date.now()) + 3*86400000; s.status='trial'; s.blockReason = null;
  save(); render();
  toast('Trial extended +3 days ⏳', 'info', '⏳');
}
function blockNow(){
  const s = state.subscription;
  s.status='blocked'; s.blockReason='manual';
  log('🔒', 'Subscription manually blocked by admin');
  save(); render();
  toast('App blocked 🔒', 'info', '🔒');
}
function savePlanPrices(){
  const s = state.subscription;
  s.plans.starter.price = Number($('#ppStarter').value) || 999;
  s.plans.pro.price = Number($('#ppPro').value) || 1999;
  log('💳', 'Plan pricing updated');
  save(); render();
  toast('Plan pricing saved 💾');
}
function activateCustomDays(){ activatePlan(state.subscription.plan, Number($('#customDays').value)||30); }
window.activatePlan = activatePlan; window.startTrial = startTrial; window.extendTrial = extendTrial;
window.blockNow = blockNow; window.savePlanPrices = savePlanPrices; window.activateCustomDays = activateCustomDays;

/* ================= ADMIN: Client Manager (owner-side licensing) ================= */
const ADM = { clients:null, loading:false, error:'', filter:'all', q:'' };
const LIC_PLAN_NAME = { starter:'Starter', pro:'Pro' };
const fmtDay = ts => ts ? new Date(ts).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'}) : '—';
const groupCode = c => c ? `${c.slice(0,3)} ${c.slice(3,7)} ${c.slice(7)}` : '—';
const maskCode = c => c ? '•••• ' + c.slice(-4) : '—';
function licState(c){
  if (c.status==='blocked') return {k:'blocked', label:'Blocked', cls:'pill-cancelled'};
  if (c.expires_at){
    const ms = new Date(c.expires_at).getTime() - Date.now();
    if (ms < 0) return {k:'blocked', label:'Expired', cls:'pill-cancelled'};
    const d = Math.ceil(ms/86400000);
    if (d <= 7) return {k:'expiring', label:'Expiring · '+d+'d', cls:'pill-pending'};
    return {k:'active', label:'Active · '+d+'d', cls:'pill-delivered'};
  }
  return {k:'active', label:'Unlimited', cls:'pill-delivered'};
}
function newCode(){
  const used = new Set((ADM.clients||[]).map(c=>c.code));
  let code;
  do {
    const a = new Uint32Array(11); crypto.getRandomValues(a);
    code = ''; for (let i=0;i<11;i++) code += i===0 ? String(1 + a[i]%9) : String(a[i]%10);
  } while (used.has(code));
  return code;
}
function welcomeMsg(c){
  return `Namaste ${c.owner} ji, TRUE VENDO app ka activation code: ${c.code}. App kholne par payment popup me ye 11-digit code daalkar Activate karein. Dhanyavaad!`;
}
async function loadClients(){
  ADM.loading = true; ADM.error = '';
  try { ADM.clients = (await api('admin', { admin:true })) || []; }
  catch(e){ ADM.error = e.message; if (!ADM.clients) ADM.clients = []; }
  ADM.loading = false;
  if (currentRoute().startsWith('admin/clients')) render();
}
async function licWrite(id, body){
  try {
    await api('admin?id=' + encodeURIComponent(id), { method:'PATCH', body, admin:true });
    await loadClients(); return true;
  } catch(e){ toast('Save failed: ' + e.message, 'error', '⚠️'); return false; }
}
function pageAdminClients(){
  if (!adminGuard()) return '';
  if (ADM.clients === null && !ADM.loading) setTimeout(loadClients, 0);
  const list = ADM.clients || [];
  const bucket = c => { const k = licState(c).k; return k==='blocked' ? 'blocked' : k==='expiring' ? 'expiring' : 'active'; };
  const stats = { total:list.length, active:list.filter(c=>bucket(c)!=='blocked').length, expiring:list.filter(c=>bucket(c)==='expiring').length, blocked:list.filter(c=>bucket(c)==='blocked').length };
  const chip = (k, label) => `<button class="filter-chip ${ADM.filter===k?'on':''}" onclick="setClientFilter('${k}')">${label}</button>`;
  return `
  <div class="admin-banner reveal" style="--d:0"><span class="ab-ico">${icon('key')}</span>
    <div style="flex:1;min-width:200px"><h3>Client Manager</h3><p>Har shop owner ka 11-digit activation code, plan aur expiry yahan se manage hota hai. Code rotate karne par purana code turant band ho jata hai.</p></div>
  </div>
  <div class="page-head reveal" style="--d:1"><div><h1>Clients & <span class="grad-text">Codes</span></h1><p>${stats.total} shop owners · ${stats.expiring} expiring soon</p></div>
    <div class="head-actions"><button class="btn" onclick="loadClients()">${icon('refresh')} Refresh</button><button class="btn btn-primary" onclick="clientModal()">${icon('plus')} Add Client</button></div></div>
  <div class="stats-grid reveal" style="--d:2">
    <div class="card stat-card"><div class="stat-top"><div class="stat-ico">${icon('users')}</div></div><div class="stat-val">${stats.total}</div><div class="stat-label">Total clients</div></div>
    <div class="card stat-card"><div class="stat-top"><div class="stat-ico">${icon('check')}</div></div><div class="stat-val">${stats.active}</div><div class="stat-label">Active</div></div>
    <div class="card stat-card"><div class="stat-top"><div class="stat-ico">${icon('clock')}</div></div><div class="stat-val">${stats.expiring}</div><div class="stat-label">Expiring ≤ 7 days</div></div>
    <div class="card stat-card"><div class="stat-top"><div class="stat-ico">${icon('lock')}</div></div><div class="stat-val">${stats.blocked}</div><div class="stat-label">Blocked / expired</div></div>
  </div>
  ${ADM.error ? `<div class="track-msg" style="margin-bottom:14px">⚠️ Cloud error: ${esc(ADM.error)}</div>` : ''}
  <div class="toolbar reveal" style="--d:3;gap:10px;flex-wrap:wrap">
    <div class="search-box"><span class="search-ico">${icon('search')}</span><input placeholder="Shop, owner, phone, code…" value="${esc(ADM.q)}" oninput="ADM.q=this.value;$('#clientList').innerHTML=clientListHtml()"/></div>
    <div style="display:flex;gap:8px;flex-wrap:wrap">${chip('all','All')}${chip('active','Active')}${chip('expiring','Expiring')}${chip('blocked','Blocked')}</div>
  </div>
  <div class="client-grid" id="clientList">${clientListHtml()}</div>`;
}
function setClientFilter(k){ ADM.filter = k; render(); }
window.setClientFilter = setClientFilter;
function clientListHtml(){
  if (ADM.loading && !ADM.clients) return `<div class="empty" style="grid-column:1/-1"><span class="e-ico">⏳</span><h3>Loading clients…</h3></div>`;
  const q = (ADM.q||'').toLowerCase();
  const bucket = c => { const k = licState(c).k; return k==='blocked' ? 'blocked' : k==='expiring' ? 'expiring' : 'active'; };
  const rows = (ADM.clients||[]).filter(c =>
    (ADM.filter==='all' || bucket(c)===ADM.filter || (ADM.filter==='active' && bucket(c)==='expiring')) &&
    (!q || `${c.shop_name} ${c.owner} ${c.phone} ${c.city} ${c.code}`.toLowerCase().includes(q)));
  if (!rows.length) return `<div class="empty" style="grid-column:1/-1"><span class="e-ico">🔑</span><h3>No clients here</h3><p>"Add Client" se pehla shop owner jodein.</p></div>`;
  return rows.map((c,i)=>{ const s = licState(c); return `
    <div class="card client-card reveal" style="--d:${(i%6)+1}" onclick="location.hash='#/admin/clients/${c.id}'">
      <div class="cc-top"><div class="avatar cc-av">${esc((c.shop_name||'?')[0]).toUpperCase()}</div>
        <div style="min-width:0;flex:1"><div class="cc-name">${esc(c.shop_name||'—')}</div><div class="cc-sub">${esc(c.owner)} · ${esc(c.phone)}</div></div>
        <span class="pill ${s.cls}">${s.label}</span></div>
      <div class="cc-meta"><span>${icon('wallet')} ${LIC_PLAN_NAME[c.plan]||c.plan}</span><span>${icon('calendar')} ${c.expires_at?'Till '+fmtDay(c.expires_at):'No expiry'}</span>${c.city?`<span>${icon('home')} ${esc(c.city)}</span>`:''}</div>
      <div class="cc-code"><span>Code</span><b>${maskCode(c.code)}</b>
        <button class="mini-btn" onclick="event.stopPropagation();copyText('${c.code}')">${icon('copy')} Copy</button></div>
    </div>`; }).join('');
}
function clientModal(){
  openModal(`${modalHead(icon('plus')+' Naya Client Add Karein')}
    <p class="muted" style="font-size:13px;margin-bottom:12px">Save karte hi 11-digit activation code ban jayega. Ye code shop owner ko do — wo app ke payment popup me daalega.</p>
    <div class="two-col">
      <div class="field"><label>Shop name *</label><input id="cl_shop" placeholder="e.g. Sharma Printers"/></div>
      <div class="field"><label>Owner name *</label><input id="cl_owner"/></div>
      <div class="field"><label>Phone *</label><input id="cl_phone" inputmode="tel"/></div>
      <div class="field"><label>Email</label><input id="cl_email"/></div>
      <div class="field"><label>City</label><input id="cl_city" value="Morādābād"/></div>
      <div class="field"><label>Plan</label><select id="cl_plan"><option value="pro">Pro · ₹${state.subscription.plans.pro.price}/mo</option><option value="starter">Starter · ₹${state.subscription.plans.starter.price}/mo</option></select></div>
      <div class="field" style="grid-column:1/-1"><label>Validity (activation se)</label><select id="cl_days"><option value="3">3 din (trial)</option><option value="30" selected>30 din</option><option value="90">90 din</option><option value="365">1 saal</option><option value="0">Unlimited</option></select></div>
      <div class="field" style="grid-column:1/-1"><label>Note</label><input id="cl_note" placeholder="Payment ref, kab pay kiya…"/></div>
    </div>
    <div class="modal-foot"><button class="btn" onclick="closeModal()">Cancel</button><button class="btn btn-primary" onclick="saveNewClient()">${icon('key')} Create & Get Code</button></div>`);
}
async function saveNewClient(){
  const v = id => ($('#'+id).value||'').trim();
  const shop = v('cl_shop'), owner = v('cl_owner'), phone = v('cl_phone');
  if (!shop || !owner || !phone){ toast('Shop, owner aur phone zaroori hai', 'error', '⚠️'); return; }
  const days = Number(v('cl_days'));
  const row = { id:'cl_' + Date.now().toString(36) + Math.random().toString(36).slice(2,6), code:newCode(), shop_name:shop, owner, phone,
    email:v('cl_email'), city:v('cl_city'), plan:v('cl_plan'), status:'active', note:v('cl_note'),
    expires_at: days ? new Date(Date.now() + days*86400000).toISOString() : null };
  try {
    await api('admin', { method:'POST', body: row, admin:true });
    closeModal(); await loadClients();
    toast(`Client ban gaya · Code ${groupCode(row.code)}`, 'success', '🔑');
    location.hash = '#/admin/clients/' + row.id;
  } catch(e){ toast('Save failed: ' + e.message, 'error', '⚠️'); }
}
function pageAdminClient(id){
  if (!adminGuard()) return '';
  if (ADM.clients === null){ if (!ADM.loading) setTimeout(loadClients, 0); return `<div class="empty"><span class="e-ico">⏳</span><h3>Loading client…</h3></div>`; }
  const c = ADM.clients.find(x=>x.id===id);
  if (!c) return `<div class="empty"><span class="e-ico">🔎</span><h3>Client nahi mila</h3><p>Shayad delete ho gaya ho.</p><a class="btn btn-sm" href="#/admin/clients">← All clients</a></div>`;
  const s = licState(c);
  const dateVal = c.expires_at ? new Date(c.expires_at).toISOString().slice(0,10) : '';
  return `
  <div class="page-head reveal" style="--d:0"><div><h1>${esc(c.shop_name)}</h1><p>${esc(c.owner)} · <span class="pill ${s.cls}">${s.label}</span></p></div>
    <div class="head-actions"><a class="btn" href="#/admin/clients">${icon('list')} All clients</a></div></div>

  <div class="grid-2eq">
    <div class="card reveal" style="--d:1">
      <div class="card-title">${icon('users')} Owner Details</div>
      <div class="two-col" style="margin-top:14px">
        <div class="field"><label>Shop name</label><input id="ed_shop" value="${esc(c.shop_name)}"/></div>
        <div class="field"><label>Owner name</label><input id="ed_owner" value="${esc(c.owner)}"/></div>
        <div class="field"><label>Phone</label><input id="ed_phone" value="${esc(c.phone)}"/></div>
        <div class="field"><label>Email</label><input id="ed_email" value="${esc(c.email)}"/></div>
        <div class="field" style="grid-column:1/-1"><label>City</label><input id="ed_city" value="${esc(c.city)}"/></div>
        <div class="field" style="grid-column:1/-1"><label>Note</label><input id="ed_note" value="${esc(c.note)}"/></div>
      </div>
      <button class="btn btn-primary" style="margin-top:14px" onclick="saveClientDetails('${c.id}')">${icon('check')} Save Details</button>
    </div>

    <div class="card reveal" style="--d:2">
      <div class="card-title">${icon('key')} Activation Code</div>
      <div class="code-big">${groupCode(c.code)}</div>
      <p class="muted" style="font-size:12.5px">Ye code owner ko do. Rotate karne par ye code turant band ho jayega aur owner ka app block ho jayega jab tak naya code na daale.</p>
      <div class="chip-row">
        <button class="btn btn-sm" onclick="copyText('${c.code}')">${icon('copy')} Copy Code</button>
        <button class="btn btn-sm btn-danger" onclick="rotateClientCode('${c.id}')">${icon('refresh')} Rotate Code</button>
      </div>
      <div class="field" style="margin-top:14px"><label>Message for owner</label><textarea id="welcomeMsg" rows="3" readonly style="width:100%;padding:12px;border-radius:12px;border:1px solid var(--line2);background:var(--panel2);color:var(--text);font:inherit;font-size:13px">${esc(welcomeMsg(c))}</textarea></div>
      <button class="btn btn-sm" style="margin-top:8px" onclick="copyText(document.getElementById('welcomeMsg').value)">${icon('copy')} Copy Message</button>
    </div>
  </div>

  <div class="grid-2eq" style="margin-top:16px">
    <div class="card reveal" style="--d:3">
      <div class="card-title">${icon('wallet')} Plan & Validity</div>
      <div class="kv" style="margin:14px 0">
        <b>Plan</b><span>${LIC_PLAN_NAME[c.plan]||c.plan}</span>
        <b>Valid till</b><span>${c.expires_at?fmtDay(c.expires_at):'Unlimited'}</span>
        <b>Status</b><span>${s.label}</span>
        <b>Created</b><span>${fmtDay(c.created_at)}</span>
        <b>Code rotated</b><span>${fmtDay(c.rotated_at)}</span>
      </div>
      <div class="two-col">
        <div class="field"><label>Change plan</label><select id="ed_plan"><option value="pro" ${c.plan==='pro'?'selected':''}>Pro</option><option value="starter" ${c.plan==='starter'?'selected':''}>Starter</option></select></div>
        <div class="field"><label>Set expiry date</label><input type="date" id="ed_date" value="${dateVal}"/></div>
      </div>
      <div class="chip-row" style="margin-top:12px">
        <button class="btn btn-sm" onclick="savePlanOnly('${c.id}')">${icon('check')} Save Plan</button>
        <button class="btn btn-sm" onclick="setExpiryFromInput('${c.id}')">${icon('calendar')} Set Date</button>
      </div>
      <div class="card-sub" style="margin:14px 0 8px;font-weight:700">Payment mila? Validity badhaein:</div>
      <div class="chip-row">
        <button class="btn btn-sm btn-green" onclick="extendClient('${c.id}',30)">+30 din</button>
        <button class="btn btn-sm btn-green" onclick="extendClient('${c.id}',90)">+90 din</button>
        <button class="btn btn-sm btn-green" onclick="extendClient('${c.id}',365)">+1 saal</button>
        <button class="btn btn-sm" onclick="extendClient('${c.id}',0)">${icon('zap')} Unlimited</button>
      </div>
    </div>

    <div class="card reveal" style="--d:4">
      <div class="card-title">${icon('lock')} Access Control</div>
      <p class="muted" style="font-size:13px;margin:10px 0 14px">${s.k==='blocked' ? 'Ye client abhi blocked hai — owner ka app popup dikhata hai.' : 'Ye client ka app chal raha hai.'}</p>
      <div class="chip-row">
        ${s.k==='blocked'
          ? `<button class="btn btn-green" onclick="setClientStatus('${c.id}','active')">${icon('check')} Unblock / Activate</button>`
          : `<button class="btn btn-danger" onclick="setClientStatus('${c.id}','blocked')">${icon('lock')} Block Now</button>`}
      </div>
      <div class="card-sub" style="margin:22px 0 8px;font-weight:700">Danger zone</div>
      <button class="btn btn-sm btn-danger" onclick="deleteClient('${c.id}')">${icon('trash')} Delete Client</button>
    </div>
  </div>`;
}
async function saveClientDetails(id){
  const v = x => ($('#'+x).value||'').trim();
  if (!v('ed_shop') || !v('ed_owner') || !v('ed_phone')){ toast('Shop, owner aur phone zaroori hai','error','⚠️'); return; }
  if (await licWrite(id, { shop_name:v('ed_shop'), owner:v('ed_owner'), phone:v('ed_phone'), email:v('ed_email'), city:v('ed_city'), note:v('ed_note') })) toast('Details save ho gayi 💾');
}
async function savePlanOnly(id){
  if (await licWrite(id, { plan: $('#ed_plan').value })) toast('Plan update ho gaya ✅');
}
async function setExpiryFromInput(id){
  const d = $('#ed_date').value;
  const body = { expires_at: d ? new Date(d + 'T23:59:59').toISOString() : null, status:'active' };
  if (await licWrite(id, body)) toast('Expiry set ho gayi 📅');
}
async function extendClient(id, days){
  const c = ADM.clients.find(x=>x.id===id); if (!c) return;
  if (!days){ await licWrite(id, { expires_at:null, status:'active' }); toast('Unlimited activate ✅'); return; }
  const base = c.expires_at && new Date(c.expires_at).getTime() > Date.now() ? new Date(c.expires_at).getTime() : Date.now();
  const exp = new Date(base + days*86400000).toISOString();
  if (await licWrite(id, { expires_at:exp, status:'active' })) toast(`+${days} din add ho gaye ✅`, 'success', '💳');
}
async function setClientStatus(id, status){
  if (await licWrite(id, { status })) toast(status==='blocked' ? 'Client block ho gaya 🔒' : 'Client active ho gaya ✅', 'info', status==='blocked'?'🔒':'✅');
}
async function rotateClientCode(id){
  const c = ADM.clients.find(x=>x.id===id); if (!c) return;
  if (!confirm(`Code rotate karein?\n\nPurana code (${groupCode(c.code)}) turant band ho jayega. Owner ko naya code dena hoga.`)) return;
  const code = newCode();
  if (await licWrite(id, { code, rotated_at:new Date().toISOString() })) toast(`Naya code ban gaya: ${groupCode(code)}`, 'success', '🔄');
}
async function deleteClient(id){
  const c = ADM.clients.find(x=>x.id===id); if (!c) return;
  if (!confirm(`${c.shop_name} ko delete karein? Iska code hamesha ke liye band ho jayega.`)) return;
  try {
    await api('admin?id=' + encodeURIComponent(id), { method:'DELETE', admin:true });
    toast('Client delete ho gaya', 'info', '🗑️'); location.hash = '#/admin/clients'; await loadClients();
  } catch(e){ toast('Delete failed: ' + e.message, 'error', '⚠️'); }
}
Object.assign(window, { loadClients, clientModal, saveNewClient, saveClientDetails, savePlanOnly, setExpiryFromInput, extendClient, setClientStatus, rotateClientCode, deleteClient });

/* ---------------- Customer Panel (QR scan -> live order tracking) ---------------- */
const TRACK_STEPS = [
  {k:'Pending', l:'Received', ico:'receipt'},
  {k:'In Queue', l:'In Queue', ico:'layers'},
  {k:'Printing', l:'Printing', ico:'printer'},
  {k:'Ready', l:'Ready', ico:'check'},
  {k:'Delivered', l:'Picked up', ico:'zap'}
];
function baseUrl(){ return location.href.split('#')[0]; }
function trackUrl(id){ return baseUrl() + '#/track' + (id ? '/' + encodeURIComponent(id) : ''); }
function qrImg(text, size=6){
  try{
    const q = qrcode(0, 'M'); q.addData(text); q.make();
    return q.createImgTag(size, 8).replace('<img ', '<img class="qr-img" alt="QR code" ');
  }catch(e){ return '<div class="muted">QR unavailable</div>'; }
}
function trackOrdersList(orders){
  return `<div class="track-orders">${orders.map(o=>`
    <a class="track-order" href="#/track/${encodeURIComponent(o.id)}">
      <span class="j-ico">${o.ico||icon('printer')}</span>
      <div style="flex:1;min-width:0"><b>${esc(o.product)}</b><span>${o.id} · ${esc(o.due)}</span></div>
      ${statusPill(o.status)}
    </a>`).join('')}</div>`;
}
function pageTrack(id, phone){
  const shop = state.shop;
  if (phone){
    const cust = state.customers.find(c => String(c.phone||'').replace(/\D/g,'').slice(-10) === phone);
    const mine = cust ? state.orders.filter(o => (o.customer||'').toLowerCase()===cust.name.toLowerCase()) : [];
    const active = mine.filter(o=>o.status!=='Delivered').length;
    return `
    <div class="track-wrap">
      <div class="track-brand"><img src="${shop.logo||'assets/logo.png'}" alt="logo"/><div><b>${esc(shop.name)}</b><span>${esc(shop.tagline||'')}</span></div></div>
      <div class="card reveal" style="--d:1">
        <div class="card-title">${icon('users')} ${cust ? 'Namaste, '+esc(cust.name.split(' ')[0]) : 'Your orders'}</div>
        <p class="muted" style="font-size:13px;margin:6px 0 4px">${mine.length ? `${mine.length} orders · ${active} abhi active` : 'Is number pe koi order nahi mila.'}</p>
        ${mine.length ? trackOrdersList(mine) : ''}
        <div class="track-actions"><a class="btn btn-sm" href="#/track">${icon('search')} Naya order dhoondo</a>
        ${shop.phone?`<a class="btn btn-sm btn-primary" href="tel:${esc(shop.phone.replace(/\s/g,''))}">${icon('phone')} Shop ko call karo</a>`:''}</div>
      </div>
    </div>`;
  }
  const brand = `<div class="track-brand"><img src="${shop.logo||'assets/logo.png'}" alt="logo"/><div><b>${esc(shop.name)}</b><span>${esc(shop.tagline||'')}</span></div></div>`;
  let order = id ? orderById(decodeURIComponent(id)) : null;
  let msg = '';
  if (!order && id){ msg = `<div class="track-msg">Order <b>${esc(decodeURIComponent(id))}</b> nahi mila. ID check karke dobara try karo.</div>`; }
  const lookupForm = `
    <form class="card track-form reveal" style="--d:1" onsubmit="event.preventDefault();trackLookup(this.q.value)">
      <div class="card-title">${icon('search')} Apna order track karo</div>
      <p class="muted" style="margin:6px 0 12px;font-size:13px">Order ID (jaise ${esc((state.orders[0]||{}).id||'ORD-1001')}) ya registered mobile number likho.</p>
      <div class="track-input"><input name="q" placeholder="Order ID ya mobile number" autocomplete="off" required/><button class="btn btn-primary" type="submit">${icon('search')} Track</button></div>
    </form>`;
  if (!order){
    return `
    <div class="track-wrap">
      ${brand}
      ${msg}
      ${lookupForm}
      <div class="card reveal" style="--d:2;text-align:center">
        <div class="card-title" style="justify-content:center">${icon('scan')} Scan karo, track karo</div>
        <p class="muted" style="font-size:13px;margin:6px 0 14px">Counter ka QR scan karke kisi bhi waqt apna print status dekh sakte ho.</p>
        ${qrImg(trackUrl(), 5)}
      </div>
      <div class="track-contact reveal" style="--d:3">${icon('home')} ${esc(shop.address||'')}<br>${icon('phone')} ${esc(shop.phone||'')}</div>
    </div>`;
  }
  const idx = Math.max(0, TRACK_STEPS.findIndex(s=>s.k===order.status));
  const steps = TRACK_STEPS.map((s,i)=>{
    const cls = i<idx || (order.status==='Delivered') ? 'done' : (i===idx ? 'now' : '');
    const line = i<TRACK_STEPS.length-1 ? `<div class="t-line ${i<idx?'done':''}"></div>` : '';
    return `<div class="t-step ${cls}"><div class="t-dot">${i<idx||order.status==='Delivered'?icon('check'):icon(s.ico)}</div><div class="t-label">${s.l}</div></div>${line}`;
  }).join('');
  const readyMsg = order.status==='Ready' ? 'Aapka order ready hai — counter pe aakar le jaiye. 🎉'
    : order.status==='Delivered' ? 'Order deliver ho chuka hai. Dhanyavaad! 🙏'
    : order.status==='Printing' ? 'Aapka print abhi ho raha hai.'
    : 'Aapka order queue me hai, jald hi shuru hoga.';
  return `
  <div class="track-wrap">
    ${brand}
    ${lookupForm}
    <div class="card track-card reveal" style="--d:2">
      <div class="job-head"><span class="j-ico">${order.ico||icon('printer')}</span><div><div class="j-name">${esc(order.product)}</div><div class="j-id">${order.id} · ${esc(order.customer)}</div></div><div style="margin-left:auto">${statusPill(order.status)}</div></div>
      <div class="track-msg ok">${readyMsg}</div>
      <div class="track-steps">${steps}</div>
      <div class="bill-box" style="margin-top:16px">
        <div class="bill-row"><span>Quantity</span><span>${order.qty}</span></div>
        <div class="bill-row"><span>Due</span><span>${esc(order.due)}</span></div>
        <div class="bill-row"><span>Amount</span><span>${money(order.amount)}</span></div>
      </div>
      <div style="margin-top:14px"><div style="display:flex;justify-content:space-between;font-size:12.5px;color:var(--muted);font-weight:700;margin-bottom:6px"><span>Progress</span><span>${order.progress}%</span></div>${progressBar(order.progress)}</div>
    </div>
    <div class="card reveal" style="--d:3;text-align:center">
      <div class="card-title" style="justify-content:center">${icon('scan')} Ye order ka QR</div>
      <p class="muted" style="font-size:12.5px;margin:6px 0 10px">Receipt pe ye QR rakho — scan karke kabhi bhi status dekh sakte ho.</p>
      ${qrImg(trackUrl(order.id), 4)}
    </div>
    <div class="track-actions reveal" style="--d:4;justify-content:center">
      <a class="btn btn-sm" href="#/track">${icon('search')} Naya order dhoondo</a>
      ${shop.phone?`<a class="btn btn-sm btn-primary" href="tel:${esc(shop.phone.replace(/\s/g,''))}">${icon('phone')} Shop ko call karo</a>`:''}
    </div>
    <div class="track-contact reveal" style="--d:5">${icon('home')} ${esc(shop.address||'')}</div>
  </div>`;
}
function trackLookup(q){
  q = (q||'').trim(); if(!q) return;
  const byId = orderById(q.toUpperCase()) || orderById(q);
  if (byId){ location.hash = '#/track/' + encodeURIComponent(byId.id); return; }
  const digits = q.replace(/\D/g,'').slice(-10);
  const cust = digits && state.customers.find(c => String(c.phone||'').replace(/\D/g,'').slice(-10) === digits);
  const found = cust ? [...state.orders].reverse().find(o => o.customer && o.customer.toLowerCase()===cust.name.toLowerCase()) : null;
  if (cust){ location.hash = '#/track/phone/' + digits; return; }
  if (found){ location.hash = '#/track/' + encodeURIComponent(found.id); return; }
  toast('Order nahi mila — ID ya number check karo', 'error', '⚠️');
}
function showOrderQR(id){
  const o = orderById(id); if(!o) return;
  openModal(`${modalHead(icon('scan')+' Customer QR')}
    <div style="text-align:center">
      <p class="muted" style="font-size:13px;margin-bottom:12px">${o.id} · ${esc(o.customer)} — customer ye QR scan karke status dekh sake.</p>
      ${qrImg(trackUrl(o.id), 7)}
      <div class="muted" style="font-size:12px;margin-top:10px;word-break:break-all">${trackUrl(o.id)}</div>
    </div>
    <div class="modal-foot">
      <button class="btn" onclick="copyText('${trackUrl(o.id)}')">${icon('copy')} Copy Link</button>
      <a class="btn btn-primary" href="${trackUrl(o.id)}" target="_blank" rel="noopener">${icon('zap')} Open</a>
    </div>`);
}
function copyText(t){
  (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(()=>toast('Link copied 📋','success','📋')).catch(()=>toast('Copy nahi hua — manually copy karo','error','⚠️'));
}
window.showOrderQR = showOrderQR; window.copyText = copyText; window.trackLookup = trackLookup;

/* ---------------- Router ---------------- */
const PAGES = {
  'dashboard':pageDashboard, 'new-order':pageNewOrder, 'orders':pageOrders, 'queue':pageQueue,
  'customers':pageCustomers, 'inventory':pageInventory, 'billing':pageBilling, 'reports':pageReports, 'settings':pageSettings,
  'admin':()=> isAdmin()?pageAdminDash():pageAdminLogin(),
  'admin-orders':pageAdminOrders, 'admin-pricing':pageAdminPricing, 'admin-printers':pageAdminPrinters,
  'admin-staff':pageAdminStaff, 'admin-inventory':pageAdminInventory, 'admin-logs':pageAdminLogs, 'admin-settings':pageAdminSettings, 'admin-plans':pageAdminPlans,
  'admin-clients':pageAdminClients,
};
function render(){
  const route = currentRoute();
  const key = routeKey();
  const isTrack = route.startsWith('track');
  const inAdminNow = key.startsWith('admin');
  document.body.classList.toggle('admin-mode', inAdminNow);
  if ($('#app')) $('#app').classList.toggle('public-mode', isTrack);
  const parts = route.split('/');
  const fn = isTrack ? () => (parts[1]==='phone' ? pageTrack(null, parts[2]) : pageTrack(parts[1]))
    : key==='admin-client' ? () => pageAdminClient(parts[2])
    : (PAGES[key] || pageDashboard);
  const [title, crumb] = isTrack ? ['Order Tracking','Customer Panel'] : (PAGE_TITLES[key] || ['Dashboard','Home / Dashboard']);
  $('#pageTitle').textContent = title; $('#pageCrumb').textContent = crumb;
  document.title = title + ' · Print OS';
  const page = $('#page');
  page.style.animation='none'; void page.offsetWidth; page.style.animation='';
  page.innerHTML = fn();
  renderSidebar();
  const fab = $('#fabNew'); if (fab) fab.style.display = (route.startsWith('admin') || isTrack) ? 'none' : '';
  checkSubscription();
  updateGate();
  updateLockScreen();
  paintProfile();
  if (key==='admin') paintAdminHealth();
  animateCounters();
  bindPageEvents();
  window.scrollTo({top:0, behavior:'smooth'});
  closeSidebarMobile();
}
function bindPageEvents(){
  // New order: file input + drag/drop
  const dz = $('#dropzone'), fi = $('#fileInput');
  if(dz && fi){
    const handle = files => {
      if(!files.length) return;
      const f = files[0];
      newOrderSel.file = f.name;
      $('#fileList').innerHTML = `<div class="file-chip"><span class="f-ico">📎</span><span class="f-name">${esc(f.name)}</span><span class="f-size">${(f.size/1024).toFixed(1)} KB</span><button class="mini-btn danger" onclick="document.getElementById('fileList').innerHTML='';newOrderSel.file=null">✕</button></div>`;
      toast('File attached: '+f.name, 'info', '📎');
    };
    fi.addEventListener('change', ()=>handle(fi.files));
    dz.addEventListener('dragover', e=>{e.preventDefault(); dz.classList.add('drag');});
    dz.addEventListener('dragleave', ()=>dz.classList.remove('drag'));
    dz.addEventListener('drop', e=>{e.preventDefault(); dz.classList.remove('drag'); handle(e.dataTransfer.files);});
  }
  const qty = $('#noQty'); if(qty) qty.addEventListener('input', updateBill);
  // Admin branding: logo upload -> base64 -> live preview + save
  const logoInput = $('#logoInput');
  if (logoInput) logoInput.addEventListener('change', ()=>{
    const f = logoInput.files[0]; if (!f) return;
    if (f.size > 800*1024){ toast('Logo file 800 KB se chhoti rakho', 'error', '⚠️'); return; }
    const reader = new FileReader();
    reader.onload = e => {
      state.shop.logo = e.target.result;
      const p = $('#logoPreview'); if (p) p.src = e.target.result;
      save(); applyBranding();
      toast('Logo upload ho gaya! Save Branding dabao 💾', 'success', '🖼️');
    };
    reader.readAsDataURL(f);
  });
}
window.addEventListener('hashchange', render);

/* ---------------- Global UI ---------------- */
function toggleTheme(){
  const html = document.documentElement;
  const next = html.dataset.theme==='dark'?'light':'dark';
  html.dataset.theme = next;
  $('#themeBtn').innerHTML = icon(next==='dark'?'sun':'moon');
  localStorage.setItem('printos_theme', next);
}
window.toggleTheme=toggleTheme;
function closeSidebarMobile(){ $('#sidebar').classList.remove('open'); $('#sideOverlay').classList.remove('show'); }

function init(){
  // theme (Red & White light by default)
  const savedTheme = localStorage.getItem('printos_theme') || 'light';
  document.documentElement.dataset.theme = savedTheme;
  $('#themeBtn').innerHTML = icon(savedTheme==='dark'?'sun':'moon');
  $('#themeBtn').addEventListener('click', toggleTheme);
  applyBranding();

  // sidebar
  $('#collapseBtn').addEventListener('click', ()=> $('#sidebar').classList.toggle('collapsed'));
  $('#menuBtn').addEventListener('click', ()=>{ $('#sidebar').classList.add('open'); $('#sideOverlay').classList.add('show'); });
  $('#sideOverlay').addEventListener('click', closeSidebarMobile);

  // clock
  const tickClock = ()=>{
    const d = new Date();
    $('#clockTime').textContent = d.toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'});
    $('#clockDate').textContent = d.toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'});
  };
  tickClock(); setInterval(tickClock, 1000);
  setInterval(checkSubscription, 60000);
  setInterval(syncPlans, 300000);
  setTimeout(syncLicense, 2000);
  setInterval(syncLicense, 60000);

  // bell
  const notifs = [
    {ico:'printer', txt:'ORD-1042 is printing now', time:'2 min ago'},
    {ico:'alert', txt:'Low stock: Magenta Ink', time:'1 hr ago'},
    {ico:'check', txt:'ORD-1039 ready for pickup', time:'2 hrs ago'},
  ];
  $('#bellBtn').addEventListener('click', e=>{
    e.stopPropagation();
    const drop = $('#bellDrop');
    drop.innerHTML = `<div style="font-weight:800;padding:8px 10px">${icon('bell')} Notifications</div>` + notifs.map(n=>`<div class="bell-item"><span class="b-ico">${icon(n.ico)}</span><div><div class="b-txt">${n.txt}</div><div class="b-time">${n.time}</div></div></div>`).join('');
    drop.classList.toggle('hidden');
    $('#bellBadge').style.display='none';
  });
  document.addEventListener('click', e=>{ if(!e.target.closest('.bell-wrap')) $('#bellDrop').classList.add('hidden'); });

  // global search
  $('#globalSearch').addEventListener('keydown', e=>{
    if(e.key==='Enter'){
      const q = e.target.value.trim().toLowerCase(); if(!q) return;
      if(!location.hash.includes('orders')) location.hash='#/orders';
      setTimeout(()=>{ const s=$('#orderSearch'); if(s){ s.value=q; filterOrders(); } }, 60);
    }
  });
  document.addEventListener('keydown', e=>{
    if(e.key==='/' && !['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)){ e.preventDefault(); $('#globalSearch').focus(); }
    if(e.key==='Escape') closeModal();
  });

  // button ripple micro-interaction
  document.addEventListener('click', e=>{
    const b = e.target.closest('.btn,.mini-btn,.chip,.nav-item,.quick-btn,.product-card');
    if(!b) return;
    const r = b.getBoundingClientRect();
    const s = document.createElement('span');
    s.className = 'ripple';
    const size = Math.max(r.width, r.height);
    s.style.width = s.style.height = size+'px';
    s.style.left = (e.clientX - r.left - size/2)+'px';
    s.style.top = (e.clientY - r.top - size/2)+'px';
    b.appendChild(s);
    setTimeout(()=>s.remove(), 600);
  });

  // splash
  let pct = 0;
  const iv = setInterval(()=>{
    pct = Math.min(100, pct + Math.floor(Math.random()*14)+6);
    $('#splashFill') && ($('#splashFill').style.width = pct+'%');
    const fill = $('.splash-fill'); if(fill) fill.style.width = pct+'%';
    const pctEl = $('#splashPct'); if(pctEl) pctEl.textContent = pct+'%';
    if(pct>=100){
      clearInterval(iv);
      setTimeout(()=>{
        $('#splash').classList.add('done');
        const app = $('#app'); app.classList.remove('hidden');
        requestAnimationFrame(()=> app.classList.add('show'));
        if(!location.hash) location.hash = '#/dashboard';
        render();
        setTimeout(()=> toast('Welcome to ' + (state.shop.name||'TRUE VENDO') + '! 🖨️', 'success', '👋'), 700);
        // cloud: pull this shop's latest state if available, else push local
        if (state.cloud && state.cloud.enabled) pullFromCloud(true);
        // owner session: no PIN -> auto sign-in (unless logged out in this tab); PIN -> lock screen
        if (!state.shop.pin && sessionStorage.getItem('printos_owner_out') !== '1') sessionStorage.setItem('printos_owner_in', '1');
        syncPlans();
        updateGate();
        updateLockScreen();
      }, 350);
    }
  }, 110);
}
document.addEventListener('DOMContentLoaded', init);
