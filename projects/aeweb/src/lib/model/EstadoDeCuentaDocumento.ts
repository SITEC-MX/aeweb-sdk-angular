/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";
import { EstadoDeCuentaDocumentoRelacionado } from "./EstadoDeCuentaDocumentoRelacionado";

/**
 * Encapsula la información de un documento en un estado de cuenta.
 */
export interface EstadoDeCuentaDocumento 
{
   folio?:string;

   emision_fecha:string|Fecha;

   total:number;

   adeudo:number;

   fecha_cobro_total?:string|Fecha;

   documentos_relacionados:EstadoDeCuentaDocumentoRelacionado[];
}