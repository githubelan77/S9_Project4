import { useLocation } from "react-router-dom";

function Home() {
  const location = useLocation();
  
  
  const showName = (name) => {
    alert(`Welcome ${name}`);
  };


  return (
    <div>
      <h2>Home Page</h2>
      <p>{location.state?.name}--{location.state?.year}</p>

      <button onClick={() => showName(location.state?.name)}>
        Click Me
      </button>
    </div>
  );
}

export default Home;
