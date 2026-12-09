import CssBaseline from "@mui/material/CssBaseline";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import type { ReactNode } from "react";

const theme = createTheme({
	palette: {
		primary: { main: "#0b6a32", dark: "#084e26", contrastText: "#ffffff" },
		secondary: { main: "#173525", contrastText: "#ffffff" },
		background: { default: "#ffffff", paper: "#f0f6f1" },
		text: { primary: "#101b14" },
	},
	typography: {
		fontFamily: "system-ui, sans-serif",
	},
	shape: { borderRadius: 3 },
	components: {
		MuiButtonBase: {
			defaultProps: { disableRipple: true },
		},
		MuiButton: {
			styleOverrides: {
				root: {
					minHeight: 44,
					textTransform: "none",
					"&.Mui-focusVisible": {
						outline: "2px solid currentColor",
						outlineOffset: 4,
					},
				},
			},
		},
	},
});

export function AppTheme({
	children,
}: {
	children: ReactNode;
}): React.JSX.Element {
	return (
		<ThemeProvider theme={theme}>
			<CssBaseline />
			{children}
		</ThemeProvider>
	);
}
