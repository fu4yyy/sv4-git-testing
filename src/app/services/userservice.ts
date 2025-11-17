import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';


@Injectable({
  providedIn: 'root'
})
export class Userservice {
    constructor(private http: HttpClient){}
    url = "https://autocoolkh.com/api/setecusers";
    GetApiUser(){
      return this.http.get(this.url);
    }

  // GetUsers() {
  //   return {
  //     id: 1,
  //     username: 'admin',
  //     password: '12345',
  //     usertype: 'staff',
  //     email: 'info@setecu.com'
  //   };
  // }
  // GetUserList() {
  //   return [
  //     { id: 101, username: 'admin', password: '12345', usertype: 'admin', email: 'info@gmail.com' },
  //     { id: 102, username: 'dane', password: '123456', usertype: 'student', email: 'dane@gmail.com' },
  //     { id: 103, username: 'khey', password: '123457', usertype: 'student', email: 'khey@gmail.com' },
  //     { id: 104, username: 'piseth', password: '123458', usertype: 'student', email: 'piseth@gmail.com' }
  //   ]
  // }
  
}
