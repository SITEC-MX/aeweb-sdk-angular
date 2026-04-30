/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";

/**
 * Encapsula la información base de un precio (sin id).
 */
export interface s_Precio 
{
   /**
    * ID de la presentación
    */
   presentacion_id?:number;

   /**
    * ID del esquema de precios
    */
   esquemaprecio_id?:number;

   /**
    * Precio
    */
   precio?:number;

   /**
    * Fecha de asignación
    */
   fecha?:string|Fecha;
}