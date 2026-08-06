/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";

/**
 * Encapsula los parámetros necesarios para la llamada que obtiene los documentos cobrados
 */
export interface rbDocumentosCobrados 
{
   fecha_inicial:string|Fecha;

   fecha_final:string|Fecha;
}