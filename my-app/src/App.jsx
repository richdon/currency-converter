import { useState, useMemo } from 'react'
import './App.css'

function App() {
  
  const exchangeRates = {
    USD: 1,
    EUR: 0.92,
    GBP: 0.78,
    JPY: 156.7
  }

  const convert = (orignalRate, targetRate, amnt) => {
    const res = amnt * targetRate/orignalRate
    console.log(`orignal: ${orignalRate}\ntarget: ${targetRate}\namount: ${amnt}\nconverted: ${res} \nstring: ${(res).toFixed(2)}`)
    return (res).toFixed(2)
  };

  const [amount, setAmount] = useState(1)
  const [fromCurrency, setFromCurrency] = useState('USD')
  const [toCurrency, setToCurrency] = useState('EUR')
  
  const converted = useMemo(()=>{
    return convert(exchangeRates[fromCurrency], exchangeRates[toCurrency], amount);
  }, [fromCurrency, toCurrency, amount])

  return (<>
    <div>
      <h1>Currency Converter</h1>
      <p>{fromCurrency} to {toCurrency} Conversion</p>
      <input id="amount" type="number" value={amount} onChange={(e)=>setAmount(e.target.value)}/>
      <p>Start Currency:</p>
      <select id="original" defaultValue={toCurrency} onChange={(e)=>setFromCurrency(e.target.value)}>
        {Object.keys(exchangeRates).map((cur)=><option key={cur} value={cur}>{cur}</option>) }
      </select>
      <p>Target Currency:</p>
      <select id="target" defaultValue={fromCurrency} onChange={(e)=>setToCurrency(e.target.value)}>
        {Object.keys(exchangeRates).map((cur)=><option key={cur} value={cur}>{cur}</option>) }
      </select>
      <p>Converted Amount: {converted} {toCurrency}</p>
    </div>
    </>
  )
}

export default App
