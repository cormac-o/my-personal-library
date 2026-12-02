import { Component, signal } from '@angular/core';
import { WebService } from '../../services/web-service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  imports: [CommonModule, RouterModule],
  selector: 'app-movies',
  styleUrl: './movies.scss',
  templateUrl: './movies.html',
})
export class Movies {

  movies_list = signal<any>([]);

  page: number = 1;

  constructor(private webService: WebService) {}

  ngOnInit(){
    this.loadMovies();
  }

  loadMovies(){
    this.webService.getMovies(this.page).subscribe((response: any) => {
      this.movies_list.set(response);
      console.log('Movie Info: ', this.movies_list());
    })
  }

  goToMovie(mediaId: string){
    console.log('GOING TO MOVIE: ', mediaId);
  }
}
