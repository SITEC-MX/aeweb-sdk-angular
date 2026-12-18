/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";

/**
 * Encapsula la información base de una contacto (sin id, activo ni bloqueado).
 */
export interface s_Contacto 
{
   vigente?:boolean;

   tipo?:number;

   titulo?:string;

   /**
    * Nombre del contacto
    */
   nombre?:string;

   nombre_sat?:string;

   negocio?:string;

   telefono_principal?:string;

   telefono_celular?:string;

   email?:string;

   sitioweb?:string;

   direccionfacturacion_id?:number;

   usocfdi_id?:number;

   rfc?:string;

   curp?:string;

   esquemapreciopredeterminado_id?:number;

   saldo?:number;

   limite_credito?:number;

   dias_credito?:number;

   numero_cuenta?:string;

   atn_compras_ventas?:string;

   atn_pagos_cobros?:string;

   datos_compra_venta?:string;

   riesgo?:number;

   comentarios_compras_ventas?:string;

   comentarios_adicionales?:string;

   comentarios_facturacion?:string;

   cuenta_contable?:string;

   area?:number;

   permitir_ventas?:boolean;

   region_id?:number;

   regimenfiscal_id?:number;

   ultimo_cobro_pago_fecha?:string|Fecha;

   ultimo_cobro_pago_monto?:number;

   ruta_empleado_licencia_conducir?:string;
}