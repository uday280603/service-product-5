import { Component, OnInit, ViewChild } from '@angular/core';

import { NgForm } from '@angular/forms';
import { Iproduct } from '../../model/Product';
import { ProductService } from '../../service/product.service';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss'],
})
export class ProductFormComponent implements OnInit {
  isInEditMode: boolean = false;
  editObjToPatch!: Iproduct;

  @ViewChild('productForm') productForm!: NgForm;

  constructor(
    private _productService: ProductService,
    private _snackbar: SnackbarService,
  ) {}

  ngOnInit(): void {
    this.getEditObj();
  }

  onAdd() {
    if (this.productForm.valid) {
      let NEW_OBJ = {
        ...this.productForm.value,
        productId: Date.now(),
      };

      this._productService.createNewProduct(NEW_OBJ).subscribe({
        next: (data) => {
          this._snackbar.openSnackBar(data.msg);
          this.productForm.reset();
        },
        error: (err) => {
          this._snackbar.openSnackBar(err);
        },
      });
    }
  }
  getEditObj() {
    this._productService.editObjObs.subscribe({
      next: (data) => {
        this.productForm.form.patchValue(data);
        this.isInEditMode = true;
        this.editObjToPatch = data;
      },
    });
  }

  onUpdate() {
    if (this.productForm.valid) {
      let UPADETD_OBJ = {
        ...this.productForm.value,
        productId: this.editObjToPatch.productId,
      };
      // console.log(NEW_OBJ);
      this._productService.onUpdated(UPADETD_OBJ).subscribe({
        next: (data) => {
          this._snackbar.openSnackBar(data.msg);
          this.productForm.reset();
          this.isInEditMode = false;
        },
        error: (err) => {
          this._snackbar.openSnackBar(err);
        },
      });
    }
  }
}
