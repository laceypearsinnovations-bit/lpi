import { useTranslation } from "react-i18next";
import { Link } from "react-router";

export function Capabilities({
	detailed = false,
}: {
	detailed?: boolean;
}): React.JSX.Element {
	const { t } = useTranslation();
	const capabilities = t("capabilities.items", { returnObjects: true });

	return (
		<section aria-labelledby="capabilities-title" className="section-pad">
			<div className="site-width">
				<div className="section-heading">
					<div>
						<p className="eyebrow">{t("capabilities.eyebrow")}</p>
						<h2 id="capabilities-title">{t("capabilities.heading")}</h2>
						<p className="section-intro">{t("capabilities.description")}</p>
					</div>
					{!detailed && (
						<Link className="text-link" to="/service/">
							{t("capabilities.link")}
						</Link>
					)}
				</div>
				<div className="capability-grid">
					{capabilities.map(({ title, description, details }) => (
						<article key={title} className="capability-card">
							<span aria-hidden="true" className="capability-icon">
								<span />
							</span>
							<h3>{title}</h3>
							<p>{description}</p>
							{detailed && <p className="capability-details">{details}</p>}
						</article>
					))}
				</div>
			</div>
		</section>
	);
}
