import heroImg from "../assets/heroImg.webp"
const HeroImg = () => {
  return (
    <>
        <section className="w-full h-[calc(100%-100px)] px-10 py-6 rounded-2xl ">
            <img src={heroImg} alt="Hero section img where discount are shown" className="w-full h-full object-cover overflow-hidden rounded-2xl" />
        </section>
    </>
  )
}

export default HeroImg

// import { Link } from "react-router-dom";
// import heroImg from "../assets/heroImg.webp";

// const HeroImg = () => {
//   return (
//     <section className="relative w-full h-[85vh] overflow-hidden rounded-2xl">

//       {/* Background Image */}
//       <img
//         src={heroImg}
//         alt="Luxury Hotel"
//         className="absolute inset-0 w-full h-full object-cover"
//       />

//       {/* Dark Overlay */}
//       <div className="absolute inset-0 bg-black/55"></div>

//       {/* Content */}
//       <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">

//         <span className="uppercase tracking-[6px] text-blue-300 font-semibold">
//           Welcome to StayEase
//         </span>

//         <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white mt-4">
//           Luxury Hotels
//           <br />
//           <span className="text-blue-400">& Comfortable Stays</span>
//         </h1>

//         <p className="mt-6 max-w-2xl text-gray-200 text-lg">
//           Find your perfect hotel with secure booking, premium amenities,
//           exclusive deals, and unforgettable hospitality.
//         </p>

//         <div className="flex flex-wrap justify-center gap-5 mt-10">

//           <Link
//             to="/collections"
//             className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg text-white font-semibold transition"
//           >
//             Explore Hotels
//           </Link>

//           <Link
//             to="/about"
//             className="border border-white text-white hover:bg-white hover:text-black px-8 py-3 rounded-lg font-semibold transition"
//           >
//             Learn More
//           </Link>

//         </div>

//       </div>

//     </section>
//   );
// };

// export default HeroImg;