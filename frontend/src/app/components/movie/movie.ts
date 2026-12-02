import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { WebService } from '../../services/web-service';

@Component({
  imports: [CommonModule, RouterModule],
  selector: 'app-movie',
  styleUrl: './movie.scss',
  templateUrl: './movie.html',
})
export class Movie {

  movie_info = signal<any>([]);

  constructor(
    private route: ActivatedRoute,
    private webService: WebService,
  ) {}

  ngOnInit() {
    const movieId = this.route.snapshot.paramMap.get('id');
    console.log('movie ID: ', movieId);

    this.loadMovieInfo(movieId!);
  }

  loadMovieInfo(movieId: string) {
    // Implementation for loading movie information
    this.webService.getOneMovie(movieId).subscribe((response: any) => {
      this.movie_info.set(response);
      console.log('movie Info: ', this.movie_info());
    });
  }
}
