import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent {

  prod = {
    id: '',      
    code: '',
    name: '',
    category: '',
    price: 0
  };

  showadd = false;
  showup = false;
  views = false;
  isEdit = false; 

  products: any[] = [];
  url = 'http://localhost:5050/api/products';

  constructor(private http: HttpClient) {}

  show() {
    this.showadd = true;
    this.showup = false;
    this.views = false;
    this.prod = { id: '', code: '', name: '', category: '', price: 0 }; 
    this.isEdit = false;
  }

  hide() {
    this.showadd = false;
    this.isEdit = false;
  }
  showupdate() {
    this.showup = true;
    this.showadd = false;
    this.views = false;
    this.viewproducts();
  }

  hideupdate() {
    this.showup = false;
  }
  view() {
    this.showup = false;
    this.showadd = false;
    this.views = true;
    this.viewproducts();
  }

  viewproducts() {
    this.http.get<any[]>(this.url).subscribe(res => {
      this.products = res.map(p => ({
        id: p._id,  
        code: p.code,
        name: p.name,
        category: p.category,
        price: p.price
      }));
    });
  }

  addproduct() {
    const { code, name, category, price } = this.prod; 
    this.http.post(this.url, { code, name, category, price }).subscribe(() => {
      this.viewproducts();
      this.hide();
    });
  }
  editProduct(p: any) {
    this.prod = { ...p };
    this.showadd = true;
    this.showup = false;
    this.views = false;
    this.isEdit = true; 
  }

  updateProduct() {
    if (!this.prod.id) return;
    const { code, name, category, price } = this.prod;
    this.http.put(`${this.url}/${this.prod.id}`, { code, name, category, price }).subscribe(() => {
      this.viewproducts();
      this.showup = true;
      this.showadd = false;
      this.isEdit = false; 
    });
  }

  deleteProduct(id: string) {
    this.http.delete(`${this.url}/${id}`).subscribe(() => {
      this.viewproducts();
    });
  }

}
