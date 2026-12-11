const products = [
 {id:1,name:"Airdopes 141",category:"Earbuds",price:1299,oldPrice:2990,spec:"40H Playback",desc:"Your everyday audio companion with punchy sound, a comfortable fit and long-lasting battery life.",color:"#ef4444"},
 {id:2,name:"Rockerz 450",category:"Headphones",price:1799,oldPrice:3990,spec:"15H Playback",desc:"Lightweight wireless headphones made for long playlists, calls and all-day listening.",color:"#2563eb"},
 {id:3,name:"Nirvana 751 ANC",category:"Headphones",price:3499,oldPrice:5990,spec:"ANC + 65H",desc:"Settle into your own sound space with immersive audio and active noise cancellation.",color:"#7c3aed"},
 {id:4,name:"Airdopes 131",category:"Earbuds",price:999,oldPrice:2490,spec:"15H Playback",desc:"Compact true wireless earbuds with easy controls and a pocket-friendly charging case.",color:"#0f766e"},
 {id:5,name:"Rockerz 550",category:"Headphones",price:1999,oldPrice:4990,spec:"20H Playback",desc:"Bold over-ear style and rich sound for music sessions, movies and everyday use.",color:"#ea580c"},
 {id:6,name:"Immortal 200",category:"Gaming",price:2499,oldPrice:4990,spec:"RGB Gaming",desc:"A gaming-inspired headset concept with comfortable ear cushions and an energetic look.",color:"#16a34a"},
 {id:7,name:"Airdopes Alpha",category:"Earbuds",price:1499,oldPrice:3490,spec:"35H Playback",desc:"Stay in the groove with a compact design, dependable connection and energetic audio.",color:"#db2777"},
 {id:8,name:"Rockerz 255 Pro+",category:"Neckband",price:1499,oldPrice:3990,spec:"60H Playback",desc:"A flexible neckband style built for movement, commutes and your daily soundtrack.",color:"#0891b2"},
 {id:9,name:"Nirvana Ion",category:"Earbuds",price:2199,oldPrice:4990,spec:"120H Playback",desc:"A feature-packed earbuds pick for long listening sessions and a wireless lifestyle.",color:"#9333ea"},
 {id:10,name:"Rockerz 551ANC",category:"Headphones",price:2999,oldPrice:5990,spec:"ANC + 100H",desc:"Make more room for your music with over-ear comfort and noise-control inspired features.",color:"#475569"}
];
const imageFor = id => `assets/products/product${id}.png`;
const money = n => `₹${Number(n).toLocaleString("en-IN")}`;
let cart = JSON.parse(localStorage.getItem("boatDemoCart") || "[]");
let wishlist = JSON.parse(localStorage.getItem("boatDemoWishlist") || "[]");
let currentProduct = null;
let toastTimer;

const pages = ["home","products","details","cart","checkout","success"];
function showPage(name){
  pages.forEach(p=>document.getElementById(p+"Page").classList.toggle("active",p===name));
  document.querySelectorAll(".nav-link").forEach(a=>a.classList.toggle("active",a.dataset.page===name));
  document.querySelector(".main-nav").classList.remove("open");
  window.scrollTo({top:0,behavior:"smooth"});
  if(name==="cart") renderCart();
  if(name==="products") renderProducts();
  if(name==="checkout") renderCheckoutSummary();
}
document.addEventListener("click",e=>{
  const pageLink=e.target.closest("[data-page]");
  if(pageLink){e.preventDefault();showPage(pageLink.dataset.page);}
});
document.getElementById("menuToggle").addEventListener("click",()=>document.querySelector(".main-nav").classList.toggle("open"));
document.getElementById("searchToggle").addEventListener("click",()=>{showPage("products");document.getElementById("productSearch").focus();});
function saveCart(){localStorage.setItem("boatDemoCart",JSON.stringify(cart));updateCartCount();}
function saveWishlist(){localStorage.setItem("boatDemoWishlist",JSON.stringify(wishlist));}
function updateCartCount(){document.getElementById("cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0);}
function notify(message){const t=document.getElementById("toast");t.textContent=message;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2300);}
function productCard(p){
 const wished=wishlist.includes(p.id);
 return `<article class="product-card">
  <button class="heart-btn ${wished?"active":""}" data-wish="${p.id}" aria-label="Toggle wishlist">${wished?"♥":"♡"}</button>
  <img class="product-image" src="${imageFor(p.id)}" alt="${p.name}" data-detail="${p.id}">
  <div class="product-info"><span class="product-category">${p.category}</span><h3>${p.name}</h3><span class="product-spec">${p.spec}</span>
   <div class="product-price"><strong>${money(p.price)}</strong><del>${money(p.oldPrice)}</del></div>
   <div class="product-actions"><button class="small-btn" data-detail="${p.id}">Details</button><button class="small-btn primary" data-add="${p.id}">Add to cart</button></div>
  </div></article>`;
}
function renderFeatured(){document.getElementById("featuredGrid").innerHTML=products.map(productCard).join("");}
function renderProducts(){
 const search=(document.getElementById("productSearch").value||"").toLowerCase();
 const cat=document.getElementById("categoryFilter").value;
 const sort=document.getElementById("sortFilter").value;
 let list=products.filter(p=>(cat==="All"||p.category===cat)&&(p.name.toLowerCase().includes(search)||p.category.toLowerCase().includes(search)||p.spec.toLowerCase().includes(search)));
 if(sort==="low")list.sort((a,b)=>a.price-b.price);
 if(sort==="high")list.sort((a,b)=>b.price-a.price);
 if(sort==="name")list.sort((a,b)=>a.name.localeCompare(b.name));
 document.getElementById("resultCount").textContent=`Showing ${list.length} product${list.length===1?"":"s"}`;
 document.getElementById("productGrid").innerHTML=list.length?list.map(productCard).join(""):`<div class="empty-state" style="grid-column:1/-1"><div class="empty-icon">⌕</div><h2>No products found</h2><p>Try another search or category.</p></div>`;
}
document.getElementById("productSearch").addEventListener("input",renderProducts);
document.getElementById("categoryFilter").addEventListener("change",renderProducts);
document.getElementById("sortFilter").addEventListener("change",renderProducts);
document.querySelectorAll(".category-pill").forEach(b=>b.addEventListener("click",()=>{
 document.querySelectorAll(".category-pill").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");
 showPage("products");document.getElementById("categoryFilter").value=b.dataset.category;renderProducts();
}));
function openDetails(id){
 currentProduct=products.find(p=>p.id===Number(id));if(!currentProduct)return;
 const p=currentProduct;
 document.getElementById("productDetails").innerHTML=`<div class="detail-layout">
  <img class="detail-image" src="${imageFor(p.id)}" alt="${p.name}">
  <div class="detail-copy"><p class="product-category">${p.category} / AUDIO COLLECTION</p><h1>${p.name}</h1><div class="product-price"><strong>${money(p.price)}</strong><del>${money(p.oldPrice)}</del></div>
  <p class="detail-description">${p.desc}</p><div class="detail-specs"><span class="spec-chip">♫ ${p.spec}</span><span class="spec-chip">Wireless freedom</span><span class="spec-chip">Everyday comfort</span></div>
  <p class="muted">Colour: <b>Signature ${p.color}</b></p><div class="detail-actions"><button class="btn btn-red" data-add="${p.id}">Add to cart <span>＋</span></button><button class="btn" style="background:#111;color:white" data-buy="${p.id}">Buy now ↗</button></div>
  <p class="muted">Sample product information for this frontend demo.</p></div></div>`;
 showPage("details");
}
function addToCart(id,qty=1){
 const p=products.find(x=>x.id===Number(id));if(!p)return;
 const item=cart.find(x=>x.id===p.id);
 if(item)item.qty+=qty;else cart.push({id:p.id,qty});
 saveCart();notify(`${p.name} added to cart`);
}
function renderCart(){
 const root=document.getElementById("cartContent");
 if(!cart.length){root.innerHTML=`<div class="empty-state"><div class="empty-icon">🛍</div><h2>Your cart is taking a break.</h2><p>Add something that sounds like you.</p><button class="btn btn-red" data-page="products">Explore products ↗</button></div>`;return;}
 const subtotal=cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);
 root.innerHTML=`<div class="cart-layout"><div class="cart-list">${cart.map(item=>{const p=products.find(x=>x.id===item.id);return `<article class="cart-item"><img src="${imageFor(p.id)}" alt="${p.name}"><div><h3>${p.name}</h3><p>${p.category} · ${p.spec}</p><div class="quantity-control"><button data-qty="${p.id}" data-change="-1" aria-label="Decrease quantity">−</button><span>${item.qty}</span><button data-qty="${p.id}" data-change="1" aria-label="Increase quantity">+</button></div></div><div class="cart-item-end"><strong>${money(p.price*item.qty)}</strong><button class="remove-btn" data-remove="${p.id}">Remove</button></div></article>`;}).join("")}</div>
 <aside class="summary-card"><h3>Order summary</h3><div class="summary-line"><span>Subtotal (${cart.reduce((s,x)=>s+x.qty,0)} items)</span><b>${money(subtotal)}</b></div><div class="summary-line"><span>Delivery</span><b>FREE</b></div><div class="summary-line"><span>Demo discount</span><b>—</b></div><div class="summary-line total"><span>Total</span><b>${money(subtotal)}</b></div><button class="btn btn-red" data-page="checkout">Proceed to buy <span>↗</span></button><p class="form-note">Checkout is a frontend demo. No payment is taken.</p></aside></div>`;
}
function changeQty(id,delta){
 const item=cart.find(x=>x.id===Number(id));if(!item)return;
 item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.id!==Number(id));
 saveCart();renderCart();
}
function renderCheckoutSummary(){
 const root=document.getElementById("checkoutSummary");
 const subtotal=cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);
 root.innerHTML=`<h3>Your order</h3>${cart.map(x=>{const p=products.find(z=>z.id===x.id);return `<div class="summary-product"><span>${p.name} × ${x.qty}</span><b>${money(p.price*x.qty)}</b></div>`;}).join("")}<div class="summary-line"><span>Delivery</span><b>FREE</b></div><div class="summary-line total"><span>Total</span><b>${money(subtotal)}</b></div>`;
}
document.addEventListener("click",e=>{
 const add=e.target.closest("[data-add]");if(add){addToCart(add.dataset.add);return;}
 const detail=e.target.closest("[data-detail]");if(detail){openDetails(detail.dataset.detail);return;}
 const wish=e.target.closest("[data-wish]");if(wish){const id=Number(wish.dataset.wish);wishlist.includes(id)?wishlist=wishlist.filter(x=>x!==id):wishlist.push(id);saveWishlist();renderFeatured();renderProducts();notify(wishlist.includes(id)?"Added to wishlist":"Removed from wishlist");return;}
 const qty=e.target.closest("[data-qty]");if(qty){changeQty(qty.dataset.qty,Number(qty.dataset.change));return;}
 const remove=e.target.closest("[data-remove]");if(remove){cart=cart.filter(x=>x.id!==Number(remove.dataset.remove));saveCart();renderCart();notify("Item removed");return;}
 const buy=e.target.closest("[data-buy]");if(buy){cart=[];cart.push({id:Number(buy.dataset.buy),qty:1});saveCart();showPage("checkout");return;}
});
document.getElementById("checkoutForm").addEventListener("submit",e=>{
 e.preventDefault();
 if(!cart.length){notify("Your cart is empty");showPage("products");return;}
 const data=new FormData(e.target);
 const name=data.get("name"),phone=data.get("phone"),address=data.get("address"),city=data.get("city"),pin=data.get("pincode");
 const orderId="BOAT-DEMO-"+Math.random().toString(36).slice(2,8).toUpperCase();
 document.getElementById("orderNumber").textContent=orderId;
 document.getElementById("successDetails").innerHTML=`<b>Delivering to:</b> ${escapeHtml(name)}<br>${escapeHtml(address)}, ${escapeHtml(city)} - ${escapeHtml(pin)}<br><b>Phone:</b> ${escapeHtml(phone)}<br><b>Items:</b> ${cart.reduce((s,x)=>s+x.qty,0)} item(s)<br><b>Total:</b> ${money(cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0))}`;
 cart=[];saveCart();e.target.reset();showPage("success");
});
function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
renderFeatured();renderProducts();updateCartCount();
