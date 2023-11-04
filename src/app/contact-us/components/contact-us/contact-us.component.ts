import { Component } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact-us',
  templateUrl: './contact-us.component.html',
  styleUrls: ['./contact-us.component.scss']
})
export class ContactUsComponent {
  contactUs: FormGroup;
  submitted:boolean = true;
  constructor(private formBuilder: FormBuilder) {
    this.contactUs = this.formBuilder.group({
      firstName: ['', [Validators.required]],
      lastName: ['', [Validators.required]],
      phoneNumber: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      email: ['', [Validators.required, Validators.email]],
      message: [''],
    });
  }
  
  // SubmitDetail() {
  //   this.submitted = true
  //   if (this.contactUs.invalid) {
  //     this.contactUs.markAllAsTouched();
  //     return;
  //   }
      
  //     const formData = this.contactUs.value;
  //     this.submitted = false;
  //     this.contactUs.reset();
  //     Object.keys(this.contactUs.controls).forEach(controlName => {
  //       const control = this.contactUs.get([controlName]);
  //       console.log(control)
  //       control?.setErrors(null);
  //       control?.updateValueAndValidity();
  //     });
  //     console.log(formData);
  //   } 

  SubmitDetail() {
    
    if (this.contactUs.valid) {
      const formData = this.contactUs.value;
      console.log(formData);
      this.submitted=false
      this.contactUs.reset();
      this.contactUs.controls['firstName'].setErrors(null);
      this.contactUs.controls['lastName'].setErrors(null);
      this.contactUs.controls['phoneNumber'].setErrors(null);
      this.contactUs.controls['email'].setErrors(null);
    } 
  }

  }
