import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { AppComponent } from './app.component';
import { RouteGuardsService } from './MyServices/route-guards.service';
import { TodoService } from './MyServices/todo.service';
import { TestModule } from './test/test.module';
ApiOnngIfComponent;
import { MobilesComponent } from './MyComponents/CRUD_Operations/mobiles/mobiles.component';
MobilesComponent;
import { LazyLoadingEgComponent } from './MyComponents/lazy-loading-eg/lazy-loading-eg.component';
import { ApiOnngIfComponent } from './Components/api-onng-if/api-onng-if.component';
import { CRUDUsingMatUIComponent } from './MAT Components/crudusing-mat-ui/crudusing-mat-ui.component';
import { OpenAddEditComponentComponent } from './MAT Components/open-add-edit-component/open-add-edit-component.component';
RouteGuardsService;

import { CreateRegistrationComponent } from './MAT Components/GYM APP/create-registration/create-registration.component';
import { RegistrationlistComponent } from './MAT Components/GYM APP/registrationlist/registrationlist.component';
import { UserDetailsComponent } from './MAT Components/GYM APP/user-details/user-details.component';
import { GymAppComponent } from './Models/gym-app/gym-app.component';
import { GymApplicationComponent } from './MAT Components/GYM APP/gym-application/gym-application.component';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { Routing1Component } from './MyComponents/Angular-Routing/routing1/routing1.component';
import { GymRoutingModule } from './MAT Components/GYM APP/gym-routing/gym-routing.module';
import { RoutingExampleModule } from './MyComponents/Angular-Routing/routing-example/routing-example.module';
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
import { DataBindingDemoComponent } from './Components/data-binding-demo/data-binding-demo.component';
import { NgDomManipulationsComponent } from './Components/ng-dom-manipulations/ng-dom-manipulations.component';
import { StructuralDirectivesDemoComponent } from './MyComponents/structural-directives-demo/structural-directives-demo.component';
import { PipesDemoComponent } from './MyComponents/pipes/pipes-demo/pipes-demo.component';
import { CustomPipeDemoPipe } from './MyComponents/pipes/CustomPipes/custom-pipe-demo.pipe';
import { ParentComponentComponent } from './MyComponents/parent-child/parent-component/parent-component.component';
import { ChildComponentComponent } from './MyComponents/parent-child/child-component/child-component.component';
import { TodoAppComponent } from './MyComponents/TodoApp/todo-app/todo-app.component';
import { TodoListComponent } from './MyComponents/TodoApp/todo-list/todo-list.component';
import { TodoFormComponent } from './MyComponents/TodoApp/todo-form/todo-form.component';
import { NgParentComponent } from './MyComponents/ngContent/ng-parent/ng-parent.component';
import { NgChildComponent } from './MyComponents/ngContent/ng-child/ng-child.component';
import { RouterModule, Routes } from '@angular/router';
import { LazyLoadingModule } from '../lazy-loading/lazy-loading.module';
import { ParaentComComponent } from './MyComponents/LifeCycleHooks/paraent-com/paraent-com.component';
import { ChildComComponent } from './MyComponents/LifeCycleHooks/child-com/child-com.component';
import { ParentComComponent } from './MyComponents/LifeCycleHooks/part_2/parent-com/parent-com.component';
import { ChildCompComponent } from './MyComponents/LifeCycleHooks/part_2/child-comp/child-comp.component';
import { ObservableEgComponent } from './RxJs/observable-eg/observable-eg.component';
import { TodosAppComponent } from './RxJs/Subjects/TodosApp/todos-app/todos-app.component';
import { TodosFormComponent } from './RxJs/Subjects/TodosApp/todos-form/todos-form.component';
import { TodosListComponent } from './RxJs/Subjects/TodosApp/todos-list/todos-list.component';
import { HomeComponent } from './RxJs/Subjects//BahaviourSubject/home/home.component';
import { HomecomComponent } from './RxJs/Subjects/ReplaySubject/homecom/homecom.component';
import { AsyncHomeComponent } from './RxJs/Subjects/AsyncSubject/async-home/async-home.component';
import { CreationOpEgComponent } from './RxJs/Operators/CreationOperators/creation-op-eg/creation-op-eg.component';
import { TransformationOpComponent } from './RxJs/Operators/transformation-op/transformation-op.component';
import { LoginComponent } from './Components/login/login.component';
import { AboutUsComponent } from './MyComponents/Angular-Routing/about-us/about-us.component';
import { AllProductsComponent } from './MyComponents/Angular-Routing/all-products/all-products.component';
import { ContactUsComponent } from './MyComponents/Angular-Routing/contact-us/contact-us.component';
import { HomeComponent1Component } from './MyComponents/Angular-Routing/home-component1/home-component1.component';
import { HomeComponent2Component } from './MyComponents/Angular-Routing/home-component2/home-component2.component';
import { HomePageComponent } from './MyComponents/Angular-Routing/home-page/home-page.component';
import { MobileComponent } from './MyComponents/Angular-Routing/mobile/mobile.component';
import { NotFoundComponent } from './MyComponents/Angular-Routing/not-found/not-found.component';
import { ObservablesComponent } from './MyComponents/observables/observables.component';
import { Header1Component } from './Components/header1/header1.component';
import { AppHoverDirective } from './CustomDirectives/app-hover.directive';
import { ReactiveformComponent } from './Components/reactiveform/reactiveform.component';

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
    canActivate: [RouteGuardsService],
  },
  { path: 'aboutus', component: AboutUsComponent },
  { path: 'contactus', component: ContactUsComponent },
  { path: 'login', component: LoginComponent },
  { path: 'home/homecomponent1', component: HomeComponent1Component },
  { path: 'home/homecomponent2', component: HomeComponent2Component },
  { path: '**', component: NotFoundComponent },
];

const LazyRoutes: Routes = [
  { path: '', component: LazyLoadingEgComponent },
  {
    path: 'lazym',
    loadChildren: () =>
      import('../lazy-loading/lazy-loading.module').then(
        (pm) => pm.LazyLoadingModule
      ),
    //Here, Lazy module is loading when path is having lazym.
    //First, Module is imported and then, it returns promise module.
    //By default, which component is given in lazy module  that module is loaded.
  },
];

@NgModule({
  declarations: [
    LazyLoadingEgComponent,
    AppComponent,
    StructuralDirectivesDemoComponent,
    DataBindingDemoComponent,
    NgDomManipulationsComponent,
    ApiOnngIfComponent,
    TodoAppComponent,
    TodoListComponent,
    NgParentComponent,
    NgChildComponent,
    ParentComponentComponent,
    ChildComponentComponent,
    PipesDemoComponent,
    CustomPipeDemoPipe,
    ParaentComComponent,
    ChildComComponent,
    LazyLoadingEgComponent,
    MobilesComponent,
    OpenAddEditComponentComponent,
    CRUDUsingMatUIComponent,
    CreateRegistrationComponent,
    UserDetailsComponent,
    GymAppComponent,
    TodoFormComponent,
    ParaentComComponent,
    ChildComComponent,
    ParentComComponent,
    ChildCompComponent,
    ObservableEgComponent,
    TodosAppComponent,
    TodosFormComponent,
    TodosListComponent,
    HomeComponent,
    HomecomComponent,
    AsyncHomeComponent,
    CreationOpEgComponent,
    TransformationOpComponent,
    ObservablesComponent,
    Header1Component,
    AppHoverDirective,
    ReactiveformComponent,
  ],
  imports: [
    RouterModule.forRoot(myRoutes),
    BrowserModule,
    ReactiveFormsModule,
    FormsModule,
    HttpClientModule,
    BrowserModule,
    CommonModule,
    //RouterModule.forRoot(LazyRoutes),
    TestModule,
    LazyLoadingModule,
    RoutingExampleModule,
    GymRoutingModule,
    MatCardModule,
    MatListModule,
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
    BrowserAnimationsModule,
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
  ],
  providers: [TodoService],
  bootstrap: [ReactiveformComponent],
})
export class AppModule {}

//Actually, when appmodule loads, it loads all modules once. To prevent this, will use lazy loading.
//This will load the particular module when route is called.
// When that module is called, the component we specified in bootstrap, that will load by default.

//declarations : Defines components,directives
//imports : Other custom and built-in modules , Material Modules, Router Modules
//bootstrap : which component has to to show when a component is loaded.
