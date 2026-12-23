import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-routing-links',
  templateUrl: './routing-links.component.html',
  styleUrls: ['./routing-links.component.css'],
})
export class RoutingLinksComponent {
  constructor(private router: Router) {}
  Mobile3() {
    //Navigating to components ==> { path:'home' , component:HomePageComponent },
    //this.router.navigate(['/home']);

    // Navigating to component based on its route parameter
    //  { path:'home/:id/dinesh' , component:HomePageComponent },
    // this.router.navigate(['/home' , 3 , 'dinesh']);

    this.router.navigate(['/mobile', 3]);
    //Navigating to component based on its route parameter and showing its query parameters
  }

  NavigateToMobiles() {
    this.router.navigate(['./AllProducts'], {
      queryParams: { category: 'Mobile' },
    });
  }
}
