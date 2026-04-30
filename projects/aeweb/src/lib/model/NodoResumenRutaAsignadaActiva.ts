/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { NodoResumenDocumentoPorRutaAsignadaActiva } from "./NodoResumenDocumentoPorRutaAsignadaActiva";

/**
 * Encapsula la información de un nodo del resumen de asignaciones de rutas activas.
 */
export interface NodoResumenRutaAsignadaActiva 
{
   asignacion_id:number;

   asignacion_nombre:string;

   empleado_id?:number;

   empleado_nombre:string;

   documentos?:NodoResumenDocumentoPorRutaAsignadaActiva;
}