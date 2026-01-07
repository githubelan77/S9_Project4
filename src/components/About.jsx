
import { Link,useLocation } from "react-router-dom";
function About() {
    const location = useLocation();
    return (
        <>
            <h1>This is About page</h1>
            <p>Im belongs to ---- {location.state?.course}</p>            
        </>
    )
}

export default About