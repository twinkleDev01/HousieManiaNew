import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ReviewRoutingModule } from './review-routing.module';
import { ReviewComponent } from './components/review/review.component';
import { sharedModule } from '../shared.modules';


@NgModule({
  declarations: [
    ReviewComponent
  ],
  imports: [
    CommonModule,
    sharedModule,
    ReviewRoutingModule
  ]
})
export class ReviewModule { }
