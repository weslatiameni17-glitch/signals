import { Component, OnInit } from '@angular/core';
import { Iebooks } from '../iebooks';
import { ActivatedRoute, Router } from '@angular/router';
import { EbooksService } from '../ebooks-service';

@Component({
  selector: 'app-ebooks-edit',
  standalone:false,
  templateUrl: './ebooks-edit.html',
  styleUrl: './ebooks-edit.css',
})
export class EbooksEdit implements OnInit {
ebook: Iebooks={
   id:0,
    title:'',
    author:'',
    price:0,
};
constructor(private activatedRoute:ActivatedRoute,
  private service:EbooksService,
  private router:Router
){}
ngOnInit(): void {
  const id=this.activatedRoute.snapshot.paramMap.get('id');
  const currrentEbook=this.service.getEbookById(+id!);
  if(currrentEbook!=undefined)
      this.ebook=currrentEbook;
}
editEbook(){
  this.service.editEbook(this.ebook);
  this.router.navigate(['/ebooks']);
}

}
