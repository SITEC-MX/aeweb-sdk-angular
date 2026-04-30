/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { STM } from "./STM";
import { s_Documento } from "./s_Documento";
import { s_DocumentoCalculados } from "./s_DocumentoCalculados";

/**
 * Encapsula la información del elemento documento
 */
export interface DocumentoElemento extends STM, s_Documento, s_DocumentoCalculados
{
}