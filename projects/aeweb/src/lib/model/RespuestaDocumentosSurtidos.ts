/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { NodoDocumentoSurtido } from "./NodoDocumentoSurtido";

/**
 * Encapsula la información del reporte de documentos surtidos.
 */
export interface RespuestaDocumentosSurtidos extends RespuestaBase
{
   resultado:NodoDocumentoSurtido[];
}