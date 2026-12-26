import {computed, Injectable, Service, signal} from '@angular/core';
import {Subject} from 'rxjs';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';


export interface Section {
  id: string;
  title: string;
  description: string;
}
export interface ReportFormState {
  sections: Section[]
}


@Injectable ({
  providedIn: 'root'
})


export class ReportFormService {
  // state
  private state = signal<ReportFormState>({
    sections: []
  })

  //selectors
  sections = computed(() => this.state().sections)

  //sources
  addSection$ = new Subject<void>();

  constructor() {
    // reducers
    this.addSection$.pipe(takeUntilDestroyed()).subscribe(() =>
      this.state.update((state) => ({
        ...state,
        sections: [
          ...state.sections,
          { id: crypto.randomUUID(), title: '', description: '' },
        ],
      })),
    );
  }
}
