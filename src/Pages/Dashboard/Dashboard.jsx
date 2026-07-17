import React, { useState,PureComponent } from 'react'
import DashboardBoxex from '../../Components/DashboardBoxex/DashboardBoxex'
import EmainImage from '../../assets/Ecommerce-main.png'
import { Button } from '@mui/material'
import { FiPlus } from "react-icons/fi";
import { FaAngleUp } from 'react-icons/fa6';
import { FaAngleDown } from 'react-icons/fa6';
import Badge from '../../Components/Badge/Badge';
import Checkbox from '@mui/material/Checkbox';
import { Link } from 'react-router-dom'
import ProgressBar from '../../Components/ProgressBar/ProgressBar';
import { CiEdit } from "react-icons/ci";
import { FaEye } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import {Tooltip} from '@mui/material'
import Pagination from '@mui/material/Pagination';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Legend, Tooltip as RechartTooltip,  }from 'recharts';

const label = { inputProps: { 'aria-label': 'Checkbox demo' } };

const Dashboard = () => {
  const [isOpenedOrderdProduct, setIsOpenedOrderdProduct] = useState(null);
  const [CategoryFilterVal, setCategoryFilterVal] = useState('');

  // eslint-disable-next-line no-unused-vars
  const [chart1Data, setChart1Data] = useState([
    { name: 'JAN', sale: 4000, user: 2400, amt: 2400 },
    { name: 'FEB', sale: 3000, user: 1398, amt: 2210 },
    { name: 'MAR',sale: 2000, user: 9800, amt: 2290 },
    { name: 'APR', sale: 2780, user: 3908, amt: 2000 },
    { name: 'MAY', sale: 1890, user: 4800, amt: 2181 },
    { name: 'JUNE', sale: 2390, user: 3800, amt: 2800 },
    { name: 'JULY', sale: 6490, user: 3300, amt: 3200 },
    { name: 'AUG', sale: 3560, user: 2300, amt: 4100 },
    { name: 'SEP', sale: 2590, user: 6300, amt: 2100 },
    { name: 'OCT', sale: 5590, user: 5300, amt: 6100 },
    { name: 'NOV', sale: 4490, user: 2300, amt: 5100 },
    { name: 'DEC', sale: 1390, user: 7300, amt: 4100 },
  ]);

  const isShowOrderdProduct = (index) => {
    setIsOpenedOrderdProduct(prev => (prev === index ? null : index));
  };

  const handleChangeCatFilter = (event) => {
    setCategoryFilterVal(event.target.value);
  };

  return (
    <>

       <div className='w-full py-2 px-5 border border-[rgba(0,0,0,0.1)] bg-[#fff] flex items-center gap-4 mb-5 justify-between rounded-md'>
        <div className='info'>
          <h3 className='text-[35px] font-[600]'>
            Hello Shubham Singh, <br />
            <span className='text-[blue]'> Welcome to the admin panel.</span>
          </h3>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quae.</p>

          <br />

          <Button className='btn-blue' startIcon={<FiPlus />}>
            Add Product
          </Button>
        </div>

        <img src={EmainImage} className='w-[200px]' />
      </div>
      <DashboardBoxex />


      <div className='card !my-4 shadow-md sm:rounded-lg bg-[#fff] shadow-md'>
        <div className='flex ietems-center justify-between px-5 py-5'>
          <h2 className='text-[18px] font-[600]'>Products (Tailwind Css Table)</h2>
        </div>

        <div className='flex items-center w-full pl-5 justify-between pr-5'>
          <div className='col w-[20%]'>
            <h4 className='font-[600] text-[14px] !mb-2'>Category By</h4>
            <Select
            className='w-full'
            size='small'
          labelId="demo-simple-select-standard-label"
          id="demo-simple-select-standard"
          value={CategoryFilterVal}
          onChange={handleChangeCatFilter}
          label="Category"
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          <MenuItem value={10}>Men</MenuItem>
          <MenuItem value={20}>Women</MenuItem>
          <MenuItem value={30}>Kids</MenuItem>
          <MenuItem value={40}>Accessories</MenuItem>
        </Select>
        
            
          </div>


          <div className='col w-[25%] !ml-auto flex items-center gap-3'>
            <Button className='btn !bg-green-500 btn-sm'>Export</Button>
            <Button className='btn-blue !bg-red-500 btn-sm'>Add Product</Button>
          </div>
        </div>



        <div className="relative overflow-x-auto !mt-5 pb-5 ">
          <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400 ">
            <thead id='had' className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
              <tr>
                <th className="px-6 py-3" width="10%"><div className="w-[60px]">
                  <Checkbox {...label} size="small" />
                </div></th>
                <th className="px-2 py-3 whitespace-nowrap">Product</th>
                <th className="px-2 py-3 whitespace-nowrap">Category</th>
                <th className="px-6 py-3 whitespace-nowrap">Sub Category</th>
                <th className="px-6 py-3 whitespace-nowrap">Brand</th>
                <th className="px-6 py-3 whitespace-nowrap">Price</th>
                <th className="px-6 py-3 whitespace-nowrap">Rating</th>
                <th className="px-12 py-3 whitespace-nowrap">Action</th>
              </tr>
            </thead>
            <tbody>

              <tr>
                <td className="px-6 py-2">
                  <div className="w-[60px]">
                    <Checkbox {...label} size="small" />
                  </div>
                </td>

                <td className="px-2 py-2">
                  <div className="flex items-center gap-4 w-[220px]">
                    <div className='img w-[65px] h-[65px] rounded-md overflow-hidden group'>
                      <Link to='/product/45745'>
                        <img src='https://api.spicezgold.com/download/file_1734788009997_lay-s-american-style-cream-onion-potato-chips-82-g-product-images-o491696354-p590121272-0-202410031824.webp' className='w-full group-hover:scale-110 transition-all' />
                      </Link>
                    </div>

                    <div className='info w-[75%]'>
                      <h3 className='font-[600] text-[12px] leading-4 hover:text-[blue]'><Link to='/product/45745'>Lays Chips</Link></h3>
                      <span className='text-[12px]'>Good</span>
                    </div>
                  </div>
                </td>

                <td className="px-3 py-2">
                 Groceries
                </td>

                <td className="px-10 py-2">
                  Chips
                </td>
                <td className="px-6 py-2">
                  Lays
                </td>
               <td className="px-6 py-2 whitespace-nowrap align-middle">
  <div className="flex flex-col leading-[1.2]">
    <span className="line-through text-[13px] text-gray-500 font-medium">Rs. 50</span>
    <span className="text-[14px] text-blue-600 font-semibold">Rs. 40</span>
  </div>
</td>

                <td className="px-6 py-2 whitespace-nowrap">
                  <p className='text-[14px] w-[100px]'><span className='font-[600]'>456 </span>Sale</p>
                  <ProgressBar value={45} type="warning" />
                </td> 
                <td className="px-6 py-2">
                 

                 <div className='flex items-center gap-2'>

                  <Tooltip title="Edit product" placement="top">
         <Button
  className='!w-[35px] !h-[35px] !min-w-[35px] !border !border-gray-200 bg-[#f1f1f1] !rounded-full'
>
  <CiEdit className='text-[22px] text-gray-600' />
</Button>
</Tooltip>


<Tooltip title="View product Details" placement="top">
 <Button
  className='!w-[35px] !h-[35px] !min-w-[35px] !border !border-gray-200 bg-[#f1f1f1] !rounded-full'
>
  <FaEye className='text-[22px] text-gray-600' />
</Button>
</Tooltip>


<Tooltip title="Delete product" placement="top">
 <Button
  className='!w-[35px] !h-[35px] !min-w-[35px] !border !border-gray-200 bg-[#f1f1f1] !rounded-full'
>
  <MdDelete  className='text-[22px] text-gray-600' />
</Button>
</Tooltip>

                 </div>
                </td>
              </tr>

              <tr>
                <td className="px-6 py-2">
                  <div className="w-[60px]">
                    <Checkbox {...label} size="small" />
                  </div>
                </td>

                <td className="px-2 py-2">
                  <div className="flex items-center gap-4 w-[220px]">
                    <div className='img w-[65px] h-[65px] rounded-md overflow-hidden group'>
                      <Link to='/product/45745'>
                        <img src='https://api.spicezgold.com/download/file_1734788009997_lay-s-american-style-cream-onion-potato-chips-82-g-product-images-o491696354-p590121272-0-202410031824.webp' className='w-full group-hover:scale-110 transition-all' />
                      </Link>
                    </div>

                    <div className='info w-[75%]'>
                      <h3 className='font-[600] text-[12px] leading-4 hover:text-[blue]'><Link to='/product/45745'>Lays Chips</Link></h3>
                      <span className='text-[12px]'>Good</span>
                    </div>
                  </div>
                </td>

                <td className="px-3 py-2">
                 Groceries
                </td>

                <td className="px-10 py-2">
                  Chips
                </td>
                <td className="px-6 py-2">
                  Lays
                </td>
               <td className="px-6 py-2 whitespace-nowrap align-middle">
  <div className="flex flex-col leading-[1.2]">
    <span className="line-through text-[13px] text-gray-500 font-medium">Rs. 50</span>
    <span className="text-[14px] text-blue-600 font-semibold">Rs. 40</span>
  </div>
</td>

                <td className="px-6 py-2 whitespace-nowrap">
                  <p className='text-[14px] w-[100px]'><span className='font-[600]'>456 </span>Sale</p>
                  <ProgressBar value={45} type="warning" />
                </td> 
                <td className="px-6 py-2">
                 

                 <div className='flex items-center gap-2'>

                  <Tooltip title="Edit product" placement="top">
         <Button
  className='!w-[35px] !h-[35px] !min-w-[35px] !border !border-gray-200 bg-[#f1f1f1] !rounded-full'
>
  <CiEdit className='text-[22px] text-gray-600' />
</Button>
</Tooltip>


<Tooltip title="View product Details" placement="top">
 <Button
  className='!w-[35px] !h-[35px] !min-w-[35px] !border !border-gray-200 bg-[#f1f1f1] !rounded-full'
>
  <FaEye className='text-[22px] text-gray-600' />
</Button>
</Tooltip>


<Tooltip title="Delete product" placement="top">
 <Button
  className='!w-[35px] !h-[35px] !min-w-[35px] !border !border-gray-200 bg-[#f1f1f1] !rounded-full'
>
  <MdDelete  className='text-[22px] text-gray-600' />
</Button>
</Tooltip>

                 </div>
                </td>
              </tr>

              <tr>
                <td className="px-6 py-2">
                  <div className="w-[60px]">
                    <Checkbox {...label} size="small" />
                  </div>
                </td>

                <td className="px-2 py-2">
                  <div className="flex items-center gap-4 w-[220px]">
                    <div className='img w-[65px] h-[65px] rounded-md overflow-hidden group'>
                      <Link to='/product/45745'>
                        <img src='https://api.spicezgold.com/download/file_1734788009997_lay-s-american-style-cream-onion-potato-chips-82-g-product-images-o491696354-p590121272-0-202410031824.webp' className='w-full group-hover:scale-110 transition-all' />
                      </Link>
                    </div>

                    <div className='info w-[75%]'>
                      <h3 className='font-[600] text-[12px] leading-4 hover:text-[blue]'><Link to='/product/45745'>Lays Chips</Link></h3>
                      <span className='text-[12px]'>Good</span>
                    </div>
                  </div>
                </td>

                <td className="px-3 py-2">
                 Groceries
                </td>

                <td className="px-10 py-2">
                  Chips
                </td>
                <td className="px-6 py-2">
                  Lays
                </td>
               <td className="px-6 py-2 whitespace-nowrap align-middle">
  <div className="flex flex-col leading-[1.2]">
    <span className="line-through text-[13px] text-gray-500 font-medium">Rs. 50</span>
    <span className="text-[14px] text-blue-600 font-semibold">Rs. 40</span>
  </div>
</td>

                <td className="px-6 py-2 whitespace-nowrap">
                  <p className='text-[14px] w-[100px]'><span className='font-[600]'>456 </span>Sale</p>
                  <ProgressBar value={45} type="warning" />
                </td> 
                <td className="px-6 py-2">
                 

                 <div className='flex items-center gap-2'>

                  <Tooltip title="Edit product" placement="top">
         <Button
  className='!w-[35px] !h-[35px] !min-w-[35px] !border !border-gray-200 bg-[#f1f1f1] !rounded-full'
>
  <CiEdit className='text-[22px] text-gray-600' />
</Button>
</Tooltip>


<Tooltip title="View product Details" placement="top">
 <Button
  className='!w-[35px] !h-[35px] !min-w-[35px] !border !border-gray-200 bg-[#f1f1f1] !rounded-full'
>
  <FaEye className='text-[22px] text-gray-600' />
</Button>
</Tooltip>


<Tooltip title="Delete product" placement="top">
 <Button
  className='!w-[35px] !h-[35px] !min-w-[35px] !border !border-gray-200 bg-[#f1f1f1] !rounded-full'
>
  <MdDelete  className='text-[22px] text-gray-600' />
</Button>
</Tooltip>

                 </div>
                </td>
              </tr>

              <tr>
                <td className="px-6 py-2">
                  <div className="w-[60px]">
                    <Checkbox {...label} size="small" />
                  </div>
                </td>

                <td className="px-2 py-2">
                  <div className="flex items-center gap-4 w-[220px]">
                    <div className='img w-[65px] h-[65px] rounded-md overflow-hidden group'>
                      <Link to='/product/45745'>
                        <img src='https://api.spicezgold.com/download/file_1734788009997_lay-s-american-style-cream-onion-potato-chips-82-g-product-images-o491696354-p590121272-0-202410031824.webp' className='w-full group-hover:scale-110 transition-all' />
                      </Link>
                    </div>

                    <div className='info w-[75%]'>
                      <h3 className='font-[600] text-[12px] leading-4 hover:text-[blue]'><Link to='/product/45745'>Lays Chips</Link></h3>
                      <span className='text-[12px]'>Good</span>
                    </div>
                  </div>
                </td>

                <td className="px-3 py-2">
                 Groceries
                </td>

                <td className="px-10 py-2">
                  Chips
                </td>
                <td className="px-6 py-2">
                  Lays
                </td>
               <td className="px-6 py-2 whitespace-nowrap align-middle">
  <div className="flex flex-col leading-[1.2]">
    <span className="line-through text-[13px] text-gray-500 font-medium">Rs. 50</span>
    <span className="text-[14px] text-blue-600 font-semibold">Rs. 40</span>
  </div>
</td>

                <td className="px-6 py-2 whitespace-nowrap">
                  <p className='text-[14px] w-[100px]'><span className='font-[600]'>456 </span>Sale</p>
                  <ProgressBar value={45} type="warning" />
                </td> 
                <td className="px-6 py-2">
                 

                 <div className='flex items-center gap-2'>

                  <Tooltip title="Edit product" placement="top">
         <Button
  className='!w-[35px] !h-[35px] !min-w-[35px] !border !border-gray-200 bg-[#f1f1f1] !rounded-full'
>
  <CiEdit className='text-[22px] text-gray-600' />
</Button>
</Tooltip>


<Tooltip title="View product Details" placement="top">
 <Button
  className='!w-[35px] !h-[35px] !min-w-[35px] !border !border-gray-200 bg-[#f1f1f1] !rounded-full'
>
  <FaEye className='text-[22px] text-gray-600' />
</Button>
</Tooltip>


<Tooltip title="Delete product" placement="top">
 <Button
  className='!w-[35px] !h-[35px] !min-w-[35px] !border !border-gray-200 bg-[#f1f1f1] !rounded-full'
>
  <MdDelete  className='text-[22px] text-gray-600' />
</Button>
</Tooltip>

                 </div>
                </td>
              </tr>

              <tr>
                <td className="px-6 py-2">
                  <div className="w-[60px]">
                    <Checkbox {...label} size="small" />
                  </div>
                </td>

                <td className="px-2 py-2">
                  <div className="flex items-center gap-4 w-[220px]">
                    <div className='img w-[65px] h-[65px] rounded-md overflow-hidden group'>
                      <Link to='/product/45745'>
                        <img src='https://api.spicezgold.com/download/file_1734788009997_lay-s-american-style-cream-onion-potato-chips-82-g-product-images-o491696354-p590121272-0-202410031824.webp' className='w-full group-hover:scale-110 transition-all' />
                      </Link>
                    </div>

                    <div className='info w-[75%]'>
                      <h3 className='font-[600] text-[12px] leading-4 hover:text-[blue]'><Link to='/product/45745'>Lays Chips</Link></h3>
                      <span className='text-[12px]'>Good</span>
                    </div>
                  </div>
                </td>

                <td className="px-3 py-2">
                 Groceries
                </td>

                <td className="px-10 py-2">
                  Chips
                </td>
                <td className="px-6 py-2">
                  Lays
                </td>
               <td className="px-6 py-2 whitespace-nowrap align-middle">
  <div className="flex flex-col leading-[1.2]">
    <span className="line-through text-[13px] text-gray-500 font-medium">Rs. 50</span>
    <span className="text-[14px] text-blue-600 font-semibold">Rs. 40</span>
  </div>
</td>

                <td className="px-6 py-2 whitespace-nowrap">
                  <p className='text-[14px] w-[100px]'><span className='font-[600]'>456 </span>Sale</p>
                  <ProgressBar value={45} type="warning" />
                </td> 
                <td className="px-6 py-2">
                 

                 <div className='flex items-center gap-2'>

                  <Tooltip title="Edit product" placement="top">
         <Button
  className='!w-[35px] !h-[35px] !min-w-[35px] !border !border-gray-200 bg-[#f1f1f1] !rounded-full'
>
  <CiEdit className='text-[22px] text-gray-600' />
</Button>
</Tooltip>


<Tooltip title="View product Details" placement="top">
 <Button
  className='!w-[35px] !h-[35px] !min-w-[35px] !border !border-gray-200 bg-[#f1f1f1] !rounded-full'
>
  <FaEye className='text-[22px] text-gray-600' />
</Button>
</Tooltip>


<Tooltip title="Delete product" placement="top">
 <Button
  className='!w-[35px] !h-[35px] !min-w-[35px] !border !border-gray-200 bg-[#f1f1f1] !rounded-full'
>
  <MdDelete  className='text-[22px] text-gray-600' />
</Button>
</Tooltip>

                 </div>
                </td>
              </tr>

              <tr>
                <td className="px-6 py-2">
                  <div className="w-[60px]">
                    <Checkbox {...label} size="small" />
                  </div>
                </td>

                <td className="px-2 py-2">
                  <div className="flex items-center gap-4 w-[220px]">
                    <div className='img w-[65px] h-[65px] rounded-md overflow-hidden group'>
                      <Link to='/product/45745'>
                        <img src='https://api.spicezgold.com/download/file_1734788009997_lay-s-american-style-cream-onion-potato-chips-82-g-product-images-o491696354-p590121272-0-202410031824.webp' className='w-full group-hover:scale-110 transition-all' />
                      </Link>
                    </div>

                    <div className='info w-[75%]'>
                      <h3 className='font-[600] text-[12px] leading-4 hover:text-[blue]'><Link to='/product/45745'>Lays Chips</Link></h3>
                      <span className='text-[12px]'>Good</span>
                    </div>
                  </div>
                </td>

                <td className="px-3 py-2">
                 Groceries
                </td>

                <td className="px-10 py-2">
                  Chips
                </td>
                <td className="px-6 py-2">
                  Lays
                </td>
               <td className="px-6 py-2 whitespace-nowrap align-middle">
  <div className="flex flex-col leading-[1.2]">
    <span className="line-through text-[13px] text-gray-500 font-medium">Rs. 50</span>
    <span className="text-[14px] text-blue-600 font-semibold">Rs. 40</span>
  </div>
</td>

                <td className="px-6 py-2 whitespace-nowrap">
                  <p className='text-[14px] w-[100px]'><span className='font-[600]'>456 </span>Sale</p>
                  <ProgressBar value={45} type="warning" />
                </td> 
                <td className="px-6 py-2">
                 

                 <div className='flex items-center gap-2'>

                  <Tooltip title="Edit product" placement="top">
         <Button
  className='!w-[35px] !h-[35px] !min-w-[35px] !border !border-gray-200 bg-[#f1f1f1] !rounded-full'
>
  <CiEdit className='text-[22px] text-gray-600' />
</Button>
</Tooltip>


<Tooltip title="View product Details" placement="top">
 <Button
  className='!w-[35px] !h-[35px] !min-w-[35px] !border !border-gray-200 bg-[#f1f1f1] !rounded-full'
>
  <FaEye className='text-[22px] text-gray-600' />
</Button>
</Tooltip>


<Tooltip title="Delete product" placement="top">
 <Button
  className='!w-[35px] !h-[35px] !min-w-[35px] !border !border-gray-200 bg-[#f1f1f1] !rounded-full'
>
  <MdDelete  className='text-[22px] text-gray-600' />
</Button>
</Tooltip>

                 </div>
                </td>
              </tr>

              <tr>
                <td className="px-6 py-2">
                  <div className="w-[60px]">
                    <Checkbox {...label} size="small" />
                  </div>
                </td>

                <td className="px-2 py-2">
                  <div className="flex items-center gap-4 w-[220px]">
                    <div className='img w-[65px] h-[65px] rounded-md overflow-hidden group'>
                      <Link to='/product/45745'>
                        <img src='https://api.spicezgold.com/download/file_1734788009997_lay-s-american-style-cream-onion-potato-chips-82-g-product-images-o491696354-p590121272-0-202410031824.webp' className='w-full group-hover:scale-110 transition-all' />
                      </Link>
                    </div>

                    <div className='info w-[75%]'>
                      <h3 className='font-[600] text-[12px] leading-4 hover:text-[blue]'><Link to='/product/45745'>Lays Chips</Link></h3>
                      <span className='text-[12px]'>Good</span>
                    </div>
                  </div>
                </td>

                <td className="px-3 py-2">
                 Groceries
                </td>

                <td className="px-10 py-2">
                  Chips
                </td>
                <td className="px-6 py-2">
                  Lays
                </td>
               <td className="px-6 py-2 whitespace-nowrap align-middle">
  <div className="flex flex-col leading-[1.2]">
    <span className="line-through text-[13px] text-gray-500 font-medium">Rs. 50</span>
    <span className="text-[14px] text-blue-600 font-semibold">Rs. 40</span>
  </div>
</td>

                <td className="px-6 py-2 whitespace-nowrap">
                  <p className='text-[14px] w-[100px]'><span className='font-[600]'>456 </span>Sale</p>
                  <ProgressBar value={45} type="warning" />
                </td> 
                <td className="px-6 py-2">
                 

                 <div className='flex items-center gap-2'>

                  <Tooltip title="Edit product" placement="top">
         <Button
  className='!w-[35px] !h-[35px] !min-w-[35px] !border !border-gray-200 bg-[#f1f1f1] !rounded-full'
>
  <CiEdit className='text-[22px] text-gray-600' />
</Button>
</Tooltip>


<Tooltip title="View product Details" placement="top">
 <Button
  className='!w-[35px] !h-[35px] !min-w-[35px] !border !border-gray-200 bg-[#f1f1f1] !rounded-full'
>
  <FaEye className='text-[22px] text-gray-600' />
</Button>
</Tooltip>


<Tooltip title="Delete product" placement="top">
 <Button
  className='!w-[35px] !h-[35px] !min-w-[35px] !border !border-gray-200 bg-[#f1f1f1] !rounded-full'
>
  <MdDelete  className='text-[22px] text-gray-600' />
</Button>
</Tooltip>

                 </div>
                </td>
              </tr>


            </tbody>
          </table>
        </div>


     <div className='flex items-center justify-end pt-5 pb-5 px-4'>
       <Pagination count={10} color="primary" />
     </div>


      </div>



      <div className='card !my-4 shadow-md sm:rounded-lg bg-[#fff] shadow-md'>
        <div className='flex ietems-center justify-between px-5 py-5'>
          <h2 className='text-[18px] font-[600]'>Recent Orders</h2>
        </div>


        



        <div className="relative overflow-x-auto !mt-5 pb-5 ">
          <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400 ">
            <thead id='had' className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
              <tr>
                <th className="px-6 py-3">&nbsp;</th>
                <th className="px-6 py-3 whitespace-nowrap">Order Id</th>
                <th className="px-6 py-3 whitespace-nowrap">Payment Id</th>
                <th className="px-6 py-3 whitespace-nowrap">Products</th>
                <th className="px-6 py-3 whitespace-nowrap">Name</th>
                <th className="px-6 py-3 whitespace-nowrap">Phone Number</th>
                <th className="px-6 py-3 whitespace-nowrap">Address</th>
                <th className="px-6 py-3 whitespace-nowrap">Pincode</th>
                <th className="px-6 py-3 whitespace-nowrap">Total Amount</th>
                <th className="px-6 py-3 whitespace-nowrap">Email</th>
                <th className="px-6 py-3 whitespace-nowrap">User Id</th>
                <th className="px-6 py-3 whitespace-nowrap">Order Status</th>
                <th className="px-6 py-3 whitespace-nowrap">Date</th>
              </tr>
            </thead>
            <tbody>
              <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                <th>
                  <Button
                    className="!w-[35px] !h-[35px] !min-w-[35px] !rounded-full !bg-[#f1f1f1]"
                    onClick={() => isShowOrderdProduct(0)}
                  >
                    {
                      isOpenedOrderdProduct === 0 ? <FaAngleDown className="text-[16px] text-[rgba(0,0,0,0.7)]" /> : <FaAngleUp className="text-[16px] text-[rgba(0,0,0,0.7)]" />
                    }

                  </Button>
                </th>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-[blue]">39219b769dh0234b281</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-[blue]">pay_FNF7rZB4bNWQdz</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">Click here to view</td>
                <td className="px-6 py-4 whitespace-nowrap">Shubham Singh</td>
                <td className="px-6 py-4 whitespace-nowrap">+91 8909679356</td>
                <td className="px-6 py-4">
                  <span className="block w-[400px]">
                    Laxmanpuri gali no.4 dhanoli jagner road agra UP
                    <br />
                    Smt. saroj devi inter college agra
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-[blue]">282001</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">₹ 2,000</td>
                <td className="px-6 py-4 whitespace-nowrap">Singsubham393@gmail.com</td>
                <td className="px-6 py-4 whitespace-nowrap">123456</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-[green]">
                    <Badge status="Delivered" />
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">2025-07-18</td>
              </tr>

              {isOpenedOrderdProduct === 0 && (
                <tr>
                  <td className="pl-20" colSpan="6">
                    <div className="relative overflow-x-auto">
                      <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                          <tr>
                            <th className="px-6 py-3 whitespace-nowrap">Product Id</th>
                            <th className="px-6 py-3 whitespace-nowrap">Product Title</th>
                            <th className="px-6 py-3 whitespace-nowrap">Product Image</th>
                            <th className="px-6 py-3 whitespace-nowrap">Quantity</th>
                            <th className="px-6 py-3 whitespace-nowrap">Price</th>
                            <th className="px-6 py-3 whitespace-nowrap">Sub Total</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className="text-[blue]">39219b769dh0234b281</span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              Chinkari Woman Kurta
                            </td>
                            <td className="px-6 py-4">
                              <img
                                src="https://api.spicezgold.com/download/file_1734529362999_gosriki-women-s-pink-ethnic-motifs-printed-kurta-with-trouser-dupatta-product-images-rvpkyh5qdr-0-202310141511.webp"
                                className="w-[40px] h-[40px] object-cover rounded-md"
                                alt="Product"
                              />
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">2</td>
                            <td className="px-6 py-4 whitespace-nowrap">999</td>
                            <td className="px-6 py-4 whitespace-nowrap">1998</td>
                          </tr>
                          <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className="text-[blue]">39219b769dh0234b281</span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              Chinkari Woman Kurta
                            </td>
                            <td className="px-6 py-4">
                              <img
                                src="https://api.spicezgold.com/download/file_1734529362999_gosriki-women-s-pink-ethnic-motifs-printed-kurta-with-trouser-dupatta-product-images-rvpkyh5qdr-0-202310141511.webp"
                                className="w-[40px] h-[40px] object-cover rounded-md"
                                alt="Product"
                              />
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">2</td>
                            <td className="px-6 py-4 whitespace-nowrap">999</td>
                            <td className="px-6 py-4 whitespace-nowrap">1998</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </td>
                </tr>
              )}


              <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                <th>
                  <Button
                    className="!w-[35px] !h-[35px] !min-w-[35px] !rounded-full !bg-[#f1f1f1]"
                    onClick={() => isShowOrderdProduct(1)}
                  >
                    {
                      isOpenedOrderdProduct === 1 ? <FaAngleDown className="text-[16px] text-[rgba(0,0,0,0.7)]" /> : <FaAngleUp className="text-[16px] text-[rgba(0,0,0,0.7)]" />
                    }

                  </Button>
                </th>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-[blue]">39219b769dh0234b281</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-[blue]">pay_FNF7rZB4bNWQdz</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">Click here to view</td>
                <td className="px-6 py-4 whitespace-nowrap">Shubham Singh</td>
                <td className="px-6 py-4 whitespace-nowrap">+91 8909679356</td>
                <td className="px-6 py-4">
                  <span className="block w-[400px]">
                    Laxmanpuri gali no.4 dhanoli jagner road agra UP
                    <br />
                    Smt. saroj devi inter college agra
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-[blue]">282001</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">₹ 2,000</td>
                <td className="px-6 py-4 whitespace-nowrap">Singsubham393@gmail.com</td>
                <td className="px-6 py-4 whitespace-nowrap">123456</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-[green]">
                    <Badge status="Confirm" />
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">2025-07-18</td>
              </tr>

              {isOpenedOrderdProduct === 1 && (
                <tr>
                  <td className="pl-20" colSpan="6">
                    <div className="relative overflow-x-auto">
                      <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                          <tr>
                            <th className="px-6 py-3 whitespace-nowrap">Product Id</th>
                            <th className="px-6 py-3 whitespace-nowrap">Product Title</th>
                            <th className="px-6 py-3 whitespace-nowrap">Product Image</th>
                            <th className="px-6 py-3 whitespace-nowrap">Quantity</th>
                            <th className="px-6 py-3 whitespace-nowrap">Price</th>
                            <th className="px-6 py-3 whitespace-nowrap">Sub Total</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className="text-[blue]">39219b769dh0234b281</span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              Chinkari Woman Kurta
                            </td>
                            <td className="px-6 py-4">
                              <img
                                src="https://api.spicezgold.com/download/file_1734529362999_gosriki-women-s-pink-ethnic-motifs-printed-kurta-with-trouser-dupatta-product-images-rvpkyh5qdr-0-202310141511.webp"
                                className="w-[40px] h-[40px] object-cover rounded-md"
                                alt="Product"
                              />
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">2</td>
                            <td className="px-6 py-4 whitespace-nowrap">999</td>
                            <td className="px-6 py-4 whitespace-nowrap">1998</td>
                          </tr>
                          <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className="text-[blue]">39219b769dh0234b281</span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              Chinkari Woman Kurta
                            </td>
                            <td className="px-6 py-4">
                              <img
                                src="https://api.spicezgold.com/download/file_1734529362999_gosriki-women-s-pink-ethnic-motifs-printed-kurta-with-trouser-dupatta-product-images-rvpkyh5qdr-0-202310141511.webp"
                                className="w-[40px] h-[40px] object-cover rounded-md"
                                alt="Product"
                              />
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">2</td>
                            <td className="px-6 py-4 whitespace-nowrap">999</td>
                            <td className="px-6 py-4 whitespace-nowrap">1998</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>


      </div>

      <div className="card !my-4 shadow-md sm:rounded-lg bg-[#fff]">
              <div className='flex items-center justify-between px-5 py-5 pb-0'>
                <h2 className='text-[18px] font-[600]'>Total Users & Total Sales</h2>
              </div>
                <div className='flex items-center justify-start px-5 py-5 gap-5 pt-0'>
                  <span className='flex items-center gap-1 text-[15px]'><span className='block w-[10px] h-[8px] bg-green-600 rounded-full '></span>Total Users</span>
                   <span className='flex items-center gap-1'><span className='block w-[10px] h-[8px] bg-red-600 rounded-full '></span>Total Sales</span>
                </div>
      
          <LineChart
          width={1000}
          height={500}
            data={chart1Data}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke='none' />
            <XAxis dataKey="name" tick={{fontSize: 12}} />
            <YAxis tick={{fontSize: 12}}/>
            <RechartTooltip />
            <Legend />
            <Line type="monotone" dataKey="sale" stroke="#f30101ff" strokeWidth={3} activeDot={{ r: 8 }} />
            <Line type="monotone" dataKey="user" stroke="#00ff37ff" strokeWidth={3} activeDot={{ r: 6 }}/>
          </LineChart>
      </div>
    </>
  );
};

export default Dashboard;
