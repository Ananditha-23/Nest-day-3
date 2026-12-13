  import { ChangeDetectorRef, Component } from '@angular/core';
  import { api } from '../api';

  @Component({
    imports: [],
    selector: 'app-products',
    styleUrl: './products.css',
    templateUrl: './products.html',
  })
  export class Products {
    cards: any[] = [];
    constructor(private api_service:api, private cdr: ChangeDetectorRef){}
      ngOnInit(){
        this.api_service.getProducts().subscribe((res:any)=>{
          this.cards=res;
          this.cdr.detectChanges();
        
        })
      }
  }
