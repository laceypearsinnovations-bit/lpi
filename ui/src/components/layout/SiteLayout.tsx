import { type ReactNode, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, NavLink } from "react-router";
import { setLanguage } from "../../common/i18n";
import "../../styles/site.css";

function Wordmark(): React.JSX.Element {
	const { t } = useTranslation();

	return (
		<Link className="site-wordmark" to="/">
			<img
				alt={t("siteName")}
				height={167}
				src="/images/lpi-wordmark.webp"
				width={288}
			/>
		</Link>
	);
}

export function SiteLayout({
	children,
}: {
	children: ReactNode;
}): React.JSX.Element {
	const { t, i18n } = useTranslation();
	const nextLanguage = i18n.resolvedLanguage === "es" ? "en" : "es";
	const header = useRef<HTMLElement>(null);
	const [headerHidden, setHeaderHidden] = useState(false);

	useEffect(() => {
		const mobile = window.matchMedia("(width < 46rem)");
		let previousScroll = window.scrollY;
		let hidden = false;

		function updateHeader(): void {
			const scroll = Math.max(window.scrollY, 0);
			const passedHeader = scroll > (header.current?.offsetHeight ?? 0);
			const delta = scroll - previousScroll;

			if (mobile.matches && passedHeader && Math.abs(delta) < 4) return;

			previousScroll = scroll;
			const shouldHide = mobile.matches && passedHeader && delta > 0;
			if (shouldHide !== hidden) {
				hidden = shouldHide;
				setHeaderHidden(hidden);
			}
		}

		window.addEventListener("scroll", updateHeader, { passive: true });
		mobile.addEventListener("change", updateHeader);
		return (): void => {
			window.removeEventListener("scroll", updateHeader);
			mobile.removeEventListener("change", updateHeader);
		};
	}, []);

	return (
		<div className="site-shell">
			<a className="skip-link" href="#main">
				{t("nav.skip")}
			</a>
			<header
				ref={header}
				className={
					headerHidden ? "site-header site-header-hidden" : "site-header"
				}
			>
				<div className="site-width header-inner">
					<Wordmark />
					<nav aria-label={t("nav.label")} className="primary-nav">
						<NavLink end to="/">
							{t("nav.home")}
						</NavLink>
						<NavLink to="/service/">{t("nav.service")}</NavLink>
						<a href="/#pricing">{t("nav.pricing")}</a>
						<a href="/#about">{t("nav.about")}</a>
					</nav>
					<Link className="action action-green header-cta" to="/contact/">
						{t("nav.contact")}
					</Link>
				</div>
			</header>
			<main id="main" tabIndex={-1}>
				{children}
			</main>
			<footer className="site-footer">
				<div className="site-width footer-inner">
					<Wordmark />
					<button
						className="language-button"
						lang={nextLanguage}
						type="button"
						onClick={() => setLanguage(nextLanguage)}
					>
						{t("nav.switchLanguage")}
					</button>
				</div>
			</footer>
		</div>
	);
}
