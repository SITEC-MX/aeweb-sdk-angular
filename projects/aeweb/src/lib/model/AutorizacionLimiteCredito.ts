/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { FDW } from "./FDW";
import { s_AutorizacionLimiteCredito } from "./s_AutorizacionLimiteCredito";
import { AutorizacionLimiteCreditoJoin } from "./AutorizacionLimiteCreditoJoin";

/**
 * Encapsula la información completa del elemento autorización para superar el límite de crédito
 */
export interface AutorizacionLimiteCredito extends FDW, s_AutorizacionLimiteCredito, AutorizacionLimiteCreditoJoin
{
}