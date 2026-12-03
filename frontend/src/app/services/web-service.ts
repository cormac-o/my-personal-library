import { Injectable} from '@angular/core';

import { HttpClient } from '@angular/common/http';

@Injectable({
    providedIn: 'root'
})
export class WebService {

    constructor(private http: HttpClient) {}

    pageSize = 20;

    //Books Endpoints
    getBooks(page: number) {
        return this.http.get(
            `http://localhost:5000/api/v1.0/media/books`, {
            params: { page, limit:this.pageSize }
        });
    }

    getOneBook(id: any) {
        return this.http.get<any>(
            'http://localhost:5000/api/v1.0/media/books/' + id
        );
    }

    createMedia(media: any){
        return this.http.post(
            'http://localhost:5000/api/v1.0/media', media, { observe: 'response' });
    }

    getMovies(page: number) {
        return this.http.get(
            `http://localhost:5000/api/v1.0/media/movies`, {
            params: { page, limit:this.pageSize }
        });
    }
    
    getOneMovie(id: any) {
        return this.http.get<any>(
            'http://localhost:5000/api/v1.0/media/movies/' + id
        );
    }

    deleteMedia(mediaId: any) {
        return this.http.delete<any>(
            'http://localhost:5000/api/v1.0/media/' + mediaId, { observe: 'response' }
        );
    }
}
