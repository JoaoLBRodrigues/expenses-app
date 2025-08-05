import { useForm } from "react-hook-form";
import { Button, Form } from "react-bootstrap";
import { useEffect } from "react";
import { useNavigate } from "react-router";
import type { IExpenses } from "../Home";

// filter com select
//erros display

interface props {
	expenses?: IExpenses;
	setExpenses?: React.Dispatch<React.SetStateAction<IExpenses[]>>;
	onDelete?: (id: number) => void;
	setPage?: number;
}

function CreateExpense({ expenses, setExpenses, setPage }: props) {
	console.log(JSON.stringify(expenses));
	const navigate = useNavigate();
	const { register, handleSubmit, reset } = useForm<IExpenses>();
	const date = new Date();

	function onSubmit(data: IExpenses) {
		console.log(data);
		const fullData = { ...data, date: date.toLocaleDateString() };
		setExpenses([...expenses, fullData]);
		reset();
	}

	return (
		<div>
			<Button onClick={() => setPage(1)}>BACK</Button>

			<Form onSubmit={handleSubmit(onSubmit)}>
				<Form.Label>Amount</Form.Label>
				<Form.Control
					{...register("amount", { required: true })}
					type="number"
					placeholder="Amount"
				/>

				<br></br>

				<Form.Select
					aria-label="Default select example"
					{...register("category", { required: true })}
				>
					<option>Open this select menu</option>
					<option value="Food">Food</option>
					<option value="Car">Car</option>
					<option value="House">House</option>
				</Form.Select>

				<br />
				<Button type="submit">Submit form</Button>
			</Form>
		</div>
	);
}

export default CreateExpense;
