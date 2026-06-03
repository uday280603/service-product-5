import { Injectable, OnDestroy } from '@angular/core';

import { Observable, of, Subject } from 'rxjs';
import { Iproduct, Ires } from '../model/Product';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  productArr : Iproduct[] = [
    {
      productId: 1,
      productName: 'Potato Chips',
      brand: "Lay's",
      category: 'Snacks',
      price: 20,
      quantity: 50,
    },
    {
      productId: 2,
      productName: 'Chocolate',
      brand: 'Cadbury',
      category: 'Sweet',
      price: 100,
      quantity: 30,
    },
    {
      productId: 3,
      productName: 'Instant Noodles',
      brand: 'Maggi',
      category: 'Food',
      price: 15,
      quantity: 100,
    },
  ];

  private emitEditObjSub$ : Subject<Iproduct> = new Subject<Iproduct>();
  editObjObs : Observable<Iproduct> = this.emitEditObjSub$.asObservable()

  constructor() {}


  fetchAll() : Observable<Iproduct[]>{
    return of(this.productArr)

  }

  createNewProduct(newProduct : Iproduct): Observable<Ires<Iproduct>>{
    this.productArr.unshift(newProduct);
    return of({
      msg : `New Product with id ${newProduct.productId} is  Added In Database..!`,
      data : newProduct
    })
  }

  onEdit(editObj : Iproduct){
    this.emitEditObjSub$.next(editObj);
  }

  onUpdated(updatedObj : Iproduct)  : Observable<Ires<Iproduct>>{
    let GETINDEX = this.productArr.findIndex(p => p.productId === updatedObj.productId);
    this.productArr[GETINDEX] = updatedObj;
    return of({
      msg : `The product with id ${updatedObj.productId} is Updated Successfully..!`,
      data : updatedObj
    })


  }

  onRemove(removeId : number) : Observable<Ires<Iproduct>>{
    let GETINDEX = this.productArr.findIndex(p => p.productId === removeId);
    let arr = this.productArr.splice(GETINDEX,1);
    return of({
      msg : `The product with id ${removeId} is Removed Successfully..!`,
      data : arr[0]
    })
  }
}
