import React from 'react'
import logo from '../assets/react.svg'
import Mlogo from '../assets/react.svg'
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from 'react-redux';
import { logOut, selectUserDetail } from '../features/auth/AuthSlice';
// import Loader from '../components/Loader';

const Header = ({ sidebarOpen, setSidebarOpen, isHovered, setIsHovered }) => {
  // const [isHovered, setIsHovered] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userDetails = useSelector(selectUserDetail)

  const toggleSidebar = (e) => {
    e.stopPropagation();
    setSidebarOpen(!sidebarOpen);
  };
  const handleDrop = () => {
    setIsHovered(!isHovered);
  };

  return (
    <>
        <header className="headerWrap" >
          <div className="rghtHeader">
            <div className="flex items-center justify-between gap-5">
              <div className='flex flex-col justify-between pointer h-[20px]' onClick={toggleSidebar}>
                <div className='ham'></div>
                <div
                  // className='flex items-center justify-between'
                  className={`flex items-center justify-between hams h-[9px] ${sidebarOpen ? "active" : ""}`}
                >
                  <div
                    // className='ham2'
                    className={`ham2 ${sidebarOpen ? "active" : ""}`}
                  ></div>
                  <img 
                    className={`w-[6px] h-[8px] hamImg hamImg2 ${sidebarOpen ? "active" : ""}`}
                    src="data:image/svg+xml,%3Csvg%20width%3D%228%22%20height%3D%2212%22%20viewBox%3D%220%200%208%2012%22%20fill%3D%22none%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M0.408315%200.0391636C0.286987%200.080904%200.18347%200.151104%200.110808%200.240917C0.0381462%200.33073-0.000408446%200.436138%203.26323e-06%200.543856L3.26323e-06%2011.4561C-0.000408446%2011.5639%200.0381462%2011.6693%200.110808%2011.7591C0.18347%2011.8489%200.286987%2011.9191%200.408315%2011.9608C0.531449%2012.0001%200.665664%2012.0101%200.795434%2011.9896C0.925204%2011.9691%201.04522%2011.9189%201.14161%2011.8449L7.80792%206.38875C7.93113%206.28446%208%206.14507%208%206C8%205.85493%207.93113%205.71554%207.80792%205.61125L1.14161%200.155107C1.04522%200.0810881%200.925204%200.0309181%200.795434%200.0103998C0.665664-0.0101185%200.531449-0.000145912%200.408315%200.0391636Z%22%20fill%3D%22%23e2e8f0%22%2F%3E%3C%2Fsvg%3E" alt="SVG Icon" 
                  />
                </div>
                <div className='ham'></div>
              </div>

              <Link to="/">
                <div>
                  <h2 className="Logo">VALOS</h2>
                </div>
              </Link>
            </div>

            <div className="headerAction">
              <div className="flex gap-5">
                <li className='mega-menu-item'>
                  <div className="profDrop  w-[36px] h-[36px] flex items-center justify-center" id='dropdowns' onClick={handleDrop} >
                    {userDetails && userDetails?.username?.split(" ")[0][0]}{/* {userDetails && userDetails?.username?.split(" ")[0][0] + userDetails?.username?.split(" ")[1][0]} */}
                  </div>
                  <div className={`dropsvg ${isHovered ? 'active' : ''}`}>
                    <svg width="12" height="6" viewBox="0 0 12 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M0.482842 5.8L6 0.282843L11.5172 5.8H0.482842Z" fill="#fff" stroke="#AAAAAA" />
                    </svg>
                  </div>
                  <ul id='dropdowns' className={`mega-sub-menu1 transition-all duration-200 overflow-hidden ${isHovered ? 'active' : 'h-0'}`}>
                    <div className=''>
                      <div className='pt-[26px] w-100 flex flex-col gap-[26px] justify-center items-center' id='dropdowns'>
                        <div id='dropdowns' className='profDrop w-[60px] h-[60px] text-[16px] flex items-center justify-center'>{userDetails && userDetails?.username?.split(" ")[0][0]}</div>
                        <div id='dropdowns' className='text-center'>
                          <div id='dropdowns' className='mb-[10px] dropH'><span id='dropdowns' className='text-[#777777]'>Name -</span>{" "}{userDetails && userDetails?.name}</div>
                          <div id='dropdowns' className='mb-[10px] dropH'><span id='dropdowns' className='text-[#777777]'>Department -</span>{" "}{userDetails && userDetails?.department}</div>
                        </div>
                      </div>
                      <div>
                        <div id='dropdowns' className='flex justify-center items-center h-100 chPass dropBdr'>
                          <button onClick={() => navigate('/change-password')} id='dropdowns' className='flex gap-3 items-center justify-center'>
                            <span>Change Password</span>
                          </button>
                        </div>
                      </div>
                      <div>
                        <div id='dropdowns' className='flex justify-center items-center h-100 logoutLink dropBdr'>
                          <button onClick={() => dispatch(logOut())} id='dropdowns' className='flex gap-3 items-center justify-center'>
                            <span>Logout</span>
                            <span>
                              <svg width="12" height="14" viewBox="0 0 12 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M1.33333 14C0.966667 14 0.652889 13.8478 0.392 13.5434C0.131111 13.2391 0.000444444 12.8727 0 12.4444V1.55556C0 1.12778 0.130667 0.761704 0.392 0.457333C0.653333 0.152963 0.967111 0.000518519 1.33333 0H6V1.55556H1.33333V12.4444H6V14H1.33333ZM8.66667 10.8889L7.75 9.76111L9.45 7.77778H4V6.22222H9.45L7.75 4.23889L8.66667 3.11111L12 7L8.66667 10.8889Z" fill="#ED0000" />
                              </svg>
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </ul>
                </li>
              </div>
            </div>
          </div>
        </header>
    </>
  )
}

export default Header
