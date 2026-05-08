import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { AuthService } from 'src/services/auth.service';
import { HrdataService } from 'src/services/hrdata.service';

@Component({
    selector: 'app-myaccount',
    templateUrl: './myaccount.component.html',
    styleUrls: ['./myaccount.component.scss']
})
export class MyaccountComponent implements OnInit {

    adminLogin!: FormGroup;
    constructor(private formBuilder: FormBuilder,
        private authservice: AuthService,
        private hrservice: HrdataService
    ) { }

    ngOnInit() {

        

        this.adminLogin = this.formBuilder.group({
            id: new FormControl(null, [Validators.required]),
            password: new FormControl(null, Validators.required)
        })
    }

    onclickSumbitAdminCred() {

        if (this.adminLogin.invalid) {

            this.adminLogin.markAllAsTouched();

            return;
        }

        const adminCred = {

            id: this.adminLogin.get('id')?.value,

            password: this.adminLogin.get('password')?.value
        };

        const isLoginSuccessful = this.authservice.login(adminCred);

        if (isLoginSuccessful) {
           
            this.hrservice.textTOOSpeech('Hello Buddy, Authentication Successfull')
            

            this.adminLogin.reset();

            console.log('Admin logged in successfully');
        }

        else {

            alert('Invalid ID or Password');

            console.log('Login failed');
        }

        
    }

}
