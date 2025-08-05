import ListItemAvatar from "@mui/material/ListItemAvatar";
import ImageIcon from "@mui/icons-material/Image";
import type { IExpenses } from "../pages/Home";
import {
	Avatar,
	Button,
	List,
	ListItem,
	ListItemText,
	Typography,
} from "@mui/material";

interface DefaultExampleProps {
	expenses: IExpenses[];
	setPage: React.Dispatch<IExpenses>;
}

export default function ListExpenses({
	expenses,
	setPage,
}: DefaultExampleProps) {
	return (
		<List sx={{ width: "100", bgcolor: "ButtonFace" }}>
			{expenses.map((item) => (
				<ListItem
					secondaryAction={
						<>
							<Typography>{item.amount}</Typography>
						</>
					}
				>
					<ListItemAvatar>
						<Avatar>
							<ImageIcon />
						</Avatar>
					</ListItemAvatar>
					<ListItemText
						primary={item.category}
						secondary={item.date}
					/>
				</ListItem>
			))}
			<Button onClick={() => setPage(2)}>ADD</Button>
		</List>
	);
}
