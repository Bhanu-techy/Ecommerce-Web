import { Link } from "react-router-dom"
import Cookies from 'js-cookie'
import './index.css'

function Header() {

  const onClickLogout = () =>{
    Cookies.remove('jwt_token')
  }

  return (
    <div className="header">
        <Link><p>Logo</p></Link>
        <Link to='/cart'>
        <p>Cart</p>
        </Link>
        <Link to="/">
        <button>Logout</button>
        </Link>
    </div>
  )
}

export default Header