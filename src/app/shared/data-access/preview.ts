import {Injectable, Service, signal} from '@angular/core';


@Injectable({
  providedIn: 'root'
})
export class Preview {
  private state = signal(
    null
  )


}
