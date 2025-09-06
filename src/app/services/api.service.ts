import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  constructor(private http:HttpClient) { }

  // api function for data fetching 

  getRandomUsers(){
   return this.http.get('https://randomuser.me/api/')
  }
}
