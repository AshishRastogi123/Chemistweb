import { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Menu,
  X,
  ArrowRight,
  CirclePlay,
  Check,
  ChevronDown,
  Star,
  CircleCheck,
  ShieldCheck,
  Zap,
  Plus,
} from "lucide-react";
import { benefits, features, steps, reviews, faq, plans } from "./data";
import { Storefront, Demos, WhatsApp } from "./Storefront";
import { demoLink } from "./data";
import "@fontsource-variable/inter/index.css";
import "@fontsource-variable/plus-jakarta-sans/index.css";
import "./style.css";

const links = ["Features", "Live Demos", "Pricing", "FAQ"];
function Brand() {
  return (
    <a className="brand" href="#top">
      <img src="/cross.svg" alt="" />
      Chemist<span>Web</span>
    </a>
  );
}
function Nav() {
  const [show, toggle] = useState(false);
  return (
    <header
      id="top"
      onKeyDown={(event) => {
        if (event.key === "Escape" && show) {
          toggle(false);
          event.currentTarget.querySelector("[aria-controls]").focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) toggle(false);
      }}
    >
      <div className="wrap flex items-center justify-between h-18 md:h-20">
        <Brand />
        <button
          aria-label="Toggle menu"
          aria-controls="navigation"
          aria-expanded={show}
          className="order-last grid size-11 shrink-0 place-items-center md:hidden"
          onClick={() => toggle(!show)}
        >
          {show ? <X /> : <Menu />}
        </button>
        <nav id="navigation" className={show ? "expanded" : ""}>
          {links.map((l, i) => (
            <a
              href={"#" + ["features", "demos", "pricing", "faq"][i]}
              key={l}
              onClick={() => toggle(false)}
            >
              {l}
            </a>
          ))}
        </nav>
        <a
          className="btn small"
          href={demoLink}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => toggle(false)}
        >
          Get Free Demo <ArrowRight />
        </a>
      </div>
    </header>
  );
}
function Hero() {
  return (
    <section className="hero">
      <div className="wrap heroGrid">
        <div className="copy">
          <div className="badge">
            <i />
            Free Live Demo Available <b>•</b> No Advance Payment
          </div>
          <h1>
            Launch Your
            <br />
            Medical Store's
            <br />
            Website in{" "}
            <span>
              24 Hours
              <svg
                viewBox="0 0 230 15"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M3 13 Q90 -8 226 8 Q232 11 226 12 Q109 3 3 15Z"
                  fill="#2dd4bf"
                />
              </svg>
            </span>
          </h1>
          <p>
            Accept prescriptions online, get direct WhatsApp orders with{" "}
            <strong>0% commission</strong>, and turn Google searches into repeat
            customers. We handle all the tech.
          </p>
          <div className="actions">
            <a
              className="btn"
              href={demoLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book Free Demo <ArrowRight />
            </a>
            <a className="btn outlineBtn" href="#demos">
              <CirclePlay /> View Sample Sites
            </a>
          </div>
          <div className="assurances">
            <span>
              <ShieldCheck />
              No setup fees
            </span>
            <span>
              <Zap />
              Live in 24 hours
            </span>
          </div>
        </div>
        <div className="visual">
          <Plus className="plus one" />
          <Plus className="plus two" />
          <Storefront />
        </div>
      </div>
    </section>
  );
}
function Cards({ data }) {
  return (
    <div className="cards">
      {data.map(([Icon, title, desc], i) => (
        <article key={title}>
          <div className="icon">
            {data === benefits && !i ? <WhatsApp /> : <Icon />}
          </div>
          <h3>{title}</h3>
          <p>{desc}</p>
        </article>
      ))}
    </div>
  );
}
function Pricing({ book }) {
  return (
    <section id="pricing" className="tinted">
      <div className="section wrap">
        <h2>Simple, transparent pricing</h2>
        <p className="text-center mt-4">
          No hidden setup charges. No commission on orders.
        </p>
        <div className="grid md:grid-cols-2 gap-7 mt-12 max-w-4xl mx-auto">
          {plans.map(({ name, tag, price, items, cta }, i) => (
            <article className="plan" key={name}>
              {i === 1 && <b className="popular">Most Popular</b>}
              <small>{tag}</small>
              <h3>{name}</h3>
              <div className="my-4">
                <strong className="text-5xl tracking-tight">₹{price}</strong>
                {i === 1 && " / month"}
              </div>
              <p>
                {i === 1
                  ? "+ 18% GST · ₹589/month total (rounded)"
                  : "No payment required"}
              </p>
              <ul className="my-6 space-y-3">
                {items.map((item) => (
                  <li key={item} className="flex gap-2 text-sm">
                    <Check size={18} className="text-teal-700 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <a
                className={"mt-auto btn " + (!i ? "outlineBtn" : "")}
                href={i ? "#book" : demoLink}
                target={i ? undefined : "_blank"}
                rel="noopener noreferrer"
                onClick={() => book(i)}
              >
                {cta}
                <ArrowRight />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
function Proof() {
  return (
    <>
      <section className="wrap section steps">
        <h2>How it works</h2>
        <Cards data={steps} />
      </section>
      <section className="tinted">
        <div className="wrap section">
          <h2>From pharmacy owners</h2>
          <div className="cards">
            {reviews.map(([name, city, quote]) => (
              <article key={name}>
                <div className="flex gap-1 text-amber-400 mb-5">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} size={17} fill="currentColor" />
                  ))}
                </div>
                <blockquote className="mb-5">“{quote}”</blockquote>
                <strong>{name}</strong>
                <p>Pharmacy owner, {city}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap section" id="faq">
        <h2>Frequently asked questions</h2>
        <div className="mx-auto mt-9 max-w-3xl">
          {faq.map(([q, a]) => (
            <details
              key={q}
              name="faq"
              className="group border-b border-slate-200"
            >
              <summary className="flex justify-between gap-4 cursor-pointer font-semibold py-5">
                {q}
                <ChevronDown className="group-open:rotate-180 shrink-0" />
              </summary>
              <p className="pb-6">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
function Contact({ plan, book, done, setDone }) {
  const [status, setStatus] = useState("idle");
  const sending = status === "sending";

  async function submitRequest(event) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    data.set("plan", plans[plan].option);
    setStatus("sending");
    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
        signal: AbortSignal.timeout(20000),
      });
      if (!response.ok) throw new Error("Submission failed");
      setDone({ owner: data.get("owner"), store: data.get("store"), plan });
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="contact" id="book">
      <div className="wrap section grid min-[1160px]:grid-cols-[2fr_3fr] items-center gap-10">
        <div>
          <h2 className="text-left!">
            Ready to bring your medical store online?
          </h2>
          <p className="mt-4">
            See your own store’s website in 24 hours. No advance payment
            required.
          </p>
        </div>
        {done ? (
          <div
            role="status"
            className="bg-white rounded-2xl p-8 text-slate-900"
          >
            <CircleCheck className="text-teal-700 mb-4" size={40} />
            <h3>Thank you, {done.owner}!</h3>
            <p className="my-4">
              We received your {done.plan ? "website plan" : "free demo"} request
              for {done.store}.
            </p>
            {!done.plan && (
              <a
                className="btn mr-3 mb-3"
                href={demoLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                Book Free Demo on WhatsApp
              </a>
            )}
            <button className="btn" onClick={() => setDone(null)}>
              New request
            </button>
          </div>
        ) : (
          <form
            className="bg-white rounded-2xl p-6 md:p-8 grid sm:grid-cols-2 gap-4 text-slate-900 text-sm font-semibold"
            action="https://formspree.io/f/moewyrnr"
            method="post"
            onSubmit={submitRequest}
          >
            {["Store Name", "Owner Name", "City", "Phone/WhatsApp Number"].map(
              (label, i) => (
                <label key={label}>
                  {label}
                  <input
                    className="field"
                    disabled={sending}
                    name={["store", "owner", "city", "phone"][i]}
                    autoComplete={
                      ["organization", "name", "address-level2", "tel"][i]
                    }
                    type={i === 3 ? "tel" : "text"}
                    required
                    pattern={
                      i === 3 ? "(?:[+]91[ ]?)?[6-9][0-9]{9}" : ".*\\S.*"
                    }
                    title={
                      i === 3
                        ? "Enter a 10-digit Indian mobile number, optionally starting with +91"
                        : "Enter " + label
                    }
                  />
                </label>
              ),
            )}
            <label className="min-w-0">
              Email Address
              <input
                className="field"
                type="email"
                name="email"
                autoComplete="email"
                required
                maxLength={254}
                pattern=".+@.+[.].+"
                title="Enter an email address like name@example.com"
                disabled={sending}
              />
            </label>
            <label className="min-w-0">
              I’d like to
              <select
                name="plan"
                disabled={sending}
                className="field"
                value={plan}
                onChange={(e) => book(Number(e.target.value))}
              >
                {plans.map(({ option }, i) => (
                  <option key={option} value={i}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
            <p className="sm:col-span-2 text-sm font-normal text-slate-600">
              We’ll use your email or phone number to follow up on your request.
            </p>
            {status === "error" && (
              <p role="alert" className="sm:col-span-2 text-red-700">
                We couldn’t confirm your request. Please try again or contact us
                on WhatsApp.
              </p>
            )}
            <button className="btn sm:col-span-2" disabled={sending}>
              {sending ? "Sending…" : plans[plan].option}
              <ArrowRight />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
function App() {
  const [plan, setPlan] = useState(0),
    [done, setDone] = useState(null);
  function book(i) {
    setPlan(i);
    setDone(null);
  }
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <section className="wrap section benefits">
          <h2>
            Why Chemists Need a <span>Website</span>
          </h2>
          <Cards data={benefits} />
        </section>
        <section id="features" className="tinted">
          <div className="wrap section">
            <h2>What every chemist website includes</h2>
            <Cards data={features} />
          </div>
        </section>
        <Demos />
        <Pricing book={book} />
        <Proof />
        <Contact {...{ plan, book, done, setDone }} />
      </main>
      <footer className="wrap flex flex-wrap items-center justify-between gap-5 py-8">
        <Brand />
        <p className="text-sm">© 2026 ChemistWeb. All rights reserved.</p>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
