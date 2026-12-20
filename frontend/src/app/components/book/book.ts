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
      synopsis: this.placeholder,
      copies_sold: 500000,
      country: "Ireland",
      cover: "assets/img-placeholder.png"
    }))
  }

  placeholder = "Camus' masterpiece on the effects of isolation, claustrophobia and moral recklessness in an Algerian village ravaged by the plague weaves an extraordinary tapestry of life governed by fear. Humane, haunting and timeless, The Plague is a chilling, razor-sharp examination of freedom and responsibility."+
  "The Plague is Albert Camus's world-renowned fable of fear and courage"+
"The townspeople of Oran are in the grip of a deadly plague, which condemns its victims to a swift and horrifying death. Fear, isolation and claustrophobia follow as they are forced into quarantine. Each person responds in their own way to the lethal disease: some resign themselves to fate, some seek blame, and a few, like Dr Rieux, resist the terror."+
"An immediate triumph when it was published in 1947, The Plague is in part an allegory of France's suffering under the Nazi occupation, and a story of bravery and determination against the precariousness of human existence."+
"Albert Camus was born in Algeria in 1913. He studied philosophy in Algiers and then worked in Paris as a journalist. He was one of the intellectual leaders of the Resistance movement and, after the War, established his international reputation as a writer. His books include The Plague, The Just and The Fall, and he won the Nobel Prize for Literature in 1957. Camus was killed in a road accident in 1960."
}
