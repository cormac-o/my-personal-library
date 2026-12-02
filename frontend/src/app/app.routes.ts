import { Routes } from '@angular/router';

import { Books } from './components/books/books';
import { Landing } from './components/landing/landing';
import { Book } from './components/book/book';
import { MediaForm } from './components/media-form/media-form';

export const routes: Routes = [
    { path: '', redirectTo: 'landing', pathMatch: 'full' },
    { path: 'landing', component: Landing },
    { path: 'books', component: Books },
    { path: 'books/:id', component: Book },
    { path: 'media-form', component: MediaForm}
];
