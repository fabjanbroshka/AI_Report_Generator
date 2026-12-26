import {Component, input, output} from '@angular/core';
import {FormArray, FormGroup, FormsModule, ReactiveFormsModule} from '@angular/forms';

@Component({
  imports: [
    ReactiveFormsModule,
    FormsModule
  ],
  selector: 'app-form',
  styleUrl: './form.css',
  templateUrl: './form.html',
})
export default class Form {
  formGroup = input.required<FormGroup>()
  handleClick = output()
  removeSection = output<number>()
  get sections() {
    return this.formGroup().get(`sections`) as FormArray
  }
}

