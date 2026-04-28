/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Match {
  id?: string;
  cancha: string;
  fecha: string;
  hora: string;
  precio: number;
  jugadoresNecesarios: number;
  intensidad: number;
  createdAt?: Date;
}

export interface Player {
  id?: string;
  nombre: string;
  posicion: string;
  dorsal: string;
  fotoUrl: string;
  statusConfirmacion: boolean;
  deudaPendiente: number;
  email?: string;
}

export interface PaymentSummary {
  id?: string;
  montoTotal: number;
  montoRecaudado: number;
  matchId?: string;
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  }
}
