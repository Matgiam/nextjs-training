import Link from "next/link";

export default function Navigation() {
	return (
		<div className="flex gap-4">
			<Link href="/">Home</Link>
			<Link href="/about">About</Link>
			<Link href="/contact">Contact</Link>
		</div>
	);
}
