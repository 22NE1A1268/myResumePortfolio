import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomepageComponent } from './components/homepage/homepage.component';
import { MyaccountComponent } from './components/myaccount/myaccount.component';
import { HrdataComponent } from './components/hrdata/hrdata.component';
import { hrdataGuard } from 'src/guards/hrdata.guard';

const routes: Routes = [
    {
        path: '',
        component: HomepageComponent
    },
    {
        path: 'myAccount',
        component: MyaccountComponent
    },

    {
        path: 'hrdata',
        component: HrdataComponent,
        canActivate: [hrdataGuard]
    }
];

@NgModule({
    imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'top', anchorScrolling: 'enabled' })],
    exports: [RouterModule]
})
export class AppRoutingModule { }
