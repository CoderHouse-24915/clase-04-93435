import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

const CardUser = ({ data }) => {
  return (
    <Card sx={{ maxWidth: 325 }}>
      <CardMedia
        sx={{ height: 120 }}
        image={data.avatar_url}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {data.login}
        </Typography>
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          {data.id}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default CardUser;
