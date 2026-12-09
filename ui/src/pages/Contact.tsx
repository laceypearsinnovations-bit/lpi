import { useTranslation } from "react-i18next";
import { PageMetadata } from "../components/PageMetadata";

const contactEmail =
	import.meta.env.VITE_CONTACT_EMAIL?.trim() ||
	"laceypearsinnovations@gmail.com";

export default function Contact(): React.JSX.Element {
	const { t } = useTranslation();
	const emailLink = `mailto:${contactEmail}?subject=${encodeURIComponent(t("contact.emailSubject"))}`;

	return (
		<>
			<PageMetadata
				description={t("contact.metaDescription")}
				title={t("contact.title")}
			/>
			<section
				aria-labelledby="contact-title"
				className="page-hero section-pad"
			>
				<div className="site-width contact-grid">
					<div>
						<p className="eyebrow">{t("nav.contact")}</p>
						<h1 id="contact-title">{t("contact.heading")}</h1>
						<p className="hero-description">{t("contact.description")}</p>
						<div className="actions">
							<a className="action action-primary" href={emailLink}>
								{t("contact.emailCta")}
							</a>
							<a className="text-link contact-email" href={emailLink}>
								{contactEmail}
							</a>
						</div>
					</div>
					<div className="contact-brief">
						<h2>{t("contact.briefHeading")}</h2>
						<ul className="check-list">
							{t("contact.brief", { returnObjects: true }).map((item) => (
								<li key={item}>{item}</li>
							))}
						</ul>
					</div>
				</div>
			</section>
		</>
	);
}
