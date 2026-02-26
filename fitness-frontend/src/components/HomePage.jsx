import { Box, Button, AppBar, Toolbar, Typography, Container } from "@mui/material";
import { useContext } from "react";
import { AuthContext } from "react-oauth2-code-pkce";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { logout } from "../store/authSlice";
import ActivityForm from "./ActivityForm";
import ActivityList from "./ActivityList";

const HomePage = () => {
  const { logOut } = useContext(AuthContext);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);

  const handleLogout = () => {
    // Clear Redux state (which also clears localStorage)
    dispatch(logout());
    
    // Clear any remaining localStorage items
    localStorage.clear();
    
    // Call OAuth logout
    logOut();
    
    // Navigate to login page
    navigate("/", { replace: true });
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      {/* App Bar */}
      <AppBar position="sticky" sx={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}>
        <Toolbar>
          <Typography variant="h5" sx={{ mr: 1 }}>💪</Typography>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: "bold" }}>
            Fitness Tracker
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.9)" }}>
              {user?.name || user?.email || "User"}
            </Typography>
            <Button
              color="inherit"
              onClick={handleLogout}
              sx={{
                textTransform: "none",
                fontSize: "1rem",
                "&:hover": {
                  backgroundColor: "rgba(255,255,255,0.1)",
                },
              }}
            >
              🚪 Logout
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Container maxWidth="lg" sx={{ py: 4, flex: 1 }}>
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" component="h1" sx={{ mb: 1, fontWeight: "bold", color: "#333" }}>
            Welcome Back!
          </Typography>
          <Typography variant="body1" sx={{ color: "#666" }}>
            Manage your activities and track your fitness progress
          </Typography>
        </Box>

        {/* Activity Form */}
        <Box
          sx={{
            mb: 4,
            p: 3,
            backgroundColor: "#f5f5f5",
            borderRadius: 2,
            border: "1px solid #e0e0e0",
          }}
        >
          <ActivityForm onActivityAdded={() => window.location.reload()} />
        </Box>

        {/* Activity List */}
        <Box
          sx={{
            p: 3,
            backgroundColor: "white",
            borderRadius: 2,
            border: "1px solid #e0e0e0",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          }}
        >
          <ActivityList />
        </Box>
      </Container>
    </Box>
  );
};

export default HomePage;
