/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula los parámetros del body en la llamada de documentos por imprimir.
 */
export interface InformacionDocumentoPorImprimir 
{
   id:number;

   folio:string;

   pdf_url?:string;

   estado:number;
}