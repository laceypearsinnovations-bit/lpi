import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { Capabilities } from "../components/Capabilities";
import { PageMetadata } from "../components/PageMetadata";
import { WebsitePackages } from "../components/WebsitePackages";

export default function Service(): React.JSX.Element {
	const { t } = useTranslation();
	const carePlans = t("pricing.care", { returnObjects: true });
	const terms = t("pricing.terms", { returnObjects: true });

	return (
		<>
			<PageMetadata
				description={t("service.metaDescription")}
				title={t("service.title")}
			/>
			<section
				aria-labelledby="service-title"
				className="page-hero section-pad"
			>
				<div className="site-width">
					<p className="eyebrow">{t("nav.service")}</p>
					<h1 id="service-title">{t("service.heading")}</h1>
					<p className="hero-description">{t("service.description")}</p>
					<div className="actions">
						<a className="action action-primary" href="#pricing">
							{t("service.cta")}
						</a>
					</div>
				</div>
			</section>
			<Capabilities detailed />
			<WebsitePackages detailed />
			<section aria-labelledby="care-title" className="section-pad">
				<div className="site-width">
					<h2 id="care-title">{t("pricing.careHeading")}</h2>
					<div className="care-grid">
						{carePlans.map(({ title, price, description }) => (
							<article key={title} className="package-card">
								<h3>{title}</h3>
								<p className="care-price">
									<strong>{price}</strong> {t("pricing.monthly")}
								</p>
								<p>{description}</p>
							</article>
						))}
					</div>
					<p className="section-intro">{t("pricing.careNote")}</p>
				</div>
			</section>
			<section
				aria-labelledby="terms-title"
				className="section-pad pricing-section"
			>
				<div className="site-width terms-inner">
					<h2 id="terms-title">{t("pricing.termsHeading")}</h2>
					<div>
						{terms.map(({ title, description }) => (
							<details key={title}>
								<summary>{title}</summary>
								<p>{description}</p>
							</details>
						))}
						<Link className="action action-green" to="/contact/">
							{t("nav.contact")}
						</Link>
					</div>
				</div>
			</section>
		</>
	);
}
