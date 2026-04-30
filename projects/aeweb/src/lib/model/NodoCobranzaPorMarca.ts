/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";
import { NodoDesglosePorMarca } from "./NodoDesglosePorMarca";

/**
 * Encapsula la información de un nodo de la estadística cobranza por marca.
 */
export interface NodoCobranzaPorMarca 
{
   cobro_id:number;

   cobro_folio?:string;

   cobro_emision_fecha:string|Fecha;

   documentopagado_folio?:string;

   cobro_total:number;

   desglose_por_marca:NodoDesglosePorMarca[];
}