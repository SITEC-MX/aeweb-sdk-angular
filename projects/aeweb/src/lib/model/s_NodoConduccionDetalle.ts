/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";

/**
 * Encapsula la información del detalle de un reporte de conducción.
 */
export interface s_NodoConduccionDetalle 
{
   fecha?:string|Fecha;

   latitud?:number;

   longitud?:number;

   velocidad?:number;

   evento?:number;
}