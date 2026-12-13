import { useEffect, useMemo, useState } from "react";

const A = "/assets";

type Screen =
  | "splash"
  | "welcome"
  | "login"
  | "home"
  | "promo"
  | "history"
  | "progress"
  | "profile"
  | "menu";

const assets = {
  logoOrange: `${A}/b9323f9d213ec3e5.svg`,
  logoWhite: `${A}/89ccde30833a495e.svg`,
  google: `${A}/74e1f3b7a995ee31.png`,
  facebook: `${A}/5e45f370f2a8a57e.png`,
  homeActive: `${A}/5a74b8cb0fc3d882.svg`,
  home: `${A}/8228b9bf17f89d39.svg`,
  promoActive: `${A}/4d2bfa5fe3b17264.svg`,
  promo: `${A}/7216737af9de8ea5.svg`,
  activityActive: `${A}/3b2c67b25dfd9634.svg`,
  activity: `${A}/9ea9bc7beb39fd93.svg`,
  profileActive: `${A}/866854f9550e3671.svg`,
  profile: `${A}/6c4bf3a150093373.svg`,
  avatar: `${A}/9020ec19d6a21791.svg`,
  serviceDine: `${A}/7164b4de37f760f6.svg`,
  serviceTakeaway: `${A}/dde81a3136fb2edb.svg`,
  serviceGo: `${A}/5da576180098d092.svg`,
  serviceEvent: `${A}/ba4c14c347a6ebe2.svg`,
  serviceCatering: `${A}/5257cb218ededbbd.svg`,
  search: `${A}/f8f65fa1745be8da.svg`,
  cart: `${A}/abdc68335866a07c.svg`,
  riceWhite: `${A}/637ffa5f3313e6e2.png`,
  riceRed: `${A}/57b764820dfaa4e0.png`,
  soupCorn: `${A}/3a47696b515b64f6.png`,
  katsu: `${A}/8490cb256072a678.png`,
  saltedEgg: `${A}/747cabdf8a631578.png`,
  vegetable: `${A}/f03abb8a25c0e7f7.png`,
  blackPepper: `${A}/feb56f1b27c0c1cd.png`,
  eggBalado: `${A}/e9369beb4147a918.png`,
  eggSoup: `${A}/672b787015175eb8.png`,
  orangeJuice: `${A}/5d7be6d9b5cfb41a.png`,
  mangoJuice: `${A}/cd338de2e6ca719b.png`,
  icedTea: `${A}/af0f67e394f55548.png`,
  restaurant: `${A}/5089d999380f7bfa.png`,
  restaurant2: `${A}/5492556e13ef9306.png`,
  restaurant3: `${A}/0f4df11193d9660d.png`,
};

const menuItems = [
  { name: "Nasi Putih", price: 5000, category: "Nasi", image: assets.riceWhite },
  { name: "Nasi Merah", price: 7000, category: "Nasi", image: assets.riceRed },
  { name: "Sup Jagung", price: 10000, category: "Lauk", image: assets.soupCorn },
  { name: "Chicken Katsu", price: 10000, category: "Lauk", image: assets.katsu },
  { name: "Salted Egg Chicken", price: 12000, category: "Lauk", image: assets.saltedEgg },
  { name: "Sayur Tumis", price: 8000, category: "Lauk", image: assets.vegetable },
  { name: "Sapi Lada Hitam", price: 8000, category: "Lauk", image: assets.blackPepper },
  { name: "Telor Balado", price: 4000, category: "Lauk", image: assets.eggBalado },
  { name: "Sup Telur", price: 8000, category: "Lauk", image: assets.eggSoup },
  { name: "Jus Jeruk", price: 6000, category: "Minum", image: assets.orangeJuice },
  { name: "Jus Mangga", price: 9000, category: "Minum", image: assets.mangoJuice },
  { name: "Es Teh", price: 4000, category: "Minum", image: assets.icedTea },
];

function Brand({ light = false }: { light?: boolean }) {
  return (
    <div className="brand">
      <img src={light ? assets.logoWhite : assets.logoOrange} alt="" />
      <strong className={light ? "brand-light" : ""}>
        DAPUR
        <br />
        SERPONG
      </strong>
    </div>
  );
}

function BottomNav({
  active,
  go,
}: {
  active: "home" | "promo" | "activity" | "profile";
  go: (screen: Screen) => void;
}) {
  const nav = [
    ["home", active === "home" ? assets.homeActive : assets.home],
    ["promo", active === "promo" ? assets.promoActive : assets.promo],
    ["history", active === "activity" ? assets.activityActive : assets.activity],
    ["profile", active === "profile" ? assets.profileActive : assets.profile],
  ] as const;
  return (
    <nav className="bottom-nav" aria-label="Navigasi utama">
      {nav.map(([target, icon]) => (
        <button key={target} onClick={() => go(target)}>
          <img src={icon} alt={target} />
        </button>
      ))}
    </nav>
  );
}

function Splash({ go }: { go: (screen: Screen) => void }) {
  useEffect(() => {
    const timer = window.setTimeout(() => go("welcome"), 3000);
    return () => window.clearTimeout(timer);
  }, [go]);
  return (
    <main className="screen splash">
      <Brand />
    </main>
  );
}

function Welcome({ go }: { go: (screen: Screen) => void }) {
  return (
    <main className="screen welcome">
      <Brand light />
      <p className="tagline">
        Good food, just a tap away.
        <br />
        Your next meal awaits.
      </p>
      <section className="welcome-sheet">
        <h1>WELCOME</h1>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt
          ut labore et dolore magna aliqua.
          <br />
          Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
          commodo consequat.
        </p>
        <div className="welcome-actions">
          <button onClick={() => go("login")}>Sign In</button>
          <button onClick={() => go("login")}>Sign Up</button>
        </div>
      </section>
    </main>
  );
}

function Login({ go }: { go: (screen: Screen) => void }) {
  return (
    <main className="screen login">
      <img className="login-logo" src={assets.logoWhite} alt="Dapur Serpong" />
      <form
        className="login-card"
        onSubmit={(event) => {
          event.preventDefault();
          go("home");
        }}
      >
        <h1>WELCOME BACK!</h1>
        <label>
          Email
          <input type="email" defaultValue="dapurserpong@gmail.com" />
        </label>
        <label>
          Password
          <input type="password" defaultValue="dapurserpong123" />
        </label>
        <label className="remember">
          <input type="checkbox" /> Remember me
        </label>
        <button className="primary" type="submit">
          Sign In
        </button>
        <button className="social" type="button">
          <img src={assets.google} alt="" /> Sign in with Google
        </button>
        <button className="social" type="button">
          <img src={assets.facebook} alt="" /> Sign in with Facebook
        </button>
      </form>
    </main>
  );
}

function Home({ go }: { go: (screen: Screen) => void }) {
  const [service, setService] = useState("Dine In");
  const services = [
    ["Dine In", assets.serviceDine],
    ["Take Away", assets.serviceTakeaway],
    ["D-Go", assets.serviceGo],
    ["Event", assets.serviceEvent],
    ["Catering", assets.serviceCatering],
  ];
  return (
    <main className="screen app-screen home-screen">
      <header className="home-header">
        <button className="avatar-button" onClick={() => go("profile")}>
          <img src={assets.avatar} alt="Profile" />
        </button>
        <div>
          <strong>Hi, DapurSerpong!</strong>
          <p>Mau makan apa hari ini?</p>
        </div>
      </header>
      <div className="services">
        {services.map(([name, icon]) => (
          <button
            key={name}
            className={service === name ? "selected" : ""}
            onClick={() => setService(name)}
          >
            <img src={icon} alt="" />
            <span>{name}</span>
          </button>
        ))}
      </div>
      <div className="search-box">
        <span>Mau makan apa hari ini?</span>
        <img src={assets.search} alt="Cari" />
      </div>
      <h2>Today’s Recommendation</h2>
      <div className="recommend yellow">
        <img src={assets.saltedEgg} alt="" />
        <img src={assets.riceWhite} alt="" />
        <img src={assets.vegetable} alt="" />
        <img src={assets.icedTea} alt="" />
      </div>
      <div className="recommend black">
        <img src={assets.soupCorn} alt="" />
        <img src={assets.riceRed} alt="" />
        <img src={assets.orangeJuice} alt="" />
      </div>
      <h2>Rekomendasi Resto</h2>
      <button className="restaurant-card" onClick={() => go("menu")}>
        <img src={assets.restaurant} alt="" />
        <span>
          <strong>Pondok Makan 14</strong>
          <small>Jl. Scientie Apartment Ruko, Gading S...</small>
          <b>
            ★ <em>4.9</em>
          </b>
        </span>
      </button>
      <button className="restaurant-card">
        <img src={assets.restaurant2} alt="" />
        <span>
          <strong>Dapur Nusa</strong>
          <small>Jl. Boulevard Raya, Gading Serpong</small>
          <b>
            ★ <em>4.8</em>
          </b>
        </span>
      </button>
      <BottomNav active="home" go={go} />
    </main>
  );
}

function Promo({ go }: { go: (screen: Screen) => void }) {
  const [checked, setChecked] = useState(false);
  return (
    <main className="screen app-screen promo-screen">
      <section className="check-card">
        <div>
          <h1>Daily Check-In</h1>
          <button onClick={() => setChecked(true)}>{checked ? "Checked" : "Check-In"}</button>
        </div>
        <div className="check-stars">
          {Array.from({ length: 7 }, (_, index) => (
            <span key={index}>{checked || index < 6 ? "★" : ""}</span>
          ))}
        </div>
      </section>
      <div className="section-title">
        <h2>Promo</h2>
        <button>See more</button>
      </div>
      <section className="promo-card sale">
        <div className="burst">12.12</div>
        <strong>
          BUY
          <br />
          GET
        </strong>
        <b>1</b>
        <small>*syarat &amp; ketentuan berlaku</small>
      </section>
      <section className="promo-card discount">
        <strong>
          10%
          <br />
          OFF
        </strong>
        <img src={assets.vegetable} alt="" />
      </section>
      <section className="promo-card code">
        <strong>
          Punya kode
          <br />
          promo?
        </strong>
        <b>
          Click
          <br />
          Here!
        </b>
      </section>
      <BottomNav active="promo" go={go} />
    </main>
  );
}

function FoodRow({ image, name, price }: { image: string; name: string; price: string }) {
  return (
    <div className="history-food">
      <img src={image} alt="" />
      <div>
        <strong>{name}</strong>
        <small>lorem ipsum dolor sit amet</small>
        <b>{price}</b>
      </div>
    </div>
  );
}

function Activity({ progress, go }: { progress: boolean; go: (screen: Screen) => void }) {
  return (
    <main className="screen app-screen activity-screen">
      <div className="tabs">
        <button className={!progress ? "active" : ""} onClick={() => go("history")}>
          History
        </button>
        <button className={progress ? "active" : ""} onClick={() => go("progress")}>
          On Progress
        </button>
      </div>
      {!progress && <p className="date">20 November 2026</p>}
      <section className={`activity-card ${progress ? "progress-card" : ""}`}>
        <h1>{progress ? "Rice Bowl Mantap" : "Pondok Makan 14"}</h1>
        {progress ? (
          <>
            <FoodRow image={assets.riceRed} name="Nasi Merah" price="Rp7.000" />
            <FoodRow image={assets.katsu} name="Rice Bowl" price="Rp10.000" />
            <FoodRow image={assets.icedTea} name="Es Teh" price="Rp4.000" />
          </>
        ) : (
          <>
            <FoodRow image={assets.riceWhite} name="Nasi Putih" price="Rp5.000" />
            <FoodRow image={assets.katsu} name="Chicken Katsu" price="Rp10.000" />
          </>
        )}
        <div className="activity-actions">
          <button>{progress ? "Dine In" : "Take Away"}</button>
          <button>{progress ? "Check" : "Pesan Lagi"}</button>
        </div>
      </section>
      <BottomNav active="activity" go={go} />
    </main>
  );
}

function Profile({ go }: { go: (screen: Screen) => void }) {
  return (
    <main className="screen app-screen profile-screen">
      <section className="profile-card">
        <img src={assets.profile} alt="" />
        <strong>Hi, DapurSerpong!</strong>
      </section>
      <div className="profile-links">
        <button>Edit Profile</button>
        <button>Keamanan Akun</button>
        <button>Admin DapurSerpong</button>
        <button>Metode Pembayaran</button>
      </div>
      <BottomNav active="profile" go={go} />
    </main>
  );
}

function Menu({ go }: { go: (screen: Screen) => void }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [counts, setCounts] = useState<Record<string, number>>({
    "Nasi Putih": 1,
    "Chicken Katsu": 1,
    "Es Teh": 1,
  });
  const visible = useMemo(
    () =>
      menuItems.filter(
        (item) =>
          (category === "All" || item.category === category) &&
          item.name.toLowerCase().includes(query.toLowerCase()),
      ),
    [category, query],
  );
  const total = menuItems.reduce((sum, item) => sum + (counts[item.name] || 0), 0);
  return (
    <main className="screen menu-screen">
      <header className="menu-header">
        <button className="back" onClick={() => go("home")}>
          Back
        </button>
        <strong>Menu Pondok Makan 14</strong>
        <button className="cart">
          <img src={assets.cart} alt="Keranjang" />
          {total > 0 && <span>{total}</span>}
        </button>
      </header>
      <div className="menu-search">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari di Pondok Makan 14"
        />
        <img src={assets.search} alt="" />
      </div>
      <div className="category-tabs">
        {["All", "Nasi", "Lauk", "Minum"].map((item) => (
          <button
            className={category === item ? "active" : ""}
            onClick={() => setCategory(item)}
            key={item}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="menu-list">
        {visible.map((item) => (
          <article className="menu-item" key={item.name}>
            <img src={item.image} alt="" />
            <div>
              <strong>{item.name}</strong>
              <b>Rp{item.price.toLocaleString("id-ID")}</b>
              {counts[item.name] ? <small>{counts[item.name]} porsi</small> : null}
            </div>
            <button
              onClick={() =>
                setCounts((old) => ({ ...old, [item.name]: (old[item.name] || 0) + 1 }))
              }
            >
              + Tambah
            </button>
          </article>
        ))}
      </div>
    </main>
  );
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("splash");
  const content =
    screen === "splash" ? (
      <Splash go={setScreen} />
    ) : screen === "welcome" ? (
      <Welcome go={setScreen} />
    ) : screen === "login" ? (
      <Login go={setScreen} />
    ) : screen === "home" ? (
      <Home go={setScreen} />
    ) : screen === "promo" ? (
      <Promo go={setScreen} />
    ) : screen === "history" ? (
      <Activity progress={false} go={setScreen} />
    ) : screen === "progress" ? (
      <Activity progress go={setScreen} />
    ) : screen === "profile" ? (
      <Profile go={setScreen} />
    ) : (
      <Menu go={setScreen} />
    );
  return <div className="app-root">{content}</div>;
}

