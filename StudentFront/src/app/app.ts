import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StudentMgmt } from './Components/student-mgmt/student-mgmt';

@Component({
  selector: 'app-root',
  imports: [StudentMgmt],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('StudentFront');
}
