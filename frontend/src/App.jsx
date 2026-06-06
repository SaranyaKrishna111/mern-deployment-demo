import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    axios
      .get("https://mern-deployment-demo.onrender.com/api/message")
      .then((res) => {
        setMessage(res.data.message);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <>
      <h1>MERN Deployment Demo</h1>
      <h2>{message}</h2>
    </>
  );
}

export default App;



