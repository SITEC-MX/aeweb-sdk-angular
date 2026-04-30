/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { s_Producto } from "./s_Producto";
import { s_ProductoCamposAdicionales } from "./s_ProductoCamposAdicionales";

/**
 * Encapsula la información enviada de un producto.
 */
export interface rbProducto extends s_Producto, s_ProductoCamposAdicionales
{
}