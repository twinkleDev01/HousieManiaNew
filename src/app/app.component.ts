import { Component, OnInit } from '@angular/core';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { map } from 'rxjs/operators';
import { MatDrawerMode } from '@angular/material/sidenav';



@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit{
 
  mode:MatDrawerMode = 'side'
  opened = true;
  layoutGap = '64';
  fixedInViewport = true;

  public constructor(private bpo: BreakpointObserver) {}

  public ngOnInit(): void {
    
    // const breakpoints = Object.keys(Breakpoints).map((key) => Breakpoints[key])
    // this.bpo.observe(breakpoints)
    // .pipe(map(bst => bst.matches))
    // .subscribe(matched => {
      

    //   console.log('matched');

    //   this.determineSidenavMode();
    //   this.determineLayoutGap();
    // });
  }

  private determineSidenavMode(): void {
    if (
        this.isExtraSmallDevice() ||
        this.isSmallDevice()
    ) {
        this.fixedInViewport = false;
        this.mode = 'over';
        this.opened = false;
        return;
    }

    this.fixedInViewport = true;
    this.mode = 'side';
}

private determineLayoutGap(): void {
    if (this.isExtraSmallDevice() || this.isSmallDevice()) {
        this.layoutGap = '0';
        return;
    }

    this.layoutGap = '64';
}

  public isExtraSmallDevice(): boolean {
    return this.bpo.isMatched(Breakpoints.XSmall);
  }

  public isSmallDevice(): boolean {
    return this.bpo.isMatched(Breakpoints.Small)
  }

  currentDate = new Date();
  year = this.currentDate.getFullYear();
}
