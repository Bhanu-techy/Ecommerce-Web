import {useState, useEffect} from 'react'
import { Link } from 'react-router-dom'

function VendorPage() {

  const [products, setProducts] = useState([])

   useEffect(()=>{
          const getProducts = async () =>{
              const response = await fetch("https://fakestoreapi.com/products")
              const data = await response.json()
              if(response.ok){
                  setProducts(data)
              }
          }
          getProducts()
      },[])

  return (
    <div>
      <div className='home-cont'>
    <nav>
        <p>Logo</p>
        <Link to="/"><button>Logout</button></Link>
    </nav>
    <hr/>
    <div>

    </div>
    </div>
    </div>
  )
}

export default VendorPage