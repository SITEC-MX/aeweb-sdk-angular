/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";

/**
 * Encapsula los parámetros del body en la llamada del reporte de tiempos de cobranza
 */
export interface rbTiempoCobranza 
{
   empleado_id?:number;

   cliente_id?:number;

   fecha_inicial:string|Fecha;

   fecha_final:string|Fecha;
}