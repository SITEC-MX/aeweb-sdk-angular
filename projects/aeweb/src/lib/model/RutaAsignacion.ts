/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { FDW } from "./FDW";
import { s_RutaAsignacion } from "./s_RutaAsignacion";
import { RutaAsignacionJoin } from "./RutaAsignacionJoin";

/**
 * Encapsula la información completa de una asignación de ruta.
 */
export interface RutaAsignacion extends FDW, s_RutaAsignacion, RutaAsignacionJoin
{
}