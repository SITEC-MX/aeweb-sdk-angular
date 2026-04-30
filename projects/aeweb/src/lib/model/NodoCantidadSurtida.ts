/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { NodoDetalleEntradaSurtido } from "./NodoDetalleEntradaSurtido";

/**
 * Encapsula la información de un nodo de la llamada IndicarCantidadSurtida
 */
export interface NodoCantidadSurtida 
{
   presentacion_id:number;

   cantidad?:number;

   detalles_utilizados?:NodoDetalleEntradaSurtido[];
}