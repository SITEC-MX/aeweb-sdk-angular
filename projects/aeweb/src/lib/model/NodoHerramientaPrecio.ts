/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";
import { NodoHerramientaPrecioPrecio } from "./NodoHerramientaPrecioPrecio";

/**
 * Encapsula la información de un nodo de la herramienta precios.
 */
export interface NodoHerramientaPrecio 
{
   /**
    * ID de la marca
    */
   marca_id?:number;

   /**
    * Nombre de la marca
    */
   marca_nombre?:string;

   /**
    * ID de la presentación
    */
   presentacion_id:number;

   /**
    * Código de la presentación
    */
   presentacion_codigo?:string;

   /**
    * Nombre de la presentación
    */
   presentacion_nombre:string;

   /**
    * Nombre del producto
    */
   producto_nombre:string;

   /**
    * Precio de compra
    */
   precio_compra:number;

   /**
    * Fecha del precio de compra
    */
   precio_compra_fecha?:string|Fecha;

   /**
    * Precio mínimo de venta
    */
   precio_minimo:number;

   /**
    * Fecha del precio mínimo
    */
   precio_minimo_fecha?:string|Fecha;

   /**
    * Arreglo con los precios de las compras del periodo.
    */
   precios_venta?:NodoHerramientaPrecioPrecio[];
}