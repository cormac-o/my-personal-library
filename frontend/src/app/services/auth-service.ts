import { Injectable} from '@angular/core';

import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

    constructor(private http: HttpClient) {}

    //Login
    login(username: string, password:string){
        return this.http.post(
            'http://localhost:5000/api/v1.0/login',
            { username, password }, { observe: 'response' }
        )
    }
}
