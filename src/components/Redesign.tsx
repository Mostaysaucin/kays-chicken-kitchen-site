"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  LOCATIONS,
  EMAIL,
  PHONE,
  PHONE_HREF,
  INSTAGRAM_URL,
  FACEBOOK_URL,
  TIKTOK_URL,
  type LocationId,
} from "@/lib/constants";

export type FeaturedPrices = {
  wings: string;
  seafood: string;
  waffles: string;
};

function LocationHours({ location }: { location: LocationId }) {
  const data = LOCATIONS[location];
  return (
    <div>
      <dl className="location-hours" aria-label={data.name + " opening hours"}>
        {data.hours.map(({ days, time }) => (
          <div key={days}>
            <dt>{days}</dt>
            <dd>{time}</dd>
          </div>
        ))}
      </dl>
      {data.hoursNote && <p>{data.hoursNote}</p>}
    </div>
  );
}

export default function Redesign({ prices }: { prices: FeaturedPrices }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [marqueePaused, setMarqueePaused] = useState(false);
  const [pendingLocation, setPendingLocation] = useState<LocationId | null>(
    null,
  );
  const [openedFromPicker, setOpenedFromPicker] = useState(false);
  const [policyAgreed, setPolicyAgreed] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const firstLocationRef = useRef<HTMLButtonElement>(null);
  const policyCloseRef = useRef<HTMLButtonElement>(null);
  const previousOverflow = useRef<string | null>(null);
  const orderTrigger = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 36);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    const desktop = window.matchMedia("(min-width: 901px)");
    const closeDesktopMenu = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    desktop.addEventListener("change", closeDesktopMenu);
    return () => {
      window.removeEventListener("scroll", updateHeader);
      desktop.removeEventListener("change", closeDesktopMenu);
      if (previousOverflow.current !== null)
        document.body.style.overflow = previousOverflow.current;
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onEscape);
    return () => document.removeEventListener("keydown", onEscape);
  }, [menuOpen]);

  useEffect(() => {
    if (!dialogRef.current?.open) return;
    if (pendingLocation !== null) {
      policyCloseRef.current?.focus();
    } else {
      firstLocationRef.current?.focus();
    }
  }, [pendingLocation]);

  const closeMenu = () => setMenuOpen(false);
  const openOrderModal = (location: LocationId | null) => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    orderTrigger.current = menuOpen
      ? menuToggleRef.current
      : (document.activeElement as HTMLElement);
    setPendingLocation(location);
    setOpenedFromPicker(location === null);
    setPolicyAgreed(false);
    closeMenu();
    previousOverflow.current = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
  };
  const openOrder = () => openOrderModal(null);
  const restoreScroll = () => {
    setPendingLocation(null);
    setOpenedFromPicker(false);
    setPolicyAgreed(false);
    if (previousOverflow.current !== null) {
      document.body.style.overflow = previousOverflow.current;
      previousOverflow.current = null;
    }
    orderTrigger.current?.focus({ preventScroll: true });
  };
  const closeOrder = () => dialogRef.current?.close();

  return (
    <>
      <div className="announcement" role="region" aria-label="Announcement">
        <span>
          Now serving Tampa late — Bearss Ave. open until midnight Fri–Sat
        </span>
        <span className="rating">
          <span aria-hidden="true">★</span> 4.4 from 776+ locals
        </span>
      </div>
      <header className={scrolled ? "header scrolled" : "header"}>
        <a
          href="#top"
          className="brand"
          aria-label="Kay's Chicken Kitchen home"
        >
          <Image
            src="/images/kays-kitchen-logo.png"
            width={118}
            height={79}
            alt=""
          />
        </a>
        <nav className="nav" aria-label="Main navigation">
          <a href="#menu">Menu</a>
          <a href="#story">Our Story</a>
          <a href="#locations">Locations</a>
          <a href="#catering">Catering</a>
        </nav>
        <div className="header-actions">
          <a className="phone" href={PHONE_HREF}>
            <span aria-hidden="true">⌕</span> <span>{PHONE}</span>
          </a>
          <button
            type="button"
            onClick={openOrder}
            className="order-btn header-order js-order"
          >
            Order online{" "}
            <span className="arrow" aria-hidden="true">
              ↗
            </span>
          </button>
          <button
            className="hamburger"
            ref={menuToggleRef}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-controls="mobileNav"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>
        <nav
          className={menuOpen ? "mobile-nav open" : "mobile-nav"}
          id="mobileNav"
          onClick={closeMenu}
          aria-label="Mobile navigation"
        >
          <a href="#menu">Menu</a>
          <a href="#story">Our Story</a>
          <a href="#locations">Locations</a>
          <a href="#catering">Catering</a>
          <button type="button" onClick={openOrder} className="js-order">
            Order online <span aria-hidden="true">→</span>
          </button>
        </nav>
      </header>

      <main id="main-content">
        <section className="hero" id="top">
          <div className="hero-image" aria-hidden="true"></div>
          <div className="hero-content">
            <p className="eyebrow light">
              <span className="dot" aria-hidden="true"></span> Black-owned ·
              Woman-owned · Est. 2017
            </p>
            <h1>
              Your new <span>chicken spot.</span>
            </h1>
            <p className="hero-copy">
              Crispy Chicago-style chicken & fish, made fresh in Tampa with the
              sauce everybody talks about.
            </p>
            <div className="hero-actions">
              <button
                type="button"
                onClick={openOrder}
                className="order-btn hero-order js-order"
              >
                Start your order <span aria-hidden="true">↘</span>
              </button>
              <a className="text-btn" href="#menu">
                Explore the menu <span aria-hidden="true">↘</span>
              </a>
            </div>
            <div className="hero-trust">
              <div className="faces" aria-hidden="true">
                <span>J</span>
                <span>S</span>
                <span>K</span>
              </div>
              <p>
                <strong>29K+ people</strong> follow the flavor
                <br />
                from Chicago to Tampa Bay.
              </p>
            </div>
          </div>
          <a href="#story" className="side-note">
            <span className="side-note-top">The real deal</span>
            <span className="side-note-main">
              Chicago mild
              <br />
              sauce
            </span>
            <span className="side-note-arrow" aria-hidden="true">
              ↘
            </span>
          </a>
          <div className="scroll-note" aria-hidden="true">
            <span>Scroll to get hungry</span>
            <span className="scroll-line"></span>
          </div>
        </section>
        <section className="marquee" aria-label="Menu favorites">
          <div
            className={marqueePaused ? "marquee-inner paused" : "marquee-inner"}
          >
            <div className="marquee-group">
              <span>Whole wings</span>
              <i aria-hidden="true">✦</i>
              <span>Catfish</span>
              <i aria-hidden="true">✦</i>
              <span>Chicago mild sauce</span>
              <i aria-hidden="true">✦</i>
              <span>Chicken & waffle</span>
              <i aria-hidden="true">✦</i>
              <span aria-hidden="true">Whole wings</span>
              <i aria-hidden="true">✦</i>
              <span aria-hidden="true">Catfish</span>
              <i aria-hidden="true">✦</i>
              <span aria-hidden="true">Chicago mild sauce</span>
              <i aria-hidden="true">✦</i>
              <span aria-hidden="true">Chicken & waffle</span>
              <i aria-hidden="true">✦</i>
            </div>
            <div className="marquee-group" aria-hidden="true">
              <span>Whole wings</span>
              <i>✦</i>
              <span>Catfish</span>
              <i>✦</i>
              <span>Chicago mild sauce</span>
              <i>✦</i>
              <span>Chicken & waffle</span>
              <i>✦</i>
              <span>Whole wings</span>
              <i>✦</i>
              <span>Catfish</span>
              <i>✦</i>
              <span>Chicago mild sauce</span>
              <i>✦</i>
              <span>Chicken & waffle</span>
              <i>✦</i>
            </div>
          </div>
          <button
            type="button"
            className="marquee-toggle"
            aria-pressed={marqueePaused}
            aria-label={
              marqueePaused
                ? "Play scrolling menu favorites"
                : "Pause scrolling menu favorites"
            }
            onClick={() => setMarqueePaused((paused) => !paused)}
          >
            <span aria-hidden="true">{marqueePaused ? "▶" : "❚❚"}</span>
          </button>
        </section>

        <section className="signature" id="story">
          <div className="kicker">
            <span>01</span> A Tampa original
          </div>
          <div className="signature-grid">
            <div className="statement">
              <h2>
                One sauce.
                <br />
                <em>No shortcuts.</em>
              </h2>
              <p>
                Ms. Kay brought the taste of Chicago’s South Side to Tampa—and
                made it a local ritual. Tangy, sweet, just a little heat. No
                ketchup needed.
              </p>
              <a href="#locations" className="underline">
                Find your closest Kay’s →
              </a>
            </div>
            <div className="sauce-photo">
              <Image
                src="/images/food/wing-sauce-kitchen.jpg"
                width={800}
                height={1740}
                alt="Gloved hands pulling apart a freshly fried pizza puff in Kay’s kitchen"
                loading="lazy"
              />
              <div className="stamp">
                <span>Since</span>
                <strong>2017</strong>
                <span>Tampa, FL</span>
              </div>
            </div>
            <div className="facts">
              <div>
                <strong>2</strong>
                <span>
                  Tampa locations
                  <br />
                  to serve you
                </span>
              </div>
              <div>
                <strong>
                  4.4<span className="small">/5</span>
                </strong>
                <span>
                  Stars from people
                  <br />
                  who know chicken
                </span>
              </div>
              <div>
                <strong>
                  776<span className="small">+</span>
                </strong>
                <span>
                  Five-star moments
                  <br />
                  and counting
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="menu" id="menu">
          <div className="menu-heading">
            <div>
              <p className="eyebrow">The favorites</p>
              <h2>
                Start with a<br />
                <span>classic.</span>
              </h2>
            </div>
            <a href="#locations" className="round-link">
              <span>
                See
                <br />
                menu
              </span>
              <span aria-hidden="true">↘</span>
            </a>
          </div>
          <div className="menu-cards">
            <article className="menu-card">
              <div className="card-img"></div>
              <div className="card-overlay"></div>
              <div className="card-content">
                <span className="card-number">01</span>
                <div>
                  <h3>Whole Wings</h3>
                  <p>Crispy, seasoned, and made for mild sauce.</p>
                </div>
                <div className="card-bottom">
                  <span>From {prices.wings}</span>
                  <button
                    type="button"
                    onClick={openOrder}
                    className="js-order"
                    aria-label="Order whole wings"
                  >
                    →
                  </button>
                </div>
              </div>
            </article>
            <article className="menu-card">
              <div className="card-img"></div>
              <div className="card-overlay"></div>
              <div className="card-content">
                <span className="card-number">02</span>
                <div>
                  <h3>Catfish & Shrimp</h3>
                  <p>Golden seafood baskets with all the fixings.</p>
                </div>
                <div className="card-bottom">
                  <span>From {prices.seafood}</span>
                  <button
                    type="button"
                    onClick={openOrder}
                    className="js-order"
                    aria-label="Order catfish and shrimp"
                  >
                    →
                  </button>
                </div>
              </div>
            </article>
            <article className="menu-card">
              <div className="card-img"></div>
              <div className="card-overlay"></div>
              <div className="card-content">
                <span className="card-number">03</span>
                <div>
                  <h3>Chicken & Waffle</h3>
                  <p>The sweet-and-savory late-night favorite.</p>
                </div>
                <div className="card-bottom">
                  <span>From {prices.waffles}</span>
                  <button
                    type="button"
                    onClick={openOrder}
                    className="js-order"
                    aria-label="Order chicken and waffle"
                  >
                    →
                  </button>
                </div>
              </div>
            </article>
          </div>
          <div className="menu-callout">
            <div className="callout-icon" aria-hidden="true">
              K
            </div>
            <p>
              <strong>Every order gets the signature treatment.</strong> Choose
              your seasoning: Lite, Regular, or Extra. Then let the mild sauce
              do its thing.
            </p>
            <button
              type="button"
              onClick={openOrder}
              className="underline js-order"
            >
              Order your way →
            </button>
          </div>
        </section>

        <section className="experience">
          <div className="experience-copy">
            <p className="eyebrow light">The Kay’s difference</p>
            <h2>
              Hot. Fresh.
              <br />
              <span>Worth the drive.</span>
            </h2>
            <p>
              Every plate is cooked to order. That wait? It is the crisp you
              came for.
            </p>
            <div className="difference-list">
              <span>
                <i aria-hidden="true"></i> Made fresh to order
              </span>
              <span>
                <i aria-hidden="true"></i> Chicago-style seasoning
              </span>
              <span>
                <i aria-hidden="true"></i> Sauce with every meal
              </span>
            </div>
          </div>
          <div className="quote-panel">
            <div className="stars" role="img" aria-label="5 out of 5 stars">
              <span aria-hidden="true">★★★★★</span>
            </div>
            <blockquote>
              “The best chicken I’ve ever tasted. The flavor will have you
              coming back for more.”
            </blockquote>
            <cite>Marcus T. · Google review</cite>
          </div>
        </section>

        <section className="locations" id="locations">
          <div className="locations-top">
            <div>
              <p className="eyebrow">Come hungry</p>
              <h2>
                Pick a side
                <br />
                of <em>Tampa.</em>
              </h2>
            </div>
            <p className="locations-intro">
              Two locations. One unmistakable taste. Select a kitchen and we’ll
              get you to the good part.
            </p>
          </div>
          <div className="location-grid">
            <article className="location-card causeway">
              <div className="location-top">
                <span>01</span>
                <span>{LOCATIONS.causeway.type}</span>
              </div>
              <div className="location-main">
                <div>
                  <h3>
                    Causeway
                    <br />
                    Blvd.
                  </h3>
                  <address>
                    10323 Causeway Blvd.
                    <br />
                    Tampa, FL 33619
                  </address>
                  <p className="payment-note">{LOCATIONS.causeway.paymentNote}</p>
                </div>
                <span className="pin" aria-hidden="true">
                  ⌖
                </span>
              </div>
              <div className="location-footer">
                <LocationHours location="causeway" />
                <button
                  type="button"
                  onClick={() => openOrderModal("causeway")}
                  className="location-order-btn"
                  aria-label="Order online from Causeway Blvd"
                >
                  Order here <span aria-hidden="true">→</span>
                </button>
              </div>
            </article>
            <article className="location-card bearss">
              <div className="location-top">
                <span>02</span>
                <span>{LOCATIONS.bearss.type}</span>
              </div>
              <div className="location-main">
                <div>
                  <h3>
                    Bearss
                    <br />
                    Ave.
                  </h3>
                  <address>
                    2808 E Bearss Ave.
                    <br />
                    Tampa, FL 33613
                  </address>
                  <p className="payment-note">{LOCATIONS.bearss.paymentNote}</p>
                </div>
                <span className="pin" aria-hidden="true">
                  ⌖
                </span>
              </div>
              <div className="location-footer">
                <LocationHours location="bearss" />
                <button
                  type="button"
                  onClick={() => openOrderModal("bearss")}
                  className="location-order-btn"
                  aria-label="Order online from Bearss Ave"
                >
                  Order here <span aria-hidden="true">→</span>
                </button>
              </div>
            </article>
          </div>
        </section>

        <section className="catering" id="catering">
          <p className="eyebrow">Bring Kay’s with you</p>
          <h2>
            Big flavor for
            <br />
            <span>your people.</span>
          </h2>
          <p>
            Office lunch, family reunion, game day, or just a very good reason
            to gather.
          </p>
          <a href={`mailto:${EMAIL}`} className="order-btn">
            Plan your catering <span aria-hidden="true">→</span>
          </a>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-brand">
          <Image
            src="/images/kays-kitchen-logo.png"
            width={118}
            height={79}
            alt="Kay's Chicken Kitchen"
          />
          <p>
            Chicago flavor, Tampa heat.
            <br />
            Made with heart since 2017.
          </p>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          <a href="#menu">Menu</a>
          <a href="#story">Our story</a>
          <a href="#locations">Locations</a>
          <a href="#catering">Catering</a>
        </nav>
        <nav className="social-links" aria-label="Social media">
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">
            Facebook
          </a>
          <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer">
            TikTok
          </a>
        </nav>
        <div className="footer-bottom">
          <span>© 2026 Kay’s Chicken Kitchen</span>
          <span>Black-owned · Woman-owned</span>
        </div>
      </footer>

      <dialog
        className="modal-backdrop"
        ref={dialogRef}
        aria-labelledby="orderTitle"
        aria-describedby="orderDescription"
        onClose={restoreScroll}
        onKeyDown={(event) => {
          if (event.key !== "Tab") return;
          const controls = event.currentTarget.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], input:not([disabled])',
          );
          const first = controls[0];
          const last = controls[controls.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last?.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first?.focus();
          }
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeOrder();
        }}
      >
        <div className="modal">
          {pendingLocation === null ? (
            <>
              <button
                type="button"
                className="close"
                onClick={closeOrder}
                autoFocus
                aria-label="Close order options"
              >
                ×
              </button>
              <p className="eyebrow">Order fresh</p>
              <h2 id="orderTitle">
                Which kitchen
                <br />
                is cooking for you?
              </h2>
              <p className="modal-copy" id="orderDescription">
                Choose a location to see its live menu and start your order.
              </p>
              <button
                ref={firstLocationRef}
                type="button"
                className="location-option"
                onClick={() => {
                  setPendingLocation("causeway");
                  setPolicyAgreed(false);
                }}
              >
                <span className="option-number">01</span>
                <span>
                  <strong>Causeway Blvd.</strong>
                  <small>{LOCATIONS.causeway.type}</small>
                  <small>{LOCATIONS.causeway.paymentNote}</small>
                </span>
                <span aria-hidden="true">→</span>
              </button>
              <button
                type="button"
                className="location-option"
                onClick={() => {
                  setPendingLocation("bearss");
                  setPolicyAgreed(false);
                }}
              >
                <span className="option-number">02</span>
                <span>
                  <strong>Bearss Ave.</strong>
                  <small>{LOCATIONS.bearss.type} · Late night</small>
                  <small>{LOCATIONS.bearss.paymentNote}</small>
                </span>
                <span aria-hidden="true">→</span>
              </button>
            </>
          ) : (
            <>
              <button
                ref={policyCloseRef}
                type="button"
                className="close"
                onClick={closeOrder}
                autoFocus
                aria-label="Close order policy notice"
              >
                ×
              </button>
              <p className="eyebrow">
                Important notice · {LOCATIONS[pendingLocation].name}
              </p>
              <h2 id="orderTitle">
                Card &amp; ID
                <br />
                required
              </h2>
              <div className="policy-box" id="orderDescription">
                <p className="policy-effective">Effective January 1, 2027</p>
                <p>
                  Due to increased fraud, when paying by card for an online
                  order, you must bring the{" "}
                  <strong>physical card used to pay</strong> and a{" "}
                  <strong>matching valid photo ID</strong> at pickup.
                </p>
              </div>
              <label className="policy-agree">
                <input
                  type="checkbox"
                  checked={policyAgreed}
                  onChange={(event) => setPolicyAgreed(event.target.checked)}
                />
                <span>
                  I understand and agree that starting January 1, 2027, when
                  paying by card, I must bring the card used to pay and a
                  matching photo ID to pick up my order.
                </span>
              </label>
              <div className="modal-actions">
                {policyAgreed ? (
                  <a
                    className="order-btn modal-continue"
                    href={LOCATIONS[pendingLocation].orderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeOrder}
                  >
                    I Agree — Order from {LOCATIONS[pendingLocation].name}{" "}
                    <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    className="order-btn modal-continue"
                    disabled
                  >
                    I Agree — Order from {LOCATIONS[pendingLocation].name}{" "}
                    <span aria-hidden="true">↗</span>
                  </button>
                )}
                <button
                  type="button"
                  className="modal-cancel"
                  onClick={closeOrder}
                >
                  Cancel
                </button>
              </div>
              {openedFromPicker && (
                <button
                  type="button"
                  className="modal-back"
                  onClick={() => {
                    setPendingLocation(null);
                    setPolicyAgreed(false);
                  }}
                >
                  ← Choose a different location
                </button>
              )}
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
