import { Injectable } from "@angular/core";
import { Product } from "../modelo/product";

@Injectable({
  providedIn: "root"
})
export class ProductoServicio {
  constructor() {}

  async getProductos(): Promise<Product[]> {
    const response = await fetch('/assets/catalogo.xml');
    console.log('Fetch OK?', response.ok, response.status);

    const xmltext = await response.text();
    console.log('Contenido XML:', xmltext);

    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmltext, "application/xml");

    const productos: Product[] = [];
    const nodos = xmlDoc.getElementsByTagName("producto");

    for (let i = 0; i < nodos.length; i++) {
      const nodo = nodos[i];
      productos.push({
        id: Number(nodo.getElementsByTagName("id")[0]?.textContent?.trim() ?? 0),
        name: nodo.getElementsByTagName("name")[0]?.textContent?.trim() ?? "",
        price: Number(nodo.getElementsByTagName("price")[0]?.textContent?.trim() ?? 0),
        descripcion: nodo.getElementsByTagName("descripcion")[0]?.textContent?.trim() ?? "",
        imagen: nodo.getElementsByTagName("imagen")[0]?.textContent?.trim() ?? ""
      });
    }

    console.log('Productos parseados:', productos);
    return productos;
  }
}
