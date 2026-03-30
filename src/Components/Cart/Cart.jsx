import React from 'react'
import { FaTimes } from 'react-icons/fa'

const Cart = ({ isCartOpen, setIsCartOpen, cartItems, setCartItems }) => {

  // ➕ Increase quantity
  const increaseQty = (id) => {
    const updated = cartItems.map(item =>
      item.id === id ? { ...item, qty: item.qty + 1 } : item
    )
    setCartItems(updated)
  }

  // ➖ Decrease quantity
  const decreaseQty = (id) => {
    const updated = cartItems.map(item =>
      item.id === id && item.qty > 1
        ? { ...item, qty: item.qty - 1 }
        : item
    )
    setCartItems(updated)
  }

  //  Remove item
  const removeItem = (id) => {
    const updated = cartItems.filter(item => item.id !== id)
    setCartItems(updated)
  }

  //  Total
  const total = cartItems.reduce((acc, item) => {
    return acc + item.price * item.qty
  }, 0)

  return (
    <div
      className='w-full h-full bg-[rgba(0,0,0,0.6)] dark:bg-[rgba(255,255,255,0.2)] backdrop-blur-sm fixed top-0 left-0 z-50 duration-300'
      style={{
        opacity: isCartOpen ? '1' : '0',
        visibility: isCartOpen ? 'visible' : 'hidden'
      }}
      onClick={() => setIsCartOpen(false)}
    >

      {/* Panel */}
      <section
        className='h-full w-[360px] md:w-[420px] bg-white dark:bg-gray-900 shadow-2xl absolute top-0 duration-300 flex flex-col'
        style={{
          right: isCartOpen ? '0%' : '-100%'
        }}
        onClick={(e) => e.stopPropagation()}
      >

        {/* Header */}
        <div className='flex items-center justify-between px-5 py-4 border-b dark:border-gray-700'>
          <h2 className='text-lg font-semibold text-gray-800 dark:text-white'>
            Your Cart
          </h2>
          <FaTimes
            onClick={() => setIsCartOpen(false)}
            className='cursor-pointer text-gray-500 hover:text-red-500'
          />
        </div>

        {/* Items */}
        <div className='flex-1 overflow-y-auto px-5 py-4 space-y-4'>

          {cartItems.length === 0 && (
            <p className='text-center text-gray-500'>Cart is empty</p>
          )}

          {cartItems.map((item) => (
            <div key={item.id} className='flex items-center gap-4 bg-gray-100 dark:bg-gray-800 p-3 rounded-xl shadow-sm'>

              <img
                src={item.image}
                alt=''
                className='w-[60px] h-[60px] object-cover rounded-lg'
              />

              <div className='flex-1'>
                <h4 className='text-sm font-semibold text-gray-800 dark:text-white'>
                  {item.name}
                </h4>

                <p className='text-xs text-gray-500 dark:text-gray-400'>
                  ${item.price}
                </p>

                {/* Quantity */}
                <div className='flex items-center gap-2 mt-2'>
                  <button
                    onClick={() => decreaseQty(item.id)}
                    className='w-7 h-7 flex items-center justify-center bg-gray-300 dark:bg-gray-700 rounded hover:scale-105 transition'
                  >
                    -
                  </button>

                  <span className='text-sm text-gray-800 dark:text-white'>
                    {item.qty}
                  </span>

                  <button
                    onClick={() => increaseQty(item.id)}
                    className='w-7 h-7 flex items-center justify-center bg-gray-300 dark:bg-gray-700 rounded hover:scale-105 transition'
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                onClick={() => removeItem(item.id)}
                className='text-red-500 text-sm hover:underline'
              >
                Remove
              </button>

            </div>
          ))}

        </div>

        {/* Footer */}
        <div className='px-5 py-4 border-t dark:border-gray-700 space-y-3'>

          <div className='flex justify-between text-gray-700 dark:text-gray-300 font-medium'>
            <span>Total</span>
            <span>${total}</span>
          </div>

          <button className='w-full bg-violet-600 hover:bg-violet-700 text-white py-2 rounded-lg transition'>
            Checkout
          </button>

        </div>

      </section>
    </div>
  )
}

export default Cart