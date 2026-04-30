/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { STM } from "./STM";
import { s_Producto } from "./s_Producto";
import { s_ProductoCamposAdicionales } from "./s_ProductoCamposAdicionales";
import { CamposAdicionales } from "./CamposAdicionales";

/**
 * Encapsula la información del elemento producto.
 */
export interface ProductoElemento extends STM, s_Producto, s_ProductoCamposAdicionales, CamposAdicionales
{
}