import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { Capabilities } from "../components/Capabilities";
import { PageMetadata } from "../components/PageMetadata";
import { WebsitePackages } from "../components/WebsitePackages";

export default function Home(): React.JSX.Element {
	const { t } = useTranslation();

	return (
		<>
			<PageMetadata
				description={t("home.metaDescription")}
				title={t("home.title")}
			/>
			<section aria-labelledby="home-title" className="home-hero">
				<div className="site-width hero-inner">
					<div className="hero-copy">
						<p className="eyebrow">{t("home.eyebrow")}</p>
						<h1 id="home-title">
							{t("home.heading")} <span>{t("home.accent")}</span>
						</h1>
						<p className="hero-description">{t("home.description")}</p>
						<div className="actions">
							<Link className="action action-primary" to="/contact/">
								{t("nav.contact")}
							</Link>
							<Link className="action action-outline" to="/service/">
								{t("home.cta")}
							</Link>
						</div>
					</div>
					<figure className="hero-visual">
						<img
							alt={t("home.imageAlt")}
							fetchPriority="high"
							height={800}
							sizes="(min-width: 82rem) 600px, (min-width: 46rem) 45vw, 92vw"
							src="/images/responsive-website-concept.webp"
							srcSet="/images/responsive-website-concept-small.webp 600w, /images/responsive-website-concept.webp 1200w"
							width={1200}
						/>
						<figcaption>{t("home.imageCaption")}</figcaption>
					</figure>
				</div>
			</section>
			<Capabilities />
			<WebsitePackages />
			<section aria-labelledby="about-title" className="section-pad" id="about">
				<div className="site-width about-grid">
					<div>
						<p className="eyebrow">{t("about.eyebrow")}</p>
						<h2 id="about-title">{t("about.heading")}</h2>
					</div>
					<div>
						<p>{t("about.description")}</p>
						<p>{t("about.experience")}</p>
					</div>
				</div>
			</section>
			<section aria-labelledby="closing-title" className="closing-section">
				<div className="site-width closing-inner">
					<div>
						<h2 id="closing-title">{t("contact.closingHeading")}</h2>
						<p>{t("contact.closingDescription")}</p>
					</div>
					<Link className="action action-primary" to="/contact/">
						{t("nav.contact")}
					</Link>
				</div>
			</section>
		</>
	);
}
