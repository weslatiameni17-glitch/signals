import { Injectable, signal } from '@angular/core';
import { Iebooks } from './iebooks';

@Injectable({
  providedIn: 'root',
})
export class EbooksService {
  private _ebooks=signal<Iebooks[]>([
    {
      id: 1,
      title: 'Atomic Habits',
      author: 'James Clear',
      price: 30,
    },

    {
      id: 2,
      title: 'The slight edge',
      author: 'Jeff Olsen',
      price: 25,
    },

  ]);
  /*getEbooks(): Iebooks[] {
    return this._ebooks(); 
  }*/
  getEbookById(id:number):Iebooks|undefined{
    return this._ebooks().find(ebook=>ebook.id===id);
  }

  getLastId(): number {
    const list=this._ebooks();
    return list.length>0?list[list.length - 1].id : 0;
  }

  addEbook(ebook: Iebooks) {
    const list = this._ebooks();
    this._ebooks.set([...list,ebook]);
  }
  editEbook(ebook:Iebooks):void{
    const list = this._ebooks();
 this._ebooks.set(list.map((e) => (e.id === ebook.id ? ebook : e)));
  
 
  }
  getEbooks(){
    return this._ebooks; //retourne le signal
  }
  deleteEbook(id: number): void {
    if (confirm('Voulez-vous vraiment supprimer ce livre ?')) {
      this._ebooks.update((list) => list.filter((e) => e.id !== id));
      
    }
  }
  
}
