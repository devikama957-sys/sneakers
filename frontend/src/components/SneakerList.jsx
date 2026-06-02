import axios from "axios";

function SneakerList({
  sneakers,
  fetchSneakers
}) {

  const deleteSneaker = async (id) => {

    await axios.delete(
      `http://localhost:5000/api/sneakers/${id}`
    );

    fetchSneakers();
  };


  return (

    <div>

      <h2>All Sneakers</h2>

      {
        sneakers.map((sneaker) => (

          <div
            key={sneaker._id}
            style={{
              border: "1px solid black",
              padding: "15px",
              marginBottom: "15px"
            }}
          >

            <img
              src={sneaker.image}
              alt={sneaker.name}
              width="200"
            />

            <h3>{sneaker.name}</h3>

            <p>
              Brand:
              {sneaker.brand}
            </p>

            <p>
              ₹ {sneaker.price}
            </p>

            <p>
              {sneaker.description}
            </p>

            <p>
              <b>Size:</b> {sneaker.size}
            </p>

            <button
              onClick={() =>
                deleteSneaker(sneaker._id)
              }
            >
              Delete
            </button>

          </div>

        ))
      }

    </div>

  );
}

export default SneakerList;