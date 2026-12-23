import { Injectable } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivate,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class RouteGuardsService implements CanActivate {
  constructor(private router: Router) {}
  loggedIn: boolean = true;
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): boolean {
    if (this.loggedIn) {
      return true;
    } else {
      this.router.navigate(['/login']);
      return false;
    }
  }
}
//Route guards are used to control whether the user to navigate to some page(route) or not
//(Providing only authorized access to routes)
//Route Guards
//1.1 CanActivate => applied when user navigating to particular page.
//1.2 CanDeactivate => When user leaving the particular page
//1.3 Resolve => calling api before leaving
//1.4 Canload => loading modules based on condition
//1.5 CanActivateChild => loading childComponents based on condition.

//STEPS:
//(1). Create a service and import and declare in the service.
//(2). Implements the RouteGuard(CanActive) with the service class in service.ts

// Import this RouteguardService in providers in app.modules.ts and define a component with canActivate: [RouteGuardsService],
//  Eg:{ path:'mobile/:id' , component:MobileComponent, canActivate:[RouteGuardsService] }
//Before Mobile component is loaded, can Activate method is called and check whether the user is logged in or not
//If it returns false, component won't be loaded

//(3). Write the method
//(4). Include the RouteGuard, service class in routes in app.modules.ts
//  Eg:{ path:'mobile/:id' , component:MobileComponent, canActivate:[RouteGuardsService] }
