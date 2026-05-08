import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';

interface hrdataformat {
    HRName: string,
    CompanyName: string,
    HREmail: string,
    OfferedRole: string,
    HrContact: string,
    Message: string,
    date: Date,

}
@Injectable({
    providedIn: 'root'
})
export class HrdataService {

    constructor(private http: HttpClient) { }

    postData(data: hrdataformat) {
        return this.http.post('https://angularhttpapis-default-rtdb.firebaseio.com/hrdata.json', data)
    }

    getHrdata() {

        return this.http.get<{[key: string]: hrdataformat}>('https://angularhttpapis-default-rtdb.firebaseio.com/hrdata.json') .pipe(map((response) => {

                    let hrRequestData: hrdataformat[] = [];

                    for (let key in response) {

                        hrRequestData.push({

                            ...response[key],                        });
                    }

                    return hrRequestData;
                })
            );
    }

    textTOOSpeech(textData:string) {
        const speak = new SpeechSynthesisUtterance(textData);

        speak.pitch = 1;
        speak.rate = 1;
        speak.lang = 'en-IN';

        window.speechSynthesis.speak(speak);
    }

}
