import { useForm } from "react-hook-form";
import "./App.css";
import { Button, Dropdown, Form, Table } from "react-bootstrap";
import { useEffect, useState } from "react";

// filter com select
//erros display

interface IExpenses {
	id: number;
	description?: string;
	amount?: number;
	category?: string;
}

interface props {
	expenses: IExpenses[];
	onDelete: (id: number) => void;
}

interface DropDownProps {
	sort: (category: string) => void;
}

function App() {
	const { register, handleSubmit, reset } = useForm<IExpenses>();
	const [expenses, setExpenses] = useState<IExpenses[]>([]);

	function onSubmit(data: IExpenses) {
		console.log(data);
		setExpenses([...expenses, { ...data, id: expenses.length + 1 }]);
		reset();
	}

	const onDelete = (id: number) => {
		setExpenses(expenses.filter((e: IExpenses) => e.id !== id));
	};

	const sort = (nameCategory: string) => {
		//setExpenses ()
		const filtered = expenses.filter((f) => f.category === nameCategory);
		const remaining = expenses.filter((f) => f.category !== nameCategory);
		console.log("filtered:", JSON.stringify(filtered, null, 2));

		const newObject = [...filtered, ...remaining];
		console.log("newObject:", JSON.stringify(newObject, null, 2));

		setExpenses(newObject);
	};

	useEffect(() => {}, [expenses]);

	return (
		<div>
			<Form onSubmit={handleSubmit(onSubmit)}>
				<Form.Label>Description</Form.Label>
				<Form.Control
					//value={expenses.description || ""}
					{...register("description", { required: true })}
					type="text"
					placeholder="description"
				/>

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
			<br />
			<DropDownCustom
				sort={(nameCategory: string) => sort(nameCategory)}
			/>
			<br />
			<CustomTable
				expenses={expenses}
				onDelete={(id: number) => onDelete(id)}
			/>
		</div>
	);
}

export default App;

function CustomTable({ expenses, onDelete }: props) {
	if (expenses.length === 0) return null;
	return (
		<Table striped bordered hover>
			<thead>
				<tr>
					<th>#</th>
					<th>Description</th>
					<th>Amount</th>
					<th>Category</th>
					<th>Options</th>
				</tr>
			</thead>
			<tbody>
				{expenses?.map((item, index: number) => (
					<tr key={index}>
						<td>{item.id}</td>
						<td>{item.description}</td>
						<td>{item.amount}</td>
						<td>{item.category}</td>
						<td>
							<Button
								className="bg-danger"
								onClick={() => onDelete(item.id)}
							>
								Remove
							</Button>
						</td>
					</tr>
				))}
			</tbody>
		</Table>
	);
}

function DropDownCustom({ sort }: DropDownProps) {
	return (
		<>
			<Dropdown>
				<Dropdown.Toggle variant="success" id="dropdown-basic">
					Dropdown Button
				</Dropdown.Toggle>

				<Dropdown.Menu>
					<Dropdown.Item onClick={() => sort("Food")}>
						Food
					</Dropdown.Item>
					<Dropdown.Item
						href="#/action-2"
						onClick={() => sort("Car")}
					>
						Car
					</Dropdown.Item>
					<Dropdown.Item
						href="#/action-3"
						onClick={() => sort("House")}
					>
						House
					</Dropdown.Item>
				</Dropdown.Menu>
			</Dropdown>
		</>
	);
}
