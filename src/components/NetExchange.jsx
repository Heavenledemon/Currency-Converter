// import React from 'react'
// import { useState, useEffect } from 'react'

// const NetExchange = () => {
//     const [amount, setAmount] = useState(1);
//     const [netCurrency, setNetCurrency] = useState("BTC");
//     const [toCurrency, setToCurrency] = useState("USD");
//     const [rate, setRate] = useState(null);
//     const [result, setResult] = useState(null);

//     //fetch exchange rate

//     useEffect(() => {

//         const fetchRate = async () => {
//             try {
//                 const response = await fetch(`http://api.coinlayer.com/api/live?access_key=794ff4ecd6e30f21b84600c2801798f9`)
//                 const data = await response.json();
//                 setRate(data.rates[netCurrency]);
//             } catch (error) {
//                 console.error("Error fetching exchange rate:", error);
//             }
//         }

//         fetchRate();



//     }, [netCurrency, toCurrency])

//     //calculate result
//     useEffect(() => {
//         if (rate) {
//             setResult((amount * rate).toFixed(2));
//         }
//     }, [amount, rate])

//     if (!rate) {
//         return <div>Loading...</div>
//     }

//     if (!result) {
//         return <div>No result</div>
//     }

//     if (amount <= 0) {
//         return <div>Enter a valid amount</div>
//     }

//     return (
//         <div style={{ padding: "20px" }}>
//             <h2>Currency Converter</h2>

//             <input
//                 type="number"
//                 value={amount}
//                 onChange={(e) => setAmount(e.target.value)}
//             />

//             <br /><br />

//             <select value={toCurrency} onChange={(e) => setToCurrency(e.target.value)}>

//                 <option>USD</option>

//             </select>



//             <span> → </span>

//             <select value={netCurrency} onChange={(e) => setNetCurrency(e.target.value)}>
//                 <option>BTC</option>
//                 <option>ETH</option>
//                 <option>XRP</option>
//                 <option>LTC</option>
//             </select>

//             <h3>Converted Amount: {result}</h3>
//         </div>
//     )
// }

// export default NetExchange