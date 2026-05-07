import { Menu } from "./menu";

// export interface Payment {
//     orderId:string
// fname: string;       // First Name
//   lname: string;       // Last Name
//   company: string;     // Company Name
//   country: string;     // Country
//   street: string;      // Street Address
//   town: string;        // Town or City
//   province: string;    // Province or State
//   zip: string;         // ZIP or Postal Code
//   phone: string;       // Phone Number
//   email: string;       // Email Address
//   info: string;        // Additional Information
//   price: number;       // Total price
//   discount: number;    // Discount applied
//   netAmount: number;   // Net amount after discount
//   menu: Menu[];        // Array of menu items
// }


export interface Payment{
  price:number,
  discount:number,
  netAmount:number
  menu:Menu[],
  order:any
}