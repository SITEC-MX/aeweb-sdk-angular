/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { CompraPorAsociar } from "./CompraPorAsociar";

/**
 * Encapsula la respuesta de la llamada de compras por asociar.
 */
export interface RespuestaComprasPorAsociar extends RespuestaBase
{
   /**
    * Arreglo con las compras por asociar.
    */
   resultado:CompraPorAsociar[];
}