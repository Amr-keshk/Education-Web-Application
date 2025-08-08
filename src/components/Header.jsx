import React from 'react'
import { Link, NavLink} from "react-router-dom"
function Header() {
  const menu = [
    {item: "home", subMenu: ["home 01", "home 02", "home 03"]},
    {item: "course", subMenu: ["course", "course single"]},
    {item: "pages", subMenu: ["event", "event details", "instructor", "instructor details", "pricing", "gallery", "sign in", "sign up"]},
    {item: "blog", subMenu: ["blog", "blog-grid", "blog-details"]},
    {item: "contact us"},
  ]

  const [ActiveMenu, setActiveMenu] = React.useState(0);
  const [ActiveListItem, setActiveListItem] = React.useState(null);
  const [toggleMenu, setToggleMenu] = React.useState(false);

  return (
    <header className='bg-[var(--dark-blue)] border-b border-gray-700'>
      <div className="px-8 py-5 w-[94%] max-w-6xl max-lg:w-[100%] mx-auto text-white flex items-center justify-between capitalize">
        <div className="header-left-side flex max-md:flex-col max-md:gap-4 items-center max-md:w-full">
          <div className='flex justify-between items-center max-md:w-full max-md:my-auto xl:mr-20 lg:mr-12 md:mr-6'>
            <img className='logo h-15 w-24 object-contain' src="./logo-1.png" alt="" />
            <div className='hidden max-md:flex items-center gap-4'>
              <button className='rounded bg-[var(--green-color)] text-[var(--dark-blue)] capitalize px-3 py-2'>sign up</button>
              <button className='py-2 px-3 cursor-pointer hover:bg-green-400' onClick={() => {setToggleMenu(prev => !prev)}}>
                <i className="fa-solid fa-bars-staggered"></i>
              </button>
            </div>
          </div>
        
          <nav className={`w-full ${toggleMenu === true ? "block" : "hidden"}`}>
            <ul className='flex items-center max-md:items-start max-md:p-4 gap-8 max-lg:gap-4 max-md:flex-col max-md:bg-white w-full font-medium text-[17px]'>
              {
                menu.map((item, index) =>
                  <li key={item.item} className='group relative max-md:border-b max-md:border-gray-200 max-md:w-full'>
                    <a className={`hover:text-[var(--green-color)] py-2 block w-full ${ActiveMenu === index ? "text-[var(--green-color)]" : "text-white max-md:text-[var(--dark-blue)]"}`} onClick={() => setActiveMenu(ActiveMenu !== index ? index : ActiveMenu)} href="#">{item.item} {ActiveMenu === index ? "–" : "+"}</a>
                    <ul className={`hidden group-hover:flex flex-col items-start absolute max-md:static start-0 top-full bg-white text-[var(--dark-blue)] min-w-3xs`}>
                      {
                        item.subMenu?.map((subItem, i) => 
                          <li onClick={() => setActiveListItem(ActiveListItem !== i ? i : ActiveListItem)} className={`cursor-pointer not-last:border-b border-gray-100 hover:border-white text-[var(--dark-blue)] max-md:hover:text-[var(--green-color)] w-full flex items-center px-3 hover:bg-[var(--darker-blue)] max-md:hover:bg-transparent hover:text-white ${ActiveListItem === i ? "text-white max-md:text-[var(--dark-blue)] bg-[var(--darker-blue)] max-md:bg-transparent" : "" } transition duration-150`} key={subItem}>
                            <span className='text-white flex items-center'>»</span>
                            <Link className={`flex-1 py-4 p-1 hover:px-3 transition-[padding] duration-300 ${ActiveListItem === i ? "px-3" : ""}`} to="/">{subItem}</Link>
                          </li>
                        )
                      }
                    </ul>
                  </li>
                )
              }
            </ul>
          </nav>
          
        </div>

        <div className="header-right-side flex items-center gap-3 max-md:hidden">
          <i class="fa-solid fa-phone p-3 text-xl border border-[var(--green-color)] rounded-full"></i>
          <div>
            call us 
            <br />
            <span>+20123456789</span>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header