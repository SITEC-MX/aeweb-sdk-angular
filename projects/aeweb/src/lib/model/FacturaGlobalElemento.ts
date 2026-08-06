/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { STM } from "./STM";
import { s_FacturaGlobal } from "./s_FacturaGlobal";
import { FacturaGlobalDocumento } from "./FacturaGlobalDocumento";
import { s_Archivo } from "./s_Archivo";

/**
 * Encapsula la información del elemento factura global
 */
export interface FacturaGlobalElemento extends STM, s_FacturaGlobal
{
   documentos?:FacturaGlobalDocumento[];

   archivos?:s_Archivo[];
}