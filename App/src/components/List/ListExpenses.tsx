import ListItemAvatar from "@mui/material/ListItemAvatar";
import ImageIcon from "@mui/icons-material/Image";
import {
	Avatar,
	List,
	ListItem,
	ListItemText,
	Typography,
} from "@mui/material";
import type { IExpenses } from "../../assets/data";

interface DefaultExampleProps {
	expenses: IExpenses[];
	setPage: React.Dispatch<number>;
}

export default function ListExpenses({ expenses }: DefaultExampleProps) {
	return (
		<List sx={{ width: "100", bgcolor: "ButtonFace", height: "100vh" }}>
			{expenses.map((item) => (
				<ListItem
					style={styles.listItemStyle}
					secondaryAction={
						<Typography
							variant="subtitle2"
							sx={{
								color: "red",
								fontWeight: "bold",
							}}
						>
							- {item.amount} €
						</Typography>
					}
				>
					<ListItemAvatar>
						<Avatar sx={{ backgroundColor: "#2196f3" }}>
							<ImageIcon />
						</Avatar>
					</ListItemAvatar>
					<ListItemText
						primary={
							<Typography
								variant="body1"
								sx={{ fontWeight: 500 }}
							>
								{item.category}
							</Typography>
						}
						secondary={
							<Typography variant="body2" sx={{ color: "gray" }}>
								{item.date}
							</Typography>
						}
					/>
				</ListItem>
			))}
		</List>
	);
}

const styles = {
	listItemStyle: {
		backgroundColor: "#f9f9f9",
		borderRadius: 2,
		padding: 2,
		marginBottom: 1,
		boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
		"&:hover": {
			backgroundColor: "#f0f0f0",
		},
	},
};
