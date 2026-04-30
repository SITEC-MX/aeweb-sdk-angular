/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { ProductoComponente } from "./ProductoComponente";
import { ProductoRelacionado } from "./ProductoRelacionado";
import { ProductoCategoria } from "./ProductoCategoria";
import { ProductoRegion } from "./ProductoRegion";
import { CampoAdicionalInformacion } from "./CampoAdicionalInformacion";

/**
 * Encapsula la información adicional enviada de un productos.
 */
export interface s_ProductoCamposAdicionales 
{
   /**
    * Arreglo con los componentes del producto
    */
   ext_componentes?:ProductoComponente[];

   /**
    * Arreglo con las palabras claves del producto
    */
   ext_palabrasclave?:string[];

   /**
    * Arreglo con los producto relacionados
    */
   relacionados?:ProductoRelacionado[];

   /**
    * Arreglo con las categorías del producto
    */
   ext_categorias?:ProductoCategoria[];

   /**
    * Arreglo con las regiones del producto
    */
   regiones?:ProductoRegion[];

   ext_campos_adicionales?:CampoAdicionalInformacion[];
}