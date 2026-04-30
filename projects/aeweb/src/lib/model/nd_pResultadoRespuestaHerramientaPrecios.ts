/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { NodoHerramientaPrecio } from "./NodoHerramientaPrecio";
import { NodoHerramientaPrecioEsquemaDePrecio } from "./NodoHerramientaPrecioEsquemaDePrecio";

export interface nd_pResultadoRespuestaHerramientaPrecios 
{
   /**
    * Arreglo con la información de las presentaciones.
    */
   presentaciones?:NodoHerramientaPrecio[];

   /**
    * Arreglo con los esquemas de precios.
    */
   esquemaprecios?:NodoHerramientaPrecioEsquemaDePrecio[];
}