/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { STM } from "./STM";
import { s_Documento } from "./s_Documento";
import { s_DocumentoJoin } from "./s_DocumentoJoin";

/**
 * Encapsula la información completa de un documento.
 */
export interface Documento extends STM, s_Documento, s_DocumentoJoin
{
}