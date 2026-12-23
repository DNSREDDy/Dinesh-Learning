import { Component } from '@angular/core';

@Component({
  selector: 'app-structural-directives-demo',
  templateUrl: './structural-directives-demo.component.html',
  styleUrls: ['./structural-directives-demo.component.css'],
})
export class StructuralDirectivesDemoComponent {
  showHead: string = 'sssd';
  showCities: string[] = ['Hyderabad', 'Bengalore', 'Mumbai'];

  showMobiles = ['IPhone', 'Redme', 'Honor', 'OnePlus', 'Vivo'];

  op: string = '+';
  num1: number = 10;
  num2: number = 5;
}
