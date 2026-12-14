export function formatINR(amount: number | string): string {
	const numeric = typeof amount === "string" ? Number(amount) : amount;
	if (!Number.isFinite(numeric)) return "₹0";
	return `₹${Math.round(numeric).toLocaleString("en-IN")}`;
}

export function formatCompactINR(amount: number): string {
	if (!Number.isFinite(amount)) return "₹0";
	if (amount >= 10000000) {
		return `₹${(amount / 10000000).toFixed(1)}Cr`;
	}
	if (amount >= 100000) {
		return `₹${(amount / 100000).toFixed(1)}L`;
	}
	return formatINR(amount);
}

export function getDaysLeftLabel(lastDate: Date | string | null | undefined): string {
	if (!lastDate) return "Ongoing";
	const target = typeof lastDate === "string" ? new Date(lastDate) : lastDate;
	if (Number.isNaN(target.getTime())) return "Ongoing";

	const diffMs = target.getTime() - Date.now();
	const days = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
	if (days < 0) return "Ended";
	if (days === 0) return "Ends Today";
	if (days === 1) return "1 Day Left";
	return `${days} Days Left`;
}

export function formatRelativeTime(date: Date | string): string {
	const d = typeof date === "string" ? new Date(date) : date;
	if (Number.isNaN(d.getTime())) return "";
	const diffMs = Date.now() - d.getTime();
	const mins = Math.floor(diffMs / 60000);
	if (mins < 1) return "Just now";
	if (mins < 60) return `${mins} min${mins === 1 ? "" : "s"} ago`;
	const hours = Math.floor(mins / 60);
	if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;
	const days = Math.floor(hours / 24);
	if (days === 1) return "Yesterday";
	if (days < 7) return `${days} days ago`;
	return d.toLocaleDateString("en-IN", {
		day: "2-digit",
		month: "short",
		year: "numeric",
	});
}

export function formatDateIN(date: Date | string): string {
	const d = typeof date === "string" ? new Date(date) : date;
	if (Number.isNaN(d.getTime())) return "";
	return d.toLocaleDateString("en-IN", {
		day: "2-digit",
		month: "short",
		year: "numeric",
	});
}

export function sanitizeText(value: string): string {
	return value.replace(/[<>]/g, "").trim();
}
