import { useState, useRef } from "react";
import {
  LockKeyhole,
  Search,
  Upload,
  Truck,
  Store,
  Clock3,
  X,
  Phone,
  MapPin,
  Ellipsis,
  Leaf,
  HeartPulse,
} from "lucide-react";
import { stores, demoLink } from "./data";

export function WhatsApp() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" fill="none">
      <path
        d="M4 28l1.8-6A13 13 0 1 1 11 27Z"
        stroke="currentColor"
        strokeWidth="2.4"
      />
      <path
        fill="currentColor"
        d="M11 9c-4 3 0 9 4 12s8 3 9-1c.2-1-4-3-4.6-2.7l-1.7 2c-2-.8-4.5-3.2-5-4.7l1.5-2C14 12 13 8 12 9Z"
      />
    </svg>
  );
}

export function Storefront({ index = 0 }) {
  const s = stores[index];
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState("");
  const modal = useRef();
  const open = (title) => {
    setMode(title);
    modal.current.showModal();
  };
  const results = s.items.filter((item) =>
    item.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const order = "WhatsApp order preview";
  const upload = "Upload Prescription";
  const search = "Search catalog";
  return (
    <div className={"preview theme" + index}>
      <div className="browser">
        <div className="chrome">
          <i />
          <i />
          <i />
          <span>
            <LockKeyhole />
            {s.domain}
          </span>
          <Ellipsis />
        </div>
        <div className="storeNav">
          <strong>
            {index === 2 ? (
              <Leaf />
            ) : index === 1 ? (
              <HeartPulse />
            ) : (
              <img src="/cross.svg" alt="" />
            )}
            {s.name}
          </strong>
          <button onClick={() => open(search)}>Medicines</button>
          <button onClick={() => open("Store details")}>About Us</button>
          <button onClick={() => open("Store details")}>
            <Phone /> Contact
          </button>
        </div>
        <div className="shop">
          <h3>
            {s.title[0]}
            <br />
            <span>{s.title[1]}</span>
          </h3>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              open(search);
            }}
          >
            <input
              aria-label="Search medicines"
              value={query}
              placeholder="Search medicines..."
              onChange={(e) => setQuery(e.target.value)}
            />
            <button aria-label="Search catalog">
              <Search />
            </button>
          </form>
          <button className="rx" onClick={() => open(upload)}>
            <Upload />
            {upload}
          </button>
        </div>
        <div className="services">
          <span>
            <Truck />
            Home Delivery
          </span>
          <span>
            <Store />
            Store Pickup
          </span>
          <span>
            <Clock3 />
            {s.hours}
          </span>
        </div>
      </div>
      <a
        className="wa"
        href={demoLink}
        target="_blank"
        rel="noopener noreferrer"
      >
        <WhatsApp />
        Order on WhatsApp
      </a>
      <dialog
        aria-label={mode}
        ref={modal}
        className="rounded-2xl shadow-xl p-6 m-auto w-96 max-w-[92vw] text-left text-slate-900 backdrop:bg-slate-900/40"
      >
        <button
          aria-label="Close preview"
          className="float-right p-1"
          onClick={() => modal.current.close()}
        >
          <X />
        </button>
        <p className="text-sm text-teal-700 font-semibold">{s.name} · Demo</p>
        <h3 className="my-4 text-xl">{mode}</h3>
        {mode === search ? (
          <>
            <input
              aria-label="Filter catalog"
              className="field"
              placeholder="Search medicines..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {results.map((item) => (
              <button
                key={item}
                className="flex w-full justify-between py-3 border-b border-slate-200 hover:text-teal-700"
                onClick={() => {
                  setQuery(item);
                  setMode(order);
                }}
              >
                {item}
                <span className="text-teal-700">Quick order</span>
              </button>
            ))}
            {!results.length && (
              <p className="mt-3">
                No matches. Try another name or ask the store.
              </p>
            )}
            <button className="btn mt-5" onClick={() => setMode(order)}>
              Ask on WhatsApp
            </button>
          </>
        ) : mode === upload ? (
          <>
            <p>
              Try a sample photo or PDF. Please avoid personal medical
              information. Files stay on your device.
            </p>
            <input
              aria-label="Sample prescription"
              type="file"
              key={mode}
              className="field my-4 file:text-teal-700 file:mr-3"
              accept="image/*,application/pdf"
              onChange={(e) => {
                if (e.target.files.length) setMode("Sample selected");
              }}
            />
          </>
        ) : mode === "Sample selected" ? (
          <p>
            Your file is ready for the pharmacy. This demo doesn’t send or store
            files.
          </p>
        ) : mode === order ? (
          <>
            <p className="rounded-xl p-4 bg-emerald-50">
              Hello {s.name}, can I order {query.trim() || "medicines"} for
              delivery or pickup?
            </p>
            <p className="mt-4 text-sm">
              This sample order stays here. Book a free website demo on WhatsApp.
            </p>
            <a
              className="btn mt-4"
              href={demoLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book Free Demo on WhatsApp
            </a>
          </>
        ) : (
          <>
            <p className="flex gap-2">
              <MapPin />
              {s.city} · {s.hours}
            </p>
            <button className="btn mt-5" onClick={() => setMode(order)}>
              Contact on WhatsApp
            </button>
          </>
        )}
      </dialog>
    </div>
  );
}

export function Demos() {
  const [active, setActive] = useState(0);
  return (
    <section className="wrap section text-center" id="demos">
      <h2>Try a sample store</h2>
      <div className="flex flex-wrap justify-center gap-2 my-9">
        {stores.map(({ tab }, i) => (
          <button
            key={tab}
            aria-pressed={active === i}
            className="rounded-full px-4 py-3 text-sm font-semibold border border-teal-200 aria-pressed:bg-teal-700 aria-pressed:text-white hover:border-teal-700"
            onClick={() => setActive(i)}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="max-w-2xl mx-auto text-left mb-9">
        <Storefront index={active} key={active} />
      </div>
      <p>Try a search, upload a sample file or preview an order.</p>
    </section>
  );
}
