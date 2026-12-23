import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from '../../../Components/login/login.component';
import { RouteGuardsService } from '../../../MyServices/route-guards.service';
import { AboutUsComponent } from '../about-us/about-us.component';
import { AllProductsComponent } from '../all-products/all-products.component';
import { ContactUsComponent } from '../contact-us/contact-us.component';
import { HomeComponent1Component } from '../home-component1/home-component1.component';
import { HomeComponent2Component } from '../home-component2/home-component2.component';
import { HomePageComponent } from '../home-page/home-page.component';
import { MobileComponent } from '../mobile/mobile.component';
import { NotFoundComponent } from '../not-found/not-found.component';
import { RoutingLinksComponent } from '../routing-links/routing-links.component';
import { Routing1Component } from '../routing1/routing1.component';

const myRoutes: Routes = [
  { path: '', component: HomePageComponent },
  {
    path: 'home',
    component: HomePageComponent,
    //Children routing
    children: [
      { path: 'homecomponent1', component: HomeComponent1Component },
      { path: 'homecomponent2', component: HomeComponent2Component },
    ],
  },
  { path: 'home/:id/dinesh', component: HomePageComponent },
  { path: 'AllProducts', component: AllProductsComponent },
  {
    path: 'mobile/:id',
    component: MobileComponent,
    //The canActivate is a guard that is used to control whether the user to navigate to the mobile page or not
    //It is provided by the RouteGuardsService which implements the CanActivate interface
    //The CanActivate interface is provided by the @angular/router module
    //The CanActivate interface has one method - canActivate() which returns a boolean value
    //The canActivate() method is called when the user navigates to the mobile page
    //If the method returns true, the user is allowed to navigate to the mobile page
    //If the method returns false, the user is not allowed to navigate to the mobile page
    //The method returns false if the user is not logged in
    canActivate: [RouteGuardsService],
  },
  { path: 'aboutus', component: AboutUsComponent },
  { path: 'contactus', component: ContactUsComponent },
  { path: 'login', component: LoginComponent },
  { path: 'home/homecomponent1', component: HomeComponent1Component },
  { path: 'home/homecomponent2', component: HomeComponent2Component },
  { path: '**', component: NotFoundComponent },
];

@NgModule({
  declarations: [
    HomePageComponent,
    LoginComponent,
    AboutUsComponent,
    ContactUsComponent,
    AllProductsComponent,
    HomeComponent1Component,
    HomeComponent2Component,
    MobileComponent,
    NotFoundComponent,
    Routing1Component,
    RoutingLinksComponent,
  ],
  imports: [CommonModule, RouterModule.forRoot(myRoutes)],
})
export class RoutingExampleModule {}
