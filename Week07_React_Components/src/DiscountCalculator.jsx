// Week 7 portfolio task: price after a percentage discount
const DiscountCalculator = ({ productName, price }) => {
  const calculateDiscount = () => {
    const discount = Number(document.getElementById('discountRate').value)
    const message = document.getElementById('discountMessage')

    if (discount < 0 || discount > 100) {
      message.style.color = 'crimson'
      message.textContent = 'Enter a discount between 0 and 100'
      return
    }

    const finalPrice = Number(price) - (Number(price) * discount) / 100
    message.style.color = 'blue'
    message.textContent = `Discounted price: £${finalPrice.toFixed(2)}`
  }

  return (
    <div>
      <h2>{productName}</h2>
      <p>Price: £{price}</p>
      <label htmlFor="discountRate">Enter Discount (%): </label>
      <input type="number" id="discountRate" min="0" max="100" />
      <br /><br />
      <button onClick={calculateDiscount}>Calculate Discount</button>
      <p id="discountMessage" style={{ fontWeight: 'bold' }}></p>
    </div>
  )
}

export default DiscountCalculator
