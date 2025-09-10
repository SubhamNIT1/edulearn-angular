import { Component } from '@angular/core';
import { Course } from './course.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'EduLearn Course Manager';

  courses: Course[] = [
    { id: 1, title: 'Angular Basics', description: 'Introduction to components, templates, and data binding.' },
    { id: 2, title: 'TypeScript Fundamentals', description: 'Types, interfaces, generics, and advanced typing.' },
    { id: 3, title: 'RxJS Essentials', description: 'Observables, operators, and reactive patterns.' }
  ];

  selectedCourse: Course | null = this.courses[0];

  onViewDetails(course: Course) {
    
    this.selectedCourse = course;
  }
}
