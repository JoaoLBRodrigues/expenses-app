import SimpleBottomNavigation from "../components/layout/BottomNavigation";
import ListExpenses from "../components/List/ListExpenses";
import CreateExpense from "./Expenses/CreateExpense";
import { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import { data, type IExpenses } from "../assets/data";

const today = new Date();
const formattedDate = today.toLocaleDateString("pt-PT", {
	day: "2-digit",
	month: "long",
	year: "numeric",
});

export default function Home() {
	const [expenses, setExpenses] = useState<IExpenses[]>(data);
	const [totalSpent, setTotalSpent] = useState<number>(0);
	const [page, setPage] = useState<number>(1);

	useEffect(() => {
		setTotalSpent(() =>
			expenses.reduce(
				(total: number, expense: IExpenses) =>
					total + (expense.amount ?? 0),
				0
			)
		);
	}, [expenses]);

	return (
		<div style={styles.mainBox}>
			<Box sx={styles.headerBox}>
				<Typography variant="h6" sx={styles.headerDate}>
					{formattedDate}
				</Typography>
				<Typography variant="h3" sx={styles.headerTotal}>
					- {totalSpent} €
				</Typography>
			</Box>
			{/** content */}
			{page == 1 ? (
				<ListExpenses expenses={expenses} setPage={setPage} />
			) : (
				<CreateExpense
					expenses={expenses}
					setExpenses={setExpenses}
					setPage={setPage}
				/>
			)}

			<SimpleBottomNavigation
				addExpenses={(value: number) => setPage(value)}
			/>
		</div>
	);
}

const styles = {
	mainBox: {
		height: "100%",
		backgroundImage:
			"linear-gradient(to bottom, rgba(173, 216, 230, 0.4), rgba(122, 187, 217, 0.6))",
	},
	headerBox: {
		height: "200px",
		display: "flex",
		flexDirection: "column",
		justifyContent: "center",
		alignItems: "center",
	},
	headerDate: {
		color: "#555",
		marginBottom: 1,
	},
	headerTotal: {
		fontWeight: "bold",
		color: "#ac2626ff",
	},
};
