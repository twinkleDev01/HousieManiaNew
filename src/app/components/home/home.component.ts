import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
//faq
panelOpenState = true;


public constructor( private title: Title, private meta: Meta) {}



public ngOnInit(): void {
  this.title.setTitle(
    'Housie mania | Housie app | Number generator' 
  );
  this.meta.removeTag('name=description');
  this.meta.removeTag('name=keywords');
  this.meta.addTags([
    {
      name: 'description',
      content: "Experience the thrill of Housie like never before with Housie Mania – the ultimate Tambola app featuring a Housie number generator. Say goodbye to manual number picking and enjoy a fair and fun game with Housie Mania's Number Generator. Whether you're playing with family or friends, our Tambola app with Housie tickets and the Housie number generator guarantees an exciting and stress-free Housie adventure. Download Housie Mania now!",
    },
    {
      name: 'keywords',
      content: 'housie,housie app,housie mania,housie number generator,housie mania number generator,Housie Ticket, Number Generator, Tambola App',
    },
  ]);
}

}
