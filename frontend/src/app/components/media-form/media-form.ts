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
    this.mediaForm=this.formBuilder.group({});
  }

  onSubmit(){
    console.log("Form Submission Received");
  }
}
