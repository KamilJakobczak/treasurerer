import type { Metadata, Viewport } from 'next';
import { Rubik, Roboto_Mono } from 'next/font/google';
import './globals.css';

const rubik = Rubik({
	variable: '--font-rubik',
	subsets: ['latin'],
});

const robotoMono = Roboto_Mono({
	variable: '--font-roboto-mono',
	subsets: ['latin'],
});

export const metadata: Metadata = {
	title: 'Treasurer App',
	description: 'A simple treasurer app built by and for treasurers',
	keywords: [
		'treasurer',
		'app',
		'finance',
		'budget',
		'school',
		'income',
		'money',
		'preschool',
		'kids',
		'children',
	],
	authors: [{ name: 'Jamar', url: 'https://jamarhub.com' }],
};

export const viewport: Viewport = {
	width: 'device-width',
	initialScale: 1,
	maximumScale: 1,
	userScalable: false,
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang='en'>
			<body
				className={`${rubik.variable} ${robotoMono.variable} antialiased`}>
				{children}
			</body>
		</html>
	);
}
