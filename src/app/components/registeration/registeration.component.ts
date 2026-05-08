import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { HrdataService } from 'src/services/hrdata.service';

@Component({
    selector: 'app-registeration',
    templateUrl: './registeration.component.html',
    styleUrls: ['./registeration.component.scss']
})
export class RegisterationComponent implements OnInit {

    formDataFromHr!: FormGroup;

    private fromBuilder = inject(FormBuilder);
    private httpRequest = inject(HrdataService);



    ngOnInit() {

        this.formDataFromHr = this.fromBuilder.group({
            hrName: new FormControl(null, [Validators.required]),
            companyName: new FormControl(null, [Validators.required]),
            email: new FormControl(null, [Validators.required, Validators.email]),
            role: new FormControl(null, [Validators.required]),
            message: new FormControl(null, Validators.required),
            contact: new FormControl(null, Validators.required)
        })

    }
    OnClickSubmit() {
        const hrData = {
            HRName: this.formDataFromHr.get('hrName')?.value,
            CompanyName: this.formDataFromHr.get('companyName')?.value,
            HREmail: this.formDataFromHr.get('email')?.value,
            OfferedRole: this.formDataFromHr.get('role')?.value,
            HrContact: this.formDataFromHr.get('contact')?.value,
            Message: this.formDataFromHr.get('message')?.value,
            date : new Date(),
        }

        this.httpRequest.postData(hrData).subscribe((response) => {
            console.log(response);
            this.formDataFromHr.reset();
            
            this.httpRequest.textTOOSpeech(hrData.HRName + "Request Sent Sucessfully");
        })
    }


}
