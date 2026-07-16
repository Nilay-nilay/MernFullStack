import KeyboardArrowUpOutlinedIcon from "@mui/icons-material/KeyboardArrowUpOutlined";
import CircleOutlinedIcon from "@mui/icons-material/CircleOutlined";
import Cards from "../components/Cards";
import { useState, useContext } from "react";
import DataContext from "../context/ProductContext/ProductContext";
import TuneOutlinedIcon from '@mui/icons-material/TuneOutlined';
import WidgetsOutlinedIcon from '@mui/icons-material/WidgetsOutlined';
import ArrowDropDownOutlinedIcon from '@mui/icons-material/ArrowDropDownOutlined';

const NewArrival = () => {
    

//   const { product, loading: isLoading, error } = useContext(DataContext);

// const [isOpen, setIsOpen] = useState(false);

// const [selectedCategories, setSelectedCategories] = useState([]);
// const [priceRange, setPriceRange] = useState({
//   min: 0,
//   max: 500,
// });
// const [sortBy, setSortBy] = useState("popular");
// const categories = [...new Set(product.map((item) => item.category))];

//     function handleClick(){
//       setIsOpen(!isOpen);

//       const handleCategoryChange = (category) => {
//   setSelectedCategories((prev) => {
//     if (prev.includes(category)) {
//       return prev.filter((item) => item !== category);
//     }
//     return [...prev, category];
//   });
// };

// const handleClearAll = () => {
//   setSelectedCategories([]);
//   setPriceRange({
//     min: 0,
//     max: 500,
//   });
//   setSortBy("popular");
// };
      
//     }
    
//   return (
//     <main className="max-w-10xl mx-auto p-4 lg:p-10 ">
//     <div className="pb-10  ">
//         <h1 className="text-2xl sm:text-3xl lg:text-4xl  font-bold "> TEST New Arrivals</h1>
//       <p className="captitalize opacity-70 text-xs sm:text-sm lg:text-base">Discover the latest in minimalist <span className="uppercase">luxury</span></p>
//     </div>

//       <section className="grid lg:grid-cols-[260px_1fr] gap-8">
//         <aside className="hidden md:flex flex-col gap-4">
//           <div className="flex items-center justify-between py-3 border-b border-black/30">
//             <h1 className="text-lg font-bold">Filters</h1>
//             <button className="underline">Clear All</button>
//           </div>
//           <div className="flex items-center justify-between border-b border-black/20 pb-4  p-4">
//             <ul>
//               <li className="font-bold">Categories</li>
//               <li className="">
//                 <label className="flex gap-2 items-center ">
//                   <input type="checkbox" />
//                   Outwears
//                 </label>
//               </li>

//               <li className="">
//                 <label className="flex gap-2 items-center ">
//                   <input type="checkbox" />
//                   Knitwears
//                 </label>
//               </li>

//               <li className="">
//                 <label className="flex gap-2 items-center ">
//                   <input type="checkbox" />
//                   Accessories
//                 </label>
//               </li>
//             </ul>
//             <ul>
//               <li className="font-bold">
//                 <KeyboardArrowUpOutlinedIcon />
//               </li>
//               <li className="opacity-60">(45)</li>
//               <li className="opacity-60">(32)</li>
//               <li className="opacity-60">(18)</li>
//             </ul>
//           </div>

//           <div className="flex flex-col gap-4 border-b border-black/20 pb-4  p-4">
//             <div className="flex items-center justify-between">
//               <h1>Price Range</h1>
//               <KeyboardArrowUpOutlinedIcon />
//             </div>
//             <div className="bg-gray-200 w-full h-1 relative">
//               <div className="bg-blue-600 w-1/2 h-1 absolute left-1/4 right-1/4">
//                 <CircleOutlinedIcon
//                 className=" absolute left-0 -top-2 "
//                 sx={{
//                   color: "blue",
//                   fontSize: 20,
//                   backgroundColor: "white",
                 
//                 }}
//               />
//               <CircleOutlinedIcon
//                 className="absolute right-0 -top-2 "
//                 sx={{
//                   color: "blue",
//                   fontSize: 20,
//                   backgroundColor: "white",
                 
//                 }}
//               />
//               </div>
            
//             </div>

//             <div className="flex gap-4 items-center justify-between">
//               <div className="border opacity-50 py-2 px-4 w-30">
//                 <h1> $50</h1>
//               </div>
//               <h1>-</h1>
//               <div className="border opacity-50 py-2 px-4 w-30">
//                 <h1> $500</h1>
//               </div>
//             </div>
//           </div>
//         </aside>

//         {/* {mobile} */}
//         <div className="md:hidden ">
//           <div className="flex gap-3 items-center">
//             <div onClick={handleClick} className="bg-gray-200 text-sm sm:text-base px-3 py-2 rounded-full flex gap-2 items-center justify-center border border-black/25">
//             <TuneOutlinedIcon sx={{fontSize:{xs:18}}}/>
//             <p>Filter & Sort</p>
//           </div>
//           <div className="bg-gray-200 px-3 py-2 rounded-full border border-black/25">
//             <WidgetsOutlinedIcon sx={{fontSize:{xs:18}}}/>
//           </div>
//           </div>
//            {isOpen &&(
//         <div className="mt-5 flex flex-col w-70">
//           <div className=" flex flex-col gap-4">
//           <div className="flex items-center justify-between py-3 border-b border-black/30">
//             <h1 className="text-lg font-bold">Filters</h1>
//             <button className="underline">Clear All</button>
//           </div>
//           <div className="flex items-center justify-between border-b border-black/20 pb-4  p-4">
//             <ul>
//               <li className="font-bold">Categories</li>
//               <li className="">
//                 <label className="flex gap-2 items-center ">
//                   <input type="checkbox" />
//                   Outwears
//                 </label>
//               </li>

//               <li className="">
//                 <label className="flex gap-2 items-center ">
//                   <input type="checkbox" />
//                   Knitwears
//                 </label>
//               </li>

//               <li className="">
//                 <label className="flex gap-2 items-center ">
//                   <input type="checkbox" />
//                   Accessories
//                 </label>
//               </li>
//             </ul>
//             <ul>
//               <li className="font-bold">
//                 <KeyboardArrowUpOutlinedIcon />
//               </li>
//               <li className="opacity-60">(45)</li>
//               <li className="opacity-60">(32)</li>
//               <li className="opacity-60">(18)</li>
//             </ul>
//           </div>

//           <div className="flex flex-col gap-4 border-b border-black/20 pb-4  p-4">
//             <div className="flex items-center justify-between">
//               <h1>Price Range</h1>
//               <KeyboardArrowUpOutlinedIcon />
//             </div>
//             <div className="bg-gray-200 w-full h-1 relative">
//               <div className="bg-blue-600 w-1/2 h-1 absolute left-1/4 right-1/4">
//                 <CircleOutlinedIcon
//                 className=" absolute left-0 -top-2 "
//                 sx={{
//                   color: "blue",
//                   fontSize: 20,
//                   backgroundColor: "white",
                 
//                 }}
//               />
//               <CircleOutlinedIcon
//                 className="absolute right-0 -top-2 "
//                 sx={{
//                   color: "blue",
//                   fontSize: 20,
//                   backgroundColor: "white",
                 
//                 }}
//               />
//               </div>
            
//             </div>

//             <div className="flex gap-4 items-center justify-between">
//               <div className="border opacity-50 py-2 px-4 w-30">
//                 <h1> $50</h1>
//               </div>
//               <h1>-</h1>
//               <div className="border opacity-50 py-2 px-4 w-30">
//                 <h1> $500</h1>
//               </div>
//             </div>
//           </div>
//         </div>

//         </div>
//       )}

//         </div>
  
  

//         <div className="grid gap-2">
//           <div className="lg:grid grid-cols-2 items-center hidden ">
           
//             <p>Showing 1-12 of 120 results</p>
//             <div className="text-end"><h3> Sort By:<span className="border px-4 py-1  ">Popular{" "}{' '}<ArrowDropDownOutlinedIcon/></span></h3> </div>
//           </div>
//           <div className="srink-0 grid grid-cols-1 sm:grid-cols-2  lg:grid-cols-3 ">

//         {
//           product.map((product, index) => (
//             <Cards key={index} product={product}/>
//           ))
//         }

//       </div>
//         </div>
//       </section>



     
//     </main>
//   );
// };

// export default NewArrival;
const { product, loading: isLoading, error } = useContext(DataContext);

const [isOpen, setIsOpen] = useState(false);
const [selectedCategories, setSelectedCategories] = useState([]);
const [priceRange, setPriceRange] = useState({
  min: 0,
  max: 500,
});
const [sortBy, setSortBy] = useState("popular");
const [searchTerm, setSearchTerm] = useState("");


// Dynamic Categories
const categories = [...new Set(product.map((item) => item.category))];

// Mobile Filter
function handleClick() {
  setIsOpen(!isOpen);
}

// Category Filter
const handleCategoryChange = (category) => {
  setSelectedCategories((prev) => {
    if (prev.includes(category)) {
      return prev.filter((item) => item !== category);
    }
    return [...prev, category];
  });
};

// Clear All
const handleClearAll = () => {
  setSelectedCategories([]);
  setPriceRange({
    min: 0,
    max: 500,
  });
  setSortBy("popular");
  setSearchTerm("");
};

// Filter Products
let filteredProducts = [...product];

// Category
if (selectedCategories.length > 0) {
  filteredProducts = filteredProducts.filter((item) =>
    selectedCategories.includes(item.category)
  );
}
//PRICE
if (searchTerm.trim() !== "") {
  filteredProducts = filteredProducts.filter((item) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );
}

// Price
filteredProducts = filteredProducts.filter(
  (item) =>
    item.price >= priceRange.min &&
    item.price <= priceRange.max
);

// Sort
switch (sortBy) {
  case "lowToHigh":
    filteredProducts.sort((a, b) => a.price - b.price);
    break;

  case "highToLow":
    filteredProducts.sort((a, b) => b.price - a.price);
    break;

  case "popular":
    filteredProducts.sort((a, b) => b.rating - a.rating);
    break;

  default:
    break;
}
 return (
  <main className="max-w-10xl mx-auto p-4 lg:p-10">
  <div className="pb-10">
    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold">
      New Arrivals
    </h1>

    <p className="opacity-70 text-sm">
      Discover the latest in minimalist
      <span className="uppercase"> luxury</span>
    </p>
  </div>

  <section className="grid lg:grid-cols-[260px_1fr] gap-8">

    {/* Desktop Filter */}

    <aside className="hidden md:flex flex-col gap-5">

      <div className="flex justify-between items-center border-b pb-3">

        <h2 className="text-xl font-bold">
          Filters
        </h2>

        <button
          onClick={handleClearAll}
          className="underline text-sm"
        >
          Clear All
        </button>

      </div>

      {/* Categories */}

      <div className="border-b pb-5">

        <div className="flex justify-between items-center mb-4">

          <h3 className="font-semibold">
            Categories
          </h3>

          <KeyboardArrowUpOutlinedIcon />

        </div>

        <div className="flex flex-col gap-3">

          {categories.map((category) => (

            <label
              key={category}
              className="flex gap-2 items-center cursor-pointer"
            >

              <input
                type="checkbox"
                checked={selectedCategories.includes(category)}
                onChange={() =>
                  handleCategoryChange(category)
                }
              />

              <span className="capitalize">
                {category.replaceAll("-", " ")}
              </span>

            </label>

          ))}

        </div>

      </div>

      {/* Price */}

      <div className="border-b pb-5">

        <div className="flex justify-between items-center mb-5">

          <h3 className="font-semibold">
            Price Range
          </h3>

          <KeyboardArrowUpOutlinedIcon />

        </div>

        <div className="flex flex-col gap-4">

          <div>

            <label className="text-sm">
              Minimum Price
            </label>

            <input
              type="number"
              value={priceRange.min}
              onChange={(e) =>
                setPriceRange({
                  ...priceRange,
                  min: Number(e.target.value),
                })
              }
              className="border w-full p-2 rounded"
            />

          </div>

          <div>

            <label className="text-sm">
              Maximum Price
            </label>

            <input
              type="number"
              value={priceRange.max}
              onChange={(e) =>
                setPriceRange({
                  ...priceRange,
                  max: Number(e.target.value),
                })
              }
              className="border w-full p-2 rounded"
            />

          </div>

        </div>

      </div>

    </aside>
    {/* Mobile Filter */}

<div className="md:hidden">

  <div className="flex gap-3 items-center">

    <button
      onClick={handleClick}
      className="bg-gray-200 text-sm px-4 py-2 rounded-full flex items-center gap-2 border border-black/20"
    >
      <TuneOutlinedIcon sx={{ fontSize: 18 }} />
      Filter & Sort
    </button>

    <button className="bg-gray-200 rounded-full border border-black/20 p-2">
      <WidgetsOutlinedIcon sx={{ fontSize: 20 }} />
    </button>

  </div>

  {isOpen && (

    <div className="mt-6 border rounded-lg p-5 bg-white shadow">

      <div className="flex justify-between items-center border-b pb-3">

        <h2 className="font-bold text-lg">
          Filters
        </h2>

        <button
          onClick={handleClearAll}
          className="underline"
        >
          Clear All
        </button>

      </div>

      {/* Categories */}

      <div className="mt-5">

        <div className="flex justify-between items-center mb-4">

          <h3 className="font-semibold">
            Categories
          </h3>

          <KeyboardArrowUpOutlinedIcon />

        </div>

        <div className="flex flex-col gap-3">

          {categories.map((category) => (

            <label
              key={category}
              className="flex gap-2 items-center cursor-pointer"
            >

              <input
                type="checkbox"
                checked={selectedCategories.includes(category)}
                onChange={() =>
                  handleCategoryChange(category)
                }
              />

              <span className="capitalize">
                {category.replaceAll("-", " ")}
              </span>

            </label>

          ))}

        </div>

      </div>

      {/* Price */}

      <div className="mt-6 border-t pt-5">

        <div className="flex justify-between items-center mb-4">

          <h3 className="font-semibold">
            Price Range
          </h3>

          <KeyboardArrowUpOutlinedIcon />

        </div>

        <div className="flex flex-col gap-4">

          <input
            type="number"
            placeholder="Minimum Price"
            value={priceRange.min}
            onChange={(e) =>
              setPriceRange({
                ...priceRange,
                min: Number(e.target.value),
              })
            }
            className="border p-2 rounded"
          />

          <input
            type="number"
            placeholder="Maximum Price"
            value={priceRange.max}
            onChange={(e) =>
              setPriceRange({
                ...priceRange,
                max: Number(e.target.value),
              })
            }
            className="border p-2 rounded"
          />

        </div>

      </div>

    </div>

  )}

</div>
<div className="grid gap-5">
       {/* Search Bar */}
  <div className="mb-5">
  <input
    type="text"
    placeholder="Search products..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    className="border rounded-lg px-4 py-2 w-full lg:w-80 outline-none"
  />
</div>

  {/* Top Bar */}

  <div className="hidden lg:grid grid-cols-2 items-center">

    <p className="text-gray-600">
      Showing {filteredProducts.length} of {product.length} results
    </p>

    <div className="flex justify-end">

      <label className="flex items-center gap-3">

        <span className="font-medium">
          Sort By:
        </span>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border rounded px-3 py-2 outline-none"
        >
          <option value="popular">
            Popular
          </option>

          <option value="lowToHigh">
            Price : Low to High
          </option>

          <option value="highToLow">
            Price : High to Low
          </option>
        </select>

      </label>

    </div>

  </div>

  {/* Products */}

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

    {filteredProducts.length > 0 ? (

      filteredProducts.map((product) => (

        <Cards
          key={product.id}
          product={product}
        />

      ))

    ) : (

      <div className="col-span-full flex justify-center items-center py-20">

        <h2 className="text-xl font-semibold text-gray-500">

          No Products Found

        </h2>

      </div>

    )}

  </div>

</div>

</section>

</main>
 );
}
export default NewArrival;