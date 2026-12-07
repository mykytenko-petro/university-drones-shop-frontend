import type { Metadata } from "next";
import "./globals.css";
import Header from "./_components/Header";

export const metadata: Metadata = {
	title: "university drones shop",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
		<html
			lang="en"
		>
			<body>
				<Header></Header>
				{children}
			</body>
		</html>
	);
}
