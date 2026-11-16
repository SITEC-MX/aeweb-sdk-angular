/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { STM } from "./STM";
import { s_MovimientoEstadoCuenta } from "./s_MovimientoEstadoCuenta";
import { s_MovimientoEstadoCuentaJoin } from "./s_MovimientoEstadoCuentaJoin";

/**
 * Encapsula la información completa de un estado de cuenta.
 */
export interface MovimientoEstadoCuenta extends STM, s_MovimientoEstadoCuenta, s_MovimientoEstadoCuentaJoin
{
}