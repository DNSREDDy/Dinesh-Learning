import { NgModule } from '@angular/core';
import { CreateRegistrationComponent } from '../create-registration/create-registration.component';
import { RegistrationlistComponent } from '../registrationlist/registrationlist.component';
import { RouterModule,Routes } from '@angular/router';
import { UserDetailsComponent } from '../user-details/user-details.component';
import { GymApplicationComponent } from '../gym-application/gym-application.component';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';
import { MatToolbarModule } from '@angular/material/toolbar';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

const routes:Routes =[
  {path:"" , redirectTo:"register" , pathMatch:"full"},
  {path:"register" , component:CreateRegistrationComponent},
  {path:"list" , component:RegistrationlistComponent},
  {path:"update/:id" , component:CreateRegistrationComponent},
  {path:"details/:id", component:UserDetailsComponent}
] 

@NgModule({
  declarations : [ GymApplicationComponent, RegistrationlistComponent],
  imports: [
    RouterModule.forRoot(routes),
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatGridListModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatRadioModule,
    MatSelectModule,
    ReactiveFormsModule,
    BrowserAnimationsModule,
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
  ],
  exports:[]
  //To use this component selectors in components of other modules,
  // mention those components in exports[].
})

export class GymRoutingModule { }

// (1). Create a custom module called Gym-Routing using a commmand ng g module Gym-Routing and 
//      declare in the imports in AppComponent.module.ts.
// (2). import RouterModule,Routes and define Routers array in imports in Gym-Routing1Component.

//TO create components under this module, 
//ng g c ComponentName --module = Module_Name


//Steps involved in Angular Routing

//(1). Import -=> import { RouterModule,Routes } from '@angular/router';
//(2). Declare an array of type Routes and include in the imports in @NgModule({})
//(3).  <router-outlet></router-outlet> :  directive is used as a placeholder in the 
//                    template(HTML) of a component to render the content of the corresponding route.
// (4). Include 2nd line in the .html at what instant u want to redirect to component.
//     {path:"details/:id", component:UserDetailsComponent}
//     <button [routerLink]="['/details' , row.id]"  mat-icon-button color="primary"></button> 
//      This is used to load a component after particular event.
//             this.router.navigate(['list']);