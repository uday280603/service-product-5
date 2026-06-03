import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../service/product.service';
import { Iproduct } from '../../model/Product';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { SnackbarService } from '../../service/snackbar.service';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-product-table',
  templateUrl: './product-table.component.html',
  styleUrls: ['./product-table.component.scss']
})
export class ProductTableComponent implements OnInit {

  getAllProduct !: Iproduct[]

  constructor(private _productService : ProductService , private _matDialog : MatDialog ,  private _snackbar : SnackbarService) { }

  ngOnInit(): void {

    this.getAll()
  }

  getAll(){
    this._productService.fetchAll()
    .subscribe({
      next : data =>{
        this.getAllProduct = data;

      }
    })
  }

  onEdit(editObj : Iproduct){
    this._productService.onEdit(editObj)

  }

  onRemove(removeId: number){

    let config = new MatDialogConfig();
    config.disableClose = true;
    config.width = '400px';
    config.data = `Are you sure to remove this ${removeId}..?`;
    let matRef  = this._matDialog.open(GetConfirmComponent,config);
    matRef.afterClosed().subscribe(getConfirm =>{
      if(getConfirm === true){
        this._productService.onRemove(removeId)
        .subscribe({
          next : data =>{
            this._snackbar.openSnackBar(data.msg)
          },
          error : err =>{
            this._snackbar.openSnackBar(err)
          }
        })
      }
    })

  }

  trackByFun(index : number , item : Iproduct){
    return item.productId;
  }

}
