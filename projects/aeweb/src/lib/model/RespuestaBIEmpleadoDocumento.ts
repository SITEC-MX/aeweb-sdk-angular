/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { NodoBIEmpleadoDocumento } from "./NodoBIEmpleadoDocumento";

/**
 * Encapsula la respuesta de la llamada BI EmpleadoDocumento.
 */
export interface RespuestaBIEmpleadoDocumento extends RespuestaBase
{
   resultado:NodoBIEmpleadoDocumento[];
}