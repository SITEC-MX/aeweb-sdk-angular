/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { STM } from "./STM";
import { s_TiendaUsuario } from "./s_TiendaUsuario";
import { s_TiendaUsuarioJoin } from "./s_TiendaUsuarioJoin";

/**
 * Encapsula la información del elemento TiendaUsuario.
 */
export interface TiendaUsuarioElemento extends STM, s_TiendaUsuario, s_TiendaUsuarioJoin
{
}