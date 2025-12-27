import sideimg from '../../assets/25224_294121_10150_image.jpg'
import { NavLink } from "react-router-dom";


export default function Sidenav() {
  return (
    <div className="w-1/5 px-2 bg-white">
      <div>
      <img src={sideimg} alt="logo" />
      </div> 
      <div className='flex flex-col gap-3'>
<NavLink className=" px-3 rounded-md text-white bg-amber-500 hover:scale-110 transition-all duration-200" to="/"><i className="fa-solid fa-utensils mr-1.5 text-sm" />
Meals</NavLink>
<NavLink className="border border-gray-100 px-3 rounded-md hover:scale-110 transition-all duration-200"to="/"><i className="fa-solid fa-utensils mr-1.5 text-sm" />Ingredients</NavLink>
<NavLink className="border border-gray-100 px-3 rounded-md hover:scale-110 transition-all duration-200" to="/"><i className="fa-solid fa-utensils mr-1.5 text-sm" />Categories</NavLink>


  
      </div>
    </div>
  )
}


