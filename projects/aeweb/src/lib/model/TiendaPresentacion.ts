/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { STM } from "./STM";
import { s_TiendaPresentacion } from "./s_TiendaPresentacion";
import { s_TiendaPresentacionJoin } from "./s_TiendaPresentacionJoin";
import { s_TiendaPresentacionExterno } from "./s_TiendaPresentacionExterno";

/**
 * Encapsula la información del elemento TiendaUsuario.
 */
export interface TiendaPresentacion extends STM, s_TiendaPresentacion, s_TiendaPresentacionJoin, s_TiendaPresentacionExterno
{
}