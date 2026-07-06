// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const Dashboard1 = () => {
//   // ================= STATE =================
//   const [movies, setMovies] = useState([]);
//   const [selectedMovie, setSelectedMovie] = useState(null);
//   const [selectedSeats, setSelectedSeats] = useState([]);
//   const [timeLeft, setTimeLeft] = useState(0);

//   // 🔥 NEW STATE (backend seat sync)
//   const [seatMap, setSeatMap] = useState([]);

//   const rows = ["A", "B", "C", "D", "E", "F", "G", "H"];
//   const cols = [1,2,3,4,5,6,7,8,9,10];

//   // ================= FETCH MOVIES =================
//   useEffect(() => {
//     loadMovies();
//   }, []);

//   const loadMovies = async () => {
//     try {
//       const res = await axios.get("http://localhost:8082/movies");
//       setMovies(res.data);

//       if (res.data.length > 0) {
//         setSelectedMovie(res.data[0]);
//       }
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // ================= FETCH SEATS (NEW FIX) =================
//   const loadSeats = async () => {
//     try {
//       if (!selectedMovie) return;

//       const res = await axios.get(
//         `http://localhost:8082/seats/${selectedMovie.id}`
//       );

//       setSeatMap(res.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   useEffect(() => {
//     loadSeats();
//   }, [selectedMovie]);

//   // ================= SEAT SELECTION =================
//   const handleSeatClick = (seat) => {
//     const seatInfo = seatMap.find(s => s.seatNumber === seat);

//     // block booked seats
//     if (seatInfo?.status === "BOOKED") return;

//     if (selectedSeats.includes(seat)) {
//       setSelectedSeats(selectedSeats.filter((s) => s !== seat));
//     } else {
//       setSelectedSeats([...selectedSeats, seat]);
//     }
//   };

//   // ================= PRICE CALCULATION =================
//   const subtotal = selectedSeats.length * (selectedMovie?.price || 0);
//   const fee = selectedSeats.length * 25;
//   const gst = Math.round((subtotal + fee) * 0.18);
//   const total = subtotal + fee + gst;

//   // ================= HOLD SEATS (FIXED) =================
//   const holdSeats = async () => {
//     const payload = {
//       movieId: selectedMovie.id,
//       userId: 1,
//       seats: selectedSeats, // 🔥 FIXED (ARRAY not string)
//       holdDuration: 300
//     };

//     try {
//       await axios.post("http://localhost:8082/seats/hold", payload);
//       alert("✅ Seats held for 5 minutes!");

//       startTimer();
//       loadSeats(); // refresh seat status across tabs
//     } catch (err) {
//       console.error(err);
//       alert(err.response?.data || "❌ Could not hold seats");
//     }
//   };

//   // ================= TIMER =================
//   const startTimer = () => {
//     setTimeLeft(300);

//     const interval = setInterval(() => {
//       setTimeLeft((prev) => {
//         if (prev <= 1) {
//           clearInterval(interval);
//           setSelectedSeats([]);
//           loadSeats();
//           alert("⏰ Hold expired, seats released!");
//           return 0;
//         }
//         return prev - 1;
//       });
//     }, 1000);
//   };

//   // ================= CONFIRM BOOKING =================
//   const confirmBooking = async () => {
//     const payload = {
//       customerName: "Teja",
//       movieId: selectedMovie.id,
//       seats: selectedSeats, // 🔥 FIXED
//       totalAmount: total
//     };

//     try {
//       await axios.post("http://localhost:8082/bookings", payload);
//       alert("🎉 Booking Confirmed!");

//       setSelectedSeats([]);
//       setTimeLeft(0);
//       loadSeats();
//     } catch (err) {
//       console.error(err);
//       alert("❌ Booking Failed");
//     }
//   };

//   // ================= LOADING =================
//   if (!selectedMovie) {
//     return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
//   }

//   return (
//     <div style={{ padding: "20px", fontFamily: "Arial" }}>
//       {/* HEADER */}
//       <h1 style={{ textAlign: "center" }}>🎬 CINESEAT</h1>
//       <p style={{ textAlign: "center" }}>Welcome, Teja</p>
//       <hr />

//       {/* MOVIES */}
//       <h2>Now Showing</h2>
//       <div style={{ display: "flex", gap: "15px", marginBottom: "20px" }}>
//         {movies.map((movie) => (
//           <div
//             key={movie.id}
//             onClick={() => {
//               setSelectedMovie(movie);
//               setSelectedSeats([]);
//             }}
//             style={{
//               border:
//                 selectedMovie.id === movie.id
//                   ? "2px solid blue"
//                   : "1px solid gray",
//               padding: "15px",
//               width: "200px",
//               borderRadius: "10px",
//               cursor: "pointer",
//             }}
//           >
//             <h3>{movie.title}</h3>
//             <p>{movie.screen}</p>
//             <p>{movie.time}</p>
//             <b>₹{movie.price}</b>
//           </div>
//         ))}
//       </div>

//       {/* SCREEN */}
//       <h2 style={{ textAlign: "center" }}>SCREEN THIS WAY</h2>
//       <hr />

//       {/* SEATS */}
//       {rows.map((row) => (
//         <div
//           key={row}
//           style={{ display: "flex", alignItems: "center", marginBottom: 6 }}
//         >
//           <strong style={{ width: 25 }}>{row}</strong>

//           {cols.map((col) => {
//             const seat = row + col;

//             const seatInfo = seatMap.find(s => s.seatNumber === seat);

//             let bg = "#4CAF50"; // available

//             if (seatInfo?.status === "BOOKED") bg = "#f44336";
//             else if (seatInfo?.status === "HELD") bg = "#ff9800";
//             else if (selectedSeats.includes(seat)) bg = "#2196F3";

//             return (
//               <button
//                 key={seat}
//                 onClick={() => handleSeatClick(seat)}
//                 style={{
//                   width: 35,
//                   height: 35,
//                   margin: 2,
//                   border: "none",
//                   borderRadius: 4,
//                   color: "white",
//                   background: bg,
//                   cursor:
//                     seatInfo?.status === "BOOKED"
//                       ? "not-allowed"
//                       : "pointer"
//                 }}
//               >
//                 {col}
//               </button>
//             );
//           })}
//         </div>
//       ))}

//       <hr />

//       {/* LEGEND (UNCHANGED) */}
//       <div>
//         <span style={{ color: "green" }}>■ Available</span>
//         <span style={{ color: "blue", marginLeft: 20 }}>■ Selected</span>
//         <span style={{ color: "red", marginLeft: 20 }}>■ Booked</span>
//       </div>

//       <hr />

//       {/* SUMMARY (UNCHANGED UI) */}
//       <div
//         style={{
//           border: "1px solid gray",
//           padding: 20,
//           width: 350,
//           borderRadius: 10
//         }}
//       >
//         <h2>Booking Summary</h2>
//         <p><b>Movie:</b> {selectedMovie.title}</p>
//         <p><b>Screen:</b> {selectedMovie.screen}</p>
//         <p><b>Time:</b> {selectedMovie.time}</p>
//         <p><b>Seats:</b> {selectedSeats.join(", ") || "None"}</p>
//         <hr />
//         <p>Tickets: ₹{subtotal}</p>
//         <p>Fee: ₹{fee}</p>
//         <p>GST: ₹{gst}</p>
//         <h3>Total: ₹{total}</h3>

//         {timeLeft > 0 && (
//           <p style={{ color: "red" }}>⏳ Time left: {timeLeft}s</p>
//         )}

//         <button
//           onClick={holdSeats}
//           disabled={selectedSeats.length === 0 || timeLeft > 0}
//           style={{
//             width: "100%",
//             padding: 10,
//             background: "#2196F3",
//             color: "white",
//             border: "none",
//             borderRadius: 5,
//             marginBottom: 10,
//             cursor:
//               selectedSeats.length === 0 || timeLeft > 0
//                 ? "not-allowed"
//                 : "pointer"
//           }}
//         >
//           Hold seats and Continue
//         </button>

//         <button
//           onClick={confirmBooking}
//           disabled={timeLeft === 0}
//           style={{
//             width: "100%",
//             padding: 10,
//             background: "#4CAF50",
//             color: "white",
//             border: "none",
//             borderRadius: 5,
//             cursor: timeLeft === 0 ? "not-allowed" : "pointer"
//           }}
//         >
//           Confirm Booking
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Dashboard1;


import React, { useEffect, useState } from "react";
import axios from "axios";

const Dashboard1 = () => {
  // ================= STATE =================
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [timeLeft, setTimeLeft] = useState(0);

  const rows = ["A", "B", "C", "D", "E", "F", "G", "H"];
  const cols = [1,2,3,4,5,6,7,8,9,10];

  // hardcoded booked seats (later from API)
  const bookedSeats = ["A4", "B7", "C2", "E8", "F5"];

  // ================= FETCH MOVIES =================
  useEffect(() => {
    loadMovies();
  }, []);

  const loadMovies = async () => {
    try {
      const res = await axios.get("http://localhost:8082/movies");
      setMovies(res.data);
      if (res.data.length > 0) {
        setSelectedMovie(res.data[0]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // ================= SEAT SELECTION =================
  const handleSeatClick = (seat) => {
    if (bookedSeats.includes(seat)) return;

    if (selectedSeats.includes(seat)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seat));
    } else {
      setSelectedSeats([...selectedSeats, seat]);
    }
  };

  // ================= PRICE CALCULATION =================
  const subtotal = selectedSeats.length * (selectedMovie?.price || 0);
  const fee = selectedSeats.length * 25;
  const gst = Math.round((subtotal + fee) * 0.18);
  const total = subtotal + fee + gst;

  // ================= HOLD SEATS =================
  const holdSeats = async () => {
    const payload = {
      customerName: "Teja",
      movieId: selectedMovie.id,
      seats: selectedSeats.join(","),
      holdDuration: 300 // 5 minutes
    };

    try {
      await axios.post("http://localhost:8082/reservations", payload);
      alert("✅ Seats held for 5 minutes!");
      startTimer();
    } catch (err) {
      console.error(err);
      alert("❌ Could not hold seats");
    }
  };

  // ================= TIMER =================
  const startTimer = () => {
    setTimeLeft(300); // 5 minutes
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setSelectedSeats([]);
          alert("⏰ Hold expired, seats released!");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // ================= CONFIRM BOOKING =================
  const confirmBooking = async () => {
    const payload = {
      customerName: "Teja",
      movieId: selectedMovie.id,
      seats: selectedSeats.join(","),
      totalAmount: total
    };

    try {
      const res = await axios.post("http://localhost:8082/bookings", payload);
      alert("🎉 Booking Confirmed!");
      console.log(res.data);
      setSelectedSeats([]);
      setTimeLeft(0);
    } catch (err) {
      console.error(err);
      alert("❌ Booking Failed");
    }
  };

  // ================= LOADING =================
  if (!selectedMovie) {
    return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  }

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      {/* HEADER */}
      <h1 style={{ textAlign: "center" }}>🎬 CINESEAT</h1>
      <p style={{ textAlign: "center" }}>Welcome, Teja</p>
      <hr />

      <h1> Tejamurthy K S</h1>
      <h1> tejateja720418@gmail.com</h1>
      <h1> 7204182953</h1>

      {/* MOVIES */}
      <h2>Now Showing</h2>
      <div style={{ display: "flex", gap: "15px", marginBottom: "20px" }}>
        {movies.map((movie) => (
          <div
            key={movie.id}
            onClick={() => {
              setSelectedMovie(movie);
              setSelectedSeats([]);
            }}
            style={{
              border:
                selectedMovie.id === movie.id
                  ? "2px solid blue"
                  : "1px solid gray",
              padding: "15px",
              width: "200px",
              borderRadius: "10px",
              cursor: "pointer",
            }}
          >
            <h3>{movie.title}</h3>
            <p>{movie.screen}</p>
            <p>{movie.time}</p>
            <b>₹{movie.price}</b>
          </div>
        ))}
      </div>

      {/* SCREEN */}
      <h2 style={{ textAlign: "center" }}>SCREEN THIS WAY</h2>
      <hr />

      {/* SEATS */}
      {rows.map((row) => (
        <div
          key={row}
          style={{ display: "flex", alignItems: "center", marginBottom: 6 }}
        >
          <strong style={{ width: 25 }}>{row}</strong>
          {cols.map((col) => {
            const seat = row + col;
            let bg = "#4CAF50"; // available
            if (bookedSeats.includes(seat)) bg = "#f44336"; // booked
            else if (selectedSeats.includes(seat)) bg = "#2196F3"; // selected

            return (
              <button
                key={seat}
                onClick={() => handleSeatClick(seat)}
                style={{
                  width: 35,
                  height: 35,
                  margin: 2,
                  border: "none",
                  borderRadius: 4,
                  color: "white",
                  background: bg,
                  cursor: bookedSeats.includes(seat)
                    ? "not-allowed"
                    : "pointer"
                }}
              >
                {col}
              </button>
            );
          })}
        </div>
      ))}

      <hr />

      {/* LEGEND */}
      <div>
        <span style={{ color: "green" }}>■ Available</span>
        <span style={{ color: "blue", marginLeft: 20 }}>■ Selected</span>
        <span style={{ color: "red", marginLeft: 20 }}>■ Booked</span>
      </div>

      <hr />

      {/* SUMMARY */}
      <div
        style={{
          border: "1px solid gray",
          padding: 20,
          width: 350,
          borderRadius: 10
        }}
      >
        <h2>Booking Summary</h2>
        <p><b>Movie:</b> {selectedMovie.title}</p>
        <p><b>Screen:</b> {selectedMovie.screen}</p>
        <p><b>Time:</b> {selectedMovie.time}</p>
        <p><b>Seats:</b> {selectedSeats.join(", ") || "None"}</p>
        <hr />
        <p>Tickets: ₹{subtotal}</p>
        <p>Fee: ₹{fee}</p>
        <p>GST: ₹{gst}</p>
        <h3>Total: ₹{total}</h3>

        {timeLeft > 0 && (
          <p style={{ color: "red" }}>⏳ Time left: {timeLeft}s</p>
        )}

        <button
          onClick={holdSeats}
          disabled={selectedSeats.length === 0 || timeLeft > 0}
          style={{
            width: "100%",
            padding: 10,
            background: "#2196F3",
            color: "white",
            border: "none",
            borderRadius: 5,
            marginBottom: 10,
            cursor: selectedSeats.length === 0 || timeLeft > 0 ? "not-allowed" : "pointer"
          }}
        >
          Hold seats and Continue
        </button>

        <button
          onClick={confirmBooking}
          disabled={timeLeft === 0}
          style={{
            width: "100%",
            padding: 10,
            background: "#4CAF50",
            color: "white",
            border: "none",
            borderRadius: 5,
            cursor: timeLeft === 0 ? "not-allowed" : "pointer"
          }}
        >
          Confirm Booking
        </button>
      </div>
    </div>
  );
};

export default Dashboard1;