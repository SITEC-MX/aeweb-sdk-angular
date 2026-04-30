/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { TiendaPresentacion } from "./TiendaPresentacion";

/**
 * Encapsula la respuesta de la llamada presentaciones del módulo Tienda.
 */
export interface RespuestaTiendaPresentaciones extends RespuestaBase
{
   resultado:TiendaPresentacion[];
}