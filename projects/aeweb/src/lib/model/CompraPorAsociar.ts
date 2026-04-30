/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";

/**
 * Encapsula la información de una compra por asociar con una factura recibida.
 */
export interface CompraPorAsociar 
{
   id?:number;

   emision_fecha?:string|Fecha;

   folio?:string;

   referencia?:string;

   total?:number;

   moneda_codigo?:string;

   almacen_nombre?:string;

   receptor_id?:number;

   receptor_nombre?:string;
}