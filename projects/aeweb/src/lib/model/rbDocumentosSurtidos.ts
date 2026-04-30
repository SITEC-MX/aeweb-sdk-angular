/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";

/**
 * Encapsula los parámetros del body en la llamada de estadísticas de documentos surtidos
 */
export interface rbDocumentosSurtidos 
{
   almacen_id?:number;

   fecha_inicial:string|Fecha;

   fecha_final:string|Fecha;
}