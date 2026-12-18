/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";

/**
 * Encapsula la información base de un proceso de inventario (sin id, activo ni bloqueado).
 */
export interface s_InventarioProceso 
{
   /**
    * Nombre del proceso de inventario
    */
   nombre?:string;

   almacen_id?:number;

   fecha_inicial?:string|Fecha;

   fecha_final?:string|Fecha;
}