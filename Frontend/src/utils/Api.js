// import axios from "axios";

// const api = axios.create({
//     baseURL: "https://dummyjson.com",
//     timeout: 3000
// });

// export async function fetchApiData(){
//     try {
//         const response = await api.get("/products", {
//             params: {
//                 limit,
//                 skip,
//             }
//         });
//         return response.data.products;
//     } catch (error) {
//         console.log(`Error while fetching the data: ${error}`);
//         throw error;
//     }
// }
// import axios from "axios";

// const api = axios.create({
//   baseURL: "https://dummyjson.com",
//   timeout: 3000,
// });

// export async function fetchApiData(limit = 194, skip = 0) {
//   try {
//     const response = await api.get("/products", {
//       params: {
//         limit,
//         skip,
//       },
//     });

//     return response.data;
//   } catch (error) {
//     console.log(`Error while fetching the data: ${error}`);
//     throw error;
//   }
// }
import axios from "axios";

const api = axios.create({
  baseURL: "https://dummyjson.com",
  timeout: 3000,
});

export async function fetchApiData(limit = 194, skip = 0) {
  try {
    const response = await api.get("/products", {
      params: {
        limit,
        skip,
      },
    });

    return response.data;
  } catch (error) {
    console.log(`Error while fetching the data: ${error}`);
    throw error;
  }
}