import { useState } from 'react'
import { Calculator, ListOrdered, ShieldCheck, Sparkles } from 'lucide-react'
import './App.css'

function App() {
  const [factNum, setFactNum] = useState('')
  const [factResult, setFactResult] = useState(null)

  const [fiboCount, setFiboCount] = useState('')
  const [fiboSeries, setFiboSeries] = useState(null)

  const [primeNum, setPrimeNum] = useState('')
  const [primeResult, setPrimeResult] = useState(null)

  const calculateFactorial = () => {
    const n = parseInt(factNum)
    if (isNaN(n) || n < 0) {
      setFactResult('Invalid Input')
      return
    }
    if (n > 170) {
       setFactResult('Too Large (Infinity)')
       return
    }
    let result = 1
    for (let i = 2; i <= n; i++) result *= i
    setFactResult(result.toLocaleString())
  }

  const generateFibonacci = () => {
    const n = parseInt(fiboCount)
    if (isNaN(n) || n <= 0) {
      setFiboSeries('Invalid Count')
      return
    }
    if (n > 50) {
       setFiboSeries('Limit to 50 terms')
       return
    }
    if (n === 1) {
        setFiboSeries('0')
        return
    }
    const series = [0, 1]
    for (let i = 2; i < n; i++) {
        // Use BigInt for fib because it grows fast? standard number is fine for 50 terms (fib(50) is ~12 billion, safe in Number)
        series.push(series[i-1] + series[i-2])
    }
    setFiboSeries(series.join(', '))
  }

  const checkPrime = () => {
    const n = parseInt(primeNum)
    if (isNaN(n)) {
      setPrimeResult('Invalid Input')
      return
    }
    if (n < 2) {
      setPrimeResult(`${n} is Not Prime`)
      return
    }
    let isPrime = true
    for (let i = 2; i <= Math.sqrt(n); i++) {
      if (n % i === 0) {
        isPrime = false
        break
      }
    }
    setPrimeResult(isPrime ? `${n} is Prime` : `${n} is Not Prime`)
  }

  return (
    <div className="fade-in">
      <h1 className="app-title">
         <Sparkles style={{ display: 'inline', marginRight: '1rem', verticalAlign: 'middle' }} />
         Math Prodigy
      </h1>
      
      <div className="cards-container">
        {/* Factorial Card */}
        <div className="card">
          <h2 className="card-title">
            <Calculator size={28} className="text-indigo-400" />
            Factorial
          </h2>
          <p className="card-description">Calculate the factorial of a number.</p>
          
          <div className="input-group">
            <label className="input-label">Enter Number</label>
            <input 
              type="number" 
              className="custom-input" 
              value={factNum}
              onChange={(e) => setFactNum(e.target.value)}
              placeholder="e.g. 5"
            />
          </div>
          
          <button className="action-btn" onClick={calculateFactorial}>
            Calculate Factorial
          </button>
          
          <div className="result-area">
            {factResult !== null ? (
               <span className="result-value">{factResult}</span>
            ) : (
               <span className="result-placeholder">Result will appear here</span>
            )}
          </div>
        </div>

        {/* Fibonacci Card */}
        <div className="card">
          <h2 className="card-title">
            <ListOrdered size={28} className="text-indigo-400" />
            Fibonacci Series
          </h2>
          <p className="card-description">Generate Fibonacci series up to N terms.</p>
          
          <div className="input-group">
            <label className="input-label">Count of Terms</label>
            <input 
              type="number" 
              className="custom-input" 
              value={fiboCount}
              onChange={(e) => setFiboCount(e.target.value)}
              placeholder="e.g. 8"
            />
          </div>
          
          <button className="action-btn" onClick={generateFibonacci}>
            Generate Series
          </button>
          
          <div className="result-area">
             {fiboSeries !== null ? (
               <span className="result-value" style={{ fontSize: '1rem' }}>{fiboSeries}</span>
            ) : (
               <span className="result-placeholder">Series will appear here</span>
            )}
          </div>
        </div>

        {/* Prime Check Card */}
        <div className="card">
          <h2 className="card-title">
            <ShieldCheck size={28} className="text-indigo-400" />
            Prime Checker
          </h2>
          <p className="card-description">Check if a number is a prime number.</p>
          
          <div className="input-group">
            <label className="input-label">Enter Number</label>
            <input 
              type="number" 
              className="custom-input" 
              value={primeNum}
              onChange={(e) => setPrimeNum(e.target.value)}
              placeholder="e.g. 17"
            />
          </div>
          
          <button className="action-btn" onClick={checkPrime}>
            Check Prime
          </button>
          
          <div className="result-area">
             {primeResult !== null ? (
               <span className={`result-value ${primeResult.includes('Not') ? 'text-red-400' : 'text-green-400'}`}>
                 {primeResult}
               </span>
            ) : (
               <span className="result-placeholder">Result will appear here</span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
