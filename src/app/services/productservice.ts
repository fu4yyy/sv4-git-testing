import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Productservice {
  constructor(private http: HttpClient){}
    url = "https://autocoolkh.com/api/setecproduct";
    GetApiProduct(){
      return this.http.get(this.url);
    }

  // GetProductlist() {
  //   return [
  //     {
  //       id: 1,
  //       model: ' APACS ASSAILANT PRO (4U) WHITE ',
  //       size: ' Entry (16) ',
  //       product: 'Badminton',
  //       image: '/assets/assets/img/APACS ASSAILANT PRO (4U) WHITE.jpg',
  //     },

  //     {
  //       id: 2,
  //       model: 'APACS FANTALA PRO 101 BLACK (GLOSSY)',
  //       size: 'Entry + (139)',
  //       product: 'Badminton',
  //       image: '/assets/assets/img/APACS FANTALA PRO 101 BLACK (GLOSSY).jpg',
  //     },

  //     {
  //       id: 3,
  //       model: 'APACS FANTALA PRO 101 WHITE (GLOSSY)',
  //       size: 'Intermediate (75)',
  //       product: 'Badminton',
  //       image: '/assets/assets/img/APACS FANTALA PRO 101 WHITE (GLOSSY).jpg',
  //     },

  //     {
  //       id: 4,
  //       model: 'APACS PRO COMMANDER',
  //       size: 'Intermediate (84)',
  //       product: 'Badminton',
  //       image: '/assets/assets/img/APACS PRO COMMANDER.jpg',
  //     },

  //     {
  //       id: 5,
  //       model: 'APACS VERSUS PRO WHITE MATTE',
  //       size: 'Advance (40)',
  //       product: 'Badminton',
  //       image: '/assets/assets/img/APACS VERSUS PRO WHITE MATTE.jpg',
  //     },

  //   ];
  // }

}
