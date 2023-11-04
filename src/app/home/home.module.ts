import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HomeRoutingModule } from './home-routing.module';
import { HomeComponent } from './components/home/home.component';
import { sharedModule } from '../shared.modules';


@NgModule({
  declarations: [
    HomeComponent
  ],
  imports: [
    CommonModule,
    sharedModule,
    HomeRoutingModule
  ]
})
export class HomeModule { }
