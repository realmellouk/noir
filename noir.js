/* ================================================================
   noir.js — NOIR Marketplace v3
   Modules: state · products · cart · wishlist · filter
            auth · artisan · modal · ui · init
   ================================================================ */

;(function(W) {
'use strict';

/* ================================================================
   § STATE
   ================================================================ */
const S = {
  products: [
    {
      id:1, brand:'MINIMALIST', name:'Oversized Blazer', category:'Clothing',
      price:890, originalPrice:null, badge:'new', rating:5, reviews:24,
      images:['https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80','https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80','https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800&q=80'],
      sizes:['XS','S','M','L','XL'],
      colors:['#1A1A1A','#F5F0E8','#8B6F52'], colorNames:['Noir','Ivory','Camel'],
      stock:{'XS_0':3,'XS_1':2,'XS_2':1,'S_0':5,'S_1':4,'S_2':3,'M_0':8,'M_1':6,'M_2':4,'L_0':4,'L_1':3,'L_2':2,'XL_0':2,'XL_1':1,'XL_2':0},
      description:'A masterclass in understated luxury. Cut from Japanese wool crepe with a structured shoulder — a blazer that transcends every season.',
      artisan:{name:'Marcus Chen',location:'Tokyo, Japan',img:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80'}
    },
    {
      id:2, brand:'AVANT-GARDE', name:'Structured Coat', category:'Clothing',
      price:1290, originalPrice:1890, badge:'sale', rating:4, reviews:18,
      images:['https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80','https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&q=80'],
      sizes:['S','M','L','XL','XXL'],
      colors:['#2C2C2C','#4A3728','#BEB5A6'], colorNames:['Charcoal','Espresso','Stone'],
      stock:{'S_0':2,'S_1':1,'S_2':4,'M_0':6,'M_1':3,'M_2':5,'L_0':4,'L_1':4,'L_2':3,'XL_0':1,'XL_1':2,'XL_2':1,'XXL_0':0,'XXL_1':1,'XXL_2':2},
      description:'Sculptural silhouette meets wearable art. Boiled wool with intentional asymmetry that challenges conventional tailoring.',
      artisan:{name:'Sofia Rodriguez',location:'Barcelona, Spain',img:'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80'}
    },
    {
      id:3, brand:'STREET', name:'Premium Hoodie', category:'Streetwear',
      price:450, originalPrice:null, badge:null, rating:5, reviews:42,
      images:['https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80','https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80'],
      sizes:['S','M','L','XL','XXL'],
      colors:['#0A0A0A','#CCCCCC','#1A3A5C'], colorNames:['Black','Ash','Midnight'],
      stock:{'S_0':8,'S_1':5,'S_2':4,'M_0':10,'M_1':8,'M_2':6,'L_0':9,'L_1':7,'L_2':5,'XL_0':6,'XL_1':4,'XL_2':3,'XXL_0':3,'XXL_1':2,'XXL_2':2},
      description:'Heavyweight French terry cotton with a brushed interior. An urban essential redefined with precise seam detailing and a dropped hem.',
      artisan:{name:'James Wright',location:'New York, USA',img:'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80'}
    },
    {
      id:4, brand:'CLASSIC', name:'Leather Tote', category:'Accessories',
      price:720, originalPrice:null, badge:'limited', rating:5, reviews:31,
      images:['https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80','https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80'],
      sizes:['One Size'],
      colors:['#1A1A1A','#8B6F52','#C8A882'], colorNames:['Black','Tan','Cognac'],
      stock:{'One Size_0':5,'One Size_1':3,'One Size_2':2},
      description:'Hand-stitched vegetable-tanned leather that develops a unique patina with every use. Each bag is individually numbered.',
      artisan:{name:'Sofia Rodriguez',location:'Barcelona, Spain',img:'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80'}
    },
    {
      id:5, brand:'URBAN', name:'Designer Sneakers', category:'Footwear',
      price:340, originalPrice:null, badge:null, rating:4, reviews:15,
      images:['https://images.unsplash.com/photo-1603808033587-e8fc57f1c769?w=800&q=80','https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=80'],
      sizes:['6','7','8','9','10'],
      colors:['#F5F5F5','#1A1A1A','#C8B89A'], colorNames:['White','Black','Sand'],
      stock:{'6_0':2,'6_1':1,'6_2':3,'7_0':4,'7_1':3,'7_2':4,'8_0':6,'8_1':5,'8_2':5,'9_0':5,'9_1':4,'9_2':4,'10_0':3,'10_1':2,'10_2':2},
      description:'Low-profile court silhouette in Italian calfskin. A collaboration between industrial design and traditional shoemaking.',
      artisan:{name:'James Wright',location:'New York, USA',img:'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80'}
    },
    {
      id:6, brand:'LUXURY', name:'Silk Shirt', category:'Clothing',
      price:560, originalPrice:null, badge:null, rating:5, reviews:28,
      images:['https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=800&q=80','https://images.unsplash.com/photo-1621072156002-e2fccdc0b176?w=800&q=80'],
      sizes:['XS','S','M','L','XL'],
      colors:['#FDFBF7','#B8D4E8','#F2D4B0'], colorNames:['Cream','Sky','Peach'],
      stock:{'XS_0':4,'XS_1':3,'XS_2':2,'S_0':6,'S_1':5,'S_2':4,'M_0':7,'M_1':6,'M_2':5,'L_0':3,'L_1':3,'L_2':3,'XL_0':2,'XL_1':1,'XL_2':1},
      description:'22-momme silk charmeuse with a fluid drape that catches light beautifully. Fitted cuffs with hand-rolled edges.',
      artisan:{name:'Marcus Chen',location:'Tokyo, Japan',img:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80'}
    },
    {
      id:7, brand:'CLASSIC', name:'Wool Trench', category:'Clothing',
      price:1450, originalPrice:null, badge:'new', rating:5, reviews:19,
      images:['https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80','https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&q=80'],
      sizes:['S','M','L','XL'],
      colors:['#C8B89A','#4A4035','#0A0A0A'], colorNames:['Camel','Walnut','Noir'],
      stock:{'S_0':3,'S_1':2,'S_2':4,'M_0':5,'M_1':4,'M_2':5,'L_0':4,'L_1':3,'L_2':3,'XL_0':2,'XL_1':2,'XL_2':1},
      description:'Double-face cashmere-blend wool. Belt-tied silhouette with storm flap and deep-set pockets. Made to last three decades.',
      artisan:{name:'Sofia Rodriguez',location:'Barcelona, Spain',img:'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80'}
    },
    {
      id:8, brand:'TIMEPIECE', name:'Vintage Watch', category:'Accessories',
      price:2890, originalPrice:null, badge:null, rating:5, reviews:37,
      images:['https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80','https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&q=80'],
      sizes:['One Size'],
      colors:['#C8A35A','#E8E0D0','#1A1A1A'], colorNames:['Gold','Silver','Noir'],
      stock:{'One Size_0':2,'One Size_1':1,'One Size_2':3},
      description:'Swiss ETA movement in a 38mm case. Sapphire crystal, 50m water resistance. Heritage watchmaking meets contemporary design.',
      artisan:{name:'Marcus Chen',location:'Tokyo, Japan',img:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80'}
    },
    {
      id:9, brand:'MINIMAL', name:'Cashmere Sweater', category:'Clothing',
      price:680, originalPrice:null, badge:null, rating:5, reviews:22,
      images:['https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=800&q=80','https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80'],
      sizes:['XS','S','M','L','XL','XXL'],
      colors:['#F5EFE0','#0A0A0A','#8B6F52','#BDB5A2'], colorNames:['Cream','Noir','Camel','Greige'],
      stock:{'XS_0':3,'XS_1':2,'XS_2':4,'XS_3':2,'S_0':5,'S_1':4,'S_2':5,'S_3':3,'M_0':7,'M_1':6,'M_2':6,'M_3':5,'L_0':5,'L_1':5,'L_2':4,'L_3':4,'XL_0':3,'XL_1':3,'XL_2':3,'XL_3':2,'XXL_0':1,'XXL_1':2,'XXL_2':1,'XXL_3':1},
      description:'Grade-A Mongolian cashmere, 12-ply. Relaxed fit with ribbed trim. The sweater that renders all others redundant.',
      artisan:{name:'Marcus Chen',location:'Tokyo, Japan',img:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80'}
    },
    {
      id:10, brand:'RUGGED', name:'Leather Boots', category:'Footwear',
      price:520, originalPrice:null, badge:'new', rating:4, reviews:16,
      images:['https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=800&q=80','https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80'],
      sizes:['7','8','9','10'],
      colors:['#1A1A1A','#6B4226'], colorNames:['Black','Brown'],
      stock:{'7_0':4,'7_1':3,'8_0':6,'8_1':5,'9_0':5,'9_1':4,'10_0':3,'10_1':2},
      description:'Goodyear-welted leather with a commando rubber sole. Burnished full-grain upper that improves visibly with every mile.',
      artisan:{name:'James Wright',location:'New York, USA',img:'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80'}
    },
    {
      id:11, brand:'SHADE', name:'Designer Sunglasses', category:'Accessories',
      price:290, originalPrice:null, badge:null, rating:5, reviews:41,
      images:['https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=80','https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&q=80'],
      sizes:['One Size'],
      colors:['#1A1A1A','#C8A35A','#2C4A5C'], colorNames:['Black','Gold','Navy'],
      stock:{'One Size_0':6,'One Size_1':4,'One Size_2':5},
      description:'Acetate frame with CR-39 polarised lenses. UV400. The face accessory that communicates without trying.',
      artisan:{name:'Sofia Rodriguez',location:'Barcelona, Spain',img:'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80'}
    },
    {
      id:12, brand:'VINTAGE', name:'Selvedge Denim Jacket', category:'Streetwear',
      price:420, originalPrice:null, badge:null, rating:4, reviews:33,
      images:['https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=800&q=80','https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80'],
      sizes:['XS','S','M','L','XL'],
      colors:['#2A3A5C','#1A1A1A','#C8C0AA'], colorNames:['Indigo','Noir Wash','Stone'],
      stock:{'XS_0':2,'XS_1':1,'XS_2':3,'S_0':4,'S_1':3,'S_2':4,'M_0':5,'M_1':4,'M_2':5,'L_0':4,'L_1':3,'L_2':3,'XL_0':2,'XL_1':2,'XL_2':2},
      description:'14oz Japanese selvedge denim, raw and unwashed. Copper rivets, YKK hardware. A canvas that only gets better as it fades.',
      artisan:{name:'James Wright',location:'New York, USA',img:'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80'}
    }
  ],
  artisanProducts: [],     /* user-added products */
  cart: [],                /* [{id,size,colorIdx,qty}] */
  wishlist: new Set(),
  session: null,
  qvProduct: null,         /* product open in modal */
  qvSize: null,
  qvColor: null,
  qvQty: 1,
  activeCategory: '',
  activeSort: 'featured',
  searchQuery: '',
  pendingRole: 'buyer',
};

function catalogue() { return [...S.products, ...S.artisanProducts]; }

/* ================================================================
   § UI — cursor, noise, nav scroll, toasts, counters
   ================================================================ */
const ui = {

  init() {
    this.cursor();
    this.noise();
    this.navScroll();
    this.marquee();
    this.stats();
    this.artisanGrid();
  },

  /* Custom cursor */
  cursor() {
    const dot = document.getElementById('cursor');
    const trail = document.getElementById('cursorTrail');
    if (!dot || !trail) return;
    let mx = 0, my = 0, tx = 0, ty = 0;
    document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
    // dot follows instantly
    const moveDot = () => {
      dot.style.left = mx + 'px';
      dot.style.top  = my + 'px';
      // trail lerps
      tx += (mx - tx) * 0.18;
      ty += (my - ty) * 0.18;
      trail.style.left = tx + 'px';
      trail.style.top  = ty + 'px';
      requestAnimationFrame(moveDot);
    };
    moveDot();
  },

  /* Film grain on canvas */
  noise() {
    const cvs = document.getElementById('noiseCanvas');
    if (!cvs) return;
    cvs.width  = 256;
    cvs.height = 256;
    const ctx = cvs.getContext('2d');
    const update = () => {
      const img = ctx.createImageData(256, 256);
      for (let i = 0; i < img.data.length; i += 4) {
        const v = Math.random() * 255 | 0;
        img.data[i] = img.data[i+1] = img.data[i+2] = v;
        img.data[i+3] = 255;
      }
      ctx.putImageData(img, 0, 0);
      requestAnimationFrame(update);
    };
    cvs.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9998;opacity:0.028;';
    update();
  },

  /* Nav transitions on scroll */
  navScroll() {
    const nav = document.getElementById('nav');
    if (!nav) return;
    let last = 0;
    window.addEventListener('scroll', () => {
      const y = window.pageYOffset;
      nav.classList.toggle('scrolled', y > 80);
      last = y;
    }, { passive: true });
  },

  /* Duplicate marquee for seamless loop */
  marquee() {
    const m = document.getElementById('marquee');
    if (!m) return;
    // CSS animation handles it — just ensure content is repeated
  },

  /* Animated stat counters */
  stats() {
    const els = document.querySelectorAll('.snum');
    if (!els.length) return;
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const target = parseInt(el.dataset.to);
        const dur = 1800;
        const start = performance.now();
        const tick = (now) => {
          const p = Math.min((now - start) / dur, 1);
          const ease = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.floor(ease * target).toLocaleString() + (target >= 1000 ? '' : target === 98 ? '' : '+');
          if (target >= 1000) el.textContent = Math.floor(ease * target / 1000).toFixed(0) + 'K+';
          if (target === 98) el.textContent = Math.floor(ease * target) + '';
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        io.unobserve(el);
      });
    }, { threshold: 0.5 });
    els.forEach(el => io.observe(el));
  },

  /* Artisan grid */
  artisanGrid() {
    const artisans = [
      { name: 'Marcus Chen',     loc: 'Tokyo, Japan',     spec: 'Minimalist Aesthetics', rating: 4.9, sales: 234, img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80' },
      { name: 'Sofia Rodriguez', loc: 'Barcelona, Spain',  spec: 'Avant-Garde Fashion',   rating: 5.0, sales: 189, img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80' },
      { name: 'James Wright',    loc: 'New York, USA',     spec: 'Urban Streetwear',      rating: 4.8, sales: 312, img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80' },
    ];
    const grid = document.getElementById('artGrid');
    if (!grid) return;
    grid.innerHTML = artisans.map(a => `
      <div class="art-card">
        <div class="art-img-wrap"><img src="${a.img}" alt="${a.name}" loading="lazy"/></div>
        <h3 class="art-name">${a.name}</h3>
        <p class="art-loc">${a.loc}</p>
        <p class="art-spec">${a.spec}</p>
        <div class="art-stats"><span>★ ${a.rating}</span><span>${a.sales} Sales</span></div>
        <button class="art-btn">View Store</button>
      </div>
    `).join('');
  },

  /* Toast notifications */
  toast(msg, type = 'info') {
    const stack = document.getElementById('toasts');
    if (!stack) return;
    const t = document.createElement('div');
    t.className = `toast ${type}`;
    t.innerHTML = `<span class="toast-txt">${msg}</span>`;
    stack.appendChild(t);
    t.addEventListener('click', () => remove(t));
    const timer = setTimeout(() => remove(t), 3600);
    function remove(el) {
      clearTimeout(timer);
      el.classList.add('out');
      setTimeout(() => el.remove(), 320);
    }
  },

  /* Sync badge counts */
  syncBadges() {
    const wBadge = document.getElementById('wBadge');
    const cBadge = document.getElementById('cBadge');
    const cartCt = document.getElementById('cartCt');
    const wlCt   = document.getElementById('wlCt');
    const totalQty = S.cart.reduce((s, i) => s + i.qty, 0);
    if (wBadge) wBadge.textContent = S.wishlist.size;
    if (cBadge) cBadge.textContent = totalQty;
    if (cartCt) cartCt.textContent = totalQty;
    if (wlCt)   wlCt.textContent   = S.wishlist.size;
    if (document.getElementById('wishlistItemCount'))
      document.getElementById('wishlistItemCount').textContent = S.wishlist.size;
  }
};

/* ================================================================
   § PRODUCTS — render grid
   ================================================================ */
const products = {

  star(n) { return '★'.repeat(n) + '☆'.repeat(5 - n); },

  card(p) {
    const wished = S.wishlist.has(p.id);
    return `
      <article class="pcard" data-id="${p.id}">
        <div class="pcard-img-wrap">
          <img src="${p.images[0]}" alt="${p.name}" loading="lazy"/>
          ${p.images[1] ? `<img class="pcard-img-alt" src="${p.images[1]}" alt="${p.name} alt" loading="lazy"/>` : ''}
          ${p.badge ? `<span class="pcard-badge ${p.badge}">${p.badge.toUpperCase()}</span>` : ''}
          <button class="pcard-wish ${wished ? 'active' : ''}" data-id="${p.id}" title="Wishlist">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="${wished ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.5">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>
          <div class="pcard-qv">
            <button class="pcard-qv-btn" data-id="${p.id}">Quick View</button>
          </div>
        </div>
        <div class="pcard-info">
          <p class="pcard-brand">${p.brand}</p>
          <h3 class="pcard-name">${p.name}</h3>
          <div class="pcard-meta">
            <div>
              <span class="pcard-price">$${p.price.toLocaleString()}</span>
              ${p.originalPrice ? `<span class="pcard-orig">$${p.originalPrice.toLocaleString()}</span>` : ''}
            </div>
            <span class="pcard-stars">${this.star(p.rating)}</span>
          </div>
          <button class="pcard-btn" data-id="${p.id}">Add to Bag</button>
        </div>
      </article>
    `;
  },

  render(list) {
    const grid = document.getElementById('pgrid');
    const empty = document.getElementById('noResults');
    if (!grid) return;
    if (!list.length) {
      grid.innerHTML = '';
      empty && empty.classList.remove('hidden');
      return;
    }
    empty && empty.classList.add('hidden');
    grid.innerHTML = list.map(p => this.card(p)).join('');
    // Bind events
    grid.querySelectorAll('.pcard-wish').forEach(btn => btn.addEventListener('click', e => {
      e.stopPropagation();
      wishlist.toggle(parseInt(btn.dataset.id), btn);
    }));
    grid.querySelectorAll('.pcard-qv-btn').forEach(btn => btn.addEventListener('click', () => {
      modal.open(parseInt(btn.dataset.id));
    }));
    grid.querySelectorAll('.pcard-btn').forEach(btn => btn.addEventListener('click', () => {
      const id = parseInt(btn.dataset.id);
      const p = catalogue().find(x => x.id === id);
      if (p && p.sizes.length === 1 && p.colors.length === 1) {
        cart.add(id, p.sizes[0], 0, 1);
      } else {
        modal.open(id);
        ui.toast('Select your size & color.', 'info');
      }
    }));
  },

  init() { this.render(catalogue()); }
};

/* ================================================================
   § FILTER
   ================================================================ */
const filter = {

  apply() {
    let list = [...catalogue()];
    // Category
    if (S.activeCategory) list = list.filter(p => p.category === S.activeCategory);
    // Search
    if (S.searchQuery) {
      const q = S.searchQuery.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    }
    // Sort
    switch (S.activeSort) {
      case 'price-asc':  list.sort((a,b) => a.price - b.price); break;
      case 'price-desc': list.sort((a,b) => b.price - a.price); break;
      case 'newest':     list = list.reverse(); break;
      case 'rating':     list.sort((a,b) => b.rating - a.rating); break;
    }
    const hint = document.getElementById('searchHint');
    if (hint) hint.textContent = S.searchQuery ? `${list.length} result${list.length !== 1 ? 's' : ''}` : '';
    products.render(list);
  },

  setCategory(cat) {
    S.activeCategory = cat;
    document.querySelectorAll('.pill').forEach(p => {
      p.classList.toggle('active', p.dataset.cat === cat);
    });
    this.apply();
    // Scroll to shop
    setTimeout(() => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
  },

  reset() {
    S.activeCategory = '';
    S.activeSort = 'featured';
    S.searchQuery = '';
    document.querySelectorAll('.pill').forEach(p => p.classList.toggle('active', p.dataset.cat === ''));
    const sortSel = document.getElementById('sortSel');
    if (sortSel) sortSel.value = 'featured';
    const si = document.getElementById('searchInput');
    if (si) si.value = '';
    this.apply();
  }
};

/* ================================================================
   § CART
   ================================================================ */
const cart = {

  key(id, size, colorIdx) { return `${id}::${size}::${colorIdx}`; },

  stock(p, size, colorIdx) { return p.stock[`${size}_${colorIdx}`] ?? 0; },

  findIdx(id, size, colorIdx) {
    const k = this.key(id, size, colorIdx);
    return S.cart.findIndex(i => this.key(i.id, i.size, i.colorIdx) === k);
  },

  add(id, size, colorIdx, qty = 1) {
    const p = catalogue().find(x => x.id === id);
    if (!p) return false;
    const avail = this.stock(p, size, colorIdx);
    const idx = this.findIdx(id, size, colorIdx);
    const cur = idx >= 0 ? S.cart[idx].qty : 0;
    if (cur + qty > avail) {
      ui.toast(avail === 0 ? 'Out of stock.' : `Only ${avail - cur} left.`, 'err');
      return false;
    }
    if (idx >= 0) S.cart[idx].qty += qty;
    else S.cart.push({ id, size, colorIdx, qty });
    this.save();
    this.syncUI();
    ui.toast(`${p.name} added to bag.`, 'ok');
    return true;
  },

  updateQty(id, size, colorIdx, delta) {
    const idx = this.findIdx(id, size, colorIdx);
    if (idx < 0) return;
    const p = catalogue().find(x => x.id === id);
    const avail = p ? this.stock(p, size, colorIdx) : 0;
    const nq = S.cart[idx].qty + delta;
    if (nq <= 0) { this.remove(id, size, colorIdx); return; }
    if (nq > avail) { ui.toast(`Only ${avail} available.`, 'err'); return; }
    S.cart[idx].qty = nq;
    this.save();
    this.syncUI();
  },

  remove(id, size, colorIdx) {
    const idx = this.findIdx(id, size, colorIdx);
    if (idx >= 0) { S.cart.splice(idx, 1); this.save(); this.syncUI(); }
    ui.toast('Item removed.', 'info');
  },

  save() { localStorage.setItem('noirCart3', JSON.stringify(S.cart)); },

  load() {
    try { S.cart = JSON.parse(localStorage.getItem('noirCart3') || '[]'); }
    catch { S.cart = []; }
  },

  open() {
    this.renderDrawer();
    document.getElementById('cartDrawer')?.classList.add('open');
    document.getElementById('overlay')?.classList.add('on');
    document.body.style.overflow = 'hidden';
  },

  close() {
    document.getElementById('cartDrawer')?.classList.remove('open');
    document.getElementById('overlay')?.classList.remove('on');
    document.body.style.overflow = '';
  },

  renderDrawer() {
    const body = document.getElementById('cartBody');
    const foot = document.getElementById('cartFoot');
    if (!body) return;
    if (!S.cart.length) {
      body.innerHTML = `<div class="dempty"><div class="dempty-icon">◯</div><p>Your bag is empty</p><a href="#shop" class="btn-outline-sm" onclick="NOIR.cart.close()">Explore</a></div>`;
      foot && foot.classList.add('hidden');
      return;
    }
    const cat = catalogue();
    let total = 0;
    body.innerHTML = S.cart.map(item => {
      const p = cat.find(x => x.id === item.id);
      if (!p) return '';
      const sub = p.price * item.qty;
      total += sub;
      const colorName = p.colorNames[item.colorIdx] || '';
      return `
        <div class="citem">
          <img class="citem-img" src="${p.images[0]}" alt="${p.name}"/>
          <div class="citem-info">
            <p class="citem-brand">${p.brand}</p>
            <h4 class="citem-name">${p.name}</h4>
            <p class="citem-variant">${item.size} · ${colorName}</p>
            <p class="citem-price">$${sub.toLocaleString()}</p>
            <div class="citem-qty">
              <button class="cqbtn" onclick="NOIR.cart.updateQty(${item.id},'${item.size}',${item.colorIdx},-1)">−</button>
              <span class="cqtxt">${item.qty}</span>
              <button class="cqbtn" onclick="NOIR.cart.updateQty(${item.id},'${item.size}',${item.colorIdx},1)">+</button>
            </div>
          </div>
          <button class="citem-del" onclick="NOIR.cart.remove(${item.id},'${item.size}',${item.colorIdx})">✕</button>
        </div>
      `;
    }).join('');
    if (foot) {
      foot.classList.remove('hidden');
      const sub = document.getElementById('cartSub');
      const tot = document.getElementById('cartTot');
      if (sub) sub.textContent = `$${total.toLocaleString()}`;
      if (tot) tot.textContent = `$${total.toLocaleString()}`;
    }
  },

  syncUI() {
    ui.syncBadges();
    this.renderDrawer();
  },

  checkout() {
    if (!S.cart.length) { ui.toast('Your bag is empty.', 'err'); return; }
    if (!S.session) { auth.open('login'); ui.toast('Please sign in to checkout.', 'info'); return; }
    ui.toast('Redirecting to secure checkout…', 'ok');
    setTimeout(() => {
      S.cart = [];
      this.save();
      this.syncUI();
      this.close();
      ui.toast('Order placed! Thank you. 🎉', 'ok');
    }, 2000);
  }
};

/* ================================================================
   § WISHLIST
   ================================================================ */
const wishlist = {

  toggle(id, btn) {
    const inList = S.wishlist.has(id);
    if (inList) {
      S.wishlist.delete(id);
      if (btn) {
        btn.classList.remove('active');
        const path = btn.querySelector('path');
        if (path) path.setAttribute('fill', 'none');
      }
      ui.toast('Removed from wishlist.', 'info');
    } else {
      S.wishlist.add(id);
      if (btn) {
        btn.classList.add('active', 'popping');
        const path = btn.querySelector('path');
        if (path) path.setAttribute('fill', 'currentColor');
        setTimeout(() => btn.classList.remove('popping'), 400);
      }
      ui.toast('Saved to wishlist ♥', 'wish');
    }
    this.save();
    ui.syncBadges();
    this.renderPanel();
    // Sync modal wish btn
    if (S.qvProduct && S.qvProduct.id === id) {
      const wb = document.getElementById('pwish');
      if (wb) {
        wb.classList.toggle('active', !inList);
        const path = wb.querySelector('path');
        if (path) path.setAttribute('fill', !inList ? 'currentColor' : 'none');
      }
    }
  },

  save() { localStorage.setItem('noirWl3', JSON.stringify([...S.wishlist])); },

  load() {
    try { S.wishlist = new Set(JSON.parse(localStorage.getItem('noirWl3') || '[]')); }
    catch { S.wishlist = new Set(); }
  },

  open() {
    this.renderPanel();
    document.getElementById('wlDrawer')?.classList.add('open');
    document.getElementById('overlay')?.classList.add('on');
    document.body.style.overflow = 'hidden';
  },

  close() {
    document.getElementById('wlDrawer')?.classList.remove('open');
    document.getElementById('overlay')?.classList.remove('on');
    document.body.style.overflow = '';
  },

  renderPanel() {
    const body = document.getElementById('wlBody');
    if (!body) return;
    if (!S.wishlist.size) {
      body.innerHTML = `<div class="dempty"><div class="dempty-icon">♡</div><p>Nothing saved yet</p></div>`;
      return;
    }
    const cat = catalogue();
    body.innerHTML = [...S.wishlist].map(id => {
      const p = cat.find(x => x.id === id);
      if (!p) return '';
      return `
        <div class="witem">
          <img src="${p.images[0]}" alt="${p.name}"/>
          <div>
            <p class="pcard-brand">${p.brand}</p>
            <h4 class="witem-name">${p.name}</h4>
            <p class="witem-price">$${p.price.toLocaleString()}</p>
            <div class="witem-actions">
              <button class="btn-gold-sm" onclick="NOIR.modal.open(${id}); NOIR.wishlist.close()">Add to Bag</button>
              <button class="btn-outline-sm" onclick="NOIR.wishlist.toggle(${id}, null)">Remove</button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }
};

/* ================================================================
   § MODAL — product quick view / detail
   ================================================================ */
const modal = {

  open(id) {
    const p = catalogue().find(x => x.id === id);
    if (!p) return;
    S.qvProduct = p;
    S.qvSize = null;
    S.qvColor = null;
    S.qvQty = 1;
    this.render(p);
    document.getElementById('pmodal')?.classList.add('open');
    document.getElementById('overlay')?.classList.add('on');
    document.body.style.overflow = 'hidden';
  },

  close() {
    document.getElementById('pmodal')?.classList.remove('open');
    document.getElementById('overlay')?.classList.remove('on');
    document.body.style.overflow = '';
    S.qvProduct = null;
  },

  render(p) {
    // main img
    const mi = document.getElementById('pmainImg');
    if (mi) mi.src = p.images[0];
    // thumbs
    const tws = document.getElementById('pthumbs');
    if (tws) {
      tws.innerHTML = p.images.map((src, i) => `
        <img class="pthumb ${i===0?'active':''}" src="${src}" data-src="${src}" alt=""/>
      `).join('');
      tws.querySelectorAll('.pthumb').forEach(th => th.addEventListener('click', () => {
        const mainImg = document.getElementById('pmainImg');
        if (mainImg) {
          mainImg.classList.add('fading');
          setTimeout(() => { mainImg.src = th.dataset.src; mainImg.classList.remove('fading'); }, 220);
        }
        tws.querySelectorAll('.pthumb').forEach(t => t.classList.remove('active'));
        th.classList.add('active');
      }));
    }
    // text
    document.getElementById('pbrand').textContent = p.brand;
    document.getElementById('pname').textContent = p.name;
    document.getElementById('pprice').textContent = `$${p.price.toLocaleString()}`;
    const orig = document.getElementById('poriginal');
    if (orig) orig.textContent = p.originalPrice ? `$${p.originalPrice.toLocaleString()}` : '';
    document.getElementById('pdesc').textContent = p.description;
    // artisan
    document.getElementById('partImg').src = p.artisan.img;
    document.getElementById('partName').textContent = p.artisan.name;
    document.getElementById('partLoc').textContent = p.artisan.location;
    // colors
    const sw = document.getElementById('colorSwatches');
    if (sw) {
      sw.innerHTML = p.colors.map((c, i) => `
        <div class="swatch" style="background:${c}" title="${p.colorNames[i]}" data-i="${i}"></div>
      `).join('');
      sw.querySelectorAll('.swatch').forEach(s => s.addEventListener('click', () => {
        S.qvColor = parseInt(s.dataset.i);
        document.getElementById('colorLabel').textContent = p.colorNames[S.qvColor];
        sw.querySelectorAll('.swatch').forEach(x => x.classList.remove('active'));
        s.classList.add('active');
        this.updateStock();
      }));
    }
    // sizes
    const sb = document.getElementById('sizeButtons');
    if (sb) {
      sb.innerHTML = p.sizes.map(sz => `
        <button class="sz-btn" data-sz="${sz}">${sz}</button>
      `).join('');
      sb.querySelectorAll('.sz-btn').forEach(b => b.addEventListener('click', () => {
        S.qvSize = b.dataset.sz;
        document.getElementById('sizeLabel').textContent = S.qvSize;
        sb.querySelectorAll('.sz-btn').forEach(x => x.classList.remove('active'));
        b.classList.add('active');
        this.updateStock();
      }));
    }
    // qty
    document.getElementById('qval').textContent = 1;
    S.qvQty = 1;
    // wishlist btn
    const wb = document.getElementById('pwish');
    const wished = S.wishlist.has(p.id);
    if (wb) {
      wb.classList.toggle('active', wished);
      const path = wb.querySelector('path');
      if (path) path.setAttribute('fill', wished ? 'currentColor' : 'none');
      wb.onclick = () => wishlist.toggle(p.id, wb);
    }
    // stock
    document.getElementById('pstock').textContent = '';
    document.getElementById('pstock').className = 'pstock';
    // add btn
    const addBtn = document.getElementById('addBagBtn');
    if (addBtn) addBtn.disabled = false;
  },

  updateStock() {
    const p = S.qvProduct;
    if (!p || S.qvSize === null || S.qvColor === null) return;
    const avail = cart.stock(p, S.qvSize, S.qvColor);
    const el = document.getElementById('pstock');
    if (!el) return;
    el.className = 'pstock';
    if (avail === 0)    { el.classList.add('out'); el.textContent = '✕ Out of stock'; }
    else if (avail <= 3){ el.classList.add('low'); el.textContent = `⚠ Only ${avail} left`; }
    else                { el.classList.add('in');  el.textContent = `✓ In stock (${avail})`; }
    const addBtn = document.getElementById('addBagBtn');
    if (addBtn) addBtn.disabled = avail === 0;
  },

  addToBag() {
    if (!S.qvProduct) return;
    if (S.qvSize === null)  { ui.toast('Please select a size.', 'err');  return; }
    if (S.qvColor === null) { ui.toast('Please select a color.', 'err'); return; }
    const ok = cart.add(S.qvProduct.id, S.qvSize, S.qvColor, S.qvQty);
    if (ok) this.close();
  }
};

/* ================================================================
   § AUTH
   ================================================================ */
const auth = {

  load() {
    try { S.session = JSON.parse(localStorage.getItem('noirSession3') || 'null'); }
    catch { S.session = null; }
    this.applySession();
  },

  save(session) {
    S.session = session;
    localStorage.setItem('noirSession3', JSON.stringify(session));
    this.applySession();
  },

  applySession() {
    const btn = document.getElementById('authBtn');
    const dashNav = document.getElementById('dashNav');
    if (S.session) {
      if (btn) { btn.textContent = S.session.name.split(' ')[0]; btn.classList.add('logged'); }
      if (dashNav) dashNav.classList.toggle('hidden', S.session.role !== 'artisan');
    } else {
      if (btn) { btn.textContent = 'Enter'; btn.classList.remove('logged'); }
      if (dashNav) dashNav.classList.add('hidden');
    }
  },

  open(tab = 'login') {
    document.getElementById('amodal')?.classList.add('open');
    document.getElementById('overlay')?.classList.add('on');
    document.body.style.overflow = 'hidden';
    this.tab(tab);
  },

  close() {
    document.getElementById('amodal')?.classList.remove('open');
    document.getElementById('overlay')?.classList.remove('on');
    document.body.style.overflow = '';
  },

  tab(t) {
    document.getElementById('loginWrap')?.classList.toggle('hidden', t !== 'login');
    document.getElementById('signupWrap')?.classList.toggle('hidden', t !== 'signup');
    document.getElementById('tLogin')?.classList.toggle('active', t === 'login');
    document.getElementById('tSignup')?.classList.toggle('active', t === 'signup');
  },

  role(r) {
    S.pendingRole = r;
    document.getElementById('roleBuyer')?.classList.toggle('active', r === 'buyer');
    document.getElementById('roleArtisan')?.classList.toggle('active', r === 'artisan');
    document.getElementById('artExtra')?.classList.toggle('hidden', r !== 'artisan');
  },

  handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('lEmail')?.value.trim();
    const pass  = document.getElementById('lPass')?.value;
    const users = JSON.parse(localStorage.getItem('noirUsers3') || '[]');
    const user  = users.find(u => u.email === email && u.pass === pass);
    if (!user) { ui.toast('Invalid email or password.', 'err'); return; }
    this.save({ name: user.name, email: user.email, role: user.role });
    this.close();
    ui.toast(`Welcome back, ${user.name.split(' ')[0]}.`, 'ok');
  },

  handleSignup(e) {
    e.preventDefault();
    const name  = document.getElementById('sName')?.value.trim();
    const email = document.getElementById('sEmail')?.value.trim();
    const pass  = document.getElementById('sPass')?.value;
    const role  = S.pendingRole;
    const brand = document.getElementById('sBrand')?.value.trim();
    if (!name || !email || !pass) { ui.toast('Please fill all fields.', 'err'); return; }
    const users = JSON.parse(localStorage.getItem('noirUsers3') || '[]');
    if (users.find(u => u.email === email)) { ui.toast('Email already registered.', 'err'); return; }
    users.push({ name, email, pass, role, brand });
    localStorage.setItem('noirUsers3', JSON.stringify(users));
    this.save({ name, email, role });
    this.close();
    ui.toast(`Welcome to NOIR, ${name.split(' ')[0]}.`, 'ok');
    if (role === 'artisan') setTimeout(() => ui.toast('Your Studio dashboard is ready.', 'info'), 1200);
  }
};

/* ================================================================
   § ARTISAN MODULE
   ================================================================ */
const artisan = {

  loadProducts() {
    try { S.artisanProducts = JSON.parse(localStorage.getItem('noirAP3') || '[]'); }
    catch { S.artisanProducts = []; }
  },

  saveProducts() { localStorage.setItem('noirAP3', JSON.stringify(S.artisanProducts)); },

  openApplication() {
    document.getElementById('artmodal')?.classList.add('open');
    document.getElementById('overlay')?.classList.add('on');
    document.body.style.overflow = 'hidden';
  },

  closeApplication() {
    document.getElementById('artmodal')?.classList.remove('open');
    document.getElementById('overlay')?.classList.remove('on');
    document.body.style.overflow = '';
    document.getElementById('artisanForm')?.reset();
  },

  submitApplication(e) {
    e.preventDefault();
    const app = {
      id: Date.now(),
      brand:    document.getElementById('aBrand')?.value.trim(),
      location: document.getElementById('aLocation')?.value.trim(),
      portfolio:document.getElementById('aPortfolio')?.value.trim(),
      email:    document.getElementById('aEmail')?.value.trim(),
      desc:     document.getElementById('aDesc')?.value.trim(),
      capacity: document.getElementById('aCap')?.value,
      status: 'pending', submittedAt: new Date().toISOString()
    };
    const apps = JSON.parse(localStorage.getItem('noirApps3') || '[]');
    apps.push(app);
    localStorage.setItem('noirApps3', JSON.stringify(apps));
    this.closeApplication();
    ui.toast('Application submitted! We\'ll be in touch within 5–7 days.', 'ok');
  },

  showDashboard() {
    if (!S.session || S.session.role !== 'artisan') { ui.toast('Dashboard is for artisans only.', 'err'); return; }
    document.getElementById('dashboard')?.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    this.refreshDashboard();
  },

  hideDashboard() {
    document.getElementById('dashboard')?.classList.add('hidden');
    document.body.style.overflow = '';
  },

  refreshDashboard() {
    const welcome = document.getElementById('dashWelcome');
    if (welcome && S.session) welcome.textContent = `Welcome, ${S.session.name}`;
    // KPIs
    const np = S.artisanProducts.length;
    const el = id => document.getElementById(id);
    if (el('kpiRev'))   el('kpiRev').textContent   = `$${(np * 1240 + 3600).toLocaleString()}`;
    if (el('kpiProds')) el('kpiProds').textContent  = np;
    if (el('kpiOrds'))  el('kpiOrds').textContent   = np * 8 + 14;
    // Activity
    const activity = [
      { order:'#NR-8821', prod:'Silk Shirt — M / Cream',            amt:'$560',   st:'shipped' },
      { order:'#NR-8820', prod:'Cashmere Sweater — L / Noir',       amt:'$680',   st:'processing' },
      { order:'#NR-8819', prod:'Leather Tote — One Size / Black',   amt:'$720',   st:'shipped' },
      { order:'#NR-8817', prod:'Oversized Blazer — S / Ivory',      amt:'$890',   st:'pending' },
      { order:'#NR-8815', prod:'Vintage Watch — One Size / Gold',   amt:'$2,890', st:'shipped' },
    ];
    const da = el('dActivity');
    if (da) da.innerHTML = activity.map(a => `
      <div class="arow">
        <div><strong>${a.order}</strong><div class="arow-sub">${a.prod}</div></div>
        <span style="color:var(--mist);font-size:0.8rem">2 hrs ago</span>
        <span style="color:var(--gold);font-family:var(--mono)">${a.amt}</span>
        <span class="astatus ${a.st}">${a.st}</span>
      </div>
    `).join('');
    this.renderDashProducts();
    this.renderDashOrders();
  },

  renderDashProducts() {
    const grid = document.getElementById('dpGrid');
    if (!grid) return;
    if (!S.artisanProducts.length) {
      grid.innerHTML = `<div class="dp-empty"><p>No products yet.</p><span>Add your first product above.</span></div>`;
      return;
    }
    grid.innerHTML = S.artisanProducts.map(p => `
      <div class="dp-card">
        <img src="${p.images[0]}" alt="${p.name}"/>
        <div class="dp-info">
          <p class="pcard-brand">${p.brand}</p>
          <h4 class="dp-name">${p.name}</h4>
          <p class="dp-price">$${p.price.toLocaleString()}</p>
          <div class="dp-actions">
            <button class="dp-edit" onclick="NOIR.artisan.editProduct(${p.id})">Edit</button>
            <button class="dp-del"  onclick="NOIR.artisan.deleteProduct(${p.id})">Delete</button>
          </div>
        </div>
      </div>
    `).join('');
  },

  renderDashOrders() {
    const list = document.getElementById('ordersList');
    if (!list) return;
    const orders = [
      { id:'#NR-8821', cust:'Élise Martin',     prod:'Silk Shirt',      amt:'$560',   st:'shipped',    date:'Feb 17, 2026' },
      { id:'#NR-8820', cust:'Kenji Watanabe',   prod:'Cashmere Sweater',amt:'$680',   st:'processing', date:'Feb 17, 2026' },
      { id:'#NR-8819', cust:'Ana Lima',         prod:'Leather Tote',    amt:'$720',   st:'shipped',    date:'Feb 16, 2026' },
      { id:'#NR-8817', cust:"James O'Brien",    prod:'Oversized Blazer',amt:'$890',   st:'pending',    date:'Feb 16, 2026' },
      { id:'#NR-8815', cust:'Priya Singh',      prod:'Vintage Watch',   amt:'$2,890', st:'shipped',    date:'Feb 15, 2026' },
    ];
    list.innerHTML = `
      <div class="orow head">
        <span>Order</span><span class="ocust">Customer</span><span>Product</span><span class="oamt">Amount</span><span>Status</span>
      </div>
      ${orders.map(o => `
        <div class="orow">
          <span class="oid">${o.id}</span>
          <span class="ocust" style="color:var(--mist)">${o.cust}</span>
          <span>${o.prod}</span>
          <span class="oamt">${o.amt}</span>
          <span class="astatus ${o.st}">${o.st}</span>
        </div>
      `).join('')}
    `;
  },

  openAddForm() {
    document.getElementById('dpform')?.classList.remove('hidden');
    document.getElementById('dpformTitle').textContent = 'Add Product';
    document.getElementById('editId').value = '';
    ['pName','pBrand','pImg1','pImg2','pSizes','pColors','pDesc'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });
    document.getElementById('pCat').value = 'Clothing';
    document.getElementById('pPrice').value = '';
    document.getElementById('pBadge').value = '';
  },

  editProduct(id) {
    const p = S.artisanProducts.find(x => x.id === id);
    if (!p) return;
    document.getElementById('dpform')?.classList.remove('hidden');
    document.getElementById('dpformTitle').textContent = 'Edit Product';
    document.getElementById('editId').value = id;
    document.getElementById('pName').value  = p.name;
    document.getElementById('pBrand').value = p.brand;
    document.getElementById('pCat').value   = p.category;
    document.getElementById('pPrice').value = p.price;
    document.getElementById('pBadge').value = p.badge || '';
    document.getElementById('pImg1').value  = p.images[0] || '';
    document.getElementById('pImg2').value  = p.images[1] || '';
    document.getElementById('pSizes').value = p.sizes.join(', ');
    document.getElementById('pColors').value= p.colorNames.join(', ');
    document.getElementById('pDesc').value  = p.description;
  },

  saveProduct() {
    const editId  = document.getElementById('editId').value;
    const name    = document.getElementById('pName').value.trim();
    const brand   = document.getElementById('pBrand').value.trim() || 'ARTISAN';
    const category= document.getElementById('pCat').value;
    const price   = Number(document.getElementById('pPrice').value);
    const badge   = document.getElementById('pBadge').value || null;
    const img1    = document.getElementById('pImg1').value.trim();
    const img2    = document.getElementById('pImg2').value.trim();
    const desc    = document.getElementById('pDesc').value.trim();
    const sizesRaw= document.getElementById('pSizes').value;
    const colRaw  = document.getElementById('pColors').value;
    if (!name || !price || !img1) { ui.toast('Please fill required fields.', 'err'); return; }
    const sizes  = sizesRaw ? sizesRaw.split(',').map(s => s.trim()).filter(Boolean) : ['One Size'];
    const colorNames = colRaw ? colRaw.split(',').map(c => c.trim()).filter(Boolean) : ['Default'];
    const pal = ['#1A1A1A','#F5F0E8','#8B6F52','#4A3728','#C8A882','#2C4A5C','#BEB5A6'];
    const colors = colorNames.map((_, i) => pal[i % pal.length]);
    const stock = {};
    sizes.forEach(sz => colorNames.forEach((_, ci) => { stock[`${sz}_${ci}`] = 10; }));
    const artisan = S.session
      ? { name: S.session.name, location: 'My Studio', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80' }
      : { name: 'NOIR Artisan', location: 'Unknown', img: '' };
    if (editId) {
      const idx = S.artisanProducts.findIndex(x => x.id === Number(editId));
      if (idx >= 0) Object.assign(S.artisanProducts[idx], { name, brand, category, price, badge, description: desc, images: [img1, img2].filter(Boolean), sizes, colors, colorNames, stock, artisan, rating: 5, reviews: 0 });
      ui.toast('Product updated.', 'ok');
    } else {
      S.artisanProducts.push({ id: Date.now(), name, brand, category, price, originalPrice: null, badge, description: desc, images: [img1, img2].filter(Boolean), sizes, colors, colorNames, stock, artisan, rating: 5, reviews: 0 });
      ui.toast('Product added!', 'ok');
    }
    this.saveProducts();
    document.getElementById('dpform')?.classList.add('hidden');
    this.renderDashProducts();
    this.refreshDashboard();
    filter.apply();
  },

  deleteProduct(id) {
    S.artisanProducts = S.artisanProducts.filter(x => x.id !== id);
    this.saveProducts();
    this.renderDashProducts();
    this.refreshDashboard();
    filter.apply();
    ui.toast('Product deleted.', 'info');
  },

  switchPanel(panelId) {
    document.querySelectorAll('.dpanel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.dlink').forEach(l => l.classList.remove('active'));
    document.getElementById(`panel${panelId.charAt(0).toUpperCase() + panelId.slice(1)}`)?.classList.add('active');
    document.querySelector(`.dlink[data-panel="${panelId}"]`)?.classList.add('active');
  }
};

/* ================================================================
   § INIT — wire everything together
   ================================================================ */
function init() {

  // Load persisted state
  cart.load();
  wishlist.load();
  artisan.loadProducts();
  auth.load();

  // Render
  products.init();
  filter.apply();
  ui.init();
  ui.syncBadges();

  /* ---- Navigation events ---- */
  document.getElementById('cartToggle')?.addEventListener('click', () => cart.open());
  document.getElementById('wishlistToggle')?.addEventListener('click', () => wishlist.open());
  document.getElementById('cartClose')?.addEventListener('click', () => cart.close());
  document.getElementById('wlClose')?.addEventListener('click', () => wishlist.close());
  document.getElementById('checkoutBtn')?.addEventListener('click', () => cart.checkout());

  // Auth
  document.getElementById('authBtn')?.addEventListener('click', () => {
    if (S.session) auth.open('login'); else auth.open('login');
  });
  document.getElementById('authClose')?.addEventListener('click', () => auth.close());
  document.getElementById('loginForm')?.addEventListener('submit', e => auth.handleLogin(e));
  document.getElementById('signupForm')?.addEventListener('submit', e => auth.handleSignup(e));

  // Product modal
  document.getElementById('pmodalClose')?.addEventListener('click', () => modal.close());
  document.getElementById('addBagBtn')?.addEventListener('click', () => modal.addToBag());
  document.getElementById('qminus')?.addEventListener('click', () => {
    if (S.qvQty > 1) { S.qvQty--; document.getElementById('qval').textContent = S.qvQty; }
  });
  document.getElementById('qplus')?.addEventListener('click', () => {
    S.qvQty++;
    document.getElementById('qval').textContent = S.qvQty;
  });

  // Artisan application
  document.getElementById('heroArtisanBtn')?.addEventListener('click', () => artisan.openApplication());
  document.getElementById('artmodalClose')?.addEventListener('click', () => artisan.closeApplication());
  document.getElementById('fArtisanLink')?.addEventListener('click', e => { e.preventDefault(); artisan.openApplication(); });
  document.getElementById('artisanForm')?.addEventListener('submit', e => artisan.submitApplication(e));

  // Dashboard
  document.getElementById('dashNavLink')?.addEventListener('click', e => { e.preventDefault(); artisan.showDashboard(); });
  document.getElementById('dashBack')?.addEventListener('click', () => artisan.hideDashboard());
  document.querySelectorAll('.dlink').forEach(btn => btn.addEventListener('click', () => artisan.switchPanel(btn.dataset.panel)));
  document.getElementById('addProdBtn')?.addEventListener('click', () => artisan.openAddForm());
  document.getElementById('saveProdBtn')?.addEventListener('click', () => artisan.saveProduct());
  document.getElementById('cancelProdBtn')?.addEventListener('click', () => document.getElementById('dpform')?.classList.add('hidden'));

  // Overlay close
  document.getElementById('overlay')?.addEventListener('click', () => {
    cart.close();
    wishlist.close();
    modal.close();
    auth.close();
    artisan.closeApplication();
  });

  // Filter pills
  document.querySelectorAll('.pill').forEach(p => p.addEventListener('click', () => filter.setCategory(p.dataset.cat)));

  // Sort
  document.getElementById('sortSel')?.addEventListener('change', e => {
    S.activeSort = e.target.value;
    filter.apply();
  });

  // Collection cards → filter
  document.querySelectorAll('.col-card').forEach(c => c.addEventListener('click', () => filter.setCategory(c.dataset.cat)));

  // Search
  const searchToggle = document.getElementById('searchToggle');
  const searchDrop   = document.getElementById('searchDrop');
  const searchInput  = document.getElementById('searchInput');
  searchToggle?.addEventListener('click', () => {
    searchDrop?.classList.toggle('open');
    if (searchDrop?.classList.contains('open')) searchInput?.focus();
  });
  searchInput?.addEventListener('input', e => {
    S.searchQuery = e.target.value.trim();
    filter.apply();
    if (S.searchQuery) document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // Newsletter
  document.getElementById('nlForm')?.addEventListener('submit', e => {
    e.preventDefault();
    e.target.reset();
    ui.toast('You\'re in. Watch your inbox.', 'ok');
  });

  // Smooth scroll for hero CTA
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Console branding
  console.log(
    '%cNOIR', 'font-family:Georgia,serif;font-size:48px;color:#C6A96B;font-weight:300;letter-spacing:0.1em;',
    '\n%cFashion Beyond Form — v3.0', 'color:#6B6860;font-size:13px;font-style:italic;'
  );
}

// ---- Expose public API ----
W.NOIR = { cart, wishlist, filter, modal, auth, artisan, ui };
W.NOIR.resetFilter = filter.reset.bind(filter);

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();

})(window);