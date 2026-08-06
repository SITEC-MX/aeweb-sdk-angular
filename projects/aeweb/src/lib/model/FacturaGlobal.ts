/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { STM } from "./STM";
import { s_FacturaGlobal } from "./s_FacturaGlobal";
import { s_FacturaGlobalJoin } from "./s_FacturaGlobalJoin";

/**
 * Encapsula la información completa de una factura global.
 */
export interface FacturaGlobal extends STM, s_FacturaGlobal, s_FacturaGlobalJoin
{
}