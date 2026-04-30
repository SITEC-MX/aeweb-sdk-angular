/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";

/**
 * Encapsula la información de un nodo de la herramienta precios.
 */
export interface NodoHerramientaPrecioPrecio 
{
   /**
    * ID del esquema de precios
    */
   esquemaprecio_id?:number;

   /**
    * Precio en el esquema de precio
    */
   precio?:number;

   /**
    * Fecha de asignación del precio
    */
   fecha?:string|Fecha;
}