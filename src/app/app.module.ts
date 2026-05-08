import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

//http client data 

import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomepageComponent } from './components/homepage/homepage.component';
import { IntropageComponent } from './components/intropage/intropage.component';
import { AboutpageComponent } from './components/aboutpage/aboutpage.component';
import { EducationComponent } from './components/education/education.component';
import { SkillsComponent } from './components/skills/skills.component';
import { FotterComponent } from './components/fotter/fotter.component';
import { RegisterationComponent } from './components/registeration/registeration.component';
import { ReactiveFormsModule } from '@angular/forms';
import { ProjectsComponent } from './components/projects/projects.component';
import { MyaccountComponent } from './components/myaccount/myaccount.component';
import { HrdataComponent } from './components/hrdata/hrdata.component';

@NgModule({
  declarations: [
    AppComponent,
    HomepageComponent,
    IntropageComponent,
    AboutpageComponent,
    EducationComponent,
    SkillsComponent,
    FotterComponent,
    RegisterationComponent,
    ProjectsComponent,
    MyaccountComponent,
    HrdataComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    HttpClientModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
