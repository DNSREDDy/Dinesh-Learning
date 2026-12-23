import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-ng-child',
  templateUrl: './ng-child.component.html',
  styleUrls: ['./ng-child.component.css'],
})
export class NgChildComponent {
  @Input() list: any;
}
