/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { NodoResumenCobrosPorAplicar } from "./NodoResumenCobrosPorAplicar";

/**
 * Respuesta del resumen de cobros por aplicar.
 */
export interface RespuestaCobrosPorAplicarContacto extends RespuestaBase
{
   /**
    * Arreglo con las listas de precios disponibles
    */
   resultado:NodoResumenCobrosPorAplicar[];
}