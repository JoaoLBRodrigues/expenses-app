import { Button, Form } from "react-bootstrap";
import { useForm } from "react-hook-form";
import type { IExpenses } from "../../assets/data";
import type { IAction } from "../../hooks/useReducerExpenses";

interface props {
	expenses: IExpenses[];
	dispatch: React.Dispatch<IAction>;
	onDelete?: (id: number) => void;
	setPage: React.Dispatch<number>;
}

function CreateExpense({ expenses, dispatch, setPage }: props) {
	console.log(expenses);
	console.log(JSON.stringify(expenses));

	const { register, handleSubmit, reset } = useForm<IExpenses>();
	const date = new Date();

	function onSubmit(data: IExpenses) {
		console.log(typeof data.amount);
		const fullData = {
			...data,
			date: date.toLocaleDateString(),
			amount: Number(data.amount),
		};
		dispatch({ type: "add", payload: fullData });

		reset();
	}

	return (
		<div style={styles.formBox}>
			<Button
				variant="outline-secondary"
				style={styles.backButton}
				onMouseOver={(e) =>
					(e.currentTarget.style.backgroundColor =
						styles.backButtonHover.backgroundColor)
				}
				onMouseOut={(e) =>
					(e.currentTarget.style.backgroundColor =
						styles.backButton.backgroundColor)
				}
				onClick={() => setPage(1)}
			>
				Back
			</Button>
			<Form
				onSubmit={handleSubmit(onSubmit)}
				style={{ marginTop: "0.75rem" }}
			>
				<Form.Group
					controlId="formAmount"
					style={{ marginBottom: "1rem" }}
				>
					<Form.Label style={styles.formLabel}>💰 Amount</Form.Label>
					<Form.Control
						{...register("amount", { required: true })}
						type="number"
						placeholder="Enter amount"
						style={styles.formControl}
						onFocus={(e) =>
							Object.assign(
								e.currentTarget.style,
								styles.formControlFocus
							)
						}
						onBlur={(e) =>
							Object.assign(
								e.currentTarget.style,
								styles.formControl
							)
						}
					/>
				</Form.Group>
				<Form.Group
					controlId="formCategory"
					style={{ marginBottom: "1rem" }}
				>
					<Form.Label style={styles.formLabel}>Category</Form.Label>
					<Form.Select
						{...register("category", { required: true })}
						aria-label="Expense category"
						style={styles.formSelect}
						onFocus={(e) =>
							Object.assign(
								e.currentTarget.style,
								styles.formSelectFocus
							)
						}
						onBlur={(e) =>
							Object.assign(
								e.currentTarget.style,
								styles.formSelect
							)
						}
					>
						<option value="">Select a category</option>
						<option value="Food">Food</option>
						<option value="Car">Car</option>
						<option value="House">House</option>
					</Form.Select>
				</Form.Group>
				<Button
					type="submit"
					variant="primary"
					style={styles.submitButton}
					onMouseOver={(e) =>
						(e.currentTarget.style.backgroundColor =
							styles.submitButtonHover.backgroundColor)
					}
					onMouseOut={(e) =>
						(e.currentTarget.style.backgroundColor =
							styles.submitButton.backgroundColor)
					}
				>
					Submit
				</Button>
			</Form>
		</div>
	);
}

export default CreateExpense;
const styles = {
	formBox: {
		backgroundColor: "#fff",
		padding: "1.5rem",
		maxWidth: "32rem",
		margin: "0 auto",
		borderTop: "1px solid #e5e7eb",
		boxShadow: "0 -4px 10px rgba(0,0,0,0.1)",
		borderRadius: "12px 12px 0 0",
		zIndex: 10,
		height: "100%",
	},
	backButton: {
		marginBottom: "1rem",
		padding: "0.5rem 1rem",
		border: "1px solid #6b7280",
		color: "#374151",
		borderRadius: "6px",
		backgroundColor: "transparent",
		transition: "background-color 0.2s",
	},
	backButtonHover: {
		backgroundColor: "#f3f4f6",
	},
	formLabel: {
		display: "block",
		fontSize: "0.875rem",
		fontWeight: 500,
		color: "#374151",
		marginBottom: "0.25rem",
	},
	formControl: {
		width: "100%",
		padding: "0.5rem 0.75rem",
		border: "1px solid #d1d5db",
		borderRadius: "6px",
		fontSize: "1rem",
		lineHeight: 1.5,
		transition: "border-color 0.2s, box-shadow 0.2s",
	},
	formControlFocus: {
		outline: "none",
		borderColor: "#2563eb",
		boxShadow: "0 0 0 2px rgba(37, 99, 235, 0.2)",
	},
	formSelect: {
		width: "100%",
		padding: "0.5rem 0.75rem",
		border: "1px solid #d1d5db",
		borderRadius: "6px",
		fontSize: "1rem",
		lineHeight: 1.5,
		backgroundColor: "#fff",
		transition: "border-color 0.2s, box-shadow 0.2s",
	},
	formSelectFocus: {
		outline: "none",
		borderColor: "#2563eb",
		boxShadow: "0 0 0 2px rgba(37, 99, 235, 0.2)",
	},
	submitButton: {
		width: "100%",
		marginTop: "1rem",
		padding: "0.5rem 1rem",
		backgroundColor: "#2563eb",
		color: "#fff",
		border: "none",
		borderRadius: "6px",
		fontSize: "1rem",
		fontWeight: 500,
		transition: "background-color 0.2s",
	},
	submitButtonHover: {
		backgroundColor: "#1d4ed8",
	},
};
