import { Box, Button, Container, Typography, Paper, CircularProgress } from "@mui/material";
import { useContext } from "react";
import { AuthContext } from "react-oauth2-code-pkce";

const LoginPage = () => {
  const { logIn, isLoading } = useContext(AuthContext);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={10}
          sx={{
            p: 4,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            borderRadius: 2,
            backgroundColor: "#ffffff",
          }}
        >
          {/* Logo/Icon */}
          <Box
            sx={{
              mb: 3,
              p: 2,
              backgroundColor: "#667eea",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "2.5rem",
            }}
          >
            💪
          </Box>

          {/* Title */}
          <Typography
            variant="h4"
            component="h1"
            sx={{
              mb: 1,
              fontWeight: "bold",
              color: "#333",
              textAlign: "center",
            }}
          >
            Fitness Tracker
          </Typography>

          {/* Subtitle */}
          <Typography
            variant="body1"
            sx={{
              mb: 4,
              color: "#666",
              textAlign: "center",
              fontSize: "1rem",
            }}
          >
            Track your activities and achieve your fitness goals
          </Typography>

          {/* Features List */}
          <Box
            sx={{
              mb: 4,
              width: "100%",
              backgroundColor: "#f5f5f5",
              p: 2,
              borderRadius: 1,
            }}
          >
            <Typography
              variant="subtitle2"
              sx={{
                fontWeight: "bold",
                mb: 1.5,
                color: "#333",
              }}
            >
              Get started with:
            </Typography>
            {["📊 Track daily activities", "💪 Monitor your progress", "🎯 Set fitness goals"].map(
              (feature, index) => (
                <Typography
                  key={index}
                  variant="body2"
                  sx={{
                    mb: index < 2 ? 1 : 0,
                    color: "#555",
                  }}
                >
                  {feature}
                </Typography>
              )
            )}
          </Box>

          {/* Login Button */}
          <Button
            variant="contained"
            size="large"
            fullWidth
            onClick={() => logIn()}
            disabled={isLoading}
            sx={{
              mb: 2,
              py: 1.5,
              fontSize: "1rem",
              fontWeight: "bold",
              background: isLoading
                ? "#ccc"
                : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "white",
              textTransform: "none",
              "&:hover": {
                background: isLoading
                  ? "#ccc"
                  : "linear-gradient(135deg, #5568d3 0%, #6a3f8e 100%)",
              },
            }}
          >
            {isLoading ? (
              <CircularProgress size={24} sx={{ color: "white" }} />
            ) : (
              "Sign In with OAuth"
            )}
          </Button>

          {/* Footer text */}
          <Typography
            variant="caption"
            sx={{
              color: "#999",
              textAlign: "center",
              mt: 2,
            }}
          >
            Secure authentication powered by OAuth 2.0
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
};

export default LoginPage;
