import { Link } from "react-router-dom";

export function LandingPage() {
  return (
    <>
      <p>Welcome to Calorie Tracker App</p>
      <p>
        Track your daily calorie intake
        <br />
        <Link to="/track">Start Tracking</Link>
      </p>
    </>
  );
}
