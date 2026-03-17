import React from 'react'
import { useState, useEffect } from 'react'

const Static = () => {
    const [amount, setAmount] = useState(1);
    const [fromCurrency, setFromCurrency] = useState("USD");
    const [toCurrency, setToCurrency] = useState("INR");
    const [rate, setRate] = useState(null);
    const [result, setResult] = useState(null);

    //fetch exchange rate

    useEffect(() => {

        const fetchRate = async () => {
            try {
                const response = await fetch(`https://v6.exchangerate-api.com/v6/7b8217529574dbb6fa766cc2/latest/USD`);
                const data = await response.json();
                setRate(data.conversion_rates.INR);

            } catch (error) {
                console.error("Error fetching exchange rate:", error);
            }
        }
        fetchRate();

    }, [])

    //calculate result
    useEffect(() => {
        if (rate) {
            setResult((amount * rate).toFixed(2));
        }
    }, [amount, rate])


    return (
        <div>

        </div>
    )
}

export default Static