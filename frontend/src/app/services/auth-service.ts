import { Injectable, signal} from '@angular/core';

import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

    constructor(private http: HttpClient) {}

    private accessToken: string | null = null;
    authenticated = signal(false);

    login(username: string, password:string){
        return this.http.post(
            'http://localhost:5000/api/v1.0/login',
            { username, password }, { observe: 'response', withCredentials: true }
        )
    }

    logout(){

        const headers = new HttpHeaders({
            'x-access-token': this.accessToken || ''
        })

        this.accessToken = null;
        this.authenticated.set(false);
        return this.http.post(
            'http://localhost:5000/api/v1.0/logout', { headers, observe: 'response'}
        )
    }

    setAccessToken(token: string){
        this.accessToken = "";
        this.accessToken = token;
        this.authenticated.set(true);
    }

    getAccessToken(){
        return this.accessToken;
    }

    refreshToken() {
        return this.http.post(
            'http://localhost:5000/api/v1.0/auth/refresh',
            {},
            { withCredentials: true, observe: 'response' }
        )
    }

    initialiseAuthentication(){
        this.refreshToken().subscribe({
            next: (response: any) => {
                this.setAccessToken(response.body.access_token);
            },
            error: () => {
                this.logout();
            }
        })
    }
}
