// export interface Menu {
//   id: string; // Unique identifier
//   name: string;
//   description: string;
//   image: string;
//   price: number;
//   discount: number; // Percentage discount
//   type:MenuType
// }

export enum MenuType{
  SCHOOL="school",
  WEDDINGS="weddings",
  PARTIES="parties"
}

export interface Menu{
  id?: string; // Unique identifier
  name: string;
  description: string;
  category: string
}