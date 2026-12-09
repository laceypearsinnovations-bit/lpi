import { useTranslation } from "react-i18next";
import { Link } from "react-router";

export function WebsitePackages({
	detailed = false,
}: {
	detailed?: boolean;
}): React.JSX.Element {
	const { t } = useTranslation();
	const plans = t("pricing.plans", { returnObjects: true });

	return (
		<section
			aria-labelledby="pricing-title"
			className="section-pad pricing-section"
			id="pricing"
		>
			<div className="site-width">
				<div className="section-heading">
					<div>
						<p className="eyebrow">{t("pricing.eyebrow")}</p>
						<h2 id="pricing-title">{t("pricing.heading")}</h2>
						<p className="section-intro">{t("pricing.description")}</p>
					</div>
					{!detailed && (
						<a className="text-link" href="/service/#pricing">
							{t("pricing.fullDetails")}
						</a>
					)}
				</div>
				<div className="package-grid">
					{plans.map(
						(
							{ title, price, description, features, audience, note },
							index
						) => (
							<article key={title} className="package-card">
								<h3>{title}</h3>
								<p className="package-price">
									<span>{index < 2 ? t("pricing.starting") : ""}</span>
									<strong>{price}</strong>
								</p>
								<p>{description}</p>
								<ul className="check-list">
									{(detailed ? features : features.slice(0, 3)).map(
										(feature) => (
											<li key={feature}>{feature}</li>
										)
									)}
								</ul>
								{detailed && (
									<div className="package-context">
										<p>
											<strong>{t("pricing.bestFor")}</strong> {audience}
										</p>
										{note && <p>{note}</p>}
									</div>
								)}
								<Link className="action action-outline" to="/contact/">
									{t("nav.contact")}
								</Link>
							</article>
						)
					)}
				</div>
			</div>
		</section>
	);
}
