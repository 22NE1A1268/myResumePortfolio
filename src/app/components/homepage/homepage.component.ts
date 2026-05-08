import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
    selector: 'app-homepage',
    templateUrl: './homepage.component.html',
    styleUrls: ['./homepage.component.scss']
})
export class HomepageComponent implements OnInit {


    bannerName: string = "Rakesh. G";
    imageUrl: string = "./../../../assets/images/favicon1.png";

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
