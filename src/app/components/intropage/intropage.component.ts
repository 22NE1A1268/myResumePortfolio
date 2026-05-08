import { Component } from '@angular/core';

@Component({
    selector: 'app-intropage',
    templateUrl: './intropage.component.html',
    styleUrls: ['./intropage.component.scss']
})
export class IntropageComponent {

    nameofCandidate: string = 'Gadupudi Rakesh';

    speechMode(text: string) {
        const textToSpeech = new SpeechSynthesisUtterance(text);

        textToSpeech.lang = 'us-IN';
        textToSpeech.rate = 1;

        window.speechSynthesis.speak(textToSpeech);
    }

}
