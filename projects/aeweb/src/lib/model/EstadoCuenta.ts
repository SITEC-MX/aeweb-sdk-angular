/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { STM } from "./STM";
import { s_EstadoCuenta } from "./s_EstadoCuenta";
import { EstadoCuentaJoin } from "./EstadoCuentaJoin";

/**
 * Encapsula la información completa de un estado de cuenta.
 */
export interface EstadoCuenta extends STM, s_EstadoCuenta, EstadoCuentaJoin
{
}