const today = new Date();
export const formattedDate = today.toLocaleDateString("pt-PT", {
	day: "2-digit",
	month: "long",
	year: "numeric",
});
