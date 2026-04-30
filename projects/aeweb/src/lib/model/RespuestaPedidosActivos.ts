/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { NodoResumenDetalle } from "./NodoResumenDetalle";

/**
 * Respuesta del resumen de pedidos activos.
 */
export interface RespuestaPedidosActivos extends RespuestaBase
{
   /**
    * Arreglo con las listas de precios disponibles
    */
   resultado:NodoResumenDetalle[];
}