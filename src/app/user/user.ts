import { Component } from '@angular/core';
import { Userservice } from '../services/userservice';

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css'
})
export class User {
   lsUser:any;
  
  constructor(private user: Userservice){
    this.user.GetApiUser().subscribe(data=>{
        this.lsUser = data;
      
    });
  }

  //lsUser = [
  //{ id: 1, title: 'admin', pass: '12345', email: 'info@gmail.com', type: 'Manager' },
  //{ id: 2, title: 'roth', pass: '55555', email: 'roth@gmail.com', type: 'Staff' },
  //{ id: 3, title: 'nra', pass: '44444', email: 'nara@gmail.com', type: 'Staff' },
  //]

}
