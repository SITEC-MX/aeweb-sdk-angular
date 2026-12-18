/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";

/**
 * Encapsula la información enviada del detalle del conteo en un proceso de inventario.
 */
export interface ConteoDetalleInventarioProceso 
{
   cantidad:number;

   lote?:string;

   caducidad?:string|Fecha;

   numero_de_serie?:string;
}