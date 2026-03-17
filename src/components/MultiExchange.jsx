import React from 'react'
import { useState, useEffect } from 'react'

const MultiExchange = () => {
    const [amount, setAmount] = useState(1);
    const [fromCurrency, setFromCurrency] = useState("USD");
    const [toCurrency, setToCurrency] = useState("INR");
    const [rate, setRate] = useState(null);
    const [result, setResult] = useState(null);

    //fetch exchange rate

    useEffect(() => {

        const fetchRate = async () => {
            try {
                const response = await fetch(`https://v6.exchangerate-api.com/v6/7b8217529574dbb6fa766cc2/latest/${fromCurrency}`);
                const data = await response.json();
                setRate(data.conversion_rates[toCurrency]);

            } catch (error) {
                console.error("Error fetching exchange rate:", error);
            }
        }
        fetchRate();

    }, [fromCurrency, toCurrency])

    //calculate result
    useEffect(() => {
        if (rate) {
            setResult((amount * rate).toFixed(2));
        }
    }, [amount, rate])


    return (

        <div style={{ padding: "20px", display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column", background: "linear-gradient(to right, #4facfe, #00f2fe)", borderRadius: "10px", boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)", width: "500px", marginLeft: "auto", marginRight: "auto", marginTop: "100px" }}>
            <h2>Currency Converter</h2>

            <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                readOnly
                style={{ padding: "20px", borderRadius: "10px", border: "1px solid #ccc", width: "300px" }} />

            <br /><br />

            <select style={{ padding: "20px", borderRadius: "10px", border: "1px solid #ccc", width: "300px", textAlign: "center", appearance: "none", WebkitAppearance: "none", MozAppearance: "none", marginBottom: "20px" }} value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)}>
                <option>USD</option>
                <option>INR</option>
                <option>EUR</option>
                <option>GBP</option>
            </select>

            <span>  </span>

            <select style={{ padding: "20px", borderRadius: "10px", border: "1px solid #ccc", width: "300px", textAlign: "center", appearance: "none", WebkitAppearance: "none", MozAppearance: "none" }} value={toCurrency} onChange={(e) => setToCurrency(e.target.value)}>
                <option>INR</option>
                <option>USD</option>
                <option>EUR</option>
                <option>GBP</option>
            </select>

            <h3>Converted Amount: {result}</h3>
            <input type="range" max={100} min={0} value={amount} onChange={(e) => setAmount(e.target.value)} />
        </div>


    )
}

export default MultiExchange