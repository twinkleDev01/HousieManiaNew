import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AboutRoutingModule } from './about-routing.module';
import { AboutComponent } from './components/about/about.component';
import { sharedModule } from '../shared.modules';


@NgModule({
  declarations: [
    AboutComponent
  ],
  imports: [
    CommonModule,
    sharedModule,
    AboutRoutingModule
  ]
})
export class AboutModule { }
