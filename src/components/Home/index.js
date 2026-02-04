import {useState, useEffect} from 'react'
import Product from '../Product'
import Filters from '../Filters'
import Header from '../Header'
import './index.css'

function Home() {

    const [products, setProducts] = useState([])
     const [category, setCategory] = useState("")
    const [search, setSearch] = useState("")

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

     const filterData = category!==""? products.filter(each=> each.category.includes(category)) : products

    const onClickSearch = () => {
        const searchResult = products.filter(each => each.title.toLowerCase().includes(search.toLocaleLowerCase()))
        setProducts(searchResult)
    }

  return (
    <div className='home-cont'>
    <Header/>
    <hr/>
    <div className='products-div'>
       
            <Filters setCategory={setCategory} search={search} setSearch={setSearch} onClickSearch={onClickSearch}/>
        
            <ul className='products-list'>
            {filterData.map(product=>(
                <Product key={product.id} details={product}/>
            ))}
            </ul>

    
    </div>
    </div>
  )
}

export default Home