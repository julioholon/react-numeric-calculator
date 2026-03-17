import { useState } from 'react'
import './Calculator.css'

const buttons = [
  ['C', '±', '%', '÷'],
  ['7', '8', '9', '×'],
  ['4', '5', '6', '−'],
  ['1', '2', '3', '+'],
  ['0', '.', '='],
]

const opMap = { '÷': '/', '×': '*', '−': '-', '+': '+' }

export default function Calculator() {
  const [display, setDisplay] = useState('0')
  const [prev, setPrev] = useState(null)
  const [op, setOp] = useState(null)
  const [waitingForOperand, setWaitingForOperand] = useState(false)

  const calculate = (a, b, operator) => {
    const numA = parseFloat(a)
    const numB = parseFloat(b)
    switch (operator) {
      case '+': return numA + numB
      case '-': return numA - numB
      case '*': return numA * numB
      case '/': return numB === 0 ? 'Error' : numA / numB
      default: return numB
    }
  }

  const formatResult = (val) => {
    if (val === 'Error') return 'Error'
    const str = String(parseFloat(val.toPrecision(12)))
    return str.length > 12 ? parseFloat(val.toPrecision(9)).toString() : str
  }

  const handleButton = (label) => {
    if (label === 'C') {
      setDisplay('0')
      setPrev(null)
      setOp(null)
      setWaitingForOperand(false)
      return
    }

    if (label === '±') {
      setDisplay(d => d === '0' ? '0' : String(parseFloat(d) * -1))
      return
    }

    if (label === '%') {
      setDisplay(d => String(parseFloat(d) / 100))
      return
    }

    const mappedOp = opMap[label]
    if (mappedOp) {
      if (op && !waitingForOperand) {
        const result = calculate(prev, display, op)
        const formatted = formatResult(result)
        setDisplay(formatted)
        setPrev(formatted)
      } else {
        setPrev(display)
      }
      setOp(mappedOp)
      setWaitingForOperand(true)
      return
    }

    if (label === '=') {
      if (!op || !prev) return
      const result = calculate(prev, display, op)
      setDisplay(formatResult(result))
      setPrev(null)
      setOp(null)
      setWaitingForOperand(false)
      return
    }

    if (label === '.') {
      if (waitingForOperand) {
        setDisplay('0.')
        setWaitingForOperand(false)
        return
      }
      if (!display.includes('.')) setDisplay(d => d + '.')
      return
    }

    // digit
    if (waitingForOperand) {
      setDisplay(label)
      setWaitingForOperand(false)
    } else {
      setDisplay(d => d === '0' ? label : d.length < 12 ? d + label : d)
    }
  }

  const isOp = (label) => ['÷', '×', '−', '+'].includes(label)
  const activeOp = op ? Object.keys(opMap).find(k => opMap[k] === op) : null

  return (
    <div className="calculator">
      <div className="display">
        <span className="display-text">{display}</span>
      </div>
      <div className="buttons">
        {buttons.map((row, i) => (
          <div key={i} className="row">
            {row.map((label) => (
              <button
                key={label}
                className={[
                  'btn',
                  label === '0' ? 'btn-wide' : '',
                  label === '=' ? 'btn-equals' : '',
                  isOp(label) ? 'btn-op' : '',
                  ['C', '±', '%'].includes(label) ? 'btn-fn' : '',
                  label === activeOp && waitingForOperand ? 'btn-op-active' : '',
                ].filter(Boolean).join(' ')}
                onClick={() => handleButton(label)}
              >
                {label}
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
