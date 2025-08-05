import { Button, Col, Container, Row } from "react-bootstrap";
import { useNavigate } from "react-router";
import React, { createContext, useState } from "react";
import ListExpenses from "../components/ListExpenses";
import SimpleBottomNavigation from "../components/layout/BottomNavigation";
import CreateExpense from "./Expenses/CreateExpense";

export interface IExpenses {
	id?: number;
	amount?: string;
	category?: string;
	date?: string;
}

const expensesDate = [
	{ id: 1, category: "category1", date: "2025-02-01", amount: "12,5 €" },
	{ id: 2, category: "category2", date: "2025-02-01", amount: "12,5 €" },
	{ id: 3, category: "category3", date: "2025-02-01", amount: "12,5 €" },
];

export default function Home() {
	const [page, setPage] = useState(1);
	const navigate = useNavigate();
	const [expenses, setExpenses] = useState<IExpenses[]>(expensesDate);

	return (
		<div style={{ backgroundColor: "red", height: "30vh" }}>
			{page == 1 ? (
				<ListExpenses expenses={expenses} setPage={setPage} />
			) : (
				<CreateExpense
					expenses={expenses}
					setExpenses={setExpenses}
					setPage={setPage}
				/>
			)}

			<SimpleBottomNavigation addExpenses={expenses} />
		</div>
	);
}
