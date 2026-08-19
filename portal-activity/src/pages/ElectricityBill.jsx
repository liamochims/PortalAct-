import React, { useState } from 'react'

const ElectricityBill = () => {
  const [customerName, setCustomerName] = useState('')
  const [consumption, setConsumption] = useState('')
  const [bill, setBill] = useState(null)
  const [error, setError] = useState('')

  const calculateBill = (kwh) => {
    let total = 0
    let details = []

    if (kwh <= 100) {
      total = kwh * 5
      details.push({ tier: 'Tier 1 (0-100 kWh)', rate: 5, amount: total })
    } else if (kwh <= 200) {
      const tier1 = 100 * 5
      const tier2 = (kwh - 100) * 7
      total = tier1 + tier2
      details.push({ tier: 'Tier 1 (0-100 kWh)', rate: 5, amount: 500 })
      details.push({ tier: 'Tier 2 (101-200 kWh)', rate: 7, amount: tier2 })
    } else if (kwh <= 300) {
      const tier1 = 100 * 5
      const tier2 = 100 * 7
      const tier3 = (kwh - 200) * 10
      total = tier1 + tier2 + tier3
      details.push({ tier: 'Tier 1 (0-100 kWh)', rate: 5, amount: 500 })
      details.push({ tier: 'Tier 2 (101-200 kWh)', rate: 7, amount: 700 })
      details.push({ tier: 'Tier 3 (201-300 kWh)', rate: 10, amount: tier3 })
    } else {
      const tier1 = 100 * 5
      const tier2 = 100 * 7
      const tier3 = 100 * 10
      const tier4 = (kwh - 300) * 12
      total = tier1 + tier2 + tier3 + tier4
      details.push({ tier: 'Tier 1 (0-100 kWh)', rate: 5, amount: 500 })
      details.push({ tier: 'Tier 2 (101-200 kWh)', rate: 7, amount: 700 })
      details.push({ tier: 'Tier 3 (201-300 kWh)', rate: 10, amount: 1000 })
      details.push({ tier: 'Tier 4 (301+ kWh)', rate: 12, amount: tier4 })
    }

    return { total, details }
  }

  const handleCalculate = (e) => {
    e.preventDefault()
    setError('')
    setBill(null)

    if (customerName.trim() === '') {
      setError('Please enter customer name')
      return
    }

    const kwh = parseFloat(consumption)
    if (isNaN(kwh) || kwh < 0) {
      setError('Please enter a valid consumption in kWh')
      return
    }

    if (kwh === 0) {
      setError('Consumption must be greater than 0')
      return
    }

    const result = calculateBill(kwh)
    setBill({ 
      name: customerName, 
      consumption: kwh, 
      ...result 
    })
  }

  const handleClear = () => {
    setCustomerName('')
    setConsumption('')
    setBill(null)
    setError('')
  }

  return (
    <div className="activity-page">
      <h1>Electricity Bill Calculator</h1>
      <p className="subtitle">Activity 4</p>

      <div className="card">
        <form onSubmit={handleCalculate}>
          <label>Customer Name</label>
          <input
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Enter customer name"
          />

          <label>Electricity Consumption (kWh)</label>
          <input
            type="number"
            value={consumption}
            onChange={(e) => setConsumption(e.target.value)}
            placeholder="Enter consumption in kWh"
            min="0"
            step="0.01"
          />

          {error && <div className="error-message">{error}</div>}

          <div className="button-group">
            <button type="submit" className="btn-primary">Calculate Bill</button>
            <button type="button" className="btn-secondary" onClick={handleClear}>Clear</button>
          </div>
        </form>

        {bill && (
          <div className="result-card">
            <h3>Bill Summary</h3>
            <p><strong>Customer:</strong> {bill.name}</p>
            <p><strong>Consumption:</strong> {bill.consumption} kWh</p>
            
            <div className="bill-details">
              <h4>Breakdown:</h4>
              <ul>
                {bill.details.map((item, index) => (
                  <li key={index}>
                    {item.tier}: ₱{item.amount.toFixed(2)} (₱{item.rate}/kWh)
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="total-bill">
              Total Bill: ₱{bill.total.toFixed(2)}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ElectricityBill