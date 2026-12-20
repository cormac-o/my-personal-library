import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { WebService } from '../../services/web-service';

@Component({
  imports: [CommonModule, RouterModule],
  selector: 'app-book',
  styleUrl: './book.scss',
  templateUrl: './book.html',
})
export class Book {

  book_info = signal<any>([]);

  constructor(
    private route: ActivatedRoute,
    private webService: WebService,
    private router: Router
  ) {}

  ngOnInit() {
    const bookId = this.route.snapshot.paramMap.get('id');
    console.log('Book ID: ', bookId);

    this.loadBookInfo(bookId!);
  }

  loadBookInfo(bookId: string) {
    // Implementation for loading book information
    this.webService.getOneBook(bookId).subscribe((response: any) => {
      this.book_info.set(response);
      console.log('Book Info: ', this.book_info());
      this.placeholderCreation();
    });
  }

  deleteBook(){
    console.log('Deleting Book: ', this.book_info().media_id);

    this.webService.deleteMedia(this.book_info().media_id).subscribe((response: any) => {
      console.log('Delete Status: ', response.message);
      if(response.status === 200){
        alert('Book Deleted Successfully');
        this.router.navigate(['/books']);
      }
    })
  }

  placeholderCreation(){
    this.book_info.update(book => ({
      ...book,
      synopsis: "Skibidi bibidi boo",
      copies_sold: 500000,
      country: "Ireland",
      cover: "assets/img-placeholder.png"
    }))
  }
}
