
import './index.css'

function Filters({search, onClickSearch, setCategory, setSearch}) {
  return (
    <div className='filters-div'>
        <h2>Search by title</h2>
        <div className="search-bar">
            <input type="search" value={search} onChange={(e)=>setSearch(e.target.value)} className="input"/>
            <button className="search-btn" onClick={onClickSearch}>search</button>
        </div>
        <div>
         <select onChange={(e)=>setCategory(e.target.value)}>
                <option value=""selected disabled>Features</option>
                <option value="men's clothing">Men's Clothing</option>
                <option value="women's clothing">Women's Clothing</option>
                <option value="jewelery">Jewelery</option>
                <option value="electonics">Electonics</option>
            </select>
        </div>
        
    </div>
  )
}

export default Filters