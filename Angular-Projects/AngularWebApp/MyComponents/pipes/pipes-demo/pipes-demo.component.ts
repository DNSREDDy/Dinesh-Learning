import { Component } from '@angular/core';
import { CustomPipeDemoPipe } from '../CustomPipes/custom-pipe-demo.pipe';

@Component({
  selector: 'app-pipes-demo',
  templateUrl: './pipes-demo.component.html',
  styleUrls: ['./pipes-demo.component.css'],
})
export class PipesDemoComponent {
  userName: string = 'Dinesh';
  percentage: number = 0.78;
  stdDetails = { sNo: 101, sName: 'Dinesh', gender: 'male' };
  wish: string = 'Welcome to Web Synergies';
  stdFee: number = 25000;
  dob = new Date();
}
