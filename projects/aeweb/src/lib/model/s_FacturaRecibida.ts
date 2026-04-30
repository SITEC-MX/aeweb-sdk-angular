/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";

/**
 * Encapsula la información base de una factura recibida (sin id).
 */
export interface s_FacturaRecibida 
{
   uuid?:string;

   fecha?:string|Fecha;

   fecha_axo?:number;

   fecha_mes?:number;

   emisor_rfc?:string;

   emisor_nombre?:string;

   serie?:string;

   folio?:string;

   moneda?:string;

   total?:number;

   iva?:number;

   ieps?:number;

   isr?:number;

   formapago?:string;

   metodopago?:string;

   usocfdi?:string;

   recepcion_metodo?:number;

   recepcion_fecha?:string|Fecha;

   recepcion_usuario_id?:number;

   documento_id?:number;
}