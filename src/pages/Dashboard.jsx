import UserProfile from "../components/UserProfile";
import WeatherWidget from "../components/WeatherWidget";
import NewsWidget from "../components/NewsWidget";
import TimerWidget from "../components/TimerWidget";
import NotesWidget from "../components/NotesWidget";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Super Dashboard</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
        }}
      >
        <div>
          <UserProfile />

          <div style={{ marginTop: "20px" }}>
            <NewsWidget />
          </div>
        </div>

        <div>
          <WeatherWidget />

          <div style={{ marginTop: "20px" }}>
            <NotesWidget />
          </div>

          <div style={{ marginTop: "20px" }}>
            <TimerWidget />
          </div>

          <button
            onClick={() => navigate("/movies")}
            style={{
              marginTop: "20px",
              padding: "10px 20px",
              width: "100%",
              cursor: "pointer",
            }}
          >
            Go To Movies
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;