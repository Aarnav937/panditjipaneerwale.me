import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Minus, Plus, Search, ShoppingBag, Store, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useWishlist } from '../../context/WishlistContext';
import { useMediaQuery } from '../../lib/useMediaQuery';
import { formatAed, getSaleInfo } from '../../lib/pricing';
import { directMatches, loadTreeModule, treeThumb } from '../../lib/christmasTree';

const NIGHT = '#050404';
const GOLD_BUTTON = 'bg-gradient-to-b from-[#ffd98a] to-[#e9a93a] text-[#3a0a14]';

/** What stands around the two titles the light writes. */
const TITLES = {
  english: { above: 'Panditji wishes you a', below: 'Pandit Ji Paneer Wale, Abu Dhabi' },
  hindi: { above: 'पंडित जी की ओर से', below: 'पंडित जी पनीर वाले, अबू धाबी', lang: 'hi' },
};
const HINDI_FONT = '"Tiro Devanagari Hindi", "Kohinoor Devanagari", "Noto Serif Devanagari", "Nirmala UI", serif';
/** Only the letters we need, a few kilobytes. Without it the phone's own Hindi letters are used. */
function loadHindiFont() {
  if (document.getElementById('hindi-title-font')) return;
  const link = document.createElement('link'), letters = [...new Set(TITLES.hindi.above + TITLES.hindi.below)].join('');
  link.id = 'hindi-title-font'; link.rel = 'stylesheet';
  link.href = `https://fonts.googleapis.com/css2?family=Tiro+Devanagari+Hindi&text=${encodeURIComponent(letters)}&display=swap`;
  // fetched now, so that the letters do not change shape in the middle of the title
  link.onload = () => document.fonts?.load(`400 24px "Tiro Devanagari Hindi"`, letters).catch(() => {});
  document.head.appendChild(link);
}

/** One letter after the other, as if the light had just passed. Hindi letters hang on one line, so there it is word by word. */
const LitLine = ({ text, className, lang, style }) => (
  <p className={className} aria-label={text} lang={lang} style={style}>
    {text.split(' ').map((word, w, words) => (
      <span key={word + w} aria-hidden="true" className="inline-block whitespace-pre">
        {(lang ? [word] : [...word]).map((letter, i) => (
          <motion.span
            key={i}
            className="inline-block"
            initial={{ opacity: 0, y: 12, scale: 1.12 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.5, delay: (words.slice(0, w).join(' ').length + i) * 0.075, ease: [0.16, 1, 0.3, 1] }}
          >
            {letter}
          </motion.span>
        ))}
        {w < words.length - 1 ? ' ' : ''}
      </span>
    ))}
  </p>
);

const BULBS = Array.from({ length: 9 }, (_, i) => { const k = i / 8; return { x: 14 + k * 272, y: 16 + Math.sin(k * Math.PI) * 26 + Math.sin(k * Math.PI * 4) * 3, color: ['#ff6a55', '#ffd27a', '#7fe0a0'][i % 3] }; });
/** A string of lights that comes on bulb by bulb. It also creeps on by itself, so a slow connection never looks stuck. */
const LoadingLights = ({ progress }) => {
  const [creep, setCreep] = useState(0);
  useEffect(() => {
    const began = Date.now(), timer = setInterval(() => setCreep(0.92 * (1 - Math.exp(-(Date.now() - began) / 4500))), 200);
    return () => clearInterval(timer);
  }, []);
  const lit = Math.max(progress >= 1 ? 1 : 0, creep, progress * 0.6) * BULBS.length;
  return (
    <svg viewBox="0 0 300 72" className="mx-auto w-[min(20rem,80vw)] overflow-visible" aria-hidden="true">
      <polyline points={BULBS.map((b) => `${b.x},${b.y}`).join(' ')} fill="none" stroke="#3d5a3f" strokeWidth="2" strokeLinejoin="round" />
      {BULBS.map((b, i) => (
        <g key={b.x} style={{ opacity: i < lit ? 1 : 0.16, transition: 'opacity .45s ease-out' }}>
          <circle cx={b.x} cy={b.y + 10} r="17" fill={b.color} opacity=".2" />
          <rect x={b.x - 2.5} y={b.y - 1} width="5" height="6" rx="1" fill="#6b7f63" />
          <ellipse cx={b.x} cy={b.y + 11} rx="5" ry="7.5" fill={b.color} />
        </g>
      ))}
    </svg>
  );
};

const Picture = ({ product, className }) => {
  const [src, setSrc] = useState(() => treeThumb(product.id));
  return <img src={src} alt="" loading="lazy" draggable="false" className={className} onError={() => { if (product.image && src !== product.image) setSrc(product.image); }} />;
};

const Stepper = ({ name, quantity, onChange, small }) => (
  <div className={`flex items-center justify-between rounded-2xl bg-[#5b0f1f] text-white ${small ? 'h-11' : 'h-12'}`}>
    <button type="button" onClick={() => onChange(quantity - 1)} className="grid h-full w-11 place-items-center" aria-label={`Remove one ${name}`}><Minus className="h-4 w-4" /></button>
    <span className="min-w-6 text-center text-base font-extrabold tabular-nums" aria-live="polite">{quantity}</span>
    <button type="button" onClick={() => onChange(quantity + 1)} className="grid h-full w-11 place-items-center" aria-label={`Add one more ${name}`}><Plus className="h-4 w-4" /></button>
  </div>
);

const ChristmasShop = ({
  products, filteredProducts: loosely, categories, selectedCategory, onSelectCategory, searchQuery, onSearch,
  cartItems, cartCount, cartTotal, addToCart, updateQuantity, onOpenCart, onViewDetails, onLeave, onFail,
}) => {
  const { t } = useLanguage();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const wide = useMediaQuery('(min-width: 768px)');
  const [stage, setStage] = useState('loading');
  const [progress, setProgress] = useState(0);
  const [title, setTitle] = useState(null);
  const [skipping, setSkipping] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const box = useRef(null), tree = useRef(null), bag = useRef(null), sheet = useRef(null), dock = useRef(null), hung = useRef('');
  const latest = useRef({});
  latest.current = { products, onFail };

  const selected = useMemo(() => products.find((p) => p.id === selectedId) || null, [products, selectedId]);
  // The shop's search also forgives typing mistakes. On the tree, real matches push those far-fetched ones aside.
  const filteredProducts = useMemo(() => directMatches(loosely, searchQuery), [loosely, searchQuery]);
  const quantityOf = (id) => cartItems.find((item) => item.id === id)?.quantity || 0;
  const filtering = Boolean(searchQuery) || selectedCategory !== 'All';
  const shopping = stage === 'shop';

  // ---- the tree
  useEffect(() => {
    let cancelled = false, mounted = null;
    const before = document.body.style.background;
    document.body.style.background = NIGHT;
    loadHindiFont();
    const start = setTimeout(async () => {
      try {
        const { mountTree } = await loadTreeModule();
        if (cancelled) return;
        const ids = latest.current.products.map((p) => p.id);
        hung.current = [...ids].sort((a, b) => a - b).join();
        mounted = await mountTree(box.current, {
          ids,
          onProgress: (k) => { if (!cancelled) setProgress(k); },
          onPick: (id) => { if (!cancelled) setSelectedId(id); },
          onLost: () => { if (!cancelled) latest.current.onFail(); },
          onStage: (s) => {
            if (cancelled) return;
            const place = TITLES[s] && tree.current?.writing(s === 'english' ? 0 : 1);
            setTitle(place ? { ...TITLES[s], ...place, key: s } : null);
            setStage(s);
          },
        });
        if (cancelled) { mounted?.dispose(); return; }
        tree.current = mounted;
        await mounted.intro();
      } catch (error) {
        console.error('The Christmas tree could not be shown', error);
        if (!cancelled) latest.current.onFail();
      }
    }, 0);
    return () => {
      cancelled = true;
      clearTimeout(start);
      document.body.style.background = before;
      mounted?.dispose();
      tree.current = null;
    };
  }, []);

  // ---- what hangs on it follows search and categories
  const ids = useMemo(() => filteredProducts.map((p) => p.id), [filteredProducts]);
  useEffect(() => {
    if (!shopping) return undefined;
    const key = [...ids].sort((a, b) => a - b).join();
    if (key === hung.current) return undefined;
    const timer = setTimeout(() => {
      hung.current = key;
      setSelectedId(null);
      tree.current?.show(ids);
    }, 320);
    return () => clearTimeout(timer);
  }, [ids, shopping]);

  // ---- keep the looked-at pack in the free part of the screen
  useEffect(() => {
    if (!shopping) return undefined;
    const fit = () => {
      const card = selected ? sheet.current : null;
      if (wide) tree.current?.insets(card ? 0 : (dock.current?.offsetHeight || 0) * 0.5, 0, card ? card.offsetWidth + 24 : 0);
      else tree.current?.insets(card ? card.offsetHeight + 12 : (dock.current?.offsetHeight || 0) * 0.8, 56);
    };
    fit();
    const watch = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(fit);
    [sheet.current, dock.current].forEach((el) => el && watch?.observe(el));
    return () => watch?.disconnect();
  }, [shopping, selected, wide, filtering]);

  // turning the phone moves what the light has written: the words around it follow
  useEffect(() => {
    if (!title) return undefined;
    let timer;
    const follow = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const place = tree.current?.writing(title.key === 'english' ? 0 : 1);
        if (place) setTitle((now) => (now ? { ...now, ...place } : now));
      }, 160);
    };
    window.addEventListener('resize', follow);
    return () => { clearTimeout(timer); window.removeEventListener('resize', follow); };
  }, [title]);

  /** A dip to black, so that leaving the film early is a cut and not a jolt. */
  const skip = useCallback(() => {
    setSkipping(true);
    setTimeout(() => { tree.current?.skip(); setSkipping(false); }, 420);
  }, []);
  const close = useCallback(() => { setSelectedId(null); tree.current?.home(); }, []);
  const open = useCallback((product) => { setSelectedId(product.id); if (!tree.current?.focus(product.id)) tree.current?.home(); }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape' || document.querySelector('[role="dialog"]')) return;
      if (!shopping) skip(); else if (selectedId != null) close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [shopping, selectedId, close, skip]);

  /** The pack leaves the tree and drops into the bag. */
  const add = (product, from) => {
    addToCart(product);
    const to = bag.current?.getBoundingClientRect();
    if (!to || !box.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const spot = selectedId === product.id ? tree.current?.spot() : null;
    const r = from?.getBoundingClientRect(), x = spot?.x ?? (r ? r.left + r.width / 2 : window.innerWidth / 2), y = spot?.y ?? (r ? r.top : window.innerHeight / 2);
    const img = document.createElement('img'), size = spot ? 150 : 72;
    img.src = treeThumb(product.id); img.alt = '';
    Object.assign(img.style, { position: 'fixed', left: `${x - size / 2}px`, top: `${y - size / 2}px`, width: `${size}px`, height: `${size}px`, objectFit: 'contain', zIndex: 78, pointerEvents: 'none', filter: 'drop-shadow(0 8px 16px rgba(0,0,0,.5))' });
    box.current.parentElement.appendChild(img);
    const dx = to.left + to.width / 2 - x, dy = to.top + to.height / 2 - y;
    const flight = img.animate([
      { transform: 'translate(0,0) scale(1) rotate(0deg)', easing: 'cubic-bezier(.3,0,.6,1)' },
      { transform: `translate(${dx * 0.35}px, ${dy * 0.35 - 70}px) scale(.8) rotate(-14deg)`, offset: 0.45, easing: 'cubic-bezier(.4,0,.9,.6)' },
      { transform: `translate(${dx}px, ${dy}px) scale(.12) rotate(24deg)`, opacity: 0.9 },
    ], { duration: 720 });
    const land = () => { img.remove(); bag.current?.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.16)' }, { transform: 'scale(1)' }], { duration: 320, easing: 'ease-out' }); };
    flight.onfinish = land; flight.oncancel = land;
  };

  const sale = selected ? getSaleInfo(selected) : null;
  const inStock = selected && selected.is_available !== false && (selected.stock_quantity === undefined || selected.stock_quantity === null || selected.stock_quantity > 0);

  return (
    <div className="fixed inset-0 z-[75] overflow-hidden font-sans text-[#fbeed3]" style={{ background: NIGHT }}>
      <div ref={box} className="absolute inset-0" style={{ touchAction: 'none' }} role="img" aria-label="Christmas tree with our products hanging on it. Use search or the categories below to shop without the tree." />

      {/* Before the show */}
      <AnimatePresence>
        {stage === 'loading' && (
          <motion.div exit={{ opacity: 0 }} transition={{ duration: 1.8, ease: 'easeInOut' }} className="absolute inset-0 z-10 grid place-content-center gap-5 px-8 text-center" style={{ background: NIGHT }}>
            <p className="font-display text-2xl font-bold" role="status">Lighting Panditji's tree</p>
            <LoadingLights progress={progress} />
            <button type="button" onClick={onLeave} className="min-h-11 text-sm font-semibold text-[#fbeed3]/75 underline underline-offset-4">Go to the regular shop</button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* The film: black bars that open when the shop does, and the words around what the light writes */}
      {['top', 'bottom'].map((side) => (
        <motion.div key={side} aria-hidden="true" initial={false} animate={{ y: shopping ? (side === 'top' ? '-100%' : '100%') : 0 }} transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1] }}
          className={`pointer-events-none absolute inset-x-0 h-[7.5vh] bg-black md:h-[10vh] ${side === 'top' ? 'top-0' : 'bottom-0'}`} />
      ))}
      <AnimatePresence>
        {title && (
          <motion.div key={title.key} exit={{ opacity: 0 }} transition={{ duration: 1.3, ease: 'easeInOut' }} className="pointer-events-none absolute inset-0 text-center">
            <div className="absolute inset-x-0 -translate-y-full px-5 pb-3" style={{ top: title.top }}>
              <LitLine text={title.above} lang={title.lang} style={{ textShadow: '0 1px 18px rgba(0,0,0,.85)', ...(title.lang && { fontFamily: HINDI_FONT, fontWeight: 400 }) }} className="font-display text-[clamp(1.6rem,6vw,2.7rem)] font-bold leading-tight text-[#ffe7b3]" />
            </div>
            <motion.p lang={title.lang} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.6, delay: title.lang ? 5.4 : 5.1 }} className="absolute inset-x-0 px-5 pt-4 text-[clamp(1rem,2.4vw,1.25rem)] font-semibold text-[#fbeed3]" style={{ top: title.bottom, textShadow: '0 1px 12px #000', ...(title.lang && { fontFamily: HINDI_FONT, fontWeight: 400 }) }}>
              {title.below}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
      {!shopping && stage !== 'loading' && (
        <motion.button type="button" onClick={skip} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.5 }} className="absolute bottom-[max(.6rem,env(safe-area-inset-bottom))] right-3 min-h-11 rounded-full bg-black/60 px-5 text-sm font-semibold text-[#fbeed3] ring-1 ring-white/20 hover:bg-white/10">Skip to the shop</motion.button>
      )}
      <div aria-hidden="true" className={`pointer-events-none absolute inset-0 bg-black transition-opacity ease-in-out ${skipping ? 'opacity-100 duration-[380ms]' : 'opacity-0 duration-1000'}`} />

      {shopping && (
        <>
          <motion.header initial={{ y: -70, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: 'spring', damping: 24, stiffness: 220 }} className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-3 px-3 pt-[max(.75rem,env(safe-area-inset-top))] sm:px-5">
            <button type="button" onClick={onLeave} className="pointer-events-auto flex h-11 items-center gap-2 rounded-full bg-black/45 px-4 text-sm font-semibold ring-1 ring-white/20 backdrop-blur-md hover:bg-black/60">
              <Store className="h-4 w-4 text-[#ffc968]" /><span>Regular shop</span>
            </button>
            <button ref={bag} type="button" onClick={onOpenCart} className={`pointer-events-auto flex h-11 items-center gap-2.5 rounded-full px-4 text-sm font-extrabold shadow-lg shadow-black/40 ${GOLD_BUTTON}`} aria-label={`Open your bag, ${cartCount} items, AED ${formatAed(cartTotal)}`}>
              <ShoppingBag className="h-[1.1rem] w-[1.1rem]" />
              {cartCount > 0 ? <span className="tabular-nums">{cartCount} · AED {formatAed(cartTotal)}</span> : <span>Bag</span>}
            </button>
          </motion.header>

          {/* Search, categories and what they find */}
          <AnimatePresence initial={false}>
            {!selected && (
              <motion.div key="dock" ref={dock} initial={{ y: 160, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 160, opacity: 0 }} transition={{ type: 'spring', damping: 28, stiffness: 240 }} className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent pb-[max(.75rem,env(safe-area-inset-bottom))] pt-10 [@media(max-height:480px)]:pt-2`}>
                <div className="mx-auto max-w-4xl space-y-3 [@media(max-height:480px)]:space-y-1.5">
                  {filtering ? (
                    filteredProducts.length ? (
                      <ul className="no-scrollbar flex snap-x gap-2.5 overflow-x-auto px-3 sm:px-5" aria-label="Products found">
                        {filteredProducts.map((product) => {
                          const quantity = quantityOf(product.id);
                          return (
                            <li key={product.id} className="flex w-[8.6rem] shrink-0 snap-start flex-col rounded-2xl bg-[#fff8ea] p-2 text-[#2a1510]">
                              <button type="button" onClick={() => open(product)} className="flex flex-1 flex-col text-left" aria-label={`Show ${product.name} on the tree, AED ${formatAed(product.price)}`}>
                                <Picture product={product} className="mx-auto h-[4.6rem] w-full object-contain [@media(max-height:480px)]:h-9" />
                                <span className="mt-1.5 line-clamp-2 min-h-[2.1rem] text-[.8rem] font-semibold leading-tight">{product.name}</span>
                                <span className="mb-1.5 mt-0.5 text-sm font-extrabold tabular-nums">AED {formatAed(product.price)}</span>
                              </button>
                              {quantity ? <Stepper small name={product.name} quantity={quantity} onChange={(q) => updateQuantity(product.id, q)} />
                                : <button type="button" onClick={(e) => add(product, e.currentTarget)} className={`h-11 rounded-2xl text-sm font-extrabold ${GOLD_BUTTON}`} aria-label={`Add ${product.name} to bag`}>Add</button>}
                            </li>
                          );
                        })}
                      </ul>
                    ) : <p className="px-5 text-center text-sm font-semibold" role="status">Nothing on the tree matches that. Try paneer, ghee or masala.</p>
                  ) : <p className="px-5 text-center text-[.95rem] font-semibold" style={{ textShadow: '0 1px 8px #000' }}>Turn the tree and tap anything you like</p>}

                  <div className="no-scrollbar flex gap-2 overflow-x-auto px-3 py-0.5 sm:px-5" role="group" aria-label="Categories">
                    {categories.map((category) => (
                      <button key={category} type="button" aria-pressed={selectedCategory === category} onClick={(e) => { onSearch(''); onSelectCategory(category); e.currentTarget.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' }); }}
                        className={`h-11 shrink-0 whitespace-nowrap rounded-full px-4 text-sm font-bold ${selectedCategory === category ? GOLD_BUTTON : 'bg-black/45 ring-1 ring-white/20 backdrop-blur-md hover:bg-black/60'}`}>
                        {t(category) || category}
                      </button>
                    ))}
                  </div>
                  <div className="px-3 sm:px-5">
                    <label className="flex h-12 items-center gap-3 rounded-full bg-black/55 px-4 ring-1 ring-white/25 backdrop-blur-md focus-within:ring-2 focus-within:ring-[#ffc968]">
                      <Search className="h-4 w-4 shrink-0 text-[#ffc968]" />
                      <input value={searchQuery} onChange={(e) => onSearch(e.target.value)} placeholder="Search all products" aria-label="Search all products" className="h-full w-full min-w-0 bg-transparent text-base text-white outline-none placeholder:text-[#fbeed3]/70" />
                      {searchQuery && <button type="button" onClick={() => onSearch('')} className="-mr-2 grid h-11 w-11 shrink-0 place-items-center" aria-label="Clear search"><X className="h-4 w-4" /></button>}
                    </label>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* The product that was tapped */}
          <AnimatePresence>
            {selected && (
              <motion.section key="sheet" ref={sheet} aria-label={selected.name}
                initial={wide ? { x: 420, opacity: 0 } : { y: 420 }} animate={wide ? { x: 0, opacity: 1 } : { y: 0 }} exit={wide ? { x: 420, opacity: 0 } : { y: 420 }} transition={{ type: 'spring', damping: 28, stiffness: 260 }}
                className="absolute inset-x-0 bottom-0 max-h-[82vh] overflow-y-auto rounded-t-3xl md:max-h-[calc(100vh-5.5rem)] bg-[#fff8ea] px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-5 text-[#2a1510] shadow-2xl shadow-black md:inset-x-auto md:bottom-5 md:right-5 md:w-[23rem] md:rounded-3xl md:p-6">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="font-display text-[1.45rem] font-bold leading-tight text-[#5b0f1f]">{selected.name}</h2>
                  <button type="button" onClick={close} className="-mr-2 -mt-2 grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-black/5" aria-label="Back to the tree"><X className="h-5 w-5" /></button>
                </div>
                <p className="mt-1 flex flex-wrap items-baseline gap-x-2.5 tabular-nums">
                  <span className="text-2xl font-extrabold">AED {formatAed(sale.price)}</span>
                  {sale.onSale && <><s className="text-sm text-[#6d5547]">AED {formatAed(sale.compareAt)}</s><span className="text-sm font-bold text-[#17693a]">{sale.percent}% off</span></>}
                </p>
                {selected.description && <p className="mt-2 line-clamp-3 text-[.95rem] leading-relaxed text-[#51392e]">{selected.description}</p>}
                <div className="mt-4 flex items-center gap-2.5">
                  <div className="flex-1">
                    {!inStock ? <p className="grid h-12 place-items-center rounded-2xl bg-black/5 font-bold">Out of stock</p>
                      : quantityOf(selected.id) ? <Stepper name={selected.name} quantity={quantityOf(selected.id)} onChange={(q) => updateQuantity(selected.id, q)} />
                        : <button type="button" onClick={(e) => add(selected, e.currentTarget)} className={`h-12 w-full rounded-2xl text-base font-extrabold shadow-md ${GOLD_BUTTON}`}>Add to bag</button>}
                  </div>
                  <button type="button" onClick={() => toggleWishlist(selected.id)} aria-pressed={isInWishlist(selected.id)} aria-label={isInWishlist(selected.id) ? 'Remove from wishlist' : 'Save to wishlist'} className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-black/5 hover:bg-black/10">
                    <Heart className={`h-5 w-5 ${isInWishlist(selected.id) ? 'fill-[#c0203b] text-[#c0203b]' : 'text-[#5b0f1f]'}`} />
                  </button>
                </div>
                <div className="mt-2 flex items-center justify-between gap-3 text-sm font-bold text-[#5b0f1f]">
                  <button type="button" onClick={() => onViewDetails(selected)} className="min-h-11 underline underline-offset-4">More details</button>
                  {cartCount > 0 && <button type="button" onClick={onOpenCart} className="min-h-11 underline underline-offset-4">Go to checkout</button>}
                </div>
              </motion.section>
            )}
          </AnimatePresence>
        </>
      )}
    </div>
  );
};

export default ChristmasShop;
