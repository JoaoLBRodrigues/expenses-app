import * as React from "react";
import Box from "@mui/material/Box";
import HomeIcon from "@mui/icons-material/Home";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";

export default function SimpleBottomNavigation({
	addExpenses,
}: {
	addExpenses: (e: number) => void;
}) {
	const [value, setValue] = React.useState(0);

	return (
		<Box position="fixed" bottom={0} width="100%">
			<BottomNavigation
				showLabels
				value={value}
				onChange={(event, newValue) => {
					setValue(newValue);
				}}
			>
				<BottomNavigationAction label="Home" icon={<HomeIcon />} />
				<BottomNavigationAction
					onClick={() => addExpenses(2)}
					label="Add"
					icon={<AddCircleOutlineIcon fontSize="medium" />}
				/>
			</BottomNavigation>
		</Box>
	);
}
