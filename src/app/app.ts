import { Component } from '@angular/core';
import { projects } from './data/portfolio';
import { RESUME } from './data/resume.data';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  readonly projects = projects;
  readonly roles = RESUME.experience;
  readonly profile = RESUME.profile;
}
