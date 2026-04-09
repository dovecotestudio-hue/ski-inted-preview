import React, { useMemo, useState } from "react";

type Screen = "home" | "product" | "sell" | "chat" | "profile" | "seller" | "category";
type Status = "live" | "reserved" | "sold";

type Seller = {
  id: string;
  name: string;
  initials: string;
  location: string;
  rating: number;
  sales: number;
  response: string;
  bio: string;
};

type Product = {
  id: string;
  title: string;
  price: number;
  images: string[];
  subtitle: string;
  description: string;
  sellerId: string;
  category: string;
  brand: string;
  condition: string;
  size: string;
  posted: string;
  likes: number;
  status: Status;
  shipping: string;
};

const sellers: Seller[] = [
  {
    id: "s1",
    name: "SkiPro87",
    initials: "SP",
    location: "Birmingham",
    rating: 4.9,
    sales: 47,
    response: "within 1h",
    bio: "Freeride and resort gear seller. Fast shipping and honest condition notes.",
  },
  {
    id: "s2",
    name: "Tom K.",
    initials: "TK",
    location: "Leeds",
    rating: 4.8,
    sales: 22,
    response: "within 2h",
    bio: "Boots, bindings and all-mountain ski gear. Happy to bundle items.",
  },
  {
    id: "s3",
    name: "Maya S.",
    initials: "MS",
    location: "Manchester",
    rating: 5.0,
    sales: 31,
    response: "within 35m",
    bio: "Mostly helmets, goggles and outerwear in excellent condition.",
  },
];

const initialProducts: Product[] = [
  {
    id: "p1",
    title: "Atomic Redster Skis 170cm",
    price: 180,
    images: [
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1517825738774-7de9363ef735?auto=format&fit=crop&w=1200&q=80",
    ],
    subtitle: "Excellent · 170cm",
    description:
      "Fast carving setup with clean topsheets and minimal edge wear. Great for piste days.",
    sellerId: "s1",
    category: "Skis",
    brand: "Atomic",
    condition: "Excellent",
    size: "170cm",
    posted: "2 days ago",
    likes: 19,
    status: "live",
    shipping: "Tracked 2-3 day delivery",
  },
  {
    id: "p2",
    title: "Salomon Ski Boots 27.5",
    price: 95,
    images: [
      "https://images.unsplash.com/photo-1486911278844-a81c5267e227?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=1200&q=80",
    ],
    subtitle: "Very good · 27.5",
    description:
      "Comfortable all-day boots with strong heel hold and light cosmetic wear.",
    sellerId: "s2",
    category: "Boots",
    brand: "Salomon",
    condition: "Very good",
    size: "27.5",
    posted: "1 day ago",
    likes: 11,
    status: "reserved",
    shipping: "Evri tracked postage",
  },
  {
    id: "p3",
    title: "Oakley Flight Deck Goggles",
    price: 60,
    images: [
      "https://images.unsplash.com/photo-1517999144091-3d9dca6d1e43?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?auto=format&fit=crop&w=1200&q=80",
    ],
    subtitle: "Great · Prizm lens",
    description:
      "Large fit with clean lens and only minor marks on the strap clip.",
    sellerId: "s3",
    category: "Safety",
    brand: "Oakley",
    condition: "Great",
    size: "One size",
    posted: "5 hours ago",
    likes: 24,
    status: "live",
    shipping: "Royal Mail tracked",
  },
  {
    id: "p4",
    title: "Helly Hansen Ski Jacket",
    price: 72,
    images: [
      "https://images.unsplash.com/photo-1516549655669-df2c2fb9d7dd?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1520975916090-3105956dac38?auto=format&fit=crop&w=1200&q=80",
    ],
    subtitle: "Men's L · Waterproof shell",
    description:
      "Solid resort jacket with sealed seams, clean cuffs and lots of pocket space.",
    sellerId: "s3",
    category: "Clothing",
    brand: "Helly Hansen",
    condition: "Very good",
    size: "L",
    posted: "3 days ago",
    likes: 7,
    status: "sold",
    shipping: "Tracked next-day available",
  },
];

const threads = [
  { id: "t1", sellerId: "s3", productId: "p4", last: "Can post tomorrow morning.", time: "2m", unread: 1 },
  { id: "t2", sellerId: "s2", productId: "p2", last: "Open to £85 if bundled.", time: "18m", unread: 0 },
  { id: "t3", sellerId: "s3", productId: "p3", last: "Still available.", time: "1h", unread: 2 },
];

const categories = ["All", "Skis", "Boots", "Clothing", "Safety"];

function sellerById(id: string) {
  return sellers.find((s) => s.id === id)!;
}

function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div style={styles.outer}>
      <div style={styles.inner}>
        <div style={styles.statusBar}>
          <span>9:41</span>
          <div style={styles.notch} />
          <span>◉◉◉</span>
        </div>
        <div style={styles.screen}>{children}</div>
      </div>
    </div>
  );
}

function NavBar({
  screen,
  setScreen,
  unread,
}: {
  screen: Screen;
  setScreen: (s: Screen) => void;
  unread: number;
}) {
  return (
    <div style={styles.nav}>
      <NavButton active={screen === "home" || screen === "product" || screen === "category"} onClick={() => setScreen("home")} icon="⌂" label="Buy" />
      <button onClick={() => setScreen("sell")} style={styles.sellButtonWrap}>
        <div style={styles.sellButton}>＋</div>
        <div style={styles.sellLabel}>Sell</div>
      </button>
      <div style={{ position: "relative" }}>
        <NavButton active={screen === "chat"} onClick={() => setScreen("chat")} icon="✉" label="Chat" />
        {unread > 0 && <div style={styles.badge}>{unread}</div>}
      </div>
      <NavButton active={screen === "profile" || screen === "seller"} onClick={() => setScreen("profile")} icon="◉" label="Me" />
    </div>
  );
}

function NavButton({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: string;
  label: string;
}) {
  return (
    <button onClick={onClick} style={{ ...styles.navButton, color: active ? "#0891b2" : "#94a3b8" }}>
      <div style={styles.navIcon}>{icon}</div>
      <div>{label}</div>
    </button>
  );
}

function ProductCard({
  item,
  onOpen,
  onLike,
}: {
  item: Product;
  onOpen: () => void;
  onLike: () => void;
}) {
  return (
    <div style={styles.card} onClick={onOpen}>
      <div style={{ position: "relative" }}>
        <img src={item.images[0]} alt={item.title} style={styles.cardImage} />
        <button
          onClick={(e) => {
            e.stopPropagation();
            onLike();
          }}
          style={styles.heart}
        >
          ♥
        </button>
        <div style={styles.statusChip}>{item.status}</div>
      </div>
      <div style={styles.cardBody}>
        <div style={styles.cardTitle}>{item.title}</div>
        <div style={styles.cardSub}>{item.subtitle}</div>
        <div style={styles.cardBottom}>
          <strong>£{item.price}</strong>
          <span style={{ color: "#94a3b8", fontSize: 11 }}>♥ {item.likes}</span>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [products, setProducts] = useState(initialProducts);
  const [selectedProductId, setSelectedProductId] = useState<string>("p1");
  const [selectedSellerId, setSelectedSellerId] = useState<string>("s1");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [offer, setOffer] = useState("150");
  const [sellTitle, setSellTitle] = useState("");
  const [sellPrice, setSellPrice] = useState("");
  const [sellStep, setSellStep] = useState(1);
  const [profileTab, setProfileTab] = useState<ProfileTab>("active");
  const [imageIndex, setImageIndex] = useState(0);

  const unread = threads.reduce((a, b) => a + b.unread, 0);
  const selected = products.find((p) => p.id === selectedProductId)!;
  const selectedSeller = sellerById(selectedSellerId);

  const visibleCategoryProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const related = products.filter(
    (p) => p.id !== selected.id && p.category === selected.category
  );

  const profileProducts =
    profileTab === "active"
      ? products.filter((p) => p.status !== "sold")
      : profileTab === "sold"
      ? products.filter((p) => p.status === "sold")
      : products.filter((p) => p.likes >= 10);

  function openProduct(id: string) {
    setSelectedProductId(id);
    setImageIndex(0);
    setScreen("product");
  }

  function toggleLike(id: string) {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, likes: p.likes > 0 ? p.likes - 1 : p.likes + 1 } : p
      )
    );
  }

  function publishListing() {
    const newItem: Product = {
      id: String(Date.now()),
      title: sellTitle || "New ski listing",
      price: Number(sellPrice) || 120,
      images: [
        "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1517825738774-7de9363ef735?auto=format&fit=crop&w=1200&q=80",
      ],
      subtitle: "Freshly listed · Great condition",
      description: "Freshly listed item added through the in-app seller flow.",
      sellerId: "s1",
      category: "Skis",
      brand: "Custom",
      condition: "Very good",
      size: "170cm",
      posted: "just now",
      likes: 0,
      status: "live",
      shipping: "Tracked shipping",
    };
    setProducts((p) => [newItem, ...p]);
    setSellTitle("");
    setSellPrice("");
    setSellStep(1);
    setScreen("profile");
  }

  return (
    <div style={styles.page}>
      <PhoneFrame>
        <div style={styles.content}>
          {screen === "home" && (
            <>
              <div style={styles.heroWrap}>
                <div style={styles.topRow}>
                  <div>
                    <div style={styles.logo}>Ski-nted</div>
                    <div style={styles.muted}>Buy and sell ski gear fast</div>
                  </div>
                  <button style={styles.iconCircle}>🔔</button>
                </div>

                <div style={styles.heroCard}>
                  <div>
                    <div style={{ fontSize: 12, opacity: 0.75 }}>Winter marketplace</div>
                    <div style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.15, marginTop: 6 }}>
                      Discover pre-loved mountain gear
                    </div>
                  </div>
                  <div style={styles.sparkle}>✦</div>
                </div>

                <div style={styles.stats}>
                  <div style={styles.stat}><strong>12.4k</strong><span>Live items</span></div>
                  <div style={styles.stat}><strong>4.9/5</strong><span>Seller rating</span></div>
                  <div style={styles.stat}><strong>24h</strong><span>Avg sell time</span></div>
                </div>

                <div style={styles.searchWrap}>
                  <span style={styles.searchIcon}>⌕</span>
                  <input style={styles.search} placeholder="Search skis, jackets, boots..." />
                  <span style={styles.filterIcon}>≡</span>
                </div>

                <div style={styles.catRow}>
                  {categories.slice(1).map((c) => (
                    <button
                      key={c}
                      style={styles.catBtn}
                      onClick={() => {
                        setSelectedCategory(c);
                        setScreen("category");
                      }}
                    >
                      <div style={styles.catIcon}>🎿</div>
                      <div style={styles.catText}>{c}</div>
                    </button>
                  ))}
                </div>
              </div>

              <Section title="Popular sellers" action="View all" />
              <div style={styles.pillRow}>
                {sellers.map((s) => (
                  <button
                    key={s.id}
                    style={styles.sellerPill}
                    onClick={() => {
                      setSelectedSellerId(s.id);
                      setScreen("seller");
                    }}
                  >
                    <div style={styles.avatarSmall}>{s.initials}</div>
                    <span>{s.name}</span>
                  </button>
                ))}
              </div>

              <Section title="Recommended for you" action="Refresh" />
              <div style={styles.grid}>
                {products.slice(0, 4).map((p) => (
                  <ProductCard
                    key={p.id}
                    item={p}
                    onOpen={() => openProduct(p.id)}
                    onLike={() => toggleLike(p.id)}
                  />
                ))}
              </div>

              <Section title="Just listed" action="See all" />
              <div style={styles.grid}>
                {products.slice(1).map((p) => (
                  <ProductCard
                    key={p.id}
                    item={p}
                    onOpen={() => openProduct(p.id)}
                    onLike={() => toggleLike(p.id)}
                  />
                ))}
              </div>
            </>
          )}

          {screen === "product" && (
            <>
              <div style={{ padding: 16 }}>
                <button style={styles.back} onClick={() => setScreen("home")}>←</button>

                <div style={{ position: "relative" }}>
                  <img src={selected.images[imageIndex]} style={styles.productImage} />
                  <button
                    style={{ ...styles.arrowBtn, left: 8 }}
                    onClick={() =>
                      setImageIndex((i) => (i - 1 + selected.images.length) % selected.images.length)
                    }
                  >
                    ‹
                  </button>
                  <button
                    style={{ ...styles.arrowBtn, right: 8 }}
                    onClick={() => setImageIndex((i) => (i + 1) % selected.images.length)}
                  >
                    ›
                  </button>
                  <button
                    style={{ ...styles.heart, top: 12, right: 12 }}
                    onClick={() => toggleLike(selected.id)}
                  >
                    ♥
                  </button>
                </div>

                <div style={styles.dots}>
                  {selected.images.map((_, i) => (
                    <div
                      key={i}
                      style={{
                        ...styles.dot,
                        background: i === imageIndex ? "#0f172a" : "#cbd5e1",
                      }}
                    />
                  ))}
                </div>
              </div>

              <div style={styles.panel}>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <span style={{ ...styles.miniBadge, background: "#dcfce7", color: "#15803d" }}>
                    Buyer protection
                  </span>
                  <span style={{ ...styles.miniBadge, background: "#f1f5f9", color: "#475569" }}>
                    {selected.posted}
                  </span>
                </div>
                <h2 style={styles.h2}>{selected.title}</h2>
                <div style={styles.muted}>{selected.subtitle}</div>
                <div style={styles.price}>£{selected.price}</div>

                <div style={styles.specGrid}>
                  <Spec label="Brand" value={selected.brand} />
                  <Spec label="Size" value={selected.size} />
                  <Spec label="Condition" value={selected.condition} />
                  <Spec label="Shipping" value={selected.shipping} />
                </div>

                <p style={styles.paragraph}>{selected.description}</p>
              </div>

              <div style={styles.panel}>
                <button
                  style={styles.sellerRow}
                  onClick={() => {
                    setSelectedSellerId(selected.sellerId);
                    setScreen("seller");
                  }}
                >
                  <div style={styles.avatar}>{sellerById(selected.sellerId).initials}</div>
                  <div style={{ flex: 1, textAlign: "left" }}>
                    <div style={{ fontWeight: 700 }}>{sellerById(selected.sellerId).name}</div>
                    <div style={styles.muted}>📍 {sellerById(selected.sellerId).location}</div>
                  </div>
                  <div>›</div>
                </button>

                <div style={styles.metrics3}>
                  <Metric value={sellerById(selected.sellerId).sales} label="sales" />
                  <Metric value={sellerById(selected.sellerId).rating} label="rating" />
                  <Metric value={sellerById(selected.sellerId).response} label="response" />
                </div>

                <input
                  value={offer}
                  onChange={(e) => setOffer(e.target.value.replace(/[^0-9]/g, ""))}
                  style={styles.input}
                />
                <div style={styles.btnRow}>
                  <button
                    style={{ ...styles.btn, ...styles.btnOutline }}
                    onClick={() => setScreen("chat")}
                  >
                    Make offer
                  </button>
                  <button style={styles.btn} onClick={() => setScreen("chat")}>
                    Message seller
                  </button>
                </div>
              </div>

              <Section title="Similar items" action="See all" />
              <div style={styles.grid}>
                {related.map((p) => (
                  <ProductCard
                    key={p.id}
                    item={p}
                    onOpen={() => openProduct(p.id)}
                    onLike={() => toggleLike(p.id)}
                  />
                ))}
              </div>
            </>
          )}

          {screen === "sell" && (
            <>
              <div style={{ padding: 16 }}>
                <div style={styles.topSimple}>
                  <button style={styles.back} onClick={() => setScreen("home")}>←</button>
                  <div>
                    <div style={styles.h2}>Sell your gear</div>
                    <div style={styles.muted}>Multi-step listing flow</div>
                  </div>
                </div>

                <div style={styles.stepRow}>
                  {[1, 2, 3, 4].map((n) => (
                    <button
                      key={n}
                      onClick={() => setSellStep(n)}
                      style={{
                        ...styles.stepBtn,
                        background: sellStep === n ? "#0891b2" : "#fff",
                        color: sellStep === n ? "#fff" : "#64748b",
                      }}
                    >
                      Step {n}
                    </button>
                  ))}
                </div>

                <div style={styles.panel}>
                  {sellStep === 1 && (
                    <>
                      <div style={styles.uploadBox}>
                        <div style={{ fontSize: 28 }}>📷</div>
                        <strong>Add photos</strong>
                        <div style={styles.muted}>Front, back, bindings, labels</div>
                      </div>
                      <div style={styles.thumbRow}>
                        {initialProducts[0].images.map((img) => (
                          <img key={img} src={img} style={styles.thumb} />
                        ))}
                      </div>
                    </>
                  )}

                  {sellStep === 2 && (
                    <>
                      <input
                        value={sellTitle}
                        onChange={(e) => setSellTitle(e.target.value)}
                        placeholder="Listing title"
                        style={styles.input}
                      />
                      <div style={styles.choiceGrid}>
                        {categories.slice(1).map((c) => (
                          <button key={c} style={styles.choiceBtn}>{c}</button>
                        ))}
                      </div>
                    </>
                  )}

                  {sellStep === 3 && (
                    <>
                      <div style={styles.choiceGrid}>
                        {["160cm", "170cm", "174cm", "27.5", "M/L", "L"].map((x) => (
                          <button key={x} style={styles.choiceBtn}>{x}</button>
                        ))}
                      </div>
                      <div style={styles.choiceGrid}>
                        {["Excellent", "Very good", "Good", "Fair"].map((x) => (
                          <button key={x} style={styles.choiceBtn}>{x}</button>
                        ))}
                      </div>
                    </>
                  )}

                  {sellStep === 4 && (
                    <>
                      <input
                        value={sellPrice}
                        onChange={(e) => setSellPrice(e.target.value.replace(/[^0-9]/g, ""))}
                        placeholder="Price"
                        style={styles.input}
                      />
                      <div style={styles.priceHint}>
                        Suggested range £{Math.max(40, (Number(sellPrice) || 120) - 15)} - £
                        {(Number(sellPrice) || 120) + 30}
                      </div>
                      <div style={styles.previewBox}>
                        {(sellTitle || "New ski listing") + " · Skis · 170cm · Very good"}
                      </div>
                      <button style={styles.btn} onClick={publishListing}>
                        Publish listing
                      </button>
                    </>
                  )}
                </div>
              </div>
            </>
          )}

          {screen === "chat" && (
            <div style={{ padding: 16 }}>
              <div style={styles.topSimpleNoBack}>
                <div>
                  <div style={styles.h2}>Messages</div>
                  <div style={styles.muted}>Offers, shipping, questions</div>
                </div>
                <button style={styles.iconCircle}>⌕</button>
              </div>

              <div style={{ display: "grid", gap: 12 }}>
                {threads.map((t) => {
                  const s = sellerById(t.sellerId);
                  const p = products.find((x) => x.id === t.productId);
                  return (
                    <button
                      key={t.id}
                      style={styles.thread}
                      onClick={() => p && openProduct(p.id)}
                    >
                      <div style={styles.avatar}>{s.initials}</div>
                      <div style={{ flex: 1, textAlign: "left", minWidth: 0 }}>
                        <div style={styles.threadTop}>
                          <strong style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                            {s.name}
                          </strong>
                          <span style={styles.mutedSmall}>{t.time}</span>
                        </div>
                        <div style={styles.threadMsg}>{t.last}</div>
                        {p && <div style={styles.threadRef}>Re: {p.title}</div>}
                      </div>
                      {t.unread > 0 && <div style={styles.badgeThread}>{t.unread}</div>}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {screen === "seller" && (
            <>
              <div style={{ padding: 16 }}>
                <div style={styles.topSimple}>
                  <button style={styles.back} onClick={() => setScreen("home")}>←</button>
                  <div style={styles.h2}>Seller profile</div>
                </div>

                <div style={styles.panelSoft}>
                  <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                    <div style={styles.avatarLarge}>{selectedSeller.initials}</div>
                    <div style={{ minWidth: 0 }}>
                      <div style={styles.sellerNameRow}>
                        <span style={styles.h2}>{selectedSeller.name}</span>
                        <span style={styles.verified}>Verified</span>
                      </div>
                      <div style={styles.muted}>{selectedSeller.location}</div>
                      <div style={{ color: "#d97706", fontWeight: 600 }}>★ {selectedSeller.rating} rating</div>
                    </div>
                  </div>
                  <p style={styles.paragraph}>{selectedSeller.bio}</p>
                  <div style={styles.metrics4}>
                    <Metric value={selectedSeller.sales} label="sales" />
                    <Metric value={selectedSeller.response} label="response" />
                    <Metric value={selectedSeller.rating} label="rating" />
                    <Metric value="214" label="followers" />
                  </div>
                </div>
              </div>

              <Section title="Seller listings" action="Follow" />
              <div style={styles.grid}>
                {products
                  .filter((p) => p.sellerId === selectedSeller.id)
                  .map((p) => (
                    <ProductCard
                      key={p.id}
                      item={p}
                      onOpen={() => openProduct(p.id)}
                      onLike={() => toggleLike(p.id)}
                    />
                  ))}
              </div>
            </>
          )}

          {screen === "category" && (
            <div style={{ padding: 16 }}>
              <div style={styles.topSimple}>
                <button style={styles.back} onClick={() => setScreen("home")}>←</button>
                <div>
                  <div style={styles.h2}>{selectedCategory}</div>
                  <div style={styles.muted}>Filtered marketplace results</div>
                </div>
              </div>

              <div style={styles.sortRow}>
                {["Recommended", "Newest", "Price low-high", "Price high-low"].map((s) => (
                  <button key={s} style={styles.sortBtn}>{s}</button>
                ))}
              </div>

              <div style={styles.grid}>
                {visibleCategoryProducts.map((p) => (
                  <ProductCard
                    key={p.id}
                    item={p}
                    onOpen={() => openProduct(p.id)}
                    onLike={() => toggleLike(p.id)}
                  />
                ))}
              </div>
            </div>
          )}

          {screen === "profile" && (
            <>
              <div style={{ padding: 16 }}>
                <div style={styles.topSimpleNoBack}>
                  <div style={styles.h2}>Profile</div>
                  <button style={styles.iconCircle}>⚙</button>
                </div>

                <div style={styles.panelSoft}>
                  <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                    <div style={styles.avatarLarge}>SP</div>
                    <div style={{ minWidth: 0 }}>
                      <div style={styles.h2}>SkiPro87</div>
                      <div style={styles.muted}>Verified seller · Birmingham</div>
                      <div style={{ color: "#d97706", fontWeight: 600 }}>★ 4.9 rating · within 1h</div>
                    </div>
                  </div>
                  <p style={styles.paragraph}>{sellerById("s1").bio}</p>
                  <div style={styles.metrics4}>
                    <Metric value="47" label="Sales" />
                    <Metric value="98%" label="Response" />
                    <Metric value="214" label="Followers" />
                    <Metric value="12" label="Saved" />
                  </div>
                </div>
              </div>

              <div style={styles.tabs}>
                {["active", "sold", "saved"].map((t) => (
                  <button
                    key={t}
                    onClick={() => setProfileTab(t as ProfileTab)}
                    style={{
                      ...styles.tab,
                      background: profileTab === t ? "#fff" : "transparent",
                      color: profileTab === t ? "#0f172a" : "#64748b",
                      boxShadow: profileTab === t ? "0 2px 8px rgba(15,23,42,.08)" : "none",
                    }}
                  >
                    {t[0].toUpperCase() + t.slice(1)}
                  </button>
                ))}
              </div>

              <div style={styles.grid}>
                {profileProducts.map((p) => (
                  <ProductCard
                    key={p.id}
                    item={p}
                    onOpen={() => openProduct(p.id)}
                    onLike={() => toggleLike(p.id)}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        <NavBar screen={screen} setScreen={setScreen} unread={unread} />
      </PhoneFrame>
    </div>
  );
}

function Section({ title, action }: { title: string; action?: string }) {
  return (
    <div style={styles.section}>
      <div style={{ fontWeight: 700 }}>{title}</div>
      {action && <button style={styles.linkBtn}>{action}</button>}
    </div>
  );
}

function Metric({ value, label }: { value: string | number; label: string }) {
  return (
    <div style={styles.metric}>
      <div style={{ fontWeight: 700, color: "#0f172a" }}>{value}</div>
      <div style={{ fontSize: 10, color: "#64748b" }}>{label}</div>
    </div>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div style={styles.spec}>
      <strong>{label}:</strong> {value}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    background: "radial-gradient(circle at top, #f8fafc, #cbd5e1)",
    padding: 12,
    fontFamily: "Inter, Arial, sans-serif",
  },
  outer: {
    maxWidth: 390,
    margin: "0 auto",
    borderRadius: 40,
    border: "10px solid #0f172a",
    background: "#000",
    padding: 2,
    boxShadow: "0 20px 60px rgba(15,23,42,.25)",
  },
  inner: {
    overflow: "hidden",
    borderRadius: 30,
    background: "#f8fafc",
  },
  statusBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#fff",
    padding: "12px 20px 0",
    fontSize: 11,
    fontWeight: 600,
    color: "#475569",
  },
  notch: {
    width: 112,
    height: 20,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    background: "#020617",
  },
  screen: {
    height: 844,
    display: "flex",
    flexDirection: "column",
    background: "#f8fafc",
  },
  content: {
    flex: 1,
    overflowY: "auto",
    paddingBottom: 8,
  },
  nav: {
    marginTop: "auto",
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "space-between",
    borderTop: "1px solid #e2e8f0",
    background: "rgba(255,255,255,.96)",
    padding: "12px 16px 16px",
  },
  navButton: {
    minWidth: 48,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 4,
    fontSize: 10,
    background: "transparent",
    border: 0,
    cursor: "pointer",
  },
  navIcon: { fontSize: 18, lineHeight: 1 },
  sellButtonWrap: {
    marginTop: -20,
    minWidth: 64,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 4,
    fontSize: 10,
    color: "#0891b2",
    background: "transparent",
    border: 0,
    cursor: "pointer",
  },
  sellButton: {
    width: 56,
    height: 56,
    borderRadius: 999,
    background: "#0891b2",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 30,
    boxShadow: "0 10px 20px rgba(8,145,178,.25)",
  },
  sellLabel: { lineHeight: 1 },
  badge: {
    position: "absolute",
    right: 2,
    top: -2,
    minWidth: 16,
    height: 16,
    borderRadius: 999,
    background: "#f43f5e",
    color: "#fff",
    fontSize: 9,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "0 4px",
  },
  heroWrap: {
    background: "linear-gradient(180deg,#eef8ff 0%,#e0f2fe 35%,#f8fafc 100%)",
    padding: 16,
  },
  topRow: {
    display: "flex",
    justifyContent: "space-between",
    gap: 12,
    alignItems: "center",
    marginBottom: 16,
  },
  topSimple: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
  },
  topSimpleNoBack: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 16,
  },
  iconCircle: {
    border: 0,
    background: "#fff",
    width: 36,
    height: 36,
    borderRadius: 999,
    boxShadow: "0 4px 12px rgba(15,23,42,.08)",
    cursor: "pointer",
  },
  logo: {
    fontSize: 34,
    fontWeight: 800,
    color: "#0f172a",
    lineHeight: 1,
  },
  muted: {
    color: "#64748b",
    fontSize: 12,
  },
  mutedSmall: {
    color: "#94a3b8",
    fontSize: 12,
  },
  heroCard: {
    background: "#0f172a",
    color: "#fff",
    borderRadius: 24,
    padding: 16,
    display: "flex",
    justifyContent: "space-between",
    gap: 12,
    boxShadow: "0 10px 24px rgba(15,23,42,.2)",
  },
  sparkle: {
    width: 44,
    height: 44,
    borderRadius: 18,
    background: "rgba(255,255,255,.08)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 22,
    flexShrink: 0,
  },
  stats: {
    marginTop: 10,
    display: "grid",
    gridTemplateColumns: "repeat(3,1fr)",
    gap: 8,
  },
  stat: {
    background: "rgba(255,255,255,.7)",
    borderRadius: 18,
    padding: "10px 8px",
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    gap: 4,
    fontSize: 10,
    color: "#64748b",
  },
  searchWrap: {
    position: "relative",
    marginTop: 14,
    marginBottom: 14,
  },
  searchIcon: {
    position: "absolute",
    left: 12,
    top: 13,
    color: "#94a3b8",
    fontSize: 14,
  },
  filterIcon: {
    position: "absolute",
    right: 12,
    top: 13,
    color: "#94a3b8",
    fontSize: 14,
  },
  search: {
    width: "100%",
    border: 0,
    borderRadius: 16,
    background: "#fff",
    height: 44,
    paddingLeft: 34,
    paddingRight: 34,
    boxSizing: "border-box",
    boxShadow: "0 4px 12px rgba(15,23,42,.06)",
  },
  catRow: {
    display: "grid",
    gridTemplateColumns: "repeat(5,1fr)",
    gap: 8,
  },
  catBtn: {
    background: "#fff",
    border: 0,
    borderRadius: 16,
    padding: 10,
    textAlign: "center",
    boxShadow: "0 4px 12px rgba(15,23,42,.06)",
    cursor: "pointer",
  },
  catIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    background: "#f1f5f9",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 8px",
  },
  catText: {
    fontSize: 10,
    fontWeight: 600,
    color: "#334155",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  section: {
    padding: "16px 16px 0",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  linkBtn: {
    background: "transparent",
    border: 0,
    color: "#0891b2",
    fontWeight: 600,
    fontSize: 12,
    cursor: "pointer",
  },
  pillRow: {
    display: "flex",
    gap: 8,
    overflowX: "auto",
    padding: "12px 16px 0",
  },
  sellerPill: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    whiteSpace: "nowrap",
    border: 0,
    background: "#fff",
    borderRadius: 999,
    padding: "8px 12px",
    boxShadow: "0 4px 12px rgba(15,23,42,.06)",
    cursor: "pointer",
  },
  avatarSmall: {
    width: 28,
    height: 28,
    borderRadius: 999,
    background: "#e2e8f0",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 12,
    fontWeight: 700,
    color: "#334155",
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 999,
    background: "#e2e8f0",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    color: "#334155",
    flexShrink: 0,
  },
  avatarLarge: {
    width: 64,
    height: 64,
    borderRadius: 999,
    background: "#e2e8f0",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    color: "#334155",
    flexShrink: 0,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 12,
    padding: "12px 16px 0",
  },
  card: {
    background: "#fff",
    borderRadius: 22,
    overflow: "hidden",
    boxShadow: "0 4px 12px rgba(15,23,42,.06)",
    cursor: "pointer",
  },
  cardImage: {
    width: "100%",
    height: 160,
    objectFit: "cover",
    display: "block",
  },
  heart: {
    position: "absolute",
    right: 8,
    top: 8,
    width: 32,
    height: 32,
    borderRadius: 999,
    border: 0,
    background: "rgba(255,255,255,.92)",
    boxShadow: "0 4px 12px rgba(15,23,42,.08)",
    cursor: "pointer",
    color: "#e11d48",
  },
  statusChip: {
    position: "absolute",
    left: 8,
    top: 8,
    background: "rgba(15,23,42,.72)",
    color: "#fff",
    borderRadius: 999,
    padding: "4px 8px",
    fontSize: 10,
    fontWeight: 700,
    textTransform: "capitalize",
  },
  cardBody: {
    padding: 12,
  },
  cardTitle: {
    fontSize: 13,
    fontWeight: 700,
    color: "#0f172a",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  cardSub: {
    fontSize: 11,
    color: "#64748b",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    marginTop: 4,
  },
  cardBottom: {
    marginTop: 8,
    display: "flex",
    justifyContent: "space-between",
    gap: 8,
    alignItems: "center",
  },
  back: {
    width: 36,
    height: 36,
    borderRadius: 999,
    border: 0,
    background: "#f1f5f9",
    cursor: "pointer",
  },
  productImage: {
    width: "100%",
    height: 300,
    objectFit: "cover",
    borderRadius: 22,
    display: "block",
  },
  arrowBtn: {
    position: "absolute",
    top: "50%",
    transform: "translateY(-50%)",
    width: 36,
    height: 36,
    borderRadius: 999,
    border: 0,
    background: "rgba(255,255,255,.88)",
    cursor: "pointer",
    fontSize: 22,
  },
  dots: {
    display: "flex",
    gap: 6,
    justifyContent: "center",
    marginTop: 10,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 999,
  },
  panel: {
    margin: "0 16px",
    background: "#fff",
    borderRadius: 22,
    padding: 16,
    boxShadow: "0 4px 12px rgba(15,23,42,.06)",
  },
  panelSoft: {
    background: "#f8fafc",
    borderRadius: 24,
    padding: 16,
  },
  miniBadge: {
    display: "inline-flex",
    alignItems: "center",
    borderRadius: 999,
    padding: "6px 10px",
    fontSize: 12,
    fontWeight: 700,
  },
  h2: {
    fontSize: 22,
    fontWeight: 800,
    color: "#0f172a",
    margin: 0,
  },
  price: {
    fontSize: 30,
    fontWeight: 800,
    color: "#0f172a",
    marginTop: 12,
  },
  specGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 8,
    marginTop: 14,
  },
  spec: {
    background: "#f8fafc",
    borderRadius: 16,
    padding: "12px 10px",
    fontSize: 13,
    color: "#475569",
  },
  paragraph: {
    fontSize: 14,
    color: "#475569",
    lineHeight: 1.6,
    marginTop: 14,
    marginBottom: 0,
  },
  sellerRow: {
    width: "100%",
    border: 0,
    background: "transparent",
    display: "flex",
    alignItems: "center",
    gap: 12,
    cursor: "pointer",
    padding: 0,
  },
  metrics3: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr",
    gap: 8,
    marginBottom: 12,
  },
  metrics4: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr 1fr",
    gap: 8,
    marginTop: 14,
  },
  metric: {
    background: "#fff",
    borderRadius: 16,
    padding: "12px 8px",
    textAlign: "center",
  },
  input: {
    width: "100%",
    height: 44,
    borderRadius: 16,
    border: "1px solid #e2e8f0",
    padding: "0 14px",
    boxSizing: "border-box",
    fontSize: 14,
    marginBottom: 8,
  },
  btnRow: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 8,
  },
  btn: {
    width: "100%",
    height: 44,
    borderRadius: 16,
    border: 0,
    background: "#0891b2",
    color: "#fff",
    fontWeight: 700,
    cursor: "pointer",
  },
  btnOutline: {
    background: "#fff",
    color: "#0f172a",
    border: "1px solid #e2e8f0",
  },
  stepRow: {
    display: "grid",
    gridTemplateColumns: "repeat(4,1fr)",
    gap: 8,
    marginBottom: 16,
  },
  stepBtn: {
    border: 0,
    borderRadius: 16,
    padding: "12px 8px",
    cursor: "pointer",
    fontSize: 10,
    fontWeight: 700,
  },
  uploadBox: {
    border: "1px dashed #cbd5e1",
    background: "#f8fafc",
    borderRadius: 18,
    padding: 20,
    textAlign: "center",
    display: "grid",
    gap: 6,
  },
  thumbRow: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr",
    gap: 8,
  },
  thumb: {
    width: "100%",
    height: 96,
    objectFit: "cover",
    borderRadius: 16,
  },
  choiceGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 8,
  },
  choiceBtn: {
    border: 0,
    background: "#f1f5f9",
    color: "#334155",
    borderRadius: 16,
    padding: "12px 10px",
    fontWeight: 600,
    cursor: "pointer",
  },
  priceHint: {
    background: "#ecfeff",
    color: "#0e7490",
    borderRadius: 16,
    padding: "12px 14px",
    fontSize: 14,
    fontWeight: 600,
    marginBottom: 8,
  },
  previewBox: {
    background: "#f8fafc",
    borderRadius: 16,
    padding: 14,
    color: "#64748b",
    fontSize: 14,
    marginBottom: 8,
  },
  thread: {
    width: "100%",
    border: 0,
    background: "#fff",
    borderRadius: 24,
    padding: 16,
    display: "flex",
    gap: 12,
    alignItems: "center",
    boxShadow: "0 4px 12px rgba(15,23,42,.06)",
    cursor: "pointer",
  },
  threadTop: {
    display: "flex",
    justifyContent: "space-between",
    gap: 8,
    alignItems: "center",
  },
  threadMsg: {
    fontSize: 14,
    color: "#64748b",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  threadRef: {
    marginTop: 4,
    fontSize: 11,
    color: "#0891b2",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  badgeThread: {
    borderRadius: 999,
    background: "#0891b2",
    color: "#fff",
    padding: "4px 8px",
    fontSize: 10,
    fontWeight: 700,
    flexShrink: 0,
  },
  sellerNameRow: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    flexWrap: "wrap",
  },
  verified: {
    display: "inline-flex",
    alignItems: "center",
    borderRadius: 999,
    background: "#dcfce7",
    color: "#15803d",
    padding: "4px 8px",
    fontSize: 12,
    fontWeight: 700,
  },
  sortRow: {
    display: "flex",
    gap: 8,
    overflowX: "auto",
    marginBottom: 12,
  },
  sortBtn: {
    border: 0,
    background: "#fff",
    color: "#475569",
    borderRadius: 999,
    padding: "10px 12px",
    fontSize: 12,
    fontWeight: 700,
    whiteSpace: "nowrap",
    cursor: "pointer",
  },
  tabs: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr",
    gap: 8,
    background: "#f1f5f9",
    borderRadius: 16,
    padding: 4,
    margin: "0 16px",
  },
  tab: {
    border: 0,
    borderRadius: 12,
    padding: "10px 8px",
    fontSize: 14,
    fontWeight: 700,
    cursor: "pointer",
  },
};
