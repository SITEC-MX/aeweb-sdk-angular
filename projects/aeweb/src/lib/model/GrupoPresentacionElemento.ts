/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { STM } from "./STM";
import { s_GrupoPresentacion } from "./s_GrupoPresentacion";
import { s_GrupoPresentacionJoin } from "./s_GrupoPresentacionJoin";

/**
 * Encapsula la información del elemento grupo de presentaciones.
 */
export interface GrupoPresentacionElemento extends STM, s_GrupoPresentacion, s_GrupoPresentacionJoin
{
}