import { getSafePropertyAccessString } from '@angular/compiler';
import { Component } from '@angular/core';

@Component({
  selector: 'app-data-binding-demo',
  templateUrl: './data-binding-demo.component.html',
  styleUrls: ['./data-binding-demo.component.css'],
})
export class DataBindingDemoComponent {
  getLiveDate() {
    return new Date().toLocaleTimeString();
    //Displays the data and time as per your system.
    // new Date().toLocaleDataString();
  }

  // Generate the function to display both date and time in string format
  getLiveDatenew() {
    return new Date().toLocaleString();
  }
  hideMobile: boolean = false;
  disableButton: boolean = true;
  path: string = '../assets/GymLogo.jpg';

  isActive: boolean = true;

  fontColor: string = '';
  myColors = {
    background: 'grey',
    color: 'blue',
  };

  counter: number = 0;
  userName: string = '';

  increment(): number {
    return this.counter++;
  }
  decrement(): number {
    return this.counter--;
  }

  changedName(event: any) {
    // Cast the event target to HTMLInputElement to access the value property
    const inputElement = event.target as HTMLInputElement;

    // Update the userName property with the current value from the input field
    this.userName = inputElement.value;
  }

  uName: string = '';
  updateData(uData: any) {
    this.uName = uData.value;
  }

  mvcName: string = '';
  updateCity() {
    this.mvcName = 'banglore';
  }

  ChengeUserName(e: any) {
    this.userName = e.target.value;
  }
}
