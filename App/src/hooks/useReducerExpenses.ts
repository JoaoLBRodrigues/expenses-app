import type { IExpenses } from "../assets/data";

export interface IAction {
	type: string;
	payload?: IExpenses;
}

export function reducer(state: IExpenses[], action: IAction): IExpenses[] {
	const { type, payload } = action;
	switch (type) {
		case "add":
			return [...state, { ...payload }];
		default:
			return state;
	}
}
