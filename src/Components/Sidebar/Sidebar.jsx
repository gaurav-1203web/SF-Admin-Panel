import React, { useState, useContext } from 'react';
import adminlogo from '../../assets/admin-panel-logo.png';
import { Link } from 'react-router-dom';
import { Button } from '@mui/material';
import { LuLayoutDashboard } from "react-icons/lu";
import { FaRegFileImage, FaUsers } from "react-icons/fa6";
import { GrProductHunt } from "react-icons/gr";
import { MdCategory } from "react-icons/md";
import { BsBagHeartFill } from "react-icons/bs";
import { IoLogOutOutline } from "react-icons/io5";
import { GoTriangleDown } from "react-icons/go";
import { Collapse } from 'react-collapse';
import { MyContext } from '../../App'; // ✅ Fixed import

const Sidebar = () => {
  const [submenuIndex, setSubmenuIndex] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const context = useContext(MyContext);

  const isOpenSubMenu = (index) => {
    setSubmenuIndex(submenuIndex === index ? null : index);
  };

  // Close mobile menu when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event) => {
      if (window.innerWidth < 1024 && isMobileMenuOpen) {
        const sidebar = document.querySelector('.sidebar-wrapper');
        const menuButton = document.querySelector('.mobile-menu-button');
        if (sidebar && !sidebar.contains(event.target) && (!menuButton || !menuButton.contains(event.target))) {
          setIsMobileMenuOpen(false);
          document.body.style.overflow = 'auto';
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    document.body.style.overflow = !isMobileMenuOpen ? 'hidden' : 'auto';
  };

  return (
    <>
      {/* Mobile menu button */}
      <button 
        className="mobile-menu-button fixed top-4 left-4 z-50 lg:hidden p-2 rounded-md bg-white shadow-md"
        onClick={toggleMobileMenu}
      >
        <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
        </svg>
      </button>

      {/* Overlay */}
      <div className={`sidebar-overlay ${isMobileMenuOpen ? 'open' : ''}`} onClick={toggleMobileMenu} />

      {/* Sidebar */}
      <div className={`sidebar-wrapper ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="p-4">
      <div className='py-2 w-full'>
        <Link to='/'><img src={adminlogo} className='w-[180px] h-full object-cover' alt="Admin Logo" /></Link>
      </div>

      <ul className='!md-4'>
        <li>
          <Link to='/'>
            <Button className='w-full !capitalize !justify-start flex gap-3 text-[14px] !text-[#fff] !font-[600] items-center !py-2 hover:!bg-[#f1f1f1] hover:!text-[#000] sidebar-item'>
              <LuLayoutDashboard className='text-[18px]' />
              <span>Dashboard</span>
            </Button>
          </Link>
        </li>

        <li>
          <Button className='w-full !capitalize !justify-start flex gap-3 text-[14px] !text-[#fff] !font-[600] items-center !py-2 hover:!bg-[#f1f1f1] hover:!text-[#000]' onClick={() => isOpenSubMenu(1)}>
            <FaRegFileImage className='text-[18px]' />
            <span>Home Slides</span>
            <span className='!ml-auto w-[30px] h-[30px] flex items-center justify-center'>
              <GoTriangleDown className={`text-[18px] transition-transform duration-300 ${submenuIndex === 1 ? 'rotate-180' : ''}`} />
            </span>
          </Button>
          <Collapse isOpened={submenuIndex === 1}>
            <ul className='w-full'>
              <li>
                <Button className='!text-[#fff] !capitalize !justify-start !w-full !text-[13px] !font-[500] !pl-9 flex gap-3'>
                  <span className='block w-[5px] h-[5px] bg-white rounded-full'></span> Home Banner List
                </Button>
              </li>
              <li>
                <Button className='!text-[#fff] !capitalize !justify-start !w-full !text-[13px] !font-[500] !pl-9 flex gap-3'>
                  <span className='block w-[5px] h-[5px] bg-white rounded-full'></span> Add Home Banner Slide
                </Button>
              </li>
            </ul>
          </Collapse>
        </li>

        <li>
          <Link to='/users'>
            <Button className='w-full !capitalize !justify-start flex gap-3 text-[14px] !text-[#fff] !font-[600] items-center !py-2 hover:!bg-[#f1f1f1] hover:!text-[#000] sidebar-item'>
              <FaUsers className='text-[20px]' />
              <span>Users</span>
            </Button>
          </Link>
        </li>

        <li>
          <Button className='w-full !capitalize !justify-start flex gap-3 text-[14px] !text-[#fff] !font-[600] items-center !py-2 hover:!bg-[#f1f1f1] hover:!text-[#000]' onClick={() => isOpenSubMenu(2)}>
            <GrProductHunt className='text-[18px]' />
            <span>Products</span>
            <span className='!ml-auto w-[30px] h-[30px] flex items-center justify-center'>
              <GoTriangleDown className={`text-[18px] transition-transform duration-300 ${submenuIndex === 2 ? 'rotate-180' : ''}`} />
            </span>
          </Button>

          <Collapse isOpened={submenuIndex === 2}>
            <ul className='w-full'>
              <li>
                <Link to='/product/upload'>
                  <Button className='!text-[#fff] !capitalize !justify-start !w-full !text-[13px] !font-[500] !pl-9 flex gap-3'>
                    <span className='block w-[5px] h-[5px] bg-white rounded-full'></span> Product List
                  </Button>
                </Link>
              </li>
              <li>
                <Link to='/product/Add'>
                  <Button className='!text-[#fff] !capitalize !justify-start !w-full !text-[13px] !font-[500] !pl-9 flex gap-3'>
                    <span className='block w-[5px] h-[5px] bg-white rounded-full'></span> Add Product
                  </Button>
                </Link>
              </li>
              <li>
                <Link to='/product/weight'>
                  <Button className='!text-[#fff] !capitalize !justify-start !w-full !text-[13px] !font-[500] !pl-9 flex gap-3'>
                    <span className='block w-[5px] h-[5px] bg-white rounded-full'></span> Add Product Weight
                  </Button>
                </Link>
              </li>
              <li>
                <Link to='/product/size'>
                  <Button className='!text-[#fff] !capitalize !justify-start !w-full !text-[13px] !font-[500] !pl-9 flex gap-3'>
                    <span className='block w-[5px] h-[5px] bg-white rounded-full'></span> Add Product Size
                  </Button>
                </Link>
              </li>
            </ul>
          </Collapse>
        </li>

        <li>
          <Button className='w-full !capitalize !justify-start flex gap-3 text-[14px] !text-[#fff] !font-[600] items-center !py-2 hover:!bg-[#f1f1f1] hover:!text-[#000]' onClick={() => isOpenSubMenu(3)}>
            <MdCategory className='text-[20px]' />
            <span>Category</span>
            <span className='!ml-auto w-[30px] h-[30px] flex items-center justify-center'>
              <GoTriangleDown className={`text-[18px] transition-transform duration-300 ${submenuIndex === 3 ? 'rotate-180' : ''}`} />
            </span>
          </Button>

          <Collapse isOpened={submenuIndex === 3}>
            <ul className='w-full'>
              <li>
                <Link to='/category/List'>
                  <Button className='!text-[#fff] !capitalize !justify-start !w-full !text-[13px] !font-[500] !pl-9 flex gap-3'>
                    <span className='block w-[5px] h-[5px] bg-white rounded-full'></span> Category List
                  </Button>
                </Link>
              </li>
              <li>
                <Link to='/category/add'>
                  <Button className='!text-[#fff] !capitalize !justify-start !w-full !text-[13px] !font-[500] !pl-9 flex gap-3'>
                    <span className='block w-[5px] h-[5px] bg-white rounded-full'></span> Add Category
                  </Button>
                </Link>
              </li>
              <li>
                <Link to='/category/subcategorylist'>
                  <Button className='!text-[#fff] !capitalize !justify-start !w-full !text-[13px] !font-[500] !pl-9 flex gap-3'>
                    <span className='block w-[5px] h-[5px] bg-white rounded-full'></span> Sub Category List
                  </Button>
                </Link>
              </li>
              <li>
                <Link to='/category/addsubcategory'>
                  <Button className='!text-[#fff] !capitalize !justify-start !w-full !text-[13px] !font-[500] !pl-9 flex gap-3'>
                    <span className='block w-[5px] h-[5px] bg-white rounded-full'></span> Add a Sub Category
                  </Button>
                </Link>
              </li>
            </ul>
          </Collapse>
        </li>

        <li>
          <Button className='w-full !capitalize !justify-start flex gap-3 text-[14px] !text-[#fff] !font-[600] items-center !py-2 hover:!bg-[#f1f1f1] hover:!text-[#000]'>
            <BsBagHeartFill className='text-[20px]' />
            <span>Orders</span>
          </Button>
        </li>

        <li>
          <Button 
            onClick={() => {
              // Clear authentication data
              localStorage.removeItem('isLoggedIn');
              // Update the context state
              context.setIslogin(false);
              // Redirect to login page with a full page reload
              window.location.href = '/login';
            }}
            className='w-full !capitalize !justify-start flex gap-3 text-[14px] !text-[#fff] !font-[600] items-center !py-2 hover:!bg-[#f1f1f1] hover:!text-[#000]'
          >
            <IoLogOutOutline className='text-[20px]' />
            <span>Logout</span>
          </Button>
        </li>
      </ul>
    </div>
  </div>
</>
  );
};

export default Sidebar;
