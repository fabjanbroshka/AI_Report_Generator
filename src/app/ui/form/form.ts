import {Component, output} from '@angular/core';
import {FormBuilder, ReactiveFormsModule, } from '@angular/forms';
import {inject} from '@angular/core';

@Component({
  imports: [
    ReactiveFormsModule
  ],
  selector: 'app-form',
  styles: ``,
  template: `
    <header>
      <h1>Please add the report sections and fill</h1>
    </header>
    <form [formGroup]="reportForm" (ngSubmit)="previewData.emit(reportForm.getRawValue())">
      <div formArrayName="formArray">
        @for (section of reportForm.controls.formArray.controls; track section) {
          <div [formGroupName]="$index">
            <label>Title
              <input formControlName="title">
            </label>

            <label>Description
              <textarea formControlName="description"></textarea>
            </label>
            <button type="button" (click)="deleteSection($index)">X</button>
          </div>
        }
      </div>
      <button type="button" (click)="addSection()">Add</button>
      <button type="submit">Preview</button>
    </form>
  `,
})
export class Form {
  fb = inject(FormBuilder)
  reportForm = this.fb.nonNullable.group({
    formArray : this.fb.array([
      this.fb.nonNullable.group({ title: [''], description: ['']}),
    ])
  })

  addSection(){
    this.reportForm.controls.formArray.push(
      this.fb.nonNullable.group({ title: [''], description: [''] })
    )
  }
  deleteSection(index: number ) {
    this.reportForm.controls.formArray.removeAt(index)
  }
  previewData = output<any>()
}







