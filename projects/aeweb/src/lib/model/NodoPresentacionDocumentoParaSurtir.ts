/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { NodoDetallesDeEntradaDocumentoParaSurtir } from "./NodoDetallesDeEntradaDocumentoParaSurtir";

/**
 * Encapsula la información de un nodo de presentación del documento a surtir.
 */
export interface NodoPresentacionDocumentoParaSurtir 
{
   codigo:string;

   presentacion_nombre:string;

   producto_nombre:string;

   metodo_inventario:number;

   posicion_almacen?:string;

   existencia:number;

   numero_de_serie:boolean;

   lote?:boolean;

   caducidad:boolean;

   detalles_con_existencia?:NodoDetallesDeEntradaDocumentoParaSurtir[];
}