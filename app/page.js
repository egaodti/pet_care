import Image from "next/image";
import boutiquePhoto from "../pet-care-store.png";
import CareGuide from "./care-guide";

export default function HomePage() {
  return (
    <>
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href="#top">
            <span className="brand-mark" aria-hidden="true"><span className="paw" /></span>
            Good Company
          </a>
          <nav aria-label="Main navigation">
            <a href="#care">Care guide</a>
            <a href="#checklist">Checklist</a>
          </nav>
        </div>
      </header>
      <main>
        <section className="wrap hero" aria-labelledby="hero-title">
          <div>
            <p className="kicker">Everyday pet care</p>
            <h1 id="hero-title">A little care<br />goes <em>a long way.</em></h1>
            <p>Find simple ways to care for your dog or cat, from breakfast to their last play session of the day.</p>
            <a className="cta" href="#care">Explore the care guide <span aria-hidden="true">↘</span></a>
          </div>
          <Image
            src={boutiquePhoto}
            alt="Sunlit pet care boutique with oak shelves, sage-green cabinets, and a golden retriever near the counter"
            sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1240px) 52vw, 595px"
            preload
          />
        </section>
        <CareGuide />
      </main>
      <footer>
        <div className="wrap footer-row">
          <span>Good Company</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
