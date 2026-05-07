// export interface Pay {
//     price:number,
//     description:string,
//     order:any
//     createdAt:string
// }

export interface Pay {
    price:number,
    description:string,
    organization: string; // School or organization the person belongs to
    personName: string; // Full name of the person
    schoolYear?: string; // Optional field for the school year if applicable
    order:any
    createdAt:string
}
