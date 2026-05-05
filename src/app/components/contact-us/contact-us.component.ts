import { Component } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ServiceService } from 'src/app/services/service.service';

@Component({
  selector: 'app-contact-us',
  templateUrl: './contact-us.component.html',
  styleUrls: ['./contact-us.component.scss']
})
export class ContactUsComponent {
  contactUs: FormGroup;
  submitted:boolean = true;
  constructor(private formBuilder: FormBuilder,private apiService: ServiceService) {
    this.contactUs = this.formBuilder.group({
      firstName: ['', [Validators.required]],
      lastName: ['', [Validators.required]],
      phoneNumber: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      email: ['', [Validators.required, Validators.email]],
      message: [''],
    });
  }

  ngOnInit(): void {
    
    
  }
  

  SubmitDetail() {
    
    if (this.contactUs.valid) {
      const formData = this.contactUs.value;
      console.log(formData);
  
      this.apiService.post('send-mail', this.contactUs.value).subscribe((data) => {
        this.submitted=false
        this.contactUs.reset();
        this.contactUs.controls['firstName'].setErrors(null);
        this.contactUs.controls['lastName'].setErrors(null);
        this.contactUs.controls['phoneNumber'].setErrors(null);
        this.contactUs.controls['email'].setErrors(null);
      },
      (error) => {
        console.error('Error:', error);
      }
      );
    } 
  }

  }
 