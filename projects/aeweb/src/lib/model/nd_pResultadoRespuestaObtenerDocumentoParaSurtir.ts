/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";
import { NodoDetalleDocumentoParaSurtir } from "./NodoDetalleDocumentoParaSurtir";

export interface nd_pResultadoRespuestaObtenerDocumentoParaSurtir 
{
   id:number;

   folio:string;

   emision_fecha:string|Fecha;

   receptor_nombre:string;

   esta_surtido:boolean;

   comentarios?:string;

   detalles:NodoDetalleDocumentoParaSurtir[];

   forzar_inventario_manual:boolean;
}