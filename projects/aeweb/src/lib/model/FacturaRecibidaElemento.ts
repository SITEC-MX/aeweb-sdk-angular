/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { FDW } from "./FDW";
import { s_FacturaRecibida } from "./s_FacturaRecibida";
import { FacturaRecibidaJoin } from "./FacturaRecibidaJoin";
import { FacturaRecibidaArchivo } from "./FacturaRecibidaArchivo";

/**
 * Encapsula la información del elemento FacturaRecibida.
 */
export interface FacturaRecibidaElemento extends FDW, s_FacturaRecibida, FacturaRecibidaJoin
{
   archivos?:FacturaRecibidaArchivo[];
}