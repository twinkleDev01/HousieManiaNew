import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-faq',
  templateUrl: './faq.component.html',
  styleUrls: ['./faq.component.scss']
})
export class FaqComponent {
  panelOpenState = true;




  faq=[
    {
      heading:'What is the Housie Number Generator in Housie Mania?',
      description:'The Housie Number Generator is a digital tool that replaces the traditional method of drawing physical numbers in a Housie game. It ensures that the numbers are randomly selected, promoting fairness and transparency in the game.'
    },
    {
      heading:'What are Offline Tickets in Housie Mania, and how do they work?',
      description:'Offline Tickets in Housie Mania are a feature that allows players to purchase Housie tickets digitally, using our Housie Mania app. This feature makes it convenient for players to join Housie games by simply scanning tickets, eliminating the need for physical tickets.'
    },
    {
      heading:'Can I play Housie Mania alone, or do I need a group to play?',
      description:'Housie is traditionally played with a group of participants, and Housie Mania appears to be designed for group play, as it mentions hosting Housie nights with friends or playing with family. However, some digital platforms may offer single-player options or practice modes for individuals.'
    },
    // {
    //   heading:'HOW TO PLAY HOUSIE MANIA',
    //   description:'Housie and Bingo are very similar games, but the names are used interchangeably in different parts of the world. They both involve marking numbers on cards to complete patterns, and the rules are largely the same. The name "Housie" is more commonly used in some countries like Australia and India, while "Bingo" is more prevalent in the United States.'
    // }
  ]
}
