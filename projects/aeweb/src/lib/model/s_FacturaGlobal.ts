/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";

/**
 * Encapsula la información base de una factura global (sin id).
 */
export interface s_FacturaGlobal 
{
   fecha_emision?:string|Fecha;

   fecha_factura_global?:string|Fecha;

   uuid?:string;

   /**
    * Subtotal del documento
    */
   subtotal?:number;

   /**
    * Monto del descuento aplicado
    */
   descuento?:number;

   /**
    * Monto de los impuestos del documento
    */
   impuestos?:number;

   /**
    * Total del documento
    */
   total?:number;

   formapago_id?:number;

   folio?:string;
}