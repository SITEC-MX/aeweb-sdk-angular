/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";
import { rbRutaAsignacionExistenteLugar } from "./rbRutaAsignacionExistenteLugar";

/**
 * Encapsula la información enviada para modificar una asignación de ruta.
 */
export interface rbRutaAsignacionExistente 
{
   nombre:string;

   almacen_id?:number;

   fecha_inicio:string|Fecha;

   empleado_id?:number;

   vehiculo_id?:number;

   tipopermiso_id:number;

   tipopermiso_numero:string;

   lugares?:rbRutaAsignacionExistenteLugar[];
}