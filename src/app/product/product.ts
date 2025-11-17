import { Component } from '@angular/core';
import { Productservice } from '../services/productservice';

@Component({
  selector: 'app-product',
  imports: [],
  templateUrl: './product.html',
  styleUrl: './product.css'
})
export class Product {
  lsProduct:any;
    constructor(private product: Productservice){
       this.product.GetApiProduct().subscribe(data=>{
        this.lsProduct = data;
      
    });
  }

  // lsCategory = [
  //   { id: 1, Model: 'APACS ASSAILANT PRO (4U) WHITE', Size: 'Entry (16)', Category: 'Rackets', Image: '/assets/assets/img/APACS ASSAILANT PRO (4U) WHITE.jpg' },
  //   { id: 1, Model: 'APACS FANTALA PRO 101 BLACK (GLOSSY)', Size: 'Entry + (139)', Category: 'Rackets', Image: '/assets/assets/img/APACS FANTALA PRO 101 BLACK (GLOSSY).jpg' },
  //   { id: 1, Model: 'APACS FANTALA PRO 101 WHITE (GLOSSY)', Size: 'Intermediate (75)', Category: 'Rackets', Image: '/assets/assets/img/APACS FANTALA PRO 101 WHITE (GLOSSY).jpg' },
  //   { id: 1, Model: 'APACS PRO COMMANDER', Size: 'Intermediate (84)', Category: 'Rackets', Image: '/assets/assets/img/APACS PRO COMMANDER.jpg' },
  //   { id: 1, Model: 'APACS VERSUS PRO WHITE MATTE', Size: 'Advance (40)', Category: 'Rackets', Image: '/assets/assets/img/APACS VERSUS PRO WHITE MATTE.jpg' },
  // ]
}
