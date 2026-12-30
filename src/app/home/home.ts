import {Component, signal} from '@angular/core';
import {Form} from '../ui/form/form';
import {ReactiveFormsModule} from '@angular/forms';
import {Modal} from '../modal/modal';

@Component({
  imports: [
    Form,
    ReactiveFormsModule,
  ],
  selector: 'app-home',
  styles: ``,
  template: ` <app-form (previewData)="previewData($event)"/>

  `,
})
export class Home {

  formData = signal<any>(null)
  previewData(data:any) {
    this.formData.set(data)
  }
}
