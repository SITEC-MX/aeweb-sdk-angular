/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { MovimientoEstadoCuenta } from "./MovimientoEstadoCuenta";
import { ResultadoModulo } from "./ResultadoModulo";

export interface nd_pResultadoRespuestaMovimientosEstadosCuentasModulo extends ResultadoModulo
{
   /**
    * Arreglo con los registros del módulo
    */
   registros:MovimientoEstadoCuenta[];
}