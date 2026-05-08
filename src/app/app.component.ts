import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
    title = 'praticseo1';
    bannerName: string = "Rakesh. G";
    imageUrl: string = "./../../../assets/images/rakeshLogo.png";

    constructor(private activeRoute: ActivatedRoute) { }

    ngOnInit() {
        this.activeRoute.fragment.subscribe(params => {
            console.log('Fragment:', params);
            if (params) {
                setTimeout(() => {
                    this.switchToFragment(params);
                }, 100);
            }
        })
    }

    switchToFragment(id: any) {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
            console.warn('Element with id "' + id + '" not found');
        }
    }
  


}
