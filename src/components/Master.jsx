import { Link } from "react-router-dom";
import "../components/styles.css";

function Master() {
  return (
    <div className="head">
      
      <Link to="/" state={{ msg: "Hello from Master Page" }}>
        Main
      </Link>

      <Link to="/home" state={{ name: "React Student", year: 2026 }}>
        Home
      </Link>

      <Link to="/about" state={{ course: "CSE" }}>
        About
      </Link>

      <h1>This is the main page u know!!!!</h1> <br></br>
      <input type="text" placeholder="msg to Destination Page" name="txtMsg" width="150px"></input>
    </div>
  );
}

export default Master;
