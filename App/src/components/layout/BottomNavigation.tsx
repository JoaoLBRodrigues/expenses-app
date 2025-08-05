import * as React from "react";
import Box from "@mui/material/Box";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import HomeIcon from "@mui/icons-material/Home";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import CategoryIcon from "@mui/icons-material/Category";

interface ISimpleBottomNavigation {
	addExpenses: () => void;
}

export default function SimpleBottomNavigation({
	addExpenses,
}: ISimpleBottomNavigation) {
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
					onClick={addExpenses}
					label="Add"
					icon={<AddCircleOutlineIcon fontSize="medium" />}
				/>
				<BottomNavigationAction
					label="Categorys"
					icon={<CategoryIcon />}
				/>
			</BottomNavigation>
		</Box>
	);
}
