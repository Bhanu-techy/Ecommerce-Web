import {useContext} from 'react'
import CartContext from '../../Context/CartContext'
import Header from '../Header'

function Cart() {

    const cartItems = useContext(CartContext)

    console.log(cartItems)

  return (
    <div>
        <Header/>
        <hr/>

    </div>
  )
}

export default Cart