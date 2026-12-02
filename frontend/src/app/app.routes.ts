import { Routes } from '@angular/router';

import { Landing } from './components/landing/landing';
import { Books } from './components/books/books';
import { Book } from './components/book/book';
import { Movies } from './components/movies/movies';
import { MediaForm } from './components/media-form/media-form';

export const routes: Routes = [
    { path: '', redirectTo: 'landing', pathMatch: 'full' },
    { path: 'landing', component: Landing },
    { path: 'books', component: Books },
    { path: 'books/:id', component: Book },
    { path: 'movies', component: Movies},
    { path: 'media-form', component: MediaForm}
];
