/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { TraspasoPorAceptar } from "./TraspasoPorAceptar";

/**
 * Encapsula la respuesta de la llamada de cobros por aplicar.
 */
export interface RespuestaTranspasosPorAceptar extends RespuestaBase
{
   /**
    * Arreglo con los traspasos por aceptar.
    */
   resultado:TraspasoPorAceptar[];
}