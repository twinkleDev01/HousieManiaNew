import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MaterialsModule } from './materials.modules';

const sharedModules = [
  FormsModule,
  CommonModule,
  ReactiveFormsModule,
  MaterialsModule,
  
  
  
];
const sharedComponentsAndDirectives: any[] = [];

@NgModule({
  declarations: [...sharedComponentsAndDirectives],
  imports: [...sharedModules],
  providers: [],
  exports: [...sharedModules, ...sharedComponentsAndDirectives]
})
export class sharedModule { }
