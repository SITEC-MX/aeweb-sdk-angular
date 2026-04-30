/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { NodoPresentacionDocumentoParaSurtir } from "./NodoPresentacionDocumentoParaSurtir";

/**
 * Encapsula la información de un nodo de detalle del documento a surtir.
 */
export interface NodoDetalleDocumentoParaSurtir 
{
   cantidad:number;

   presentacion_id:number;

   cantidad_surtida?:number;

   presentacion:NodoPresentacionDocumentoParaSurtir;
}