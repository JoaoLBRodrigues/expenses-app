import { BrowserRouter, Route, Routes } from "react-router";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import Home from "./pages/Home.tsx";
import CreateExpense from "./pages/Expenses/CreateExpense.tsx";

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/AddExpense" element={<CreateExpense />} />
			</Routes>
		</BrowserRouter>
	</StrictMode>
);
