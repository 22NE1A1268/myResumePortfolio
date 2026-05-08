import * as XLSX from 'xlsx';
import { Component, inject, OnInit } from '@angular/core';
import { HrdataService } from 'src/services/hrdata.service';


@Component({
  selector: 'app-hrdata',
  templateUrl: './hrdata.component.html',
  styleUrls: ['./hrdata.component.scss']
})
export class HrdataComponent implements OnInit{
      
    private hrdataService = inject(HrdataService);

    hrData:any[] =[];
    

    ngOnInit() {

        this.hrdataService.getHrdata().subscribe( (response)=> {
            this.hrData = response;
        })

    }
    exportHrData(){

    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(
        this.hrData
    );

    const workbook: XLSX.WorkBook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
        workbook,
        worksheet,
        'HR Requests'
    );

    XLSX.writeFile(
        workbook,
        'HR_Request_Data.xlsx'
    );
}

}


