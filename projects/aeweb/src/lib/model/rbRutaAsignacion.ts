/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";

/**
 * Encapsula la información enviada de una asignación de ruta.
 */
export interface rbRutaAsignacion 
{
   ruta_id:number;

   vehiculo_id:number;

   fecha:string|Fecha;
}