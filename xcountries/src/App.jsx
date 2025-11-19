import { useEffect, useState } from "react";

function App() {
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    async function fetchCountries() {
      try {
        const res = await fetch("https://xcountries-backend.labs.crio.do/all");
        const data = await res.json();
        setCountries(data);
      } catch (error) {
        console.error("Error fetching data: ", error);
      }
    }

    fetchCountries();
  }, []);

  return (
    <div 
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(7, 1fr)",
        gap: "10px",
        padding: "20px"
      }}
    >
      {countries.map((country) => (
        <div 
          key={country.name}
          style={{
            textAlign: "center",
            border: "1px solid #ddd",
            padding: "10px",
            borderRadius: "6px"
          }}
        >
          <img 
            src={country.flag} 
            alt={country.name} 
            style={{ width: "100%", height: "80px", objectFit: "cover" }}
          />
          <p style={{ marginTop: "8px", fontSize: "14px" }}>{country.name}</p>
        </div>
      ))}
    </div>
  );
}

export default App;
