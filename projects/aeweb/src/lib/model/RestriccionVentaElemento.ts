/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { STM } from "./STM";
import { s_RestriccionVenta } from "./s_RestriccionVenta";
import { s_RestriccionVentaRequisito } from "./s_RestriccionVentaRequisito";

/**
 * Encapsula la información del elemento restricción de venta.
 */
export interface RestriccionVentaElemento extends STM, s_RestriccionVenta
{
   requisitos?:s_RestriccionVentaRequisito[];
}