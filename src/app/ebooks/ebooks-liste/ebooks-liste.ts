import { Component, OnInit } from '@angular/core';
import { EbooksService } from '../ebooks-service';
import { Router } from '@angular/router';
import { Iebooks } from '../iebooks';

@Component({
  selector: 'app-ebooks-liste',
  standalone:false,
  templateUrl: './ebooks-liste.html',
  styleUrl: './ebooks-liste.css',
})
export class EbooksListe  implements OnInit {
  ebooks!: ReturnType<EbooksService['getEbooks']>; // signal type (ou Iebooks[] si getEbooks retourne un tableau) 
  constructor(private ebookService:EbooksService,private router:Router){}

deleteEbook(id:number):void{
  this.ebookService.deleteEbook(id);
}
ngOnInit(): void {
  this.ebooks=this.ebookService.getEbooks();
}


}
