/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";

/**
 * Encapsula la información enviada de una factura global.
 */
export interface rbFacturaGlobal 
{
   fecha_inicial:string|Fecha;

   fecha_final:string|Fecha;

   fecha_emision?:string|Fecha;

   fecha_facturaglobal:string|Fecha;
}