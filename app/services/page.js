import Image from "next/image";
import Link from "next/link";
import { GALLERY_MEDIA } from "../projects";
import { isFiverrSafeMode } from "../lib/siteMode";
import "./services.css";

const imageServices = GALLERY_MEDIA.filter(
  (item) =>
    item.type === "image" &&
    !item.src.includes("vimeo.com") &&
    !item.src.includes("player.vimeo")
);

export default function ServicePage() {
  return (
    <main className="services-page">
      <header className="services-header">
        <p className="services-eyebrow">What we do</p>
        <h1 className="services-title">Our Services</h1>
        <p className="services-intro">
          Professional creative and digital services from video and motion to web,
          design, and social.
        </p>
      </header>

      <section className="services-list">
        {imageServices.map((item, i) => (
          <article
            key={item.label}
            className="service-card"
            style={{
              zIndex: i + 1,
            }}
          >
            <div className="service-card-inner">
              <div className="service-card-copy">
                <span className="service-badge">
                  <span className="service-badge-dot" />
                  Service
                </span>

                <h2 className="service-card-title">{item.label}</h2>

                <p className="service-card-desc">
                  {item.description ||
                    `Professional ${item.label.toLowerCase()} tailored to your brand and goals.`}
                </p>

                <Link href={isFiverrSafeMode ? "/portfolio" : "/#contact"} className="service-cta">
                  {isFiverrSafeMode ? "View Portfolio" : "Book Us Now"}
                  <span className="service-cta-arrow">→</span>
                </Link>
              </div>

              <div className="service-card-media">
                <Image
                  src={item.src}
                  className="service-card-img"
                  width={640}
                  height={480}
                  alt={`${item.label} service`}
                />
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
