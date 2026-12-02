
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box
} from "@mui/material";

import SportsSoccerIcon from "@mui/icons-material/SportsSoccer";

export default function Navbar() {

  return (
    <AppBar position="sticky" className="navbar">

      <Toolbar className="navbar-content">

        <Box className="brand">
          <SportsSoccerIcon />
          <Typography variant="h6">
            REAL MADRID
          </Typography>
        </Box>

        <Box className="nav-links">

          <Button color="inherit" href="#home">
            Home
          </Button>

          <Button color="inherit" href="#squad">
            Squad
          </Button>

          <Button color="inherit" href="#about">
            About
          </Button>

        </Box>

      </Toolbar>

    </AppBar>
  );
}
