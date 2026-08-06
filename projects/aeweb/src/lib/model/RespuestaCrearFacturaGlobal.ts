/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { GeneracionFacturaGlobal } from "./GeneracionFacturaGlobal";

/**
 * Encapsula la información de la respuesta del elemento factura global
 */
export interface RespuestaCrearFacturaGlobal extends RespuestaBase
{
   resultado:GeneracionFacturaGlobal[];
}