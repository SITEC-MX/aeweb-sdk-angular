/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";

/**
 * Encapsula la información de un documento relacionado en un estado de cuenta.
 */
export interface EstadoDeCuentaDocumentoRelacionado 
{
   folio?:string;

   fecha:string|Fecha;

   total:number;

   abono:number;
}