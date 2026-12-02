import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';

@Component({
  imports: [CommonModule, ReactiveFormsModule],
  selector: 'app-media-form',
  styleUrl: './media-form.scss',
  templateUrl: './media-form.html',
})
export class MediaForm {

  constructor(private formBuilder: FormBuilder,){

  }

  mediaForm: any;

  ngOnInit(){
    this.mediaForm=this.formBuilder.group({
    title: ['', Validators.required],
    year: ['', Validators.required],
    media_type: ['', Validators.required],
    });

    this.mediaForm.get('media_type')?.valueChanges.subscribe((type: string) => {
      this.trackMediaTypeForm(type);
    })
  }

  onSubmit(){
    console.log("Form Submission Received: ", this.mediaForm.value);
  }

  trackMediaTypeForm(type: any){
    ['author', 'director'].forEach(control => {
      if(this.mediaForm.contains(control)){
        this.mediaForm.removeControl(control);
      }
    });

    switch(type){
      case 'book':
        this.mediaForm.addControl(
          'author', this.formBuilder.control('', Validators.required));
        break;
      case 'movie':
        this.mediaForm.addControl(
          'director', this.formBuilder.control('', Validators.required));
        break;
    }
  }
}
