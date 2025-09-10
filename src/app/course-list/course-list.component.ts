import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Course } from '../course.model';

@Component({
  selector: 'app-course-list',
  templateUrl: './course-list.component.html',
  styleUrls: ['./course-list.component.css']
})
export class CourseListComponent {
  @Input() courses: Course[] = [];
  @Output() viewDetails = new EventEmitter<Course>();

  onView(course: Course) {
    this.viewDetails.emit(course);
  }
}
