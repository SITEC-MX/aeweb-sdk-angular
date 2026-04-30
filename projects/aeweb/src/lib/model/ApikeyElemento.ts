/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { STM } from "./STM";
import { s_Apikey } from "./s_Apikey";
import { ApikeyJoin } from "./ApikeyJoin";

/**
 * Encapsula la información del elemento Apikey.
 */
export interface ApikeyElemento extends STM, s_Apikey, ApikeyJoin
{
}