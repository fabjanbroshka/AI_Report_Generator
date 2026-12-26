import {Component, inject} from '@angular/core';
import Form from '../../../ui/form/form';
import {FormBuilder, FormGroup} from '@angular/forms';
import {ReportFormService} from '../../shared/data-access/report-form';



@Component({
  imports: [Form],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  // helps create forms in a shorter way
 fb = inject(FormBuilder);
 reportFormService = inject(ReportFormService);
  // Holds the report's fields, values and validation state; created by the parent and passed to the child form, also create formArray
 reportForm = this.fb.nonNullable.group({
   // stores FormArray
   sections: this.fb.array<FormGroup>([])
 })

  addSection() {
    this.reportForm.controls.sections.push(
      this.fb.nonNullable.group({
        title: [''],
        description: [''],
      }),
    );
  }

  removeSection(i: number) {
    this.reportForm.controls.sections.removeAt(i);
  }

  protected readonly ReportFormService = ReportFormService;
}
