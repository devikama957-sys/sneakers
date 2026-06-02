import { useEffect, useState }
from "react";

import axios from "axios";

import AddSneaker
from "./components/AddSneaker";

import SneakerList
from "./components/SneakerList";

function App() {

  const [sneakers, setSneakers] =
    useState([]);


  // Fetch Sneakers
  const fetchSneakers = async () => {

    const res =
      await axios.get(
        "http://localhost:5000/api/sneakers"
      );

    setSneakers(res.data);
  };


  useEffect(() => {

    fetchSneakers();

  }, []);


  return (

    <div style={{ padding: "20px" }}>

      <h1>SneakerZone</h1>

      <AddSneaker
        fetchSneakers={fetchSneakers}
      />

      <hr />

      <SneakerList
        sneakers={sneakers}
        fetchSneakers={fetchSneakers}
      />

    </div>

  );
}

export default App;
