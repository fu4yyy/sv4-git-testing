import { Component } from '@angular/core';
import { Categoryservice } from '../services/categoryservice';
@Component({
  selector: 'app-category',
  imports: [],
  templateUrl: './category.html',
  styleUrl: './category.css'
})
export class Category {
  lsCategory:any;
   constructor(private category: Categoryservice){
      this.category.GetApiCategory().subscribe(data=>{
        this.lsCategory = data;
      });
    }


  // lsCategory = [
  //   { id: 1, title: 'APACS', Remark: 'Made in Vietnam' },
  //   { id: 2, title: 'YONEX', Remark: 'Made in China' }
  // ]

}
