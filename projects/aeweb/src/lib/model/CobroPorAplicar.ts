/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";

/**
 * Encapsula la información de un cobro por aplicar.
 */
export interface CobroPorAplicar 
{
   id?:number;

   emision_fecha?:string|Fecha;

   folio?:string;

   referencia?:string;

   receptor_nombre?:string;

   total?:number;

   moneda_codigo?:string;

   fecha_esperada_cobro?:string|Fecha;

   formapago_nombre?:string;

   almacen_nombre?:string;

   empleado_nombre?:string;
}