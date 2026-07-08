import { useState } from 'react'
import InputBox from './components/InputBox';
import useCurrencyInfo from './hooks/useCurrencyInfo'
function App() {
  const [amount, setAmount] = useState(0)
  const [from,setFrom] = useState("usd")
  const [to,setTo] = useState("inr")
  const [convertedAmount,setconvertedAmoutn]= useState(0)
  const currencInfo = useCurrencyInfo(from)
  const options = Object.keys(currencInfo)

  const swap = ()=>{
    setFrom(to)
    setTo(from)
    setconvertedAmoutn(amount)
    setAmount(convertedAmount)
  }
  const convert = ()=>{
    setconvertedAmoutn(amount *currencInfo[to])
  }
  return <h1 className="text-5xl font-bold underline">Hello world!</h1>;
}

export default App
