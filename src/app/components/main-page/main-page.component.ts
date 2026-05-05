import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-main-page',
  templateUrl: './main-page.component.html',
  styleUrls: ['./main-page.component.scss']
})
export class MainPageComponent  implements OnInit{
  privacy:boolean=false
  
  fragment:any = 'home';

  public constructor(private route: ActivatedRoute, private title: Title, private meta: Meta) {}



  public ngOnInit(): void {
    setTimeout(() => {
      this.check()
    }, 5000);

    this.title.setTitle(
      'Housie Mania' 
    );
    this.meta.removeTag('name=description');
    this.meta.removeTag('name=keywords');
    this.meta.addTags([
      {
        name: 'description',
        content: 'Introducing Housie Mania, the ultimate Tambola Housie experience! With our Housie number generator, your game gets even better. No more picking numbers by hand; our Housie Mania number generator makes it fair and fun. Whether you are playing with family or friends, our Tambola app with Housie tickets and the number generator makes the game exciting and easy. Get ready for a fantastic and stress-free Housie adventure with Housie Mania!',
      },
      {
        name: 'keywords',
        content: 'housie number generator,housie mania number generator,Housie Ticket, Number Generator, Tambola App',
      },
    ]);
  }

privacyf(){
  this.privacy=true
  this.fragment=''
}
  

  currentDate = new Date();
  year = this.currentDate.getFullYear();
 
  check(){
    this.route.fragment.subscribe((fragment: any) => {
      this.fragment = fragment
      console.log('Fragment:', fragment);
      this.privacy=false
    });
  }
}
