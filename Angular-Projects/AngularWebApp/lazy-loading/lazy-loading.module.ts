import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Lazyc1Component } from './lazyc1/lazyc1.component';
import { Lazyc2Component } from './lazyc2/lazyc2.component';
import { RouterModule, Routes } from '@angular/router';

const LazyRoutes:Routes = [
  {
    path:"",component:Lazyc1Component
  },
  {
    path:"lazyc2",component:Lazyc2Component
  }
]

@NgModule({
  declarations: [
    Lazyc1Component,
    Lazyc2Component
  ],
  imports: [
    RouterModule.forRoot(LazyRoutes),
    CommonModule
  ],
  providers:[],
  bootstrap:[
    Lazyc1Component
  ]
})

export class LazyLoadingModule { }
