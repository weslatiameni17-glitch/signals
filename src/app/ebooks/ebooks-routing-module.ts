import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EbooksListe } from './ebooks-liste/ebooks-liste';
import { EbooksAdd } from './ebooks-add/ebooks-add';
import { EbooksEdit } from './ebooks-edit/ebooks-edit';

const routes: Routes = [
  {path:'',component:EbooksListe},
  {path:'add',component:EbooksAdd},
  {path:'edit/:id',component:EbooksEdit}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EbooksRoutingModule { }
