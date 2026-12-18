/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información base de un conteo en un proceso de inventario (sin id, activo ni bloqueado).
 */
export interface s_InventarioProcesoConteo 
{
   proceso_id?:number;

   usuariocontador_id?:number;

   usuariorevisor_id?:number;

   conteo_tiempo?:number;

   revision_tiempo?:number;

   presentacion_id?:number;

   contado?:boolean;

   revisado?:boolean;
}