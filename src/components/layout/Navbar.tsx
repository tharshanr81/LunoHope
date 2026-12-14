"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import Button from "../common/Button";
import Container from "@/components/common/Container";

type NavUser = {
	id: string;
	fullName: string;
	role: "DONOR" | "REQUESTER" | "ADMIN";
};

function getDashboardHref(role: NavUser["role"]) {
	if (role === "ADMIN") return "/admin";
	if (role === "DONOR") return "/donor-dashboard";
	return "/dashboard";
}

export default function Navbar() {
	const [isOpen, setIsOpen] = useState(false);
	const [user, setUser] = useState<NavUser | null>(null);
	const pathname = usePathname();
	const router = useRouter();

	useEffect(() => {
		let cancelled = false;
		fetch("/api/auth/me")
			.then((res) => (res.ok ? res.json() : { user: null }))
			.then((data) => {
				if (!cancelled && data?.user) {
					setUser(data.user);
				}
			})
			.catch(() => {
				// Ignore transient errors
			});
		return () => {
			cancelled = true;
		};
	}, [pathname]);

	async function handleLogout() {
		await fetch("/api/auth/logout", { method: "POST" });
		setUser(null);
		setIsOpen(false);
		router.push("/");
		router.refresh();
	}

	return (
		<nav className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-xl border-b border-gray-200 shadow-[0_2px_10px_rgba(0,0,0,0.04)]">
			<Container>
				<div className="flex items-center justify-between py-3 md:py-4">
					{/* Logo */}
					<Link href="/" className="flex items-center gap-3">
						<Image
							src="/logo-1.png"
							alt="LunoHope Logo"
							width={55}
							height={55}
							className="object-contain rounded-full"
						/>

						<div>
							<h1 className="text-2xl font-bold tracking-[0.06em]">
								<span
									className="font-sans font-bold"
									style={{ color: "#041C5B" }}
								>
									Luno
								</span>
								<span
									className="font-sans font-bold"
									style={{ color: "#088396" }}
								>
									Hope
								</span>
							</h1>

							<p className="text-[9.5px] text-gray-500 italic hidden md:block">
								Connecting Hope & Humanity
							</p>
						</div>
					</Link>

					{/* Desktop Menu */}
					<div className="hidden md:flex gap-8 items-center">
						<Link
							href="/"
							className={`font-medium transition ${
								pathname === "/"
									? "text-blue-600"
									: "text-gray-700 hover:text-blue-600"
							}`}
						>
							Home
						</Link>

						<Link
							href="/browse"
							className={`font-medium transition ${
								pathname === "/browse"
									? "text-blue-600"
									: "text-gray-700 hover:text-blue-600"
							}`}
						>
							Browse
						</Link>

						<Link
							href="/about"
							className={`font-medium transition ${
								pathname === "/about"
									? "text-blue-600"
									: "text-gray-700 hover:text-blue-600"
							}`}
						>
							About
						</Link>

						{user ? (
							<>
								<Link
									href={getDashboardHref(user.role)}
									className={`font-medium transition ${
										pathname.startsWith("/dashboard") ||
										pathname.startsWith("/donor-dashboard") ||
										pathname.startsWith("/admin")
											? "text-blue-600"
											: "text-gray-700 hover:text-blue-600"
									}`}
								>
									Dashboard
								</Link>
								<Link
									href="/profile"
									className={`font-medium transition ${
										pathname === "/profile"
											? "text-blue-600"
											: "text-gray-700 hover:text-blue-600"
									}`}
								>
									Profile
								</Link>
								<button
									type="button"
									onClick={handleLogout}
									className="bg-black text-white px-5 py-2 rounded-2xl hover:scale-105 transition-all duration-300"
								>
									Logout
								</button>
							</>
						) : (
							<Link
								href="/login"
								className="bg-black text-white px-5 py-2 rounded-2xl hover:scale-105 transition-all duration-300"
							>
								Login
							</Link>
						)}
					</div>

					{/* Mobile Menu Button */}
					<button
						type="button"
						aria-label={isOpen ? "Close menu" : "Open menu"}
						onClick={() => setIsOpen(!isOpen)}
						className="md:hidden"
					>
						{isOpen ? <X size={28} /> : <Menu size={28} />}
					</button>
				</div>
				{/* Mobile Menu */}
				{isOpen && (
					<div className="md:hidden pb-6">
						<div className="flex flex-col gap-4">
							<Link
								href="/"
								onClick={() => setIsOpen(false)}
								className={`font-medium transition ${
									pathname === "/"
										? "text-blue-600"
										: "text-gray-700 hover:text-blue-600"
								}`}
							>
								Home
							</Link>

							<Link
								href="/browse"
								onClick={() => setIsOpen(false)}
								className={`font-medium transition ${
									pathname === "/browse"
										? "text-blue-600"
										: "text-gray-700 hover:text-blue-600"
								}`}
							>
								Browse
							</Link>

							<Link
								href="/about"
								onClick={() => setIsOpen(false)}
								className={`font-medium transition ${
									pathname === "/about"
										? "text-blue-600"
										: "text-gray-700 hover:text-blue-600"
								}`}
							>
								About
							</Link>

							{user ? (
								<>
									<Link
										href={getDashboardHref(user.role)}
										onClick={() => setIsOpen(false)}
										className="font-medium text-gray-700 hover:text-blue-600 transition"
									>
										Dashboard
									</Link>
									<Link
										href="/profile"
										onClick={() => setIsOpen(false)}
										className="font-medium text-gray-700 hover:text-blue-600 transition"
									>
										Profile
									</Link>
									<button
										type="button"
										onClick={handleLogout}
										className="bg-black text-white px-5 py-2.5 rounded-2xl font-semibold text-left"
									>
										Logout
									</button>
								</>
							) : (
								<Link href="/login" onClick={() => setIsOpen(false)}>
									<Button variant="secondary" className="w-full">
										Login
									</Button>
								</Link>
							)}
						</div>
					</div>
				)}
			</Container>
		</nav>
	);
}
