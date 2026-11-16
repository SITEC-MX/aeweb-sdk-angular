/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";

/**
 * Encapsula la información de un nodo de la respuesta de EmpleadoDocumento.
 */
export interface NodoBIEmpleadoDocumento 
{
   fecha:string|Fecha;

   hora:number;

   almacen_id:number;

   almacen_nombre:string;

   tipodocumento_id:number;

   tipodocumento_nombre:string;

   empleado_id?:number;

   empleado_nombre?:string;

   creados:number;

   surtidos:number;

   revisados:number;

   autorizados:number;

   cancelados:number;
}