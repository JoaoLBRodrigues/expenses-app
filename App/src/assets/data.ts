export interface IExpenses {
	id?: number;
	amount?: number;
	category?: string;
	date?: string;
}

export const data = [
	{ id: 1, category: "category1", date: "2025-02-01", amount: 12.5 },
	{ id: 2, category: "category2", date: "2025-02-01", amount: 12.5 },
	{ id: 3, category: "category3", date: "2025-02-01", amount: 12.5 },
];
