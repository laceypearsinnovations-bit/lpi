import Container from "@mui/material/Container";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import { type ReactNode, useEffect } from "react";
import { useTranslation } from "react-i18next";
import {
	isRouteErrorResponse,
	Link as RouterLink,
	Links,
	Outlet,
	Scripts,
	ScrollRestoration,
	useRouteError,
} from "react-router";
import { detectBrowserLanguage } from "./common/i18n";
import { AppTheme } from "./components/AppTheme";
import { SiteLayout } from "./components/layout/SiteLayout";

export function Layout({
	children,
}: {
	children: ReactNode;
}): React.JSX.Element {
	const { i18n } = useTranslation();

	useEffect(() => {
		void detectBrowserLanguage();
	}, []);

	return (
		<html lang={i18n.resolvedLanguage ?? "en"}>
			<head>
				<meta charSet="utf-8" />
				<meta content="width=device-width, initial-scale=1" name="viewport" />
				<link href="/images/lpi-wordmark.webp" rel="icon" type="image/webp" />
				<Links />
			</head>
			<body>
				<AppTheme>{children}</AppTheme>
				<ScrollRestoration />
				<Scripts />
			</body>
		</html>
	);
}

export default function Root(): React.JSX.Element {
	return (
		<SiteLayout>
			<Outlet />
		</SiteLayout>
	);
}

export function ErrorBoundary(): React.JSX.Element {
	const error = useRouteError();
	const { t } = useTranslation();
	const title =
		isRouteErrorResponse(error) && error.status === 404
			? t("errors.notFound")
			: t("errors.generic");

	return (
		<Container component="main" maxWidth="sm" sx={{ py: 8 }}>
			<title>{`${title} | ${t("siteName")}`}</title>
			<meta content="noindex" name="robots" />
			<Typography component="h1" variant="h4">
				{title}
			</Typography>
			<Link
				component={RouterLink}
				sx={{ display: "inline-block", mt: 2 }}
				to="/"
			>
				{t("errors.backHome")}
			</Link>
		</Container>
	);
}
