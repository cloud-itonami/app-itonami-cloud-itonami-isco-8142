import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitSupplyOrder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    expectedDelivery: {
      displayName: 'ExpectedDelivery';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    fulfilledStatus: {
      displayName: 'FulfilledStatus';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    orderQuantity: {
      displayName: 'OrderQuantity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    supplierName: {
      displayName: 'SupplierName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    unitCost: {
      displayName: 'UnitCost';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Registers a new raw material or component order with supplier and delivery details.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expectedDelivery?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly fulfilledStatus?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly orderQuantity: ActionParam.PrimitiveType<'integer'>;

    readonly supplierName: ActionParam.PrimitiveType<'string'>;

    readonly unitCost: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new raw material or component order with supplier and delivery details.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitSupplyOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitSupplyOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new raw material or component order with supplier and delivery details.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expectedDelivery]
 * @param {ActionParam.PrimitiveType<"boolean">} [fulfilledStatus]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} orderQuantity
 * @param {ActionParam.PrimitiveType<"string">} supplierName
 * @param {ActionParam.PrimitiveType<"double">} unitCost
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitSupplyOrder extends ActionDefinition<submitSupplyOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitSupplyOrder';
    description: 'Registers a new raw material or component order with supplier and delivery details.';
    displayName: 'Submit Supply Order';
    modifiedEntities: {
      SupplyOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: submitSupplyOrder.ParamsDefinition;
    rid: 'ri.action.submit-supply-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-supply-order';

    signatures: submitSupplyOrder.Signatures;
  };
  apiName: 'submitSupplyOrder';
  type: 'action';
  unsanitizedApiName: 'submit-supply-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitSupplyOrder: submitSupplyOrder = {
  apiName: 'submitSupplyOrder',
  type: 'action',
  unsanitizedApiName: 'submit-supply-order',
  osdkMetadata: $osdkMetadata,
};
