import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FaqRoutingModule } from './faq-routing.module';
import { FaqComponent } from './components/faq/faq.component';
import { sharedModule } from '../shared.modules';


@NgModule({
  declarations: [
    FaqComponent
  ],
  imports: [
    CommonModule,
    sharedModule,
    FaqRoutingModule
  ]
})
export class FaqModule { }
