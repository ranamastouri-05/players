
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Chip,
  Box
} from "@mui/material";

export default function Player({
  name,
  team,
  nationality,
  jerseyNumber,
  age,
  image,
  position,
  rating
}) {

  return (
    <Card
      className="player-card"
      sx={{
        width: 260,
        borderRadius: "18px",
        background: "linear-gradient(145deg, #fff6d5, #c5a04c, #f3df9c)",
        border: "2px solid #e4c46b",
        color: "#33260c",
        overflow: "hidden",
        transition: "0.3s",
        boxShadow: "0 12px 30px rgba(0,0,0,0.3)"
      }}
    >

      {/* FIFA CARD HEADER */}
      <Box className="card-header">

        <Typography className="rating">
          {rating}
        </Typography>

        <Typography className="position">
          {position}
        </Typography>

        <Typography className="shirt-number">
          #{jerseyNumber}
        </Typography>

      </Box>

      {/* PLAYER IMAGE */}
      <CardMedia
        component="img"
        image={image}
        alt={name}
        className="player-photo"
      />

      {/* PLAYER INFORMATION */}
      <CardContent className="player-content">

        <Typography variant="h5" className="player-name">
          {name}
        </Typography>

        <Chip
          label={team}
          size="small"
          className="team-chip"
        />

        <Box className="player-information">

          <Typography>
            <strong>Nationality:</strong> {nationality}
          </Typography>

          <Typography>
            <strong>Age:</strong> {age}
          </Typography>

          <Typography>
            <strong>Jersey:</strong> #{jerseyNumber}
          </Typography>

          <Typography>
            <strong>Position:</strong> {position}
          </Typography>

        </Box>

      </CardContent>

    </Card>
  );
}

// DEFAULT PROPS
Player.defaultProps = {
  name: "Unknown Player",
  team: "Real Madrid",
  nationality: "Unknown",
  jerseyNumber: 0,
  age: 0,
  image: "https://via.placeholder.com/300x400",
  position: "N/A",
  rating: 75
};
