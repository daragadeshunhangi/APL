import React from "react";
import { Button, Typography, Container } from "@mui/material";

export default function SimpleApp() {
  return (
    <Container style={{ marginTop: 50, textAlign: "center" }}>
      <Typography variant="h4" gutterBottom>
        Hello, Material UI!
      </Typography>
      <Button variant="contained" color="primary">
        Click Me
      </Button>
    </Container>
  );
}

