export interface Iproduct {
  productId: number;
  productName: string;
  brand: string;
  category: string;
  price: number;
  quantity: number;
}

export interface Ires<T>{
  msg  : string,
  data : Iproduct
}
